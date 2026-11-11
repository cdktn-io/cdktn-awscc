/**
 * `fromCfn` escaping, judged by Terraform itself. Every case renders a CloudFormation-shaped value
 * through a real generated class, copies the rendered attribute into a Terraform output, and
 * evaluates ALL cases in one `terraform apply` (no provider, no resources: outputs only, so it takes
 * seconds). The expected value is the CloudFormation input with the tokens replaced by the
 * variables' values, so any literal byte that changes, and any token that turns into literal text,
 * fails here.
 *
 * Matrix: literal x arrangement (literal alone, before/after/around a token, between two uses of one
 * token, around two adjacent tokens, produced by a Lazy) x position (plain string, list element, tag
 * key and value, map key and value, JSON-string value, token-bearing document value and key, nested
 * document, static document), plus strings that are exactly one number or bool token.
 *
 * `terraform` must be on PATH (CI installs it for the schema fetch); `TFBIN` points at another
 * binary (e.g. `tofu`). A missing binary FAILS the suite, it is never skipped.
 */
import { execFileSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { generatedDir } from "./helpers/paths";

// eslint-disable-next-line @typescript-eslint/no-var-requires
const cdktn = require("cdktn");
const { Testing, TerraformStack, TerraformVariable, Lazy, Token } = cdktn;
const load = (mod: string, cls: string): any => require(path.join(generatedDir, mod))[cls];
const CcRole = load("aws-iam", "CcRole");
const CcParameter = load("aws-ssm", "CcParameter");

const BIN = process.env.TFBIN || "terraform";
/** the variables' values; `bool` is a string token of a bool variable, so its CloudFormation value is the string "true" */
const VALUES: Tokens = { tok: "TOK", tok2: "TOK2", num: 7, bool: "true" };

const LITERALS: Record<string, string> = {
  empty: "",
  plain: "abc",
  backslashN: "a\\nb",
  windowsPath: "C:\\dir",
  backslashEnd: "end\\",
  quote: 'say "hi"',
  iamVariable: "${aws:username}",
  directive: "%{if true}x%{endif}",
  escapedDollar: "$${",
  escapedPercent: "%%{",
  tripleDollar: "$$${x}",
  dollar: "$",
  dollarEnd: "a$",
  dollarDollar: "$$",
  percentEnd: "a%",
  unbalancedDollar: "x${",
  unbalancedEscaped: "x$${",
  unbalancedPercent: "x%{",
  openBrace: "{",
  closeBrace: "}x",
  tab: "a\tb",
  newline: "a\nb",
  carriageReturn: "a\rb",
  carriageReturnEnd: "a\r",
  crlf: "a\r\nb",
  crBeforeInterpolation: "a\r${b}",
  crBeforeDirective: "\r%{x}",
  crBeforeEscapedDollar: "a\r$${",
  crBeforeEscapedPercent: "a\r%%{",
  crCrBeforeDollars: "\r\r$$$${x}",
  nul: "x\u0000y",
  unicode: "héllo – ☃ 😀",
  html: "<a&b>",
  lineSeparator: "x\u2028y",
  numberLookalike: "1e5",
};

interface Tokens {
  readonly tok: any;
  readonly tok2: any;
  readonly num: any;
  readonly bool: any;
}

/** a string a Lazy produces when rendered (the expectation is built from VALUES, where it is the plain string) */
const lazy = (t: Tokens, s: string): string => (t === VALUES ? s : Lazy.stringValue({ produce: () => s }));
/** any value (string, object, array) a `Lazy.anyValue` produces; the IResolvable itself, not a string marker */
const lazyAny = (t: Tokens, v: any): any => (t === VALUES ? v : Lazy.anyValue({ produce: () => v }));

/** how a literal `l` and the tokens are combined into one string */
const ARRANGEMENTS: Record<string, (l: string, t: Tokens) => string> = {
  alone: (l) => l,
  before: (l, t) => `${l}${t.tok}`,
  after: (l, t) => `${t.tok}${l}`,
  around: (l, t) => `${l}${t.tok}${l}`,
  twice: (l, t) => `${t.tok}${l}${t.tok}`,
  adjacent: (l, t) => `${l}${t.tok}${t.tok2}${l}`,
  // a Lazy's produced text is CloudFormation data too: it gets the same rules when it resolves
  lazyAlone: (l, t) => lazy(t, l),
  lazyAround: (l, t) => lazy(t, `${l}${t.tok}${l}`),
  lazyInside: (l, t) => `${l}${lazy(t, `${l}${t.tok}`)}`,
  // the IResolvable itself where a string goes (as a tag value, list element, document value), its marker where it is concatenated
  lazyAnyAround: (l, t) => lazyAny(t, `${l}${t.tok}${l}`),
};

/** strings that are exactly one token, whose Terraform value is not a string: CloudFormation still has a string */
const WHOLE_TOKENS: Record<string, (t: Tokens) => string> = {
  numberToken: (t) => `${t.num}`,
  boolToken: (t) => t.bool,
  lazyNumberToken: (t) => lazy(t, `${t.num}`),
  lazyAnyNumberToken: (t) => lazyAny(t, `${t.num}`),
};

interface Position {
  readonly K: any;
  readonly type: string;
  readonly attr: string;
  readonly props: (s: string, t: Tokens) => any;
  /** the attribute value Terraform must produce, from the CloudFormation props with values for tokens */
  readonly want: (p: any) => any;
  /** documents are JSON: compared parsed (jsonencode reorders keys and escapes <>&, see docs/from-cfn-rendering.md) */
  readonly json?: boolean;
}

const POSITIONS: Record<string, Position> = {
  plain: { K: CcRole, type: "awscc_iam_role", attr: "description", props: (s) => ({ Description: s }), want: (p) => p.Description },
  listElement: {
    K: CcRole, type: "awscc_iam_role", attr: "managed_policy_arns",
    props: (s, t) => ({ ManagedPolicyArns: ["lit", s, t.tok] }), want: (p) => p.ManagedPolicyArns,
  },
  tag: {
    K: CcRole, type: "awscc_iam_role", attr: "tags",
    props: (s) => ({ Tags: [{ Key: s, Value: s }] }), want: (p) => p.Tags.map((x: any) => ({ key: x.Key, value: x.Value })),
  },
  map: {
    K: CcParameter, type: "awscc_ssm_parameter", attr: "tags",
    props: (s, t) => ({ Name: "/p", Type: "String", Value: "v", Tags: { [s]: s, other: t.tok } }), want: (p) => p.Tags,
  },
  jsonString: {
    K: CcRole, type: "awscc_iam_role", attr: "assume_role_policy_document",
    props: (s) => ({ AssumeRolePolicyDocument: `{"k":"${s}"}` }), want: (p) => p.AssumeRolePolicyDocument,
  },
  documentValue: {
    K: CcRole, type: "awscc_iam_role", attr: "assume_role_policy_document", json: true,
    props: (s, t) => ({ AssumeRolePolicyDocument: { Value: s, List: ["lit", s], Ref: t.tok } }), want: (p) => p.AssumeRolePolicyDocument,
  },
  documentKey: {
    K: CcRole, type: "awscc_iam_role", attr: "assume_role_policy_document", json: true,
    props: (s, t) => ({ AssumeRolePolicyDocument: { [s]: "v", Ref: t.tok } }), want: (p) => p.AssumeRolePolicyDocument,
  },
  nestedDocument: {
    K: CcRole, type: "awscc_iam_role", attr: "policies", json: true,
    props: (s, t) => ({ Policies: [{ PolicyName: "p", PolicyDocument: { Statement: [{ Condition: { [s]: { [s]: [s, t.num] } } }] } }] }),
    want: (p) => p.Policies.map((x: any) => ({ policy_document: x.PolicyDocument, policy_name: x.PolicyName })),
  },
  // a Lazy.anyValue standing for a whole JSON attribute: producing the JSON text, or the document itself
  jsonStringProduced: {
    K: CcRole, type: "awscc_iam_role", attr: "assume_role_policy_document",
    props: (s, t) => ({ AssumeRolePolicyDocument: lazyAny(t, `{"k":"${s}"}`) }), want: (p) => p.AssumeRolePolicyDocument,
  },
  jsonProduced: {
    K: CcRole, type: "awscc_iam_role", attr: "assume_role_policy_document", json: true,
    props: (s, t) => ({ AssumeRolePolicyDocument: lazyAny(t, { [s]: [s, { k: s }], Ref: t.tok }) }), want: (p) => p.AssumeRolePolicyDocument,
  },
  // a Lazy.anyValue producing an object and an array inside a token-bearing document
  documentProduced: {
    K: CcRole, type: "awscc_iam_role", attr: "assume_role_policy_document", json: true,
    props: (s, t) => ({ AssumeRolePolicyDocument: { Ref: t.tok, O: lazyAny(t, { [s]: [s, { k: s }], n: 1, b: true, z: null }), A: lazyAny(t, [s, [s], { [s]: s }]) } }),
    want: (p) => p.AssumeRolePolicyDocument,
  },
};

/** UTF-8 byte order, which Go's sort.Strings and its map-key order use */
const utf8Order = (a: string, b: string): number => Buffer.compare(Buffer.from(a, "utf8"), Buffer.from(b, "utf8"));
const GO_HTML = new RegExp(`[<>&${String.fromCharCode(0x2028, 0x2029)}]`, "g");
/** Go's json.Marshal of decoded JSON (keys in byte order, compact, <>& U+2028 U+2029 escaped): the awscc provider's read-back */
const goMarshal = (v: any): string =>
  Array.isArray(v) ? `[${v.map(goMarshal).join(",")}]`
    : v && typeof v === "object" ? `{${Object.keys(v).sort(utf8Order).map((k) => `${goMarshal(k)}:${goMarshal(v[k])}`).join(",")}}`
      : typeof v === "string" ? JSON.stringify(v).replace(GO_HTML, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, "0")}`)
        : JSON.stringify(v);
/** the provider sorts and de-duplicates the string lists directly inside each statement */
const sortedSet = (l: string[]): string[] => [...new Set(l)].sort(utf8Order);

/** a document without any token: the provider's read-back bytes, compared as strings */
const STATIC_DOCUMENT: Position = {
  K: CcRole, type: "awscc_iam_role", attr: "assume_role_policy_document",
  props: (s) => ({ AssumeRolePolicyDocument: { [s]: s, list: [s, "a"] } }), want: (p) => goMarshal(p.AssumeRolePolicyDocument),
};
/** a policy document without any token: its statement lists sorted and de-duplicated too */
const STATIC_POLICY: Position = {
  K: CcRole, type: "awscc_iam_role", attr: "assume_role_policy_document",
  props: (s) => ({ AssumeRolePolicyDocument: { Version: "2012-10-17", Statement: [{ Action: [s, "b", "B", s], Principal: { AWS: ["z", s] } }] } }),
  want: (p) => {
    const st = p.AssumeRolePolicyDocument.Statement[0];
    return goMarshal({ ...p.AssumeRolePolicyDocument, Statement: [{ ...st, Action: sortedSet(st.Action) }] });
  },
};

interface Case {
  readonly name: string;
  readonly type: string;
  readonly id: string;
  readonly attr: string;
  readonly want: any;
  readonly json?: boolean;
}

class TerraformRejected extends Error {}

/**
 * The values Terraform computes for `outputs`, in one run. When Terraform rejects the file (a
 * rendering it cannot parse), the outputs are bisected so each rejected one is reported by name
 * with Terraform's error as its value.
 */
function evaluate(outputs: Record<string, any>, variables: any): Record<string, any> {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "from-cfn-tf-"));
  const tf = (...args: string[]) => {
    try {
      return execFileSync(BIN, args, { cwd: dir, encoding: "utf8", env: { ...process.env, TF_IN_AUTOMATION: "1" }, stdio: ["ignore", "pipe", "pipe"] });
    } catch (e: any) {
      if (e.code === "ENOENT") throw new Error(`${BIN} is not on PATH: this suite needs a terraform (or TFBIN=tofu) binary and fails rather than skip`);
      if (args[0] === "apply") throw new TerraformRejected(String(e.stderr).split("\n").filter((l) => /Error:/.test(l)).join(" / "));
      throw new Error(`${BIN} ${args[0]} failed:\n${e.stderr ?? e.message}`);
    }
  };
  const vars = Object.entries(VALUES).filter(([k]) => k in variables).flatMap(([k, v]) => ["-var", `${k}=${v}`]);
  const once = (names: string[]): Record<string, any> => {
    fs.writeFileSync(path.join(dir, "main.tf.json"), JSON.stringify({ variable: variables, output: Object.fromEntries(names.map((n) => [n, outputs[n]])) }));
    try {
      tf("apply", "-auto-approve", "-input=false", "-no-color", ...vars);
    } catch (e) {
      if (!(e instanceof TerraformRejected)) throw e;
      if (names.length === 1) return { [names[0]]: `<terraform rejected it: ${e.message}>` };
      const half = Math.ceil(names.length / 2);
      return { ...once(names.slice(0, half)), ...once(names.slice(half)) };
    }
    return Object.fromEntries(Object.entries<any>(JSON.parse(tf("output", "-json"))).map(([k, v]) => [k, v.value]));
  };
  try {
    tf("init", "-input=false", "-no-color");
    return once(Object.keys(outputs));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

/** every case rendered into one stack and judged by one terraform run */
function run(build: (add: (name: string, pos: Position, s: (t: Tokens) => string, options?: any) => void) => void): void {
  const stack = new TerraformStack(Testing.app(), "s");
  const live: Tokens = {
    tok: new TerraformVariable(stack, "tok", { type: "string" }).stringValue,
    tok2: new TerraformVariable(stack, "tok2", { type: "string" }).stringValue,
    num: new TerraformVariable(stack, "num", { type: "number" }).numberValue,
    bool: Token.asString(new TerraformVariable(stack, "bool", { type: "bool" }).booleanValue),
  };
  const cases: Case[] = [];
  const throws: string[] = [];
  build((name, pos, s, options) => {
    const id = `c${cases.length + throws.length}`;
    try {
      pos.K._fromCfn(stack, id, pos.props(s(live), live), options);
    } catch (e: any) {
      throws.push(`${name}: ${e.message}`);
      return;
    }
    cases.push({ name, type: pos.type, id, attr: pos.attr, want: pos.want(pos.props(s(VALUES), VALUES)), json: pos.json });
  });
  expect(throws).toEqual([]);
  const synth = JSON.parse(Testing.synth(stack));
  const rendered = (c: Case) => synth.resource[c.type][c.id][c.attr];
  const got = evaluate(Object.fromEntries(cases.map((c) => [c.name, { value: rendered(c) }])), synth.variable);
  // a JSON document (alone, or as `policy_document` of nested policies) must be a JSON STRING, and
  // compares as parsed JSON with the CloudFormation value (`undefined` dropped as JSON.stringify does)
  const parseJson = (v: any): any => {
    if (typeof v !== "string") return `<not a JSON string: ${JSON.stringify(v)}>`;
    try {
      return JSON.parse(v);
    } catch {
      return `<not JSON: ${v}>`;
    }
  };
  const parse = (v: any): any => (Array.isArray(v) ? v.map((x) => ({ ...x, policy_document: parseJson(x?.policy_document) })) : parseJson(v));
  const asJson = (v: any): any => JSON.parse(JSON.stringify(v));
  const canonical = (v: any): string =>
    v && typeof v === "object" && !Array.isArray(v)
      ? `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${canonical(v[k])}`).join(",")}}`
      : Array.isArray(v) ? `[${v.map(canonical).join(",")}]` : JSON.stringify(v);
  // an output has no type, so `"${var.num}"` yields the number 7; every non-document attribute of
  // these cases is a string in the provider schema, where Terraform converts it to "7" (bool: "true")
  const asString = (v: any): any =>
    typeof v === "number" || typeof v === "boolean" ? String(v)
      : Array.isArray(v) ? v.map(asString)
      : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, asString(x)])) : v;
  const wrong = cases
    .filter((c) => {
      const g = got[c.name];
      return canonical(c.json ? parse(g) : asString(g)) !== canonical(c.json ? asJson(c.want) : c.want);
    })
    .map((c) => ({ case: c.name, rendered: rendered(c), got: got[c.name], want: c.want }));
  expect(wrong).toEqual([]);
}

const safeName = (s: string) => s.replace(/[^A-Za-z0-9_]/g, "_");

describe("literal text reaches Terraform byte for byte next to tokens, in every position", () => {
  it("literal x arrangement x position", () => {
    run((add) => {
      for (const [lit, l] of Object.entries(LITERALS)) {
        for (const [arr, combine] of Object.entries(ARRANGEMENTS)) {
          for (const [posName, pos] of Object.entries(POSITIONS)) {
            add(safeName(`${posName}__${arr}__${lit}`), pos, (t) => combine(l, t));
          }
        }
        add(safeName(`staticDocument__${lit}`), STATIC_DOCUMENT, () => l);
        add(safeName(`staticPolicy__${lit}`), STATIC_POLICY, () => l);
      }
      // a number token concatenated into a string is a token too, also right after `-` or a digit
      // (where cdktn's own number-token pattern takes in the neighbour and misses it)
      for (const [posName, pos] of Object.entries(POSITIONS)) {
        add(`${posName}__number_in_string`, pos, (t) => `port-${t.num}/a$${t.num}1-${t.num}.${t.tok}`);
        add(`${posName}__number_twice`, pos, (t) => `${t.num}${t.num}`);
        for (const [w, whole] of Object.entries(WHOLE_TOKENS)) add(`${posName}__${w}`, pos, whole);
      }
      // a document whose only token is in a key
      add("documentKeyOnly", { ...POSITIONS.documentKey, props: (s) => ({ AssumeRolePolicyDocument: { [s]: { k: "v" } } }) }, (t) => `${t.tok}:sub`);
      // undefined inside a token-bearing document is what JSON.stringify makes of it: null in an
      // array (never a shorter array), absent in an object (also in a zipmap() object)
      const doc = (d: (t: Tokens) => any): Position => ({ ...POSITIONS.documentValue, props: (_s, t) => ({ AssumeRolePolicyDocument: d(t) }) });
      add("documentUndefinedElement", doc((t) => ({ L: [1, undefined, t.tok, undefined] })), () => "");
      add("documentUndefinedValue", doc((t) => ({ 'q"': undefined, 'k"': t.tok, u: undefined })), () => "");
      // number and bool tokens as whole strings stay JSON strings, also in a zipmap() object and a list
      add("documentWholeTokenStrings", doc((t) => ({ [`k${t.tok}`]: t.num, s: `${t.num}`, b: t.bool, l: [`${t.num}`, t.bool] })), () => "");
    });
  }, 120_000);

  it("a token-bearing document keeps its JSON value, not its bytes: Terraform's jsonencode sorts keys and escapes <>& U+2028 U+2029", () => {
    const stack = new TerraformStack(Testing.app(), "s");
    const tok = new TerraformVariable(stack, "tok", { type: "string" }).stringValue;
    const doc = (t: string) => ({ Version: "2012-10-17", Statement: [{ Sid: "<a&b>  ", Resource: t, Big: 1e21 }] });
    CcRole._fromCfn(stack, "R", { AssumeRolePolicyDocument: doc(tok) });
    const synth = JSON.parse(Testing.synth(stack));
    const got = evaluate({ doc: { value: synth.resource.awscc_iam_role.R.assume_role_policy_document } }, synth.variable).doc;
    expect(JSON.parse(got)).toEqual(doc("TOK"));
    // the documented limit, pinned so a change in Terraform's encoder is noticed
    expect(got).toBe('{"Statement":[{"Big":1000000000000000000000,"Resource":"TOK","Sid":"\\u003ca\\u0026b\\u003e\\u2028\\u2029"}],"Version":"2012-10-17"}');
    expect(got).not.toBe(JSON.stringify(doc("TOK")));
  });

  it("a token-bearing policy list reaches the provider's order: Terraform's sort(distinct()) is Go's sort.Strings, also for case and non-ASCII", () => {
    const stack = new TerraformStack(Testing.app(), "s");
    const tok = new TerraformVariable(stack, "tok", { type: "string" }).stringValue;
    const CASES = ["b", "B", "a", "A", "_", "10", "9", "é", "😀", String.fromCharCode(0xe000), String.fromCharCode(0xffff), "b", ...Object.values(LITERALS)];
    const docs: Record<string, (t: string) => any> = {
      // statement list: sorted and de-duplicated; the Principal list below it keeps its order
      sorted: (t) => ({ Version: "2012-10-17", Statement: [{ Action: [...CASES.map((l) => `${l}${t}`), ...CASES, t], Principal: { AWS: [t, "z", "a"] } }] }),
      // a single statement object is read with its prior: de-duplicated, order kept
      kept: (t) => ({ Statement: { Action: [`z${t}`, "a", `z${t}`, "a"], Resource: t } }),
    };
    for (const [id, doc] of Object.entries(docs)) CcRole._fromCfn(stack, id, { AssumeRolePolicyDocument: doc(tok) });
    const synth = JSON.parse(Testing.synth(stack));
    expect(synth.resource.awscc_iam_role.sorted.assume_role_policy_document).toContain("sort(distinct([");
    const got = evaluate(
      Object.fromEntries(Object.keys(docs).map((id) => [id, { value: synth.resource.awscc_iam_role[id].assume_role_policy_document }])),
      synth.variable,
    );
    const sorted = docs.sorted("TOK");
    sorted.Statement[0].Action = sortedSet(sorted.Statement[0].Action);
    expect(got.sorted).toBe(goMarshal(sorted));
    expect(got.kept).toBe(goMarshal({ Statement: { Action: ["zTOK", "a"], Resource: "TOK" } }));
  });

  it("escapeInterpolation: false hands ${ and %{ to Terraform in every position, and still keeps quotes and backslashes", () => {
    // the caller pre-escaped: `$${x}` must come out as `${x}`, `%%{` as `%{`; everything else is literal
    const PRE_ESCAPED: Record<string, [given: string, meant: string]> = {
      escapedInterpolation: ["$${aws:username}", "${aws:username}"],
      escapedDirective: ["%%{x}", "%{x}"],
      quote: ['say "hi"', 'say "hi"'],
      backslash: ["C:\\dir\\n", "C:\\dir\\n"],
      dollarEnd: ["a$", "a$"],
    };
    const optOut = { escapeInterpolation: false };
    run((add) => {
      for (const [lit, [given, meant]] of Object.entries(PRE_ESCAPED)) {
        // rendered from `given`, expected from `meant` (the expectation is built with VALUES for the tokens)
        const text = (t: Tokens) => (t === VALUES ? meant : given);
        for (const [arr, combine] of Object.entries(ARRANGEMENTS)) {
          for (const [posName, pos] of Object.entries(POSITIONS)) {
            add(safeName(`optout__${posName}__${arr}__${lit}`), pos, (t) => combine(text(t), t), optOut);
          }
        }
        add(safeName(`optout__staticDocument__${lit}`), STATIC_DOCUMENT, text, optOut);
      }
    });
  }, 120_000);
});

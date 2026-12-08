/**
 * JSON documents are written in the form the awscc provider reads them back, so a plan after apply
 * shows no diff. The reference is the provider's own Go code: `fixtures/provider-order/main.go`
 * (translate.go:244-471 of v1.109.0, verbatim) over `cases.json` gives `golden.json`. RUN_GO=1
 * re-runs it (`mise x go -- go run`) and fails when the golden is stale.
 */
import { execFileSync } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import { generatedDir } from "./helpers/paths";

// eslint-disable-next-line @typescript-eslint/no-var-requires
const cdktn = require("cdktn");
const { Testing, TerraformStack, TerraformVariable, Lazy } = cdktn;
const bridge = require(path.join(generatedDir, "_from-cfn"));
const load = (mod: string, cls: string): any => require(path.join(generatedDir, mod))[cls];
const CcRole = load("aws-iam", "CcRole");
const CcQueueInlinePolicy = load("aws-sqs", "CcQueueInlinePolicy");

const FIXTURE = path.join(__dirname, "fixtures", "provider-order");
const CASES: any[] = JSON.parse(fs.readFileSync(path.join(FIXTURE, "cases.json"), "utf8"));
const GOLDEN: Array<{ normalized: string; normalizedAgain: string; string: string }> = JSON.parse(fs.readFileSync(path.join(FIXTURE, "golden.json"), "utf8"));

function attr(K: any, type: string, props: any, name: string, options?: any): any {
  const stack = new TerraformStack(Testing.app(), "s");
  K._fromCfn(stack, "R", props, options);
  return JSON.parse(Testing.synth(stack)).resource[type].R[name];
}

const TRUST = { Version: "2012-10-17", Statement: [{ Effect: "Allow", Principal: { Service: "lambda.amazonaws.com" }, Action: "sts:AssumeRole" }] };
const SQS = {
  Version: "2012-10-17",
  Statement: [{ Effect: "Allow", Principal: { Service: "sns.amazonaws.com" }, Action: ["sqs:SendMessage", "sqs:GetQueueAttributes", "sqs:GetQueueUrl"], Resource: "arn:aws:sqs:us-east-1:111111111111:q" }],
};

describe("the two documents that diffed on every plan", () => {
  it("a trust policy (string attribute, compared by bytes): keys sorted as Go's json.Marshal writes them", () => {
    expect(attr(CcRole, "awscc_iam_role", { AssumeRolePolicyDocument: TRUST }, "assume_role_policy_document")).toBe(
      '{"Statement":[{"Action":"sts:AssumeRole","Effect":"Allow","Principal":{"Service":"lambda.amazonaws.com"}}],"Version":"2012-10-17"}',
    );
  });

  it("an SQS queue policy (Normalized attribute): the Action list in the order the provider sorts it", () => {
    expect(attr(CcQueueInlinePolicy, "awscc_sqs_queue_inline_policy", { Queue: "q", PolicyDocument: SQS }, "policy_document")).toBe(
      '{"Statement":[{"Action":["sqs:GetQueueAttributes","sqs:GetQueueUrl","sqs:SendMessage"],"Effect":"Allow","Principal":{"Service":"sns.amazonaws.com"},' +
        '"Resource":"arn:aws:sqs:us-east-1:111111111111:q"}],"Version":"2012-10-17"}',
    );
  });

  it("canonicalDocuments: false keeps JSON.stringify and the input order, byte for byte", () => {
    const off = { canonicalDocuments: false };
    expect(attr(CcRole, "awscc_iam_role", { AssumeRolePolicyDocument: TRUST }, "assume_role_policy_document", off)).toBe(JSON.stringify(TRUST));
    expect(attr(CcQueueInlinePolicy, "awscc_sqs_queue_inline_policy", { Queue: "q", PolicyDocument: SQS }, "policy_document", off)).toBe(JSON.stringify(SQS));
  });
});

describe("the provider's Go code is the reference", () => {
  it("golden.json is what main.go prints for cases.json (RUN_GO=1)", () => {
    if (process.env.RUN_GO !== "1") return;
    const out = execFileSync("mise", ["x", "go", "--", "go", "run", "main.go"], { cwd: FIXTURE, input: fs.readFileSync(path.join(FIXTURE, "cases.json")), encoding: "utf8" });
    expect(JSON.parse(out)).toEqual(GOLDEN);
  });

  /** documents the provider reorders that are not policies: array order can be data there, so it is kept (docs/from-cfn-documents.md) */
  const GAPS = [10, 11];

  it.each(CASES.map((doc, i) => [i, doc]).filter(([i]) => !GAPS.includes(i)))(
    "case %i: a policy document is the provider's fixed point; any other document has only its keys sorted",
    (i, doc) => {
      const g = GOLDEN[i as number];
      expect(g.normalizedAgain).toBe(g.normalized); // the read-back of the read-back: stable
      const policy = !Array.isArray(doc) && typeof doc.Statement === "object" && doc.Statement !== null;
      expect(bridge.cfnDocument(doc)).toBe(policy ? g.normalized : g.string);
      expect(g.string === g.normalized || policy).toBe(true);
    },
  );

  it("the known gaps: lists the provider sorts outside a policy document keep their order", () => {
    const differs = GAPS.map((i) => [i, bridge.cfnDocument(CASES[i]) !== GOLDEN[i].normalized, bridge.cfnDocument(CASES[i]) !== GOLDEN[i].string]);
    // a Normalized attribute (case 10, an object) diffs; a top-level array (case 11) diffs for both attribute kinds
    expect(differs).toEqual([[10, true, false], [11, true, true]]);
  });
});

describe("token-bearing documents", () => {
  function setup() {
    const stack = new TerraformStack(Testing.app(), "s");
    const tok = new TerraformVariable(stack, "tok", { type: "string" }).stringValue;
    const num = new TerraformVariable(stack, "num", { type: "number" }).numberValue;
    let n = 0;
    const doc = (d: any, options?: any) => {
      const id = `R${n++}`;
      CcRole._fromCfn(stack, id, { AssumeRolePolicyDocument: d }, options);
      return () => JSON.parse(Testing.synth(stack)).resource.awscc_iam_role[id].assume_role_policy_document;
    };
    return { tok, num, doc };
  }

  it("a statement list with a token is sort(distinct()), a static one is sorted at synth, Principal lists are left alone", () => {
    const { tok, doc } = setup();
    expect(doc({ Statement: [{ Action: ["b", tok, "a", "b"], Resource: ["y", "x"], Principal: { AWS: ["z", tok] } }] })()).toBe(
      '${jsonencode({"Statement" = [{"Action" = sort(distinct(["b", tostring(var.tok), "a", "b"])), "Resource" = ["x", "y"], "Principal" = {"AWS" = ["z", tostring(var.tok)]}}]})}',
    );
  });

  it("a single statement object keeps its order (the provider follows the prior there) and is distinct()", () => {
    const { tok, doc } = setup();
    expect(doc({ Statement: { Action: ["b", tok, "a"] } })()).toBe('${jsonencode({"Statement" = {"Action" = distinct(["b", tostring(var.tok), "a"])}})}');
  });

  it("left in order: a list holding a number token or a Lazy (Terraform's sort() would make strings of them), any non-policy list, the opt-out", () => {
    const { tok, num, doc } = setup();
    const lazy = Lazy.stringValue({ produce: () => "x" });
    expect(doc({ Statement: [{ N: [num, 1], L: [Lazy.anyValue({ produce: () => "b" }), "a"], R: tok }] })()).toBe(
      '${jsonencode({"Statement" = [{"N" = [var.num, 1], "L" = ["b", "a"], "R" = tostring(var.tok)}]})}',
    );
    expect(doc({ Rules: [{ Action: ["b", tok, "a"] }], S: lazy })()).toBe('${jsonencode({"Rules" = [{"Action" = ["b", tostring(var.tok), "a"]}], "S" = tostring("x")})}');
    expect(doc({ Statement: [{ Action: ["b", tok, "a"] }] }, { canonicalDocuments: false })()).toBe(
      '${jsonencode({"Statement" = [{"Action" = ["b", tostring(var.tok), "a"]}]})}',
    );
  });

  it("a Lazy producing a whole static policy document is canonical too", () => {
    const { doc } = setup();
    expect(doc(Lazy.anyValue({ produce: () => SQS }))()).toBe(bridge.cfnDocument(SQS));
  });
});

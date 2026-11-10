// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
/**
 * The one shared interpreter of the per-class `_CFN_SHAPE` tables (see `src/grouped/cfn-shape.ts`
 * for the wire format and the evidence behind it). The generator copies this file verbatim into
 * `generated/_from-cfn.ts`; it is never exported from a barrel, so it is not part of the
 * jsii API. It imports `cdktn` only, never `aws-cdk-lib`.
 *
 * Contract of `cfnToConfig`: the input is the Properties object of a RENDERED CloudFormation
 * resource (PascalCase, already resolved; leaves may be cdktn tokens). Every input key either lands
 * in the typed config or raises a `CfnShapeError` naming the resource type and the full property
 * path (`Policies[1].PolicyDoc`). Nothing is dropped silently, at any depth. The only values that
 * are skipped are `undefined` and `null` (no data). Tokens and IResolvables are passed through
 * untouched in every position, whole struct and list included, except a `Lazy` in a string position,
 * a JSON attribute or a document: its produced value is data and is rendered like a literal (see
 * `Produced`). A `__proto__` key in a map or a token-bearing document is an error (cdktn would drop it).
 *
 * Literal text reaches Terraform unchanged and tokens stay live (see `text()`): a whole literal is
 * template-escaped, a string mixing literal text with tokens becomes ONE `join("", [...])`
 * expression whose literal parts are HCL-quoted, and a token-bearing JSON document is built as an
 * HCL expression with quoted keys and values, its single-token strings kept strings by
 * `tostring()`. A string with an unpaired surrogate (no UTF-8 form) is an error. docs/from-cfn.md
 * lists the rules and the one limit (Terraform's `jsonencode` re-serializes token-bearing documents).
 */
import * as cdktn from 'cdktn';

/** Options of {@link cfnToConfig}. */
export interface FromCfnOptions {
  /**
   * Encodes an object/array that awscc models as a JSON string. Default: `JSON.stringify` when the
   * value holds no token (the exact bytes CloudFormation would store); otherwise Terraform's
   * `jsonencode` over an HCL expression of the document, which yields the same JSON VALUE but not
   * the same bytes (keys sorted, `<` `>` `&` U+2028 U+2029 escaped as `\u....`, numbers re-printed).
   * A replacement receives the raw value (tokens, Lazies and lone surrogates included) and owns all
   * of its escaping.
   */
  readonly encodeJson?: (value: any) => any;
  /**
   * Default true: every `${` and `%{` in literal text reaches Terraform as those characters. False:
   * literal text is a Terraform template, so a caller that already wrote `$${` / `%%{` (or wants
   * Terraform to interpolate) gets that; only `${`/`%{` handling changes, quotes, backslashes and
   * control characters stay literal and tokens stay live in every position either way.
   */
  readonly escapeInterpolation?: boolean;
}

/** The generated per-class table; the wire format is documented in `cfn-shape.ts`. */
export interface CfnShape {
  readonly v: 1;
  readonly t: string;
  readonly l: ReadonlyArray<{ readonly [cfnName: string]: 0 | 1 | string | readonly string[] }>;
}

/** A class carrying a shape table and the hydrate hook the generator emits on every `Cc*` class. */
export interface CfnShaped<T> {
  new (scope: any, id: string, config: any): T;
  readonly _CFN_SHAPE: CfnShape;
  readonly name: string;
}

/** Raised for every input the typed class cannot represent. */
export class CfnShapeError extends Error {
  constructor(
    public readonly resourceType: string,
    public readonly path: string,
    public readonly reason: string,
    className?: string,
  ) {
    super(`${resourceType}${className ? ` (${className})` : ''}: property ${path || '<root>'}: ${reason}`);
    this.name = 'CfnShapeError';
  }
}

/** The TS name of a terraform attribute unless the table gives one explicitly. */
export function camel(tf: string): string {
  return tf.replace(/_+([a-z0-9])/g, (_m, c: string) => c.toUpperCase());
}

/** The terraform name of a CFN property unless the table gives one explicitly (99% of them). */
export function snake(cfn: string): string {
  return cfn.replace(/([a-z0-9])([A-Z])/g, '$1_$2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1_$2').toLowerCase();
}

type Type =
  | { readonly k: 's' | 'n' | 'b' | 'j' | 'a' }
  | { readonly k: '@'; readonly id: number }
  | { readonly k: '[' | '(' | '<'; readonly e: Type }
  | { readonly k: '!'; readonly cfn: string };

const types = new Map<string, Type>();

function parseType(code: string): Type {
  const hit = types.get(code);
  if (hit) return hit;
  const parse = (s: string): Type => {
    switch (s[0]) {
      case '@': return { k: '@', id: Number(s.slice(1)) };
      case '[': return { k: '[', e: parse(s.slice(1, -1)) };
      case '(': return { k: '(', e: parse(s.slice(1, -1)) };
      case '<': return { k: '<', e: parse(s.slice(1, -1)) };
      case '!': return { k: '!', cfn: s.slice(1) };
      default: return { k: s as 's' };
    }
  };
  const t = parse(code);
  types.set(code, t);
  return t;
}

function isPlainObject(v: unknown): v is Record<string, any> {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) return false;
  const p = Object.getPrototypeOf(v);
  return p === Object.prototype || p === null;
}

function describe(v: unknown): string {
  if (v === null) return 'null';
  if (Array.isArray(v)) return 'an array';
  if (typeof v === 'object') return `an object (${(v as object).constructor?.name ?? 'unknown'})`;
  return `${typeof v} ${JSON.stringify(v)}`;
}

/** a token anywhere in a document: values, keys, and number tokens concatenated into strings */
function containsToken(v: any): boolean {
  if (typeof v === 'string') return fragments(v).some((f) => !f.literal);
  if (cdktn.Token.isUnresolved(v)) return true;
  if (Array.isArray(v)) return v.some(containsToken);
  if (isPlainObject(v)) return Object.entries(v).some(([k, x]) => containsToken(k) || containsToken(x));
  return false;
}

/** a cdktn string-token marker */
const TF_MARKER = /(\$\{TfToken\[[^\]]+\]\})/;
/**
 * Where a number token concatenated into a string can start. An encoded token double is a huge
 * negative number (`-8.1e+298`), printed as `-d.ddde+ddd`; its exponent is tried at every length
 * because a literal digit may follow it. cdktn's own pattern (`[-|\d|.+]+(e[-|\d|.|e|E|+]+)`) takes
 * in literal neighbours (`port-` + `-8.1e+298` matches as `--8.1e+298`) and then misses the token.
 */
const NUMBER_TOKEN_HEAD = /-\d(?:\.\d+)?e\+/g;
const escapeTemplate = (s: string): string => s.replace(/\$\{/g, () => '$${').replace(/%\{/g, () => '%%{'); // function replacers: `$$` in a replacement string means one `$`
/** text cdktn would print raw between quotes inside an expression, where it would not survive */
const NEEDS_QUOTING = /[\\"\u0000-\u001f]|\$\{|%\{/;

/** the literal text and the tokens (string markers, and number tokens concatenated in) of a string, in order */
function fragments(s: string): Array<{ readonly literal: boolean; readonly text: string }> {
  const out: Array<{ literal: boolean; text: string }> = [];
  const literal = (text: string) => text !== '' && out.push({ literal: true, text });
  s.split(TF_MARKER).forEach((part, i) => {
    if (i % 2) return out.push({ literal: false, text: part }); // split() with a capturing group: odd indexes are the markers
    let from = 0;
    for (const m of part.matchAll(NUMBER_TOKEN_HEAD)) {
      const a = m.index!;
      if (a < from) continue;
      // the longest exponent (at most 3 digits) that makes the text exactly an encoded token double
      const digits = /^\d{1,3}/.exec(part.slice(a + m[0].length))?.[0] ?? '';
      for (let b = a + m[0].length + digits.length; b > a + m[0].length; b--) {
        const sub = part.slice(a, b);
        const n = String(Number(sub)) === sub ? cdktn.Tokenization.reverseNumber(Number(sub)) : undefined;
        if (!n) continue;
        literal(part.slice(from, a));
        out.push({ literal: false, text: cdktn.Token.asString(n) });
        from = b;
        break;
      }
    }
    return literal(part.slice(from));
  });
  return out;
}

/** a literal without tokens that cdktn prints between quotes unchanged, as a document key or value */
const isPlainText = (s: string): boolean => !NEEDS_QUOTING.test(s) && fragments(s).every((f) => f.literal);

/**
 * Literal text as an HCL quoted string (`"`, `\` and control characters escaped; with `escape`,
 * `${`/`%{` too). Only ever used inside an expression (a `join`/`jsonencode`/`zipmap` argument).
 */
class RawLiteral implements cdktn.IResolvable {
  public readonly creationStack: string[] = [];
  constructor(private readonly text: string, private readonly escape: boolean) {}
  public resolve(context: cdktn.IResolveContext): any {
    if (!context.suppressBraces) return this.escape ? escapeTemplate(this.text) : this.text; // not reached by fromCfn: a template position
    return hclQuoted(this.text, this.escape);
  }
  public toString(): string {
    return this.text;
  }
}

/** literal text between HCL quotes, escaped as described at `RawLiteral` */
function hclQuoted(s: string, escape: boolean): string {
  const esc: Record<string, string> = { '\\': '\\\\', '"': '\\"', '\n': '\\n', '\r': '\\r', '\t': '\\t' };
  const q = s.replace(/[\\"\u0000-\u001f]/g, (c) => esc[c] ?? `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
  return `"${escape ? escapeTemplate(q) : q}"`;
}

/** a CR not followed by LF: after one, Terraform no longer honours `$${`/`%%{` in a template */
const BARE_CR = /\r(?!\n)/;

/** how literal text is rendered at one property path */
interface Render {
  /** `FromCfnOptions.escapeInterpolation` */
  readonly escape: boolean;
  /** raises the `CfnShapeError` of the property being rendered (also when a Lazy resolves at synth) */
  readonly fail: (reason: string) => never;
}

/** an unpaired UTF-16 surrogate: no UTF-8 form exists, Terraform would get U+FFFD instead */
const LONE_SURROGATE = /[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/;

/**
 * A string as cdktn must receive it so Terraform gets its literal text unchanged and its tokens live.
 * - A whole literal: in a template position (`inExpression` false; every string of cdk.tf.json,
 *   map keys included, is a template) `${`/`%{` are escaped (with a bare CR: one quoted expression); inside an expression it is HCL-quoted
 *   unless cdktn's own quoting already keeps it (`quote` forces the quoting: a token's resolved
 *   text is inserted into an expression raw).
 * - Exactly one token: unchanged.
 * - Anything else (literal text with tokens, or several tokens): `join("", [...])`, each literal part
 *   an HCL-quoted string and each token an expression. In a template a literal part would combine
 *   with its neighbour (`a$` + `${x}` reads as the `$${` escape; a literal `${` makes cdktn drop the
 *   next token's braces; a bare CR stops Terraform evaluating the rest), and cdktn reads two adjacent
 *   number tokens as one.
 * A Lazy among the tokens is wrapped so its produced text gets these same rules when it resolves.
 */
function text(s: string, r: Render, inExpression: boolean, quote = false): string {
  const bad = s.search(LONE_SURROGATE);
  if (bad >= 0) r.fail(`the string holds an unpaired UTF-16 surrogate at index ${bad}, which has no UTF-8 form: Terraform would receive U+FFFD instead`);
  const parts = fragments(s);
  if (parts.every((p) => p.literal)) {
    if (!inExpression) {
      if (!r.escape) return s;
      return BARE_CR.test(s) ? `\${${hclQuoted(s, true)}}` : escapeTemplate(s); // bare CR: one quoted expression
    }
    return isPlainText(s) && !quote ? s : cdktn.Token.asString(new RawLiteral(s, r.escape));
  }
  const live = parts.map((p) => (p.literal ? cdktn.Token.asString(new RawLiteral(p.text, r.escape)) : produced(p.text, r)));
  if (live.length === 1) return live[0]; // exactly one token (a number token as its string token)
  return cdktn.Fn.join('', live);
}

/**
 * A string in a token-bearing document: as `text()`, and a string that is exactly one token is
 * passed through `tostring()`, so a number or bool token (`${num}`, `Token.asString(bool)`) stays
 * the JSON string CloudFormation has instead of becoming a JSON number or boolean.
 */
function documentString(s: string, r: Render, quote = false): string {
  const out = text(s, r, true, quote);
  return fragments(s).length === 1 && !fragments(s)[0].literal ? cdktn.Fn.tostring(out) : out;
}

/**
 * A token-bearing document as the HCL expression `jsonencode` receives. Strings go through
 * `documentString()`. An object whose keys are all plain text stays an object (cdktn prints
 * `"key" = value`); any other key would be printed raw (a token in a key even resolves to a bare
 * reference and its value to null), so that object becomes `zipmap([keys], [values])` with each key
 * rendered as a quoted literal or an expression.
 */
function protectDocument(v: any, r: Render, quote = false): any {
  if (typeof v === 'string') return documentString(v, r, quote);
  if (v instanceof cdktn.LazyBase) return new Produced(v, (x, context) => documentExpression(x, r, context));
  if (Array.isArray(v)) return v.map((x) => (x === undefined ? null : protectDocument(x, r, quote))); // as JSON.stringify
  if (isPlainObject(v)) {
    const entries = Object.entries(v).filter(([, x]) => x !== undefined); // as JSON.stringify
    entries.forEach(([k]) => {
      if (k === '__proto__') protoKey(r);
      if (LONE_SURROGATE.test(k)) text(k, r, true); // a plain key is never rendered by text(): check it here
    });
    if (entries.every(([k]) => isPlainText(k))) return Object.fromEntries(entries.map(([k, x]) => [k, protectDocument(x, r, quote)]));
    return cdktn.Fn.zipmap(entries.map(([k]) => text(k, r, true)), entries.map(([, x]) => protectDocument(x, r, quote)));
  }
  return v;
}

/** cdktn's resolver copies an object with `result[key] = value`, which for `__proto__` sets the prototype: the key would vanish */
function protoKey(r: Render): never {
  return r.fail('the object key "__proto__" cannot reach Terraform: cdktn assigns resolved keys, which sets the prototype instead and drops the entry');
}

/**
 * A value a Lazy produced inside a token-bearing document, as the finished HCL expression text.
 * cdktn inserts a resolvable's resolved STRING into the expression raw, but renders a resolved
 * object or array by passing its already-resolved strings through its own escaping a second time
 * (`$${` -> `$$${`, an expression quoted as text), so the produced value is rendered here: every
 * string an HCL-quoted literal or an expression (`documentString()`), keys as in `protectDocument()`.
 */
function documentExpression(v: any, r: Render, context: cdktn.IResolveContext): string {
  const hcl = (x: any): string => {
    if (typeof x === 'string' || cdktn.Token.isUnresolved(x)) {
      // every string is a token here (quoted literals included), as is zipmap() or a nested Produced: its expression text
      const resolved = context.resolve(x);
      if (['string', 'number', 'boolean'].includes(typeof resolved)) return String(resolved);
      return r.fail(`a value inside a Lazy-produced JSON document resolved to ${describe(resolved)}, which fromCfn cannot render as an expression`);
    }
    if (typeof x === 'number') return JSON.stringify(x); // NaN/Infinity: null, as JSON.stringify
    if (typeof x === 'boolean') return String(x);
    if (x === null || x === undefined) return 'null';
    if (Array.isArray(x)) return `[${x.map(hcl).join(', ')}]`;
    if (isPlainObject(x)) return `{${Object.entries(x).map(([k, y]) => `"${k}" = ${hcl(y)}`).join(', ')}}`; // plain-text keys only: protectDocument() zipmaps the rest
    return r.fail(`a Lazy inside a JSON document produced ${describe(x)}, which has no JSON form`);
  };
  return hcl(protectDocument(v, r, true)); // quoted: a resolved literal is inserted raw
}

/** a token of a string, wrapped in `Produced` when it is a Lazy (whose produced text is data too) */
function produced(token: string, r: Render): string {
  const t = cdktn.Tokenization.reverseString(token).firstToken;
  return t instanceof cdktn.LazyBase ? cdktn.Token.asString(new Produced(t, (x, context) => producedText(x, r, context))) : token;
}

/** a value a Lazy produced where a string goes: a string by `text()`, anything else as it is */
function producedText(v: any, r: Render, context: cdktn.IResolveContext): any {
  // in an expression (a join() argument) a resolved string is inserted raw: quote even plain text
  return typeof v === 'string' ? text(v, r, !!context.suppressBraces, true) : v;
}

/**
 * A Lazy whose produced value is CloudFormation data like any other input, rendered by `render`
 * when it resolves: by `text()` in a string position (`producedText()`), as the attribute's own
 * value in a JSON attribute, by `documentExpression()` inside a document. So
 * `Lazy.anyValue({ produce: () => 'a$' + tok })` keeps its literal text and its token as a direct
 * `'a$' + tok` would.
 */
class Produced implements cdktn.IResolvable {
  public readonly creationStack: string[] = [];
  constructor(
    private readonly lazy: cdktn.IResolvable,
    private readonly render: (v: any, context: cdktn.IResolveContext) => any,
  ) {}
  public resolve(context: cdktn.IResolveContext): any {
    return this.render(this.lazy.resolve(context), context);
  }
  public toString(): string {
    return cdktn.Token.asString(this);
  }
}

class Interp {
  constructor(
    private readonly shape: CfnShape,
    private readonly className: string | undefined,
    private readonly options: FromCfnOptions,
  ) {}

  private fail(path: string, reason: string): never {
    throw new CfnShapeError(this.shape.t, path, reason, this.className);
  }

  public level(id: number, bag: Record<string, any>, path: string): Record<string, any> {
    const level = this.shape.l[id];
    const out: Record<string, any> = {};
    for (const [cfn, value] of Object.entries(bag)) {
      if (value === undefined || value === null) continue;
      const here = path ? `${path}.${cfn}` : cfn;
      if (!Object.prototype.hasOwnProperty.call(level, cfn)) {
        this.fail(here, `unknown property: ${this.shape.t || 'this resource'} has no CloudFormation property of that name at this level`);
      }
      const entry = level[cfn];
      if (entry === 0) {
        this.fail(here, 'a CloudFormation property that awscc has no settable attribute for');
      }
      let type: string, tf: string, ts: string | undefined;
      if (entry === 1) [type, tf] = ['s', snake(cfn)];
      else if (typeof entry === 'string') [type, tf] = [entry, snake(cfn)];
      else [type, tf, ts] = entry as readonly string[];
      out[ts ?? camel(tf)] = this.value(parseType(type), value, here);
    }
    return out;
  }

  /** a string that is exactly one token becomes that token's IResolvable (struct, list, map, number, bool positions) */
  private asResolvable(v: string, path: string): any {
    const parts = cdktn.Tokenization.reverseString(v);
    if (parts.length === 1 && parts.firstToken) return parts.firstToken;
    return this.fail(path, 'a string that concatenates tokens cannot stand for a whole struct, list, map, number or boolean');
  }

  private render(path: string): Render {
    return { escape: this.options.escapeInterpolation !== false, fail: (reason) => this.fail(path, reason) };
  }

  /** a string leaf, list element or map key (a template position), see `text()` */
  private lit(s: string, path: string): string {
    return text(s, this.render(path), false);
  }

  private value(t: Type, v: any, path: string): any {
    if (cdktn.Tokenization.isResolvable(v)) {
      // a Lazy's produced value is data like a value given directly (see `Produced`): a string where a
      // string goes, the string or the document itself where JSON goes
      if (!(v instanceof cdktn.LazyBase)) return v;
      if (t.k === 's') return new Produced(v, (x, context) => producedText(x, this.render(path), context));
      if (t.k === 'j') return new Produced(v, (x, context) => (typeof x === 'string' ? producedText(x, this.render(path), context) : this.value(t, x, path)));
      return v;
    }
    switch (t.k) {
      case 'a':
        return v;
      case 's':
        if (typeof v === 'string') return this.lit(v, path);
        if (typeof v === 'number') return cdktn.Token.isUnresolved(v) ? v : String(v); // a number token resolves to the same reference
        if (typeof v === 'boolean') return String(v);
        if (v instanceof Date) return v.toISOString();
        return this.fail(path, `expected a string, got ${describe(v)}`);
      case 'n':
        if (typeof v === 'number' && Number.isFinite(v)) return v; // NaN/Infinity would render as null: a silent drop
        if (typeof v === 'string') {
          if (cdktn.Token.isUnresolved(v)) return cdktn.Token.asNumber(this.asResolvable(v, path));
          if (DECIMAL.test(v)) return Number(v); // CloudFormation accepts plain decimals only, not "0x10", "1e3" or padded strings
        }
        return this.fail(path, `expected a number, got ${describe(v)}`);
      case 'b':
        if (typeof v === 'boolean') return v;
        if (v === 'true') return true;
        if (v === 'false') return false;
        if (typeof v === 'string' && cdktn.Token.isUnresolved(v)) return this.asResolvable(v, path);
        return this.fail(path, `expected a boolean, got ${describe(v)}`);
      case 'j':
        if (typeof v === 'string') return this.lit(v, path);
        if (typeof v === 'number' || typeof v === 'boolean' || Array.isArray(v) || isPlainObject(v)) {
          if (this.options.encodeJson) return this.options.encodeJson(v);
          if (!containsToken(v)) return this.lit(JSON.stringify(v), path); // JSON.stringify writes a lone surrogate as `\udc00`: exact
          return cdktn.Fn.jsonencode(protectDocument(v, this.render(path)));
        }
        return this.fail(path, `expected JSON-serializable data, got ${describe(v)}`);
      case '@':
        if (typeof v === 'string' && cdktn.Token.isUnresolved(v)) return this.asResolvable(v, path);
        if (!isPlainObject(v)) return this.fail(path, `expected an object, got ${describe(v)}`);
        return this.level(t.id, v, path);
      case '[':
      case '(':
        if (Array.isArray(v)) {
          if (cdktn.Token.isUnresolved(v)) {
            // an encoded list token: scalar lists take it as is, but the struct mappers would render
            // it as `[{}]`, so a list of structs/lists/maps gets the list's own IResolvable back
            return '@[(<'.includes(t.e.k) ? cdktn.Tokenization.reverseList(v) ?? v : v;
          }
          return v.map((el, i) => this.value(t.e, el, `${path}[${i}]`)); // a null element fails in value() with its index
        }
        if (typeof v === 'string' && cdktn.Token.isUnresolved(v)) return this.asResolvable(v, path);
        return this.fail(path, `expected an array, got ${describe(v)}`);
      case '<':
        if (typeof v === 'string' && cdktn.Token.isUnresolved(v)) return this.asResolvable(v, path);
        if (!isPlainObject(v)) return this.fail(path, `expected an object, got ${describe(v)}`);
        return Object.fromEntries(
          Object.entries(v)
            .filter(([, x]) => x !== undefined && x !== null)
            // keys are data, never renamed; Terraform reads JSON object keys as templates, so they get the same treatment
            .map(([k, x]) => {
              if (k === '__proto__') protoKey(this.render(`${path}.${k}`));
              return [this.lit(k, `${path}.${k}`), this.value(t.e, x, `${path}.${k}`)];
            }),
        );
      case '!':
        return this.fail(path, `CloudFormation models this as ${t.cfn}, which awscc types differently; there is no typed equivalent`);
    }
  }
}

const DECIMAL = /^[+-]?(\d+\.?\d*|\.\d+)$/;

/**
 * CloudFormation Properties -> the props object of the `Cc*` class that owns `shape`. Keys of the
 * result are the generated camelCase prop names, ready for the constructor or `_hydrate`.
 */
export function cfnToConfig(
  shape: CfnShape,
  cfnProperties: any,
  options: FromCfnOptions = {},
  className?: string,
): Record<string, any> {
  if (cfnProperties === undefined || cfnProperties === null) return {};
  if (!isPlainObject(cfnProperties)) {
    throw new CfnShapeError(shape.t, '', `Properties must be a plain object, got ${describe(cfnProperties)}`, className);
  }
  return new Interp(shape, className, options).level(0, cfnProperties, '');
}

/** Builds the typed instance: the body of every generated `static _fromCfn`. */
export function fromCfn<T>(
  ctor: CfnShaped<T>,
  scope: any,
  id: string,
  cfnProperties: any,
  options?: FromCfnOptions,
): T {
  return new ctor(scope, id, cfnToConfig(ctor._CFN_SHAPE, cfnProperties, options, ctor.name));
}

/**
 * Fills an instance created props-less (the body of every generated `_hydrateFromCfn`). MERGES: only
 * the keys present in `cfnProperties` are assigned (the generated `_hydrate` skips undefined), so values a user
 * set earlier, and values of an earlier hydrate, survive. A key present in both: the later one wins.
 */
export function hydrateFromCfn(
  instance: { _hydrate(config: any): void },
  cfnProperties: any,
  options?: FromCfnOptions,
): void {
  const ctor = instance.constructor as unknown as CfnShaped<unknown>;
  instance._hydrate(cfnToConfig(ctor._CFN_SHAPE, cfnProperties, options, ctor.name));
}

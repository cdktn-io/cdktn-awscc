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
 * untouched in every position, whole struct and list included.
 *
 * Literal text is escaped for Terraform by default (`escapeInterpolation`): `${`/`%{` in string
 * leaves, and every literal inside a token-bearing JSON document (HCL quoting), see `RawLiteral`.
 */
import * as cdktn from 'cdktn';

/** Options of {@link cfnToConfig}. */
export interface FromCfnOptions {
  /**
   * Encodes an object/array that awscc models as a JSON string. Default: `Fn.jsonencode` when the
   * value contains tokens, else `JSON.stringify` (the exact bytes CloudFormation would store).
   */
  readonly encodeJson?: (value: any) => any;
  /**
   * Escape a literal `${` / `%{` in plain string values and statically encoded JSON documents so
   * Terraform does not interpolate them. Default: true. Strings holding tokens are left alone.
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

function containsToken(v: any): boolean {
  if (cdktn.Token.isUnresolved(v)) return true;
  if (Array.isArray(v)) return v.some(containsToken);
  if (isPlainObject(v)) return Object.values(v).some(containsToken);
  return false;
}

/** a cdktn string-token marker; splitting on it separates the literal parts of a mixed string from its tokens */
const TF_MARKER = /(\$\{TfToken\[[^\]]+\]\})/;
const escapeTemplate = (s: string): string => s.replace(/\$\{/g, () => '$${').replace(/%\{/g, () => '%%{'); // function replacers: `$$` in a replacement string means one `$`

/**
 * A literal string as cdktn must render it. Plain template position: only `$${` / `%%{`. Inside an
 * expression (`Fn.jsonencode(...)`, where cdktn would print the raw text between quotes): an HCL
 * quoted string, so `"`, `\` and control characters survive.
 */
class RawLiteral implements cdktn.IResolvable {
  public readonly creationStack: string[] = [];
  constructor(private readonly text: string) {}
  public resolve(context: cdktn.IResolveContext): any {
    if (!context.suppressBraces) return escapeTemplate(this.text);
    const esc: Record<string, string> = { '\\': '\\\\', '"': '\\"', '\n': '\\n', '\r': '\\r', '\t': '\\t' };
    const q = this.text.replace(/[\\"\u0000-\u001f]/g, (c) => esc[c] ?? `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
    return `"${escapeTemplate(q)}"`;
  }
  public toString(): string {
    return this.text;
  }
}

/**
 * Strings inside a token-bearing document, rendered as HCL expressions. A whole literal becomes one
 * RawLiteral. A string mixing tokens and literals becomes `join("", [...])` over its parts: cdktn
 * would otherwise print it as one quoted template with the literal parts raw (unescaped `"`, `\`, `%{`).
 */
function protectDocument(v: any): any {
  if (typeof v === 'string') {
    const parts = v.split(TF_MARKER);
    if (parts.length === 1) return /[\\"\u0000-\u001f]|\$\{|%\{/.test(v) ? cdktn.Token.asString(new RawLiteral(v)) : v;
    // split() with a capturing group: odd indexes are the token markers
    const pieces = parts.flatMap((p, i) => (i % 2 ? [p] : p === '' ? [] : [cdktn.Token.asString(new RawLiteral(p))]));
    return pieces.length === 1 ? pieces[0] : cdktn.Fn.join('', pieces);
  }
  if (Array.isArray(v)) return v.map(protectDocument);
  if (isPlainObject(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, protectDocument(x)]));
  return v;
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

  /** a literal string leaf: `${` and `%{` would be interpolated by Terraform, so they are escaped unless opted out */
  private lit(s: string): string {
    if (this.options.escapeInterpolation === false) return s;
    // a mixed string keeps its tokens and escapes only the literal parts between them
    return s.split(TF_MARKER).map((p, i) => (i % 2 ? p : escapeTemplate(p))).join('');
  }

  private value(t: Type, v: any, path: string): any {
    if (cdktn.Tokenization.isResolvable(v)) return v;
    switch (t.k) {
      case 'a':
        return v;
      case 's':
        if (typeof v === 'string') return this.lit(v);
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
        if (typeof v === 'string') return this.lit(v);
        if (typeof v === 'number' || typeof v === 'boolean' || Array.isArray(v) || isPlainObject(v)) {
          if (this.options.encodeJson) return this.options.encodeJson(v);
          if (!containsToken(v)) return this.lit(JSON.stringify(v));
          return cdktn.Fn.jsonencode(this.options.escapeInterpolation === false ? v : protectDocument(v));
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
            // keys are data, never renamed; Terraform reads JSON object keys as templates, so `${`/`%{` in them is escaped too
            .map(([k, x]) => [this.lit(k), this.value(t.e, x, `${path}.${k}`)]),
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

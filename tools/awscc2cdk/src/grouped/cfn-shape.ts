// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
/**
 * Per-class, per-LEVEL CloudFormation shape table (coupling ledger row 4): for every nesting level
 * of one awscc resource, each CloudFormation property name -> the terraform name, the generated
 * TypeScript name and a type code that says how to turn a CFN value into a value the `Cc*` props
 * accept. It replaces the flat, level-merged `CFN_PROPERTY_NAME_MAP` as the data a CFN-fragment
 * consumer needs; the shared interpreter is `src/runtime/from-cfn.ts` (copied into `generated/`).
 *
 * Why per level (evidence, awscc 1.109.0): ~90 resources have a CFN name that means something
 * different at two levels, e.g. `AWS::ACMPCA::Certificate` `Value` is a string in one struct and a
 * number in another, `AWS::BedrockAgentCore::OAuth2CredentialProvider` `Tags` is a list of structs
 * at the top and a string map below. A flat map cannot say that, and an unknown key valid only at
 * another level (`PolicyName` under `Tags[]`) would be wrongly accepted.
 *
 * Wire format (a plain JSON-compatible object; `CfnShape` in `src/runtime/from-cfn.ts`):
 *   { v: 1, t: "<CFN type>", l: [Level, ...] }       l[0] is the root level
 *   Level = { "<CfnName>": Entry }
 *   Entry = 1                       string attribute; tf = snake(CfnName), TS name = camel(tf) (the common case)
 *         | "<type>"                same derivation, any other type
 *         | 0                       CFN has this property, awscc has no settable attribute for it
 *         | [type, tf, ts?]         explicit names (1% of entries: CloudWatchLogs -> cloudwatch_logs);
 *                                   `ts` only when it differs from camel(tf)
 *   type  = s n b                   string / number / boolean (scalars are coerced: 5 -> "5", Date ->
 *                                   ISO, "true" -> true)
 *         | j                       tf string, CFN structured: object -> JSON string
 *         | a                       dynamic / untyped: passed through verbatim
 *         | @N                      nested struct, N indexes `l`
 *         | [T] (T) <T>             list / set / map of T (map keys are data, never renamed)
 *         | !<cfn kind>             no typed equivalent (awscc and CFN disagree on structure): error
 * Identical levels are shared (partition refinement over the type graph, so recursive structs work),
 * which is what keeps the table small: `Tag` and every other repeated struct exist once per class.
 */
import { camel, snake } from "../runtime/from-cfn";
import type { SpecDatabase } from "@aws-cdk/service-spec-types";
import { resolvePropertiesAtPath } from "./cfn-recovery";
import { cfnNameForAttribute } from "./cfn-property-map";
import type { AttributeModel } from "./models/attribute-model";
import type { AttributeTypeModel, CollectionAttributeTypeModel } from "./models/attribute-type-model";
import type { Struct } from "./models/struct";

interface CfnType {
  readonly type: string;
  readonly element?: CfnType;
  readonly types?: readonly CfnType[];
}

export interface ShapeEntryData {
  readonly cfn: string;
  /** "" when awscc has no settable attribute for this CFN property */
  readonly tf: string;
  readonly ts: string;
  /** "" for a CFN-only property */
  readonly type: string;
}

export interface CfnShapeData {
  readonly cfnType: string;
  /** levels[0] is the resource's own Properties */
  readonly levels: readonly (readonly ShapeEntryData[])[];
}

function members(t: CfnType | undefined): CfnType[] {
  if (!t) return [];
  return t.type === "union" ? (t.types ?? []).flatMap(members) : [t];
}

function memberOf(t: CfnType | undefined, ...kinds: string[]): CfnType | undefined {
  return members(t).find((m) => kinds.includes(m.type));
}

/** CFN value carries structure a tf *string* can only hold as JSON. */
function needsJson(t: CfnType | undefined): boolean {
  const ms = members(t);
  if (ms.some((m) => ["json", "ref", "map", "tag"].includes(m.type))) return true;
  return ms.length === 1 && ms[0].type === "array";
}

function describeCfn(t: CfnType | undefined): string {
  if (!t) return "unknown";
  if (t.type === "union") return `union(${(t.types ?? []).map(describeCfn).join("|")})`;
  if (t.type === "array" || t.type === "map") return `${t.type}<${describeCfn(t.element)}>`;
  return t.type === "ref" || t.type === "tag" ? "object" : t.type;
}

class Builder {
  private readonly ids = new Map<Struct | "root", number>();
  private readonly raw: ShapeEntryData[][] = [];

  constructor(
    private readonly db: SpecDatabase,
    private readonly cfnType: string,
  ) {}

  public build(rootAttributes: readonly AttributeModel[]): CfnShapeData {
    this.levelOf("root", [], rootAttributes);
    return this.intern();
  }

  private levelOf(key: Struct | "root", path: readonly string[], attributes: readonly AttributeModel[]): number {
    const known = this.ids.get(key);
    if (known !== undefined) return known;
    const id = this.raw.length;
    this.ids.set(key, id);
    const entries: ShapeEntryData[] = [];
    this.raw.push(entries);

    const props = resolvePropertiesAtPath(this.db, this.cfnType, path) as Record<string, { type: CfnType }> | undefined;
    if (!props) return id; // no CFN object at this path: nothing a CFN value can address
    const cfnKeys = Object.keys(props);
    const matched = new Set<string>();
    for (const att of attributes) {
      if (!att.isAssignable) continue; // read-only on the awscc side: handled as CFN-only below
      const cfn = cfnNameForAttribute(this.cfnType, cfnKeys, att.terraformName, path.length === 0);
      if (cfn === undefined) continue;
      if (matched.has(cfn)) throw new Error(`${this.cfnType}: two awscc attributes map to CFN ${cfn} at [${path.join(".")}]`);
      matched.add(cfn);
      entries.push({
        cfn,
        tf: att.terraformName,
        ts: att.name,
        type: this.typeOf(att.type, props[cfn].type),
      });
    }
    for (const cfn of cfnKeys) if (!matched.has(cfn)) entries.push({ cfn, tf: "", ts: "", type: "" });
    entries.sort((a, b) => (a.cfn < b.cfn ? -1 : a.cfn > b.cfn ? 1 : 0));
    return id;
  }

  private typeOf(model: AttributeTypeModel, cfn: CfnType | undefined): string {
    const mismatch = (): string => `!${describeCfn(cfn)}`;
    switch (model.typeModelType) {
      case "simple": {
        const kind = (model as unknown as { type?: string }).type ?? "any";
        if (kind === "string") return needsJson(cfn) ? "j" : "s";
        if (kind === "number") return "n";
        if (kind === "boolean") return "b";
        return "a";
      }
      case "struct": {
        if (!memberOf(cfn, "ref", "tag")) return mismatch();
        const struct = model.struct!;
        return `@${this.levelOf(struct, struct.path, struct.assignableAttributes)}`;
      }
      case "list":
      case "set": {
        const arr = memberOf(cfn, "array");
        if (!arr) return mismatch();
        const inner = this.typeOf((model as CollectionAttributeTypeModel).elementType, arr.element);
        if ((model as unknown as { isSingleItem?: boolean }).isSingleItem) return inner;
        return model.typeModelType === "list" ? `[${inner}]` : `(${inner})`;
      }
      case "map": {
        const map = memberOf(cfn, "map");
        if (!map) return mismatch();
        return `<${this.typeOf((model as CollectionAttributeTypeModel).elementType, map.element)}>`;
      }
      default:
        return "a";
    }
  }

  /** merge identical levels (bisimulation, so recursive structs share too) and renumber from the root */
  private intern(): CfnShapeData {
    const refs = (type: string): number[] => [...type.matchAll(/@(\d+)/g)].map((m) => Number(m[1]));
    const remap = (type: string, cls: readonly number[]): string => type.replace(/@(\d+)/g, (_m, n: string) => `@${cls[Number(n)]}`);
    const sig = (entries: readonly ShapeEntryData[], cls: readonly number[]): string =>
      JSON.stringify(entries.map((e) => [e.cfn, e.tf, e.ts, remap(e.type, cls)]));

    let cls = this.raw.map(() => 0);
    let count = 1;
    for (;;) {
      const seen = new Map<string, number>();
      const next = this.raw.map((entries, i) => {
        const key = `${cls[i]}|${sig(entries, cls)}`;
        if (!seen.has(key)) seen.set(key, seen.size);
        return seen.get(key)!;
      });
      const nextCount = new Set(next).size;
      cls = next;
      if (nextCount === count) break;
      count = nextCount;
    }

    // deterministic numbering: depth-first from the root in CFN-name order
    const order: number[] = [];
    const finalId = new Map<number, number>();
    const rep = new Map<number, number>();
    this.raw.forEach((_e, i) => { if (!rep.has(cls[i])) rep.set(cls[i], i); });
    const visit = (c: number): void => {
      if (finalId.has(c)) return;
      finalId.set(c, order.length);
      order.push(c);
      for (const e of this.raw[rep.get(c)!]) for (const r of refs(e.type)) visit(cls[r]);
    };
    visit(cls[0]);
    const levels = order.map((c) =>
      this.raw[rep.get(c)!].map((e) => ({
        ...e,
        type: e.type.replace(/@(\d+)/g, (_m, n: string) => `@${finalId.get(cls[Number(n)])}`),
      })),
    );
    return { cfnType: this.cfnType, levels };
  }
}

/** Builds the shape table of one resource; an unmatched awscc resource (`cfnType` "") gets an empty root. */
export function buildResourceCfnShape(
  db: SpecDatabase,
  cfnType: string,
  rootAttributes: readonly AttributeModel[],
): CfnShapeData {
  if (!cfnType) return { cfnType: "", levels: [[]] };
  return new Builder(db, cfnType).build(rootAttributes);
}

const IDENT = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
const key = (k: string): string => (IDENT.test(k) ? k : JSON.stringify(k));

/** The table as a TypeScript object literal (one level per line, deterministic). */
export function renderCfnShape(shape: CfnShapeData): string {
  const level = (entries: readonly ShapeEntryData[]): string =>
    `{${entries
      .map((e) => {
        let v: string;
        if (e.type === "") v = "0";
        else if (snake(e.cfn) === e.tf && camel(e.tf) === e.ts) v = e.type === "s" ? "1" : JSON.stringify(e.type);
        else v = `[${JSON.stringify(e.type)},${JSON.stringify(e.tf)}${camel(e.tf) === e.ts ? "" : `,${JSON.stringify(e.ts)}`}]`;
        return `${key(e.cfn)}:${v}`;
      })
      .join(",")}}`;
  return `{v:1,t:${JSON.stringify(shape.cfnType)},l:[\n${shape.levels.map((l) => `        ${level(l)}`).join(",\n")}\n    ]}`;
}

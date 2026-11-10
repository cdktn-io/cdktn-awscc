// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
/**
 * Typed coercion entries: per resource, the property paths whose awscc terraform value has a
 * different *kind* than the CFN value a renderer receives, plus the collection kind of every
 * collection-typed awscc attribute. Derived by walking the awscc provider schema's types and the
 * CFN spec's property types in parallel (joined by `normalizeKey`, as the property map does) —
 * never from attribute names.
 *
 * Path syntax (CFN property names): `.` descends into an object, `[]` into the elements of a
 * list/set, `{}` into the values of a map — e.g. `Policies[].PolicyDocument`.
 *
 * Kinds:
 * - `json-string`: tf attribute is a plain string, CFN value is structured (json / object / array).
 *   The renderer must serialize an object value to a JSON string.
 * - `list` | `set` | `map`: the tf collection kind at that path. `cfn` is present only when the CFN
 *   side is not the natural counterpart (`array` for list/set, `map` for map), naming what it is.
 */
import type { SpecDatabase } from "@aws-cdk/service-spec-types";
import { normalizeKey } from "../cfn-map";
import { resolvePropertiesAtPath } from "../grouped/cfn-recovery";

export type CoercionKind = "json-string" | "list" | "set" | "map";

export interface Coercion {
  readonly path: string;
  readonly kind: CoercionKind;
  readonly cfn?: string;
}

interface CfnType {
  readonly type: string;
  readonly element?: CfnType;
  readonly types?: readonly CfnType[];
}

type Props = Record<string, { type: CfnType }>;

/** CFN type kinds that carry structure (not a JSON-able scalar). */
const STRUCTURED = new Set(["json", "ref", "array", "map"]);

function isStructured(t: CfnType | undefined): boolean {
  if (!t) return false;
  if (t.type === "union") return (t.types ?? []).some(isStructured);
  return STRUCTURED.has(t.type);
}

/** The member of `t` (or `t` itself) of the given type; a union yields its first such member. */
function member(t: CfnType | undefined, type: "array" | "map"): CfnType | undefined {
  if (!t) return undefined;
  if (t.type === type) return t;
  if (t.type === "union") return (t.types ?? []).find((m) => m.type === type);
  return undefined;
}

function cfnShapeMismatch(t: CfnType | undefined, expected: "array" | "map"): string | undefined {
  if (!t) return undefined;
  if (t.type === expected) return undefined;
  if (t.type === "union" && (t.types ?? []).some((m) => m.type === expected)) return undefined;
  return t.type === "ref" ? "object" : t.type;
}

export function buildResourceCoercions(db: SpecDatabase, cfnType: string, resourceAttributes: Record<string, any>): Coercion[] {
  const out: Coercion[] = [];
  if (!cfnType) return out;

  const visitAttributes = (attrs: Record<string, any>, tfPath: readonly string[], cfnPath: string): void => {
    const props = resolvePropertiesAtPath(db, cfnType, tfPath) as Props | undefined;
    if (!props) return; // no CFN counterpart for this struct: nothing a CFN-shaped value can address
    for (const name of Object.keys(attrs).sort()) {
      const key = normalizeKey(name);
      const cfnName = Object.keys(props).find((k) => normalizeKey(k) === key);
      if (cfnName === undefined) continue;
      const path = cfnPath ? `${cfnPath}.${cfnName}` : cfnName;
      const att = attrs[name];
      const cfn = props[cfnName].type;

      if (att.nested_type) {
        const mode: string = att.nested_type.nesting_mode;
        let childPath = path;
        if (mode === "list" || mode === "set") {
          out.push(collection(path, mode, cfn, "array"));
          childPath = `${path}[]`;
        } else if (mode === "map") {
          out.push(collection(path, "map", cfn, "map"));
          childPath = `${path}{}`;
        }
        visitAttributes(att.nested_type.attributes ?? {}, [...tfPath, name], childPath);
      } else if (att.type !== undefined) {
        visitType(att.type, path, cfn);
      }
    }
  };

  const visitType = (tfType: unknown, path: string, cfn: CfnType | undefined): void => {
    if (tfType === "string") {
      if (isStructured(cfn)) out.push({ path, kind: "json-string" });
      return;
    }
    if (!Array.isArray(tfType)) return; // number / bool: same kind on both sides
    const [kind, element] = tfType as [string, unknown];
    if (kind === "list" || kind === "set") {
      out.push(collection(path, kind, cfn, "array"));
      visitType(element, `${path}[]`, member(cfn, "array")?.element);
    } else if (kind === "map") {
      out.push(collection(path, "map", cfn, "map"));
      visitType(element, `${path}{}`, member(cfn, "map")?.element);
    }
  };

  visitAttributes(resourceAttributes, [], "");
  return out.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
}

function collection(path: string, kind: "list" | "set" | "map", cfn: CfnType | undefined, expected: "array" | "map"): Coercion {
  const mismatch = cfnShapeMismatch(cfn, expected);
  return mismatch === undefined ? { path, kind } : { path, kind, cfn: mismatch };
}

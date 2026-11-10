// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
/**
 * Ref table: what CloudFormation `Ref` returns for a resource, expressed as terraform attribute
 * name(s). Derived from the CFN registry schema's `primaryIdentifier` (carried by
 * `@aws-cdk/aws-service-spec`), mapped through the same property/attribute maps the bindings
 * carry. Anything that cannot be mapped is recorded `unresolved` with the reason — never guessed
 * (in particular never silently replaced by awscc's computed `id`).
 */
import type { SpecDatabase } from "@aws-cdk/service-spec-types";
import type { RefOverrideEntry } from "./cfn-type-index";

export type RefUnresolvedReason = "no-primary-identifier" | "attribute-not-found";

export type RefEntry =
  | {
      readonly status: "resolved";
      /** tf attribute name(s), in primaryIdentifier order; a dotted value is an attribute path */
      readonly attributes: readonly string[];
      /** true when the CFN identifier has several parts (CFN joins them with `|`) */
      readonly composite: boolean;
      readonly source: "primaryIdentifier" | "override";
    }
  | {
      readonly status: "unresolved";
      readonly reason: RefUnresolvedReason;
      /** the CFN identifier parts, when the spec has any */
      readonly identifier?: readonly string[];
      /** the identifier parts with no tf counterpart */
      readonly missing?: readonly string[];
    };

export function primaryIdentifierOf(db: SpecDatabase, cfnType: string): readonly string[] {
  const hits = (db as any).lookup("resource", "cloudFormationType", "equals", cfnType);
  const id = hits.length > 0 ? hits[0].primaryIdentifier : undefined;
  return Array.isArray(id) ? id : [];
}

export function buildResourceRef(
  db: SpecDatabase,
  cfnType: string,
  propertyMap: Readonly<Record<string, string>>,
  attributeMap: Readonly<Record<string, string>>,
  rootAttributeNames: ReadonlySet<string>,
  override?: RefOverrideEntry,
): RefEntry {
  if (override) {
    return { status: "resolved", attributes: [...override.attributes], composite: override.composite, source: "override" };
  }
  const identifier = primaryIdentifierOf(db, cfnType);
  if (identifier.length === 0) return { status: "unresolved", reason: "no-primary-identifier" };

  const attributes: string[] = [];
  const missing: string[] = [];
  for (const part of identifier) {
    // A writable property wins over a read-only attribute of the same name (plan-time-known input).
    // The property map is flat-merged across nested structs, so only trust a hit that is actually
    // a top-level attribute of this resource.
    const prop = propertyMap[part];
    const tf = prop !== undefined && rootAttributeNames.has(prop) ? prop : attributeMap[part];
    if (tf === undefined) missing.push(part);
    else attributes.push(tf);
  }
  if (missing.length > 0) return { status: "unresolved", reason: "attribute-not-found", identifier, missing };
  return { status: "resolved", attributes, composite: identifier.length > 1, source: "primaryIdentifier" };
}

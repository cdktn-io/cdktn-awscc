// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
/**
 * Ref table: what CloudFormation `Ref` returns for a resource, expressed as terraform attribute
 * name(s). Derived from the identifier `@aws-cdk/aws-service-spec` records for `{ Ref }`
 * (`cfnRefIdentifier`, falling back to the Cloud Control `primaryIdentifier` it defaults to),
 * mapped through the same property/attribute maps the bindings carry. Anything that cannot be mapped is recorded `unresolved` with the reason — never guessed
 * (in particular never silently replaced by awscc's computed `id`, which is used only when the
 * primaryIdentifier is exactly `[Id]`, where it is the same value).
 */
import type { SpecDatabase } from "@aws-cdk/service-spec-types";
import { CFN_ID_NAME, idValueAttribute } from "../grouped/cfn-id-rename";
import type { RefOverrideEntry } from "./cfn-type-index";

export type RefUnresolvedReason = "no-primary-identifier" | "attribute-not-found";

export type RefEntry =
  | {
      readonly status: "resolved";
      /** tf attribute name(s), in primaryIdentifier order; a dotted value is an attribute path */
      readonly attributes: readonly string[];
      /** true when the CFN identifier has several parts (CFN joins them with `|`) */
      readonly composite: boolean;
      readonly source: "cfnRefIdentifier" | "primaryIdentifier" | "override";
    }
  | {
      readonly status: "unresolved";
      readonly reason: RefUnresolvedReason;
      /** the CFN identifier parts, when the spec has any */
      readonly identifier?: readonly string[];
      /** the identifier parts with no tf counterpart */
      readonly missing?: readonly string[];
    };

/**
 * The CFN identifier parts `{ Ref }` returns. `cfnRefIdentifier` is the spec's own statement of
 * that; `primaryIdentifier` is the Cloud Control identifier, which it defaults to when absent but
 * which differs for 57 resources (e.g. EC2::EIP, ApiGateway::Resource, ECS::Service).
 */
export function refIdentifierOf(
  db: SpecDatabase,
  cfnType: string,
): { readonly parts: readonly string[]; readonly source: "cfnRefIdentifier" | "primaryIdentifier" } {
  const hits = (db as any).lookup("resource", "cloudFormationType", "equals", cfnType);
  const refId = hits.length > 0 ? hits[0].cfnRefIdentifier : undefined;
  if (Array.isArray(refId) && refId.length > 0) return { parts: refId, source: "cfnRefIdentifier" };
  const id = hits.length > 0 ? hits[0].primaryIdentifier : undefined;
  return { parts: Array.isArray(id) ? id : [], source: "primaryIdentifier" };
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
  const { parts: identifier, source } = refIdentifierOf(db, cfnType);
  if (identifier.length === 0) return { status: "unresolved", reason: "no-primary-identifier" };

  const attributes: string[] = [];
  const missing: string[] = [];
  for (const part of identifier) {
    // A writable property wins over a read-only attribute of the same name (plan-time-known input).
    // The property map is flat-merged across nested structs, so only trust a hit that is actually
    // a top-level attribute of this resource.
    // CFN `Id` is the one name resolved explicitly: awscc's own `id` is the Cloud Control identifier
    // and the flat-merged property map may carry a nested struct's `id` under the same key.
    const prop = propertyMap[part];
    const tf =
      part === CFN_ID_NAME
        ? idValueAttribute(db, cfnType, rootAttributeNames)
        : prop !== undefined && rootAttributeNames.has(prop)
          ? prop
          : attributeMap[part];
    if (tf === undefined) missing.push(part);
    else attributes.push(tf);
  }
  if (missing.length > 0) return { status: "unresolved", reason: "attribute-not-found", identifier, missing };
  return { status: "resolved", attributes, composite: identifier.length > 1, source };
}

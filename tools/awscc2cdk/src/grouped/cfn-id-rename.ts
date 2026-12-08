// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
/**
 * awscc renames a CloudFormation `Id` property/attribute to `<resource>_id` (`security_group_id`,
 * `permission_id`, `vpc_cidr_block_id`, ...) because its own top-level `id` is the Cloud Control
 * identifier (the `|`-joined primary identifier), a different value. A top-level CFN `Id` must
 * therefore never map to `id`; it maps to the renamed attribute or to nothing.
 */
import type { SpecDatabase } from "@aws-cdk/service-spec-types";
import { normalizeKey } from "../cfn-map";

/** The CFN property/attribute name that awscc renames. */
export const CFN_ID_NAME = "Id";

/** `normalizeKey` of the awscc attribute that carries a resource's CFN `Id`: `<ResourceName>Id`. */
export function renamedIdKey(cfnType: string): string {
  const resourceName = cfnType.split("::").slice(2).join("");
  return normalizeKey(`${resourceName}Id`);
}

/** The top-level terraform attribute carrying the CFN `Id` of `cfnType`, if awscc has one. */
export function renamedIdAttribute(cfnType: string, rootAttributeNames: Iterable<string>): string | undefined {
  const want = renamedIdKey(cfnType);
  for (const name of rootAttributeNames) if (normalizeKey(name) === want) return name;
  return undefined;
}

/**
 * The terraform attribute carrying the *value* of CFN `Id` for use as a Ref/GetAtt target: the
 * renamed `<resource>_id` if awscc has one, else awscc's own `id` but only when the spec's
 * `primaryIdentifier` is exactly `[Id]` - then the Cloud Control identifier (parts joined with `|`)
 * is that single part, so `id` is the same value. Never `id` for composites or other identifiers.
 */
export function idValueAttribute(db: SpecDatabase, cfnType: string, rootAttributeNames: ReadonlySet<string> | readonly string[]): string | undefined {
  const names = new Set(rootAttributeNames);
  const renamed = renamedIdAttribute(cfnType, names);
  if (renamed !== undefined) return renamed;
  const hits = (db as any).lookup("resource", "cloudFormationType", "equals", cfnType);
  const primary: unknown = hits.length > 0 ? hits[0].primaryIdentifier : undefined;
  const single = Array.isArray(primary) && primary.length === 1 && primary[0] === CFN_ID_NAME;
  return single && names.has("id") ? "id" : undefined;
}

// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
/**
 * awscc renames a CloudFormation `Id` property/attribute to `<resource>_id` (`security_group_id`,
 * `permission_id`, `vpc_cidr_block_id`, ...) because its own top-level `id` is the Cloud Control
 * identifier (the `|`-joined primary identifier), a different value. A top-level CFN `Id` must
 * therefore never map to `id`; it maps to the renamed attribute or to nothing.
 */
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

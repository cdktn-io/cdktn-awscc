// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
/**
 * Per-resource CFN PascalCase-name -> terraform snake_case-key map (open-constructs/
 * cdktn-planning#1, evaluated in cdktn-grouped-resources/docs/planning-issue-1-impact.md): the
 * Phase-2 bridge's `TerraformIntrinsicResolver` needs to translate PascalCase property-bag
 * literals embedded in unmodified aws-cdk-lib intrinsic calls (e.g. `Fn.conditionIf(..., {
 * EncryptionType, KeyId })`) into the awscc terraform attribute names — a mapping that is not
 * mechanically derivable (`Ipv4IpamPoolId` -> `ipv_4_ipam_pool_id`, not `ipv4_ipam_pool_id`).
 *
 * Emission is opt-in (`GenerateGroupedOptions#emitCfnPropertyMap`, default off) — see
 * `grouped-generate.ts`.
 */
import type { SpecDatabase } from "@aws-cdk/service-spec-types";
import { normalizeKey } from "../cfn-map";
import { resolvePropertiesAtPath } from "./cfn-recovery";
import { CFN_ID_NAME, renamedIdKey } from "./cfn-id-rename";
import type { AttributeModel } from "./models/attribute-model";
import type { Struct } from "./models/struct";

/**
 * The CFN property name a terraform attribute at one level corresponds to (by `normalizeKey`), or
 * `undefined` when the level has no counterpart. Shared by the flat property map and the per-level
 * shape table (`cfn-shape.ts`) so both resolve the top-level `Id` rename identically.
 */
export function cfnNameForAttribute(
  cfnType: string,
  cfnKeys: readonly string[],
  terraformName: string,
  topLevel: boolean,
): string | undefined {
  const key = normalizeKey(terraformName);
  let propName = cfnKeys.find((k) => normalizeKey(k) === key);
  if (topLevel && cfnKeys.includes(CFN_ID_NAME)) {
    // Top level only: awscc's `id` is the Cloud Control identifier, not CFN `Id`, which awscc
    // renames to `<resource>_id` (see cfn-id-rename.ts).
    if (propName === CFN_ID_NAME) propName = undefined;
    if (propName === undefined && key === renamedIdKey(cfnType)) propName = CFN_ID_NAME;
  }
  return propName;
}

/**
 * One flat, resource-wide map, merged across the resource's own top-level properties and every
 * nested struct's properties, keyed by the literal CFN PascalCase property name.
 *
 * Flat-merged, not per-struct: `scripts/cfn-property-map-prestudy.ts` (run once over the full
 * pinned awscc 1.98.0 schema / CFN spec — see that script's header comment for the numbers) found
 * zero cases — globally across the whole schema, and within any single resource's own nested
 * tree — where the same CFN PascalCase name needs two different terraform spellings. Merging
 * therefore loses no information, and is what a consumer that recursively walks an unknown object
 * literal (`TerraformIntrinsicResolver`) actually wants: one lookup table per resource, not one
 * per nesting level the caller would otherwise have to track alongside its walk. That premise is
 * enforced: a CFN name with two tf spellings in one resource (or a nested `Id` where the top-level
 * `Id` is deliberately unmapped) throws.
 *
 * Returns an empty object when `cfnType` is `""` (the awscc resource has no matching CFN
 * resource — `grouped-generate.ts`'s fallback-plan case) or when nothing matched; callers skip
 * emitting the static property entirely in that case, so an unmatched resource's output is
 * unaffected by the flag.
 */
export function buildResourceCfnPropertyMap(
  db: SpecDatabase,
  cfnType: string,
  rootAttributes: readonly AttributeModel[],
  structs: readonly Struct[],
): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cfnType) return result;

  const levels: { readonly path: readonly string[]; readonly attributes: readonly AttributeModel[] }[] = [
    { path: [], attributes: rootAttributes },
    ...structs.map((s) => ({ path: s.path, attributes: s.attributes })),
  ];
  let topLevelIdUnmapped = false;

  for (const level of levels) {
    const properties = resolvePropertiesAtPath(db, cfnType, level.path);
    if (!properties) continue; // path doesn't correspond to an object-typed CFN property
    const cfnKeys = Object.keys(properties);

    for (const att of level.attributes) {
      const terraformName = att.terraformName;
      if (!terraformName) continue;
      const propName = cfnNameForAttribute(cfnType, cfnKeys, terraformName, level.path.length === 0);
      if (propName === undefined) continue; // no CFN counterpart at this level: skip (per plan)
      if (level.path.length > 0 && propName === CFN_ID_NAME && topLevelIdUnmapped) {
        throw new Error(`${cfnType}: nested CFN Id maps to ${terraformName}, but the top-level CFN Id has no tf key; the flat property map cannot express both`);
      }
      // The flat merge is only sound while one CFN name has one tf spelling per resource; a schema
      // bump that breaks that must fail here, not silently keep whichever level came first.
      const existing = result[propName];
      if (existing !== undefined && existing !== terraformName) {
        throw new Error(`${cfnType}: CFN property ${propName} maps to both ${existing} and ${terraformName} (at ${level.path.join(".")}); the flat property map cannot express both`);
      }
      result[propName] = terraformName;
    }
    if (level.path.length === 0) topLevelIdUnmapped = cfnKeys.includes(CFN_ID_NAME) && !(CFN_ID_NAME in result);
  }

  return result;
}

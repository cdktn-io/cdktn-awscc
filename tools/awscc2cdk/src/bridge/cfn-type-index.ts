// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
/**
 * CfnTypeIndex: CFN resource type -> where a synthesis backend renders it.
 *
 * Two layers, deliberately kept apart:
 * - `generated`: derived from the same awscc <-> CFN join the generator uses (`planResources`), so
 *   it is exactly the set of `Cc*` bindings that exist. Never hand-edited.
 * - `overrides`: curated, checked in (`overrides.json`) — types awscc cannot render 1:1.
 *
 * A CFN type present in neither layer is `unsupported`. Absence is the signal; there is no
 * "unsupported" record to look up.
 */
import type { PlannedResource } from "../grouped-generate";
import { className as ccClassName } from "../naming";

export type OverrideKind = "decompose" | "aws-provider" | "cfncompat";

export interface DecomposeTarget {
  /** the CFN property listing the principals (e.g. `Roles`) */
  readonly property: string;
  readonly tfType: string;
  /** the top-level tf attribute of the child that receives each principal (e.g. `role_name`) */
  readonly principalKey: string;
  /**
   * the CFN type whose generated entry (same module) is this child: its `properties` / `coercions`
   * apply to the child, so the consumer reuses them instead of guessing (e.g. `AWS::IAM::RolePolicy`)
   */
  readonly childCfnType: string;
}

/** `decompose` only: the parent has no faithful `Ref`/`Fn::GetAtt` target — a consumer must not emit one. */
export interface NoFaithfulRef {
  readonly reason: string;
}

export interface OverrideEntry {
  readonly kind: OverrideKind;
  /** single-target kinds (`aws-provider`, `cfncompat`) */
  readonly tfType?: string;
  readonly binding?: string;
  /** `decompose` only: one child resource per element of each listed property */
  readonly targets?: readonly DecomposeTarget[];
  /**
   * `decompose` only: CFN properties of the parent copied verbatim onto every child (named by the
   * parent's CFN spelling, which is also the child's). The generator checks each exists in every
   * child's property map and adds the children's (agreeing) coercions as `copiedCoercions`.
   */
  readonly copiedProperties?: readonly string[];
  /** present when the resource has no usable `Ref` (one parent, many children); absent otherwise */
  readonly noRef?: NoFaithfulRef;
  readonly note?: string;
}

export interface RefOverrideEntry {
  readonly attributes: readonly string[];
  readonly composite: boolean;
  readonly note?: string;
}

export interface Overrides {
  readonly types: Readonly<Record<string, OverrideEntry>>;
  readonly refs: Readonly<Record<string, RefOverrideEntry>>;
}

export interface GeneratedTypeEntry {
  readonly tfType: string;
  /** module directory, e.g. `aws-iam` */
  readonly module: string;
  readonly className: string;
  /** `submodule.Class`, jsii spelling, e.g. `aws_iam.CcRole` */
  readonly binding: string;
}

export interface CfnTypeIndex {
  readonly generated: Readonly<Record<string, GeneratedTypeEntry>>;
  readonly overrides: Readonly<Record<string, OverrideEntry>>;
}

const OVERRIDE_KINDS: readonly OverrideKind[] = ["decompose", "aws-provider", "cfncompat"];

export function generatedEntryFor(p: PlannedResource): GeneratedTypeEntry {
  const cls = ccClassName(p.cfnResourceName, p.suffix);
  return { tfType: p.awsccName, module: p.moduleDir, className: cls, binding: `${p.moduleSymbol}.${cls}` };
}

/**
 * Builds the index from planned (matched) resources plus curated overrides, enforcing the
 * invariants that keep the override layer honest: it may never shadow a generated entry (the
 * signal that awscc gained the type and the override should be deleted), every entry must be
 * well-formed for its kind, and `decompose` targets must be real awscc resources.
 */
export function buildCfnTypeIndex(
  planned: readonly PlannedResource[],
  overrides: Overrides,
  awsccResourceNames: ReadonlySet<string>,
): CfnTypeIndex {
  const generated: Record<string, GeneratedTypeEntry> = {};
  for (const p of planned) {
    if (!p.cfnType) continue; // unmatched awscc resource: no CFN type to route from
    generated[p.cfnType] = generatedEntryFor(p);
  }

  const out: Record<string, OverrideEntry> = {};
  for (const [cfnType, entry] of Object.entries(overrides.types)) {
    if (cfnType in generated) {
      throw new Error(`override for ${cfnType} shadows a generated entry (${generated[cfnType].tfType}); delete the override`);
    }
    if (!OVERRIDE_KINDS.includes(entry.kind)) {
      throw new Error(`override for ${cfnType}: unknown kind ${JSON.stringify(entry.kind)}`);
    }
    if (entry.kind === "decompose") {
      if (!entry.targets || entry.targets.length === 0) {
        throw new Error(`override for ${cfnType}: kind decompose needs at least one target`);
      }
      for (const t of entry.targets) {
        if (!t.property || !t.principalKey || !t.childCfnType) {
          throw new Error(`override for ${cfnType}: decompose target ${t.tfType} needs property, principalKey and childCfnType`);
        }
        if (!awsccResourceNames.has(t.tfType)) {
          throw new Error(`override for ${cfnType}: decompose target ${t.tfType} is not an awscc resource in the pinned schema`);
        }
      }
    } else if (!entry.tfType) {
      throw new Error(`override for ${cfnType}: kind ${entry.kind} needs a tfType`);
    }
    out[cfnType] = entry;
  }

  return { generated, overrides: out };
}

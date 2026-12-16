# Vendored sources

Copied, then adapted minimally (plan §2, §5 step 1). cdktf-named symbols inherited from
cdk-terrain are deliberate migration-compat names and are never renamed.

Adaptations made beyond copying (all mechanical, no behaviour change):

* `src/vendored/cdktn/models/struct.ts`, `.../models/attribute-type-model.ts`,
  `.../models/supported-stored-classes.ts`, `.../emitter/struct-emitter.ts`: the import of the
  package-local `util.ts` (`downcaseFirst`/`uppercaseFirst`) was `../../../util` in cdk-terrain
  (three directories up from `src/get/generator/{models,emitter}`); the vendored tree is two
  directories shallower (`src/vendored/cdktn/{models,emitter}` with `util.ts` alongside
  `cdktn/`), so the import became `../util`.
* `src/vendored/spec2cdk/util/jsii.ts`: originally imported the `../naming` barrel
  (`naming/index.ts`, re-exporting `conventions.ts` + `doclink.ts`). Only `conventions.ts` is in
  the vendored set (per plan §2 — `doclink.ts` is not on the list and nothing here uses it), so
  the import was pointed straight at it: `../naming/conventions`. `namespaceToModuleDefinition`
  only ever used `naming.modulePartsFromNamespace`, which lives in `conventions.ts`, so this is
  not a behavioural change.

**Iteration 3 refresh of `scope-map.json`** (CONTRACT.md "Iteration 3 — scope map"): re-fetched from
`aws/aws-cdk` **main** at commit `6808bb7e04d64a903a73ad56a7879c75019a5908` (2026-08-28) via
`gh api "repos/aws/aws-cdk/contents/packages/aws-cdk-lib/scripts/scope-map.json?ref=6808bb7e04d64a903a73ad56a7879c75019a5908" --jq .content | base64 -d`,
**not** from the local `~/cdk/aws-cdk` checkout the other spec2cdk rows below are pinned to (that
checkout is at `a9e6639d…`, the scope map's own previous commit) — this one file is therefore
ahead of the rest of the vendored tree by design: 302 entries (was 292), **+**
`aws-artifact`, `aws-backupsearch`, `aws-cognitosync`, `aws-networkflowmonitor`, `aws-scn`,
`aws-states`, `aws-storagegateway`, `aws-thinclient`, `aws-transcribe`, `aws-usernotifications`,
`aws-wellarchitected`; **−** `aws-dataexchange`. The refresh changes no existing namespace's winning
module, so iterations 1–2 stay green.

**Iteration 3b, finding 6**: the copy committed above had been JSON-round-tripped (in `aws-kinesisanalytics`, `deprecated` had moved ahead of `namespace`/`suffix` — the byte-for-byte "unmodified" claim below was wrong). Re-copied verbatim with the same command; the bytes now hash to sha256 `24633aa19d9e1076f597c8af470e87d40c0f65bc509c624b2707bdab24dfa2d2` (32677 bytes), and upstream's `namespace`, `suffix`, `deprecated` key order survives in `AWS::KinesisAnalyticsV2`. Resolution is unaffected — iterations 1–3 stay green on these bytes.

**aws-cdk-lib v2.275.0 refresh** (spec bump to `@aws-cdk/aws-service-spec` 0.1.222, the version
v2.275.0 pins): the scope map now tracks the aws-cdk-lib release the bridge serves, not `main`.
Copied verbatim with `git show v2.275.0:packages/aws-cdk-lib/scripts/scope-map.json` (commit
`de532360ea9203cfe43029d3f33083932576fba5`, in the `~/cdktn/aws-cdk-seam` fork checkout): sha256 `5e50bc72240968914ed23407c6df43b6f44f918b297e5a46d91811cead748886` (34763 bytes), 319 entries.
It lists all 12 namespaces the previous copy needed auto-extended, under the same module names, and
drops 7 modules whose CFN types left the spec (`aws-artifact`, `aws-backupsearch`, `aws-cognitosync`,
`aws-controlcatalog`, `aws-states`, `aws-thinclient`, `aws-usernotifications`; no awscc resource uses
them). `aws-eks-v2` also claims `AWS::EKS`; `aws-eks` still wins by sort order. The vendored spec2cdk
`.ts` files are unchanged between `a9e6639d` and v2.275.0, so they needed no update for the newer
`@aws-cdk/service-spec-types` 0.0.288.

**aws-cdk-lib v2.278.0 check** (2026-12-09, spec bump to `@aws-cdk/aws-service-spec` 0.1.234 /
`@aws-cdk/service-spec-types` 0.0.300, the versions v2.278.0 pins): no re-copy. `scope-map.json` and the
three vendored spec2cdk `.ts` files are byte-identical between v2.275.0 (`de532360`) and v2.278.0
(`56ba5621`), so the rows keep their origin commits.

**cdktn v0.25.1 refresh** (2026-12-06, dependency bump to cdktn 0.25.1): the `src/vendored/cdktn/**`
rows now point at cdk-terrain tag `v0.25.1` (`4c32282398d83ae2fa5a4be74a424201f1c90d13`). Seven
files changed upstream since `358edc7c3` and were re-copied with
`git -C ~/cdktn/cdk-terrain show v0.25.1:packages/@cdktn/provider-generator/src/<path>`:
`resource-parser.ts`, `provider-generator.ts`, `custom-defaults.ts`, `models/attribute-type-model.ts`,
`models/resource-model.ts`, `models/scope.ts`, `emitter/struct-emitter.ts`. The `../util` import edit
above was re-applied to `models/attribute-type-model.ts` and `emitter/struct-emitter.ts`. The other
files are byte-identical at both commits. The upstream changes are: the docs registry now comes from
`targetVersions` (with none declared it is still the Terraform Registry), a `provider_functions` name
guard, a `Scope.baseName` refactor, one AWS custom default, and pruning bookkeeping. Only
`legacy-generate.ts` (the golden check) runs this tree. (Since 2026-12-16 `grouped-generate.ts` also runs
`provider-generator.ts` unchanged, over the provider block only, to emit `generated/provider/provider.ts`.) `src/grouped/` keeps its own adapted copies,
which are unchanged, except `src/grouped/models/scope.ts`. That file was a verbatim copy of
`models/scope.ts`, so it now takes the same `baseName` refactor (same names; `licensing.test.ts`
requires a copy without a modification note to stay byte-identical). The spec2cdk rows below still
name `a9e6639d`; their bytes, apart from the cdktn-io headers and the documented `util/jsii.ts`
import, are identical to aws-cdk v2.275.0 (`de532360` in `~/cdktn/aws-cdk-seam`).

**cdktn v0.25.2 check** (2026-12-07, dependency bump to cdktn 0.25.2): no re-copy. None of the
`src/vendored/cdktn/**` origin files changed between `v0.25.1` and `v0.25.2` (`ce916bfce02a612b222a79253b7e26ce05f31b20`);
the provider-generator delta is only `package.json` (glob 14) and `tsconfig.json` (`tsBuildInfoFile`).
The rows keep `v0.25.1`, whose bytes are the same at `v0.25.2`.

Not vendored from the plan's spec2cdk list: `packages/aws-cdk-lib/scripts/scope-map.json` is
present (as `src/vendored/scope-map.json`, unmodified) but its loader in this iteration is the
new `src/scope-map.ts`, not spec2cdk's `module-topology.ts` `readModuleMap` (that reads/writes the
richer `ModuleMap` shape spec2cdk itself builds, and is unused until step 4+). `module-topology.ts`
and `util/jsii.ts` are vendored per the plan's step-1 instruction for a later iteration and are not
imported by any step 1/2 code.

| vendored | origin | commit |
| --- | --- | --- |
| src/vendored/cdktn/resource-parser.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/resource-parser.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/provider-generator.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/provider-generator.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/custom-defaults.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/custom-defaults.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/loop-detection.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/loop-detection.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/sanitized-comments.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/sanitized-comments.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/skipped-attributes.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/skipped-attributes.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/util.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/util.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/models/attribute-model.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/models/attribute-model.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/models/attribute-type-model.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/models/attribute-type-model.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/models/index.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/models/index.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/models/provider-function-model.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/models/provider-function-model.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/models/resource-model.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/models/resource-model.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/models/scope.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/models/scope.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/models/struct.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/models/struct.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/models/supported-stored-classes.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/models/supported-stored-classes.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/emitter/attributes-emitter.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/emitter/attributes-emitter.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/emitter/index.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/emitter/index.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/emitter/provider-functions-emitter.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/emitter/provider-functions-emitter.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/emitter/resource-emitter.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/emitter/resource-emitter.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/cdktn/emitter/struct-emitter.ts | /Users/vincentsmet/cdktn/cdk-terrain/packages/@cdktn/provider-generator/src/get/generator/emitter/struct-emitter.ts | 4c32282398d83ae2fa5a4be74a424201f1c90d13 |
| src/vendored/scope-map.json | /Users/vincentsmet/cdktn/aws-cdk-seam/packages/aws-cdk-lib/scripts/scope-map.json | de532360ea9203cfe43029d3f33083932576fba5 |
| src/vendored/spec2cdk/naming/conventions.ts | /Users/vincentsmet/cdk/aws-cdk/tools/@aws-cdk/spec2cdk/lib/naming/conventions.ts | a9e6639df5ed1cbed0f247d3d18bc3db1eaf5ee1 |
| src/vendored/spec2cdk/module-topology.ts | /Users/vincentsmet/cdk/aws-cdk/tools/@aws-cdk/spec2cdk/lib/module-topology.ts | a9e6639df5ed1cbed0f247d3d18bc3db1eaf5ee1 |
| src/vendored/spec2cdk/util/jsii.ts | /Users/vincentsmet/cdk/aws-cdk/tools/@aws-cdk/spec2cdk/lib/util/jsii.ts | a9e6639df5ed1cbed0f247d3d18bc3db1eaf5ee1 |
| src/vendored/spec2cdk/LICENSE | /Users/vincentsmet/cdk/aws-cdk/tools/@aws-cdk/spec2cdk/LICENSE | a9e6639df5ed1cbed0f247d3d18bc3db1eaf5ee1 |

## Licensing audit (this pass)

All three `spec2cdk/**` `.ts` files above carry no per-file header upstream — the spec2cdk package
license lives at its root (`LICENSE` + `NOTICE`, both Apache-2.0 / Amazon.com, Inc.), confirmed by
diffing every file against its origin. Each file above now has a short Apache-2.0 provenance
header added by cdktn-io (mirroring the header already on `tools/lazify`'s vendored files), and
`spec2cdk/LICENSE` was added here as a byte-identical copy of the origin, matching the precedent
already set by `tools/lazify/LICENSE`. `conventions.ts` and `module-topology.ts` are copied
verbatim (diffed byte-for-byte against origin); `util/jsii.ts` carries the one documented import
adaptation (`../naming` -> `../naming/conventions`, see above) and its header says so. See the
root `NOTICE` for the package-wide license structure.

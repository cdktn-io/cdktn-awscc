# Provider class and version handling

Part of the [generator journal](README.md). Covers D29 to D31, pending in PR #17 (`feat/provider-class`,
`087b1a7d`, not merged at 2026-12-16). Core paths are cdk-terrain `origin/main` `644cac649`.

## How core emits a provider class and its version

1. `TerraformProviderGenerator#generate` reads the exact version from the schema:
   `const providerVersion = this.schema.provider_versions?.[fqpn]`
   (`packages/@cdktn/provider-generator/src/get/generator/provider-generator.ts:163`).
2. `emitProvider` parses the provider block as a resource named `provider`, then copies the `cdktf.json`
   constraint onto the model: `providerVersionConstraint = constraint.version`, `terraformProviderSource =
   constraint.source`, `terraformProviderName = constraint.name`, and `providerVersion = providerVersion`
   (`provider-generator.ts:284-290`). Resources get the same two fields at `:252-257`.
3. The constraint string is `source@version`, split on `@` (`packages/@cdktn/commons/src/config.ts:251-270`,
   `TerraformProviderConstraint#parseDependencyConstraint`; `*` means no version).
4. The parser names the class `<provider>_provider` and adds the undeclared `alias` attribute
   (`get/generator/resource-parser.ts:200-216`).
5. `ResourceEmitter#emitProviderSuper` writes `terraformResourceType`, the metadata and
   `terraformProviderSource` (`get/generator/emitter/resource-emitter.ts:292-302`).
   `emitTerraformGeneratorMetadata` writes `providerName`, then `providerVersion` and `providerVersionConstraint`
   when each is set (`resource-emitter.ts:304-329`).
6. At synth, `TerraformProvider#toTerraform` renders `required_providers[<type>].version` as
   `providerVersion || providerVersionConstraint` and `source` as `terraformProviderSource`
   (`packages/cdktn/src/terraform-provider.ts:105-113`; the same in `toHclTerraform`, `:76-84`). The metadata type
   is `TerraformProviderGeneratorMetadata` (`packages/cdktn/src/terraform-resource.ts:112-116`).

Result: whenever the schema carries `provider_versions`, the exact version wins and the constraint is ignored.
The prebuilt awscc binding shows it: `providerVersion: '1.98.0'`, `providerVersionConstraint: '~> 1.0'`
(`cdktn-provider-awscc/src/provider/index.ts:561-566`), so it renders `version = "1.98.0"`.

## How PR #17 emits `AwsccProvider`

Its own code, modelled on core's provider branch, not core's emitter:

- `emitProviderModule` (`tools/awscc2cdk/src/grouped-generate.ts:331`) parses the provider block with
  `parseProviderAttributes` (`src/grouped/resource-parser.ts:436-441`, adds `alias` like core), builds a
  `ResourceModel` with `isProvider: true` (`TerraformProvider` parent, `src/grouped/models/resource-model.ts:81`;
  `ProviderConfigStruct` with no base interface, `src/grouped/models/struct.ts:139`) and writes
  `generated/provider/provider.ts`, `index.ts`, `.jsiirc.json`. It runs on whole-tree runs (`:498`).
- `ProviderEmitter` (`src/grouped/emitter/provider-emitter.ts`) writes the class. Its metadata has no
  `providerVersion`, only `providerVersionConstraint: config.versionConstraint ?? '<default>'` (`:89-100`), where the
  default is `defaultVersionConstraint(version)` = `>= X.Y.Z, < (X+1).0.0` (`:12-16`).
- `versionConstraint` is emitted by `emitVersionConstraintMember` (`:26-37`) through a new `extra` callback on
  `StructEmitter#emitStructInterface` (`grouped-generate.ts:364`). It is not in the provider schema; `emit` throws if
  the schema ever declares one (`provider-emitter.ts:40-42`). Core has no such member: `git grep versionConstraint`
  over `provider-generator/src` and `cdktn/src` on `origin/main` finds nothing. It is new code in this generator.

## Experiment: core's emitter on the same provider block (2026-12-16)

Ran the vendored core generator (`src/vendored/cdktn/provider-generator.ts`, `v0.25.1`; its provider path is
unchanged on `origin/main`, see [lineage.md](lineage.md)) through `TerraformProviderGenerator#generate` over the
`cdktn-io/awscc` 1.112.1 schema reduced to its provider block (`resource_schemas` and `data_source_schemas`
emptied), with constraint `cdktn-io/awscc@>= 1.112.1, < 2.0.0`, then synthesized the class with `cdktn` `Testing`:

| schema `provider_versions` | emitted metadata | synthesized `required_providers.awscc` |
| --- | --- | --- |
| kept (`1.112.1`) | `providerVersion: '1.112.1'`, `providerVersionConstraint: '>= 1.112.1, < 2.0.0'` | `version = "1.112.1"` |
| removed | `providerVersionConstraint: '>= 1.112.1, < 2.0.0'` | `version = ">= 1.112.1, < 2.0.0"` |

The "removed" output differs from PR #17's `generated/provider/provider.ts` only in: (1) no `versionConstraint`
member and no `config.versionConstraint ??`; (2) a `generateConfigForImport` static, which core emits on providers
too (prebuilt has it); (3) doc links say `latest` instead of `1.112.1`, because the version is gone; (4) the
constructor comment says "Resource". The config interface, the nested structs and their mappers are identical.

## What would let core's emitter produce `AwsccProvider` unchanged

With no core change, the awscc generator would have to:

1. Call core's `TerraformProviderGenerator` (exported by `@cdktn/provider-generator`, `src/index.ts`; not a
   dependency today, and whether the package is on npm was not checked) over a provider-block-only schema without
   `provider_versions`, with constraint `cdktn-io/awscc@>= X.Y.Z, < (X+1).0.0`.
2. Copy `providers/awscc/provider/index.ts` into `generated/provider/provider.ts` with the license header.
3. Give up `versionConstraint`: callers set `addOverride('terraform.required_providers.awscc.version', ...)`, as the
   bridge already does for cfncompat. Accept `latest` doc links.

To keep the exact output of PR #17, core would need two additions: (a) a generator option to leave
`providerVersion` out of the provider class while keeping it on resources (D30); (b) an optional
`versionConstraint` member on emitted provider configs, used as `config.versionConstraint ?? <baked constraint>`
(D31). Changing `TerraformProvider` to prefer the constraint instead would change every prebuilt binding's
rendered version (for example `"1.98.0"` to `"~> 1.0"`), so (a) is the narrower change.

## PR #17 tests, assessed

Files: `test/provider.test.ts` (new), `test/step6.full-emit.test.ts`, `test/step6.full-jsii.test.ts`,
`test/iter5.go-case.test.ts`, `test/from-cfn.census.test.ts` (edited), `test/CONTRACT.md` (notes).

| test | asserts | kind |
| --- | --- | --- |
| provider.test "renders the provider block and required_providers with the default constraint" | Synth JSON `provider` and `terraform.required_providers` of the committed class. | Observable output. Good. |
| provider.test "defaults to at least the version the resource classes were generated from" | Synth `required_providers.awscc.version`, `provider = {awscc: [{}]}`, plus `CcBucket#terraformGeneratorMetadata.providerVersion` on a second stack. | Mostly observable. The metadata read is a public field but an internal contract; the test also does not prove any link between the two values, both come from `PROVIDER_VERSION`. |
| provider.test "takes a caller's version constraint" | Synth with `versionConstraint: "~> 1.112"`. | Observable. Good. |
| provider.test "renders an aliased provider and lets a resource select it" | Two provider blocks, resource `provider = "awscc.west"`. | Observable. Mostly exercises `cdktn` itself. |
| provider.test "snake-cases nested object attributes" | Synth JSON of `assume_role`, `endpoints`, `user_agent`. | Observable. Exercises the same mapper code the resources already test. |
| provider.test "is off for a filtered run and on for a whole-tree run" | File list and root barrel (observable package layout), then regex and `toContain` on emitted TypeScript: class and interface headers, the literal `providerVersionConstraint: config.versionConstraint ?? '>= 1.112.1, < 2.0.0'`, no `OutputReference` or `namespace`. | Mixed. The source-text matches are implementation details, and the hard-coded `1.112.1` comes from the mini fixture, which is re-extracted on every schema bump (`extract-fixture.py` copies `provider_versions`), so this test breaks on the next bump. |
| provider.test "derives the default constraint from the provider version" | Calls the exported helper `defaultVersionConstraint` directly. | Internal implementation detail. Duplicates the two synth tests above. |
| step6.full-emit (edited) | Resource counts exclude `provider/`; barrel and exports map include it; new case pins the three provider files. | Observable package layout. Fine. |
| step6.full-jsii (edited) | Assembly submodule count is `MODULE_DIRS + 1`. | Observable public API (jsii assembly). Fine. |
| iter5.go-case (edited) | Skips `provider/` in the naming-grammar check. | A carve-out, not a test of the new code. |
| from-cfn.census (edited, `RUN_FULL=1`) | Skips the `provider` export in the class census. | A carve-out. |

Blunt summary: the five synth tests are the real coverage and test observable Terraform JSON. The generator
half mostly pins source text and one helper, which would be dropped if core's emitter produced the class.
Nothing checks the HCL output, or that `AwsccProvider` appears in the jsii assembly by name (only the count).

## Rework (2026-12-16)

PR #17 commit `39e97762` replaces the own emitter with core's (see the experiment above). `emitProviderModule`
builds a schema holding only the provider block and, when present, `provider_versions`, runs the vendored
`TerraformProviderGenerator` with constraint `cdktn-io/awscc@~> 1.0`, and keeps core's provider file. Regenerated
with `pnpm generate`: the `generated/` diff is `provider/provider.ts` and its `MANIFEST.sha256` line only.

Rendered `required_providers.awscc`:

| caller | `version` |
| --- | --- |
| `new AwsccProvider(stack, 'awscc', { region })` | `"1.112.1"` (exact, from the schema) |
| plus `stack.addOverride('terraform.required_providers.awscc.version', '~> 1.112')` | `"~> 1.112"` |
| schema without `provider_versions` (mini fixture with the key removed) | `"~> 1.0"` |

Tests after the rework (`test/provider.test.ts`): four synth tests on the committed class (exact pin read against
`schemas/PROVIDER_VERSION`, override, alias, nested snake_case) and three generator runs over the mini fixture that
load and synthesize the emitted class (filtered run emits nothing; whole-tree run pins the fixture's own
`provider_versions`; no version falls back to `AWSCC_VERSION_CONSTRAINT`). The `defaultVersionConstraint` test, the
source-text matches, the hard-coded `1.112.1` and the metadata comparison are gone. `step6.full-jsii.test.ts` and
`package.test.ts` (`RUN_FULL_JSII=1`) now check `@cdktn/awscc.provider.AwsccProvider` in the assembly and
`require('@cdktn/awscc/provider').AwsccProvider`.

# Lineage

Part of the [generator journal](README.md). State at 2026-12-16.

## Answer

The generator is a **fork of core's generator**, not a wrapper. It copies core's
`packages/@cdktn/provider-generator/src/get/generator/**` into the repository twice: once verbatim, and once as
adapted copies that do the real work. It also copies a few files from aws-cdk's `spec2cdk` and `lazify`. It
imports only core's data packages (`@cdktn/commons`, `@cdktn/provider-schema`), never `@cdktn/provider-generator`
(not in `package.json` `dependencies`).

## The three trees

| tree | what it is | runs in production? |
| --- | --- | --- |
| `tools/awscc2cdk/src/vendored/cdktn/**` (5,535 lines) | Byte-identical copy of core's generator at tag `v0.25.1` (`4c32282398`). Provenance table: `tools/awscc2cdk/src/vendored/VENDORED.md`. Only edit: the `../util` import path. | No. Only `src/legacy-generate.ts` (`generateLegacy`) runs it, and only `test/step1.golden.test.ts` calls that. |
| `tools/awscc2cdk/src/grouped/**` | Adapted copies of the vendored files ("meant to diverge", `src/grouped/README.md`). This is what writes `generated/`. | Yes, through `src/grouped-generate.ts` `generateGroupedWithStats`, called by `bin/generate-all.ts` (`pnpm generate`). |
| `tools/awscc2cdk/src/*.ts`, `src/bridge/**`, `src/runtime/**` | New code with no core counterpart: the CloudFormation join, naming, scope map, bridge data, the `fromCfn` runtime. | Yes. |

The adapted copies keep core's class and method names (`ResourceModel`, `Struct`, `AttributeModel`,
`StructAttributeTypeModel`, `ResourceEmitter`, `StructEmitter`, `AttributesEmitter`, `detectAttributeLoops`,
`sanitizedComment`). So the code reads like core, but nothing links back to it at build time. A core fix does not
reach `generated/` unless someone copies it by hand.

## What it imports from core packages

From `@cdktn/commons`: types `ProviderSchema`, `Schema`, `Attribute`, `Block`, `AttributeType` (the schema model),
`logger` (`grouped/models/attribute-model.ts`), `TerraformProviderConstraint` (`scripts/update-provider-schema.ts`),
and `ConstructsMakerProviderTarget`, `Language` (only in `src/legacy-generate.ts`).

From `@cdktn/provider-schema`: `FQPN`, `parseFQPN`, `ProviderName` (`grouped/models/resource-model.ts`,
`grouped-generate.ts`) and `readSchema` (`scripts/update-provider-schema.ts`, which fetches the schema).

From `cdktn` (runtime only): the emitted classes extend `cdktn.TerraformResource`; the `fromCfn` runtime
(`src/runtime/from-cfn.ts`) uses `cdktn` tokens.

## What it re-implements instead of importing

| core symbol (cdk-terrain `origin/main`) | re-implementation here |
| --- | --- |
| `TerraformProviderGenerator` (`get/generator/provider-generator.ts`), exported from `@cdktn/provider-generator` `src/index.ts` | `generateGroupedWithStats` in `src/grouped-generate.ts` (per-module layout, barrels, manifest) |
| `ResourceParser` (`get/generator/resource-parser.ts`, 782 lines in the vendored copy) | `parseResourceAttributes` in `src/grouped/resource-parser.ts` (427 lines): one resource at a time, no shared name state, every struct carries its terraform `path` |
| `ResourceParser#uniqueClassName` / `uniqueBaseName` | `naming.ts` `propertyTypeNamesForResource`, `dedupeDefinitionNames` (deterministic, set based) |
| `ResourceEmitter` (`get/generator/emitter/resource-emitter.ts`) | `src/grouped/emitter/resource-emitter.ts` (managed resources only, plus the CloudFormation members), and in PR #17 `src/grouped/emitter/provider-emitter.ts` |
| `StructEmitter#emit` | `emitStructInterface`, `emitStructClass`, `emitStructMappers` in `src/grouped/emitter/struct-emitter.ts` |
| `emitLazyIndexFile` (`lazy-index.ts`) | not used; `tools/lazify` (vendored from aws-cdk) runs after jsii instead |

## What comes from aws-cdk (`spec2cdk` and friends)

Copied files, Apache-2.0, provenance in `VENDORED.md` and `tools/lazify/VENDORED.md`:

- `src/vendored/scope-map.json` (aws-cdk-lib v2.275.0, byte-identical at v2.278.0): CFN namespace to module.
- `src/vendored/spec2cdk/naming/conventions.ts`: `modulePartsFromNamespace` is the only symbol used
  (`src/scope-map.ts`, `src/grouped/jsiirc.ts`).
- `src/vendored/spec2cdk/module-topology.ts`, `src/vendored/spec2cdk/util/jsii.ts`: not imported by any source file.
- `tools/lazify/**`: aws-cdk's private `@aws-cdk/lazify`, run by `bin/package.ts` after `jsii`.

Ideas taken from spec2cdk without copying code: the `Cfn` class shape with nested `…Property` types in a merged
namespace, names recovered from the CloudFormation `TypeDefinition` (`src/grouped/cfn-recovery.ts`, which reads
`@aws-cdk/aws-service-spec` through `@aws-cdk/service-spec-types`). `src/naming.ts` header: "an adapted rewrite,
not a copy, of ideas from `spec2cdk/naming/conventions.ts`".

## Drift from core since the copy

The vendored tree is core `v0.25.1`. Core `origin/main` changed six generator files since then
(`git diff --stat v0.25.1 origin/main -- packages/@cdktn/provider-generator/src/get/generator`):

- `f639351f7` struct dedup behind `CDKTN_STRUCT_DEDUP_MODE` (#621, new `struct-dedup.ts`). Not in the grouped copies.
- `25945f8c3` nested collections of objects type-check (#636). The grouped copy fixed a related case on its own
  (see D15 in [differences.md](differences.md)).

Neither touches `provider-generator.ts` or `emitter/resource-emitter.ts`, so the provider-class code path is the
same at `v0.25.1` and at `origin/main`.

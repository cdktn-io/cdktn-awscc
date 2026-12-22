# Generator tech-debt journal

This journal records every way the `@cdktn/awscc` generator (`tools/awscc2cdk/`) differs from the
provider-bindings generator in CDK Terrain core (`open-constructs/cdk-terrain`,
`packages/@cdktn/provider-generator`, the `cdktn get` code path that builds the prebuilt `@cdktn/provider-*`
packages). Each difference gets a verdict: upstream to core, keep here, or drop. The goal is less custom code in
this repository and in the bridge packages that consume it.

## The rule

Every change to the generator (`tools/awscc2cdk/**`, `tools/lazify/**`, `scripts/update-provider-schema.ts`, the
packaging in `tools/awscc2cdk/bin/package.ts` and `src/stage.ts`) adds a dated entry to the log below in the same
pull request. The entry names the differences it adds, changes or removes, by id from
[differences.md](differences.md), and updates that table. A difference that is upstreamed or dropped keeps its row,
marked done, with the commit or PR that closed it. Entries are append only: correct an old entry with a new one.

Facts only, each with a file path and symbol. Write "reason not recorded" when no commit message or doc gives one.

## Log

| date | entry | differences |
| --- | --- | --- |
| 2026-12-16 | Initial inventory, against cdktn-awscc `main` `6c0e18b0` (awscc 1.112.1), cdk-terrain `origin/main` `644cac649` (`v0.26.0-pre.47`), and PR #17 (`feat/provider-class`, `087b1a7d`, not merged) | D01 to D31 added; D29 to D31 are pending in PR #17 |
| 2026-12-16 | Decision on PR #17: the generated provider class acts like every generated binding. PR #17 commit `39e97762` emits `AwsccProvider` with core's provider generator (the vendored copy, run unchanged); bridge PR #13 commit `653f060` sets `awsccVersion` through `addOverride`. Details: [differences.md](differences.md) "Status at 2026-12-16 (PR #17 rework)", [provider-class.md](provider-class.md) "Rework" | D29 done (dropped), D30 dropped, D31 dropped, D26 verdict changed to keep |

## Pages

| page | answers |
| --- | --- |
| [lineage.md](lineage.md) | Is this generator a fork, a wrapper or independent code? What it imports from core and from aws-cdk. |
| [differences.md](differences.md) | The itemized differences D01 to D31: what, where, why, core equivalent, verdict, size. |
| [provider-class.md](provider-class.md) | How core emits a provider class and its version, how PR #17 does it, what would let core's emitter produce `AwsccProvider` unchanged, and an audit of PR #17's tests. |
| [bridge.md](bridge.md) | What the bridge (`cdktn-io/cdktn-awscdk-backend`) still carries around these bindings, and what could move. |

## Summary at 2026-12-16

31 differences. Verdicts: 23 keep here, 3 upstream to core, 5 drop.

- Upstream to core: D15 (object-typed attributes inside nested types), D30 (provider class version constraint
  without the exact `providerVersion`), D31 (a `versionConstraint` config member on provider classes).
- Drop: D19 (flag-gated CFN name map statics), D26 (vendored core generator tree used only by one golden test),
  D27 (two unused vendored spec2cdk files), D28 (naming spike code), D29 (PR #17's own provider emitter, replaceable
  by core's output).
- Keep here: the aws-cdk-lib shape itself (naming, modules, nested namespaces, jsii layout), the CloudFormation
  hydration runtime and shape tables, the bridge data, and the packaging pipeline.

# Sidecar bridge data

`pnpm bridge-data <outDir>` writes everything a non-CloudFormation synthesis backend needs to render a
resolved CFN L1 resource as an awscc resource, as JSON: `<module>.json` per module plus `index.json`.
It never touches `generated/`; the output directory is not committed (`/bridge-data/` is gitignored, and
`tools/awscc2cdk/test/fixtures/golden/bridge-data/` is the committed format contract). Output is
deterministic (sorted keys) and carries `formatVersion` and `awsccProviderVersion`. The npm package ships the
same files under `bridge-data/` (`pnpm package`, from the pinned schema): the subpath export
`@cdktn/awscc/bridge-data` resolves to `index.json` and `@cdktn/awscc/bridge-data/*` to the module files, so a
backend reads the data of exactly the awscc version whose classes it loads.

- `index.json`: `types` maps each CFN type to `{state: "generated", tfType, module, className, binding}` or
  `{state: "override", module, kind, ...}`; a CFN type **absent from `types` is unsupported**. Also `coverage`
  counts (Ref resolved/composite/unresolved, coercions by kind, property/attribute map coverage), printed by the CLI.
- `<module>.json`: per CFN type `properties` (CFN name to tf key), `attributes` (`Fn::GetAtt` name to tf
  attribute or dotted path), `ref`, and `coercions`; plus `overrides` for override types in that module.
- `ref` is `{status: "resolved", attributes: [...], composite, source}` from the identifier the spec records for
  `{ Ref }` (`source: "cfnRefIdentifier"`, else the Cloud Control `primaryIdentifier` it defaults to; the two differ
  for 42 of the 57 types that record one, e.g. `EC2::EIP`, `ApiGateway::Resource`). `composite` means CFN joins the ordered parts with `|`.
  `{status: "unresolved", reason}` when the spec has no identifier or the awscc schema has no matching attribute.
  Unresolved is never guessed. In particular a CFN `Id` maps to awscc's renamed `<resource>_id` (`security_group_id`),
  never to awscc's own `id`, which is the Cloud Control identifier (already `|`-joined for composites); this
  applies to the `properties` and `attributes` maps too. The one exception is a resource whose spec
  `primaryIdentifier` is exactly `[Id]` with no `<resource>_id`: there `id` is the same value, so Ref and `GetAtt Id`
  use it (`IoTEvents::AlarmModel`). Irregular tf names (`CodePipeline::CustomActionType` `Provider` -> `provider_name`) are
  resolved by a curated entry in `overrides.json` `refs`.
  `{status: "conditional", reason: "optional-part-in-cfn-ref", attributes, optionalParts}` when the spec's
  `cfnRefIdentifier` is composite and names an optional CFN property: CloudFormation may omit that part
  (`Events::Rule`: `[event_bus_name, name]` per the spec, but the docs' "event rule ID" example is a bare name, as on
  the default bus). `attributes` is the full form, not a safe default; the consumer decides per resource. Composite
  `primaryIdentifier` Refs stay `resolved` (registry types join the parts unconditionally, and every Ref part is a
  required or computed tf attribute, so it is always in state).
- The same `Id` rule applies to the `Cc*` `CFN_PROPERTY_NAME_MAP` / `CFN_ATTRIBUTE_NAME_MAP` statics emitted under
  `emitCfnPropertyMap` (top-level `Id` maps to `<resource>_id`, or `id` only for a single-`Id` identifier, or is
  omitted); flags-off output and `generated/` do not carry these statics.
- `coercions` entries `{path, kind}`: `json-string` (tf string, CFN structured: serialize), `list`/`set`/`map`
  (the awscc collection kind at that path); `cfn` is added when the CFN side is not `array`/`map` respectively.
  Paths use CFN names: `.` object, `[]` list/set elements, `{}` map values (`Policies[].PolicyDocument`).
  `json-string` also covers empty CFN structs that awscc types as strings (e.g. S3 `SimplePrefix`): `jsonencode({})`
  is expected but not verified against provider behavior.
- Curated truth lives apart from generated truth in `tools/awscc2cdk/src/bridge/overrides.json`: `types`
  (`decompose` | `aws-provider` | `cfncompat`; today `decompose` for `IAM::Policy`, `SQS::QueuePolicy`,
  `SNS::TopicPolicy`) and `refs`. An override that
  shadows a generated type fails the run: delete it.
  A `decompose` override lists `targets` (`property` holding the principals, child `tfType`, `principalKey` = the child
  attribute each principal goes into, `childCfnType` = the generated entry whose `properties`/`coercions` describe the
  child) and `copiedProperties`; the generator checks these against the children and adds `copiedPropertyKeys` and
  `copiedCoercions`. Exactly one of `ref` and `noRef`: `ref: {property, attributes, resolveAgainst: "any-child"}` says
  `Ref` returns that copied property, so the renderer resolves it against any one child (`IAM::Policy`: `PolicyName`
  -> `policy_name`); `noRef` says no child carries the value. `noGetAtt` lists `Fn::GetAtt` names with no faithful
  child target.
- `coverage.properties` reports top-level and nested (per struct level) mapped/total CFN properties. The CLI fails if
  `schemas/schema.json` is not the version in `schemas/PROVIDER_VERSION` (`pnpm schema:fetch`).
- The test fixture `tools/awscc2cdk/test/fixtures/bridge-mini.schema.json` is produced by
  `tools/awscc2cdk/test/fixtures/extract-bridge-fixture.py`
  (edit its resource/attribute list, rerun, then `UPDATE_GOLDEN=1 pnpm jest bridge-data.test`).

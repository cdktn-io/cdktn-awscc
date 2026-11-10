# `_fromCfn`: typed `Cc*` instances from rendered CloudFormation

A consumer that starts from a rendered CloudFormation resource fragment (PascalCase `Properties`, already
resolved, values possibly cdktn tokens) needs the typed `Cc*` class, loss-free. Every generated class carries
three internal members for that. All are underscore-prefixed and `@internal`, so jsii leaves them out of every
language binding (verified: none appear in the `.jsii` assembly).

| Member | What it does |
|---|---|
| `CcBucket._fromCfn(scope, id, cfnProperties, options?)` | builds the instance; every key lands in a typed property or throws |
| `ccBucket._hydrateFromCfn(cfnProperties, options?)` | the same into an instance created props-less (`new CcBucket(scope, id, {})`), for handles taken before the properties are known |
| `CcBucket._CFN_SHAPE` | the per-level shape table (static getter, built on demand) |

Why `_fromCfn` and not a public `fromCfn`: a public static would put 1,722 more members in the Python, Java,
.NET and Go bindings (Go already sits near the proxy size limits), and `any`-typed PascalCase input is not an
API we want users to learn. The underscore form mirrors aws-cdk's own `_fromCloudFormation`.

## Where the code lives

- `src/runtime/from-cfn.ts`: the one interpreter (`cfnToConfig`, `fromCfn`, `hydrateFromCfn`, `CfnShapeError`).
  The generator copies it byte for byte to `generated/_from-cfn.ts` (a root file, so it is not mistaken for a
  module directory, and pinned by `MANIFEST.sha256`). It imports `cdktn` only, never `aws-cdk-lib`.
- `src/grouped/cfn-shape.ts`: builds each class's table from the same attribute model that emits the class, joined
  to the CFN spec by `normalizeKey` (same join and top-level `Id` rule as the flat property map), and renders it.
- `src/grouped/emitter/resource-emitter.ts`: emits the three members. The constructor now ends in
  `this._hydrate(config)` and the assignments moved into `_hydrate`, so the hydrate path costs no extra lines.

## The shape table

```ts
{v:1, t:"AWS::IAM::Role", l:[
  {AssumeRolePolicyDocument:"j", Description:1, ManagedPolicyArns:"(s)", MaxSessionDuration:"n", Policies:"[@1]", Tags:"[@2]", ...},
  {PolicyDocument:"j", PolicyName:1},      // l[1]: Policies[]
  {Key:1, Value:1}                          // l[2]: Tags[]
]}
```

`l[0]` is the resource's own Properties; `@N` points at level N. Entry forms:

| Entry | Meaning |
|---|---|
| `1` | string attribute; terraform name = `snake(CfnName)`, TS name = `camel(tf)` (99% of 30.7k entries) |
| `"<type>"` | same name derivation, other type |
| `0` | CloudFormation has this property, awscc has no settable attribute for it (read-only or absent) |
| `[type, tf, ts?]` | explicit names (`CloudWatchLogs` -> `cloudwatch_logs`, `Ipv6Native` -> `ipv_6_native`); `ts` only when it is not `camel(tf)` |

Type codes: `s` `n` `b` string, number, boolean (scalars are coerced the way CloudFormation does: `5` -> `"5"`,
`"30"` -> `30`, `"true"` -> `true`, `Date` -> ISO string); `j` terraform string where CloudFormation has structure
(object -> JSON string); `a` untyped, passed verbatim; `@N` nested struct; `[T]` `(T)` `<T>` list, set, map of `T`
(map keys are data and never renamed); `!<cfn kind>` awscc and CloudFormation disagree on structure, so there is no
typed equivalent and the input is an error (3 properties in 1.109.0: `Policy` on `ResilienceHub::ResiliencyPolicy`,
`Actions` on `AppConfig::Extension`, `ResourceTags` on `AccessAnalyzer::Analyzer`).

Identical levels are shared per class (partition refinement, so recursive structs share too); `Tag` exists once.
`v` is the format version: a consumer under a caret range should check it.

### Why per level

The flat `CFN_PROPERTY_NAME_MAP` merges names across levels and could not say more. In awscc 1.109.0 no CFN name
ever needs two terraform spellings in one resource (0 cases), but 147 (resource, name) pairs have a different
KIND per level, for instance `AWS::S3::Bucket` `ObjectLockEnabled` (boolean at the top, the string `Enabled` in
`ObjectLockConfiguration`), `AWS::ACMPCA::Certificate` `Value` (a string in a custom extension, a number in
`Validity`), `AWS::BedrockAgentCore::OAuth2CredentialProvider` `Tags` (list of structs, then a string map). A flat
map also accepts a key valid at another level (`PolicyName` under `Tags[]`); the table rejects it.

## Behaviour

- Every input key either lands in a typed property or raises `CfnShapeError` with `resourceType`, `path`
  (`LifecycleConfiguration.Rules[1].Transitions[0].BogusNested`) and a reason; the message also names the class.
  "unknown property" (typo, or an unresolved intrinsic such as `Fn::Sub` left in the fragment) is distinct from
  "no settable attribute" (`0` entries).
- `undefined` and `null` carry no data and are skipped (as object values; as list elements they are an error).
- Tokens and IResolvables pass through untouched at any position: whole struct, whole list, list elements, scalars.
  A string that is exactly one token in a struct, list, map, number or boolean position becomes that token's
  IResolvable; a string concatenating tokens there is an error.
- Objects where awscc wants a JSON string go through `options.encodeJson`; the default is `Fn.jsonencode` when the
  value contains tokens, else `JSON.stringify`. Terraform reads every string of `cdk.tf.json`, map keys included, as
  a template, so `${`/`%{` become `$${`/`%%{` in plain strings, map keys and static JSON; in a string mixing tokens
  and literals only the literal parts are escaped. Inside a token-bearing document cdktn prints strings as raw HCL
  (the same class as the `Fn.rawString` defect), so a whole literal becomes an HCL-quoted `RawLiteral` and a string
  mixing tokens and literals becomes `join("", [...])` over its parts. A test evaluates all of these with the real
  `terraform` binary. `options.escapeInterpolation: false` turns it off; a custom `encodeJson` owns its own
  escaping. Object keys INSIDE a JSON document are not escaped (open issue).
- A whole-struct IResolvable or `Lazy` passes through unvalidated: it must produce the terraform (snake_case) shape.
- `NaN` and `Infinity` in a number position are errors (they would render as `null`).
- `_hydrateFromCfn` merges: the generated `_hydrate` assigns only the keys that are present, so values set earlier
  through setters, or by an earlier hydrate, survive. A key present in both: the later write wins.
- An encoded list token (`Token.asList`) in a list-of-struct position is reversed to the list's IResolvable. `null`
  list elements and non-decimal number strings (`"0x10"`, `"1e3"`) are errors.
- Required-property checks are not duplicated: Terraform validates them. `v` is not checked at runtime yet.

## Using it from a bridge (instead of setter hydration)

Handles are still created props-less (`new K(l1, 'Cc', {})`, so references can be taken early). The per-key
`props()` walk, the `put*`/setter loop and the `synthesizeAttributes()` drop audit become one call per resource:

```ts
const bag = resolveIntrinsics(def.Properties ?? {});   // Ref/GetAtt/Fn::* -> cdktn tokens, as today
res._hydrateFromCfn(withStackTags(K._CFN_SHAPE, bag)); // throws CfnShapeError naming type + path
```

- Intrinsics must already be tokens: a leftover `{"Fn::Sub": ...}` is an unknown key or a type error.
- Drop the bridge's own literal escaping: `_fromCfn` escapes, and escaping twice turns `$${` into `$$${`.
- Merge stack tags into the CloudFormation bag before the call, in CFN shape: `Tags` coded `[@N]`/`(@N)` takes
  `{Key, Value}` items, `<s>` a plain map. Sorting stays with the bridge.
- The flat `CFN_PROPERTY_NAME_MAP`, coercion lookups and camelizing are no longer needed for typed classes; the
  decomposed path (`AWS::IAM::Policy` and other decompose entries, which have no class) still uses bridge data.

## Size

awscc 1.109.0, 1,722 classes: the 2,322 tracked files of `generated/` go from 87,897,312 (2,321 files) to
90,201,184 bytes (+2,303,872, +2.62%; the `if (x !== undefined)` guards of the merging `_hydrate` are about
0.5 MB of that). The tables themselves are 827 KB (0.94%); the rest is glue per class (the
`_fromCfn`/`_hydrate`/`_hydrateFromCfn` members, one import) plus the 14 KB runtime. Sharing identical levels and deriving `tf`/`ts` names from the CFN
name is what keeps it there: the first, naive format (explicit names, no sharing) was +3.5 MB (+4.0%).

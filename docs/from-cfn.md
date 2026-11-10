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
- Tokens and IResolvables stay live at any position: whole struct, whole list, list elements, scalars. They pass
  through untouched, except a `Lazy` in a string position, a JSON attribute or a document, whose produced value is
  rendered like a value given directly (see "Literal text and tokens").
  A string that is exactly one token in a struct, list, map, number or boolean position becomes that token's
  IResolvable; a string concatenating tokens there is an error.
- Objects where awscc wants a JSON string go through `options.encodeJson`; the default is `JSON.stringify` when the
  value holds no token, else Terraform's `jsonencode` (see "Literal text and tokens").
- A whole-struct IResolvable or `Lazy` passes through unvalidated: it must produce the terraform (snake_case) shape.
- `NaN` and `Infinity` in a number position are errors (they would render as `null`).
- A `__proto__` key (`JSON.parse` makes it an own key) in a map or a token-bearing document is an error: cdktn
  copies resolved objects with `result[key] = value`, which sets the prototype and drops the entry. A static
  document keeps it (`JSON.stringify`).
- `_hydrateFromCfn` merges: the generated `_hydrate` assigns only the keys that are present, so values set earlier
  through setters, or by an earlier hydrate, survive. A key present in both: the later write wins.
- An encoded list token (`Token.asList`) in a list-of-struct position is reversed to the list's IResolvable. `null`
  list elements and non-decimal number strings (`"0x10"`, `"1e3"`) are errors.
- Required-property checks are not duplicated: Terraform validates them. `v` is not checked at runtime yet.

### Literal text and tokens

Contract: literal text reaches Terraform unchanged in every position, and every token stays live. Terraform reads
every string of `cdk.tf.json` (map keys included) as a template, and cdktn prints strings inside an expression
raw between quotes, so `fromCfn` decides the rendering itself (`text()` in the runtime):

| String | Rendering |
|---|---|
| whole literal, plain position (string, list element, tag, map key or value, JSON given as a string, static document) | the template with `${` -> `$${` and `%{` -> `%%{`; with a bare CR (not followed by LF) one quoted expression `${"..."}`, because Terraform stops honouring those escapes after it |
| exactly one token | unchanged |
| anything else: literal text with tokens, or several tokens | `${join("", ["lit", var.x, "lit"])}`: each literal part an HCL-quoted string, each token an expression |
| whole literal inside a token-bearing document | as is when cdktn's quoting keeps it, else an HCL-quoted string (`"`, `\`, control characters, `${`, `%{` escaped) |
| exactly one token inside a token-bearing document | `tostring(var.x)`, so a number or bool token in a string stays a JSON string |
| produced by a `Lazy` (`Lazy.stringValue`, `Lazy.anyValue` in a string position, a JSON attribute or a document, or such a token inside a string) | the same rules, applied when the Lazy resolves |
| holding an unpaired UTF-16 surrogate | `CfnShapeError` (no UTF-8 form exists; Terraform would get U+FFFD). A static document is the exception: `JSON.stringify` writes it as the escape `\udc00`, byte for byte |

The `join` form is used for EVERY mixed string, because in a template a literal part combines with its neighbour:
`a$` before `${x}` reads as the `$${` escape (the token becomes text), a literal `${` or `$${` before a token makes
cdktn drop the token's braces (a cdktn defect, its `${...}` escape-sequence parsing), and a bare CR stops Terraform
evaluating the rest of the template. Number tokens concatenated into a string are tokens too; they are found even
right after `-` or a digit, where cdktn's own number-token pattern takes in the neighbour and misses them.

A document holding a token anywhere (value, key, or a number token inside a string) becomes
`jsonencode(<expression>)`. An object whose keys are all plain text stays an HCL object; an object with any other key
(quotes, backslashes, control characters, `${`, `%{`, or a token, which cdktn would print as a bare reference with a
`null` value) becomes `zipmap([keys], [values])`, the keys rendered like values. `undefined` object values are
dropped and `undefined` array elements become `null`, as in `JSON.stringify`. A string that is exactly one token
goes through `tostring()`: `${num}` or `Token.asString(bool)` is a string in CloudFormation, and `jsonencode` would
otherwise write the JSON number or boolean. A raw number token (not in a string) stays a JSON number.

A `Lazy` is CloudFormation data too: its produced text would otherwise reach Terraform as cdktn's plain template
concatenation (`'a$' + tok` turns the token into text) or, inside a document, as raw HCL. `fromCfn` wraps every Lazy
it finds in a string position, a JSON attribute or a document so the produced value is rendered by the rules above
when it resolves: a produced string like a string given directly, a produced object or array in a JSON attribute
like a document given directly (`JSON.stringify`, or `jsonencode` when it holds a token). Inside a document the
produced value is rendered by `fromCfn` into the finished HCL expression text, because cdktn renders a resolvable's
resolved object or array by escaping its already-resolved strings a second time (`$${` would become `$$${`). An error
in it (a lone surrogate, a `__proto__` key) raises `CfnShapeError` at synth, with the property path. Other
IResolvables are passed through untouched: their resolved text is HCL by contract (a reference resolves to `var.x`).
Not wrapped, so a literal `${` they produce is interpolated: `Lazy.listValue` in a list position, and a Lazy or
IResolvable standing for a whole struct or map.

Known loud limits (an error, never a silent change): literal text shaped exactly like a cdktn token marker
(`${TfToken[...]}`) is taken for a token and fails at synth with "Unrecognized Token Key"; a list token concatenated
into a string, or a list token's element used as a document value, fails in cdktn.

The limit: a token-bearing document is re-serialized by Terraform, so it keeps its JSON VALUE but not
CloudFormation's bytes. `jsonencode` sorts object keys, escapes `<` `>` `&` U+2028 U+2029 as `\u....`, and prints
numbers its own way (`1e21` -> `1000000000000000000000`). JSON consumers (IAM, Step Functions, every AWS API that
parses the document) see the same value; a consumer comparing bytes does not. A document without tokens is
`JSON.stringify`, byte for byte.

`options.escapeInterpolation: false` changes only `${`/`%{`: literal text is then a Terraform template, so a
caller's own `$${` comes out as `${` and a `${x}` is interpolated; quoting, `join` and `zipmap` stay. A custom
`encodeJson` receives the raw value and owns all of its escaping. Two gaps in this mode: after a bare CR
Terraform does not evaluate the caller's `${x}` (silent), and a caller's interpolation holding quotes inside a mixed
string or a document is a plan error, because the quotes are escaped with the literal around them.

`from-cfn.terraform.test.ts` evaluates the matrix (35 literals x 10 arrangements around tokens, four of them through
a `Lazy`, x 11 positions, three of them a `Lazy.anyValue` producing a whole JSON attribute or an object and an array
inside a document, plus number and bool tokens, `undefined` in documents, the opt-out and the `jsonencode` limit)
with the real binary in one run per test (about 35 seconds, most of it cdktn capturing a stack trace per token;
`TFBIN` selects another binary such as `tofu`; a missing binary fails the suite). Documents must be JSON strings and
are compared as parsed JSON, other attributes as the strings the provider schema converts them to. `from-cfn.test.ts` pins the
rendered text of each rule.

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
90,212,065 bytes (+2,314,753, +2.63%; the `if (x !== undefined)` guards of the merging `_hydrate` are about
0.5 MB of that). The tables themselves are 827 KB (0.94%); the rest is glue per class (the
`_fromCfn`/`_hydrate`/`_hydrateFromCfn` members, one import) plus the 25 KB runtime. Sharing identical levels and deriving `tf`/`ts` names from the CFN
name is what keeps it there: the first, naive format (explicit names, no sharing) was +3.5 MB (+4.0%).

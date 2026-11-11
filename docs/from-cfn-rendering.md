# `_fromCfn`: literal text and tokens

Part of [from-cfn.md](from-cfn.md).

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
like a document given directly (static, or `jsonencode` when it holds a token). Inside a document the
produced value is rendered by `fromCfn` into the finished HCL expression text, because cdktn renders a resolvable's
resolved object or array by escaping its already-resolved strings a second time (`$${` would become `$$${`). An error
in it (a lone surrogate, a `__proto__` key) raises `CfnShapeError` at synth, with the property path. Other
IResolvables are passed through untouched: their resolved text is HCL by contract (a reference resolves to `var.x`).
A Lazy standing for a whole struct, list or map is converted by the shape (see from-cfn.md, Behaviour). Not wrapped,
so a literal `${` they produce is interpolated: `Lazy.listValue` in a list of scalars, a Lazy in a number or boolean.

Known loud limits (an error, never a silent change): literal text shaped exactly like a cdktn token marker
(`${TfToken[...]}`) is taken for a token and fails at synth with "Unrecognized Token Key"; a list token concatenated
into a string, or a list token's element used as a document value, fails in cdktn.

The limit: a token-bearing document is re-serialized by Terraform, so it keeps its JSON VALUE but not
CloudFormation's bytes. `jsonencode` sorts object keys, escapes `<` `>` `&` U+2028 U+2029 as `\u....`, and prints
numbers its own way (`1e21` -> `1000000000000000000000`). JSON consumers (IAM, Step Functions, every AWS API that
parses the document) see the same value; a consumer comparing bytes does not. A document without tokens is written
as the awscc provider reads it back ([from-cfn-documents.md](from-cfn-documents.md)), `JSON.stringify` with
`canonicalDocuments: false`.

`options.escapeInterpolation: false` changes only `${`/`%{`: literal text is then a Terraform template, so a
caller's own `$${` comes out as `${` and a `${x}` is interpolated; quoting, `join` and `zipmap` stay. A custom
`encodeJson` receives the raw value and owns all of its escaping. Two gaps in this mode: after a bare CR
Terraform does not evaluate the caller's `${x}` (silent), and a caller's interpolation holding quotes inside a mixed
string or a document is a plan error, because the quotes are escaped with the literal around them.

`from-cfn.terraform.test.ts` evaluates the matrix (35 literals x 10 arrangements around tokens, four of them through
a `Lazy`, x 11 positions, three of them a `Lazy.anyValue` producing a whole JSON attribute or an object and an array
inside a document, plus static documents and policies, number and bool tokens, `undefined` in documents, the opt-out,
the `jsonencode` limit, and `sort(distinct())` in a token-bearing policy against Go's bytes)
with the real binary in one run per test (about 35 seconds, most of it cdktn capturing a stack trace per token;
`TFBIN` selects another binary such as `tofu`; a missing binary fails the suite). Documents must be JSON strings and
are compared as parsed JSON (static ones as Go's bytes), other attributes as the strings the provider schema converts
them to. `from-cfn.test.ts` pins the rendered text of each rule.

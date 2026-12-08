# `_fromCfn`: JSON documents in the provider's read-back form

Part of [from-cfn.md](from-cfn.md). A JSON attribute (`j` in the shape table) is written so that the awscc provider
reads the same value back after apply, and a plan shows no diff. `canonicalDocuments: false` restores the earlier
output byte for byte (`JSON.stringify`, input array order).

## What the provider does (awscc v1.109.0, `internal/generic/translate.go`)

On every refresh Cloud Control returns the document as an object. The provider decodes it into Go maps, passes it
through `reorderKeyValueSlicesToMatchPrior(model, prior)` (:247-282) with the prior state (`resource.go:619-631`), and
writes it into the string attribute with `json.Marshal` (:505, :533): keys sorted by byte, compact, `<` `>` `&`
U+2028 U+2029 escaped as `\u....`.

- A plain string attribute (`awscc_iam_role.assume_role_policy_document`, CFN type `["object","string"]`) is compared
  by bytes. Its prior is the stored string, so the reorder does not enter the document (`case map` recurses only
  with a prior map, :251-255): only `json.Marshal` applies.
- A `jsontypes.Normalized` attribute (`awscc_sqs_queue_inline_policy.policy_document`, CFN type `object` without
  properties) ignores key order and whitespace but not array order. Its prior is the decoded state, so the reorder
  walks the document. Under `Statement` (an array of objects, neither Key/Value nor primitive) it takes the last
  branch (:272-279) and recurses into each element with prior `nil`. There `reorderPrimitiveSliceToMatch(list, nil)`
  (:289-330) sorts every all-string or all-number list (`sort.Strings` on `primitiveKey`, numbers as
  `FormatFloat(x, 'g', -1)`) and drops duplicates. A nested object (`Principal`, `Condition`) is entered only with a
  prior map (:253), so with `nil` its lists keep their order. Mixed lists, `null`s, booleans and nested lists are left
  alone (`primitiveKind`, :354). Key/key object lists are sorted by key and keep one element per key (:368-412).
- With a prior (the document's top level, a single `Statement` object) lists keep the prior order, de-duplicated.

## The rule

1. A static document (no token) is Go's `json.Marshal` of the value: keys sorted by code point at every level (Go
   compares UTF-8 bytes; JS's default sort would put U+E000..U+FFFF after astral characters), compact, the five
   characters escaped. Numbers print as `JSON.stringify` does, which for a float64 is what Go writes (same
   thresholds for exponents, Go's `e-07` is cleaned to `e-7`). This applies to every JSON attribute: for a plain
   string attribute it is the bytes the provider stores, for a Normalized one it is equal anyway.
2. An IAM-style policy document, decided structurally: an object with a `Statement` key whose value is an object or
   an array of objects. Its lists are put in the order the reorder above produces with prior = the document itself,
   because after an apply the state holds this config. That order is a fixed point: the provider's reorder of it is
   itself, so the Normalized comparison sees no change. Where the provider does not reorder (a plain string
   attribute, a document under a list such as `Policies[].PolicyDocument`), the sorted list round-trips as sent.
3. Any other document keeps its array order: array order can be data there (event patterns, state machines,
   custom-resource properties), even though the provider would sort some of its lists in a Normalized attribute.
4. A token-bearing document goes through `jsonencode`, which sorts keys and escapes like Go. In a policy document a
   list the provider sorts is sorted at synth when all its elements are literal strings, else rendered as
   `sort(distinct([...]))` (`distinct([...])` where the provider keeps the prior order). Terraform's and OpenTofu's
   `sort` order equals Go's `sort.Strings` (code point order, upper case before lower case, U+FFFF before U+1F600):
   `from-cfn.terraform.test.ts` checks the bytes against Go's form on both binaries.

## Limits (the document still has the right value; only the provider's comparison may differ)

- A non-policy document in a Normalized attribute whose lists the provider sorts keeps its order (rule 3), so that
  attribute shows a diff. A top-level array document is reordered by the provider in both attribute kinds.
- In a policy document, a list holding a number token or a `Lazy` keeps its order: Terraform's `sort()` would turn
  numbers into strings. Arrays produced by a `Lazy` inside a document are not reordered. A Key/key list whose key is
  a token keeps its order.
- Go's `sort.Slice` is unstable for a Key list with equal keys (a `null` Key); this runtime sorts stably.
- A token-bearing document's numbers are printed by Terraform (`1e21` -> `1000000000000000000000`, `1e-7` ->
  `0.0000001`), where Go writes `1e+21` and `1e-7`: a plain string attribute then differs in bytes.
- A document given as a JSON string is passed as written (it may not be JSON); a lone surrogate in a static document
  stays the escape `\udc00`, where Go would write U+FFFD.

## Evidence

`test/fixtures/provider-order/main.go` copies translate.go:244-471 verbatim and prints, for each document of
`cases.json`, what the provider stores for a Normalized and for a plain string attribute, and the reorder of its own
output. `from-cfn.documents.test.ts` checks the runtime against that `golden.json` (`RUN_GO=1` re-runs the Go program
through `mise x go`) and pins the bytes of the two documents that diffed on every plan: the trust policy with
`Version` before `Statement`, and the SQS policy with `Action: ["sqs:SendMessage", "sqs:GetQueueAttributes",
"sqs:GetQueueUrl"]`. Not verified here: Cloud Control returning the arrays in the order they were sent (the provider
does not reorder plain string documents, so their stability rests on that), and a live re-plan.

// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0

// The awscc provider's read-back of a JSON document, as a standalone program: everything below
// `// ---- verbatim` is copied unchanged from hashicorp/terraform-provider-awscc v1.109.0,
// internal/generic/translate.go lines 244-471 (`sed -n 244,471p`). It imports nothing from
// the provider. Input on stdin: a JSON array of documents. Output: per document, what the provider
// stores after a refresh when the document was sent as is, for both attribute kinds.
//
//	mise x go -- go run main.go < cases.json
package main

import (
	"encoding/json"
	"fmt"
	"os"
	"sort"
	"strconv"
)

type result struct {
	// jsontypes.Normalized attribute (CFN type "object"): resource.go:621-631 passes the prior state
	// (AsRaw unmarshals the stored JSON, translate.go:103-111), FromString reorders (translate.go:233),
	// valueFromRaw marshals (translate.go:533)
	Normalized string `json:"normalized"`
	// the same applied to its own output: equal to Normalized when that is a fixed point
	NormalizedAgain string `json:"normalizedAgain"`
	// plain string attribute (CFN type ["object","string"]): the prior is the stored string, so
	// reorderKeyValueSlicesToMatchPrior does not recurse into the document; only json.Marshal applies
	String string `json:"string"`
}

func normalized(doc []byte) string {
	var m, prior map[string]any
	must(json.Unmarshal([]byte(`{"D":`+string(doc)+`}`), &m))
	must(json.Unmarshal([]byte(`{"D":`+string(doc)+`}`), &prior))
	reorderKeyValueSlicesToMatchPrior(m, prior)
	out, err := json.Marshal(m["D"])
	must(err)
	return string(out)
}

func plain(doc []byte) string {
	var m, prior map[string]any
	must(json.Unmarshal([]byte(`{"D":`+string(doc)+`}`), &m))
	prior = map[string]any{"D": string(doc)}
	reorderKeyValueSlicesToMatchPrior(m, prior)
	out, err := json.Marshal(m["D"])
	must(err)
	return string(out)
}

func must(err error) {
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}

func main() {
	var docs []json.RawMessage
	must(json.NewDecoder(os.Stdin).Decode(&docs))
	out := make([]result, 0, len(docs))
	for _, d := range docs {
		n := normalized(d)
		out = append(out, result{Normalized: n, NormalizedAgain: normalized([]byte(n)), String: plain(d)})
	}
	enc := json.NewEncoder(os.Stdout)
	enc.SetIndent("", "  ")
	must(enc.Encode(out))
}

var _ = strconv.FormatFloat // used by the verbatim primitiveKey
var _ = sort.Strings        // used by the verbatim helpers

// ---- verbatim: terraform-provider-awscc v1.109.0 internal/generic/translate.go:244-471
// reorderKeyValueSlicesToMatchPrior reorders list values in m to match prior (key-value
// lists by key, primitive lists by value). Recurses into nested objects (e.g. VpcConfig).
// Preserves the user's order from the last apply so plan shows no diff.
func reorderKeyValueSlicesToMatchPrior(m, prior map[string]any) {
	for key, val := range m {
		switch v := val.(type) {
		case map[string]any:
			priorMap, _ := prior[key].(map[string]any)
			if priorMap != nil {
				reorderKeyValueSlicesToMatchPrior(v, priorMap)
			}
		case []any:
			if len(v) == 0 {
				continue
			}
			priorSlice, _ := prior[key].([]any)
			reordered := reorderKeyValueSliceToMatch(v, priorSlice)
			if reordered != nil {
				m[key] = reordered
				for i, el := range reordered {
					if elMap, ok := el.(map[string]any); ok {
						var priorElMap map[string]any
						if i < len(priorSlice) {
							priorElMap, _ = priorSlice[i].(map[string]any)
						}
						reorderKeyValueSlicesToMatchPrior(elMap, priorElMap)
					}
				}
			} else if reorderedPrim := reorderPrimitiveSliceToMatch(v, priorSlice); reorderedPrim != nil {
				m[key] = reorderedPrim
			} else {
				sortSliceByKey(v)
				for _, el := range v {
					if elMap, ok := el.(map[string]any); ok {
						reorderKeyValueSlicesToMatchPrior(elMap, nil)
					}
				}
			}
		}
	}
}

// reorderPrimitiveSliceToMatch reorders current to match the element order in prior.
// Elements in current that are not in prior are appended at the end (sorted).
// Returns the reordered slice, or nil if current is not a primitive slice (all string or all number).
func reorderPrimitiveSliceToMatch(current, prior []any) []any {
	if len(current) == 0 {
		return current
	}
	// Check all elements are primitive (string or float64)
	prim := primitiveKind(current[0])
	if prim == primKindOther {
		return nil
	}
	for i := 1; i < len(current); i++ {
		if primitiveKind(current[i]) != prim {
			return nil
		}
	}
	// Build set of current elements for lookup, using seen map to track both
	currentSet := make(map[string]any, len(current))
	for _, el := range current {
		k := primitiveKey(el)
		currentSet[k] = el
	}
	// Build result: prior order first, then current-only (sorted)
	result := make([]any, 0, len(current))
	if len(prior) > 0 {
		for _, el := range prior {
			k := primitiveKey(el)
			if cur, exists := currentSet[k]; exists {
				result = append(result, cur)
				delete(currentSet, k) // reuse map to track unseen
			}
		}
	}
	// Remaining items in currentSet are extras
	if len(currentSet) > 0 {
		extra := make([]string, 0, len(currentSet))
		for k := range currentSet {
			extra = append(extra, k)
		}
		sort.Strings(extra)
		for _, k := range extra {
			result = append(result, currentSet[k])
		}
	}
	return result
}

// primitiveKey returns the string key for a primitive value.
func primitiveKey(a any) string {
	switch x := a.(type) {
	case string:
		return x
	case float64:
		return strconv.FormatFloat(x, 'g', -1, 64)
	default:
		return fmt.Sprint(a)
	}
}

// primitive kind constants for primitiveKind return value.
const (
	primKindOther = iota
	primKindString
	primKindFloat64
)

// primitiveKind returns primKindString for string, primKindFloat64 for float64, primKindOther for other.
func primitiveKind(a any) int {
	switch a.(type) {
	case string:
		return primKindString
	case float64:
		return primKindFloat64
	default:
		return primKindOther
	}
}

// reorderKeyValueSliceToMatch reorders current to match the key order in prior.
// Keys in current that are not in prior are appended at the end in sorted order.
// Returns the reordered slice, or nil if current is not a key-value slice.
func reorderKeyValueSliceToMatch(current, prior []any) []any {
	if len(current) == 0 {
		return current
	}
	// Build current by key
	byKey := make(map[string]map[string]any, len(current))
	for _, el := range current {
		m, ok := el.(map[string]any)
		if !ok || (m["Key"] == nil && m["key"] == nil) {
			return nil
		}
		k := keyFromMap(m)
		byKey[k] = m
	}
	// Build result: first in prior order, then any keys only in current (sorted)
	result := make([]any, 0, len(current))
	if len(prior) > 0 {
		for _, el := range prior {
			p, ok := el.(map[string]any)
			if !ok {
				continue
			}
			k := keyFromMap(p)
			if k == "" {
				continue
			}
			if cur, exists := byKey[k]; exists {
				result = append(result, cur)
				delete(byKey, k) // reuse map to track unseen
			}
		}
	}
	// Remaining items in byKey are extras
	if len(byKey) > 0 {
		extra := make([]string, 0, len(byKey))
		for k := range byKey {
			extra = append(extra, k)
		}
		sort.Strings(extra)
		for _, k := range extra {
			result = append(result, byKey[k])
		}
	}
	return result
}

// normalizeKeyValueSlices recursively walks the resource model and sorts any
// list of objects that have a "Key" field (Cloud Control API PascalCase) by
// that key. Used when there is no prior state (e.g. first Read after import).
func normalizeKeyValueSlices(v any) {
	switch x := v.(type) {
	case map[string]any:
		for _, val := range x {
			normalizeKeyValueSlices(val)
		}
	case []any:
		if len(x) == 0 {
			return
		}
		if sortSliceByKey(x) {
			return
		}
		for _, el := range x {
			normalizeKeyValueSlices(el)
		}
	}
}

// sortSliceByKey sorts slice in place by each element's "Key" or "key" field
// (Cloud Control API may use PascalCase or lowercase). Returns true if the
// slice was sorted (all elements were key-value maps), false otherwise.
func sortSliceByKey(slice []any) bool {
	for _, el := range slice {
		m, ok := el.(map[string]any)
		if !ok {
			return false
		}
		// Must have either "Key" or "key" so we can sort
		if _, hasKey := m["Key"]; hasKey {
			continue
		}
		if _, hasKey := m["key"]; hasKey {
			continue
		}
		return false
	}
	sort.Slice(slice, func(i, j int) bool {
		mi := slice[i].(map[string]any)
		mj := slice[j].(map[string]any)
		return keyFromMap(mi) < keyFromMap(mj)
	})
	return true
}

// keyFromMap returns the sort key from a key-value object (Cloud Control "Key" or "key").
func keyFromMap(m map[string]any) string {
	if k, ok := m["Key"].(string); ok {
		return k
	}
	if k, ok := m["key"].(string); ok {
		return k
	}
	return ""
}

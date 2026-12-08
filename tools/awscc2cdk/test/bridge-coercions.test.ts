/**
 * Unit test for `src/bridge/coercions.ts` with a stubbed CFN property lookup, for the union shapes
 * the real spec has no failing instance of (the real-schema tier is bridge-data.full.test.ts).
 */
import { buildResourceCoercions } from "../src/bridge/coercions";

jest.mock("../src/grouped/cfn-recovery", () => ({
  resolvePropertiesAtPath: () => ({
    Docs: { type: { type: "union", types: [{ type: "string" }, { type: "array", element: { type: "json" } }] } },
    Labels: { type: { type: "union", types: [{ type: "map", element: { type: "json" } }, { type: "string" }] } },
  }),
}));

it("flags a json-string inside a union-typed CFN array/map element (not only plain array/map)", () => {
  // Regression: reading the element type only when the CFN type is literally `array`/`map` makes a
  // union containing one look same-kind against a tf `list(string)` / `map(string)` element, and the
  // json-string coercion is lost.
  const attrs = { docs: { type: ["list", "string"] }, labels: { type: ["map", "string"] } };
  expect(buildResourceCoercions({} as any, "AWS::X::Y", attrs)).toEqual([
    { path: "Docs", kind: "list" },
    { path: "Docs[]", kind: "json-string" },
    { path: "Labels", kind: "map" },
    { path: "Labels{}", kind: "json-string" },
  ]);
});

/**
 * Census over EVERY generated class (RUN_FULL=1: it loads all 1722 classes, ~20 s and ~3 GB): each
 * has a `_CFN_SHAPE` whose terraform names, kinds and nesting agree with the awscc provider schema,
 * and whose root names are really accepted by the class (`synthesizeAttributes`). The schema is read
 * independently of the generator's attribute model, so a table that drifts from the provider fails.
 */
import * as path from "node:path";
import { fullSchema, specDb } from "./helpers/emit";
import { AWSCC_FQPN, generatedDir } from "./helpers/paths";
import { planResources } from "../src/grouped-generate";

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { Testing, TerraformStack } = require("cdktn");

const full = process.env.RUN_FULL === "1" ? describe : describe.skip;

type TfType = string | [string, any] | undefined;
interface SchemaAttr { type?: TfType; nested_type?: { nesting_mode: string; attributes: Record<string, SchemaAttr> } }

/** does the type code describe this terraform type? (`!` = deliberate mismatch with CFN, always allowed) */
function kindProblem(code: string, attr: { type?: TfType; nested_type?: SchemaAttr["nested_type"] }): string | undefined {
  const scalar: Record<string, string> = { s: "string", j: "string", n: "number", b: "bool" };
  const check = (c: string, t: any): string | undefined => {
    if (c.includes("!") || c === "a") return undefined;
    if (c in scalar) return t === scalar[c] ? undefined : `${c} vs ${JSON.stringify(t)}`;
    if (c.startsWith("@")) return Array.isArray(t) && t[0] === "object" ? undefined : `struct vs ${JSON.stringify(t)}`;
    const kind = { "[": "list", "(": "set", "<": "map" }[c[0]];
    return Array.isArray(t) && t[0] === kind ? check(c.slice(1, -1), t[1]) : `${kind} vs ${JSON.stringify(t)}`;
  };
  if (code.includes("!")) return undefined;
  if (attr.nested_type) {
    const mode = attr.nested_type.nesting_mode;
    const want: Record<string, string> = { single: "@", list: "[@", set: "(@", map: "<@" };
    return code.startsWith(want[mode]) ? undefined : `${code} vs nested ${mode}`;
  }
  return check(code, attr.type);
}

full("fromCfn census over all generated classes", () => {
  const schema = fullSchema().provider_schemas[AWSCC_FQPN].resource_schemas as Record<string, { block: { attributes: Record<string, SchemaAttr> } }>;
  const cfnTypeOf = new Map(planResources(fullSchema(), specDb(), AWSCC_FQPN).map((p) => [p.awsccName, p.cfnType]));
  const classes: any[] = [];

  beforeAll(() => {
    const all = require(path.join(generatedDir, "index"));
    for (const mod of Object.values<any>(all)) for (const k of Object.values<any>(mod)) if (typeof k === "function" && k.tfResourceType) classes.push(k);
  }, 600000);

  it("every class has a shape table", () => {
    expect(classes.length).toBe(1722);
    expect(classes.filter((k) => !k._CFN_SHAPE || k._CFN_SHAPE.v !== 1 || !Array.isArray(k._CFN_SHAPE.l) || k._CFN_SHAPE.l.length === 0).map((k) => k.name)).toEqual([]);
  });

  it("names the CloudFormation type the generator matched, and every level agrees with the provider schema", () => {
    const problems: string[] = [];
    for (const K of classes) {
      const shape = K._CFN_SHAPE;
      if (shape.t !== cfnTypeOf.get(K.tfResourceType)) problems.push(`${K.name}: t=${shape.t} but ${cfnTypeOf.get(K.tfResourceType)}`);
      const rootAttrs = schema[K.tfResourceType].block.attributes;
      const seen = new Set<string>();
      const walk = (level: number, attrs: Record<string, SchemaAttr>, where: string): void => {
        const key = `${level}|${where}`;
        if (seen.has(key)) return;
        seen.add(key);
        for (const [cfn, entry] of Object.entries<any>(shape.l[level])) {
          if (entry === 0) continue;
          const [type, tf] = entry === 1 ? ["s", snakeOf(cfn)] : typeof entry === "string" ? [entry, snakeOf(cfn)] : (entry as string[]);
          const attr = attrs[tf];
          if (!attr) { problems.push(`${K.name} ${where}.${cfn}: no attribute ${tf}`); continue; }
          const bad = kindProblem(type, attr);
          if (bad) problems.push(`${K.name} ${where}.${cfn}: ${bad}`);
          const child = type.match(/@(\d+)/);
          if (child && attr.nested_type) walk(Number(child[1]), attr.nested_type.attributes, `${where}.${tf}`);
        }
      };
      walk(0, rootAttrs, "");
    }
    expect(problems).toEqual([]);
  });

  it("every settable scalar at the root is accepted by the class and rendered under its terraform name", () => {
    const stack = new TerraformStack(Testing.app(), "census");
    const sample: Record<string, any> = { s: "x", j: { a: 1 }, n: 1, b: true };
    const problems: string[] = [];
    let n = 0;
    for (const K of classes) {
      for (const [cfn, entry] of Object.entries<any>(K._CFN_SHAPE.l[0])) {
        if (entry === 0) continue;
        const [type, tf] = entry === 1 ? ["s", snakeOf(cfn)] : typeof entry === "string" ? [entry, snakeOf(cfn)] : (entry as string[]);
        if (!(type in sample)) continue;
        let rendered: any;
        try {
          const r = K._fromCfn(stack, `c${n++}`, { [cfn]: sample[type] });
          rendered = r.synthesizeAttributes()[tf];
        } catch (e) {
          problems.push(`${K.name}.${cfn}: ${(e as Error).message}`);
          continue;
        }
        if (rendered === undefined) problems.push(`${K.name}.${cfn}: not rendered as ${tf}`);
      }
    }
    expect(problems).toEqual([]);
    expect(n).toBeGreaterThan(5000);
  });

  it("every settable property at EVERY nesting level survives rendering (a wrong nested TS name would be dropped by the struct mapper)", () => {
    const stack = new TerraformStack(Testing.app(), "deep");
    const problems: string[] = [];
    let leaves = 0;
    let n = 0;
    for (const K of classes) {
      const shape = K._CFN_SHAPE;
      const sentinels: string[] = [];
      // a value for a type code; string leaves carry a unique sentinel that must show up in the output
      const fill = (code: string, where: string, onPath: number[]): any => {
        switch (code[0]) {
          case "s": { const s = `leaf${leaves++}@${where}`; sentinels.push(s); return s; }
          case "n": return 1;
          case "b": return true;
          case "j": { const s = `leaf${leaves++}@${where}`; sentinels.push(s); return { a: s }; }
          case "[": case "(": { const el = fill(code.slice(1, -1), `${where}[]`, onPath); return el === undefined ? undefined : [el]; }
          case "<": { const el = fill(code.slice(1, -1), `${where}{}`, onPath); return el === undefined ? undefined : { k: el }; }
          case "@": return level(Number(code.slice(1)), where, onPath);
          default: return undefined; // 'a' and '!' have no uniform sample
        }
      };
      const level = (id: number, where: string, onPath: number[]): any => {
        if (onPath.filter((x) => x === id).length > 1) return undefined; // recursion: two laps are enough
        const out: Record<string, any> = {};
        for (const [cfn, entry] of Object.entries<any>(shape.l[id])) {
          if (entry === 0) continue;
          const code = entry === 1 ? "s" : typeof entry === "string" ? entry : entry[0];
          const v = fill(code, `${where}.${cfn}`, [...onPath, id]);
          if (v !== undefined) out[cfn] = v;
        }
        return out;
      };
      const props = level(0, "", []);
      try {
        const rendered = JSON.stringify(K._fromCfn(stack, `d${n++}`, props).synthesizeAttributes());
        for (const s of sentinels) if (!rendered.includes(s)) problems.push(`${K.name}: ${s} was dropped`);
      } catch (e) {
        problems.push(`${K.name}: ${(e as Error).message}`);
      }
    }
    expect(problems).toEqual([]);
    expect(leaves).toBeGreaterThan(20000);
  });
});

const snakeOf = (cfn: string): string =>
  cfn.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").toLowerCase();

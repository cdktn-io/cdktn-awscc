// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
/**
 * Sidecar "bridge data": everything a non-CloudFormation synthesis backend needs to render a
 * resolved CFN L1 resource as an awscc terraform resource, as plain JSON (one file per module plus
 * an index). The consumer receives CFN-shaped data and writes tf.json; it never instantiates the
 * `Cc*` classes. Format documented in `README.md ("Sidecar bridge data")`.
 *
 * Independent of the `emitCfnPropertyMap` statics: those keep working unchanged; this path reuses
 * the same builders (`buildResourceCfnPropertyMap` / `buildResourceCfnAttributeMap`) so the two can
 * never disagree.
 */
import * as fs from "node:fs";
import * as path from "node:path";
import type { SpecDatabase } from "@aws-cdk/service-spec-types";
import type { ProviderSchema } from "@cdktn/commons";
import { planResources } from "../grouped-generate";
import { parseResourceAttributes } from "../grouped/resource-parser";
import { buildResourceCfnPropertyMap } from "../grouped/cfn-property-map";
import { buildResourceCfnAttributeMap } from "../grouped/cfn-attribute-map";
import { resolvePropertiesAtPath, resolveResourceAttributeNames } from "../grouped/cfn-recovery";
import { moduleForCfnType } from "../scope-map";
import overridesJson from "./overrides.json";
import {
  buildCfnTypeIndex,
  generatedEntryFor,
  type GeneratedTypeEntry,
  type OverrideEntry,
  type Overrides,
} from "./cfn-type-index";
import { buildResourceCoercions, type Coercion, type CoercionKind } from "./coercions";
import { buildResourceRef, type RefEntry } from "./ref-table";

export const BRIDGE_DATA_FORMAT_VERSION = 1;
const DEFAULT_FQPN = "registry.terraform.io/hashicorp/awscc";

export const CURATED_OVERRIDES: Overrides = overridesJson as unknown as Overrides;

export interface BridgeResource extends GeneratedTypeEntry {
  readonly properties: Readonly<Record<string, string>>;
  readonly attributes: Readonly<Record<string, string>>;
  readonly ref: RefEntry;
  readonly coercions: readonly Coercion[];
}

export interface BridgeModuleFile {
  readonly formatVersion: number;
  readonly awsccProviderVersion: string;
  readonly module: string;
  readonly resources: Readonly<Record<string, BridgeResource>>;
  readonly overrides: Readonly<Record<string, OverrideEntry>>;
}

export interface BridgeCoverage {
  readonly resources: { readonly awscc: number; readonly matched: number; readonly unmatchedAwscc: number; readonly overrides: number };
  readonly ref: {
    readonly resolved: number;
    readonly composite: number;
    readonly unresolved: number;
    readonly unresolvedByReason: Readonly<Record<string, number>>;
    readonly overridden: number;
  };
  readonly coercions: {
    readonly total: number;
    readonly byKind: Readonly<Record<CoercionKind, number>>;
    readonly resourcesWithCoercions: number;
  };
  readonly properties: { readonly entries: number; readonly topLevelMapped: number; readonly topLevelTotal: number };
  readonly attributes: { readonly mapped: number; readonly total: number };
}

export interface BridgeIndexFile {
  readonly formatVersion: number;
  readonly awsccProviderVersion: string;
  /** module directory -> file name */
  readonly modules: Readonly<Record<string, string>>;
  /** CFN type -> router record. Absent from `types` means unsupported. */
  readonly types: Readonly<Record<string, ({ readonly state: "generated" } & GeneratedTypeEntry) | ({ readonly state: "override"; readonly module: string } & OverrideEntry)>>;
  readonly coverage: BridgeCoverage;
}

export interface BridgeData {
  readonly index: BridgeIndexFile;
  readonly modules: Readonly<Record<string, BridgeModuleFile>>;
}

export interface BuildBridgeDataOptions {
  readonly fqpn?: string;
  /** restrict to these awscc resource names (tests / fixtures) */
  readonly resources?: string[];
  readonly overrides?: Overrides;
}

const cmp = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

export function buildBridgeData(schemaJson: ProviderSchema, db: SpecDatabase, options?: BuildBridgeDataOptions): BridgeData {
  const fqpn = options?.fqpn ?? DEFAULT_FQPN;
  const overrides = options?.overrides ?? CURATED_OVERRIDES;
  const resourceSchemas: Record<string, any> = (schemaJson as any).provider_schemas?.[fqpn]?.resource_schemas ?? {};
  const providerVersion: string = (schemaJson as any).provider_versions?.[fqpn] ?? "unknown";

  const planned = planResources(schemaJson, db, fqpn, options?.resources ? { resources: options.resources } : undefined);
  const index = buildCfnTypeIndex(planned, overrides, new Set(Object.keys(resourceSchemas)));

  const modules: Record<string, { resources: Record<string, BridgeResource>; overrides: Record<string, OverrideEntry> }> = {};
  const moduleOf = (m: string) => (modules[m] ??= { resources: {}, overrides: {} });

  const cov = {
    refResolved: 0, refComposite: 0, refUnresolved: 0, refOverridden: 0,
    unresolvedByReason: {} as Record<string, number>,
    coercionByKind: { "json-string": 0, list: 0, set: 0, map: 0 } as Record<CoercionKind, number>,
    resourcesWithCoercions: 0,
    propertyEntries: 0, topMapped: 0, topTotal: 0,
    attrMapped: 0, attrTotal: 0,
  };

  for (const p of planned) {
    if (!p.cfnType) continue;
    const resourceSchema = resourceSchemas[p.awsccName];
    const parsed = parseResourceAttributes(resourceSchema);
    const properties = buildResourceCfnPropertyMap(db, p.cfnType, parsed.attributes, parsed.structs);
    const attributes = buildResourceCfnAttributeMap(db, p.cfnType, parsed.attributes, parsed.structs);
    const rootNames = new Set(parsed.attributes.map((a) => a.terraformName));
    const refOverride = overrides.refs[p.cfnType];
    if (refOverride) {
      for (const a of refOverride.attributes) {
        if (!rootNames.has(a)) throw new Error(`ref override for ${p.cfnType}: ${a} is not a top-level attribute of ${p.awsccName}`);
      }
    }
    const ref = buildResourceRef(db, p.cfnType, properties, attributes, rootNames, refOverride);
    const coercions = buildResourceCoercions(db, p.cfnType, resourceSchema.block?.attributes ?? {});

    moduleOf(p.moduleDir).resources[p.cfnType] = { ...generatedEntryFor(p), properties, attributes, ref, coercions };

    if (refOverride) cov.refOverridden++;
    if (ref.status === "resolved") {
      cov.refResolved++;
      if (ref.composite) cov.refComposite++;
    } else {
      cov.refUnresolved++;
      cov.unresolvedByReason[ref.reason] = (cov.unresolvedByReason[ref.reason] ?? 0) + 1;
    }
    for (const c of coercions) cov.coercionByKind[c.kind]++;
    if (coercions.length > 0) cov.resourcesWithCoercions++;
    cov.propertyEntries += Object.keys(properties).length;
    const topProps = Object.keys(resolvePropertiesAtPath(db, p.cfnType, []) ?? {});
    cov.topTotal += topProps.length;
    cov.topMapped += topProps.filter((k) => k in properties).length;
    cov.attrMapped += Object.keys(attributes).length;
    cov.attrTotal += (resolveResourceAttributeNames(db, p.cfnType) ?? []).length;
  }

  const types: Record<string, BridgeIndexFile["types"][string]> = {};
  for (const [cfnType, g] of Object.entries(index.generated)) types[cfnType] = { state: "generated", ...g };
  for (const [cfnType, o] of Object.entries(index.overrides)) {
    const module = moduleForCfnType(cfnType)?.module;
    if (!module) throw new Error(`override ${cfnType}: not a well-formed CFN type`);
    moduleOf(module).overrides[cfnType] = o;
    types[cfnType] = { state: "override", module, ...o };
  }

  const matched = planned.filter((p) => p.cfnType).length;
  const coverage: BridgeCoverage = {
    resources: {
      awscc: planned.length,
      matched,
      unmatchedAwscc: planned.length - matched,
      overrides: Object.keys(index.overrides).length,
    },
    ref: {
      resolved: cov.refResolved,
      composite: cov.refComposite,
      unresolved: cov.refUnresolved,
      unresolvedByReason: cov.unresolvedByReason,
      overridden: cov.refOverridden,
    },
    coercions: {
      total: Object.values(cov.coercionByKind).reduce((a, b) => a + b, 0),
      byKind: cov.coercionByKind,
      resourcesWithCoercions: cov.resourcesWithCoercions,
    },
    properties: { entries: cov.propertyEntries, topLevelMapped: cov.topMapped, topLevelTotal: cov.topTotal },
    attributes: { mapped: cov.attrMapped, total: cov.attrTotal },
  };

  const moduleFiles: Record<string, BridgeModuleFile> = {};
  const moduleIndex: Record<string, string> = {};
  for (const m of Object.keys(modules).sort(cmp)) {
    moduleFiles[m] = {
      formatVersion: BRIDGE_DATA_FORMAT_VERSION,
      awsccProviderVersion: providerVersion,
      module: m,
      resources: modules[m].resources,
      overrides: modules[m].overrides,
    };
    moduleIndex[m] = `${m}.json`;
  }

  return {
    index: { formatVersion: BRIDGE_DATA_FORMAT_VERSION, awsccProviderVersion: providerVersion, modules: moduleIndex, types, coverage },
    modules: moduleFiles,
  };
}

/** JSON with recursively sorted object keys, 2-space indent, trailing newline: byte-stable. */
export function stableStringify(value: unknown): string {
  const sort = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(sort);
    if (v && typeof v === "object") {
      const o = v as Record<string, unknown>;
      return Object.fromEntries(Object.keys(o).sort(cmp).map((k) => [k, sort(o[k])]));
    }
    return v;
  };
  return `${JSON.stringify(sort(value), null, 2)}\n`;
}

/** Writes `<module>.json` per module plus `index.json`; returns the relative file names, sorted. */
export function writeBridgeData(data: BridgeData, outDir: string): string[] {
  fs.mkdirSync(outDir, { recursive: true });
  const files: string[] = [];
  for (const [m, file] of Object.entries(data.modules)) {
    fs.writeFileSync(path.join(outDir, data.index.modules[m]), stableStringify(file));
    files.push(data.index.modules[m]);
  }
  fs.writeFileSync(path.join(outDir, "index.json"), stableStringify(data.index));
  files.push("index.json");
  return files.sort(cmp);
}

export function formatCoverage(c: BridgeCoverage): string {
  const pct = (a: number, b: number) => (b === 0 ? "n/a" : `${((100 * a) / b).toFixed(2)}%`);
  return [
    `resources: ${c.resources.matched} matched / ${c.resources.awscc} awscc (${c.resources.unmatchedAwscc} without a CFN type), ${c.resources.overrides} curated overrides`,
    `ref: ${c.ref.resolved} resolved (${c.ref.composite} composite), ${c.ref.unresolved} unresolved ${JSON.stringify(c.ref.unresolvedByReason)}, ${c.ref.overridden} overridden`,
    `coercions: ${c.coercions.total} ${JSON.stringify(c.coercions.byKind)} across ${c.coercions.resourcesWithCoercions} resources`,
    `properties: ${c.properties.entries} entries; top-level ${c.properties.topLevelMapped}/${c.properties.topLevelTotal} (${pct(c.properties.topLevelMapped, c.properties.topLevelTotal)})`,
    `attributes: ${c.attributes.mapped}/${c.attributes.total} (${pct(c.attributes.mapped, c.attributes.total)})`,
  ].join("\n");
}

/**
 * Writes the bridge data for the pinned awscc schema: shared by `pnpm bridge-data <outDir>` and by
 * `pnpm package`, which ships the same files in the package as `@cdktn/awscc/bridge-data`.
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { AWSCC_FQPN } from "../provider-address";
import { BridgeData, buildBridgeData, writeBridgeData } from "./bridge-data";

export interface WritePinnedOptions {
  /** the cdktn-awscc repo root (holds `schemas/`) */
  readonly packageRoot: string;
  readonly outDir: string;
  /** a schema other than `schemas/schema.json`; skips the `schemas/PROVIDER_VERSION` check */
  readonly schemaPath?: string;
}

/** Throws when the fetched schema is not the version `schemas/PROVIDER_VERSION` pins (the schema is gitignored). */
export function writePinnedBridgeData({ packageRoot, outDir, schemaPath }: WritePinnedOptions): { data: BridgeData; files: string[] } {
  const schemaFile = schemaPath ?? path.join(packageRoot, "schemas", "schema.json");
  const schemaJson = JSON.parse(fs.readFileSync(schemaFile, "utf8"));
  const pinFile = path.join(packageRoot, "schemas", "PROVIDER_VERSION");
  const found = schemaJson.provider_versions?.[AWSCC_FQPN];
  if (!schemaPath && fs.existsSync(pinFile)) {
    const pinned = fs.readFileSync(pinFile, "utf8").trim();
    if (found !== pinned) {
      throw new Error(`[bridge-data] ${schemaFile} is awscc ${found ?? "unknown"} but schemas/PROVIDER_VERSION pins ${pinned}; run \`pnpm schema:fetch\``);
    }
  }
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const db = require("@aws-cdk/aws-service-spec").loadAwsServiceSpecSync();
  const data = buildBridgeData(schemaJson, db);
  return { data, files: writeBridgeData(data, outDir) };
}

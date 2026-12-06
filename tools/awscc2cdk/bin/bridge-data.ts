#!/usr/bin/env node
/**
 * `pnpm bridge-data <outDir> [--schema <path>]` — writes the sidecar bridge data (one JSON file per
 * module plus `index.json`) for a non-CloudFormation synthesis backend, from the pinned awscc schema
 * (`schemas/schema.json`) and the pinned `@aws-cdk/aws-service-spec`. Does not touch `generated/`.
 * The output directory is not committed (format: docs/bridge-data.md).
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { buildBridgeData, formatCoverage, writeBridgeData } from "../src/bridge/bridge-data";
import { AWSCC_FQPN } from "../src/provider-address";

const PACKAGE_ROOT = path.resolve(__dirname, "..", "..", "..");

function main(): void {
  const args = process.argv.slice(2);
  let schemaPath = path.join(PACKAGE_ROOT, "schemas", "schema.json");
  const positional: string[] = [];
  let explicitSchema = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--schema") {
      schemaPath = path.resolve(args[++i] ?? "");
      explicitSchema = true;
    }
    else positional.push(args[i]);
  }
  if (positional.length !== 1) {
    console.error("usage: pnpm bridge-data <outDir> [--schema <path>]");
    process.exitCode = 2;
    return;
  }
  const outDir = path.resolve(positional[0]);
  const schemaJson = JSON.parse(fs.readFileSync(schemaPath, "utf8"));
  // The fetched schema is gitignored: refuse a stale one rather than emit data for the wrong version.
  const pinFile = path.join(PACKAGE_ROOT, "schemas", "PROVIDER_VERSION");
  const found = schemaJson.provider_versions?.[AWSCC_FQPN];
  if (!explicitSchema && fs.existsSync(pinFile)) {
    const pinned = fs.readFileSync(pinFile, "utf8").trim();
    if (found !== pinned) {
      console.error(`[bridge-data] ${schemaPath} is awscc ${found ?? "unknown"} but schemas/PROVIDER_VERSION pins ${pinned}; run \`pnpm schema:fetch\``);
      process.exitCode = 1;
      return;
    }
  }
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const db = require("@aws-cdk/aws-service-spec").loadAwsServiceSpecSync();

  const data = buildBridgeData(schemaJson, db);
  const files = writeBridgeData(data, outDir);
  console.log(`[bridge-data] awscc ${data.index.awsccProviderVersion}, format ${data.index.formatVersion}: ${files.length} files -> ${outDir}`);
  console.log(formatCoverage(data.index.coverage));
}

main();

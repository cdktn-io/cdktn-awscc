#!/usr/bin/env node
/**
 * `pnpm bridge-data <outDir> [--schema <path>]` — writes the sidecar bridge data (one JSON file per
 * module plus `index.json`) for a non-CloudFormation synthesis backend, from the pinned awscc schema
 * (`schemas/schema.json`) and the pinned `@aws-cdk/aws-service-spec`. Does not touch `generated/`.
 * The output directory is not committed (format: docs/bridge-data.md); `pnpm package` ships the same
 * files as `@cdktn/awscc/bridge-data`.
 */
import * as path from "node:path";
import { formatCoverage } from "../src/bridge/bridge-data";
import { writePinnedBridgeData } from "../src/bridge/write-pinned";

const PACKAGE_ROOT = path.resolve(__dirname, "..", "..", "..");

function main(): void {
  const args = process.argv.slice(2);
  let schemaPath: string | undefined;
  const positional: string[] = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--schema") schemaPath = path.resolve(args[++i] ?? "");
    else positional.push(args[i]);
  }
  if (positional.length !== 1) {
    console.error("usage: pnpm bridge-data <outDir> [--schema <path>]");
    process.exitCode = 2;
    return;
  }
  const outDir = path.resolve(positional[0]);
  let result;
  try {
    result = writePinnedBridgeData({ packageRoot: PACKAGE_ROOT, outDir, schemaPath });
  } catch (e) {
    console.error((e as Error).message);
    process.exitCode = 1;
    return;
  }
  const { data, files } = result;
  console.log(`[bridge-data] awscc ${data.index.awsccProviderVersion}, format ${data.index.formatVersion}: ${files.length} files -> ${outDir}`);
  console.log(formatCoverage(data.index.coverage));
}

main();

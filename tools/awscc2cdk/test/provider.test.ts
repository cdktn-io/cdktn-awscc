/**
 * The generated provider class (`provider` module: `AwsccProvider`, `AwsccProviderConfig`), emitted from the
 * schema's provider block by whole-tree runs. The runtime half synthesizes the committed `generated/provider`
 * through cdktn and pins the `provider` and `required_providers` blocks it renders.
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { listFiles, miniSchema, specDb, tmpDir } from "./helpers/emit";
import { AWSCC_FQPN, generatedDir, packageRoot, toolRoot } from "./helpers/paths";

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { Testing, TerraformStack, App } = require("cdktn");
const { AwsccProvider } = require(path.join(generatedDir, "provider"));
const { CcBucket } = require(path.join(generatedDir, "aws-s3"));

const VERSION = fs.readFileSync(path.join(packageRoot, "schemas", "PROVIDER_VERSION"), "utf8").trim();
const MAJOR = Number(VERSION.split(".")[0]);
const DEFAULT_CONSTRAINT = `>= ${VERSION}, < ${MAJOR + 1}.0.0`;

function synth(build: (stack: any) => void): any {
  const stack = new TerraformStack(Testing.app(), "test");
  build(stack);
  return JSON.parse(Testing.synth(stack));
}

describe("AwsccProvider (committed generated/provider)", () => {
  it("renders the provider block and required_providers with the default constraint", () => {
    const out = synth((stack) => new AwsccProvider(stack, "awscc", { region: "us-east-1" }));
    expect(out.provider).toEqual({ awscc: [{ region: "us-east-1" }] });
    expect(out.terraform.required_providers).toEqual({ awscc: { version: DEFAULT_CONSTRAINT, source: "cdktn-io/awscc" } });
  });

  it("defaults to at least the version the resource classes were generated from, any release of that major", () => {
    const out = synth((stack) => {
      new AwsccProvider(stack, "awscc");
      new CcBucket(stack, "bucket", {});
    });
    const bucket = new CcBucket(new TerraformStack(new App(), "meta"), "b", {});
    expect(bucket.terraformGeneratorMetadata.providerVersion).toBe(VERSION);
    expect(out.terraform.required_providers.awscc.version).toBe(DEFAULT_CONSTRAINT);
    expect(out.provider).toEqual({ awscc: [{}] });
  });

  it("takes a caller's version constraint", () => {
    const out = synth((stack) => new AwsccProvider(stack, "awscc", { region: "eu-west-1", versionConstraint: "~> 1.112" }));
    expect(out.terraform.required_providers.awscc).toEqual({ version: "~> 1.112", source: "cdktn-io/awscc" });
    expect(out.provider.awscc).toEqual([{ region: "eu-west-1" }]);
  });

  it("renders an aliased provider and lets a resource select it", () => {
    const out = synth((stack) => {
      new AwsccProvider(stack, "awscc", { region: "us-east-1" });
      const west = new AwsccProvider(stack, "west", { region: "us-west-2", alias: "west" });
      new CcBucket(stack, "bucket", { provider: west });
    });
    expect(out.provider.awscc).toEqual([{ region: "us-east-1" }, { alias: "west", region: "us-west-2" }]);
    expect(Object.values(out.resource.awscc_s3_bucket as Record<string, any>)[0].provider).toBe("awscc.west");
  });

  it("snake-cases nested object attributes", () => {
    const out = synth(
      (stack) =>
        new AwsccProvider(stack, "awscc", {
          region: "us-east-1",
          assumeRole: { roleArn: "arn:aws:iam::123456789012:role/x", sessionName: "s", policyArns: ["arn:p"] },
          endpoints: { cloudcontrolapi: "http://localhost:4566" },
          sharedConfigFiles: ["/a"],
          skipMetadataApiCheck: true,
          userAgent: [{ productName: "p", productVersion: "1" }],
        }),
    );
    expect(out.provider.awscc).toEqual([
      {
        assume_role: { policy_arns: ["arn:p"], role_arn: "arn:aws:iam::123456789012:role/x", session_name: "s" },
        endpoints: { cloudcontrolapi: "http://localhost:4566" },
        region: "us-east-1",
        shared_config_files: ["/a"],
        skip_metadata_api_check: true,
        user_agent: [{ product_name: "p", product_version: "1" }],
      },
    ]);
  });
});

describe("provider emission (generator)", () => {
  let gen: any;
  beforeAll(async () => {
    gen = await import(path.join(toolRoot, "src", "grouped-generate"));
  });

  it("is off for a filtered run and on for a whole-tree run, exported from the root barrel", async () => {
    const filtered = tmpDir("awscc2cdk-provider-off-");
    const off: string[] = await gen.generateGrouped(miniSchema(), specDb(), filtered, { fqpn: AWSCC_FQPN, modules: ["aws-s3"] });
    expect(off.filter((f) => f.startsWith("provider/"))).toEqual([]);
    expect(fs.readFileSync(path.join(filtered, "index.ts"), "utf8")).not.toContain("provider");

    const whole = tmpDir("awscc2cdk-provider-on-");
    const on: string[] = await gen.generateGrouped(miniSchema(), specDb(), whole, { fqpn: AWSCC_FQPN, modules: ["aws-s3"], provider: true });
    expect(on.filter((f) => f.startsWith("provider/"))).toEqual(["provider/.jsiirc.json", "provider/index.ts", "provider/provider.ts"]);
    expect(listFiles(path.join(whole, "provider")).sort()).toEqual([".jsiirc.json", "index.ts", "provider.ts"]);
    const barrel = fs.readFileSync(path.join(whole, "index.ts"), "utf8");
    expect(barrel.trim().split("\n").slice(-2)).toEqual(["export * as aws_s3 from './aws-s3';", "export * as provider from './provider';"]);
    const src = fs.readFileSync(path.join(whole, "provider", "provider.ts"), "utf8");
    expect(src).toMatch(/^export interface AwsccProviderConfig \{/m);
    expect(src).toMatch(/^export class AwsccProvider extends cdktn\.TerraformProvider \{/m);
    expect(src).toContain(`providerVersionConstraint: config.versionConstraint ?? '>= 1.112.1, < 2.0.0'`);
    expect(src).toContain(`terraformProviderSource: 'cdktn-io/awscc'`);
    // provider structs are plain interfaces: no output reference classes, no namespace
    expect(src).not.toMatch(/OutputReference|export namespace/);
    for (const d of [filtered, whole]) fs.rmSync(d, { recursive: true, force: true });
  });

  it("derives the default constraint from the provider version", async () => {
    const { defaultVersionConstraint } = await import(path.join(toolRoot, "src", "grouped", "emitter", "provider-emitter"));
    expect(defaultVersionConstraint("1.112.1")).toBe(">= 1.112.1, < 2.0.0");
    expect(defaultVersionConstraint("2.0.0")).toBe(">= 2.0.0, < 3.0.0");
  });
});

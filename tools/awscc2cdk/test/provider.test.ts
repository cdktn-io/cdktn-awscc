/**
 * The generated provider class (`provider` module: `AwsccProvider`, `AwsccProviderConfig`), emitted from the
 * schema's provider block by whole-tree runs with core's provider generator. Every case asserts observable output:
 * the Terraform JSON a stack synthesizes, and the files and barrel a generator run writes.
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { listFiles, miniSchema, specDb } from "./helpers/emit";
import { AWSCC_FQPN, generatedDir, outDir, packageRoot, toolRoot } from "./helpers/paths";

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { Testing, TerraformStack } = require("cdktn");
const { AwsccProvider } = require(path.join(generatedDir, "provider"));
const { CcBucket } = require(path.join(generatedDir, "aws-s3"));

/** the awscc version the committed generated/ tree was built from */
const PINNED_VERSION = fs.readFileSync(path.join(packageRoot, "schemas", "PROVIDER_VERSION"), "utf8").trim();

function synth(providerClass: any, build: (stack: any, provider: any) => void = () => {}): any {
  const stack = new TerraformStack(Testing.app(), "test");
  build(stack, providerClass);
  return JSON.parse(Testing.synth(stack));
}

describe("AwsccProvider (committed generated/provider)", () => {
  it("renders the provider block and pins the exact version the tree was generated from", () => {
    const out = synth(AwsccProvider, (stack, P) => new P(stack, "awscc", { region: "us-east-1" }));
    expect(out.provider).toEqual({ awscc: [{ region: "us-east-1" }] });
    expect(out.terraform.required_providers).toEqual({ awscc: { version: PINNED_VERSION, source: "cdktn-io/awscc" } });
  });

  it("takes a caller's version constraint through an override", () => {
    const out = synth(AwsccProvider, (stack, P) => {
      new P(stack, "awscc", { region: "eu-west-1" });
      stack.addOverride("terraform.required_providers.awscc.version", "~> 1.112");
    });
    expect(out.terraform.required_providers.awscc).toEqual({ version: "~> 1.112", source: "cdktn-io/awscc" });
  });

  it("renders an aliased provider and lets a resource select it", () => {
    const out = synth(AwsccProvider, (stack, P) => {
      new P(stack, "awscc", { region: "us-east-1" });
      const west = new P(stack, "west", { region: "us-west-2", alias: "west" });
      new CcBucket(stack, "bucket", { provider: west });
    });
    expect(out.provider.awscc).toEqual([{ region: "us-east-1" }, { alias: "west", region: "us-west-2" }]);
    expect(Object.values(out.resource.awscc_s3_bucket as Record<string, any>)[0].provider).toBe("awscc.west");
  });

  it("snake-cases nested object attributes", () => {
    const out = synth(
      AwsccProvider,
      (stack, P) =>
        new P(stack, "awscc", {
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

describe("provider emission (generator, mini fixture)", () => {
  let gen: any;
  // under test/out (gitignored) so the emitted .ts resolves cdktn and constructs from this package
  const runDir = path.join(outDir, "provider-emission");
  beforeAll(async () => {
    gen = await import(path.join(toolRoot, "src", "grouped-generate"));
    fs.rmSync(runDir, { recursive: true, force: true });
  });
  afterAll(() => fs.rmSync(runDir, { recursive: true, force: true }));

  async function emit(name: string, schema: any, provider: boolean): Promise<{ dir: string; files: string[] }> {
    const dir = path.join(runDir, name);
    fs.mkdirSync(dir, { recursive: true });
    const files: string[] = await gen.generateGrouped(schema, specDb(), dir, { fqpn: AWSCC_FQPN, modules: ["aws-s3"], provider });
    return { dir, files };
  }

  it("is off for a filtered run", async () => {
    const { dir, files } = await emit("off", miniSchema(), false);
    expect(files.filter((f) => f.startsWith("provider/"))).toEqual([]);
    expect(fs.readFileSync(path.join(dir, "index.ts"), "utf8")).not.toContain("provider");
  });

  it("writes the provider module, exports it from the root barrel, and pins the schema's version", async () => {
    const schema = miniSchema();
    const { dir, files } = await emit("on", schema, true);
    expect(files.filter((f) => f.startsWith("provider/"))).toEqual(["provider/.jsiirc.json", "provider/index.ts", "provider/provider.ts"]);
    expect(listFiles(path.join(dir, "provider")).sort()).toEqual([".jsiirc.json", "index.ts", "provider.ts"]);
    const barrel = fs.readFileSync(path.join(dir, "index.ts"), "utf8");
    expect(barrel.trim().split("\n").slice(-2)).toEqual(["export * as aws_s3 from './aws-s3';", "export * as provider from './provider';"]);

    const provider = require(path.join(dir, "provider"));
    expect(typeof provider.AwsccProvider).toBe("function");
    const out = synth(provider.AwsccProvider, (stack, P) => new P(stack, "awscc"));
    expect(out.terraform.required_providers.awscc).toEqual({ version: schema.provider_versions[AWSCC_FQPN], source: "cdktn-io/awscc" });
  });

  it("falls back to the declared constraint for a schema without a provider version", async () => {
    const schema = miniSchema();
    delete schema.provider_versions;
    const { dir } = await emit("unversioned", schema, true);
    const { AWSCC_VERSION_CONSTRAINT } = await import(path.join(toolRoot, "src", "provider-address"));
    const out = synth(require(path.join(dir, "provider")).AwsccProvider, (stack, P) => new P(stack, "awscc"));
    expect(out.terraform.required_providers.awscc).toEqual({ version: AWSCC_VERSION_CONSTRAINT, source: "cdktn-io/awscc" });
  });
});

/**
 * `@cdktn/awscc/bridge` is TypeScript-only: a three-class package in the published layout
 * (`generated/` under the package root, `exports` as `pnpm package` writes it) is compiled with jsii,
 * and the bridge API must be absent from the assembly yet resolvable, typed and working through the
 * subpath. Skipped unless RUN_JSII=1 (a real jsii compile, about a minute).
 *
 *   RUN_JSII=1 pnpm jest tools/awscc2cdk/test/from-cfn.bridge.jsii
 */
import * as fs from "node:fs";
import * as path from "node:path";
import * as ts from "typescript";
import { BRIDGE_EXPORT } from "../src/stage";
import { loadGenerateGrouped, miniSchema, runBin, specDb, tmpDir } from "./helpers/emit";
import { AWSCC_FQPN, packageRoot } from "./helpers/paths";

const jsiiSuite = process.env.RUN_JSII === "1" ? describe : describe.skip;
const RESOURCES = ["awscc_s3_bucket", "awscc_lambda_function", "awscc_ec2_vpc"];
const BRIDGE_NAMES = ["cfnText", "cfnDocument", "fromCfn", "hydrateFromCfn", "CfnShapeError", "CFN_SHAPE_VERSION", "cfnShapeOf", "cfnToConfig"];

let root: string;
let consumer: string;

jsiiSuite("the bridge subpath stays out of jsii (RUN_JSII=1)", () => {
  beforeAll(async () => {
    root = tmpDir("awscc2cdk-bridge-jsii-");
    const generateGrouped = await loadGenerateGrouped();
    await generateGrouped(miniSchema(), specDb(), path.join(root, "generated"), { fqpn: AWSCC_FQPN, resources: RESOURCES });
    const jsiiManifest = JSON.parse(fs.readFileSync(path.join(packageRoot, "tools", "awscc2cdk", "jsii", "package.json"), "utf8"));
    const pkg = {
      ...jsiiManifest,
      exports: { ".": { types: "./generated/index.d.ts", default: "./generated/index.js" }, ...BRIDGE_EXPORT, "./package.json": "./package.json" },
    };
    fs.writeFileSync(path.join(root, "package.json"), JSON.stringify(pkg, null, 2));
    fs.writeFileSync(path.join(root, "README.md"), "# bridge jsii check\n");
    fs.symlinkSync(path.join(packageRoot, "node_modules"), path.join(root, "node_modules"), "dir");
    const { code, output } = runBin("jsii", ["--project-references=false", "--silence-warnings=reserved-word"], root);
    if (code !== 0) console.log(output.slice(-8000));
    expect(code).toBe(0);

    consumer = tmpDir("awscc2cdk-bridge-consumer-");
    fs.mkdirSync(path.join(consumer, "node_modules", "@cdktn"), { recursive: true });
    fs.symlinkSync(root, path.join(consumer, "node_modules", "@cdktn", "awscc"), "dir");
    for (const dep of ["cdktn", "constructs"]) fs.symlinkSync(path.join(packageRoot, "node_modules", dep), path.join(consumer, "node_modules", dep), "dir");
  }, 900000);

  afterAll(() => {
    for (const d of [root, consumer]) if (d) fs.rmSync(d, { recursive: true, force: true });
  });

  it("the assembly has the three classes and none of the bridge API", () => {
    const assembly = JSON.parse(fs.readFileSync(path.join(root, ".jsii"), "utf8"));
    const types = Object.keys(assembly.types);
    for (const cls of ["CcBucket", "CcFunction", "CcVPC"]) expect([cls, types.some((t) => t.endsWith(`.${cls}`))]).toEqual([cls, true]);
    const text = JSON.stringify(assembly);
    expect(BRIDGE_NAMES.filter((n) => new RegExp(`\\b${n}\\b`).test(text))).toEqual([]);
    expect(text).not.toMatch(/_fromCfn|_hydrateFromCfn|_CFN_SHAPE|from-cfn/);
  });

  it("the subpath resolves to the runtime the classes use, and works", () => {
    const bridgePath = require.resolve("@cdktn/awscc/bridge", { paths: [consumer] });
    expect(bridgePath).toBe(path.join(fs.realpathSync(root), "generated", "_from-cfn.js"));
    const bridge = require(bridgePath);
    const { aws_s3 } = require(require.resolve("@cdktn/awscc", { paths: [consumer] }));
    const cdktn = require(require.resolve("cdktn", { paths: [consumer] }));
    const stack = new cdktn.TerraformStack(cdktn.Testing.app(), "s");
    bridge.fromCfn(aws_s3.CcBucket, stack, "B", { BucketName: "b", Tags: [{ Key: "k", Value: "${v}" }] });
    expect(JSON.parse(cdktn.Testing.synth(stack)).resource.awscc_s3_bucket.B).toEqual({ bucket_name: "b", tags: [{ key: "k", value: "$${v}" }] });
    let error: unknown;
    try {
      bridge.fromCfn(aws_s3.CcBucket, stack, "C", { Nope: 1 });
    } catch (e) {
      error = e;
    }
    expect(error).toBeInstanceOf(bridge.CfnShapeError);
  });

  it("a TypeScript consumer type-checks against the subpath's declarations", () => {
    const file = path.join(consumer, "consumer.ts");
    fs.writeFileSync(
      file,
      [
        'import { TerraformStack, Testing } from "cdktn";',
        'import { aws_s3 } from "@cdktn/awscc";',
        'import { fromCfn, hydrateFromCfn, cfnText, cfnDocument, CfnShapeError, CFN_SHAPE_VERSION } from "@cdktn/awscc/bridge";',
        'const stack = new TerraformStack(Testing.app(), "s");',
        'const bucket: aws_s3.CcBucket = fromCfn(aws_s3.CcBucket, stack, "B", { BucketName: "b" });',
        'hydrateFromCfn(new aws_s3.CcBucket(stack, "H", {}), { BucketName: "h" }, { escapeInterpolation: true });',
        'const text: string = cfnText("a${b}", { label: "x" });',
        'const doc: string = cfnDocument({ Statement: [] }, { canonicalDocuments: false });',
        'const version: number = CFN_SHAPE_VERSION;',
        'export const used = [bucket.bucketNameInput, text, doc, version, CfnShapeError];',
      ].join("\n"),
    );
    const program = ts.createProgram([file], {
      strict: true, noEmit: true, module: ts.ModuleKind.Node16, moduleResolution: ts.ModuleResolutionKind.Node16, target: ts.ScriptTarget.ES2022, skipLibCheck: true, types: [],
    });
    const diagnostics = ts.getPreEmitDiagnostics(program).map((d) => ts.flattenDiagnosticMessageText(d.messageText, "\n"));
    expect(diagnostics).toEqual([]);
  });
});

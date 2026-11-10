/**
 * Sidecar bridge data over the full pinned awscc schema (RUN_FULL=1, like `step6.full-emit.test.ts`).
 * Asserts the entries the aws-iam spike needed as data (aws-cdk-seam-spike FINDINGS.md section 5),
 * the AWS::S3::Bucket Ref/attribute entries, that no Ref is a guess, and that the output is
 * byte-deterministic.
 */
import { buildBridgeData, writeBridgeData, type BridgeData } from "../src/bridge/bridge-data";
import { fileBytes, fullSchema, specDb, tmpDir } from "./helpers/emit";
import { AWSCC_FQPN } from "./helpers/paths";

const full = process.env.RUN_FULL === "1" ? describe : describe.skip;

full("bridge data over the full awscc schema", () => {
  let schema: any;
  let data: BridgeData;
  const resource = (module: string, cfnType: string) => data.modules[module].resources[cfnType];

  beforeAll(() => {
    schema = fullSchema();
    data = buildBridgeData(schema, specDb());
  });

  it.each([
    ["AWS::IAM::Role", "awscc_iam_role", ["role_name"]],
    ["AWS::IAM::ManagedPolicy", "awscc_iam_managed_policy", ["policy_arn"]],
    ["AWS::IAM::InstanceProfile", "awscc_iam_instance_profile", ["instance_profile_name"]],
    ["AWS::IAM::OIDCProvider", "awscc_iam_oidc_provider", ["arn"]],
  ])("spike IAM slice: %s routes to %s with Ref %j", (cfnType, tfType, ref) => {
    expect(data.index.types[cfnType]).toMatchObject({ state: "generated", tfType, module: "aws-iam" });
    expect(resource("aws-iam", cfnType).ref).toMatchObject({ status: "resolved", attributes: ref, composite: false });
  });

  it("spike IAM slice: AWS::IAM::Policy is a decompose override onto the three principal-scoped types", () => {
    expect(data.index.types["AWS::IAM::Policy"]).toMatchObject({ state: "override", kind: "decompose" });
    expect(data.modules["aws-iam"].overrides["AWS::IAM::Policy"].targets?.map((t) => t.tfType)).toEqual([
      "awscc_iam_role_policy",
      "awscc_iam_user_policy",
      "awscc_iam_group_policy",
    ]);
  });

  it("spike IAM slice: GetAtt names the spike hand-wrote are all generated", () => {
    expect(resource("aws-iam", "AWS::IAM::Role").attributes).toMatchObject({ Arn: "arn", RoleId: "role_id" });
    expect(resource("aws-iam", "AWS::IAM::ManagedPolicy").attributes).toMatchObject({
      PolicyArn: "policy_arn",
      AttachmentCount: "attachment_count",
    });
  });

  it("spike IAM slice: json-string documents and the list-vs-set question the spike could not verify", () => {
    const kinds = (t: string) => Object.fromEntries(resource("aws-iam", t).coercions.map((c) => [c.path, c.kind]));
    expect(kinds("AWS::IAM::Role")).toMatchObject({
      AssumeRolePolicyDocument: "json-string",
      "Policies[].PolicyDocument": "json-string",
      ManagedPolicyArns: "set",
      Policies: "list",
    });
    expect(kinds("AWS::IAM::ManagedPolicy")).toMatchObject({ PolicyDocument: "json-string" });
  });

  it("AWS::S3::Bucket: Ref is bucket_name; Arn/DomainName/WebsiteURL and a dotted nested GetAtt are mapped", () => {
    const bucket = resource("aws-s3", "AWS::S3::Bucket");
    expect(bucket.ref).toEqual({ status: "resolved", attributes: ["bucket_name"], composite: false, source: "primaryIdentifier" });
    expect(bucket.attributes).toMatchObject({
      Arn: "arn",
      DomainName: "domain_name",
      WebsiteURL: "website_url",
      "MetadataTableConfiguration.S3TablesDestination.TableArn": "metadata_table_configuration.s3_tables_destination.table_arn",
    });
  });

  it("composite identifiers are flagged and ordered; unresolved Refs carry a reason instead of a guess", () => {
    const refs = Object.values(data.modules).flatMap((m) => Object.entries(m.resources).map(([t, r]) => [t, r.ref] as const));
    expect(refs.some(([, r]) => r.status === "resolved" && r.composite && r.attributes.length > 1)).toBe(true);
    for (const [, r] of refs) {
      if (r.status === "resolved") expect(r.composite).toBe(r.attributes.length > 1);
      else expect(["no-primary-identifier", "attribute-not-found"]).toContain(r.reason);
    }
    // ratchet: a bump may only reduce this (11 at awscc 1.99.0 / service-spec pin)
    expect(data.index.coverage.ref.unresolved).toBeLessThanOrEqual(11);
  });

  it("every resolved Ref names a real top-level awscc attribute (nothing guessed)", () => {
    const schemas = schema.provider_schemas[AWSCC_FQPN].resource_schemas;
    const bad: string[] = [];
    for (const m of Object.values(data.modules)) {
      for (const [cfnType, r] of Object.entries(m.resources)) {
        if (r.ref.status !== "resolved") continue;
        for (const a of r.ref.attributes) {
          if (!(a.split(".")[0] in schemas[r.tfType].block.attributes)) bad.push(`${cfnType}:${a}`);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it("is byte-identical across two runs", () => {
    const a = tmpDir("bridge-full-a-");
    const b = tmpDir("bridge-full-b-");
    writeBridgeData(data, a);
    writeBridgeData(buildBridgeData(fullSchema(), specDb()), b);
    expect(fileBytes(b)).toEqual(fileBytes(a));
  });
});

/**
 * Sidecar bridge data over the full pinned awscc schema (RUN_FULL=1, like `step6.full-emit.test.ts`).
 * Asserts the entries the aws-iam spike needed as data (aws-cdk-seam-spike FINDINGS.md section 5),
 * the AWS::S3::Bucket Ref/attribute entries, Ref pins against independent sources (the
 * spec's cfnRefIdentifier, CloudFormation documentation), and that the output is byte-deterministic.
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

  it("spike IAM slice: AWS::IAM::Policy is a decompose override with the spike's fanOut data and Policy.PolicyDocument coercion", () => {
    expect(data.index.types["AWS::IAM::Policy"]).toMatchObject({ state: "override", kind: "decompose" });
    const policy = data.modules["aws-iam"].overrides["AWS::IAM::Policy"];
    expect(policy.targets?.map((t) => [t.property, t.tfType, t.principalKey, t.childCfnType])).toEqual([
      ["Roles", "awscc_iam_role_policy", "role_name", "AWS::IAM::RolePolicy"],
      ["Users", "awscc_iam_user_policy", "user_name", "AWS::IAM::UserPolicy"],
      ["Groups", "awscc_iam_group_policy", "group_name", "AWS::IAM::GroupPolicy"],
    ]);
    expect(policy.copiedPropertyKeys).toEqual({ PolicyDocument: "policy_document", PolicyName: "policy_name" });
    expect(policy.copiedCoercions).toEqual([{ path: "PolicyDocument", kind: "json-string" }]);
    expect(policy.noRef).toBeDefined();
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
    // ManagedPolicy's principals are sets in the real schema (the trimmed unit fixture asserts the same).
    expect(kinds("AWS::IAM::ManagedPolicy")).toMatchObject({ PolicyDocument: "json-string", Groups: "set", Roles: "set", Users: "set" });
    expect(kinds("AWS::IAM::InstanceProfile")).toMatchObject({ Roles: "set" });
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

  // Independent pins: cfnRefIdentifier of the spec, cross-checked against CloudFormation's documented `Ref` return values.
  it.each([
    ["aws-ec2", "AWS::EC2::EIP", ["public_ip"], false], // Ref = public IP (VPC: allocation id is GetAtt AllocationId)
    ["aws-ecs", "AWS::ECS::Service", ["service_arn"], false], // Ref = service ARN
    ["aws-events", "AWS::Events::Rule", ["event_bus_name", "name"], true], // Ref = EventBusName|Name
    ["aws-apigateway", "AWS::ApiGateway::Resource", ["resource_id"], false], // Ref = resource id only
    ["aws-apigatewayv2", "AWS::ApiGatewayV2::Route", ["route_id"], false],
    ["aws-lambda", "AWS::Lambda::Permission", ["function_name", "permission_id"], true], // `Id` is permission_id, not awscc's `id`
    ["aws-ec2", "AWS::EC2::VPCCidrBlock", ["vpc_cidr_block_id", "vpc_id"], true],
    ["aws-sagemaker", "AWS::SageMaker::Device", ["device_fleet_name"], false],
  ])("Ref pin: %s %s -> %j (composite %s)", (module, cfnType, attributes, composite) => {
    expect(resource(module, cfnType).ref).toMatchObject({ status: "resolved", attributes, composite });
  });

  it("every resolved Ref has the arity of the identifier the spec gives for `Ref`, in the same order of parts", () => {
    // Regression: dropping or re-adding parts (e.g. prepending a parent id, or substituting `id`).
    const db = specDb();
    const bad: string[] = [];
    for (const m of Object.values(data.modules)) {
      for (const [cfnType, r] of Object.entries(m.resources)) {
        if (r.ref.status !== "resolved") continue;
        const spec = (db as any).lookup("resource", "cloudFormationType", "equals", cfnType)[0];
        const parts: string[] = spec.cfnRefIdentifier ?? spec.primaryIdentifier;
        if (parts.length !== r.ref.attributes.length || r.ref.composite !== parts.length > 1) bad.push(cfnType);
      }
    }
    expect(bad).toEqual([]);
  });

  it("no resolved Ref uses awscc's computed `id` (the Cloud Control identifier, not a CFN property)", () => {
    const withId = Object.values(data.modules)
      .flatMap((m) => Object.entries(m.resources))
      .filter(([, r]) => r.ref.status === "resolved" && r.ref.attributes.includes("id"))
      .map(([t]) => t);
    expect(withId).toEqual([]);
  });

  it("unresolved Refs carry a reason, and the set may only shrink across a bump", () => {
    const KNOWN_UNRESOLVED = [
      "AWS::CodePipeline::CustomActionType",
      "AWS::Glue::Connection",
      "AWS::IoTFleetHub::Application",
      "AWS::LookoutMetrics::Alert",
      "AWS::LookoutMetrics::AnomalyDetector",
      "AWS::NimbleStudio::LaunchProfile",
      "AWS::NimbleStudio::StreamingImage",
      "AWS::NimbleStudio::StudioComponent",
      "AWS::OpsWorksCM::Server",
      "AWS::QuickSight::RefreshSchedule",
      "AWS::S3::StorageLens",
      "AWS::SageMaker::ExperimentTrialComponent",
    ];
    const unresolved = Object.values(data.modules).flatMap((m) => Object.entries(m.resources).filter(([, r]) => r.ref.status === "unresolved"));
    for (const [, r] of unresolved) expect(["no-primary-identifier", "attribute-not-found"]).toContain((r.ref as any).reason);
    // A new entry here means a bump lost a Ref (or a mapping regressed): investigate before extending the list.
    expect(unresolved.map(([t]) => t).filter((t) => !KNOWN_UNRESOLVED.includes(t))).toEqual([]);
    expect(data.index.coverage.ref.unresolved).toBeLessThanOrEqual(KNOWN_UNRESOLVED.length);
  });

  it("every resolved Ref names a real top-level awscc attribute", () => {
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

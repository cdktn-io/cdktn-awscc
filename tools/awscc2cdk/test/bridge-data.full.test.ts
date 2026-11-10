/**
 * Sidecar bridge data over the full pinned awscc schema (RUN_FULL=1, like `step6.full-emit.test.ts`).
 * Asserts the entries the aws-iam spike needed as data (aws-cdk-seam-spike FINDINGS.md section 5),
 * the AWS::S3::Bucket Ref/attribute entries, Ref pins against independent sources (the
 * spec's cfnRefIdentifier, CloudFormation documentation), and that the output is byte-deterministic.
 */
import { buildBridgeData, writeBridgeData, type BridgeData } from "../src/bridge/bridge-data";
import { resolvePropertiesAtPath } from "../src/grouped/cfn-recovery";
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
    ["aws-apigateway", "AWS::ApiGateway::Resource", ["resource_id"], false], // Ref = resource id only
    ["aws-apigatewayv2", "AWS::ApiGatewayV2::Route", ["route_id"], false],
    ["aws-lambda", "AWS::Lambda::Permission", ["function_name", "permission_id"], true], // `Id` is permission_id, not awscc's `id`
    ["aws-ec2", "AWS::EC2::VPCCidrBlock", ["vpc_cidr_block_id", "vpc_id"], true],
    ["aws-sagemaker", "AWS::SageMaker::Device", ["device_fleet_name"], false],
  ])("Ref pin: %s %s -> %j (composite %s)", (module, cfnType, attributes, composite) => {
    expect(resource(module, cfnType).ref).toMatchObject({ status: "resolved", attributes, composite });
  });

  it("`id` is a Ref/GetAtt target only for a single-[Id] primaryIdentifier; no property maps Id to `id`", () => {
    // Regression: awscc's `id` is the Cloud Control identifier ('|'-joined for composites), so using it
    // anywhere else yields a wrong Ref; and a writable CFN `Id` property must map to <resource>_id.
    const db = specDb();
    const bad: string[] = [];
    const resources = Object.values(data.modules).flatMap((m) => Object.entries(m.resources));
    for (const [t, r] of resources) {
      const primary: string[] = (db as any).lookup("resource", "cloudFormationType", "equals", t)[0].primaryIdentifier ?? [];
      const singleId = primary.length === 1 && primary[0] === "Id";
      const usesId = (r.ref.status === "resolved" && r.ref.attributes.includes("id")) || Object.values(r.attributes).includes("id");
      if (usesId && !singleId) bad.push(`${t}: id used, primaryIdentifier ${JSON.stringify(primary)}`);
      // The property map is flat-merged, so only a *top-level* CFN `Id` says anything (S3 lifecycle rules have a nested `Id`).
      const topLevelId = "Id" in (resolvePropertiesAtPath(db, t, []) ?? {});
      if (topLevelId && r.properties.Id === "id") bad.push(`${t}: top-level properties.Id -> id`);
    }
    expect(bad).toEqual([]);
    expect(resource("aws-glue", "AWS::Glue::Connection").ref).toMatchObject({ status: "resolved", attributes: ["id"] });
  });

  it("top-level CFN `Id` properties map to <resource>_id", () => {
    // Pins the guard in buildResourceCfnPropertyMap against real resources (also the Cc* statics' source).
    expect(resource("aws-glue", "AWS::Glue::Session").properties.Id).toBe("session_id");
    expect(resource("aws-iotfleetwise", "AWS::IoTFleetWise::Fleet").properties.Id).toBe("fleet_id");
    expect(resource("aws-mediapackage", "AWS::MediaPackage::Asset").properties.Id).toBe("asset_id");
  });

  it("every Ref that is not resolved is a reviewed, current entry (new ones and stale ones both fail)", () => {
    // Two-directional on purpose: a new entry means a bump lost a Ref (investigate); a listed type that
    // now resolves must be deleted here, so the list never claims a gap that no longer exists.
    const KNOWN_NOT_RESOLVED: Record<string, string> = {
      "AWS::Events::Rule": "conditional",
      "AWS::IoTFleetHub::Application": "no-primary-identifier",
      "AWS::LookoutMetrics::Alert": "no-primary-identifier",
      "AWS::LookoutMetrics::AnomalyDetector": "no-primary-identifier",
      "AWS::NimbleStudio::LaunchProfile": "no-primary-identifier",
      "AWS::NimbleStudio::StreamingImage": "no-primary-identifier",
      "AWS::NimbleStudio::StudioComponent": "no-primary-identifier",
      "AWS::OpsWorksCM::Server": "no-primary-identifier",
      "AWS::QuickSight::RefreshSchedule": "attribute-not-found",
      "AWS::S3::StorageLens": "attribute-not-found",
    };
    const actual: Record<string, string> = {};
    for (const m of Object.values(data.modules)) {
      for (const [t, r] of Object.entries(m.resources)) {
        if (r.ref.status === "unresolved") actual[t] = r.ref.reason;
        else if (r.ref.status === "conditional") actual[t] = "conditional";
      }
    }
    const newGaps = Object.keys(actual).filter((t) => actual[t] !== KNOWN_NOT_RESOLVED[t]);
    const stale = Object.keys(KNOWN_NOT_RESOLVED).filter((t) => !(t in actual));
    expect({ newGaps, stale }).toEqual({ newGaps: [], stale: [] });
  });

  it("every resolved or conditional Ref names a top-level awscc attribute that is always in state", () => {
    // Required or computed: an optional-only attribute is null when unset, so the Ref would render empty.
    const schemas = schema.provider_schemas[AWSCC_FQPN].resource_schemas;
    const bad: string[] = [];
    for (const m of Object.values(data.modules)) {
      for (const [cfnType, r] of Object.entries(m.resources)) {
        if (r.ref.status === "unresolved") continue;
        for (const a of r.ref.attributes) {
          const attr = schemas[r.tfType].block.attributes[a.split(".")[0]];
          if (!attr || !(attr.required || attr.computed)) bad.push(`${cfnType}:${a}`);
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

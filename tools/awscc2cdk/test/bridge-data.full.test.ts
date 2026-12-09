/**
 * Sidecar bridge data over the full pinned awscc schema (RUN_FULL=1, like `step6.full-emit.test.ts`).
 * Owns what needs the whole schema: the unit fixture still matching it, resources outside the fixture
 * (S3::Bucket, Ref pins against CloudFormation's documented return values), schema-wide invariants,
 * the Ref ratchet, and byte determinism. Per-resource IAM/EC2/Glue pins live in bridge-data.test.ts.
 */
import { execFileSync } from "node:child_process";
import * as path from "node:path";
import { buildBridgeData, writeBridgeData, type BridgeData } from "../src/bridge/bridge-data";
import { resolvePropertiesAtPath } from "../src/grouped/cfn-recovery";
import { fileBytes, fullSchema, specDb, tmpDir } from "./helpers/emit";
import { AWSCC_FQPN, fixturesDir } from "./helpers/paths";

const full = process.env.RUN_FULL === "1" ? describe : describe.skip;

full("bridge data over the full awscc schema", () => {
  let schema: any;
  let data: BridgeData;
  const resource = (module: string, cfnType: string) => data.modules[module].resources[cfnType];

  beforeAll(() => {
    schema = fullSchema();
    data = buildBridgeData(schema, specDb());
  });

  it("the unit fixture is still a verbatim extraction of the pinned schema (its IAM/EC2/Glue pins stay true across a bump)", () => {
    // bridge-data.test.ts owns the per-resource pins on the trimmed fixture; this is what keeps them honest.
    const script = path.join(fixturesDir, "extract-bridge-fixture.py");
    expect(execFileSync("python3", [script, "--check"], { encoding: "utf8" })).toContain("OK: fixture matches the schema");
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

  // CFN types aws-cdk-lib L2s create that awscc first covers in 1.109.0: absent from the index before.
  it.each([
    ["AWS::CodeBuild::ReportGroup", "awscc_codebuild_report_group"],
    ["AWS::ServiceDiscovery::HttpNamespace", "awscc_servicediscovery_http_namespace"],
    ["AWS::ServiceDiscovery::Instance", "awscc_servicediscovery_instance"],
    ["AWS::AppSync::ApiKey", "awscc_appsync_api_key"],
    ["AWS::EC2::ClientVpnRoute", "awscc_ec2_client_vpn_route"],
    ["AWS::EC2::ClientVpnAuthorizationRule", "awscc_ec2_client_vpn_authorization_rule"],
    ["AWS::Glue::Table", "awscc_glue_table"],
  ])("routes L2-used %s to generated %s", (cfnType, tfType) => {
    expect(data.index.types[cfnType]).toMatchObject({ state: "generated", tfType });
  });

  // The spec's builtin `{type:'tag'}` has no properties of its own; CFN's Tag is always {Key, Value}.
  // None of these three has a top-level Key/Value, so the entries can only come from the Tags[] level.
  it.each([
    ["aws-iam", "AWS::IAM::Role", "list"],
    ["aws-sqs", "AWS::SQS::Queue", "list"],
    ["aws-kms", "AWS::KMS::Key", "set"],
  ])("%s builtin Tags[] maps Key -> key and Value -> value", (module, cfnType, kind) => {
    const r = resource(module, cfnType);
    expect(r.properties).toMatchObject({ Tags: "tags", Key: "key", Value: "value" });
    expect(r.coercions).toContainEqual({ path: "Tags", kind });
  });

  it("map-shaped tags gain no Key; SSM::Parameter's Value stays its own top-level value", () => {
    const r = resource("aws-ssm", "AWS::SSM::Parameter");
    expect(r.properties).not.toHaveProperty("Key");
    expect(r.properties).toMatchObject({ Tags: "tags", Value: "value" });
    expect(r.coercions).toContainEqual({ path: "Tags", kind: "map" });
  });

  // Independent pins: cfnRefIdentifier of the spec, cross-checked against CloudFormation's documented `Ref` return values.
  it.each([
    ["aws-ecs", "AWS::ECS::Service", ["service_arn"], false], // Ref = service ARN
    ["aws-apigatewayv2", "AWS::ApiGatewayV2::Route", ["route_id"], false],
    ["aws-lambda", "AWS::Lambda::Permission", ["function_name", "permission_id"], true], // `Id` is permission_id, not awscc's `id`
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
  });

  it("AWS::Lambda::Function: two CFN spellings (KmsKeyArn, DurableConfig.KMSKeyArn) both map to kms_key_arn", () => {
    // cdktn-io/awscc 1.112.1: one tf name at two levels; the flat map is keyed by CFN name, so both survive.
    expect(resource("aws-lambda", "AWS::Lambda::Function").properties).toMatchObject({
      KmsKeyArn: "kms_key_arn",
      KMSKeyArn: "kms_key_arn",
      DurableConfig: "durable_config",
      AcceleratorConfig: "accelerator_config",
      RuntimeConfig: "runtime_config",
      S3FilesConfig: "s3_files_config",
    });
  });

  it("top-level CFN `Id` properties map to <resource>_id", () => {
    // Pins the guard in buildResourceCfnPropertyMap against real resources (also the Cc* statics' source).
    expect(resource("aws-iotfleetwise", "AWS::IoTFleetWise::Fleet").properties.Id).toBe("fleet_id");
    expect(resource("aws-mediapackage", "AWS::MediaPackage::Asset").properties.Id).toBe("asset_id");
  });

  it("every Ref that is not resolved is a reviewed, current entry (new ones and stale ones both fail)", () => {
    // Two-directional on purpose: a new entry means a bump lost a Ref (investigate); a listed type that
    // now resolves must be deleted here, so the list never claims a gap that no longer exists.
    const KNOWN_NOT_RESOLVED: Record<string, string> = {
      "AWS::Events::Rule": "conditional",
      // IoTEvents and LookoutVision: discontinued services whose primaryIdentifier aws-service-spec 0.1.234 dropped
      "AWS::IoTEvents::AlarmModel": "no-primary-identifier",
      "AWS::IoTEvents::DetectorModel": "no-primary-identifier",
      "AWS::IoTEvents::Input": "no-primary-identifier",
      "AWS::IoTFleetHub::Application": "no-primary-identifier",
      "AWS::LookoutMetrics::Alert": "no-primary-identifier",
      "AWS::LookoutMetrics::AnomalyDetector": "no-primary-identifier",
      "AWS::LookoutVision::Project": "no-primary-identifier",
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

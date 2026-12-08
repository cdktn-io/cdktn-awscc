/**
 * Iteration 3, plan §5 step 5 — the scope-map refresh and spec2cdk's auto-extend rule.
 * CONTRACT.md "Iteration 3 — scope map".
 *
 * This file is read-only for the implementer.
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { specDb } from "./helpers/emit";
import { readTables } from "./helpers/md-table";
import {
  AWSCC_FQPN,
  effectiveScopeMapPath,
  fullSchemaPath,
  scopeMapPath,
  toolRoot,
  vendoredDocPath,
} from "./helpers/paths";

/** aws/aws-cdk tag v2.275.0: the aws-cdk-lib the bridge serves (same spec pin, aws-service-spec 0.1.222) */
const SCOPE_MAP_SHA = "de532360ea9203cfe43029d3f33083932576fba5";
const SCOPE_MAP_ENTRIES = 319;

/**
 * The CFN namespaces the earlier copy (main @ 6808bb7e, 302 entries) did not list, so awscc 1.109.0
 * needed them auto-extended. aws-cdk-lib v2.275.0 lists every one, under the same module name the
 * auto-extend rule derived, so moving to it renames no module.
 */
const FORMERLY_AUTO_EXTENDED: Record<string, string> = {
  "AWS::AccountAccess": "aws-accountaccess",
  "AWS::AgentRegistry": "aws-agentregistry",
  "AWS::CloudHSM": "aws-cloudhsm",
  "AWS::DRS": "aws-drs",
  "AWS::DataExchange": "aws-dataexchange",
  "AWS::IoTSecureTunneling": "aws-iotsecuretunneling",
  "AWS::MGN": "aws-mgn",
  "AWS::OpenSearch": "aws-opensearch",
  "AWS::ServerlessRepo": "aws-serverlessrepo",
  "AWS::Textract": "aws-textract",
  "AWS::Translate": "aws-translate",
  "AWS::Wickr": "aws-wickr",
};

/** Namespaces no aws-cdk-lib scope map lists, to exercise spec2cdk's auto-extend rule. */
const AUTO_EXTENDED: Record<string, string> = {
  "AWS::FutureService": "aws-futureservice",
  "AWS::IoTFutureThing": "aws-iotfuturething",
};

const full = process.env.RUN_FULL === "1" ? describe : describe.skip;

let scopeMap: Record<string, any>;
let scopeMapModule: any;

beforeAll(async () => {
  scopeMap = JSON.parse(fs.readFileSync(scopeMapPath, "utf8"));
  scopeMapModule = await import(path.join(toolRoot, "src", "scope-map"));
});

describe("the vendored scope map is aws-cdk-lib v2.275.0's", () => {
  it(`has ${SCOPE_MAP_ENTRIES} entries`, () => {
    expect(Object.keys(scopeMap).length).toBe(SCOPE_MAP_ENTRIES);
  });

  it.each(Object.entries(FORMERLY_AUTO_EXTENDED))("lists %s under the module auto-extend gave it, %s", (namespace, moduleDir) => {
    expect(scopeMap[moduleDir]?.scopes).toEqual([{ namespace }]);
    expect(scopeMapModule.autoExtendedNamespaces([`${namespace}::Anything`])).toEqual([]);
  });

  it("records the origin commit in VENDORED.md", () => {
    const row = readTables(vendoredDocPath)
      .flatMap((t) => t.rows)
      .find((r) => r.vendored === "src/vendored/scope-map.json");
    expect(row).toBeDefined();
    expect(row!.commit).toBe(SCOPE_MAP_SHA);
  });

  it("exposes that commit as SCOPE_MAP_COMMIT", () => {
    expect(scopeMapModule.SCOPE_MAP_COMMIT).toBe(SCOPE_MAP_SHA);
  });

  it("still resolves the iteration-2 modules the same way", () => {
    expect(scopeMapModule.moduleForCfnType("AWS::EC2::VPC")).toEqual({ module: "aws-ec2" });
    expect(scopeMapModule.moduleForCfnType("AWS::KinesisAnalyticsV2::Application")).toEqual({
      module: "aws-kinesisanalytics",
      suffix: "V2",
    });
    expect(scopeMapModule.moduleForCfnType("AWS::CloudFormation::Stack")).toEqual({ module: "aws-cloudformation" });
  });
});

describe("auto-extend: an unmapped CFN namespace gets modulePartsFromNamespace(namespace)", () => {
  it.each(Object.entries(AUTO_EXTENDED))("%s -> %s", (namespace, moduleDir) => {
    expect(scopeMapModule.moduleForCfnType(`${namespace}::Anything`)).toEqual({ module: moduleDir });
  });

  it("keeps a non-AWS family in the derived module name", () => {
    expect(scopeMapModule.moduleForCfnType("Fake::Service::Thing")).toEqual({ module: "fake-service" });
  });

  it("reports which namespaces it had to extend", () => {
    const cfnTypes = Object.keys(AUTO_EXTENDED)
      .map((ns) => `${ns}::Anything`)
      .concat(["AWS::EC2::VPC", "AWS::S3::Bucket"]);
    expect(scopeMapModule.autoExtendedNamespaces(cfnTypes).sort()).toEqual(Object.keys(AUTO_EXTENDED).sort());
  });

  it("effectiveScopeMap = the vendored map plus flagged entries for exactly those namespaces", () => {
    const cfnTypes = Object.keys(AUTO_EXTENDED).map((ns) => `${ns}::Anything`);
    const eff = scopeMapModule.effectiveScopeMap(cfnTypes);
    expect(Object.keys(eff).length).toBe(SCOPE_MAP_ENTRIES + Object.keys(AUTO_EXTENDED).length);
    for (const [namespace, moduleDir] of Object.entries(AUTO_EXTENDED)) {
      expect([moduleDir, eff[moduleDir]]).toEqual([
        moduleDir,
        { scopes: [{ namespace }], autoExtended: true },
      ]);
    }
    for (const key of Object.keys(scopeMap)) {
      expect([key, eff[key]]).toEqual([key, scopeMap[key]]);
    }
  });
});

describe("generated/scope-map.effective.json", () => {
  it("is committed and equals the vendored map: awscc 1.112.0 needs no auto-extended entry", () => {
    expect(fs.existsSync(effectiveScopeMapPath)).toBe(true);
    const eff = JSON.parse(fs.readFileSync(effectiveScopeMapPath, "utf8"));
    const extended = Object.entries(eff).filter(([, v]: any) => v?.autoExtended === true);
    expect(extended).toEqual([]);
    expect(Object.keys(eff).length).toBe(SCOPE_MAP_ENTRIES);
    for (const key of Object.keys(scopeMap)) {
      expect([key, eff[key]]).toEqual([key, scopeMap[key]]);
    }
  });
});

full("over the full awscc schema (RUN_FULL=1)", () => {
  let report: any;

  beforeAll(async () => {
    const mod = await import(path.join(toolRoot, "src", "cfn-map"));
    const schema = JSON.parse(fs.readFileSync(fullSchemaPath, "utf8"));
    report = mod.buildCfnMap(schema, specDb(), { fqpn: AWSCC_FQPN });
  }, 600000);

  it("leaves no matched resource without a module", () => {
    const moduleLess = report.matched.filter((e: any) => !e.module).map((e: any) => e.awsccName);
    expect(moduleLess).toEqual([]);
  });

  it("needs no auto-extending", () => {
    const namespaces = report.matched.map((e: any) => e.cfnType.split("::").slice(0, 2).join("::"));
    expect(scopeMapModule.autoExtendedNamespaces(report.matched.map((e: any) => e.cfnType))).toEqual([]);
    expect(new Set(namespaces).size).toBeGreaterThan(200);
  });

  // aws-service-spec 0.1.222 (aws-cdk-lib v2.275.0's pin) has no CFN type for these: 90 registry types
  // newer than the spec (41 of them first in awscc 1.111.0, 19 in 1.112.0), plus awscc_dynamodb_backup, whose
  // AWS::DynamoDB::Backup the spec dropped (aws-cdk #38864). They emit from their awscc names, with no CFN property/attribute map.
  it("has exactly these 91 unmatched awscc resources", () => {
    expect(report.unmatched).toEqual([
      "awscc_agentregistry_publisher",
      "awscc_amplifygen3_app",
      "awscc_amplifygen3_domain_association",
      "awscc_amplifygen3_environment",
      "awscc_amplifygen3_integration_configuration",
      "awscc_amplifygen3_integration_connection",
      "awscc_amplifygen3_network_connector",
      "awscc_apiportal_discovery_configuration",
      "awscc_apiportal_discovery_enablement",
      "awscc_apiportal_managed_api",
      "awscc_apiportal_organization_discovery_configuration",
      "awscc_apiportal_portal",
      "awscc_apiportal_portal_publication",
      "awscc_apiportal_product",
      "awscc_apiportal_product_api_page",
      "awscc_apiportal_product_display_order",
      "awscc_apiportal_product_managed_api_association",
      "awscc_apiportal_product_page",
      "awscc_apiportal_product_sharing_policy",
      "awscc_appfabric_app_bundle",
      "awscc_appfabric_ingestion",
      "awscc_assurance_environment",
      "awscc_athena_system_tables",
      "awscc_backup_backup_access_point",
      "awscc_bcmpricingcalculator_bill_estimate",
      "awscc_bedrock_retrieval_instruction",
      "awscc_cloudextensions_profile",
      "awscc_cloudextensions_profile_entry",
      "awscc_cloudwatch_access_profile",
      "awscc_cloudwatch_alert",
      "awscc_cloudwatch_domain",
      "awscc_cloudwatch_domain_access_grant_for_organization",
      "awscc_cloudwatch_domain_for_organization",
      "awscc_cloudwatch_experiment",
      "awscc_cloudwatch_metric_data_query_definition",
      "awscc_cloudwatch_omni_dashboard",
      "awscc_cloudwatch_space",
      "awscc_cognito_cimd_policy",
      "awscc_cognito_user_pool_client_session_configuration_attachment",
      "awscc_cognito_user_pool_session_configuration_attachment",
      "awscc_credentialbroker_credential_provider",
      "awscc_credentialbroker_credential_provider_pool",
      "awscc_datasync_storage_system",
      "awscc_directconnect_resiliency_group",
      "awscc_dynamodb_backup",
      "awscc_ec2_fca_policy",
      "awscc_ec2_fca_policy_association",
      "awscc_ec2_snapshot",
      "awscc_ec2_transit_gateway_attachment_nat_configuration",
      "awscc_ec2_transit_gateway_network_function_attachment",
      "awscc_ecr_public_premium_repository",
      "awscc_ecs_gateway",
      "awscc_ecs_gateway_cluster_associations",
      "awscc_elasticloadbalancingproxy_certificate_association",
      "awscc_elasticloadbalancingproxy_proxy",
      "awscc_iot_ota_update",
      "awscc_kinesis_queue",
      "awscc_kinesisanalyticsv2_snapshot",
      "awscc_lambda_runtime",
      "awscc_lambda_runtime_alias",
      "awscc_lambda_runtime_version",
      "awscc_mediaconnect_destination_endpoint",
      "awscc_mediaconnect_source_endpoint",
      "awscc_mgn_application",
      "awscc_mgn_replication_configuration_template",
      "awscc_mgn_wave",
      "awscc_networkflowmonitor_performance_monitor",
      "awscc_networkmanager_context_store",
      "awscc_networkmanager_context_store_association",
      "awscc_networkmanager_sse_connect",
      "awscc_networkmanager_sse_connect_transit_gateway_attachment",
      "awscc_networkmonitor_probe",
      "awscc_opensearchmemory_space",
      "awscc_opensearchservice_replication_peer",
      "awscc_osis_pipeline_endpoint",
      "awscc_personalize_recommender",
      "awscc_redshiftserverless_express_configuration",
      "awscc_route53_health_check_source",
      "awscc_route53_record_set_protection",
      "awscc_route53globalresolver_core_network_endpoint",
      "awscc_route53resolver_firewall_config",
      "awscc_s3tables_storage_lens",
      "awscc_sagemaker_compute_quota",
      "awscc_sagemaker_endpoint_policy",
      "awscc_sagemaker_extension",
      "awscc_sagemaker_inference_router",
      "awscc_securityagent_private_connection",
      "awscc_securityhub_action_target",
      "awscc_ssm_default_host_management_configuration",
      "awscc_wellarchitected_agent_organizational_profile",
      "awscc_wellarchitected_agent_profile_policy",
    ]);
  });
});

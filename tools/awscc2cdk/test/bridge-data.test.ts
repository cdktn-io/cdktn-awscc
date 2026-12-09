/**
 * Sidecar bridge data (`src/bridge/*`, docs/bridge-data.md): the JSON a non-CloudFormation synthesis
 * backend consumes to render a CFN L1 resource as an awscc resource. Contract tests on a small
 * trimmed fixture (`fixtures/bridge-mini.schema.json`, produced by `fixtures/extract-bridge-fixture.py`
 * from real awscc resources, descriptions stripped) against the real service-spec database. The full-schema half lives in
 * `bridge-data.full.test.ts` (RUN_FULL=1).
 *
 * Regenerate the golden after an intended format change: `UPDATE_GOLDEN=1 pnpm jest bridge-data.test`.
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { buildBridgeData, stableStringify, writeBridgeData, type BuildBridgeDataOptions } from "../src/bridge/bridge-data";
import type { Overrides } from "../src/bridge/cfn-type-index";
import { fileBytes, readSchema, reversedResourceOrder, specDb, tmpDir } from "./helpers/emit";
import { AWSCC_FQPN, fixturesDir, goldenDir } from "./helpers/paths";

const fixturePath = path.join(fixturesDir, "bridge-mini.schema.json");
const goldenBridgeDir = path.join(goldenDir, "bridge-data");
const fixture = () => readSchema(fixturePath);
const build = (schema = fixture(), options?: BuildBridgeDataOptions) => buildBridgeData(schema, specDb(), options);

const NO_REFS = { refs: {} };
const ROLE_TARGET = { property: "Roles", tfType: "awscc_iam_role_policy", principalKey: "role_name", childCfnType: "AWS::IAM::RolePolicy" };
const policyOverride = (target: Record<string, string> = ROLE_TARGET, copiedProperties: string[] = ["PolicyDocument"]): Overrides["types"] => ({
  "AWS::IAM::Policy": { kind: "decompose", targets: [target as any], copiedProperties, noRef: { reason: "test" } },
});

/** fixture with one attribute dropped from / retyped in one resource */
function mutated(resource: string, edit: (attrs: Record<string, any>) => void): any {
  const schema = fixture();
  edit(schema.provider_schemas[AWSCC_FQPN].resource_schemas[resource].block.attributes);
  return schema;
}

describe("sidecar format contract", () => {
  it("matches the committed golden byte-for-byte (format, key order, version fields)", () => {
    // Protects the consumer-facing JSON shape: a renamed/dropped field, reordered keys, or a missing
    // formatVersion/awsccProviderVersion changes these bytes.
    const out = tmpDir("bridge-data-golden-");
    writeBridgeData(build(), out);
    if (process.env.UPDATE_GOLDEN === "1") {
      fs.rmSync(goldenBridgeDir, { recursive: true, force: true });
      fs.cpSync(out, goldenBridgeDir, { recursive: true });
    }
    expect(fileBytes(out)).toEqual(fileBytes(goldenBridgeDir));
    expect(JSON.parse(fs.readFileSync(path.join(out, "index.json"), "utf8"))).toMatchObject({
      formatVersion: 1,
      awsccProviderVersion: "1.112.0",
    });
  });

  it("is independent of the schema's resource order (byte-identical output)", () => {
    // Regression: iterating resource_schemas in key order and letting it leak into output ordering.
    const a = tmpDir("bridge-data-a-");
    const b = tmpDir("bridge-data-b-");
    writeBridgeData(build(), a);
    writeBridgeData(build(reversedResourceOrder(fixture())), b);
    expect(fileBytes(b)).toEqual(fileBytes(a));
  });

  it("stableStringify sorts keys recursively but keeps array order (ref identifier order matters)", () => {
    expect(stableStringify({ b: 1, a: { d: [3, 1], c: 2 } })).toBe('{\n  "a": {\n    "c": 2,\n    "d": [\n      3,\n      1\n    ]\n  },\n  "b": 1\n}\n');
  });
});

describe("CfnTypeIndex", () => {
  it.each([
    ["AWS::IAM::Role", { state: "generated", tfType: "awscc_iam_role", module: "aws-iam", className: "CcRole", binding: "aws_iam.CcRole" }],
    ["AWS::EC2::VPCCidrBlock", { state: "generated", tfType: "awscc_ec2_vpc_cidr_block", module: "aws-ec2", binding: "aws_ec2.CcVPCCidrBlock" }],
    ["AWS::IAM::Policy", { state: "override", kind: "decompose", module: "aws-iam" }],
  ])("routes %s", (cfnType, expected) => {
    expect(build().index.types[cfnType]).toMatchObject(expected);
  });

  it("keeps unsupported distinguishable: a CFN type in neither layer has no entry at all", () => {
    // Regression: filling absent types with a placeholder/null record would make `types[x]` truthy
    // and a consumer could no longer tell "unsupported" from "supported".
    const { types } = build().index;
    expect(types["AWS::IAM::NoSuchThing"]).toBeUndefined();
    expect(types["AWS::IAM::UserToGroupAddition"]).toBeUndefined(); // real CFN type, no awscc resource, no override
  });

  it("curated override lives only in the override section of its module file, never in resources", () => {
    const iam = build().modules["aws-iam"];
    expect(Object.keys(iam.overrides)).toEqual(["AWS::IAM::Policy"]);
    expect(iam.overrides["AWS::IAM::Policy"].targets?.map((t) => t.tfType)).toEqual([
      "awscc_iam_role_policy",
      "awscc_iam_user_policy",
      "awscc_iam_group_policy",
    ]);
    expect(iam.resources["AWS::IAM::Policy"]).toBeUndefined();
  });

  it("AWS::IAM::Policy override carries what a fan-out renderer needs: principal key per target, child type, copied property keys/coercions, Ref via any child", () => {
    // The spike's fanOut data (FINDINGS.md section 5): Roles[i] -> role_name on the RolePolicy child,
    // PolicyName/PolicyDocument copied with the child's tf keys and coercion. CloudFormation documents
    // Ref on AWS::IAM::Policy as the policy name, which every child carries as policy_name; GetAtt Id
    // is the parent's own id, which no child has.
    const policy = build().modules["aws-iam"].overrides["AWS::IAM::Policy"];
    expect(policy.targets?.map((t) => [t.property, t.principalKey, t.childCfnType])).toEqual([
      ["Roles", "role_name", "AWS::IAM::RolePolicy"],
      ["Users", "user_name", "AWS::IAM::UserPolicy"],
      ["Groups", "group_name", "AWS::IAM::GroupPolicy"],
    ]);
    expect(policy.copiedPropertyKeys).toEqual({ PolicyDocument: "policy_document", PolicyName: "policy_name" });
    expect(policy.copiedCoercions).toEqual([{ path: "PolicyDocument", kind: "json-string" }]);
    expect(policy.ref).toEqual({ property: "PolicyName", attributes: ["policy_name"], resolveAgainst: "any-child" });
    expect(policy.noRef).toBeUndefined();
    expect(policy.noGetAtt?.names).toEqual(["Id"]);
  });

  it.each([
    // CFN: Queues are queue URLs (awscc `queue`: "The URL of the SQS queue"), Topics are topic ARNs.
    ["aws-sqs", "AWS::SQS::QueuePolicy", ["Queues", "awscc_sqs_queue_inline_policy", "queue", "AWS::SQS::QueueInlinePolicy"]],
    ["aws-sns", "AWS::SNS::TopicPolicy", ["Topics", "awscc_sns_topic_inline_policy", "topic_arn", "AWS::SNS::TopicInlinePolicy"]],
  ])("%s %s decomposes to one inline policy per element; json-string document; no Ref (CFN documents none) and no GetAtt Id", (mod, cfnType, target) => {
    expect(build().index.types[cfnType]).toMatchObject({ state: "override", kind: "decompose", module: mod });
    const o = build().modules[mod].overrides[cfnType];
    expect(o.targets?.map((t) => [t.property, t.tfType, t.principalKey, t.childCfnType])).toEqual([target]);
    expect(o.copiedPropertyKeys).toEqual({ PolicyDocument: "policy_document" });
    expect(o.copiedCoercions).toEqual([{ path: "PolicyDocument", kind: "json-string" }]);
    expect(o.ref).toBeUndefined();
    expect(o.noRef).toBeDefined();
    expect(o.noGetAtt?.names).toEqual(["Id"]);
  });

  it("decompose children disagreeing on a copied property is rejected, not papered over", () => {
    // Regression: recording the first child's coercions would silently mis-describe the others.
    const schema = mutated("awscc_iam_user_policy", (attrs) => {
      attrs.policy_document = { type: ["map", "string"], required: true };
    });
    const types = policyOverride(ROLE_TARGET);
    (types["AWS::IAM::Policy"] as any).targets.push({ property: "Users", tfType: "awscc_iam_user_policy", principalKey: "user_name", childCfnType: "AWS::IAM::UserPolicy" });
    expect(() => build(schema, { overrides: { types, ...NO_REFS } })).toThrow(/children disagree/);
  });

  it.each<[string, Overrides["types"], RegExp]>([
    ["shadows a generated entry (signal to delete the override)", { "AWS::IAM::Role": { kind: "aws-provider", tfType: "aws_iam_role" } }, /shadows a generated entry/],
    ["decompose target is not an awscc resource", policyOverride({ ...ROLE_TARGET, tfType: "awscc_iam_nope" }), /not an awscc resource/],
    ["decompose target without principalKey", policyOverride({ ...ROLE_TARGET, principalKey: "" }), /needs property, principalKey and childCfnType/],
    ["decompose childCfnType is not a generated entry of that tfType", policyOverride({ ...ROLE_TARGET, childCfnType: "AWS::IAM::UserPolicy" }), /childCfnType AWS::IAM::UserPolicy is not a generated awscc_iam_role_policy/],
    ["decompose principalKey is not an attribute of the child", policyOverride({ ...ROLE_TARGET, principalKey: "no_such_key" }), /principalKey no_such_key is not a top-level attribute/],
    ["decompose copied property the child does not map", policyOverride(ROLE_TARGET, ["NoSuchProp"]), /copied property NoSuchProp has no mapping/],
    ["decompose with neither ref nor noRef", { "AWS::IAM::Policy": { kind: "decompose", targets: [ROLE_TARGET], copiedProperties: ["PolicyDocument"] } }, /exactly one of ref and noRef/],
    ["decompose ref naming a property that is not copied", { "AWS::IAM::Policy": { kind: "decompose", targets: [ROLE_TARGET], copiedProperties: ["PolicyDocument"], ref: { property: "PolicyName" } } }, /ref property PolicyName is not a copied property/],
    ["single-target kind without tfType", { "AWS::SQS::QueuePolicy": { kind: "aws-provider" } }, /needs a tfType/],
    ["unknown kind", { "AWS::SQS::QueuePolicy": { kind: "bogus" as any, tfType: "x" } }, /unknown kind/],
  ])("rejects an invalid override: %s", (_name, types, message) => {
    expect(() => build(fixture(), { overrides: { types, ...NO_REFS } })).toThrow(message);
  });
});

describe("Ref table", () => {
  it.each([
    ["AWS::IAM::Role", ["role_name"], false],
    ["AWS::IAM::ManagedPolicy", ["policy_arn"], false],
    ["AWS::IAM::InstanceProfile", ["instance_profile_name"], false],
    ["AWS::IAM::OIDCProvider", ["arn"], false],
    // composite, and CFN `Id` resolves to the renamed vpc_cidr_block_id, never awscc's own `id`
    ["AWS::EC2::VPCCidrBlock", ["vpc_cidr_block_id", "vpc_id"], true],
  ])("%s -> %j (composite %s)", (cfnType, attributes, composite) => {
    // Composite must be flagged and ordered per the CFN identifier: CFN joins the parts with `|`.
    const mod = cfnType.split("::")[1] === "IAM" ? "aws-iam" : "aws-ec2";
    expect(build().modules[mod].resources[cfnType].ref).toEqual({ status: "resolved", attributes, composite, source: "primaryIdentifier" });
  });

  it.each([
    // Cloud Control identifier is [PublicIp, AllocationId]; CFN `Ref` returns PublicIp only.
    ["aws-ec2", "AWS::EC2::EIP", ["public_ip"]],
    // Cloud Control identifier is [RestApiId, ResourceId]; CFN `Ref` returns the ResourceId only.
    ["aws-apigateway", "AWS::ApiGateway::Resource", ["resource_id"]],
  ])("%s %s: Ref follows the spec's cfnRefIdentifier, not the Cloud Control primaryIdentifier", (mod, cfnType, attributes) => {
    // Regression: reading only primaryIdentifier made a renderer emit `rest_api_id|resource_id`
    // wherever CDK writes Ref(Resource), which is not what CloudFormation returns.
    expect(build().modules[mod].resources[cfnType].ref).toEqual({ status: "resolved", attributes, composite: false, source: "cfnRefIdentifier" });
  });

  it("AWS::Events::Rule: a composite cfnRefIdentifier with an optional part is conditional, never resolved", () => {
    // The spec says [EventBusName, Name]; the CFN docs say Ref is the "event rule ID" with a bare-name
    // example, so the bus part is absent at least on the default bus. Regression: recording it as a
    // resolved composite, which a renderer would always join with `|`.
    expect(build().modules["aws-events"].resources["AWS::Events::Rule"].ref).toEqual({
      status: "conditional",
      reason: "optional-part-in-cfn-ref",
      attributes: ["event_bus_name", "name"],
      composite: true,
      source: "cfnRefIdentifier",
      optionalParts: ["EventBusName", "Name"],
    });
  });

  it("CFN `Id` in an identifier resolves to <resource>_id and never to awscc's computed `id`", () => {
    // awscc's own `id` is the Cloud Control identifier ('|'-joined for composites), so using it
    // doubles the other identifier parts. With the renamed attribute absent the Ref is unresolved.
    const schema = mutated("awscc_ec2_vpc_cidr_block", (attrs) => delete attrs.vpc_cidr_block_id);
    expect(build(schema).modules["aws-ec2"].resources["AWS::EC2::VPCCidrBlock"].ref).toMatchObject({
      status: "unresolved",
      reason: "attribute-not-found",
      missing: ["Id"],
    });
    const cidr = build().modules["aws-ec2"].resources["AWS::EC2::VPCCidrBlock"];
    expect(Object.values(cidr.attributes)).not.toContain("id");
  });

  it("a writable top-level CFN `Id` property maps to <resource>_id in properties, never to awscc's computed `id`", () => {
    // Regression: dropping the top-level `Id` guard in buildResourceCfnPropertyMap maps Glue::Session
    // `Id` to the Cloud Control `id` (a computed attribute a renderer cannot set). The same builder
    // fills the Cc* CFN_PROPERTY_NAME_MAP static when emitCfnPropertyMap is on.
    const session = build().modules["aws-glue"].resources["AWS::Glue::Session"];
    expect(session.properties.Id).toBe("session_id");
    expect(Object.values(session.properties)).not.toContain("id");
  });

  it("CFN `Id` falls back to awscc `id` only when the primaryIdentifier is exactly [Id] and no <resource>_id exists", () => {
    // SageMaker::ExperimentTrialComponent: Cloud Control identifier == [Id] == CFN Ref, so `id` carries the same value.
    // Regression: either refusing `id` here (Ref unresolved) or allowing it for composites (VPCCidrBlock).
    const instance = build().modules["aws-sagemaker"].resources["AWS::SageMaker::ExperimentTrialComponent"];
    expect(instance.ref).toEqual({ status: "resolved", attributes: ["id"], composite: false, source: "primaryIdentifier" });
    expect(instance.attributes.Id).toBe("id");
    expect(Object.values(instance.properties)).not.toContain("id");
  });

  it("a curated ref override resolves an irregular tf name (CodePipeline Provider -> provider_name)", () => {
    const ref = build().modules["aws-codepipeline"].resources["AWS::CodePipeline::CustomActionType"].ref;
    expect(ref).toEqual({ status: "resolved", attributes: ["category", "provider_name", "version"], composite: true, source: "override" });
  });

  it("reports an identifier with no tf counterpart as unresolved, never falling back to `id`", () => {
    // Regression: "helpfully" substituting awscc's computed `id` when role_name is missing.
    const schema = mutated("awscc_iam_role", (attrs) => delete attrs.role_name);
    expect(build(schema).modules["aws-iam"].resources["AWS::IAM::Role"].ref).toEqual({
      status: "unresolved",
      reason: "attribute-not-found",
      identifier: ["RoleName"],
      missing: ["RoleName"],
    });
  });

  it("reports a partly-mappable composite as unresolved and names the missing part", () => {
    const schema = mutated("awscc_ec2_vpc_cidr_block", (attrs) => delete attrs.vpc_id);
    expect(build(schema).modules["aws-ec2"].resources["AWS::EC2::VPCCidrBlock"].ref).toMatchObject({
      status: "unresolved",
      missing: ["VpcId"],
    });
  });

  it("reports a spec resource with no primaryIdentifier as unresolved (no-primary-identifier)", () => {
    const schema = readSchema(fixturePath);
    schema.provider_schemas[AWSCC_FQPN].resource_schemas.awscc_opsworkscm_server = {
      version: 0,
      block: { attributes: { id: { type: "string", computed: true } } },
    };
    const data = build(schema, { resources: ["awscc_opsworkscm_server"], overrides: { types: {}, ...NO_REFS } });
    expect(data.modules["aws-opsworkscm"].resources["AWS::OpsWorksCM::Server"].ref).toEqual({
      status: "unresolved",
      reason: "no-primary-identifier",
    });
    expect(data.index.coverage.ref).toMatchObject({ resolved: 0, unresolved: 1, unresolvedByReason: { "no-primary-identifier": 1 } });
  });

  it("applies a curated ref override, and rejects one naming a non-existent attribute", () => {
    const override = (attributes: string[]): BuildBridgeDataOptions => ({
      overrides: { types: {}, refs: { "AWS::IAM::Role": { attributes, composite: false, note: "test" } } },
    });
    const ok = build(fixture(), override(["arn"]));
    expect(ok.modules["aws-iam"].resources["AWS::IAM::Role"].ref).toEqual({ status: "resolved", attributes: ["arn"], composite: false, source: "override" });
    expect(() => build(fixture(), override(["no_such_attr"]))).toThrow(/not a top-level attribute/);
  });
});

describe("coercion kinds", () => {
  const coercionsOf = (cfnType: string) => {
    const mod = cfnType.split("::")[1] === "IAM" ? "aws-iam" : "aws-ec2";
    return build().modules[mod].resources[cfnType].coercions;
  };

  it("Role: json-string documents (incl. inside Policies[]), list/set kinds from the provider schema", () => {
    // ManagedPolicyArns is a SET in the awscc schema while Policies/Tags are lists: the list-vs-set
    // distinction the renderer cannot guess from CFN's `array` (both are arrays there).
    expect(coercionsOf("AWS::IAM::Role")).toEqual([
      { path: "AssumeRolePolicyDocument", kind: "json-string" },
      { path: "ManagedPolicyArns", kind: "set" },
      { path: "Policies", kind: "list" },
      { path: "Policies[].PolicyDocument", kind: "json-string" },
      { path: "Tags", kind: "list" },
    ]);
  });

  it("ManagedPolicy: document is json-string, Groups/Roles/Users are sets; plain strings (PolicyArn, ManagedPolicyName) are not coerced", () => {
    // The fixture keeps Groups/Roles/Users, which are sets in the real schema; a name implying
    // "only the document" would hide a missing collection kind.
    expect(coercionsOf("AWS::IAM::ManagedPolicy")).toEqual([
      { path: "Groups", kind: "set" },
      { path: "PolicyDocument", kind: "json-string" },
      { path: "Roles", kind: "set" },
      { path: "Users", kind: "set" },
    ]);
  });

  it("InstanceProfile: Roles is a set", () => {
    expect(coercionsOf("AWS::IAM::InstanceProfile")).toEqual([{ path: "Roles", kind: "set" }]);
  });

  it("records the CFN side only when it is not the natural counterpart (tf map vs CFN array)", () => {
    // Regression: dropping the `cfn` hint would let a renderer pass a CFN array to a tf map.
    const schema = mutated("awscc_iam_oidc_provider", (attrs) => {
      attrs.client_id_list = { type: ["map", "string"], optional: true, computed: true };
    });
    expect(build(schema).modules["aws-iam"].resources["AWS::IAM::OIDCProvider"].coercions).toEqual([
      { path: "ClientIdList", kind: "map", cfn: "array" },
    ]);
  });

  it("emits nothing for attributes without a CFN counterpart (no address a CFN value could use)", () => {
    const schema = mutated("awscc_iam_oidc_provider", (attrs) => {
      attrs.tf_only_set = { type: ["set", "string"], optional: true };
    });
    expect(build(schema).modules["aws-iam"].resources["AWS::IAM::OIDCProvider"].coercions).toEqual([
      { path: "ClientIdList", kind: "list" },
    ]);
  });
});

describe("maps carried over unchanged", () => {
  it("properties and attributes are the same maps the Cc* statics use (spike IAM entries)", () => {
    const iam = build().modules["aws-iam"].resources;
    expect(iam["AWS::IAM::Role"].attributes).toEqual({ Arn: "arn", RoleId: "role_id" });
    expect(iam["AWS::IAM::Role"].properties).toMatchObject({ RoleName: "role_name", AssumeRolePolicyDocument: "assume_role_policy_document" });
    expect(iam["AWS::IAM::ManagedPolicy"].attributes).toMatchObject({ PolicyArn: "policy_arn", AttachmentCount: "attachment_count" });
  });

  it("fails generation when one CFN name would need two tf keys in the flat property map", () => {
    // Glue::Session `Connections` exists top-level and inside the ConnectionsList struct. A schema
    // spelling the nested one differently must not leave whichever level was walked first in the map.
    const schema = mutated("awscc_glue_session", (attrs) => {
      const nested = attrs.connections.nested_type.attributes;
      nested.connection_s = nested.connections;
      delete nested.connections;
    });
    expect(() => build(schema)).toThrow("AWS::Glue::Session: CFN property Connections maps to both connections and connection_s");
  });

  it("coverage totals equal what the module files actually contain (ratchet numbers cannot drift)", () => {
    const data = build();
    const resources = Object.values(data.modules).flatMap((m) => Object.values(m.resources));
    const { coverage } = data.index;
    expect(coverage.coercions.total).toBe(resources.reduce((n, r) => n + r.coercions.length, 0));
    expect(coverage.properties.entries).toBe(resources.reduce((n, r) => n + Object.keys(r.properties).length, 0));
    expect(coverage.attributes.mapped).toBe(resources.reduce((n, r) => n + Object.keys(r.attributes).length, 0));
    expect(coverage.ref.resolved + coverage.ref.conditional + coverage.ref.unresolved).toBe(resources.length);
    expect(coverage.ref.conditional).toBe(resources.filter((r) => r.ref.status === "conditional").length);
    expect(coverage.ref.composite).toBe(resources.filter((r) => r.ref.status === "resolved" && r.ref.composite).length);
  });
});

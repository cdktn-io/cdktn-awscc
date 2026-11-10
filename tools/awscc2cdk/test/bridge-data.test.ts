/**
 * Sidecar bridge data (`src/bridge/*`, README.md ("Sidecar bridge data")): the JSON a non-CloudFormation synthesis
 * backend consumes to render a CFN L1 resource as an awscc resource. Contract tests on a small
 * hand-trimmed fixture (`fixtures/bridge-mini.schema.json`: eight real awscc resources, descriptions
 * stripped) against the real service-spec database. The full-schema half lives in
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
const POLICY_OVERRIDE = {
  "AWS::IAM::Policy": { kind: "decompose", targets: [{ property: "Roles", tfType: "awscc_iam_role_policy" }] },
} as const;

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
      awsccProviderVersion: "1.99.0",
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
    expect(types["AWS::SQS::QueuePolicy"]).toBeUndefined(); // real CFN type, no awscc resource, no override
    expect(Object.values(types).filter((t) => t.state === "override")).toHaveLength(1);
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

  it.each<[string, Overrides["types"], RegExp]>([
    ["shadows a generated entry (signal to delete the override)", { "AWS::IAM::Role": { kind: "aws-provider", tfType: "aws_iam_role" } }, /shadows a generated entry/],
    ["decompose target is not an awscc resource", { "AWS::IAM::Policy": { kind: "decompose", targets: [{ property: "Roles", tfType: "awscc_iam_nope" }] } }, /not an awscc resource/],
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
    ["AWS::EC2::VPCCidrBlock", ["id", "vpc_id"], true],
  ])("%s -> %j (composite %s)", (cfnType, attributes, composite) => {
    // Composite must be flagged and ordered per the CFN identifier: CFN joins the parts with `|`.
    const mod = cfnType.split("::")[1] === "IAM" ? "aws-iam" : "aws-ec2";
    expect(build().modules[mod].resources[cfnType].ref).toEqual({ status: "resolved", attributes, composite, source: "primaryIdentifier" });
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
    const data = build(schema, { resources: ["awscc_opsworkscm_server"] });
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

  it("ManagedPolicy: only the document is coerced; plain strings (PolicyArn, ManagedPolicyName) are not", () => {
    expect(coercionsOf("AWS::IAM::ManagedPolicy")).toEqual([{ path: "PolicyDocument", kind: "json-string" }]);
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

  it("coverage totals equal what the module files actually contain (ratchet numbers cannot drift)", () => {
    const data = build();
    const resources = Object.values(data.modules).flatMap((m) => Object.values(m.resources));
    const { coverage } = data.index;
    expect(coverage.coercions.total).toBe(resources.reduce((n, r) => n + r.coercions.length, 0));
    expect(coverage.properties.entries).toBe(resources.reduce((n, r) => n + Object.keys(r.properties).length, 0));
    expect(coverage.attributes.mapped).toBe(resources.reduce((n, r) => n + Object.keys(r.attributes).length, 0));
    expect(coverage.ref.resolved + coverage.ref.unresolved).toBe(resources.length);
    expect(coverage.ref.composite).toBe(resources.filter((r) => r.ref.status === "resolved" && r.ref.composite).length);
  });
});

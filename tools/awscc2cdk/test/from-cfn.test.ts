/**
 * `Cc*._fromCfn` / `_hydrateFromCfn` / `_CFN_SHAPE` (coupling ledger rows 4-5): a rendered
 * CloudFormation Properties object must become the typed class loss-free. Every test builds a REAL
 * generated class, synthesizes a cdktn stack and asserts the Terraform JSON a user would get; the
 * expected bodies are written from the CloudFormation side (what the L1 means), not copied from
 * the output.
 */
import { execFileSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { generatedDir } from "./helpers/paths";

// eslint-disable-next-line @typescript-eslint/no-var-requires
const cdktn = require("cdktn");
const { Testing, TerraformStack, TerraformVariable, TerraformOutput, Lazy, Token, Tokenization } = cdktn;

const load = (mod: string, cls: string): any => require(path.join(generatedDir, mod))[cls];
const CcBucket = () => load("aws-s3", "CcBucket");
const CcRole = () => load("aws-iam", "CcRole");
const CcQueue = () => load("aws-sqs", "CcQueue");
const CcSubnet = () => load("aws-ec2", "CcSubnet");
const CcRoute = () => load("aws-ec2", "CcRoute");
const CcFunction = () => load("aws-lambda", "CcFunction");
const CcStateMachine = () => load("aws-stepfunctions", "CcStateMachine");
const CcParameter = () => load("aws-ssm", "CcParameter");
const CcCertificate = () => load("aws-acmpca", "CcCertificate");

function newStack() {
  return new TerraformStack(Testing.app(), "s");
}
function bodyOf(stack: any, type: string, id: string): any {
  return JSON.parse(Testing.synth(stack)).resource[type][id];
}
/** the one resource `props` produces */
function render(K: any, props: any, type: string): any {
  const stack = newStack();
  K._fromCfn(stack, "R", props);
  return bodyOf(stack, type, "R");
}
function failure(fn: () => unknown): Error & { resourceType?: string; path?: string } {
  try {
    fn();
  } catch (e) {
    return e as Error;
  }
  throw new Error("expected the call to throw");
}

describe("loss-free typed materialization", () => {
  it("S3 Bucket: deep nesting, lists of structs, a bool/number/string mix", () => {
    const body = render(
      CcBucket(),
      {
        BucketName: "data",
        VersioningConfiguration: { Status: "Enabled" },
        BucketEncryption: {
          ServerSideEncryptionConfiguration: [
            { BucketKeyEnabled: true, ServerSideEncryptionByDefault: { SSEAlgorithm: "aws:kms", KMSMasterKeyID: "alias/k" } },
          ],
        },
        LifecycleConfiguration: {
          Rules: [
            {
              Id: "r1",
              Status: "Enabled",
              ExpirationInDays: 365,
              ObjectSizeGreaterThan: 128, // an integer in CFN, a string in awscc
              Transitions: [{ StorageClass: "GLACIER", TransitionInDays: 30 }],
              TagFilters: [{ Key: "k", Value: "v" }],
            },
          ],
        },
        Tags: [{ Key: "env", Value: "prod" }],
      },
      "awscc_s3_bucket",
    );
    expect(body).toEqual({
      bucket_name: "data",
      versioning_configuration: { status: "Enabled" },
      bucket_encryption: {
        server_side_encryption_configuration: [
          { bucket_key_enabled: true, server_side_encryption_by_default: { sse_algorithm: "aws:kms", kms_master_key_id: "alias/k" } },
        ],
      },
      lifecycle_configuration: {
        rules: [
          {
            id: "r1",
            status: "Enabled",
            expiration_in_days: 365,
            object_size_greater_than: "128",
            transitions: [{ storage_class: "GLACIER", transition_in_days: 30 }],
            tag_filters: [{ key: "k", value: "v" }],
          },
        ],
      },
      tags: [{ key: "env", value: "prod" }],
    });
  });

  it("S3 Bucket: MetadataConfiguration fields awscc can set land, the ones it cannot fail loudly with the full path", () => {
    const ok = render(
      CcBucket(),
      { MetadataConfiguration: { JournalTableConfiguration: { RecordExpiration: { Expiration: "ENABLED", Days: 7 } } } },
      "awscc_s3_bucket",
    );
    expect(ok.metadata_configuration.journal_table_configuration.record_expiration).toEqual({ expiration: "ENABLED", days: 7 });

    // The earlier shape comparison found these CloudFormation properties missing on the Cc side;
    // at awscc 1.109.0 they are read-only there, so a fragment carrying them must not lose them silently.
    const unsettable = [
      "MetadataConfiguration.Destination",
      "MetadataConfiguration.JournalTableConfiguration.TableArn",
      "MetadataConfiguration.JournalTableConfiguration.TableName",
      "MetadataConfiguration.InventoryTableConfiguration.TableArn",
      "MetadataConfiguration.InventoryTableConfiguration.TableName",
      "MetadataConfiguration.AnnotationTableConfiguration.TableArn",
      "MetadataConfiguration.AnnotationTableConfiguration.TableName",
      "MetadataTableConfiguration.S3TablesDestination.TableArn",
      "MetadataTableConfiguration.S3TablesDestination.TableNamespace",
    ];
    for (const p of unsettable) {
      const props: any = {};
      let cur = props;
      const parts = p.split(".");
      parts.slice(0, -1).forEach((k) => (cur = cur[k] = {}));
      cur[parts[parts.length - 1]] = "x";
      const e = failure(() => CcBucket()._fromCfn(newStack(), "B", props));
      expect([p, e.resourceType, e.path]).toEqual([p, "AWS::S3::Bucket", p]);
      expect(e.message).toContain("no settable attribute");
    }
  });

  it("IAM Role: policy documents become JSON strings, nested Policies keep their level", () => {
    const body = render(
      CcRole(),
      {
        AssumeRolePolicyDocument: { Version: "2012-10-17", Statement: [{ Effect: "Allow", Principal: { Service: "lambda.amazonaws.com" }, Action: "sts:AssumeRole" }] },
        ManagedPolicyArns: ["arn:aws:iam::aws:policy/ReadOnlyAccess"],
        MaxSessionDuration: 7200,
        Policies: [{ PolicyName: "inline", PolicyDocument: { Version: "2012-10-17", Statement: [] } }],
        Tags: [{ Key: "a", Value: "b" }],
      },
      "awscc_iam_role",
    );
    expect(body.assume_role_policy_document).toBe(
      '{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Principal":{"Service":"lambda.amazonaws.com"},"Action":"sts:AssumeRole"}]}',
    );
    expect(body.managed_policy_arns).toEqual(["arn:aws:iam::aws:policy/ReadOnlyAccess"]);
    expect(body.max_session_duration).toBe(7200);
    expect(body.policies).toEqual([{ policy_name: "inline", policy_document: '{"Version":"2012-10-17","Statement":[]}' }]);
    expect(body.tags).toEqual([{ key: "a", value: "b" }]);
  });

  it("SQS Queue: numbers, bools, a static JSON-string RedrivePolicy", () => {
    const body = render(
      CcQueue(),
      { QueueName: "q.fifo", FifoQueue: true, VisibilityTimeout: 30, RedrivePolicy: { maxReceiveCount: 5, deadLetterTargetArn: "arn:aws:sqs:eu-west-1:1:dlq" } },
      "awscc_sqs_queue",
    );
    expect(body).toEqual({
      queue_name: "q.fifo",
      fifo_queue: true,
      visibility_timeout: 30,
      redrive_policy: '{"maxReceiveCount":5,"deadLetterTargetArn":"arn:aws:sqs:eu-west-1:1:dlq"}',
    });
  });

  it("EC2 Subnet and Route: explicit (non-derivable) names, scalar coercion, references", () => {
    const subnet = render(
      CcSubnet(),
      { VpcId: "vpc-1", CidrBlock: "10.0.0.0/24", AvailabilityZone: "us-east-1a", MapPublicIpOnLaunch: "true", Ipv6Native: false, Ipv4NetmaskLength: "24", Tags: [{ Key: "Name", Value: "pub" }] },
      "awscc_ec2_subnet",
    );
    expect(subnet).toEqual({
      vpc_id: "vpc-1",
      cidr_block: "10.0.0.0/24",
      availability_zone: "us-east-1a",
      map_public_ip_on_launch: true,
      ipv_6_native: false,
      ipv_4_netmask_length: 24,
      tags: [{ key: "Name", value: "pub" }],
    });

    const stack = newStack();
    const rt = new TerraformVariable(stack, "rt", { type: "string" });
    CcRoute()._fromCfn(stack, "Route", { RouteTableId: rt.stringValue, DestinationCidrBlock: "0.0.0.0/0", GatewayId: "igw-1", DestinationIpv6CidrBlock: "::/0" });
    expect(bodyOf(stack, "awscc_ec2_route", "Route")).toEqual({
      route_table_id: "${var.rt}",
      destination_cidr_block: "0.0.0.0/0",
      gateway_id: "igw-1",
      destination_ipv_6_cidr_block: "::/0",
    });
  });

  it("Lambda Function: struct, map and set-of-struct levels", () => {
    const body = render(
      CcFunction(),
      {
        Handler: "index.handler",
        Runtime: "nodejs22.x",
        Role: "arn:aws:iam::1:role/r",
        Timeout: 15,
        MemorySize: 256,
        Architectures: ["arm64"],
        Code: { ZipFile: "exports.handler = async () => 1" },
        Environment: { Variables: { LEVEL: "debug", Verbose: "1", my_var: "x" } },
        VpcConfig: { SubnetIds: ["subnet-1"], SecurityGroupIds: ["sg-1"], Ipv6AllowedForDualStack: true },
        Tags: [{ Key: "a", Value: "b" }],
      },
      "awscc_lambda_function",
    );
    expect(body).toEqual({
      handler: "index.handler",
      runtime: "nodejs22.x",
      role: "arn:aws:iam::1:role/r",
      timeout: 15,
      memory_size: 256,
      architectures: ["arm64"],
      code: { zip_file: "exports.handler = async () => 1" },
      environment: { variables: { LEVEL: "debug", Verbose: "1", my_var: "x" } },
      vpc_config: { subnet_ids: ["subnet-1"], security_group_ids: ["sg-1"], ipv_6_allowed_for_dual_stack: true },
      tags: [{ key: "a", value: "b" }],
    });
  });

  it("StepFunctions StateMachine: nested logging config, substitution map with mixed scalar types", () => {
    const body = render(
      CcStateMachine(),
      {
        RoleArn: "arn:aws:iam::1:role/sfn",
        DefinitionString: '{"StartAt":"A"}',
        DefinitionSubstitutions: { Retries: 3, Fast: true, Name: "n" },
        LoggingConfiguration: { Level: "ALL", IncludeExecutionData: true, Destinations: [{ CloudWatchLogsLogGroup: { LogGroupArn: "arn:aws:logs:x" } }] },
        TracingConfiguration: { Enabled: true },
      },
      "awscc_stepfunctions_state_machine",
    );
    expect(body).toEqual({
      role_arn: "arn:aws:iam::1:role/sfn",
      definition_string: '{"StartAt":"A"}',
      definition_substitutions: { Retries: "3", Fast: "true", Name: "n" },
      logging_configuration: { level: "ALL", include_execution_data: true, destinations: [{ cloudwatch_logs_log_group: { log_group_arn: "arn:aws:logs:x" } }] },
      tracing_configuration: { enabled: true },
    });
  });
});

describe("per-level shapes", () => {
  it("S3 Bucket ObjectLockEnabled is a boolean at the top and the string 'Enabled' one level down", () => {
    const body = render(
      CcBucket(),
      { ObjectLockEnabled: true, ObjectLockConfiguration: { ObjectLockEnabled: "Enabled", Rule: { DefaultRetention: { Mode: "GOVERNANCE", Days: 1 } } } },
      "awscc_s3_bucket",
    );
    expect(body.object_lock_enabled).toBe(true);
    expect(body.object_lock_configuration.object_lock_enabled).toBe("Enabled");
    // the same CFN name, but the level decides the kind: a flat name->kind map cannot express this
    const e = failure(() => CcBucket()._fromCfn(newStack(), "B", { ObjectLockEnabled: "Enabled" }));
    expect(e.path).toBe("ObjectLockEnabled");
    expect(e.message).toContain("expected a boolean");
  });

  it("ACMPCA Certificate Value is a string in a custom extension and a number in Validity", () => {
    const body = render(
      CcCertificate(),
      {
        CertificateAuthorityArn: "arn:ca",
        CertificateSigningRequest: "csr",
        SigningAlgorithm: "SHA256WITHRSA",
        Validity: { Type: "DAYS", Value: "30" },
        ApiPassthrough: { Extensions: { CustomExtensions: [{ ObjectIdentifier: "1.2.3", Value: "AQ==" }] } },
      },
      "awscc_acmpca_certificate",
    );
    expect(body.validity).toEqual({ type: "DAYS", value: 30 });
    expect(body.api_passthrough.extensions.custom_extensions).toEqual([{ object_identifier: "1.2.3", value: "AQ==" }]);
  });

  it("a name valid at another level is an unknown key at this one (Policies[] vs Tags[])", () => {
    const e = failure(() => CcRole()._fromCfn(newStack(), "R", { Tags: [{ Key: "a", Value: "b" }, { PolicyName: "x" }] }));
    expect(e).toMatchObject({ resourceType: "AWS::IAM::Role", path: "Tags[1].PolicyName" });
    expect(e.message).toContain("AWS::IAM::Role (CcRole): property Tags[1].PolicyName: unknown property");
  });

  it("shares identical levels: no two levels of a class expand to the same table", () => {
    for (const K of [CcBucket(), CcCertificate(), CcFunction(), CcRole()]) {
      const { l } = K._CFN_SHAPE as { l: Record<string, any>[] };
      // a level's identity is its entries with every @N replaced by that level's own expansion
      const expand = (i: number, seen: number[] = []): string =>
        seen.includes(i)
          ? `#${seen.indexOf(i)}`
          : JSON.stringify(
              Object.entries(l[i]).map(([k, v]) => [
                k,
                JSON.stringify(v).replace(/@(\d+)/g, (_m, n: string) => `@(${expand(Number(n), [...seen, i])})`),
              ]),
            );
      const expanded = l.map((_x, i) => expand(i));
      expect([K.name, expanded.length - new Set(expanded).size]).toEqual([K.name, 0]);
    }
  });
});

describe("tags in both awscc shapes", () => {
  it("list of {key,value} structs (IAM Role) and a plain string map (SSM Parameter)", () => {
    expect(render(CcRole(), { Tags: [{ Key: "a", Value: "1" }, { Key: "b", Value: "2" }] }, "awscc_iam_role").tags).toEqual([
      { key: "a", value: "1" },
      { key: "b", value: "2" },
    ]);
    // map keys are user data: they are never renamed or validated, whatever they look like
    expect(render(CcParameter(), { Name: "/p", Type: "String", Value: "v", Tags: { Team: "x", "aws:cdk:path": "y", PolicyName: "z" } }, "awscc_ssm_parameter").tags).toEqual({
      Team: "x",
      "aws:cdk:path": "y",
      PolicyName: "z",
    });
  });

  it("a map where awscc wants structs, and structs where it wants a map, are errors, not guesses", () => {
    expect(failure(() => CcRole()._fromCfn(newStack(), "R", { Tags: { a: "b" } })).message).toContain("Tags: expected an array");
    expect(failure(() => CcParameter()._fromCfn(newStack(), "P", { Tags: [{ Key: "a", Value: "b" }] })).message).toContain("Tags: expected an object");
  });
});

describe("unknown keys are errors naming the type and the full path", () => {
  it("at the top level", () => {
    const e = failure(() => CcQueue()._fromCfn(newStack(), "Q", { QueueName: "q", BogusTopLevel: 1 }));
    expect(e).toMatchObject({ name: "CfnShapeError", resourceType: "AWS::SQS::Queue", path: "BogusTopLevel" });
    expect(e.message).toBe("AWS::SQS::Queue (CcQueue): property BogusTopLevel: unknown property: AWS::SQS::Queue has no CloudFormation property of that name at this level");
  });

  it("deep inside lists and structs", () => {
    const e = failure(() =>
      CcBucket()._fromCfn(newStack(), "B", { LifecycleConfiguration: { Rules: [{ Status: "Enabled" }, { Status: "Enabled", Transitions: [{ StorageClass: "X", BogusNested: 1 }] }] } }),
    );
    expect(e).toMatchObject({ resourceType: "AWS::S3::Bucket", path: "LifecycleConfiguration.Rules[1].Transitions[0].BogusNested" });
  });

  it("an unresolved intrinsic left in the fragment is an unknown key, not a value", () => {
    const e = failure(() => CcQueue()._fromCfn(newStack(), "Q", { QueueName: { "Fn::Sub": "x" } }));
    expect(e.message).toContain("QueueName: expected a string");
    expect(failure(() => CcQueue()._fromCfn(newStack(), "Q", { Tags: [{ "Fn::If": [] }] })).path).toBe("Tags[0].Fn::If");
  });

  it("a CloudFormation property awscc cannot set says so (top level), distinct from a typo", () => {
    const e = failure(() => CcStateMachine()._fromCfn(newStack(), "S", { EncryptionConfiguration: { Type: "x" } }));
    expect(e).toMatchObject({ resourceType: "AWS::StepFunctions::StateMachine", path: "EncryptionConfiguration" });
    expect(e.message).toContain("no settable attribute");
  });

  it("undefined and null carry no data and are skipped; every other key must land", () => {
    expect(render(CcQueue(), { QueueName: "q", DelaySeconds: undefined, KmsMasterKeyId: null }, "awscc_sqs_queue")).toEqual({ queue_name: "q" });
  });
});

describe("tokens pass through untouched in every position", () => {
  it("scalar: string, number and boolean tokens", () => {
    const stack = newStack();
    const v = new TerraformVariable(stack, "v", { type: "string" });
    const n = new TerraformVariable(stack, "n", { type: "number" });
    const b = new TerraformVariable(stack, "b", { type: "bool" });
    CcFunction()._fromCfn(stack, "F", { Handler: v.stringValue, Timeout: n.numberValue, PublishToLatestPublished: b.booleanValue });
    expect(bodyOf(stack, "awscc_lambda_function", "F")).toEqual({ handler: "${var.v}", timeout: "${var.n}", publish_to_latest_published: "${var.b}" });
  });

  it("scalar position: a number token where awscc wants a string stays a reference", () => {
    const stack = newStack();
    const n = new TerraformVariable(stack, "n", { type: "number" });
    CcBucket()._fromCfn(stack, "B", { LifecycleConfiguration: { Rules: [{ Status: "Enabled", ObjectSizeGreaterThan: n.numberValue }] } });
    expect(bodyOf(stack, "awscc_s3_bucket", "B").lifecycle_configuration.rules[0].object_size_greater_than).toBe("${var.n}");
  });

  it("whole struct: the very same IResolvable reaches the instance", () => {
    const stack = newStack();
    const env = Lazy.anyValue({ produce: () => ({ variables: { A: "1" } }) });
    const f = CcFunction()._fromCfn(stack, "F", { Environment: env });
    expect(f.environmentInput).toBe(env);
    expect(bodyOf(stack, "awscc_lambda_function", "F").environment).toEqual({ variables: { A: "1" } });
  });

  it("whole list, and a list whose elements are tokens", () => {
    const stack = newStack();
    const tags = Lazy.anyValue({ produce: () => [{ key: "k", value: "v" }] });
    const subnets = Token.asList(Lazy.anyValue({ produce: () => ["s-1", "s-2"] }));
    const sg = new TerraformVariable(stack, "sg", { type: "string" });
    const f = CcFunction()._fromCfn(stack, "F", { Tags: tags, VpcConfig: { SubnetIds: subnets, SecurityGroupIds: [sg.stringValue, "sg-2"] } });
    expect(f.tagsInput).toBe(tags);
    expect(f.vpcConfigInput.subnetIds).toBe(subnets);
    expect(bodyOf(stack, "awscc_lambda_function", "F")).toEqual({
      tags: [{ key: "k", value: "v" }],
      vpc_config: { subnet_ids: ["s-1", "s-2"], security_group_ids: ["${var.sg}", "sg-2"] },
    });
  });

  it("an encoded list token in a list-of-struct position is kept, not rendered as [{}]", () => {
    const stack = newStack();
    const l = new TerraformVariable(stack, "l", { type: "list(any)" });
    CcBucket()._fromCfn(stack, "R", { CorsConfiguration: { CorsRules: l.listValue }, Tags: l.listValue });
    const body = bodyOf(stack, "awscc_s3_bucket", "R");
    expect(body.cors_configuration).toEqual({ cors_rules: "${var.l}" });
    expect(body.tags).toBe("${var.l}");
  });

  it("null list elements are an error naming the index; non-decimal number strings are refused", () => {
    const e = failure(() => CcFunction()._fromCfn(newStack(), "F", { VpcConfig: { SubnetIds: ["a", null] } }));
    expect(e).toMatchObject({ path: "VpcConfig.SubnetIds[1]" });
    expect(failure(() => CcFunction()._fromCfn(newStack(), "F", { Tags: [null] }))).toMatchObject({ path: "Tags[0]" });
    for (const bad of ["0x10", "1e3", " 5 "]) {
      expect(failure(() => CcQueue()._fromCfn(newStack(), "Q", { VisibilityTimeout: bad }))).toMatchObject({ path: "VisibilityTimeout" });
    }
    expect(render(CcQueue(), { VisibilityTimeout: "30" }, "awscc_sqs_queue").visibility_timeout).toBe(30);
  });

  it("a single-token STRING standing for a struct or list is turned back into its IResolvable", () => {
    const stack = newStack();
    const asString = Token.asString(Lazy.anyValue({ produce: () => ({ variables: { A: "1" } }) }));
    const f = CcFunction()._fromCfn(stack, "F", { Environment: asString });
    expect(Tokenization.isResolvable(f.environmentInput)).toBe(true);
    expect(bodyOf(stack, "awscc_lambda_function", "F").environment).toEqual({ variables: { A: "1" } });
  });

  it("string tokens in number and boolean positions resolve to the same reference; concatenations are refused", () => {
    const stack = newStack();
    const v = new TerraformVariable(stack, "v", { type: "string" });
    CcFunction()._fromCfn(stack, "F", { Timeout: v.stringValue, PublishToLatestPublished: v.stringValue });
    expect(bodyOf(stack, "awscc_lambda_function", "F")).toEqual({ timeout: "${var.v}", publish_to_latest_published: "${var.v}" });

    const e = failure(() => CcFunction()._fromCfn(newStack(), "G", { Environment: `x-${v.stringValue}` }));
    expect(e).toMatchObject({ path: "Environment" });
    expect(e.message).toContain("concatenates tokens");
  });

  it("the JSON encoder is the caller's to replace (to escape literals its own way)", () => {
    const stack = newStack();
    CcRole()._fromCfn(stack, "R", { AssumeRolePolicyDocument: { a: 1 } }, { encodeJson: (v: any) => `custom:${JSON.stringify(v)}` });
    expect(bodyOf(stack, "awscc_iam_role", "R").assume_role_policy_document).toBe('custom:{"a":1}');
  });
});

describe("interpreter rules over a hand-written table", () => {
  // hand-written table: no generated class is needed to pin the interpreter's rules
  const { cfnToConfig, CfnShapeError } = require(path.join(generatedDir, "_from-cfn"));
  const shape = {
    v: 1,
    t: "Test::Thing::Mixed",
    l: [
      { Tree: "@1", Table: "<@1>", Grid: "[[n]]", Stamp: "s", Odd: "!map<object>", Free: "a", Flags: "(b)" },
      { Name: 1, Child: "@1", Count: "n" },
    ],
  };
  it("recursive structs, maps of structs, nested lists, Date -> string, 'true' -> true", () => {
    expect(
      cfnToConfig(shape, {
        Tree: { Name: "root", Child: { Name: "kid", Child: { Count: "2" } } },
        Table: { "any key": { Name: "x" } },
        Grid: [[1, "2"], [3]],
        Stamp: new Date("2026-01-02T03:04:05Z"),
        Free: { Raw: { Nested: 1 } },
        Flags: ["true", false],
      }),
    ).toEqual({
      tree: { name: "root", child: { name: "kid", child: { count: 2 } } },
      table: { "any key": { name: "x" } },
      grid: [[1, 2], [3]],
      stamp: "2026-01-02T03:04:05.000Z",
      free: { Raw: { Nested: 1 } },
      flags: [true, false],
    });
  });

  it("names the path through recursion and collections", () => {
    const e = (() => { try { cfnToConfig(shape, { Tree: { Child: { Child: { Nope: 1 } } } }, {}, "CcMixed"); } catch (x) { return x as any; } })();
    expect(e).toBeInstanceOf(CfnShapeError);
    expect(e.message).toBe("Test::Thing::Mixed (CcMixed): property Tree.Child.Child.Nope: unknown property: Test::Thing::Mixed has no CloudFormation property of that name at this level");
  });

  it.each([
    [{ Odd: { a: 1 } }, "Odd: CloudFormation models this as map<object>"],
    [{ Tree: [1] }, "Tree: expected an object, got an array"],
    [{ Grid: [["x"]] }, "Grid[0][0]: expected a number"],
    [{ Stamp: { a: 1 } }, "Stamp: expected a string"],
    [{ Flags: ["maybe"] }, "Flags[0]: expected a boolean"],
  ])("%j -> %s", (props, message) => {
    expect(() => cfnToConfig(shape, props)).toThrow(message);
  });
});

describe("props-less handles", () => {
  it("a handle created before its properties are known is filled by _hydrateFromCfn and equals _fromCfn", () => {
    const props = { QueueName: "q", VisibilityTimeout: 45, Tags: [{ Key: "a", Value: "b" }], RedrivePolicy: { maxReceiveCount: 2 } };

    const early = newStack();
    const q = new (CcQueue())(early, "Q", {});
    // the bridge hands out references while the L1 is still being built
    new TerraformOutput(early, "arn", { value: q.arn });
    q._hydrateFromCfn(props);
    const hydrated = JSON.parse(Testing.synth(early));

    const direct = newStack();
    CcQueue()._fromCfn(direct, "Q", props);
    expect(hydrated.resource.awscc_sqs_queue.Q).toEqual(bodyOf(direct, "awscc_sqs_queue", "Q"));
    expect(hydrated.output.arn.value).toBe("${awscc_sqs_queue.Q.arn}");
  });

  it("hydrating is loss-free too", () => {
    const q = new (CcQueue())(newStack(), "Q", {});
    expect(() => q._hydrateFromCfn({ Nope: 1 })).toThrow("AWS::SQS::Queue (CcQueue): property Nope: unknown property");
  });

  it("merges: keeps what the user set through setters, and what an earlier hydrate set", () => {
    const stack = newStack();
    const q = new (CcQueue())(stack, "Q", {});
    q.queueName = "set-by-user";
    q._hydrateFromCfn({ VisibilityTimeout: 5 });
    q._hydrateFromCfn({ DelaySeconds: 3 });
    expect(bodyOf(stack, "awscc_sqs_queue", "Q")).toEqual({ queue_name: "set-by-user", visibility_timeout: 5, delay_seconds: 3 });
  });
});

describe("the generated tree stays free of aws-cdk-lib", () => {
  it("no generated .ts imports or requires it", () => {
    const offenders: string[] = [];
    const walk = (dir: string) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) walk(p);
        else if (e.name.endsWith(".ts") && /^(import|export)[^\n]*['"]aws-cdk-lib|require\(\s*['"]aws-cdk-lib/m.test(fs.readFileSync(p, "utf8"))) offenders.push(p);
      }
    };
    walk(generatedDir);
    expect(offenders).toEqual([]);
  });
});

describe("numbers", () => {
  it("NaN and Infinity are refused instead of rendering as null", () => {
    for (const bad of [NaN, Infinity]) {
      expect(failure(() => CcQueue()._fromCfn(newStack(), "Q", { DelaySeconds: bad }))).toMatchObject({ path: "DelaySeconds" });
    }
  });
});

/**
 * Escaping is only right if Terraform evaluates the rendered value back to what CloudFormation
 * would store, so these cases are checked by the real binary (`terraform` is on PATH in CI for the
 * schema fetch): every rendered attribute becomes an output, `var.tok` is set to "TOK", and the
 * expected value is the CloudFormation input with the token replaced by "TOK" (JSON.stringify for
 * documents: the exact bytes CloudFormation stores).
 */
describe("literals next to tokens survive Terraform evaluation", () => {
  const LITERALS: Record<string, string> = {
    backslashN: "a\\nb",
    directive: "%{if true}x%{endif}",
    quote: 'say "hi"',
    iamVariable: "${aws:username}",
    windowsPath: "C:\\dir",
    controls: "tab\there\nline",
  };

  function evaluate(outputs: Record<string, any>): Record<string, any> {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "from-cfn-tf-"));
    fs.writeFileSync(path.join(dir, "main.tf.json"), JSON.stringify({ variable: { tok: { type: "string" } }, output: outputs }));
    const tf = (...args: string[]) => execFileSync("terraform", args, { cwd: dir, encoding: "utf8", env: { ...process.env, TF_IN_AUTOMATION: "1" } });
    try {
      tf("init", "-input=false", "-no-color");
      tf("apply", "-auto-approve", "-input=false", "-no-color", "-var", "tok=TOK");
      const out = JSON.parse(tf("output", "-json"));
      return Object.fromEntries(Object.entries<any>(out).map(([k, v]) => [k, v.value]));
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }

  it("plain strings, static and token-bearing JSON documents, and map keys", () => {
    const stack = newStack();
    const tok = new TerraformVariable(stack, "tok", { type: "string" }).stringValue;
    const cases: Array<[id: string, type: string, attr: string, expected: any]> = [];
    const role = (id: string, props: (t: string) => any, attr: string, value: (p: any) => any) => {
      CcRole()._fromCfn(stack, id, props(tok));
      cases.push([id, "awscc_iam_role", attr, value(props("TOK"))]);
    };
    const doc = (p: any) => JSON.stringify(p.AssumeRolePolicyDocument);
    for (const [name, lit] of Object.entries(LITERALS)) {
      // a literal in a token-bearing document, alone and mixed with the token in one string
      role(`whole_${name}`, (t) => ({ AssumeRolePolicyDocument: { Statement: [{ Resource: [t], Sid: lit }] } }), "assume_role_policy_document", doc);
      role(`mixed_${name}`, (t) => ({ AssumeRolePolicyDocument: { Statement: [{ Resource: `arn:${t}:${lit}` }] } }), "assume_role_policy_document", doc);
      // the same literal in a plain string mixed with the token, and in a static document
      role(`plain_${name}`, (t) => ({ Description: `${lit}|${t}|${lit}` }), "description", (p) => p.Description);
      role(`static_${name}`, () => ({ AssumeRolePolicyDocument: { Statement: lit } }), "assume_role_policy_document", doc);
    }
    // a document given as a string is CloudFormation's bytes already
    role("string_doc", () => ({ AssumeRolePolicyDocument: '{"already":"${text}"}' }), "assume_role_policy_document", (p) => p.AssumeRolePolicyDocument);
    // a number next to a token keeps its JSON type
    role("number_doc", (t) => ({ AssumeRolePolicyDocument: { Arn: t, Count: 3 } }), "assume_role_policy_document", doc);
    // map keys are data, and Terraform reads JSON object keys as templates too
    const tags = (t: string) => ({ "k${x}": "1", "%{y}": t, plain: "${z}" });
    CcParameter()._fromCfn(stack, "P", { Name: "/p", Type: "String", Value: "v", Tags: tags(tok) });
    cases.push(["P", "awscc_ssm_parameter", "tags", tags("TOK")]);

    const resources = JSON.parse(Testing.synth(stack)).resource;
    const outputs = Object.fromEntries(cases.map(([id, type, attr]) => [id, { value: resources[type][id][attr] }]));
    expect(evaluate(outputs)).toEqual(Object.fromEntries(cases.map(([id, , , want]) => [id, want])));
  });

  it("escapeInterpolation: false leaves a literal ${ to Terraform (opt-out for callers that pre-escape)", () => {
    const stack = newStack();
    CcRole()._fromCfn(stack, "R", { Description: "probe ${literal}" }, { escapeInterpolation: false });
    expect(bodyOf(stack, "awscc_iam_role", "R").description).toBe("probe ${literal}");
  });
});

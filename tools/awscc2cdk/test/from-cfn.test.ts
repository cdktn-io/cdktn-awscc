/**
 * `Cc*._fromCfn` / `_hydrateFromCfn` / `_CFN_SHAPE` (coupling ledger rows 4-5): a rendered
 * CloudFormation Properties object must become the typed class loss-free. Every test builds a REAL
 * generated class, synthesizes a cdktn stack and asserts the Terraform JSON a user would get; the
 * expected bodies are written from the CloudFormation side (what the L1 means), not copied from
 * the output.
 */
import * as fs from "node:fs";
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
    // the provider's read-back form (keys sorted), so a plan after apply shows no diff
    expect(body.assume_role_policy_document).toBe(
      '{"Statement":[{"Action":"sts:AssumeRole","Effect":"Allow","Principal":{"Service":"lambda.amazonaws.com"}}],"Version":"2012-10-17"}',
    );
    expect(body.managed_policy_arns).toEqual(["arn:aws:iam::aws:policy/ReadOnlyAccess"]);
    expect(body.max_session_duration).toBe(7200);
    expect(body.policies).toEqual([{ policy_name: "inline", policy_document: '{"Statement":[],"Version":"2012-10-17"}' }]);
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
      redrive_policy: '{"deadLetterTargetArn":"arn:aws:sqs:eu-west-1:1:dlq","maxReceiveCount":5}',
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

  it("Lambda Function: KmsKeyArn and DurableConfig.KMSKeyArn share the tf name kms_key_arn, each at its own level", () => {
    // cdktn-io/awscc 1.112.1 un-froze awscc_lambda_function; both CFN names snake to kms_key_arn.
    const body = render(
      CcFunction(),
      {
        Role: "r",
        KmsKeyArn: "arn:top",
        DurableConfig: { ExecutionTimeout: 60, KMSKeyArn: "arn:durable" },
        AcceleratorConfig: { AcceleratorMemorySize: 12 },
        RuntimeConfig: { RuntimeAlias: "stable" },
        FileSystemConfigs: [{ Arn: "arn:ap", LocalMountPath: "/mnt/s3", S3FilesConfig: { DirectS3Read: "ENABLED" } }],
      },
      "awscc_lambda_function",
    );
    expect(body).toMatchObject({
      role: "r",
      kms_key_arn: "arn:top",
      durable_config: { execution_timeout: 60, kms_key_arn: "arn:durable" },
      accelerator_config: { accelerator_memory_size: 12 },
      runtime_config: { runtime_alias: "stable" },
      file_system_configs: [{ arn: "arn:ap", local_mount_path: "/mnt/s3", s3_files_config: { direct_s3_read: "ENABLED" } }],
    });
    // the CFN spelling is per level: the top-level name is unknown under DurableConfig, and vice versa
    expect(failure(() => CcFunction()._fromCfn(newStack(), "F", { DurableConfig: { KmsKeyArn: "x" } })).path).toBe("DurableConfig.KmsKeyArn");
    expect(failure(() => CcFunction()._fromCfn(newStack(), "F", { KMSKeyArn: "x" })).path).toBe("KMSKeyArn");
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

  it("whole list of scalars: an encoded list token, and a list whose elements are tokens", () => {
    const stack = newStack();
    const subnets = Token.asList(Lazy.anyValue({ produce: () => ["s-1", "s-2"] }));
    const sg = new TerraformVariable(stack, "sg", { type: "string" });
    const f = CcFunction()._fromCfn(stack, "F", { VpcConfig: { SubnetIds: subnets, SecurityGroupIds: [sg.stringValue, "sg-2"] } });
    expect(f.vpcConfigInput.subnetIds).toBe(subnets);
    expect(bodyOf(stack, "awscc_lambda_function", "F")).toEqual({ vpc_config: { subnet_ids: ["s-1", "s-2"], security_group_ids: ["${var.sg}", "sg-2"] } });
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
 * The rendering rules, pinned as text. Whether Terraform reads these renderings back to the
 * CloudFormation value is judged by the real binary in `from-cfn.terraform.test.ts`.
 */
describe("rendered text: literals next to tokens", () => {
  function setup() {
    const stack = newStack();
    const tok = new TerraformVariable(stack, "tok", { type: "string" }).stringValue;
    const tok2 = new TerraformVariable(stack, "tok2", { type: "string" }).stringValue;
    const num = new TerraformVariable(stack, "num", { type: "number" }).numberValue;
    let n = 0;
    const role = (props: any, attr: string, options?: any) => {
      const id = `R${n++}`;
      CcRole()._fromCfn(stack, id, props, options);
      return () => bodyOf(stack, "awscc_iam_role", id)[attr];
    };
    return { stack, tok, tok2, num, role };
  }

  it("a whole literal stays a template with ${ and %{ escaped", () => {
    const { role } = setup();
    expect(role({ Description: "${aws:username} %{x} a$ \r\n" }, "description")()).toBe("$${aws:username} %%{x} a$ \r\n");
  });

  it("a whole literal with a bare CR is one quoted expression (Terraform drops the $${ escape after a bare CR)", () => {
    const { role } = setup();
    expect(role({ Description: 'a\r$${ "q" %{x}' }, "description")()).toBe('${"a\\r$$${ \\"q\\" %%{x}"}');
  });

  it("one token stays as it is", () => {
    const { tok, role } = setup();
    expect(role({ Description: tok }, "description")()).toBe("${var.tok}");
  });

  it("literal text with tokens becomes one join() of HCL-quoted literals and expressions, so nothing merges across a boundary", () => {
    const { tok, tok2, role } = setup();
    expect(role({ Description: `a$${tok}` }, "description")()).toBe('${join("", ["a$", var.tok])}');
    expect(role({ Description: `x\${${tok}"\r` }, "description")()).toBe('${join("", ["x$${", var.tok, "\\"\\r"])}');
    expect(role({ ManagedPolicyArns: [`${tok}${tok2}`] }, "managed_policy_arns")()).toEqual(['${join("", [var.tok, var.tok2])}']);
  });

  it("a number token concatenated into a string is found even right after '-', and joined", () => {
    const { num, role } = setup();
    expect(role({ Description: `port-${num}` }, "description")()).toBe('${join("", ["port-", var.num])}');
  });

  it("map keys get the same treatment as values", () => {
    const stack = newStack();
    const tok = new TerraformVariable(stack, "tok", { type: "string" }).stringValue;
    CcParameter()._fromCfn(stack, "P", { Name: "/p", Type: "String", Value: "v", Tags: { [`k$${tok}`]: "${v}" } });
    expect(bodyOf(stack, "awscc_ssm_parameter", "P").tags).toEqual({ '${join("", ["k$", var.tok])}': "$${v}" });
  });

  it("a token-bearing document: plain keys stay an object, any other key turns that object into zipmap() with quoted keys", () => {
    const { tok, role } = setup();
    expect(role({ AssumeRolePolicyDocument: { Version: "v", R: tok, S: 'q"' } }, "assume_role_policy_document")()).toBe(
      '${jsonencode({"Version" = "v", "R" = tostring(var.tok), "S" = "q\\""})}',
    );
    expect(role({ AssumeRolePolicyDocument: { 'a"${b}': tok, plain: { [`${tok}:sub`]: "x" } } }, "assume_role_policy_document")()).toBe(
      '${jsonencode(zipmap(["a\\"$${b}", "plain"], [tostring(var.tok), zipmap([join("", [var.tok, ":sub"])], ["x"])]))}',
    );
  });

  it("a document string that is exactly one token goes through tostring(), so a number or bool token stays a JSON string", () => {
    const { tok, num, role } = setup();
    expect(role({ AssumeRolePolicyDocument: { [`k${tok}`]: num, s: `${num}`, l: [`${num}`] } }, "assume_role_policy_document")()).toBe(
      '${jsonencode(zipmap([join("", ["k", var.tok]), "s", "l"], [var.num, tostring(var.num), [tostring(var.num)]]))}',
    );
    // a raw number token is a JSON number in CloudFormation too: left alone
    expect(role({ AssumeRolePolicyDocument: { n: num, r: tok } }, "assume_role_policy_document")()).toBe('${jsonencode({"n" = var.num, "r" = tostring(var.tok)})}');
  });

  it("undefined in a token-bearing document: null in an array (never a shorter one), absent in an object, zipmap() included", () => {
    const { tok, role } = setup();
    expect(role({ AssumeRolePolicyDocument: { L: [1, undefined, tok], u: undefined } }, "assume_role_policy_document")()).toBe(
      '${jsonencode({"L" = [1, null, tostring(var.tok)]})}',
    );
    expect(role({ AssumeRolePolicyDocument: { 'q"': undefined, 'k"': tok } }, "assume_role_policy_document")()).toBe(
      '${jsonencode(zipmap(["k\\""], [tostring(var.tok)]))}',
    );
  });

  it("a Lazy's produced text gets the same rules when it resolves: joined, quoted inside an expression, escaped in a template", () => {
    const { tok, role } = setup();
    const lazy = (s: string) => Lazy.stringValue({ produce: () => s });
    expect(role({ Description: lazy(`a$${tok}`) }, "description")()).toBe('${join("", ["a$", var.tok])}');
    expect(role({ Description: lazy("${x}") }, "description")()).toBe("$${x}");
    expect(role({ Description: Lazy.anyValue({ produce: () => `x\${${tok}` }) }, "description")()).toBe('${join("", ["x$${", var.tok])}');
    expect(role({ Description: `p-${lazy("abc")}` }, "description")()).toBe('${join("", ["p-", "abc"])}');
    expect(role({ AssumeRolePolicyDocument: { V: lazy(`a-${tok}`), W: lazy("plain") } }, "assume_role_policy_document")()).toBe(
      '${jsonencode({"V" = tostring(join("", ["a-", var.tok])), "W" = tostring("plain")})}',
    );
  });

  it("a Lazy.anyValue producing an object or array inside a document is rendered once: literals quoted, mixed strings joined", () => {
    const { tok, num, role } = setup();
    const any = (v: any) => Lazy.anyValue({ produce: () => v });
    expect(role({ AssumeRolePolicyDocument: { A: tok, O: any({ k: "${x}", l: [`$${tok}`, 'q"', 1, null], 'k"': any([`${num}`]) }) } }, "assume_role_policy_document")()).toBe(
      '${jsonencode({"A" = tostring(var.tok), "O" = zipmap(["k", "l", "k\\""], ["$${x}", [join("", ["$", var.tok]), "q\\"", 1, null], [tostring(var.num)]])})}',
    );
    // a produced string that is exactly a number token stays a JSON string, as given directly
    expect(role({ AssumeRolePolicyDocument: { A: tok, V: any(`${num}`) } }, "assume_role_policy_document")()).toBe(
      '${jsonencode({"A" = tostring(var.tok), "V" = tostring(var.num)})}',
    );
  });

  it("a Lazy.anyValue standing for a whole JSON attribute: produced text by the string rules, a produced document encoded", () => {
    const { tok, role } = setup();
    const any = (v: any) => Lazy.anyValue({ produce: () => v });
    expect(role({ AssumeRolePolicyDocument: any(`$${tok}`) }, "assume_role_policy_document")()).toBe('${join("", ["$", var.tok])}');
    expect(role({ AssumeRolePolicyDocument: any('{"k":"${x}"}') }, "assume_role_policy_document")()).toBe('{"k":"$${x}"}');
    expect(role({ AssumeRolePolicyDocument: any({ k: "${x}" }) }, "assume_role_policy_document")()).toBe('{"k":"$${x}"}');
    expect(role({ AssumeRolePolicyDocument: any({ k: "${x}", r: tok }) }, "assume_role_policy_document")()).toBe(
      '${jsonencode({"k" = "$${x}", "r" = tostring(var.tok)})}',
    );
  });

  it("a control character in a quoted document literal is written as an HCL escape", () => {
    const { tok, role } = setup();
    expect(role({ AssumeRolePolicyDocument: { K: "a\u0001\tb", R: tok } }, "assume_role_policy_document")()).toBe(
      '${jsonencode({"K" = "a\\u0001\\tb", "R" = tostring(var.tok)})}',
    );
  });

  it('a "__proto__" key (as JSON.parse makes it) is refused where cdktn would drop it, and kept in a static document', () => {
    const stack = newStack();
    const tok = new TerraformVariable(stack, "tok", { type: "string" }).stringValue;
    const proto = (rest: string) => JSON.parse(`{"__proto__": {"a": "b"}, "R": "${rest}"}`);
    expect(failure(() => CcRole()._fromCfn(stack, "D", { AssumeRolePolicyDocument: proto(tok) }))).toMatchObject({ path: "AssumeRolePolicyDocument" });
    expect(failure(() => CcRole()._fromCfn(stack, "N", { AssumeRolePolicyDocument: { R: tok, N: [proto("x")] } })).message).toContain('"__proto__"');
    const tags = JSON.parse('{"__proto__": "v", "k": "x"}'); // a string value: only the key rule can refuse it
    const inMap = failure(() => CcParameter()._fromCfn(stack, "P", { Name: "/p", Type: "String", Value: "v", Tags: tags }));
    expect(inMap).toMatchObject({ path: "Tags.__proto__" });
    expect(inMap.message).toContain('"__proto__"');
    expect(render(CcRole(), { AssumeRolePolicyDocument: proto("x") }, "awscc_iam_role").assume_role_policy_document).toBe('{"R":"x","__proto__":{"a":"b"}}');
  });

  it("finding number tokens in a long run of number-like characters takes linear time", () => {
    const { num, role } = setup();
    const run = "1e-1.5e+9".repeat(4_000); // 36 KB: a few ms; the former every-substring search took tens of seconds
    const started = Date.now();
    expect(role({ Description: `${run}${num}` }, "description")()).toBe(`\${join("", ["${run}", var.num])}`);
    expect(Date.now() - started).toBeLessThan(2_000);
  });

  it("an unpaired UTF-16 surrogate (no UTF-8 form) is refused in every position; a static document writes it as a JSON escape", () => {
    const lone = "x\udc00y";
    const stack = newStack();
    const tok = new TerraformVariable(stack, "tok", { type: "string" }).stringValue;
    const cases: Array<[props: any, path: string]> = [
      [{ Description: lone }, "Description"],
      [{ ManagedPolicyArns: ["a", `\ud800${tok}`] }, "ManagedPolicyArns[1]"],
      [{ Tags: [{ Key: "k", Value: lone }] }, "Tags[0].Value"],
      [{ AssumeRolePolicyDocument: { [lone]: "v", r: tok } }, "AssumeRolePolicyDocument"],
      [{ AssumeRolePolicyDocument: { v: lone, r: tok } }, "AssumeRolePolicyDocument"],
    ];
    for (const [props, p] of cases) {
      const e = failure(() => CcRole()._fromCfn(stack, `R${p}`, props));
      expect(e).toMatchObject({ path: p });
      expect(e.message).toContain("unpaired UTF-16 surrogate");
    }
    expect(failure(() => CcParameter()._fromCfn(stack, "P", { Name: "/p", Type: "String", Value: "v", Tags: { [lone]: "v" } })).message).toContain("unpaired");
    // a Lazy producing one fails at synth, with the property path
    CcRole()._fromCfn(stack, "L", { Description: Lazy.stringValue({ produce: () => lone }) });
    expect(() => Testing.synth(stack)).toThrow("property Description: the string holds an unpaired UTF-16 surrogate at index 1");
    expect(render(CcRole(), { AssumeRolePolicyDocument: { v: lone } }, "awscc_iam_role").assume_role_policy_document).toBe('{"v":"x\\udc00y"}');
    expect(render(CcRole(), { Description: "😀" }, "awscc_iam_role").description).toBe("😀");
  });

  it("a document whose only token is in a key is still token-bearing", () => {
    const { tok, role } = setup();
    expect(role({ AssumeRolePolicyDocument: { [tok]: 1 } }, "assume_role_policy_document")()).toBe("${jsonencode(zipmap([var.tok], [1]))}");
  });

  it("escapeInterpolation: false leaves ${ and %{ to Terraform but still quotes and joins", () => {
    const { tok, role } = setup();
    const optOut = { escapeInterpolation: false };
    expect(role({ Description: "probe ${literal}" }, "description", optOut)()).toBe("probe ${literal}");
    expect(role({ Description: `$\${x}"${tok}` }, "description", optOut)()).toBe('${join("", ["$${x}\\"", var.tok])}');
    expect(role({ AssumeRolePolicyDocument: { K: '${x}"', R: tok } }, "assume_role_policy_document", optOut)()).toBe(
      '${jsonencode({"K" = "${x}\\"", "R" = tostring(var.tok)})}',
    );
  });
});

describe("the bridge entry point (@cdktn/awscc/bridge, the runtime file)", () => {
  const bridge = require(path.join(generatedDir, "_from-cfn"));
  /** what Terraform JSON gets for each standalone rendering */
  function synthOutputs(build: (stack: any, tok: string) => Record<string, string>): Record<string, any> {
    const stack = newStack();
    const tok = new TerraformVariable(stack, "tok", { type: "string" }).stringValue;
    for (const [id, value] of Object.entries(build(stack, tok))) new TerraformOutput(stack, id, { value });
    return Object.fromEntries(Object.entries<any>(JSON.parse(Testing.synth(stack)).output).map(([k, v]) => [k, v.value]));
  }

  it("cfnText renders like a string attribute, cfnDocument like a JSON attribute", () => {
    expect(
      synthOutputs((_s, tok) => ({
        literal: bridge.cfnText("${aws:username}"),
        mixed: bridge.cfnText(`a$${tok}`),
        number: bridge.cfnText(5),
        lazy: bridge.cfnText(Lazy.stringValue({ produce: () => "%{x}" })),
        staticDoc: bridge.cfnDocument({ Version: "2012-10-17", Statement: [{ Action: ["b", "a"], Resource: "${x}" }] }),
        tokenDoc: bridge.cfnDocument({ Statement: [{ Action: [tok, "a"] }] }),
        text: bridge.cfnDocument('{"k":"${x}"}'),
        raw: bridge.cfnDocument({ b: 1, a: "${x}" }, { escapeInterpolation: false, canonicalDocuments: false }),
      })),
    ).toEqual({
      literal: "$${aws:username}",
      mixed: '${join("", ["a$", var.tok])}',
      number: "5",
      lazy: "%%{x}",
      staticDoc: '{"Statement":[{"Action":["a","b"],"Resource":"$${x}"}],"Version":"2012-10-17"}',
      tokenDoc: '${jsonencode({"Statement" = [{"Action" = sort(distinct([tostring(var.tok), "a"]))}]})}',
      text: '{"k":"$${x}"}',
      raw: '{"b":1,"a":"${x}"}',
    });
    const e = failure(() => bridge.cfnText("x\udc00", { label: "Stack.toJsonString" }));
    expect(e).toBeInstanceOf(bridge.CfnShapeError);
    expect(e.message).toContain("Stack.toJsonString: property <root>: the string holds an unpaired UTF-16 surrogate");
  });

  it("typed fromCfn / hydrateFromCfn build the same resource as the class members, and refuse a class that is not generated", () => {
    const props = { QueueName: "q", Tags: [{ Key: "k", Value: "v" }] };
    const a = newStack();
    expect(bridge.fromCfn(CcQueue(), a, "Q", props)).toBeInstanceOf(CcQueue());
    const b = newStack();
    bridge.hydrateFromCfn(new (CcQueue())(b, "Q", {}), props);
    expect(bodyOf(b, "awscc_sqs_queue", "Q")).toEqual(bodyOf(a, "awscc_sqs_queue", "Q"));
    expect(bridge.cfnShapeOf(CcQueue())).toEqual(CcQueue()._CFN_SHAPE);
    expect(() => bridge.fromCfn(TerraformVariable, newStack(), "V", {})).toThrow("TerraformVariable is not a generated Cc* class");
    expect(() => bridge.hydrateFromCfn(new TerraformVariable(newStack(), "V", {}), {})).toThrow(TypeError);
  });

  it("a shape table with another format version is refused; the generated tables carry this runtime's version", () => {
    expect(bridge.CFN_SHAPE_VERSION).toBe(1);
    expect(CcRole()._CFN_SHAPE.v).toBe(bridge.CFN_SHAPE_VERSION);
    const e = failure(() => bridge.cfnToConfig({ v: 2, t: "Test::Future::Thing", l: [{}] }, {}));
    expect(e).toBeInstanceOf(bridge.CfnShapeError);
    expect(e.message).toBe("Test::Future::Thing: property <root>: shape table format version 2 is not the version 1 this runtime reads");
  });
});

/**
 * A Lazy standing for a whole struct, struct list or map produces CloudFormation data. Before it
 * was converted, its PascalCase keys reached cdk.tf.json verbatim (`environment: {Variables: ...}`),
 * which `terraform validate` against the awscc 1.109.0 schema accepts: the data was lost silently.
 */
describe("a Lazy in a struct, struct-list or map position is converted by the shape when it resolves", () => {
  const any = (v: any) => Lazy.anyValue({ produce: () => v });
  /** the body of `props` given directly, and given with `props[key]` wrapped */
  function both(K: any, type: string, props: any, key: string, wrap: (v: any) => any = any): [direct: any, produced: any] {
    const direct = newStack();
    K._fromCfn(direct, "R", props);
    const produced = newStack();
    K._fromCfn(produced, "R", { ...props, [key]: wrap(props[key]) });
    return [bodyOf(direct, type, "R"), bodyOf(produced, type, "R")];
  }

  it("a struct, a list of structs, a map: the same body as the value given directly", () => {
    const lambda = { Role: "r", Environment: { Variables: { A: "${x}", B: "1" } }, Tags: [{ Key: "k", Value: "%{v}" }] };
    for (const key of ["Environment", "Tags"]) {
      const [direct, produced] = both(CcFunction(), "awscc_lambda_function", lambda, key);
      expect(produced).toEqual(direct);
    }
    expect(both(CcFunction(), "awscc_lambda_function", lambda, "Environment")[1].environment).toEqual({ variables: { A: "$${x}", B: "1" } });
    const [direct, produced] = both(CcParameter(), "awscc_ssm_parameter", { Name: "/p", Type: "String", Value: "v", Tags: { "k${x}": "${y}" } }, "Tags");
    expect(produced).toEqual(direct);
    expect(produced.tags).toEqual({ "k$${x}": "$${y}" });
  });

  it("deep nesting with coercion, a Lazy inside the produced value, a single-token string standing for the struct", () => {
    const bucket = {
      LifecycleConfiguration: { Rules: [{ Status: "Enabled", ObjectSizeGreaterThan: 128, Transitions: [{ StorageClass: "GLACIER", TransitionInDays: "30" }] }] },
    };
    const [direct, produced] = both(CcBucket(), "awscc_s3_bucket", bucket, "LifecycleConfiguration", (v) => any({ Rules: any(v.Rules) }));
    expect(produced).toEqual(direct);
    expect(produced.lifecycle_configuration.rules[0]).toEqual({
      status: "Enabled",
      object_size_greater_than: "128",
      transitions: [{ storage_class: "GLACIER", transition_in_days: 30 }],
    });
    expect(both(CcBucket(), "awscc_s3_bucket", bucket, "LifecycleConfiguration", (v) => Token.asString(any(v)))[1]).toEqual(direct);
  });

  it("a reference (not a Lazy) still passes through as its HCL expression; a Lazy producing nothing leaves the attribute unset", () => {
    const stack = newStack();
    const env = new TerraformVariable(stack, "env", { type: "object({variables = map(string)})" });
    const tags = new TerraformVariable(stack, "tags", { type: "list(any)" });
    CcFunction()._fromCfn(stack, "F", { Role: "r", Environment: env.value, Tags: tags.listValue, VpcConfig: any(undefined) });
    expect(bodyOf(stack, "awscc_lambda_function", "F")).toEqual({ role: "r", environment: "${var.env}", tags: "${var.tags}" });
  });

  it("an error in the produced value is a CfnShapeError at synth naming the construct and the property path", () => {
    const { CfnShapeError } = require(path.join(generatedDir, "_from-cfn"));
    const stack = newStack();
    CcFunction()._fromCfn(stack, "F", { Role: "r", Environment: any({ Variables: { A: "1" }, Bogus: 1 }) });
    const e: any = failure(() => Testing.synth(stack));
    expect(e).toBeInstanceOf(CfnShapeError);
    expect(e).toMatchObject({ resourceType: "AWS::Lambda::Function", path: "Environment.Bogus", constructPath: "s/F" });
    expect(e.message).toContain("AWS::Lambda::Function (CcFunction) at s/F: property Environment.Bogus: unknown property");
    // a props-less handle filled later, and a string Lazy, name their construct too
    const late = newStack();
    new (CcFunction())(late, "G", {})._hydrateFromCfn({ Tags: any([{ Key: "k", Valu: "v" }]) });
    expect(failure(() => Testing.synth(late))).toMatchObject({ path: "Tags[0].Valu", constructPath: "s/G" });
    const str = newStack();
    CcRole()._fromCfn(str, "R", { Description: Lazy.stringValue({ produce: () => "x\udc00" }) });
    expect(failure(() => Testing.synth(str))).toMatchObject({ path: "Description", constructPath: "s/R" });
  });

  it("a Lazy where awscc has no typed equivalent is refused at hydrate time, like the value itself", () => {
    const CcResiliencyPolicy = load("aws-resiliencehub", "CcResiliencyPolicy");
    expect(failure(() => CcResiliencyPolicy._fromCfn(newStack(), "P", { Policy: any({}) }))).toMatchObject({ path: "Policy" });
  });
});

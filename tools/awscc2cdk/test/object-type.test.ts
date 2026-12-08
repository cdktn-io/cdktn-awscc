/**
 * A Terraform object *type* (`["object", {...}]`, not a nested_type) nested in a nested_type
 * (awscc CodeBuild `triggers.filter_groups`: `list(list(object({exclude_matched_pattern, pattern, type})))`,
 * lifted in the poc/lift-suppressions provider fork). Its fields are inputs, the list of lists takes
 * plain `Struct[][]`, and the mapper writes `null` for an unset field: Terraform requires every field
 * of an object type in config. Synthetic schema, type unknown to the spec, so names are path-derived.
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { loadGenerateGrouped, specDb, tmpDir, typeCheck } from "./helpers/emit";
import { AWSCC_FQPN, generatedDir } from "./helpers/paths";

const filterObject = ["object", { exclude_matched_pattern: "bool", pattern: "string", type: "string" }];
const schema = {
  format_version: "1.0",
  provider_schemas: {
    [AWSCC_FQPN]: {
      provider: { version: 0, block: { description_kind: "plain" } },
      resource_schemas: {
        awscc_codebuild_zz_project: {
          version: 1,
          block: {
            description_kind: "plain",
            attributes: {
              id: { type: "string", description_kind: "plain", computed: true },
              triggers: {
                nested_type: {
                  nesting_mode: "single",
                  attributes: {
                    filter_groups: { type: ["list", ["list", filterObject]], description_kind: "plain", optional: true, computed: true },
                  },
                },
                description_kind: "plain",
                optional: true,
                computed: true,
              },
            },
          },
        },
      },
    },
  },
  provider_versions: { [AWSCC_FQPN]: "0.0.0" },
};

let out: string;
afterAll(() => {
  if (out) fs.rmSync(out, { recursive: true, force: true });
});

it("emits an object type inside a nested_type as optional inputs, Struct[][] input, null for unset fields", async () => {
  const generateGrouped = await loadGenerateGrouped();
  out = tmpDir("awscc2cdk-object-type-");
  await generateGrouped(schema, specDb(), out, { fqpn: AWSCC_FQPN });

  const src = fs.readFileSync(path.join(out, "aws-codebuild", "zz-project.ts"), "utf8");
  expect(src).toMatch(/readonly filterGroups\?: (\w+)\[\]\[\] \| cdktn\.IResolvable;/);
  expect(src).toMatch(/readonly excludeMatchedPattern\?: boolean \| cdktn\.IResolvable;/);
  expect(src).toContain("exclude_matched_pattern: cdktn.booleanToTerraform(struct!.excludeMatchedPattern) ?? null,");
  expect(src).toContain("pattern: cdktn.stringToTerraform(struct!.pattern) ?? null,");
  expect(typeCheck(out).diagnostics).toEqual([]);
}, 120000);

// The committed tree carries CcProject only when generated from the lifted provider schema.
const projectFile = path.join(generatedDir, "aws-codebuild", "project.ts");
const lifted = fs.existsSync(projectFile) ? it : it.skip;

lifted("CcProject._fromCfn renders Triggers.FilterGroups with every object field, unset ones null", () => {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const cdktn = require("cdktn");
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const CcProject = require(path.join(generatedDir, "aws-codebuild")).CcProject;
  const stack = new cdktn.TerraformStack(cdktn.Testing.app(), "s");
  CcProject._fromCfn(stack, "P", {
    Artifacts: { Type: "NO_ARTIFACTS" },
    Environment: { ComputeType: "BUILD_GENERAL1_SMALL", Image: "img", Type: "LINUX_CONTAINER" },
    ServiceRole: "arn:aws:iam::123456789012:role/r",
    Source: { Type: "GITHUB", Location: "https://github.com/o/r.git" },
    Triggers: {
      Webhook: true,
      FilterGroups: [[{ Type: "EVENT", Pattern: "PUSH" }, { Type: "HEAD_REF", Pattern: "main", ExcludeMatchedPattern: true }]],
    },
  });
  const body = JSON.parse(cdktn.Testing.synth(stack)).resource.awscc_codebuild_project.P;
  expect(body.triggers.filter_groups).toEqual([
    [
      { exclude_matched_pattern: null, pattern: "PUSH", type: "EVENT" },
      { exclude_matched_pattern: true, pattern: "main", type: "HEAD_REF" },
    ],
  ]);
});

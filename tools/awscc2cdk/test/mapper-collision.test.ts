/**
 * Mapper functions are named `<class><Struct>ToTerraform` and re-exported by the module barrel, so
 * two resources in one module can concatenate to the same name (awscc 1.109.0: `CcFlow` +
 * `MediaStreamAttributes` vs `CcFlowMediaStream` + `Attributes`). Synthetic two-resource schema,
 * neither type known to the spec, so the struct names are the Terraform-path fallback.
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { loadGenerateGrouped, specDb, tmpDir, typeCheck } from "./helpers/emit";
import { AWSCC_FQPN } from "./helpers/paths";

const nested = (attributes: Record<string, unknown>) => ({
  nested_type: { attributes, nesting_mode: "single" },
  description_kind: "plain",
  optional: true,
});
const str = { type: "string", description_kind: "plain", optional: true };
const resource = (attributes: Record<string, unknown>) => ({
  version: 1,
  block: { attributes: { id: { type: "string", description_kind: "plain", computed: true }, ...attributes }, description_kind: "plain" },
});

const schema = {
  format_version: "1.0",
  provider_schemas: {
    [AWSCC_FQPN]: {
      provider: { version: 0, block: { description_kind: "plain" } },
      resource_schemas: {
        // CcZzFlow + StreamAttrs and CcZzFlowStream + Attrs both spell ccZzFlowStreamAttrsProperty...
        awscc_mediaconnect_zz_flow: resource({ stream_attrs: nested({ lang: str }) }),
        awscc_mediaconnect_zz_flow_stream: resource({ attrs: nested({ lang: str }) }),
      },
    },
  },
  provider_versions: { [AWSCC_FQPN]: "0.0.0" },
};

let out: string;
afterAll(() => {
  if (out) fs.rmSync(out, { recursive: true, force: true });
});

it("keeps the shorter class's mapper names and renames the longer one's, so the barrel type-checks", async () => {
  const generateGrouped = await loadGenerateGrouped();
  out = tmpDir("awscc2cdk-mapper-collision-");
  await generateGrouped(schema, specDb(), out, { fqpn: AWSCC_FQPN });

  const dir = path.join(out, "aws-mediaconnect");
  expect(fs.readFileSync(path.join(dir, "zz-flow.ts"), "utf8")).toContain("export function ccZzFlowStreamAttrsPropertyToTerraform(");
  expect(fs.readFileSync(path.join(dir, "zz-flow-stream.ts"), "utf8")).toContain(
    "export function ccZzFlowStreamResourceAttrsPropertyToTerraform(",
  );
  expect(typeCheck(out).diagnostics).toEqual([]);
}, 120000);

// Copyright (c) HashiCorp, Inc
// SPDX-License-Identifier: MPL-2.0
// Adapted from the provider branch of src/vendored/cdktn/emitter/resource-emitter.ts — see src/grouped/README.md.
// Differences: the required_providers version is a constraint over the generated-from major, overridable through
// the config's `versionConstraint`, and no provider-defined-functions getter (awscc declares none).
import { CodeMaker } from "codemaker";
import { ResourceModel } from "../models";
import { AttributesEmitter } from "./attributes-emitter";
import { sanitizedComment } from "../sanitized-comments";

/** `>= X.Y.Z, < (X+1).0.0`: at least the version the classes were generated from, any release of that major */
export function defaultVersionConstraint(providerVersion: string): string {
  const major = Number(providerVersion.split(".")[0]);
  if (!Number.isInteger(major)) throw new Error(`provider-emitter: no major in provider version ${providerVersion}`);
  return `>= ${providerVersion}, < ${major + 1}.0.0`;
}

export class ProviderEmitter {
  private readonly attributesEmitter: AttributesEmitter;

  constructor(private readonly code: CodeMaker) {
    this.attributesEmitter = new AttributesEmitter(this.code);
  }

  /** the config interface's member that is not a provider attribute */
  public emitVersionConstraintMember(provider: ResourceModel) {
    const comment = sanitizedComment(this.code);
    comment.line(`Version constraint of the ${provider.terraformResourceType} provider in \`required_providers\`.`);
    comment.line(``);
    comment.line(
      provider.providerVersion
        ? `@default "${defaultVersionConstraint(provider.providerVersion)}" (at least the version these bindings were generated from, any release of that major)`
        : `@default no constraint`,
    );
    comment.end();
    this.code.line(`readonly versionConstraint?: string;`);
  }

  public emit(provider: ResourceModel, source: string) {
    if (provider.attributes.some((a) => a.name === "versionConstraint")) {
      throw new Error("provider-emitter: the provider schema declares version_constraint, which collides with the config's versionConstraint");
    }
    this.code.line();
    const comment = sanitizedComment(this.code);
    comment.line(`Represents a {@link ${provider.linkToDocs} ${provider.terraformResourceType}}`);
    comment.end();
    this.code.openBlock(`export class ${provider.className} extends cdktn.${provider.parentClassName}`);

    this.emitHeader("STATIC PROPERTIES");
    this.code.line(`public static readonly tfResourceType = "${provider.terraformResourceType}";`);

    this.emitHeader("INITIALIZER");
    this.emitInitializer(provider, source);

    this.emitHeader("ATTRIBUTES");
    for (const att of provider.attributes) {
      this.attributesEmitter.emit(
        att,
        this.attributesEmitter.needsResetEscape(att, provider.attributes),
        this.attributesEmitter.needsInputEscape(att, provider.attributes),
      );
    }

    this.emitHeader("SYNTHESIS");
    this.emitSynthesis(provider);
    this.emitHclSynthesis(provider);

    this.code.closeBlock();
  }

  private emitHeader(title: string) {
    this.code.line();
    this.code.line("// " + "=".repeat(title.length));
    this.code.line(`// ${title}`);
    this.code.line("// " + "=".repeat(title.length));
  }

  private emitInitializer(provider: ResourceModel, source: string) {
    this.code.line();
    const comment = sanitizedComment(this.code);
    comment.line(`Create a new {@link ${provider.linkToDocs} ${provider.terraformResourceType}} provider`);
    comment.line(``);
    comment.line(`@param scope The scope in which to define this construct`);
    comment.line(`@param id The scoped construct ID. Must be unique amongst siblings in the same scope`);
    comment.line(`@param options ${provider.configStruct.attributeType}`);
    comment.end();
    this.code.openBlock(`public constructor(scope: Construct, id: string, config: ${provider.configStruct.attributeType})`);
    this.code.open(`super(scope, id, {`);
    this.code.line(`terraformResourceType: '${provider.terraformResourceType}',`);
    this.code.open(`terraformGeneratorMetadata: {`);
    // TerraformProvider renders `providerVersion || providerVersionConstraint`: no providerVersion, so the
    // constraint is what required_providers carries
    this.code.line(`providerName: '${provider.terraformResourceType}',`);
    this.code.line(
      provider.providerVersion
        ? `providerVersionConstraint: config.versionConstraint ?? '${defaultVersionConstraint(provider.providerVersion)}'`
        : `providerVersionConstraint: config.versionConstraint`,
    );
    this.code.close(`},`);
    this.code.line(`terraformProviderSource: '${source}'`);
    this.code.close(`});`);
    for (const att of provider.configStruct.assignableAttributes) {
      this.code.line(`this.${att.storageName} = config.${att.name};`);
    }
    this.code.closeBlock();
  }

  private emitSynthesis(provider: ResourceModel) {
    this.code.line();
    this.code.openBlock(`protected synthesizeAttributes(): { [name: string]: any }`);
    this.code.open(`return {`);
    for (const att of provider.synthesizableAttributes) this.attributesEmitter.emitToTerraform(att, false, true);
    this.code.close(`};`);
    this.code.closeBlock();
  }

  private emitHclSynthesis(provider: ResourceModel) {
    this.code.line();
    this.code.openBlock(`protected synthesizeHclAttributes(): { [name: string]: any }`);
    this.code.open(`const attrs = {`);
    for (const att of provider.synthesizableAttributes) this.attributesEmitter.emitToHclTerraform(att, false, true);
    this.code.close(`};`);
    this.code.line();
    this.code.line(`// remove undefined attributes`);
    this.code.line(
      `return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))`,
    );
    this.code.closeBlock();
  }
}

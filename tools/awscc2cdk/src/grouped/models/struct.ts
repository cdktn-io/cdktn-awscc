// Copyright (c) HashiCorp, Inc
// SPDX-License-Identifier: MPL-2.0
// Adapted from src/vendored/cdktn/models/struct.ts — see src/grouped/README.md.
import { AttributeModel } from "./attribute-model";
import { downcaseFirst } from "../util";
export class Struct {
  constructor(
    /** mutable (was readonly): grouped-generate.ts renames every struct once, after the whole
     * resource has been parsed and CFN definition names have been recovered — see
     * naming.ts#propertyTypeNamesForResource. Every other getter here reads `this.name` fresh,
     * so renaming after construction is transparent. */
    public name: string,
    public readonly attributes: AttributeModel[],
    public readonly isClass = false,
    public readonly isAnonymous = false,
    public isSingleItem = false,
    public readonly nestingMode: string = "",
    /** terraform attribute path from the resource root, e.g. ['lifecycle_configuration','rules'].
     * Empty for the resource's own ConfigStruct (which isn't part of this path scheme). */
    public readonly path: readonly string[] = [],
  ) {}

  /** True for the struct of a Terraform object *type* (`["object", {...}]`), not a nested_type:
   * Terraform requires every field of an object type in config, so the mapper writes `null` for unset ones. */
  public isObjectType = false;

  public get assignableAttributes(): AttributeModel[] {
    return this.attributes.filter((attribute) => attribute.isAssignable);
  }

  public get optionalAttributes(): AttributeModel[] {
    return this.attributes.filter((attribute) => attribute.optional);
  }

  public get allOptional(): boolean {
    return (
      this.attributes.filter(
        (attribute) => !attribute.optional && !attribute.computed,
      ).length == 0
    );
  }

  public get attributeType() {
    return `${this.name}${this.allOptional ? " = {}" : ""}`;
  }

  public get assignable() {
    return !this.isClass || this.assignableAttributes.length > 0;
  }

  public get extends(): string {
    return "";
  }

  public get mapperName(): string {
    return `${downcaseFirst(this.name)}ToTerraform`;
  }

  public get hclMapperName(): string {
    return `${downcaseFirst(this.name)}ToHclTerraform`;
  }

  public get outputReferenceName(): string {
    return `${this.name}OutputReference`;
  }

  public get listName(): string {
    return `${this.name}List`;
  }

  public get mapName(): string {
    return `${this.name}Map`;
  }

  public get mapListName(): string {
    return `${this.name}MapList`;
  }

  public get listMapName(): string {
    return `${this.name}ListMap`;
  }

  public get listListName(): string {
    return `${this.name}ListList`;
  }

  public get isProvider(): boolean {
    return this.attributes.some((att) => att.isProvider);
  }

  public get referencedTypes(): string[] {
    const types: string[] = [];

    this.attributes.forEach((att) => {
      const attReferences = att.getReferencedTypes(false); // This may be a config struct, but still need the references in this context
      if (attReferences) {
        types.push(...attReferences);
      }
    });

    return types;
  }

  public get exportCount(): number {
    let count = 1; // self
    count += 1; // toTerraform function

    if (
      this.nestingMode === "list" ||
      this.nestingMode === "set" ||
      this.nestingMode === "map"
    ) {
      count += 1; // output reference

      if (!this.isSingleItem) {
        count += 1; // complex collection
      }
    }

    return count;
  }
}

export class ConfigStruct extends Struct {
  constructor(
    name: string,
    attributes: AttributeModel[],
    private readonly extendsClass: string = "TerraformMetaArguments",
  ) {
    super(name, attributes);
  }

  public get extends(): string {
    return ` extends cdktn.${this.extendsClass}`;
  }
}

/** The provider's config struct: the vendored generator emits it with no base interface (no meta-arguments). */
export class ProviderConfigStruct extends ConfigStruct {
  public get extends(): string {
    return "";
  }
}

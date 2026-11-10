// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/licensemanager_license_asset_group

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcLicenseAssetGroupProps extends cdktn.TerraformMetaArguments {
    /**
    * ARNs of associated license asset rulesets.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/licensemanager_license_asset_group#associated_license_asset_ruleset_ar_ns CcLicenseAssetGroup#associated_license_asset_ruleset_ar_ns}
    */
    readonly associatedLicenseAssetRulesetArNs: string[];
    /**
    * License asset group description.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/licensemanager_license_asset_group#description CcLicenseAssetGroup#description}
    */
    readonly description?: string;
    /**
    * License asset group configurations.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/licensemanager_license_asset_group#license_asset_group_configurations CcLicenseAssetGroup#license_asset_group_configurations}
    */
    readonly licenseAssetGroupConfigurations: CcLicenseAssetGroup.LicenseAssetGroupConfigurationProperty[] | cdktn.IResolvable;
    /**
    * License asset group name.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/licensemanager_license_asset_group#name CcLicenseAssetGroup#name}
    */
    readonly name: string;
    /**
    * License asset group properties.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/licensemanager_license_asset_group#properties CcLicenseAssetGroup#properties}
    */
    readonly properties?: CcLicenseAssetGroup.LicenseAssetGroupPropertyProperty[] | cdktn.IResolvable;
    /**
    * Tags to add to the license asset group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/licensemanager_license_asset_group#tags CcLicenseAssetGroup#tags}
    */
    readonly tags?: CcLicenseAssetGroup.TagProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/licensemanager_license_asset_group awscc_licensemanager_license_asset_group}
*/
export class CcLicenseAssetGroup extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_licensemanager_license_asset_group";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcLicenseAssetGroup resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcLicenseAssetGroup to import
    * @param importFromId The id of the existing CcLicenseAssetGroup that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/licensemanager_license_asset_group#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcLicenseAssetGroup to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_licensemanager_license_asset_group", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::LicenseManager::LicenseAssetGroup",l:[
        {AssociatedLicenseAssetRulesetARNs:"[s]",Description:1,LicenseAssetGroupConfigurations:"[@1]",Name:1,Properties:"[@2]",Tags:"(@2)"},
        {UsageDimension:1},
        {Key:1,Value:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcLicenseAssetGroup { return cfnRuntime.fromCfn(CcLicenseAssetGroup, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/licensemanager_license_asset_group awscc_licensemanager_license_asset_group} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcLicenseAssetGroupProps
    */
    public constructor(scope: Construct, id: string, config: CcLicenseAssetGroupProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_licensemanager_license_asset_group',
            terraformGeneratorMetadata: {
                providerName: 'awscc',
                providerVersion: '1.109.0'
            },
            provider: config.provider,
            dependsOn: config.dependsOn,
            count: config.count,
            lifecycle: config.lifecycle,
            provisioners: config.provisioners,
            connection: config.connection,
            forEach: config.forEach
        });
        this._hydrate(config);
    }

    /** @internal */
    public _hydrate(config: CcLicenseAssetGroupProps) {
        if (config.associatedLicenseAssetRulesetArNs !== undefined) { this._associatedLicenseAssetRulesetArNs = config.associatedLicenseAssetRulesetArNs; }
        if (config.description !== undefined) { this._description = config.description; }
        if (config.licenseAssetGroupConfigurations !== undefined) { this._licenseAssetGroupConfigurations.internalValue = config.licenseAssetGroupConfigurations; }
        if (config.name !== undefined) { this._name = config.name; }
        if (config.properties !== undefined) { this._properties.internalValue = config.properties; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // associated_license_asset_ruleset_ar_ns - computed: false, optional: false, required: true
    private _associatedLicenseAssetRulesetArNs?: string[]; 
    public get associatedLicenseAssetRulesetArNs() {
        return this.getListAttribute('associated_license_asset_ruleset_ar_ns');
    }
    public set associatedLicenseAssetRulesetArNs(value: string[]) {
        this._associatedLicenseAssetRulesetArNs = value;
    }
    // Temporarily expose input value. Use with caution.
    public get associatedLicenseAssetRulesetArNsInput() {
        return this._associatedLicenseAssetRulesetArNs;
    }

    // description - computed: true, optional: true, required: false
    private _description?: string; 
    public get description() {
        return this.getStringAttribute('description');
    }
    public set description(value: string) {
        this._description = value;
    }
    public resetDescription() {
        this._description = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get descriptionInput() {
        return this._description;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // license_asset_group_arn - computed: true, optional: false, required: false
    public get licenseAssetGroupArn() {
        return this.getStringAttribute('license_asset_group_arn');
    }

    // license_asset_group_configurations - computed: false, optional: false, required: true
    private _licenseAssetGroupConfigurations = new CcLicenseAssetGroup.LicenseAssetGroupConfigurationPropertyList(this, "license_asset_group_configurations", false);
    public get licenseAssetGroupConfigurations() {
        return this._licenseAssetGroupConfigurations;
    }
    public putLicenseAssetGroupConfigurations(value: CcLicenseAssetGroup.LicenseAssetGroupConfigurationProperty[] | cdktn.IResolvable) {
        this._licenseAssetGroupConfigurations.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get licenseAssetGroupConfigurationsInput() {
        return this._licenseAssetGroupConfigurations.internalValue;
    }

    // name - computed: false, optional: false, required: true
    private _name?: string; 
    public get name() {
        return this.getStringAttribute('name');
    }
    public set name(value: string) {
        this._name = value;
    }
    // Temporarily expose input value. Use with caution.
    public get nameInput() {
        return this._name;
    }

    // properties - computed: true, optional: true, required: false
    private _properties = new CcLicenseAssetGroup.LicenseAssetGroupPropertyPropertyList(this, "properties", false);
    public get properties() {
        return this._properties;
    }
    public putProperties(value: CcLicenseAssetGroup.LicenseAssetGroupPropertyProperty[] | cdktn.IResolvable) {
        this._properties.internalValue = value;
    }
    public resetProperties() {
        this._properties.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get propertiesInput() {
        return this._properties.internalValue;
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcLicenseAssetGroup.TagPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcLicenseAssetGroup.TagProperty[] | cdktn.IResolvable) {
        this._tags.internalValue = value;
    }
    public resetTags() {
        this._tags.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags.internalValue;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            associated_license_asset_ruleset_ar_ns: cdktn.listMapper(cdktn.stringToTerraform, false)(this._associatedLicenseAssetRulesetArNs),
            description: cdktn.stringToTerraform(this._description),
            license_asset_group_configurations: cdktn.listMapper(ccLicenseAssetGroupLicenseAssetGroupConfigurationPropertyToTerraform, false)(this._licenseAssetGroupConfigurations.internalValue),
            name: cdktn.stringToTerraform(this._name),
            properties: cdktn.listMapper(ccLicenseAssetGroupLicenseAssetGroupPropertyPropertyToTerraform, false)(this._properties.internalValue),
            tags: cdktn.listMapper(ccLicenseAssetGroupTagPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            associated_license_asset_ruleset_ar_ns: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._associatedLicenseAssetRulesetArNs),
                isBlock: false,
                type: "list",
                storageClassType: "stringList",
            },
            description: {
                value: cdktn.stringToHclTerraform(this._description),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            license_asset_group_configurations: {
                value: cdktn.listMapperHcl(ccLicenseAssetGroupLicenseAssetGroupConfigurationPropertyToHclTerraform, false)(this._licenseAssetGroupConfigurations.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcLicenseAssetGroup.LicenseAssetGroupConfigurationPropertyList",
            },
            name: {
                value: cdktn.stringToHclTerraform(this._name),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            properties: {
                value: cdktn.listMapperHcl(ccLicenseAssetGroupLicenseAssetGroupPropertyPropertyToHclTerraform, false)(this._properties.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcLicenseAssetGroup.LicenseAssetGroupPropertyPropertyList",
            },
            tags: {
                value: cdktn.listMapperHcl(ccLicenseAssetGroupTagPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcLicenseAssetGroup.TagPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccLicenseAssetGroupLicenseAssetGroupConfigurationPropertyToTerraform(struct?: CcLicenseAssetGroup.LicenseAssetGroupConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        usage_dimension: cdktn.stringToTerraform(struct!.usageDimension),
    }
}


export function ccLicenseAssetGroupLicenseAssetGroupConfigurationPropertyToHclTerraform(struct?: CcLicenseAssetGroup.LicenseAssetGroupConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        usage_dimension: {
            value: cdktn.stringToHclTerraform(struct!.usageDimension),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccLicenseAssetGroupLicenseAssetGroupPropertyPropertyToTerraform(struct?: CcLicenseAssetGroup.LicenseAssetGroupPropertyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccLicenseAssetGroupLicenseAssetGroupPropertyPropertyToHclTerraform(struct?: CcLicenseAssetGroup.LicenseAssetGroupPropertyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        key: {
            value: cdktn.stringToHclTerraform(struct!.key),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        value: {
            value: cdktn.stringToHclTerraform(struct!.value),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccLicenseAssetGroupTagPropertyToTerraform(struct?: CcLicenseAssetGroup.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccLicenseAssetGroupTagPropertyToHclTerraform(struct?: CcLicenseAssetGroup.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        key: {
            value: cdktn.stringToHclTerraform(struct!.key),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        value: {
            value: cdktn.stringToHclTerraform(struct!.value),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export namespace CcLicenseAssetGroup {
export interface LicenseAssetGroupConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/licensemanager_license_asset_group#usage_dimension CcLicenseAssetGroup#usage_dimension}
    */
    readonly usageDimension?: string;
}
export class LicenseAssetGroupConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    * @param complexObjectIndex the index of this item in the list
    * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
        super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
    }

    public get internalValue(): LicenseAssetGroupConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._usageDimension !== undefined) {
            hasAnyValues = true;
            internalValueResult.usageDimension = this._usageDimension;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: LicenseAssetGroupConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._usageDimension = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._usageDimension = value.usageDimension;
        }
    }

    // usage_dimension - computed: true, optional: true, required: false
    private _usageDimension?: string; 
    public get usageDimension() {
        return this.getStringAttribute('usage_dimension');
    }
    public set usageDimension(value: string) {
        this._usageDimension = value;
    }
    public resetUsageDimension() {
        this._usageDimension = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get usageDimensionInput() {
        return this._usageDimension;
    }
}

export class LicenseAssetGroupConfigurationPropertyList extends cdktn.ComplexList {
    public internalValue? : LicenseAssetGroupConfigurationProperty[] | cdktn.IResolvable

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
    */
    constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
        super(terraformResource, terraformAttribute, wrapsSet);
    }

    /**
    * @param index the index of the item to return
    */
    public get(index: number): LicenseAssetGroupConfigurationPropertyOutputReference {
        return new LicenseAssetGroupConfigurationPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface LicenseAssetGroupPropertyProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/licensemanager_license_asset_group#key CcLicenseAssetGroup#key}
    */
    readonly key?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/licensemanager_license_asset_group#value CcLicenseAssetGroup#value}
    */
    readonly value?: string;
}
export class LicenseAssetGroupPropertyPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    * @param complexObjectIndex the index of this item in the list
    * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
        super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
    }

    public get internalValue(): LicenseAssetGroupPropertyProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._key !== undefined) {
            hasAnyValues = true;
            internalValueResult.key = this._key;
        }
        if (this._value !== undefined) {
            hasAnyValues = true;
            internalValueResult.value = this._value;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: LicenseAssetGroupPropertyProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._key = undefined;
            this._value = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._key = value.key;
            this._value = value.value;
        }
    }

    // key - computed: true, optional: true, required: false
    private _key?: string; 
    public get key() {
        return this.getStringAttribute('key');
    }
    public set key(value: string) {
        this._key = value;
    }
    public resetKey() {
        this._key = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get keyInput() {
        return this._key;
    }

    // value - computed: true, optional: true, required: false
    private _value?: string; 
    public get value() {
        return this.getStringAttribute('value');
    }
    public set value(value: string) {
        this._value = value;
    }
    public resetValue() {
        this._value = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get valueInput() {
        return this._value;
    }
}

export class LicenseAssetGroupPropertyPropertyList extends cdktn.ComplexList {
    public internalValue? : LicenseAssetGroupPropertyProperty[] | cdktn.IResolvable

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
    */
    constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
        super(terraformResource, terraformAttribute, wrapsSet);
    }

    /**
    * @param index the index of the item to return
    */
    public get(index: number): LicenseAssetGroupPropertyPropertyOutputReference {
        return new LicenseAssetGroupPropertyPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface TagProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/licensemanager_license_asset_group#key CcLicenseAssetGroup#key}
    */
    readonly key?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/licensemanager_license_asset_group#value CcLicenseAssetGroup#value}
    */
    readonly value?: string;
}
export class TagPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    * @param complexObjectIndex the index of this item in the list
    * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
        super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
    }

    public get internalValue(): TagProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._key !== undefined) {
            hasAnyValues = true;
            internalValueResult.key = this._key;
        }
        if (this._value !== undefined) {
            hasAnyValues = true;
            internalValueResult.value = this._value;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TagProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._key = undefined;
            this._value = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._key = value.key;
            this._value = value.value;
        }
    }

    // key - computed: true, optional: true, required: false
    private _key?: string; 
    public get key() {
        return this.getStringAttribute('key');
    }
    public set key(value: string) {
        this._key = value;
    }
    public resetKey() {
        this._key = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get keyInput() {
        return this._key;
    }

    // value - computed: true, optional: true, required: false
    private _value?: string; 
    public get value() {
        return this.getStringAttribute('value');
    }
    public set value(value: string) {
        this._value = value;
    }
    public resetValue() {
        this._value = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get valueInput() {
        return this._value;
    }
}

export class TagPropertyList extends cdktn.ComplexList {
    public internalValue? : TagProperty[] | cdktn.IResolvable

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
    */
    constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
        super(terraformResource, terraformAttribute, wrapsSet);
    }

    /**
    * @param index the index of the item to return
    */
    public get(index: number): TagPropertyOutputReference {
        return new TagPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
}

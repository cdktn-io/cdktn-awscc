// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcFcaPolicyProps extends cdktn.TerraformMetaArguments {
    /**
    * The description of the FCA policy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#description CcFcaPolicy#description}
    */
    readonly description?: string;
    /**
    * The FCA policy document for EC2 instance cost allocation.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#instance_fca_policy_document CcFcaPolicy#instance_fca_policy_document}
    */
    readonly instanceFcaPolicyDocument?: CcFcaPolicy.InstanceFcaPolicyDocumentProperty;
    /**
    * The FCA policy document for NAT gateway cost allocation.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#nat_fca_policy_document CcFcaPolicy#nat_fca_policy_document}
    */
    readonly natFcaPolicyDocument?: CcFcaPolicy.NatFcaPolicyDocumentProperty;
    /**
    * The type of network resource the FCA policy applies to.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#network_resource_type CcFcaPolicy#network_resource_type}
    */
    readonly networkResourceType: string;
    /**
    * The FCA policy document for VPC peering connection cost allocation.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#pcx_fca_policy_document CcFcaPolicy#pcx_fca_policy_document}
    */
    readonly pcxFcaPolicyDocument?: CcFcaPolicy.PcxFcaPolicyDocumentProperty;
    /**
    * Indicates whether show-back reporting is enabled for the FCA policy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#show_back_enabled CcFcaPolicy#show_back_enabled}
    */
    readonly showBackEnabled?: boolean | cdktn.IResolvable;
    /**
    * The tags for the FCA policy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#tags CcFcaPolicy#tags}
    */
    readonly tags?: CcFcaPolicy.TagsProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy awscc_ec2_fca_policy}
*/
export class CcFcaPolicy extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_ec2_fca_policy";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcFcaPolicy resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcFcaPolicy to import
    * @param importFromId The id of the existing CcFcaPolicy that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcFcaPolicy to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_ec2_fca_policy", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcFcaPolicy { return cfnRuntime.fromCfn(CcFcaPolicy, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy awscc_ec2_fca_policy} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcFcaPolicyProps
    */
    public constructor(scope: Construct, id: string, config: CcFcaPolicyProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_ec2_fca_policy',
            terraformGeneratorMetadata: {
                providerName: 'awscc',
                providerVersion: '1.112.0'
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
    public _hydrate(config: CcFcaPolicyProps) {
        if (config.description !== undefined) { this._description = config.description; }
        if (config.instanceFcaPolicyDocument !== undefined) { this._instanceFcaPolicyDocument.internalValue = config.instanceFcaPolicyDocument; }
        if (config.natFcaPolicyDocument !== undefined) { this._natFcaPolicyDocument.internalValue = config.natFcaPolicyDocument; }
        if (config.networkResourceType !== undefined) { this._networkResourceType = config.networkResourceType; }
        if (config.pcxFcaPolicyDocument !== undefined) { this._pcxFcaPolicyDocument.internalValue = config.pcxFcaPolicyDocument; }
        if (config.showBackEnabled !== undefined) { this._showBackEnabled = config.showBackEnabled; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // arn - computed: true, optional: false, required: false
    public get arn() {
        return this.getStringAttribute('arn');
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

    // fca_policy_id - computed: true, optional: false, required: false
    public get fcaPolicyId() {
        return this.getStringAttribute('fca_policy_id');
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // instance_fca_policy_document - computed: true, optional: true, required: false
    private _instanceFcaPolicyDocument = new CcFcaPolicy.InstanceFcaPolicyDocumentPropertyOutputReference(this, "instance_fca_policy_document");
    public get instanceFcaPolicyDocument() {
        return this._instanceFcaPolicyDocument;
    }
    public putInstanceFcaPolicyDocument(value: CcFcaPolicy.InstanceFcaPolicyDocumentProperty) {
        this._instanceFcaPolicyDocument.internalValue = value;
    }
    public resetInstanceFcaPolicyDocument() {
        this._instanceFcaPolicyDocument.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get instanceFcaPolicyDocumentInput() {
        return this._instanceFcaPolicyDocument.internalValue;
    }

    // latest_version - computed: true, optional: false, required: false
    public get latestVersion() {
        return this.getNumberAttribute('latest_version');
    }

    // nat_fca_policy_document - computed: true, optional: true, required: false
    private _natFcaPolicyDocument = new CcFcaPolicy.NatFcaPolicyDocumentPropertyOutputReference(this, "nat_fca_policy_document");
    public get natFcaPolicyDocument() {
        return this._natFcaPolicyDocument;
    }
    public putNatFcaPolicyDocument(value: CcFcaPolicy.NatFcaPolicyDocumentProperty) {
        this._natFcaPolicyDocument.internalValue = value;
    }
    public resetNatFcaPolicyDocument() {
        this._natFcaPolicyDocument.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get natFcaPolicyDocumentInput() {
        return this._natFcaPolicyDocument.internalValue;
    }

    // network_resource_type - computed: false, optional: false, required: true
    private _networkResourceType?: string; 
    public get networkResourceType() {
        return this.getStringAttribute('network_resource_type');
    }
    public set networkResourceType(value: string) {
        this._networkResourceType = value;
    }
    // Temporarily expose input value. Use with caution.
    public get networkResourceTypeInput() {
        return this._networkResourceType;
    }

    // owner_account - computed: true, optional: false, required: false
    public get ownerAccount() {
        return this.getStringAttribute('owner_account');
    }

    // pcx_fca_policy_document - computed: true, optional: true, required: false
    private _pcxFcaPolicyDocument = new CcFcaPolicy.PcxFcaPolicyDocumentPropertyOutputReference(this, "pcx_fca_policy_document");
    public get pcxFcaPolicyDocument() {
        return this._pcxFcaPolicyDocument;
    }
    public putPcxFcaPolicyDocument(value: CcFcaPolicy.PcxFcaPolicyDocumentProperty) {
        this._pcxFcaPolicyDocument.internalValue = value;
    }
    public resetPcxFcaPolicyDocument() {
        this._pcxFcaPolicyDocument.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get pcxFcaPolicyDocumentInput() {
        return this._pcxFcaPolicyDocument.internalValue;
    }

    // policy_created_at - computed: true, optional: false, required: false
    public get policyCreatedAt() {
        return this.getStringAttribute('policy_created_at');
    }

    // show_back_enabled - computed: true, optional: true, required: false
    private _showBackEnabled?: boolean | cdktn.IResolvable; 
    public get showBackEnabled() {
        return this.getBooleanAttribute('show_back_enabled');
    }
    public set showBackEnabled(value: boolean | cdktn.IResolvable) {
        this._showBackEnabled = value;
    }
    public resetShowBackEnabled() {
        this._showBackEnabled = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get showBackEnabledInput() {
        return this._showBackEnabled;
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcFcaPolicy.TagsPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcFcaPolicy.TagsProperty[] | cdktn.IResolvable) {
        this._tags.internalValue = value;
    }
    public resetTags() {
        this._tags.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags.internalValue;
    }

    // version_expected_effective_at - computed: true, optional: false, required: false
    public get versionExpectedEffectiveAt() {
        return this.getStringAttribute('version_expected_effective_at');
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            description: cdktn.stringToTerraform(this._description),
            instance_fca_policy_document: ccFcaPolicyInstanceFcaPolicyDocumentPropertyToTerraform(this._instanceFcaPolicyDocument.internalValue),
            nat_fca_policy_document: ccFcaPolicyNatFcaPolicyDocumentPropertyToTerraform(this._natFcaPolicyDocument.internalValue),
            network_resource_type: cdktn.stringToTerraform(this._networkResourceType),
            pcx_fca_policy_document: ccFcaPolicyPcxFcaPolicyDocumentPropertyToTerraform(this._pcxFcaPolicyDocument.internalValue),
            show_back_enabled: cdktn.booleanToTerraform(this._showBackEnabled),
            tags: cdktn.listMapper(ccFcaPolicyTagsPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            description: {
                value: cdktn.stringToHclTerraform(this._description),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            instance_fca_policy_document: {
                value: ccFcaPolicyInstanceFcaPolicyDocumentPropertyToHclTerraform(this._instanceFcaPolicyDocument.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcFcaPolicy.InstanceFcaPolicyDocumentProperty",
            },
            nat_fca_policy_document: {
                value: ccFcaPolicyNatFcaPolicyDocumentPropertyToHclTerraform(this._natFcaPolicyDocument.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcFcaPolicy.NatFcaPolicyDocumentProperty",
            },
            network_resource_type: {
                value: cdktn.stringToHclTerraform(this._networkResourceType),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            pcx_fca_policy_document: {
                value: ccFcaPolicyPcxFcaPolicyDocumentPropertyToHclTerraform(this._pcxFcaPolicyDocument.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcFcaPolicy.PcxFcaPolicyDocumentProperty",
            },
            show_back_enabled: {
                value: cdktn.booleanToHclTerraform(this._showBackEnabled),
                isBlock: false,
                type: "simple",
                storageClassType: "boolean",
            },
            tags: {
                value: cdktn.listMapperHcl(ccFcaPolicyTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcFcaPolicy.TagsPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccFcaPolicyInstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyToTerraform(struct?: CcFcaPolicy.InstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cidr_label: cdktn.stringToTerraform(struct!.cidrLabel),
        cidr_range: cdktn.stringToTerraform(struct!.cidrRange),
    }
}


export function ccFcaPolicyInstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyToHclTerraform(struct?: CcFcaPolicy.InstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cidr_label: {
            value: cdktn.stringToHclTerraform(struct!.cidrLabel),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        cidr_range: {
            value: cdktn.stringToHclTerraform(struct!.cidrRange),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccFcaPolicyInstanceFcaPolicyDocumentCidrRangeSpecificationsPropertyToTerraform(struct?: CcFcaPolicy.InstanceFcaPolicyDocumentCidrRangeSpecificationsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        prefixes: cdktn.listMapper(ccFcaPolicyInstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyToTerraform, false)(struct!.prefixes),
        prefixes_type: cdktn.stringToTerraform(struct!.prefixesType),
    }
}


export function ccFcaPolicyInstanceFcaPolicyDocumentCidrRangeSpecificationsPropertyToHclTerraform(struct?: CcFcaPolicy.InstanceFcaPolicyDocumentCidrRangeSpecificationsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        prefixes: {
            value: cdktn.listMapperHcl(ccFcaPolicyInstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyToHclTerraform, false)(struct!.prefixes),
            isBlock: true,
            type: "list",
            storageClassType: "InstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyList",
        },
        prefixes_type: {
            value: cdktn.stringToHclTerraform(struct!.prefixesType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccFcaPolicyInstanceFcaPolicyDocumentPropertyToTerraform(struct?: CcFcaPolicy.InstanceFcaPolicyDocumentProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cidr_range_specifications: ccFcaPolicyInstanceFcaPolicyDocumentCidrRangeSpecificationsPropertyToTerraform(struct!.cidrRangeSpecifications),
        dimensions: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.dimensions),
        reporting_granularity: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.reportingGranularity),
    }
}


export function ccFcaPolicyInstanceFcaPolicyDocumentPropertyToHclTerraform(struct?: CcFcaPolicy.InstanceFcaPolicyDocumentProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cidr_range_specifications: {
            value: ccFcaPolicyInstanceFcaPolicyDocumentCidrRangeSpecificationsPropertyToHclTerraform(struct!.cidrRangeSpecifications),
            isBlock: true,
            type: "struct",
            storageClassType: "InstanceFcaPolicyDocumentCidrRangeSpecificationsProperty",
        },
        dimensions: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.dimensions),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        reporting_granularity: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.reportingGranularity),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccFcaPolicyNatFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyToTerraform(struct?: CcFcaPolicy.NatFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cidr_label: cdktn.stringToTerraform(struct!.cidrLabel),
        cidr_range: cdktn.stringToTerraform(struct!.cidrRange),
    }
}


export function ccFcaPolicyNatFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyToHclTerraform(struct?: CcFcaPolicy.NatFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cidr_label: {
            value: cdktn.stringToHclTerraform(struct!.cidrLabel),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        cidr_range: {
            value: cdktn.stringToHclTerraform(struct!.cidrRange),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccFcaPolicyNatFcaPolicyDocumentCidrRangeSpecificationsPropertyToTerraform(struct?: CcFcaPolicy.NatFcaPolicyDocumentCidrRangeSpecificationsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        prefixes: cdktn.listMapper(ccFcaPolicyNatFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyToTerraform, false)(struct!.prefixes),
        prefixes_type: cdktn.stringToTerraform(struct!.prefixesType),
    }
}


export function ccFcaPolicyNatFcaPolicyDocumentCidrRangeSpecificationsPropertyToHclTerraform(struct?: CcFcaPolicy.NatFcaPolicyDocumentCidrRangeSpecificationsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        prefixes: {
            value: cdktn.listMapperHcl(ccFcaPolicyNatFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyToHclTerraform, false)(struct!.prefixes),
            isBlock: true,
            type: "list",
            storageClassType: "NatFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyList",
        },
        prefixes_type: {
            value: cdktn.stringToHclTerraform(struct!.prefixesType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccFcaPolicyNatFcaPolicyDocumentPropertyToTerraform(struct?: CcFcaPolicy.NatFcaPolicyDocumentProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cidr_range_specifications: ccFcaPolicyNatFcaPolicyDocumentCidrRangeSpecificationsPropertyToTerraform(struct!.cidrRangeSpecifications),
        dimensions: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.dimensions),
        reporting_granularity: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.reportingGranularity),
    }
}


export function ccFcaPolicyNatFcaPolicyDocumentPropertyToHclTerraform(struct?: CcFcaPolicy.NatFcaPolicyDocumentProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cidr_range_specifications: {
            value: ccFcaPolicyNatFcaPolicyDocumentCidrRangeSpecificationsPropertyToHclTerraform(struct!.cidrRangeSpecifications),
            isBlock: true,
            type: "struct",
            storageClassType: "NatFcaPolicyDocumentCidrRangeSpecificationsProperty",
        },
        dimensions: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.dimensions),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        reporting_granularity: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.reportingGranularity),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccFcaPolicyPcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyToTerraform(struct?: CcFcaPolicy.PcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cidr_label: cdktn.stringToTerraform(struct!.cidrLabel),
        cidr_range: cdktn.stringToTerraform(struct!.cidrRange),
    }
}


export function ccFcaPolicyPcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyToHclTerraform(struct?: CcFcaPolicy.PcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cidr_label: {
            value: cdktn.stringToHclTerraform(struct!.cidrLabel),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        cidr_range: {
            value: cdktn.stringToHclTerraform(struct!.cidrRange),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccFcaPolicyPcxFcaPolicyDocumentCidrRangeSpecificationsPropertyToTerraform(struct?: CcFcaPolicy.PcxFcaPolicyDocumentCidrRangeSpecificationsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        prefixes: cdktn.listMapper(ccFcaPolicyPcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyToTerraform, false)(struct!.prefixes),
        prefixes_type: cdktn.stringToTerraform(struct!.prefixesType),
    }
}


export function ccFcaPolicyPcxFcaPolicyDocumentCidrRangeSpecificationsPropertyToHclTerraform(struct?: CcFcaPolicy.PcxFcaPolicyDocumentCidrRangeSpecificationsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        prefixes: {
            value: cdktn.listMapperHcl(ccFcaPolicyPcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyToHclTerraform, false)(struct!.prefixes),
            isBlock: true,
            type: "list",
            storageClassType: "PcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyList",
        },
        prefixes_type: {
            value: cdktn.stringToHclTerraform(struct!.prefixesType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccFcaPolicyPcxFcaPolicyDocumentPropertyToTerraform(struct?: CcFcaPolicy.PcxFcaPolicyDocumentProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cidr_range_specifications: ccFcaPolicyPcxFcaPolicyDocumentCidrRangeSpecificationsPropertyToTerraform(struct!.cidrRangeSpecifications),
        dimensions: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.dimensions),
        reporting_granularity: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.reportingGranularity),
    }
}


export function ccFcaPolicyPcxFcaPolicyDocumentPropertyToHclTerraform(struct?: CcFcaPolicy.PcxFcaPolicyDocumentProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cidr_range_specifications: {
            value: ccFcaPolicyPcxFcaPolicyDocumentCidrRangeSpecificationsPropertyToHclTerraform(struct!.cidrRangeSpecifications),
            isBlock: true,
            type: "struct",
            storageClassType: "PcxFcaPolicyDocumentCidrRangeSpecificationsProperty",
        },
        dimensions: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.dimensions),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        reporting_granularity: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.reportingGranularity),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccFcaPolicyTagsPropertyToTerraform(struct?: CcFcaPolicy.TagsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccFcaPolicyTagsPropertyToHclTerraform(struct?: CcFcaPolicy.TagsProperty | cdktn.IResolvable): any {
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


export namespace CcFcaPolicy {
export interface InstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty {
    /**
    * The label for the CIDR range.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#cidr_label CcFcaPolicy#cidr_label}
    */
    readonly cidrLabel?: string;
    /**
    * The CIDR range.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#cidr_range CcFcaPolicy#cidr_range}
    */
    readonly cidrRange?: string;
}
export class InstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): InstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cidrLabel !== undefined) {
            hasAnyValues = true;
            internalValueResult.cidrLabel = this._cidrLabel;
        }
        if (this._cidrRange !== undefined) {
            hasAnyValues = true;
            internalValueResult.cidrRange = this._cidrRange;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cidrLabel = undefined;
            this._cidrRange = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cidrLabel = value.cidrLabel;
            this._cidrRange = value.cidrRange;
        }
    }

    // cidr_label - computed: true, optional: true, required: false
    private _cidrLabel?: string; 
    public get cidrLabel() {
        return this.getStringAttribute('cidr_label');
    }
    public set cidrLabel(value: string) {
        this._cidrLabel = value;
    }
    public resetCidrLabel() {
        this._cidrLabel = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cidrLabelInput() {
        return this._cidrLabel;
    }

    // cidr_range - computed: true, optional: true, required: false
    private _cidrRange?: string; 
    public get cidrRange() {
        return this.getStringAttribute('cidr_range');
    }
    public set cidrRange(value: string) {
        this._cidrRange = value;
    }
    public resetCidrRange() {
        this._cidrRange = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cidrRangeInput() {
        return this._cidrRange;
    }
}

export class InstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyList extends cdktn.ComplexList {
    public internalValue? : InstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty[] | cdktn.IResolvable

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
    public get(index: number): InstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyOutputReference {
        return new InstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface InstanceFcaPolicyDocumentCidrRangeSpecificationsProperty {
    /**
    * The CIDR range to label mappings.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#prefixes CcFcaPolicy#prefixes}
    */
    readonly prefixes?: InstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty[] | cdktn.IResolvable;
    /**
    * The type of prefixes the mappings apply to.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#prefixes_type CcFcaPolicy#prefixes_type}
    */
    readonly prefixesType?: string;
}
export class InstanceFcaPolicyDocumentCidrRangeSpecificationsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InstanceFcaPolicyDocumentCidrRangeSpecificationsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._prefixes?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.prefixes = this._prefixes?.internalValue;
        }
        if (this._prefixesType !== undefined) {
            hasAnyValues = true;
            internalValueResult.prefixesType = this._prefixesType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InstanceFcaPolicyDocumentCidrRangeSpecificationsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._prefixes.internalValue = undefined;
            this._prefixesType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._prefixes.internalValue = value.prefixes;
            this._prefixesType = value.prefixesType;
        }
    }

    // prefixes - computed: true, optional: true, required: false
    private _prefixes = new InstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyList(this, "prefixes", false);
    public get prefixes() {
        return this._prefixes;
    }
    public putPrefixes(value: InstanceFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty[] | cdktn.IResolvable) {
        this._prefixes.internalValue = value;
    }
    public resetPrefixes() {
        this._prefixes.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get prefixesInput() {
        return this._prefixes.internalValue;
    }

    // prefixes_type - computed: true, optional: true, required: false
    private _prefixesType?: string; 
    public get prefixesType() {
        return this.getStringAttribute('prefixes_type');
    }
    public set prefixesType(value: string) {
        this._prefixesType = value;
    }
    public resetPrefixesType() {
        this._prefixesType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get prefixesTypeInput() {
        return this._prefixesType;
    }
}
export interface InstanceFcaPolicyDocumentProperty {
    /**
    * CIDR range specifications, used when the reporting granularity is 'cidr'.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#cidr_range_specifications CcFcaPolicy#cidr_range_specifications}
    */
    readonly cidrRangeSpecifications?: InstanceFcaPolicyDocumentCidrRangeSpecificationsProperty;
    /**
    * The cost dimensions to allocate.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#dimensions CcFcaPolicy#dimensions}
    */
    readonly dimensions?: string[];
    /**
    * The granularity at which costs are reported. Contains exactly one value.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#reporting_granularity CcFcaPolicy#reporting_granularity}
    */
    readonly reportingGranularity?: string[];
}
export class InstanceFcaPolicyDocumentPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InstanceFcaPolicyDocumentProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cidrRangeSpecifications?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.cidrRangeSpecifications = this._cidrRangeSpecifications?.internalValue;
        }
        if (this._dimensions !== undefined) {
            hasAnyValues = true;
            internalValueResult.dimensions = this._dimensions;
        }
        if (this._reportingGranularity !== undefined) {
            hasAnyValues = true;
            internalValueResult.reportingGranularity = this._reportingGranularity;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InstanceFcaPolicyDocumentProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cidrRangeSpecifications.internalValue = undefined;
            this._dimensions = undefined;
            this._reportingGranularity = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cidrRangeSpecifications.internalValue = value.cidrRangeSpecifications;
            this._dimensions = value.dimensions;
            this._reportingGranularity = value.reportingGranularity;
        }
    }

    // cidr_range_specifications - computed: true, optional: true, required: false
    private _cidrRangeSpecifications = new InstanceFcaPolicyDocumentCidrRangeSpecificationsPropertyOutputReference(this, "cidr_range_specifications");
    public get cidrRangeSpecifications() {
        return this._cidrRangeSpecifications;
    }
    public putCidrRangeSpecifications(value: InstanceFcaPolicyDocumentCidrRangeSpecificationsProperty) {
        this._cidrRangeSpecifications.internalValue = value;
    }
    public resetCidrRangeSpecifications() {
        this._cidrRangeSpecifications.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cidrRangeSpecificationsInput() {
        return this._cidrRangeSpecifications.internalValue;
    }

    // dimensions - computed: true, optional: true, required: false
    private _dimensions?: string[]; 
    public get dimensions() {
        return this.getListAttribute('dimensions');
    }
    public set dimensions(value: string[]) {
        this._dimensions = value;
    }
    public resetDimensions() {
        this._dimensions = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dimensionsInput() {
        return this._dimensions;
    }

    // reporting_granularity - computed: true, optional: true, required: false
    private _reportingGranularity?: string[]; 
    public get reportingGranularity() {
        return this.getListAttribute('reporting_granularity');
    }
    public set reportingGranularity(value: string[]) {
        this._reportingGranularity = value;
    }
    public resetReportingGranularity() {
        this._reportingGranularity = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get reportingGranularityInput() {
        return this._reportingGranularity;
    }
}
export interface NatFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty {
    /**
    * The label for the CIDR range.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#cidr_label CcFcaPolicy#cidr_label}
    */
    readonly cidrLabel?: string;
    /**
    * The CIDR range.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#cidr_range CcFcaPolicy#cidr_range}
    */
    readonly cidrRange?: string;
}
export class NatFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): NatFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cidrLabel !== undefined) {
            hasAnyValues = true;
            internalValueResult.cidrLabel = this._cidrLabel;
        }
        if (this._cidrRange !== undefined) {
            hasAnyValues = true;
            internalValueResult.cidrRange = this._cidrRange;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: NatFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cidrLabel = undefined;
            this._cidrRange = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cidrLabel = value.cidrLabel;
            this._cidrRange = value.cidrRange;
        }
    }

    // cidr_label - computed: true, optional: true, required: false
    private _cidrLabel?: string; 
    public get cidrLabel() {
        return this.getStringAttribute('cidr_label');
    }
    public set cidrLabel(value: string) {
        this._cidrLabel = value;
    }
    public resetCidrLabel() {
        this._cidrLabel = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cidrLabelInput() {
        return this._cidrLabel;
    }

    // cidr_range - computed: true, optional: true, required: false
    private _cidrRange?: string; 
    public get cidrRange() {
        return this.getStringAttribute('cidr_range');
    }
    public set cidrRange(value: string) {
        this._cidrRange = value;
    }
    public resetCidrRange() {
        this._cidrRange = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cidrRangeInput() {
        return this._cidrRange;
    }
}

export class NatFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyList extends cdktn.ComplexList {
    public internalValue? : NatFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty[] | cdktn.IResolvable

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
    public get(index: number): NatFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyOutputReference {
        return new NatFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface NatFcaPolicyDocumentCidrRangeSpecificationsProperty {
    /**
    * The CIDR range to label mappings.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#prefixes CcFcaPolicy#prefixes}
    */
    readonly prefixes?: NatFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty[] | cdktn.IResolvable;
    /**
    * The type of prefixes the mappings apply to.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#prefixes_type CcFcaPolicy#prefixes_type}
    */
    readonly prefixesType?: string;
}
export class NatFcaPolicyDocumentCidrRangeSpecificationsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): NatFcaPolicyDocumentCidrRangeSpecificationsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._prefixes?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.prefixes = this._prefixes?.internalValue;
        }
        if (this._prefixesType !== undefined) {
            hasAnyValues = true;
            internalValueResult.prefixesType = this._prefixesType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: NatFcaPolicyDocumentCidrRangeSpecificationsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._prefixes.internalValue = undefined;
            this._prefixesType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._prefixes.internalValue = value.prefixes;
            this._prefixesType = value.prefixesType;
        }
    }

    // prefixes - computed: true, optional: true, required: false
    private _prefixes = new NatFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyList(this, "prefixes", false);
    public get prefixes() {
        return this._prefixes;
    }
    public putPrefixes(value: NatFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty[] | cdktn.IResolvable) {
        this._prefixes.internalValue = value;
    }
    public resetPrefixes() {
        this._prefixes.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get prefixesInput() {
        return this._prefixes.internalValue;
    }

    // prefixes_type - computed: true, optional: true, required: false
    private _prefixesType?: string; 
    public get prefixesType() {
        return this.getStringAttribute('prefixes_type');
    }
    public set prefixesType(value: string) {
        this._prefixesType = value;
    }
    public resetPrefixesType() {
        this._prefixesType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get prefixesTypeInput() {
        return this._prefixesType;
    }
}
export interface NatFcaPolicyDocumentProperty {
    /**
    * CIDR range specifications, used when the reporting granularity is 'cidr'.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#cidr_range_specifications CcFcaPolicy#cidr_range_specifications}
    */
    readonly cidrRangeSpecifications?: NatFcaPolicyDocumentCidrRangeSpecificationsProperty;
    /**
    * The cost dimensions to allocate.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#dimensions CcFcaPolicy#dimensions}
    */
    readonly dimensions?: string[];
    /**
    * The granularity at which costs are reported. Contains exactly one value.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#reporting_granularity CcFcaPolicy#reporting_granularity}
    */
    readonly reportingGranularity?: string[];
}
export class NatFcaPolicyDocumentPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): NatFcaPolicyDocumentProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cidrRangeSpecifications?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.cidrRangeSpecifications = this._cidrRangeSpecifications?.internalValue;
        }
        if (this._dimensions !== undefined) {
            hasAnyValues = true;
            internalValueResult.dimensions = this._dimensions;
        }
        if (this._reportingGranularity !== undefined) {
            hasAnyValues = true;
            internalValueResult.reportingGranularity = this._reportingGranularity;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: NatFcaPolicyDocumentProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cidrRangeSpecifications.internalValue = undefined;
            this._dimensions = undefined;
            this._reportingGranularity = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cidrRangeSpecifications.internalValue = value.cidrRangeSpecifications;
            this._dimensions = value.dimensions;
            this._reportingGranularity = value.reportingGranularity;
        }
    }

    // cidr_range_specifications - computed: true, optional: true, required: false
    private _cidrRangeSpecifications = new NatFcaPolicyDocumentCidrRangeSpecificationsPropertyOutputReference(this, "cidr_range_specifications");
    public get cidrRangeSpecifications() {
        return this._cidrRangeSpecifications;
    }
    public putCidrRangeSpecifications(value: NatFcaPolicyDocumentCidrRangeSpecificationsProperty) {
        this._cidrRangeSpecifications.internalValue = value;
    }
    public resetCidrRangeSpecifications() {
        this._cidrRangeSpecifications.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cidrRangeSpecificationsInput() {
        return this._cidrRangeSpecifications.internalValue;
    }

    // dimensions - computed: true, optional: true, required: false
    private _dimensions?: string[]; 
    public get dimensions() {
        return this.getListAttribute('dimensions');
    }
    public set dimensions(value: string[]) {
        this._dimensions = value;
    }
    public resetDimensions() {
        this._dimensions = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dimensionsInput() {
        return this._dimensions;
    }

    // reporting_granularity - computed: true, optional: true, required: false
    private _reportingGranularity?: string[]; 
    public get reportingGranularity() {
        return this.getListAttribute('reporting_granularity');
    }
    public set reportingGranularity(value: string[]) {
        this._reportingGranularity = value;
    }
    public resetReportingGranularity() {
        this._reportingGranularity = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get reportingGranularityInput() {
        return this._reportingGranularity;
    }
}
export interface PcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty {
    /**
    * The label for the CIDR range.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#cidr_label CcFcaPolicy#cidr_label}
    */
    readonly cidrLabel?: string;
    /**
    * The CIDR range.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#cidr_range CcFcaPolicy#cidr_range}
    */
    readonly cidrRange?: string;
}
export class PcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): PcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cidrLabel !== undefined) {
            hasAnyValues = true;
            internalValueResult.cidrLabel = this._cidrLabel;
        }
        if (this._cidrRange !== undefined) {
            hasAnyValues = true;
            internalValueResult.cidrRange = this._cidrRange;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cidrLabel = undefined;
            this._cidrRange = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cidrLabel = value.cidrLabel;
            this._cidrRange = value.cidrRange;
        }
    }

    // cidr_label - computed: true, optional: true, required: false
    private _cidrLabel?: string; 
    public get cidrLabel() {
        return this.getStringAttribute('cidr_label');
    }
    public set cidrLabel(value: string) {
        this._cidrLabel = value;
    }
    public resetCidrLabel() {
        this._cidrLabel = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cidrLabelInput() {
        return this._cidrLabel;
    }

    // cidr_range - computed: true, optional: true, required: false
    private _cidrRange?: string; 
    public get cidrRange() {
        return this.getStringAttribute('cidr_range');
    }
    public set cidrRange(value: string) {
        this._cidrRange = value;
    }
    public resetCidrRange() {
        this._cidrRange = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cidrRangeInput() {
        return this._cidrRange;
    }
}

export class PcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyList extends cdktn.ComplexList {
    public internalValue? : PcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty[] | cdktn.IResolvable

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
    public get(index: number): PcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyOutputReference {
        return new PcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface PcxFcaPolicyDocumentCidrRangeSpecificationsProperty {
    /**
    * The CIDR range to label mappings.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#prefixes CcFcaPolicy#prefixes}
    */
    readonly prefixes?: PcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty[] | cdktn.IResolvable;
    /**
    * The type of prefixes the mappings apply to.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#prefixes_type CcFcaPolicy#prefixes_type}
    */
    readonly prefixesType?: string;
}
export class PcxFcaPolicyDocumentCidrRangeSpecificationsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PcxFcaPolicyDocumentCidrRangeSpecificationsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._prefixes?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.prefixes = this._prefixes?.internalValue;
        }
        if (this._prefixesType !== undefined) {
            hasAnyValues = true;
            internalValueResult.prefixesType = this._prefixesType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PcxFcaPolicyDocumentCidrRangeSpecificationsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._prefixes.internalValue = undefined;
            this._prefixesType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._prefixes.internalValue = value.prefixes;
            this._prefixesType = value.prefixesType;
        }
    }

    // prefixes - computed: true, optional: true, required: false
    private _prefixes = new PcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesPropertyList(this, "prefixes", false);
    public get prefixes() {
        return this._prefixes;
    }
    public putPrefixes(value: PcxFcaPolicyDocumentCidrRangeSpecificationsPrefixesProperty[] | cdktn.IResolvable) {
        this._prefixes.internalValue = value;
    }
    public resetPrefixes() {
        this._prefixes.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get prefixesInput() {
        return this._prefixes.internalValue;
    }

    // prefixes_type - computed: true, optional: true, required: false
    private _prefixesType?: string; 
    public get prefixesType() {
        return this.getStringAttribute('prefixes_type');
    }
    public set prefixesType(value: string) {
        this._prefixesType = value;
    }
    public resetPrefixesType() {
        this._prefixesType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get prefixesTypeInput() {
        return this._prefixesType;
    }
}
export interface PcxFcaPolicyDocumentProperty {
    /**
    * CIDR range specifications, used when the reporting granularity is 'cidr'.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#cidr_range_specifications CcFcaPolicy#cidr_range_specifications}
    */
    readonly cidrRangeSpecifications?: PcxFcaPolicyDocumentCidrRangeSpecificationsProperty;
    /**
    * The cost dimensions to allocate.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#dimensions CcFcaPolicy#dimensions}
    */
    readonly dimensions?: string[];
    /**
    * The granularity at which costs are reported. Contains exactly one value.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#reporting_granularity CcFcaPolicy#reporting_granularity}
    */
    readonly reportingGranularity?: string[];
}
export class PcxFcaPolicyDocumentPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PcxFcaPolicyDocumentProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cidrRangeSpecifications?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.cidrRangeSpecifications = this._cidrRangeSpecifications?.internalValue;
        }
        if (this._dimensions !== undefined) {
            hasAnyValues = true;
            internalValueResult.dimensions = this._dimensions;
        }
        if (this._reportingGranularity !== undefined) {
            hasAnyValues = true;
            internalValueResult.reportingGranularity = this._reportingGranularity;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PcxFcaPolicyDocumentProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cidrRangeSpecifications.internalValue = undefined;
            this._dimensions = undefined;
            this._reportingGranularity = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cidrRangeSpecifications.internalValue = value.cidrRangeSpecifications;
            this._dimensions = value.dimensions;
            this._reportingGranularity = value.reportingGranularity;
        }
    }

    // cidr_range_specifications - computed: true, optional: true, required: false
    private _cidrRangeSpecifications = new PcxFcaPolicyDocumentCidrRangeSpecificationsPropertyOutputReference(this, "cidr_range_specifications");
    public get cidrRangeSpecifications() {
        return this._cidrRangeSpecifications;
    }
    public putCidrRangeSpecifications(value: PcxFcaPolicyDocumentCidrRangeSpecificationsProperty) {
        this._cidrRangeSpecifications.internalValue = value;
    }
    public resetCidrRangeSpecifications() {
        this._cidrRangeSpecifications.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cidrRangeSpecificationsInput() {
        return this._cidrRangeSpecifications.internalValue;
    }

    // dimensions - computed: true, optional: true, required: false
    private _dimensions?: string[]; 
    public get dimensions() {
        return this.getListAttribute('dimensions');
    }
    public set dimensions(value: string[]) {
        this._dimensions = value;
    }
    public resetDimensions() {
        this._dimensions = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dimensionsInput() {
        return this._dimensions;
    }

    // reporting_granularity - computed: true, optional: true, required: false
    private _reportingGranularity?: string[]; 
    public get reportingGranularity() {
        return this.getListAttribute('reporting_granularity');
    }
    public set reportingGranularity(value: string[]) {
        this._reportingGranularity = value;
    }
    public resetReportingGranularity() {
        this._reportingGranularity = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get reportingGranularityInput() {
        return this._reportingGranularity;
    }
}
export interface TagsProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#key CcFcaPolicy#key}
    */
    readonly key?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ec2_fca_policy#value CcFcaPolicy#value}
    */
    readonly value?: string;
}
export class TagsPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): TagsProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: TagsProperty | cdktn.IResolvable | undefined) {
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

export class TagsPropertyList extends cdktn.ComplexList {
    public internalValue? : TagsProperty[] | cdktn.IResolvable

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
    public get(index: number): TagsPropertyOutputReference {
        return new TagsPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
}

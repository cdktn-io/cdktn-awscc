// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcDestinationEndpointProps extends cdktn.TerraformMetaArguments {
    /**
    * The configuration settings for a destination endpoint. This is a union type, so exactly one of its members is set, depending on the type of the destination endpoint.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#configuration CcDestinationEndpoint#configuration}
    */
    readonly configuration: CcDestinationEndpoint.DestinationEndpointConfigurationProperty;
    /**
    * The description of the destination endpoint.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#description CcDestinationEndpoint#description}
    */
    readonly description?: string;
    /**
    * The name of the Amazon Web Services Region in which the destination endpoint is located.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#region_name CcDestinationEndpoint#region_name}
    */
    readonly regionName?: string;
    /**
    * The tags associated with the destination endpoint. Each tag is a key-value pair.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#tags CcDestinationEndpoint#tags}
    */
    readonly tags?: CcDestinationEndpoint.TagProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint awscc_mediaconnect_destination_endpoint}
*/
export class CcDestinationEndpoint extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_mediaconnect_destination_endpoint";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcDestinationEndpoint resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcDestinationEndpoint to import
    * @param importFromId The id of the existing CcDestinationEndpoint that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcDestinationEndpoint to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_mediaconnect_destination_endpoint", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::MediaConnect::DestinationEndpoint",l:[
        {Configuration:"@1",Description:1,RegionName:1,Tags:"[@14]"},
        {RouterInput:"@2",Standard:"@3"},
        {RouterInputArn:1},
        {DestinationNetworkingConfiguration:"@4",DestinationNetworkingType:1,Name:1,Protocol:1,ProtocolConfiguration:"@8"},
        {Public:"@5",Vpc:"@7"},
        {DestinationAllowRules:"[@6]"},
        {Cidr:1},
        {SecurityGroupIds:"[s]",SubnetId:1},
        {Rist:"@9",Rtp:"@10",SrtCaller:"@11",SrtListener:"@13"},
        {DestinationAddress:1,DestinationIngestPort:"n"},
        {DestinationAddress:1,DestinationIngestPort:"n",ForwardErrorCorrectionState:1},
        {EncryptionPassphrase:"@12",MinimumLatencyMilliseconds:"n",SourceListenerPort:"n"},
        {SecretArn:1},
        {DestinationAddress:1,DestinationIngestPort:"n",EncryptionPassphrase:"@12",MinimumLatencyMilliseconds:"n",StreamId:1},
        {Key:1,Value:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcDestinationEndpoint { return cfnRuntime.fromCfn(CcDestinationEndpoint, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint awscc_mediaconnect_destination_endpoint} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcDestinationEndpointProps
    */
    public constructor(scope: Construct, id: string, config: CcDestinationEndpointProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_mediaconnect_destination_endpoint',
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
    public _hydrate(config: CcDestinationEndpointProps) {
        if (config.configuration !== undefined) { this._configuration.internalValue = config.configuration; }
        if (config.description !== undefined) { this._description = config.description; }
        if (config.regionName !== undefined) { this._regionName = config.regionName; }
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

    // associated_resource_details - computed: true, optional: false, required: false
    private _associatedResourceDetails = new CcDestinationEndpoint.AssociatedResourceDetailsPropertyOutputReference(this, "associated_resource_details");
    public get associatedResourceDetails() {
        return this._associatedResourceDetails;
    }

    // availability_zone - computed: true, optional: false, required: false
    public get availabilityZone() {
        return this.getStringAttribute('availability_zone');
    }

    // availability_zone_id - computed: true, optional: false, required: false
    public get availabilityZoneId() {
        return this.getStringAttribute('availability_zone_id');
    }

    // configuration - computed: false, optional: false, required: true
    private _configuration = new CcDestinationEndpoint.DestinationEndpointConfigurationPropertyOutputReference(this, "configuration");
    public get configuration() {
        return this._configuration;
    }
    public putConfiguration(value: CcDestinationEndpoint.DestinationEndpointConfigurationProperty) {
        this._configuration.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get configurationInput() {
        return this._configuration.internalValue;
    }

    // connection_state - computed: true, optional: false, required: false
    public get connectionState() {
        return this.getStringAttribute('connection_state');
    }

    // created_at - computed: true, optional: false, required: false
    public get createdAt() {
        return this.getStringAttribute('created_at');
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

    // destination_endpoint_id - computed: true, optional: false, required: false
    public get destinationEndpointId() {
        return this.getStringAttribute('destination_endpoint_id');
    }

    // destination_type - computed: true, optional: false, required: false
    public get destinationType() {
        return this.getStringAttribute('destination_type');
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // lifecycle_management - computed: true, optional: false, required: false
    public get lifecycleManagement() {
        return this.getStringAttribute('lifecycle_management');
    }

    // name - computed: true, optional: false, required: false
    public get name() {
        return this.getStringAttribute('name');
    }

    // region_name - computed: true, optional: true, required: false
    private _regionName?: string; 
    public get regionName() {
        return this.getStringAttribute('region_name');
    }
    public set regionName(value: string) {
        this._regionName = value;
    }
    public resetRegionName() {
        this._regionName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get regionNameInput() {
        return this._regionName;
    }

    // registration_state - computed: true, optional: false, required: false
    public get registrationState() {
        return this.getStringAttribute('registration_state');
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcDestinationEndpoint.TagPropertyList(this, "tags", false);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcDestinationEndpoint.TagProperty[] | cdktn.IResolvable) {
        this._tags.internalValue = value;
    }
    public resetTags() {
        this._tags.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags.internalValue;
    }

    // updated_at - computed: true, optional: false, required: false
    public get updatedAt() {
        return this.getStringAttribute('updated_at');
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            configuration: ccDestinationEndpointDestinationEndpointConfigurationPropertyToTerraform(this._configuration.internalValue),
            description: cdktn.stringToTerraform(this._description),
            region_name: cdktn.stringToTerraform(this._regionName),
            tags: cdktn.listMapper(ccDestinationEndpointTagPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            configuration: {
                value: ccDestinationEndpointDestinationEndpointConfigurationPropertyToHclTerraform(this._configuration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcDestinationEndpoint.DestinationEndpointConfigurationProperty",
            },
            description: {
                value: cdktn.stringToHclTerraform(this._description),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            region_name: {
                value: cdktn.stringToHclTerraform(this._regionName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            tags: {
                value: cdktn.listMapperHcl(ccDestinationEndpointTagPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcDestinationEndpoint.TagPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccDestinationEndpointRouterInputPropertyToTerraform(struct?: CcDestinationEndpoint.RouterInputProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccDestinationEndpointRouterInputPropertyToHclTerraform(struct?: CcDestinationEndpoint.RouterInputProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccDestinationEndpointAssociatedResourceDetailsPropertyToTerraform(struct?: CcDestinationEndpoint.AssociatedResourceDetailsProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccDestinationEndpointAssociatedResourceDetailsPropertyToHclTerraform(struct?: CcDestinationEndpoint.AssociatedResourceDetailsProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccDestinationEndpointRouterInputDestinationEndpointConfigurationPropertyToTerraform(struct?: CcDestinationEndpoint.RouterInputDestinationEndpointConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        router_input_arn: cdktn.stringToTerraform(struct!.routerInputArn),
    }
}


export function ccDestinationEndpointRouterInputDestinationEndpointConfigurationPropertyToHclTerraform(struct?: CcDestinationEndpoint.RouterInputDestinationEndpointConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        router_input_arn: {
            value: cdktn.stringToHclTerraform(struct!.routerInputArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDestinationEndpointPublicDestinationEndpointNetworkingConfigurationAllowRulePropertyToTerraform(struct?: CcDestinationEndpoint.PublicDestinationEndpointNetworkingConfigurationAllowRuleProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cidr: cdktn.stringToTerraform(struct!.cidr),
    }
}


export function ccDestinationEndpointPublicDestinationEndpointNetworkingConfigurationAllowRulePropertyToHclTerraform(struct?: CcDestinationEndpoint.PublicDestinationEndpointNetworkingConfigurationAllowRuleProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cidr: {
            value: cdktn.stringToHclTerraform(struct!.cidr),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDestinationEndpointPublicDestinationEndpointNetworkingConfigurationPropertyToTerraform(struct?: CcDestinationEndpoint.PublicDestinationEndpointNetworkingConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        destination_allow_rules: cdktn.listMapper(ccDestinationEndpointPublicDestinationEndpointNetworkingConfigurationAllowRulePropertyToTerraform, false)(struct!.destinationAllowRules),
    }
}


export function ccDestinationEndpointPublicDestinationEndpointNetworkingConfigurationPropertyToHclTerraform(struct?: CcDestinationEndpoint.PublicDestinationEndpointNetworkingConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        destination_allow_rules: {
            value: cdktn.listMapperHcl(ccDestinationEndpointPublicDestinationEndpointNetworkingConfigurationAllowRulePropertyToHclTerraform, false)(struct!.destinationAllowRules),
            isBlock: true,
            type: "list",
            storageClassType: "PublicDestinationEndpointNetworkingConfigurationAllowRulePropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDestinationEndpointVpcDestinationEndpointNetworkingConfigurationPropertyToTerraform(struct?: CcDestinationEndpoint.VpcDestinationEndpointNetworkingConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        security_group_ids: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.securityGroupIds),
        subnet_id: cdktn.stringToTerraform(struct!.subnetId),
    }
}


export function ccDestinationEndpointVpcDestinationEndpointNetworkingConfigurationPropertyToHclTerraform(struct?: CcDestinationEndpoint.VpcDestinationEndpointNetworkingConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        security_group_ids: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.securityGroupIds),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        subnet_id: {
            value: cdktn.stringToHclTerraform(struct!.subnetId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDestinationEndpointStandardDestinationEndpointNetworkingConfigurationPropertyToTerraform(struct?: CcDestinationEndpoint.StandardDestinationEndpointNetworkingConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        public: ccDestinationEndpointPublicDestinationEndpointNetworkingConfigurationPropertyToTerraform(struct!.public),
        vpc: ccDestinationEndpointVpcDestinationEndpointNetworkingConfigurationPropertyToTerraform(struct!.vpc),
    }
}


export function ccDestinationEndpointStandardDestinationEndpointNetworkingConfigurationPropertyToHclTerraform(struct?: CcDestinationEndpoint.StandardDestinationEndpointNetworkingConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        public: {
            value: ccDestinationEndpointPublicDestinationEndpointNetworkingConfigurationPropertyToHclTerraform(struct!.public),
            isBlock: true,
            type: "struct",
            storageClassType: "PublicDestinationEndpointNetworkingConfigurationProperty",
        },
        vpc: {
            value: ccDestinationEndpointVpcDestinationEndpointNetworkingConfigurationPropertyToHclTerraform(struct!.vpc),
            isBlock: true,
            type: "struct",
            storageClassType: "VpcDestinationEndpointNetworkingConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDestinationEndpointRistStandardDestinationEndpointConfigurationPropertyToTerraform(struct?: CcDestinationEndpoint.RistStandardDestinationEndpointConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        destination_address: cdktn.stringToTerraform(struct!.destinationAddress),
        destination_ingest_port: cdktn.numberToTerraform(struct!.destinationIngestPort),
    }
}


export function ccDestinationEndpointRistStandardDestinationEndpointConfigurationPropertyToHclTerraform(struct?: CcDestinationEndpoint.RistStandardDestinationEndpointConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        destination_address: {
            value: cdktn.stringToHclTerraform(struct!.destinationAddress),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        destination_ingest_port: {
            value: cdktn.numberToHclTerraform(struct!.destinationIngestPort),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDestinationEndpointRtpStandardDestinationEndpointConfigurationPropertyToTerraform(struct?: CcDestinationEndpoint.RtpStandardDestinationEndpointConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        destination_address: cdktn.stringToTerraform(struct!.destinationAddress),
        destination_ingest_port: cdktn.numberToTerraform(struct!.destinationIngestPort),
        forward_error_correction_state: cdktn.stringToTerraform(struct!.forwardErrorCorrectionState),
    }
}


export function ccDestinationEndpointRtpStandardDestinationEndpointConfigurationPropertyToHclTerraform(struct?: CcDestinationEndpoint.RtpStandardDestinationEndpointConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        destination_address: {
            value: cdktn.stringToHclTerraform(struct!.destinationAddress),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        destination_ingest_port: {
            value: cdktn.numberToHclTerraform(struct!.destinationIngestPort),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        forward_error_correction_state: {
            value: cdktn.stringToHclTerraform(struct!.forwardErrorCorrectionState),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDestinationEndpointEndpointEncryptionSecretConfigurationPropertyToTerraform(struct?: CcDestinationEndpoint.EndpointEncryptionSecretConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        secret_arn: cdktn.stringToTerraform(struct!.secretArn),
    }
}


export function ccDestinationEndpointEndpointEncryptionSecretConfigurationPropertyToHclTerraform(struct?: CcDestinationEndpoint.EndpointEncryptionSecretConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        secret_arn: {
            value: cdktn.stringToHclTerraform(struct!.secretArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDestinationEndpointSrtCallerStandardDestinationEndpointConfigurationPropertyToTerraform(struct?: CcDestinationEndpoint.SrtCallerStandardDestinationEndpointConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        encryption_passphrase: ccDestinationEndpointEndpointEncryptionSecretConfigurationPropertyToTerraform(struct!.encryptionPassphrase),
        minimum_latency_milliseconds: cdktn.numberToTerraform(struct!.minimumLatencyMilliseconds),
        source_listener_port: cdktn.numberToTerraform(struct!.sourceListenerPort),
    }
}


export function ccDestinationEndpointSrtCallerStandardDestinationEndpointConfigurationPropertyToHclTerraform(struct?: CcDestinationEndpoint.SrtCallerStandardDestinationEndpointConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        encryption_passphrase: {
            value: ccDestinationEndpointEndpointEncryptionSecretConfigurationPropertyToHclTerraform(struct!.encryptionPassphrase),
            isBlock: true,
            type: "struct",
            storageClassType: "EndpointEncryptionSecretConfigurationProperty",
        },
        minimum_latency_milliseconds: {
            value: cdktn.numberToHclTerraform(struct!.minimumLatencyMilliseconds),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        source_listener_port: {
            value: cdktn.numberToHclTerraform(struct!.sourceListenerPort),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDestinationEndpointEncryptionPassphrasePropertyToTerraform(struct?: CcDestinationEndpoint.EncryptionPassphraseProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        secret_arn: cdktn.stringToTerraform(struct!.secretArn),
    }
}


export function ccDestinationEndpointEncryptionPassphrasePropertyToHclTerraform(struct?: CcDestinationEndpoint.EncryptionPassphraseProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        secret_arn: {
            value: cdktn.stringToHclTerraform(struct!.secretArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDestinationEndpointSrtListenerStandardDestinationEndpointConfigurationPropertyToTerraform(struct?: CcDestinationEndpoint.SrtListenerStandardDestinationEndpointConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        destination_address: cdktn.stringToTerraform(struct!.destinationAddress),
        destination_ingest_port: cdktn.numberToTerraform(struct!.destinationIngestPort),
        encryption_passphrase: ccDestinationEndpointEncryptionPassphrasePropertyToTerraform(struct!.encryptionPassphrase),
        minimum_latency_milliseconds: cdktn.numberToTerraform(struct!.minimumLatencyMilliseconds),
        stream_id: cdktn.stringToTerraform(struct!.streamId),
    }
}


export function ccDestinationEndpointSrtListenerStandardDestinationEndpointConfigurationPropertyToHclTerraform(struct?: CcDestinationEndpoint.SrtListenerStandardDestinationEndpointConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        destination_address: {
            value: cdktn.stringToHclTerraform(struct!.destinationAddress),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        destination_ingest_port: {
            value: cdktn.numberToHclTerraform(struct!.destinationIngestPort),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        encryption_passphrase: {
            value: ccDestinationEndpointEncryptionPassphrasePropertyToHclTerraform(struct!.encryptionPassphrase),
            isBlock: true,
            type: "struct",
            storageClassType: "EncryptionPassphraseProperty",
        },
        minimum_latency_milliseconds: {
            value: cdktn.numberToHclTerraform(struct!.minimumLatencyMilliseconds),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        stream_id: {
            value: cdktn.stringToHclTerraform(struct!.streamId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDestinationEndpointStandardDestinationEndpointProtocolConfigurationPropertyToTerraform(struct?: CcDestinationEndpoint.StandardDestinationEndpointProtocolConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        rist: ccDestinationEndpointRistStandardDestinationEndpointConfigurationPropertyToTerraform(struct!.rist),
        rtp: ccDestinationEndpointRtpStandardDestinationEndpointConfigurationPropertyToTerraform(struct!.rtp),
        srt_caller: ccDestinationEndpointSrtCallerStandardDestinationEndpointConfigurationPropertyToTerraform(struct!.srtCaller),
        srt_listener: ccDestinationEndpointSrtListenerStandardDestinationEndpointConfigurationPropertyToTerraform(struct!.srtListener),
    }
}


export function ccDestinationEndpointStandardDestinationEndpointProtocolConfigurationPropertyToHclTerraform(struct?: CcDestinationEndpoint.StandardDestinationEndpointProtocolConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        rist: {
            value: ccDestinationEndpointRistStandardDestinationEndpointConfigurationPropertyToHclTerraform(struct!.rist),
            isBlock: true,
            type: "struct",
            storageClassType: "RistStandardDestinationEndpointConfigurationProperty",
        },
        rtp: {
            value: ccDestinationEndpointRtpStandardDestinationEndpointConfigurationPropertyToHclTerraform(struct!.rtp),
            isBlock: true,
            type: "struct",
            storageClassType: "RtpStandardDestinationEndpointConfigurationProperty",
        },
        srt_caller: {
            value: ccDestinationEndpointSrtCallerStandardDestinationEndpointConfigurationPropertyToHclTerraform(struct!.srtCaller),
            isBlock: true,
            type: "struct",
            storageClassType: "SrtCallerStandardDestinationEndpointConfigurationProperty",
        },
        srt_listener: {
            value: ccDestinationEndpointSrtListenerStandardDestinationEndpointConfigurationPropertyToHclTerraform(struct!.srtListener),
            isBlock: true,
            type: "struct",
            storageClassType: "SrtListenerStandardDestinationEndpointConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDestinationEndpointStandardDestinationEndpointConfigurationPropertyToTerraform(struct?: CcDestinationEndpoint.StandardDestinationEndpointConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        destination_networking_configuration: ccDestinationEndpointStandardDestinationEndpointNetworkingConfigurationPropertyToTerraform(struct!.destinationNetworkingConfiguration),
        destination_networking_type: cdktn.stringToTerraform(struct!.destinationNetworkingType),
        name: cdktn.stringToTerraform(struct!.name),
        protocol: cdktn.stringToTerraform(struct!.protocol),
        protocol_configuration: ccDestinationEndpointStandardDestinationEndpointProtocolConfigurationPropertyToTerraform(struct!.protocolConfiguration),
    }
}


export function ccDestinationEndpointStandardDestinationEndpointConfigurationPropertyToHclTerraform(struct?: CcDestinationEndpoint.StandardDestinationEndpointConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        destination_networking_configuration: {
            value: ccDestinationEndpointStandardDestinationEndpointNetworkingConfigurationPropertyToHclTerraform(struct!.destinationNetworkingConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "StandardDestinationEndpointNetworkingConfigurationProperty",
        },
        destination_networking_type: {
            value: cdktn.stringToHclTerraform(struct!.destinationNetworkingType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        name: {
            value: cdktn.stringToHclTerraform(struct!.name),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        protocol: {
            value: cdktn.stringToHclTerraform(struct!.protocol),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        protocol_configuration: {
            value: ccDestinationEndpointStandardDestinationEndpointProtocolConfigurationPropertyToHclTerraform(struct!.protocolConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "StandardDestinationEndpointProtocolConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDestinationEndpointDestinationEndpointConfigurationPropertyToTerraform(struct?: CcDestinationEndpoint.DestinationEndpointConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        router_input: ccDestinationEndpointRouterInputDestinationEndpointConfigurationPropertyToTerraform(struct!.routerInput),
        standard: ccDestinationEndpointStandardDestinationEndpointConfigurationPropertyToTerraform(struct!.standard),
    }
}


export function ccDestinationEndpointDestinationEndpointConfigurationPropertyToHclTerraform(struct?: CcDestinationEndpoint.DestinationEndpointConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        router_input: {
            value: ccDestinationEndpointRouterInputDestinationEndpointConfigurationPropertyToHclTerraform(struct!.routerInput),
            isBlock: true,
            type: "struct",
            storageClassType: "RouterInputDestinationEndpointConfigurationProperty",
        },
        standard: {
            value: ccDestinationEndpointStandardDestinationEndpointConfigurationPropertyToHclTerraform(struct!.standard),
            isBlock: true,
            type: "struct",
            storageClassType: "StandardDestinationEndpointConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDestinationEndpointTagPropertyToTerraform(struct?: CcDestinationEndpoint.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccDestinationEndpointTagPropertyToHclTerraform(struct?: CcDestinationEndpoint.TagProperty | cdktn.IResolvable): any {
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


export namespace CcDestinationEndpoint {
export interface RouterInputProperty {
}
export class RouterInputPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RouterInputProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RouterInputProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // maximum_bitrate - computed: true, optional: false, required: false
    public get maximumBitrate() {
        return this.getNumberAttribute('maximum_bitrate');
    }

    // name - computed: true, optional: false, required: false
    public get name() {
        return this.getStringAttribute('name');
    }

    // state - computed: true, optional: false, required: false
    public get state() {
        return this.getStringAttribute('state');
    }
}
export interface AssociatedResourceDetailsProperty {
}
export class AssociatedResourceDetailsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AssociatedResourceDetailsProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AssociatedResourceDetailsProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // router_input - computed: true, optional: false, required: false
    private _routerInput = new RouterInputPropertyOutputReference(this, "router_input");
    public get routerInput() {
        return this._routerInput;
    }

    // standard - computed: true, optional: false, required: false
    public get standard() {
        return this.getStringAttribute('standard');
    }
}
export interface RouterInputDestinationEndpointConfigurationProperty {
    /**
    * The Amazon Resource Name (ARN) of the router input that the destination endpoint represents.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#router_input_arn CcDestinationEndpoint#router_input_arn}
    */
    readonly routerInputArn?: string;
}
export class RouterInputDestinationEndpointConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RouterInputDestinationEndpointConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._routerInputArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.routerInputArn = this._routerInputArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RouterInputDestinationEndpointConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._routerInputArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._routerInputArn = value.routerInputArn;
        }
    }

    // router_input_arn - computed: true, optional: true, required: false
    private _routerInputArn?: string; 
    public get routerInputArn() {
        return this.getStringAttribute('router_input_arn');
    }
    public set routerInputArn(value: string) {
        this._routerInputArn = value;
    }
    public resetRouterInputArn() {
        this._routerInputArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get routerInputArnInput() {
        return this._routerInputArn;
    }
}
export interface PublicDestinationEndpointNetworkingConfigurationAllowRuleProperty {
    /**
    * The CIDR block that is allowed to connect to the destination endpoint, in CIDR notation.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#cidr CcDestinationEndpoint#cidr}
    */
    readonly cidr?: string;
}
export class PublicDestinationEndpointNetworkingConfigurationAllowRulePropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): PublicDestinationEndpointNetworkingConfigurationAllowRuleProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cidr !== undefined) {
            hasAnyValues = true;
            internalValueResult.cidr = this._cidr;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PublicDestinationEndpointNetworkingConfigurationAllowRuleProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cidr = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cidr = value.cidr;
        }
    }

    // cidr - computed: true, optional: true, required: false
    private _cidr?: string; 
    public get cidr() {
        return this.getStringAttribute('cidr');
    }
    public set cidr(value: string) {
        this._cidr = value;
    }
    public resetCidr() {
        this._cidr = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cidrInput() {
        return this._cidr;
    }
}

export class PublicDestinationEndpointNetworkingConfigurationAllowRulePropertyList extends cdktn.ComplexList {
    public internalValue? : PublicDestinationEndpointNetworkingConfigurationAllowRuleProperty[] | cdktn.IResolvable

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
    public get(index: number): PublicDestinationEndpointNetworkingConfigurationAllowRulePropertyOutputReference {
        return new PublicDestinationEndpointNetworkingConfigurationAllowRulePropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface PublicDestinationEndpointNetworkingConfigurationProperty {
    /**
    * The rules that specify which CIDR blocks can connect to the destination endpoint. You can specify up to 10 rules.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#destination_allow_rules CcDestinationEndpoint#destination_allow_rules}
    */
    readonly destinationAllowRules?: PublicDestinationEndpointNetworkingConfigurationAllowRuleProperty[] | cdktn.IResolvable;
}
export class PublicDestinationEndpointNetworkingConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PublicDestinationEndpointNetworkingConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._destinationAllowRules?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.destinationAllowRules = this._destinationAllowRules?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PublicDestinationEndpointNetworkingConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._destinationAllowRules.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._destinationAllowRules.internalValue = value.destinationAllowRules;
        }
    }

    // destination_allow_rules - computed: true, optional: true, required: false
    private _destinationAllowRules = new PublicDestinationEndpointNetworkingConfigurationAllowRulePropertyList(this, "destination_allow_rules", false);
    public get destinationAllowRules() {
        return this._destinationAllowRules;
    }
    public putDestinationAllowRules(value: PublicDestinationEndpointNetworkingConfigurationAllowRuleProperty[] | cdktn.IResolvable) {
        this._destinationAllowRules.internalValue = value;
    }
    public resetDestinationAllowRules() {
        this._destinationAllowRules.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get destinationAllowRulesInput() {
        return this._destinationAllowRules.internalValue;
    }
}
export interface VpcDestinationEndpointNetworkingConfigurationProperty {
    /**
    * The IDs of the security groups to associate with the destination endpoint. You can specify from 1 to 5 security groups.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#security_group_ids CcDestinationEndpoint#security_group_ids}
    */
    readonly securityGroupIds?: string[];
    /**
    * The ID of the subnet to use for the destination endpoint.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#subnet_id CcDestinationEndpoint#subnet_id}
    */
    readonly subnetId?: string;
}
export class VpcDestinationEndpointNetworkingConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): VpcDestinationEndpointNetworkingConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._securityGroupIds !== undefined) {
            hasAnyValues = true;
            internalValueResult.securityGroupIds = this._securityGroupIds;
        }
        if (this._subnetId !== undefined) {
            hasAnyValues = true;
            internalValueResult.subnetId = this._subnetId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: VpcDestinationEndpointNetworkingConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._securityGroupIds = undefined;
            this._subnetId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._securityGroupIds = value.securityGroupIds;
            this._subnetId = value.subnetId;
        }
    }

    // security_group_ids - computed: true, optional: true, required: false
    private _securityGroupIds?: string[]; 
    public get securityGroupIds() {
        return this.getListAttribute('security_group_ids');
    }
    public set securityGroupIds(value: string[]) {
        this._securityGroupIds = value;
    }
    public resetSecurityGroupIds() {
        this._securityGroupIds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get securityGroupIdsInput() {
        return this._securityGroupIds;
    }

    // subnet_id - computed: true, optional: true, required: false
    private _subnetId?: string; 
    public get subnetId() {
        return this.getStringAttribute('subnet_id');
    }
    public set subnetId(value: string) {
        this._subnetId = value;
    }
    public resetSubnetId() {
        this._subnetId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get subnetIdInput() {
        return this._subnetId;
    }
}
export interface StandardDestinationEndpointNetworkingConfigurationProperty {
    /**
    * The networking configuration for a publicly accessible destination endpoint, including the CIDR blocks that are allowed to connect.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#public CcDestinationEndpoint#public}
    */
    readonly public?: PublicDestinationEndpointNetworkingConfigurationProperty;
    /**
    * The networking configuration for a destination endpoint in a virtual private cloud (VPC).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#vpc CcDestinationEndpoint#vpc}
    */
    readonly vpc?: VpcDestinationEndpointNetworkingConfigurationProperty;
}
export class StandardDestinationEndpointNetworkingConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): StandardDestinationEndpointNetworkingConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._public?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.public = this._public?.internalValue;
        }
        if (this._vpc?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.vpc = this._vpc?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: StandardDestinationEndpointNetworkingConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._public.internalValue = undefined;
            this._vpc.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._public.internalValue = value.public;
            this._vpc.internalValue = value.vpc;
        }
    }

    // public - computed: true, optional: true, required: false
    private _public = new PublicDestinationEndpointNetworkingConfigurationPropertyOutputReference(this, "public");
    public get public() {
        return this._public;
    }
    public putPublic(value: PublicDestinationEndpointNetworkingConfigurationProperty) {
        this._public.internalValue = value;
    }
    public resetPublic() {
        this._public.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get publicInput() {
        return this._public.internalValue;
    }

    // vpc - computed: true, optional: true, required: false
    private _vpc = new VpcDestinationEndpointNetworkingConfigurationPropertyOutputReference(this, "vpc");
    public get vpc() {
        return this._vpc;
    }
    public putVpc(value: VpcDestinationEndpointNetworkingConfigurationProperty) {
        this._vpc.internalValue = value;
    }
    public resetVpc() {
        this._vpc.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get vpcInput() {
        return this._vpc.internalValue;
    }
}
export interface RistStandardDestinationEndpointConfigurationProperty {
    /**
    * The IP address on which the destination endpoint receives content.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#destination_address CcDestinationEndpoint#destination_address}
    */
    readonly destinationAddress?: string;
    /**
    * The port on which the destination endpoint receives content. The valid range is 1024 to 65531.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#destination_ingest_port CcDestinationEndpoint#destination_ingest_port}
    */
    readonly destinationIngestPort?: number;
}
export class RistStandardDestinationEndpointConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RistStandardDestinationEndpointConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._destinationAddress !== undefined) {
            hasAnyValues = true;
            internalValueResult.destinationAddress = this._destinationAddress;
        }
        if (this._destinationIngestPort !== undefined) {
            hasAnyValues = true;
            internalValueResult.destinationIngestPort = this._destinationIngestPort;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RistStandardDestinationEndpointConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._destinationAddress = undefined;
            this._destinationIngestPort = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._destinationAddress = value.destinationAddress;
            this._destinationIngestPort = value.destinationIngestPort;
        }
    }

    // destination_address - computed: true, optional: true, required: false
    private _destinationAddress?: string; 
    public get destinationAddress() {
        return this.getStringAttribute('destination_address');
    }
    public set destinationAddress(value: string) {
        this._destinationAddress = value;
    }
    public resetDestinationAddress() {
        this._destinationAddress = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get destinationAddressInput() {
        return this._destinationAddress;
    }

    // destination_ingest_port - computed: true, optional: true, required: false
    private _destinationIngestPort?: number; 
    public get destinationIngestPort() {
        return this.getNumberAttribute('destination_ingest_port');
    }
    public set destinationIngestPort(value: number) {
        this._destinationIngestPort = value;
    }
    public resetDestinationIngestPort() {
        this._destinationIngestPort = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get destinationIngestPortInput() {
        return this._destinationIngestPort;
    }
}
export interface RtpStandardDestinationEndpointConfigurationProperty {
    /**
    * The IP address on which the destination endpoint receives content.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#destination_address CcDestinationEndpoint#destination_address}
    */
    readonly destinationAddress?: string;
    /**
    * The port on which the destination endpoint receives content. The valid range is 1024 to 65531.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#destination_ingest_port CcDestinationEndpoint#destination_ingest_port}
    */
    readonly destinationIngestPort?: number;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#forward_error_correction_state CcDestinationEndpoint#forward_error_correction_state}
    */
    readonly forwardErrorCorrectionState?: string;
}
export class RtpStandardDestinationEndpointConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RtpStandardDestinationEndpointConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._destinationAddress !== undefined) {
            hasAnyValues = true;
            internalValueResult.destinationAddress = this._destinationAddress;
        }
        if (this._destinationIngestPort !== undefined) {
            hasAnyValues = true;
            internalValueResult.destinationIngestPort = this._destinationIngestPort;
        }
        if (this._forwardErrorCorrectionState !== undefined) {
            hasAnyValues = true;
            internalValueResult.forwardErrorCorrectionState = this._forwardErrorCorrectionState;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RtpStandardDestinationEndpointConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._destinationAddress = undefined;
            this._destinationIngestPort = undefined;
            this._forwardErrorCorrectionState = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._destinationAddress = value.destinationAddress;
            this._destinationIngestPort = value.destinationIngestPort;
            this._forwardErrorCorrectionState = value.forwardErrorCorrectionState;
        }
    }

    // destination_address - computed: true, optional: true, required: false
    private _destinationAddress?: string; 
    public get destinationAddress() {
        return this.getStringAttribute('destination_address');
    }
    public set destinationAddress(value: string) {
        this._destinationAddress = value;
    }
    public resetDestinationAddress() {
        this._destinationAddress = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get destinationAddressInput() {
        return this._destinationAddress;
    }

    // destination_ingest_port - computed: true, optional: true, required: false
    private _destinationIngestPort?: number; 
    public get destinationIngestPort() {
        return this.getNumberAttribute('destination_ingest_port');
    }
    public set destinationIngestPort(value: number) {
        this._destinationIngestPort = value;
    }
    public resetDestinationIngestPort() {
        this._destinationIngestPort = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get destinationIngestPortInput() {
        return this._destinationIngestPort;
    }

    // forward_error_correction_state - computed: true, optional: true, required: false
    private _forwardErrorCorrectionState?: string; 
    public get forwardErrorCorrectionState() {
        return this.getStringAttribute('forward_error_correction_state');
    }
    public set forwardErrorCorrectionState(value: string) {
        this._forwardErrorCorrectionState = value;
    }
    public resetForwardErrorCorrectionState() {
        this._forwardErrorCorrectionState = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get forwardErrorCorrectionStateInput() {
        return this._forwardErrorCorrectionState;
    }
}
export interface EndpointEncryptionSecretConfigurationProperty {
    /**
    * The ARN of the Secrets Manager secret that holds the key or passphrase. The secret must be encrypted with a customer managed Amazon Web Services KMS key that is enabled and symmetric; it cannot use the Amazon Web Services managed key aws/secretsmanager. The secret must be in the same Amazon Web Services account and Region as the endpoint.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#secret_arn CcDestinationEndpoint#secret_arn}
    */
    readonly secretArn?: string;
}
export class EndpointEncryptionSecretConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): EndpointEncryptionSecretConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._secretArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretArn = this._secretArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: EndpointEncryptionSecretConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._secretArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._secretArn = value.secretArn;
        }
    }

    // secret_arn - computed: true, optional: true, required: false
    private _secretArn?: string; 
    public get secretArn() {
        return this.getStringAttribute('secret_arn');
    }
    public set secretArn(value: string) {
        this._secretArn = value;
    }
    public resetSecretArn() {
        this._secretArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretArnInput() {
        return this._secretArn;
    }
}
export interface SrtCallerStandardDestinationEndpointConfigurationProperty {
    /**
    * The configuration for the Secrets Manager secret that holds the key or passphrase used to encrypt an endpoint connection.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#encryption_passphrase CcDestinationEndpoint#encryption_passphrase}
    */
    readonly encryptionPassphrase?: EndpointEncryptionSecretConfigurationProperty;
    /**
    * The minimum latency, in milliseconds, for the SRT connection. The valid range is 10 to 10000.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#minimum_latency_milliseconds CcDestinationEndpoint#minimum_latency_milliseconds}
    */
    readonly minimumLatencyMilliseconds?: number;
    /**
    * The port on which the source listens for the connection. The valid range is 3000 to 30000.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#source_listener_port CcDestinationEndpoint#source_listener_port}
    */
    readonly sourceListenerPort?: number;
}
export class SrtCallerStandardDestinationEndpointConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SrtCallerStandardDestinationEndpointConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._encryptionPassphrase?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.encryptionPassphrase = this._encryptionPassphrase?.internalValue;
        }
        if (this._minimumLatencyMilliseconds !== undefined) {
            hasAnyValues = true;
            internalValueResult.minimumLatencyMilliseconds = this._minimumLatencyMilliseconds;
        }
        if (this._sourceListenerPort !== undefined) {
            hasAnyValues = true;
            internalValueResult.sourceListenerPort = this._sourceListenerPort;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SrtCallerStandardDestinationEndpointConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._encryptionPassphrase.internalValue = undefined;
            this._minimumLatencyMilliseconds = undefined;
            this._sourceListenerPort = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._encryptionPassphrase.internalValue = value.encryptionPassphrase;
            this._minimumLatencyMilliseconds = value.minimumLatencyMilliseconds;
            this._sourceListenerPort = value.sourceListenerPort;
        }
    }

    // encryption_passphrase - computed: true, optional: true, required: false
    private _encryptionPassphrase = new EndpointEncryptionSecretConfigurationPropertyOutputReference(this, "encryption_passphrase");
    public get encryptionPassphrase() {
        return this._encryptionPassphrase;
    }
    public putEncryptionPassphrase(value: EndpointEncryptionSecretConfigurationProperty) {
        this._encryptionPassphrase.internalValue = value;
    }
    public resetEncryptionPassphrase() {
        this._encryptionPassphrase.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get encryptionPassphraseInput() {
        return this._encryptionPassphrase.internalValue;
    }

    // minimum_latency_milliseconds - computed: true, optional: true, required: false
    private _minimumLatencyMilliseconds?: number; 
    public get minimumLatencyMilliseconds() {
        return this.getNumberAttribute('minimum_latency_milliseconds');
    }
    public set minimumLatencyMilliseconds(value: number) {
        this._minimumLatencyMilliseconds = value;
    }
    public resetMinimumLatencyMilliseconds() {
        this._minimumLatencyMilliseconds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get minimumLatencyMillisecondsInput() {
        return this._minimumLatencyMilliseconds;
    }

    // source_listener_port - computed: true, optional: true, required: false
    private _sourceListenerPort?: number; 
    public get sourceListenerPort() {
        return this.getNumberAttribute('source_listener_port');
    }
    public set sourceListenerPort(value: number) {
        this._sourceListenerPort = value;
    }
    public resetSourceListenerPort() {
        this._sourceListenerPort = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceListenerPortInput() {
        return this._sourceListenerPort;
    }
}
export interface EncryptionPassphraseProperty {
    /**
    * The ARN of the Secrets Manager secret that holds the key or passphrase. The secret must be encrypted with a customer managed Amazon Web Services KMS key that is enabled and symmetric; it cannot use the Amazon Web Services managed key aws/secretsmanager. The secret must be in the same Amazon Web Services account and Region as the endpoint.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#secret_arn CcDestinationEndpoint#secret_arn}
    */
    readonly secretArn?: string;
}
export class EncryptionPassphrasePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): EncryptionPassphraseProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._secretArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretArn = this._secretArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: EncryptionPassphraseProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._secretArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._secretArn = value.secretArn;
        }
    }

    // secret_arn - computed: true, optional: true, required: false
    private _secretArn?: string; 
    public get secretArn() {
        return this.getStringAttribute('secret_arn');
    }
    public set secretArn(value: string) {
        this._secretArn = value;
    }
    public resetSecretArn() {
        this._secretArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretArnInput() {
        return this._secretArn;
    }
}
export interface SrtListenerStandardDestinationEndpointConfigurationProperty {
    /**
    * The IP address on which the destination endpoint listens for incoming connections.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#destination_address CcDestinationEndpoint#destination_address}
    */
    readonly destinationAddress?: string;
    /**
    * The port on which the destination endpoint listens for incoming connections. The valid range is 0 to 65531.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#destination_ingest_port CcDestinationEndpoint#destination_ingest_port}
    */
    readonly destinationIngestPort?: number;
    /**
    * The configuration for the Secrets Manager secret that holds the key or passphrase used to encrypt an endpoint connection.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#encryption_passphrase CcDestinationEndpoint#encryption_passphrase}
    */
    readonly encryptionPassphrase?: EncryptionPassphraseProperty;
    /**
    * The minimum latency, in milliseconds, for the SRT connection. The valid range is 10 to 10000.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#minimum_latency_milliseconds CcDestinationEndpoint#minimum_latency_milliseconds}
    */
    readonly minimumLatencyMilliseconds?: number;
    /**
    * The stream ID that identifies the content for the SRT connection.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#stream_id CcDestinationEndpoint#stream_id}
    */
    readonly streamId?: string;
}
export class SrtListenerStandardDestinationEndpointConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SrtListenerStandardDestinationEndpointConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._destinationAddress !== undefined) {
            hasAnyValues = true;
            internalValueResult.destinationAddress = this._destinationAddress;
        }
        if (this._destinationIngestPort !== undefined) {
            hasAnyValues = true;
            internalValueResult.destinationIngestPort = this._destinationIngestPort;
        }
        if (this._encryptionPassphrase?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.encryptionPassphrase = this._encryptionPassphrase?.internalValue;
        }
        if (this._minimumLatencyMilliseconds !== undefined) {
            hasAnyValues = true;
            internalValueResult.minimumLatencyMilliseconds = this._minimumLatencyMilliseconds;
        }
        if (this._streamId !== undefined) {
            hasAnyValues = true;
            internalValueResult.streamId = this._streamId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SrtListenerStandardDestinationEndpointConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._destinationAddress = undefined;
            this._destinationIngestPort = undefined;
            this._encryptionPassphrase.internalValue = undefined;
            this._minimumLatencyMilliseconds = undefined;
            this._streamId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._destinationAddress = value.destinationAddress;
            this._destinationIngestPort = value.destinationIngestPort;
            this._encryptionPassphrase.internalValue = value.encryptionPassphrase;
            this._minimumLatencyMilliseconds = value.minimumLatencyMilliseconds;
            this._streamId = value.streamId;
        }
    }

    // destination_address - computed: true, optional: true, required: false
    private _destinationAddress?: string; 
    public get destinationAddress() {
        return this.getStringAttribute('destination_address');
    }
    public set destinationAddress(value: string) {
        this._destinationAddress = value;
    }
    public resetDestinationAddress() {
        this._destinationAddress = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get destinationAddressInput() {
        return this._destinationAddress;
    }

    // destination_ingest_port - computed: true, optional: true, required: false
    private _destinationIngestPort?: number; 
    public get destinationIngestPort() {
        return this.getNumberAttribute('destination_ingest_port');
    }
    public set destinationIngestPort(value: number) {
        this._destinationIngestPort = value;
    }
    public resetDestinationIngestPort() {
        this._destinationIngestPort = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get destinationIngestPortInput() {
        return this._destinationIngestPort;
    }

    // encryption_passphrase - computed: true, optional: true, required: false
    private _encryptionPassphrase = new EncryptionPassphrasePropertyOutputReference(this, "encryption_passphrase");
    public get encryptionPassphrase() {
        return this._encryptionPassphrase;
    }
    public putEncryptionPassphrase(value: EncryptionPassphraseProperty) {
        this._encryptionPassphrase.internalValue = value;
    }
    public resetEncryptionPassphrase() {
        this._encryptionPassphrase.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get encryptionPassphraseInput() {
        return this._encryptionPassphrase.internalValue;
    }

    // minimum_latency_milliseconds - computed: true, optional: true, required: false
    private _minimumLatencyMilliseconds?: number; 
    public get minimumLatencyMilliseconds() {
        return this.getNumberAttribute('minimum_latency_milliseconds');
    }
    public set minimumLatencyMilliseconds(value: number) {
        this._minimumLatencyMilliseconds = value;
    }
    public resetMinimumLatencyMilliseconds() {
        this._minimumLatencyMilliseconds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get minimumLatencyMillisecondsInput() {
        return this._minimumLatencyMilliseconds;
    }

    // stream_id - computed: true, optional: true, required: false
    private _streamId?: string; 
    public get streamId() {
        return this.getStringAttribute('stream_id');
    }
    public set streamId(value: string) {
        this._streamId = value;
    }
    public resetStreamId() {
        this._streamId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get streamIdInput() {
        return this._streamId;
    }
}
export interface StandardDestinationEndpointProtocolConfigurationProperty {
    /**
    * The configuration settings for a destination endpoint that uses the RIST protocol.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#rist CcDestinationEndpoint#rist}
    */
    readonly rist?: RistStandardDestinationEndpointConfigurationProperty;
    /**
    * The configuration settings for a destination endpoint that uses the RTP protocol.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#rtp CcDestinationEndpoint#rtp}
    */
    readonly rtp?: RtpStandardDestinationEndpointConfigurationProperty;
    /**
    * The configuration settings for a destination endpoint that uses SRT in caller mode.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#srt_caller CcDestinationEndpoint#srt_caller}
    */
    readonly srtCaller?: SrtCallerStandardDestinationEndpointConfigurationProperty;
    /**
    * The configuration settings for a destination endpoint that uses SRT in listener mode.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#srt_listener CcDestinationEndpoint#srt_listener}
    */
    readonly srtListener?: SrtListenerStandardDestinationEndpointConfigurationProperty;
}
export class StandardDestinationEndpointProtocolConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): StandardDestinationEndpointProtocolConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._rist?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.rist = this._rist?.internalValue;
        }
        if (this._rtp?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.rtp = this._rtp?.internalValue;
        }
        if (this._srtCaller?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.srtCaller = this._srtCaller?.internalValue;
        }
        if (this._srtListener?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.srtListener = this._srtListener?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: StandardDestinationEndpointProtocolConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._rist.internalValue = undefined;
            this._rtp.internalValue = undefined;
            this._srtCaller.internalValue = undefined;
            this._srtListener.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._rist.internalValue = value.rist;
            this._rtp.internalValue = value.rtp;
            this._srtCaller.internalValue = value.srtCaller;
            this._srtListener.internalValue = value.srtListener;
        }
    }

    // rist - computed: true, optional: true, required: false
    private _rist = new RistStandardDestinationEndpointConfigurationPropertyOutputReference(this, "rist");
    public get rist() {
        return this._rist;
    }
    public putRist(value: RistStandardDestinationEndpointConfigurationProperty) {
        this._rist.internalValue = value;
    }
    public resetRist() {
        this._rist.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get ristInput() {
        return this._rist.internalValue;
    }

    // rtp - computed: true, optional: true, required: false
    private _rtp = new RtpStandardDestinationEndpointConfigurationPropertyOutputReference(this, "rtp");
    public get rtp() {
        return this._rtp;
    }
    public putRtp(value: RtpStandardDestinationEndpointConfigurationProperty) {
        this._rtp.internalValue = value;
    }
    public resetRtp() {
        this._rtp.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get rtpInput() {
        return this._rtp.internalValue;
    }

    // srt_caller - computed: true, optional: true, required: false
    private _srtCaller = new SrtCallerStandardDestinationEndpointConfigurationPropertyOutputReference(this, "srt_caller");
    public get srtCaller() {
        return this._srtCaller;
    }
    public putSrtCaller(value: SrtCallerStandardDestinationEndpointConfigurationProperty) {
        this._srtCaller.internalValue = value;
    }
    public resetSrtCaller() {
        this._srtCaller.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get srtCallerInput() {
        return this._srtCaller.internalValue;
    }

    // srt_listener - computed: true, optional: true, required: false
    private _srtListener = new SrtListenerStandardDestinationEndpointConfigurationPropertyOutputReference(this, "srt_listener");
    public get srtListener() {
        return this._srtListener;
    }
    public putSrtListener(value: SrtListenerStandardDestinationEndpointConfigurationProperty) {
        this._srtListener.internalValue = value;
    }
    public resetSrtListener() {
        this._srtListener.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get srtListenerInput() {
        return this._srtListener.internalValue;
    }
}
export interface StandardDestinationEndpointConfigurationProperty {
    /**
    * The networking configuration for a standard destination endpoint. This is a union type, so exactly one of its members is set: public for a publicly accessible endpoint, or vpc for an endpoint in a virtual private cloud (VPC).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#destination_networking_configuration CcDestinationEndpoint#destination_networking_configuration}
    */
    readonly destinationNetworkingConfiguration?: StandardDestinationEndpointNetworkingConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#destination_networking_type CcDestinationEndpoint#destination_networking_type}
    */
    readonly destinationNetworkingType?: string;
    /**
    * The name of the destination endpoint.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#name CcDestinationEndpoint#name}
    */
    readonly name?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#protocol CcDestinationEndpoint#protocol}
    */
    readonly protocol?: string;
    /**
    * The protocol configuration for a standard destination endpoint. This is a union type, so exactly one of its members is set, depending on the protocol that the destination endpoint uses.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#protocol_configuration CcDestinationEndpoint#protocol_configuration}
    */
    readonly protocolConfiguration?: StandardDestinationEndpointProtocolConfigurationProperty;
}
export class StandardDestinationEndpointConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): StandardDestinationEndpointConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._destinationNetworkingConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.destinationNetworkingConfiguration = this._destinationNetworkingConfiguration?.internalValue;
        }
        if (this._destinationNetworkingType !== undefined) {
            hasAnyValues = true;
            internalValueResult.destinationNetworkingType = this._destinationNetworkingType;
        }
        if (this._name !== undefined) {
            hasAnyValues = true;
            internalValueResult.name = this._name;
        }
        if (this._protocol !== undefined) {
            hasAnyValues = true;
            internalValueResult.protocol = this._protocol;
        }
        if (this._protocolConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.protocolConfiguration = this._protocolConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: StandardDestinationEndpointConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._destinationNetworkingConfiguration.internalValue = undefined;
            this._destinationNetworkingType = undefined;
            this._name = undefined;
            this._protocol = undefined;
            this._protocolConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._destinationNetworkingConfiguration.internalValue = value.destinationNetworkingConfiguration;
            this._destinationNetworkingType = value.destinationNetworkingType;
            this._name = value.name;
            this._protocol = value.protocol;
            this._protocolConfiguration.internalValue = value.protocolConfiguration;
        }
    }

    // destination_networking_configuration - computed: true, optional: true, required: false
    private _destinationNetworkingConfiguration = new StandardDestinationEndpointNetworkingConfigurationPropertyOutputReference(this, "destination_networking_configuration");
    public get destinationNetworkingConfiguration() {
        return this._destinationNetworkingConfiguration;
    }
    public putDestinationNetworkingConfiguration(value: StandardDestinationEndpointNetworkingConfigurationProperty) {
        this._destinationNetworkingConfiguration.internalValue = value;
    }
    public resetDestinationNetworkingConfiguration() {
        this._destinationNetworkingConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get destinationNetworkingConfigurationInput() {
        return this._destinationNetworkingConfiguration.internalValue;
    }

    // destination_networking_type - computed: true, optional: true, required: false
    private _destinationNetworkingType?: string; 
    public get destinationNetworkingType() {
        return this.getStringAttribute('destination_networking_type');
    }
    public set destinationNetworkingType(value: string) {
        this._destinationNetworkingType = value;
    }
    public resetDestinationNetworkingType() {
        this._destinationNetworkingType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get destinationNetworkingTypeInput() {
        return this._destinationNetworkingType;
    }

    // name - computed: true, optional: true, required: false
    private _name?: string; 
    public get name() {
        return this.getStringAttribute('name');
    }
    public set name(value: string) {
        this._name = value;
    }
    public resetName() {
        this._name = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get nameInput() {
        return this._name;
    }

    // protocol - computed: true, optional: true, required: false
    private _protocol?: string; 
    public get protocol() {
        return this.getStringAttribute('protocol');
    }
    public set protocol(value: string) {
        this._protocol = value;
    }
    public resetProtocol() {
        this._protocol = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get protocolInput() {
        return this._protocol;
    }

    // protocol_configuration - computed: true, optional: true, required: false
    private _protocolConfiguration = new StandardDestinationEndpointProtocolConfigurationPropertyOutputReference(this, "protocol_configuration");
    public get protocolConfiguration() {
        return this._protocolConfiguration;
    }
    public putProtocolConfiguration(value: StandardDestinationEndpointProtocolConfigurationProperty) {
        this._protocolConfiguration.internalValue = value;
    }
    public resetProtocolConfiguration() {
        this._protocolConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get protocolConfigurationInput() {
        return this._protocolConfiguration.internalValue;
    }
}
export interface DestinationEndpointConfigurationProperty {
    /**
    * The configuration settings for a destination endpoint that represents a router input.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#router_input CcDestinationEndpoint#router_input}
    */
    readonly routerInput?: RouterInputDestinationEndpointConfigurationProperty;
    /**
    * The configuration settings for a standard destination endpoint.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#standard CcDestinationEndpoint#standard}
    */
    readonly standard?: StandardDestinationEndpointConfigurationProperty;
}
export class DestinationEndpointConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DestinationEndpointConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._routerInput?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.routerInput = this._routerInput?.internalValue;
        }
        if (this._standard?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.standard = this._standard?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DestinationEndpointConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._routerInput.internalValue = undefined;
            this._standard.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._routerInput.internalValue = value.routerInput;
            this._standard.internalValue = value.standard;
        }
    }

    // router_input - computed: true, optional: true, required: false
    private _routerInput = new RouterInputDestinationEndpointConfigurationPropertyOutputReference(this, "router_input");
    public get routerInput() {
        return this._routerInput;
    }
    public putRouterInput(value: RouterInputDestinationEndpointConfigurationProperty) {
        this._routerInput.internalValue = value;
    }
    public resetRouterInput() {
        this._routerInput.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get routerInputInput() {
        return this._routerInput.internalValue;
    }

    // standard - computed: true, optional: true, required: false
    private _standard = new StandardDestinationEndpointConfigurationPropertyOutputReference(this, "standard");
    public get standard() {
        return this._standard;
    }
    public putStandard(value: StandardDestinationEndpointConfigurationProperty) {
        this._standard.internalValue = value;
    }
    public resetStandard() {
        this._standard.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get standardInput() {
        return this._standard.internalValue;
    }
}
export interface TagProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#key CcDestinationEndpoint#key}
    */
    readonly key?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/mediaconnect_destination_endpoint#value CcDestinationEndpoint#value}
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

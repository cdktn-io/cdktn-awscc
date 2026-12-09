// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcGatewayTargetProps extends cdktn.TerraformMetaArguments {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#credential_provider_configurations CcGatewayTarget#credential_provider_configurations}
    */
    readonly credentialProviderConfigurations?: CcGatewayTarget.CredentialProviderConfigurationProperty[] | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#description CcGatewayTarget#description}
    */
    readonly description?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#gateway_identifier CcGatewayTarget#gateway_identifier}
    */
    readonly gatewayIdentifier?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#metadata_configuration CcGatewayTarget#metadata_configuration}
    */
    readonly metadataConfiguration?: CcGatewayTarget.MetadataConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#name CcGatewayTarget#name}
    */
    readonly name?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#private_endpoint CcGatewayTarget#private_endpoint}
    */
    readonly privateEndpoint?: CcGatewayTarget.PrivateEndpointProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#target_configuration CcGatewayTarget#target_configuration}
    */
    readonly targetConfiguration: CcGatewayTarget.TargetConfigurationProperty;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target awscc_bedrockagentcore_gateway_target}
*/
export class CcGatewayTarget extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_bedrockagentcore_gateway_target";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcGatewayTarget resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcGatewayTarget to import
    * @param importFromId The id of the existing CcGatewayTarget that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcGatewayTarget to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_bedrockagentcore_gateway_target", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::BedrockAgentCore::GatewayTarget",l:[
        {CertificateConfigurations:0,CredentialProviderConfigurations:"[@1]",Description:1,GatewayIdentifier:1,MetadataConfiguration:"@6",Name:1,PrivateEndpoint:"@7",TargetConfiguration:"@10"},
        {CredentialProvider:"@2",CredentialProviderType:1},
        {ApiKeyCredentialProvider:"@3",IamCredentialProvider:"@4",OauthCredentialProvider:"@5"},
        {CredentialLocation:1,CredentialParameterName:1,CredentialPrefix:1,ProviderArn:1},
        {Region:1,Service:1},
        {CustomParameters:"<s>",DefaultReturnUrl:1,GrantType:1,ProviderArn:1,Scopes:"[s]"},
        {AllowedQueryParameters:"[s]",AllowedRequestHeaders:"[s]",AllowedResponseHeaders:"[s]"},
        {ManagedVpcResource:"@8",SelfManagedLatticeResource:"@9"},
        {EndpointIpAddressType:1,RoutingDomain:1,SecurityGroupIds:"[s]",SubnetIds:"[s]",Tags:"<s>",VpcIdentifier:1},
        {ResourceConfigurationIdentifier:1},
        {Http:"@11",Inference:"@20",Mcp:"@27"},
        {AgentcoreRuntime:"@12",Connector:"@16",Passthrough:"@18"},
        {Arn:1,Qualifier:1,Schema:"@13"},
        {Source:"@14"},
        {InlinePayload:1,S3:"@15"},
        {BucketOwnerAccountId:1,Uri:1},
        {Parameters:"<s>",Source:"@17"},
        {ConnectorId:1},
        {Endpoint:1,ProtocolType:1,Schema:"@13",StickinessConfiguration:"@19"},
        {Identifier:1,Timeout:"n"},
        {Connector:"@21",Provider:"@22"},
        {Source:"@17"},
        {Endpoint:1,ModelMapping:"@23",Operations:"[@25]"},
        {ProviderPrefix:"@24"},
        {Separator:1,Strip:"b"},
        {Models:"[@26]",Path:1,ProviderPath:1},
        {Model:1},
        {ApiGateway:"@28",Connector:"@32",Lambda:"@35",McpServer:"@38",OpenApiSchema:"@14",SmithyModel:"@14"},
        {ApiGatewayToolConfiguration:"@29",RestApiId:1,Stage:1},
        {ToolFilters:"[@30]",ToolOverrides:"[@31]"},
        {FilterPath:1,Methods:"[s]"},
        {Description:1,Method:1,Name:1,Path:1},
        {Configurations:"[@33]",Enabled:"[s]",Source:"@17"},
        {Description:1,Name:1,ParameterOverrides:"[@34]",ParameterValues:"j"},
        {Description:1,Path:1,Visible:"b"},
        {LambdaArn:1,ToolSchema:"@36"},
        {InlinePayload:"[@37]",S3:"@15"},
        {Description:1,InputSchema:"j",Name:1,OutputSchema:"j"},
        {Endpoint:1,ListingMode:1,McpToolSchema:"@14",ResourcePriority:"n"}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcGatewayTarget { return cfnRuntime.fromCfn(CcGatewayTarget, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target awscc_bedrockagentcore_gateway_target} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcGatewayTargetProps
    */
    public constructor(scope: Construct, id: string, config: CcGatewayTargetProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_bedrockagentcore_gateway_target',
            terraformGeneratorMetadata: {
                providerName: 'awscc',
                providerVersion: '1.112.1'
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
    public _hydrate(config: CcGatewayTargetProps) {
        if (config.credentialProviderConfigurations !== undefined) { this._credentialProviderConfigurations.internalValue = config.credentialProviderConfigurations; }
        if (config.description !== undefined) { this._description = config.description; }
        if (config.gatewayIdentifier !== undefined) { this._gatewayIdentifier = config.gatewayIdentifier; }
        if (config.metadataConfiguration !== undefined) { this._metadataConfiguration.internalValue = config.metadataConfiguration; }
        if (config.name !== undefined) { this._name = config.name; }
        if (config.privateEndpoint !== undefined) { this._privateEndpoint.internalValue = config.privateEndpoint; }
        if (config.targetConfiguration !== undefined) { this._targetConfiguration.internalValue = config.targetConfiguration; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // authorization_data - computed: true, optional: false, required: false
    private _authorizationData = new CcGatewayTarget.AuthorizationDataPropertyOutputReference(this, "authorization_data");
    public get authorizationData() {
        return this._authorizationData;
    }

    // created_at - computed: true, optional: false, required: false
    public get createdAt() {
        return this.getStringAttribute('created_at');
    }

    // credential_provider_configurations - computed: true, optional: true, required: false
    private _credentialProviderConfigurations = new CcGatewayTarget.CredentialProviderConfigurationPropertyList(this, "credential_provider_configurations", false);
    public get credentialProviderConfigurations() {
        return this._credentialProviderConfigurations;
    }
    public putCredentialProviderConfigurations(value: CcGatewayTarget.CredentialProviderConfigurationProperty[] | cdktn.IResolvable) {
        this._credentialProviderConfigurations.internalValue = value;
    }
    public resetCredentialProviderConfigurations() {
        this._credentialProviderConfigurations.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderConfigurationsInput() {
        return this._credentialProviderConfigurations.internalValue;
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

    // gateway_arn - computed: true, optional: false, required: false
    public get gatewayArn() {
        return this.getStringAttribute('gateway_arn');
    }

    // gateway_identifier - computed: true, optional: true, required: false
    private _gatewayIdentifier?: string; 
    public get gatewayIdentifier() {
        return this.getStringAttribute('gateway_identifier');
    }
    public set gatewayIdentifier(value: string) {
        this._gatewayIdentifier = value;
    }
    public resetGatewayIdentifier() {
        this._gatewayIdentifier = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get gatewayIdentifierInput() {
        return this._gatewayIdentifier;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // last_synchronized_at - computed: true, optional: false, required: false
    public get lastSynchronizedAt() {
        return this.getStringAttribute('last_synchronized_at');
    }

    // metadata_configuration - computed: true, optional: true, required: false
    private _metadataConfiguration = new CcGatewayTarget.MetadataConfigurationPropertyOutputReference(this, "metadata_configuration");
    public get metadataConfiguration() {
        return this._metadataConfiguration;
    }
    public putMetadataConfiguration(value: CcGatewayTarget.MetadataConfigurationProperty) {
        this._metadataConfiguration.internalValue = value;
    }
    public resetMetadataConfiguration() {
        this._metadataConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get metadataConfigurationInput() {
        return this._metadataConfiguration.internalValue;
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

    // private_endpoint - computed: true, optional: true, required: false
    private _privateEndpoint = new CcGatewayTarget.PrivateEndpointPropertyOutputReference(this, "private_endpoint");
    public get privateEndpoint() {
        return this._privateEndpoint;
    }
    public putPrivateEndpoint(value: CcGatewayTarget.PrivateEndpointProperty) {
        this._privateEndpoint.internalValue = value;
    }
    public resetPrivateEndpoint() {
        this._privateEndpoint.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get privateEndpointInput() {
        return this._privateEndpoint.internalValue;
    }

    // private_endpoint_managed_resources - computed: true, optional: false, required: false
    private _privateEndpointManagedResources = new CcGatewayTarget.PrivateEndpointManagedResourcesPropertyList(this, "private_endpoint_managed_resources", false);
    public get privateEndpointManagedResources() {
        return this._privateEndpointManagedResources;
    }

    // protocol_type - computed: true, optional: false, required: false
    public get protocolType() {
        return this.getStringAttribute('protocol_type');
    }

    // status - computed: true, optional: false, required: false
    public get status() {
        return this.getStringAttribute('status');
    }

    // status_reasons - computed: true, optional: false, required: false
    public get statusReasons() {
        return this.getListAttribute('status_reasons');
    }

    // target_configuration - computed: false, optional: false, required: true
    private _targetConfiguration = new CcGatewayTarget.TargetConfigurationPropertyOutputReference(this, "target_configuration");
    public get targetConfiguration() {
        return this._targetConfiguration;
    }
    public putTargetConfiguration(value: CcGatewayTarget.TargetConfigurationProperty) {
        this._targetConfiguration.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get targetConfigurationInput() {
        return this._targetConfiguration.internalValue;
    }

    // target_id - computed: true, optional: false, required: false
    public get targetId() {
        return this.getStringAttribute('target_id');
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
            credential_provider_configurations: cdktn.listMapper(ccGatewayTargetCredentialProviderConfigurationPropertyToTerraform, false)(this._credentialProviderConfigurations.internalValue),
            description: cdktn.stringToTerraform(this._description),
            gateway_identifier: cdktn.stringToTerraform(this._gatewayIdentifier),
            metadata_configuration: ccGatewayTargetMetadataConfigurationPropertyToTerraform(this._metadataConfiguration.internalValue),
            name: cdktn.stringToTerraform(this._name),
            private_endpoint: ccGatewayTargetPrivateEndpointPropertyToTerraform(this._privateEndpoint.internalValue),
            target_configuration: ccGatewayTargetTargetConfigurationPropertyToTerraform(this._targetConfiguration.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            credential_provider_configurations: {
                value: cdktn.listMapperHcl(ccGatewayTargetCredentialProviderConfigurationPropertyToHclTerraform, false)(this._credentialProviderConfigurations.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcGatewayTarget.CredentialProviderConfigurationPropertyList",
            },
            description: {
                value: cdktn.stringToHclTerraform(this._description),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            gateway_identifier: {
                value: cdktn.stringToHclTerraform(this._gatewayIdentifier),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            metadata_configuration: {
                value: ccGatewayTargetMetadataConfigurationPropertyToHclTerraform(this._metadataConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcGatewayTarget.MetadataConfigurationProperty",
            },
            name: {
                value: cdktn.stringToHclTerraform(this._name),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            private_endpoint: {
                value: ccGatewayTargetPrivateEndpointPropertyToHclTerraform(this._privateEndpoint.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcGatewayTarget.PrivateEndpointProperty",
            },
            target_configuration: {
                value: ccGatewayTargetTargetConfigurationPropertyToHclTerraform(this._targetConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcGatewayTarget.TargetConfigurationProperty",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccGatewayTargetOauth2PropertyToTerraform(struct?: CcGatewayTarget.Oauth2Property): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccGatewayTargetOauth2PropertyToHclTerraform(struct?: CcGatewayTarget.Oauth2Property): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccGatewayTargetAuthorizationDataPropertyToTerraform(struct?: CcGatewayTarget.AuthorizationDataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccGatewayTargetAuthorizationDataPropertyToHclTerraform(struct?: CcGatewayTarget.AuthorizationDataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccGatewayTargetApiKeyCredentialProviderPropertyToTerraform(struct?: CcGatewayTarget.ApiKeyCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        credential_location: cdktn.stringToTerraform(struct!.credentialLocation),
        credential_parameter_name: cdktn.stringToTerraform(struct!.credentialParameterName),
        credential_prefix: cdktn.stringToTerraform(struct!.credentialPrefix),
        provider_arn: cdktn.stringToTerraform(struct!.providerArn),
    }
}


export function ccGatewayTargetApiKeyCredentialProviderPropertyToHclTerraform(struct?: CcGatewayTarget.ApiKeyCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        credential_location: {
            value: cdktn.stringToHclTerraform(struct!.credentialLocation),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        credential_parameter_name: {
            value: cdktn.stringToHclTerraform(struct!.credentialParameterName),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        credential_prefix: {
            value: cdktn.stringToHclTerraform(struct!.credentialPrefix),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        provider_arn: {
            value: cdktn.stringToHclTerraform(struct!.providerArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetIamCredentialProviderPropertyToTerraform(struct?: CcGatewayTarget.IamCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        region: cdktn.stringToTerraform(struct!.region),
        service: cdktn.stringToTerraform(struct!.service),
    }
}


export function ccGatewayTargetIamCredentialProviderPropertyToHclTerraform(struct?: CcGatewayTarget.IamCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        region: {
            value: cdktn.stringToHclTerraform(struct!.region),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        service: {
            value: cdktn.stringToHclTerraform(struct!.service),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetOAuthCredentialProviderPropertyToTerraform(struct?: CcGatewayTarget.OAuthCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        custom_parameters: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.customParameters),
        default_return_url: cdktn.stringToTerraform(struct!.defaultReturnUrl),
        grant_type: cdktn.stringToTerraform(struct!.grantType),
        provider_arn: cdktn.stringToTerraform(struct!.providerArn),
        scopes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.scopes),
    }
}


export function ccGatewayTargetOAuthCredentialProviderPropertyToHclTerraform(struct?: CcGatewayTarget.OAuthCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        custom_parameters: {
            value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.customParameters),
            isBlock: false,
            type: "map",
            storageClassType: "stringMap",
        },
        default_return_url: {
            value: cdktn.stringToHclTerraform(struct!.defaultReturnUrl),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        grant_type: {
            value: cdktn.stringToHclTerraform(struct!.grantType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        provider_arn: {
            value: cdktn.stringToHclTerraform(struct!.providerArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        scopes: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.scopes),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetCredentialProviderPropertyToTerraform(struct?: CcGatewayTarget.CredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        api_key_credential_provider: ccGatewayTargetApiKeyCredentialProviderPropertyToTerraform(struct!.apiKeyCredentialProvider),
        iam_credential_provider: ccGatewayTargetIamCredentialProviderPropertyToTerraform(struct!.iamCredentialProvider),
        oauth_credential_provider: ccGatewayTargetOAuthCredentialProviderPropertyToTerraform(struct!.oauthCredentialProvider),
    }
}


export function ccGatewayTargetCredentialProviderPropertyToHclTerraform(struct?: CcGatewayTarget.CredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        api_key_credential_provider: {
            value: ccGatewayTargetApiKeyCredentialProviderPropertyToHclTerraform(struct!.apiKeyCredentialProvider),
            isBlock: true,
            type: "struct",
            storageClassType: "ApiKeyCredentialProviderProperty",
        },
        iam_credential_provider: {
            value: ccGatewayTargetIamCredentialProviderPropertyToHclTerraform(struct!.iamCredentialProvider),
            isBlock: true,
            type: "struct",
            storageClassType: "IamCredentialProviderProperty",
        },
        oauth_credential_provider: {
            value: ccGatewayTargetOAuthCredentialProviderPropertyToHclTerraform(struct!.oauthCredentialProvider),
            isBlock: true,
            type: "struct",
            storageClassType: "OAuthCredentialProviderProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetCredentialProviderConfigurationPropertyToTerraform(struct?: CcGatewayTarget.CredentialProviderConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        credential_provider: ccGatewayTargetCredentialProviderPropertyToTerraform(struct!.credentialProvider),
        credential_provider_type: cdktn.stringToTerraform(struct!.credentialProviderType),
    }
}


export function ccGatewayTargetCredentialProviderConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.CredentialProviderConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        credential_provider: {
            value: ccGatewayTargetCredentialProviderPropertyToHclTerraform(struct!.credentialProvider),
            isBlock: true,
            type: "struct",
            storageClassType: "CredentialProviderProperty",
        },
        credential_provider_type: {
            value: cdktn.stringToHclTerraform(struct!.credentialProviderType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetMetadataConfigurationPropertyToTerraform(struct?: CcGatewayTarget.MetadataConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        allowed_query_parameters: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.allowedQueryParameters),
        allowed_request_headers: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.allowedRequestHeaders),
        allowed_response_headers: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.allowedResponseHeaders),
    }
}


export function ccGatewayTargetMetadataConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.MetadataConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        allowed_query_parameters: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.allowedQueryParameters),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        allowed_request_headers: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.allowedRequestHeaders),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        allowed_response_headers: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.allowedResponseHeaders),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetManagedVpcResourcePropertyToTerraform(struct?: CcGatewayTarget.ManagedVpcResourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        endpoint_ip_address_type: cdktn.stringToTerraform(struct!.endpointIpAddressType),
        routing_domain: cdktn.stringToTerraform(struct!.routingDomain),
        security_group_ids: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.securityGroupIds),
        subnet_ids: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.subnetIds),
        tags: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.tags),
        vpc_identifier: cdktn.stringToTerraform(struct!.vpcIdentifier),
    }
}


export function ccGatewayTargetManagedVpcResourcePropertyToHclTerraform(struct?: CcGatewayTarget.ManagedVpcResourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        endpoint_ip_address_type: {
            value: cdktn.stringToHclTerraform(struct!.endpointIpAddressType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        routing_domain: {
            value: cdktn.stringToHclTerraform(struct!.routingDomain),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        security_group_ids: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.securityGroupIds),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        subnet_ids: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.subnetIds),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        tags: {
            value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.tags),
            isBlock: false,
            type: "map",
            storageClassType: "stringMap",
        },
        vpc_identifier: {
            value: cdktn.stringToHclTerraform(struct!.vpcIdentifier),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetSelfManagedLatticeResourcePropertyToTerraform(struct?: CcGatewayTarget.SelfManagedLatticeResourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        resource_configuration_identifier: cdktn.stringToTerraform(struct!.resourceConfigurationIdentifier),
    }
}


export function ccGatewayTargetSelfManagedLatticeResourcePropertyToHclTerraform(struct?: CcGatewayTarget.SelfManagedLatticeResourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        resource_configuration_identifier: {
            value: cdktn.stringToHclTerraform(struct!.resourceConfigurationIdentifier),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetPrivateEndpointPropertyToTerraform(struct?: CcGatewayTarget.PrivateEndpointProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        managed_vpc_resource: ccGatewayTargetManagedVpcResourcePropertyToTerraform(struct!.managedVpcResource),
        self_managed_lattice_resource: ccGatewayTargetSelfManagedLatticeResourcePropertyToTerraform(struct!.selfManagedLatticeResource),
    }
}


export function ccGatewayTargetPrivateEndpointPropertyToHclTerraform(struct?: CcGatewayTarget.PrivateEndpointProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        managed_vpc_resource: {
            value: ccGatewayTargetManagedVpcResourcePropertyToHclTerraform(struct!.managedVpcResource),
            isBlock: true,
            type: "struct",
            storageClassType: "ManagedVpcResourceProperty",
        },
        self_managed_lattice_resource: {
            value: ccGatewayTargetSelfManagedLatticeResourcePropertyToHclTerraform(struct!.selfManagedLatticeResource),
            isBlock: true,
            type: "struct",
            storageClassType: "SelfManagedLatticeResourceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetPrivateEndpointManagedResourcesPropertyToTerraform(struct?: CcGatewayTarget.PrivateEndpointManagedResourcesProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccGatewayTargetPrivateEndpointManagedResourcesPropertyToHclTerraform(struct?: CcGatewayTarget.PrivateEndpointManagedResourcesProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccGatewayTargetS3ConfigurationPropertyToTerraform(struct?: CcGatewayTarget.S3ConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_owner_account_id: cdktn.stringToTerraform(struct!.bucketOwnerAccountId),
        uri: cdktn.stringToTerraform(struct!.uri),
    }
}


export function ccGatewayTargetS3ConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.S3ConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        bucket_owner_account_id: {
            value: cdktn.stringToHclTerraform(struct!.bucketOwnerAccountId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        uri: {
            value: cdktn.stringToHclTerraform(struct!.uri),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetApiSchemaConfigurationPropertyToTerraform(struct?: CcGatewayTarget.ApiSchemaConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        inline_payload: cdktn.stringToTerraform(struct!.inlinePayload),
        s3: ccGatewayTargetS3ConfigurationPropertyToTerraform(struct!.s3),
    }
}


export function ccGatewayTargetApiSchemaConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.ApiSchemaConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        inline_payload: {
            value: cdktn.stringToHclTerraform(struct!.inlinePayload),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        s3: {
            value: ccGatewayTargetS3ConfigurationPropertyToHclTerraform(struct!.s3),
            isBlock: true,
            type: "struct",
            storageClassType: "S3ConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetHttpApiSchemaConfigurationPropertyToTerraform(struct?: CcGatewayTarget.HttpApiSchemaConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        source: ccGatewayTargetApiSchemaConfigurationPropertyToTerraform(struct!.source),
    }
}


export function ccGatewayTargetHttpApiSchemaConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.HttpApiSchemaConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        source: {
            value: ccGatewayTargetApiSchemaConfigurationPropertyToHclTerraform(struct!.source),
            isBlock: true,
            type: "struct",
            storageClassType: "ApiSchemaConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetRuntimeTargetConfigurationPropertyToTerraform(struct?: CcGatewayTarget.RuntimeTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        arn: cdktn.stringToTerraform(struct!.arn),
        qualifier: cdktn.stringToTerraform(struct!.qualifier),
        schema: ccGatewayTargetHttpApiSchemaConfigurationPropertyToTerraform(struct!.schema),
    }
}


export function ccGatewayTargetRuntimeTargetConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.RuntimeTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        arn: {
            value: cdktn.stringToHclTerraform(struct!.arn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        qualifier: {
            value: cdktn.stringToHclTerraform(struct!.qualifier),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        schema: {
            value: ccGatewayTargetHttpApiSchemaConfigurationPropertyToHclTerraform(struct!.schema),
            isBlock: true,
            type: "struct",
            storageClassType: "HttpApiSchemaConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetHttpConnectorSourcePropertyToTerraform(struct?: CcGatewayTarget.HttpConnectorSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        connector_id: cdktn.stringToTerraform(struct!.connectorId),
    }
}


export function ccGatewayTargetHttpConnectorSourcePropertyToHclTerraform(struct?: CcGatewayTarget.HttpConnectorSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        connector_id: {
            value: cdktn.stringToHclTerraform(struct!.connectorId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetHttpConnectorTargetConfigurationPropertyToTerraform(struct?: CcGatewayTarget.HttpConnectorTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        parameters: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.parameters),
        source: ccGatewayTargetHttpConnectorSourcePropertyToTerraform(struct!.source),
    }
}


export function ccGatewayTargetHttpConnectorTargetConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.HttpConnectorTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        parameters: {
            value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.parameters),
            isBlock: false,
            type: "map",
            storageClassType: "stringMap",
        },
        source: {
            value: ccGatewayTargetHttpConnectorSourcePropertyToHclTerraform(struct!.source),
            isBlock: true,
            type: "struct",
            storageClassType: "HttpConnectorSourceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetTargetConfigurationHttpPassthroughSchemaSourceS3PropertyToTerraform(struct?: CcGatewayTarget.TargetConfigurationHttpPassthroughSchemaSourceS3Property | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_owner_account_id: cdktn.stringToTerraform(struct!.bucketOwnerAccountId),
        uri: cdktn.stringToTerraform(struct!.uri),
    }
}


export function ccGatewayTargetTargetConfigurationHttpPassthroughSchemaSourceS3PropertyToHclTerraform(struct?: CcGatewayTarget.TargetConfigurationHttpPassthroughSchemaSourceS3Property | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        bucket_owner_account_id: {
            value: cdktn.stringToHclTerraform(struct!.bucketOwnerAccountId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        uri: {
            value: cdktn.stringToHclTerraform(struct!.uri),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetSourcePropertyToTerraform(struct?: CcGatewayTarget.SourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        inline_payload: cdktn.stringToTerraform(struct!.inlinePayload),
        s3: ccGatewayTargetTargetConfigurationHttpPassthroughSchemaSourceS3PropertyToTerraform(struct!.s3),
    }
}


export function ccGatewayTargetSourcePropertyToHclTerraform(struct?: CcGatewayTarget.SourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        inline_payload: {
            value: cdktn.stringToHclTerraform(struct!.inlinePayload),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        s3: {
            value: ccGatewayTargetTargetConfigurationHttpPassthroughSchemaSourceS3PropertyToHclTerraform(struct!.s3),
            isBlock: true,
            type: "struct",
            storageClassType: "TargetConfigurationHttpPassthroughSchemaSourceS3Property",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetSchemaPropertyToTerraform(struct?: CcGatewayTarget.SchemaProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        source: ccGatewayTargetSourcePropertyToTerraform(struct!.source),
    }
}


export function ccGatewayTargetSchemaPropertyToHclTerraform(struct?: CcGatewayTarget.SchemaProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        source: {
            value: ccGatewayTargetSourcePropertyToHclTerraform(struct!.source),
            isBlock: true,
            type: "struct",
            storageClassType: "SourceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetStickinessConfigurationPropertyToTerraform(struct?: CcGatewayTarget.StickinessConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        identifier: cdktn.stringToTerraform(struct!.identifier),
        timeout: cdktn.numberToTerraform(struct!.timeout),
    }
}


export function ccGatewayTargetStickinessConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.StickinessConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        identifier: {
            value: cdktn.stringToHclTerraform(struct!.identifier),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        timeout: {
            value: cdktn.numberToHclTerraform(struct!.timeout),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetPassthroughTargetConfigurationPropertyToTerraform(struct?: CcGatewayTarget.PassthroughTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        endpoint: cdktn.stringToTerraform(struct!.endpoint),
        protocol_type: cdktn.stringToTerraform(struct!.protocolType),
        schema: ccGatewayTargetSchemaPropertyToTerraform(struct!.schema),
        stickiness_configuration: ccGatewayTargetStickinessConfigurationPropertyToTerraform(struct!.stickinessConfiguration),
    }
}


export function ccGatewayTargetPassthroughTargetConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.PassthroughTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        endpoint: {
            value: cdktn.stringToHclTerraform(struct!.endpoint),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        protocol_type: {
            value: cdktn.stringToHclTerraform(struct!.protocolType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        schema: {
            value: ccGatewayTargetSchemaPropertyToHclTerraform(struct!.schema),
            isBlock: true,
            type: "struct",
            storageClassType: "SchemaProperty",
        },
        stickiness_configuration: {
            value: ccGatewayTargetStickinessConfigurationPropertyToHclTerraform(struct!.stickinessConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "StickinessConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetHttpTargetConfigurationPropertyToTerraform(struct?: CcGatewayTarget.HttpTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        agentcore_runtime: ccGatewayTargetRuntimeTargetConfigurationPropertyToTerraform(struct!.agentcoreRuntime),
        connector: ccGatewayTargetHttpConnectorTargetConfigurationPropertyToTerraform(struct!.connector),
        passthrough: ccGatewayTargetPassthroughTargetConfigurationPropertyToTerraform(struct!.passthrough),
    }
}


export function ccGatewayTargetHttpTargetConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.HttpTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        agentcore_runtime: {
            value: ccGatewayTargetRuntimeTargetConfigurationPropertyToHclTerraform(struct!.agentcoreRuntime),
            isBlock: true,
            type: "struct",
            storageClassType: "RuntimeTargetConfigurationProperty",
        },
        connector: {
            value: ccGatewayTargetHttpConnectorTargetConfigurationPropertyToHclTerraform(struct!.connector),
            isBlock: true,
            type: "struct",
            storageClassType: "HttpConnectorTargetConfigurationProperty",
        },
        passthrough: {
            value: ccGatewayTargetPassthroughTargetConfigurationPropertyToHclTerraform(struct!.passthrough),
            isBlock: true,
            type: "struct",
            storageClassType: "PassthroughTargetConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetInferenceConnectorSourcePropertyToTerraform(struct?: CcGatewayTarget.InferenceConnectorSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        connector_id: cdktn.stringToTerraform(struct!.connectorId),
    }
}


export function ccGatewayTargetInferenceConnectorSourcePropertyToHclTerraform(struct?: CcGatewayTarget.InferenceConnectorSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        connector_id: {
            value: cdktn.stringToHclTerraform(struct!.connectorId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetInferenceConnectorTargetConfigurationPropertyToTerraform(struct?: CcGatewayTarget.InferenceConnectorTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        source: ccGatewayTargetInferenceConnectorSourcePropertyToTerraform(struct!.source),
    }
}


export function ccGatewayTargetInferenceConnectorTargetConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.InferenceConnectorTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        source: {
            value: ccGatewayTargetInferenceConnectorSourcePropertyToHclTerraform(struct!.source),
            isBlock: true,
            type: "struct",
            storageClassType: "InferenceConnectorSourceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetProviderPrefixPropertyToTerraform(struct?: CcGatewayTarget.ProviderPrefixProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        separator: cdktn.stringToTerraform(struct!.separator),
        strip: cdktn.booleanToTerraform(struct!.strip),
    }
}


export function ccGatewayTargetProviderPrefixPropertyToHclTerraform(struct?: CcGatewayTarget.ProviderPrefixProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        separator: {
            value: cdktn.stringToHclTerraform(struct!.separator),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        strip: {
            value: cdktn.booleanToHclTerraform(struct!.strip),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetModelMappingPropertyToTerraform(struct?: CcGatewayTarget.ModelMappingProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        provider_prefix: ccGatewayTargetProviderPrefixPropertyToTerraform(struct!.providerPrefix),
    }
}


export function ccGatewayTargetModelMappingPropertyToHclTerraform(struct?: CcGatewayTarget.ModelMappingProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        provider_prefix: {
            value: ccGatewayTargetProviderPrefixPropertyToHclTerraform(struct!.providerPrefix),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderPrefixProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetModelEntryPropertyToTerraform(struct?: CcGatewayTarget.ModelEntryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        model: cdktn.stringToTerraform(struct!.model),
    }
}


export function ccGatewayTargetModelEntryPropertyToHclTerraform(struct?: CcGatewayTarget.ModelEntryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        model: {
            value: cdktn.stringToHclTerraform(struct!.model),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetInferenceOperationConfigurationPropertyToTerraform(struct?: CcGatewayTarget.InferenceOperationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        models: cdktn.listMapper(ccGatewayTargetModelEntryPropertyToTerraform, false)(struct!.models),
        path: cdktn.stringToTerraform(struct!.path),
        provider_path: cdktn.stringToTerraform(struct!.providerPath),
    }
}


export function ccGatewayTargetInferenceOperationConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.InferenceOperationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        models: {
            value: cdktn.listMapperHcl(ccGatewayTargetModelEntryPropertyToHclTerraform, false)(struct!.models),
            isBlock: true,
            type: "list",
            storageClassType: "ModelEntryPropertyList",
        },
        path: {
            value: cdktn.stringToHclTerraform(struct!.path),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        provider_path: {
            value: cdktn.stringToHclTerraform(struct!.providerPath),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetInferenceProviderTargetConfigurationPropertyToTerraform(struct?: CcGatewayTarget.InferenceProviderTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        endpoint: cdktn.stringToTerraform(struct!.endpoint),
        model_mapping: ccGatewayTargetModelMappingPropertyToTerraform(struct!.modelMapping),
        operations: cdktn.listMapper(ccGatewayTargetInferenceOperationConfigurationPropertyToTerraform, false)(struct!.operations),
    }
}


export function ccGatewayTargetInferenceProviderTargetConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.InferenceProviderTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        endpoint: {
            value: cdktn.stringToHclTerraform(struct!.endpoint),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        model_mapping: {
            value: ccGatewayTargetModelMappingPropertyToHclTerraform(struct!.modelMapping),
            isBlock: true,
            type: "struct",
            storageClassType: "ModelMappingProperty",
        },
        operations: {
            value: cdktn.listMapperHcl(ccGatewayTargetInferenceOperationConfigurationPropertyToHclTerraform, false)(struct!.operations),
            isBlock: true,
            type: "list",
            storageClassType: "InferenceOperationConfigurationPropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetInferenceTargetConfigurationPropertyToTerraform(struct?: CcGatewayTarget.InferenceTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        connector: ccGatewayTargetInferenceConnectorTargetConfigurationPropertyToTerraform(struct!.connector),
        provider: ccGatewayTargetInferenceProviderTargetConfigurationPropertyToTerraform(struct!.provider),
    }
}


export function ccGatewayTargetInferenceTargetConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.InferenceTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        connector: {
            value: ccGatewayTargetInferenceConnectorTargetConfigurationPropertyToHclTerraform(struct!.connector),
            isBlock: true,
            type: "struct",
            storageClassType: "InferenceConnectorTargetConfigurationProperty",
        },
        provider: {
            value: ccGatewayTargetInferenceProviderTargetConfigurationPropertyToHclTerraform(struct!.provider),
            isBlock: true,
            type: "struct",
            storageClassType: "InferenceProviderTargetConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetApiGatewayToolFilterPropertyToTerraform(struct?: CcGatewayTarget.ApiGatewayToolFilterProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        filter_path: cdktn.stringToTerraform(struct!.filterPath),
        methods: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.methods),
    }
}


export function ccGatewayTargetApiGatewayToolFilterPropertyToHclTerraform(struct?: CcGatewayTarget.ApiGatewayToolFilterProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        filter_path: {
            value: cdktn.stringToHclTerraform(struct!.filterPath),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        methods: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.methods),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetApiGatewayToolOverridePropertyToTerraform(struct?: CcGatewayTarget.ApiGatewayToolOverrideProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        description: cdktn.stringToTerraform(struct!.description),
        method: cdktn.stringToTerraform(struct!.method),
        name: cdktn.stringToTerraform(struct!.name),
        path: cdktn.stringToTerraform(struct!.path),
    }
}


export function ccGatewayTargetApiGatewayToolOverridePropertyToHclTerraform(struct?: CcGatewayTarget.ApiGatewayToolOverrideProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        description: {
            value: cdktn.stringToHclTerraform(struct!.description),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        method: {
            value: cdktn.stringToHclTerraform(struct!.method),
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
        path: {
            value: cdktn.stringToHclTerraform(struct!.path),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetApiGatewayToolConfigurationPropertyToTerraform(struct?: CcGatewayTarget.ApiGatewayToolConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        tool_filters: cdktn.listMapper(ccGatewayTargetApiGatewayToolFilterPropertyToTerraform, false)(struct!.toolFilters),
        tool_overrides: cdktn.listMapper(ccGatewayTargetApiGatewayToolOverridePropertyToTerraform, false)(struct!.toolOverrides),
    }
}


export function ccGatewayTargetApiGatewayToolConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.ApiGatewayToolConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        tool_filters: {
            value: cdktn.listMapperHcl(ccGatewayTargetApiGatewayToolFilterPropertyToHclTerraform, false)(struct!.toolFilters),
            isBlock: true,
            type: "list",
            storageClassType: "ApiGatewayToolFilterPropertyList",
        },
        tool_overrides: {
            value: cdktn.listMapperHcl(ccGatewayTargetApiGatewayToolOverridePropertyToHclTerraform, false)(struct!.toolOverrides),
            isBlock: true,
            type: "list",
            storageClassType: "ApiGatewayToolOverridePropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetApiGatewayTargetConfigurationPropertyToTerraform(struct?: CcGatewayTarget.ApiGatewayTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        api_gateway_tool_configuration: ccGatewayTargetApiGatewayToolConfigurationPropertyToTerraform(struct!.apiGatewayToolConfiguration),
        rest_api_id: cdktn.stringToTerraform(struct!.restApiId),
        stage: cdktn.stringToTerraform(struct!.stage),
    }
}


export function ccGatewayTargetApiGatewayTargetConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.ApiGatewayTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        api_gateway_tool_configuration: {
            value: ccGatewayTargetApiGatewayToolConfigurationPropertyToHclTerraform(struct!.apiGatewayToolConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ApiGatewayToolConfigurationProperty",
        },
        rest_api_id: {
            value: cdktn.stringToHclTerraform(struct!.restApiId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        stage: {
            value: cdktn.stringToHclTerraform(struct!.stage),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetConnectorParameterOverridePropertyToTerraform(struct?: CcGatewayTarget.ConnectorParameterOverrideProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        description: cdktn.stringToTerraform(struct!.description),
        path: cdktn.stringToTerraform(struct!.path),
        visible: cdktn.booleanToTerraform(struct!.visible),
    }
}


export function ccGatewayTargetConnectorParameterOverridePropertyToHclTerraform(struct?: CcGatewayTarget.ConnectorParameterOverrideProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        description: {
            value: cdktn.stringToHclTerraform(struct!.description),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        path: {
            value: cdktn.stringToHclTerraform(struct!.path),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        visible: {
            value: cdktn.booleanToHclTerraform(struct!.visible),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetConnectorConfigurationPropertyToTerraform(struct?: CcGatewayTarget.ConnectorConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        description: cdktn.stringToTerraform(struct!.description),
        name: cdktn.stringToTerraform(struct!.name),
        parameter_overrides: cdktn.listMapper(ccGatewayTargetConnectorParameterOverridePropertyToTerraform, false)(struct!.parameterOverrides),
        parameter_values: cdktn.stringToTerraform(struct!.parameterValues),
    }
}


export function ccGatewayTargetConnectorConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.ConnectorConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        description: {
            value: cdktn.stringToHclTerraform(struct!.description),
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
        parameter_overrides: {
            value: cdktn.listMapperHcl(ccGatewayTargetConnectorParameterOverridePropertyToHclTerraform, false)(struct!.parameterOverrides),
            isBlock: true,
            type: "list",
            storageClassType: "ConnectorParameterOverridePropertyList",
        },
        parameter_values: {
            value: cdktn.stringToHclTerraform(struct!.parameterValues),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetConnectorSourcePropertyToTerraform(struct?: CcGatewayTarget.ConnectorSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        connector_id: cdktn.stringToTerraform(struct!.connectorId),
    }
}


export function ccGatewayTargetConnectorSourcePropertyToHclTerraform(struct?: CcGatewayTarget.ConnectorSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        connector_id: {
            value: cdktn.stringToHclTerraform(struct!.connectorId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetConnectorTargetConfigurationPropertyToTerraform(struct?: CcGatewayTarget.ConnectorTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        configurations: cdktn.listMapper(ccGatewayTargetConnectorConfigurationPropertyToTerraform, false)(struct!.configurations),
        enabled: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.enabled),
        source: ccGatewayTargetConnectorSourcePropertyToTerraform(struct!.source),
    }
}


export function ccGatewayTargetConnectorTargetConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.ConnectorTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        configurations: {
            value: cdktn.listMapperHcl(ccGatewayTargetConnectorConfigurationPropertyToHclTerraform, false)(struct!.configurations),
            isBlock: true,
            type: "list",
            storageClassType: "ConnectorConfigurationPropertyList",
        },
        enabled: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.enabled),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        source: {
            value: ccGatewayTargetConnectorSourcePropertyToHclTerraform(struct!.source),
            isBlock: true,
            type: "struct",
            storageClassType: "ConnectorSourceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetToolDefinitionPropertyToTerraform(struct?: CcGatewayTarget.ToolDefinitionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        description: cdktn.stringToTerraform(struct!.description),
        input_schema: cdktn.stringToTerraform(struct!.inputSchema),
        name: cdktn.stringToTerraform(struct!.name),
        output_schema: cdktn.stringToTerraform(struct!.outputSchema),
    }
}


export function ccGatewayTargetToolDefinitionPropertyToHclTerraform(struct?: CcGatewayTarget.ToolDefinitionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        description: {
            value: cdktn.stringToHclTerraform(struct!.description),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        input_schema: {
            value: cdktn.stringToHclTerraform(struct!.inputSchema),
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
        output_schema: {
            value: cdktn.stringToHclTerraform(struct!.outputSchema),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetTargetConfigurationMcpLambdaToolSchemaS3PropertyToTerraform(struct?: CcGatewayTarget.TargetConfigurationMcpLambdaToolSchemaS3Property | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_owner_account_id: cdktn.stringToTerraform(struct!.bucketOwnerAccountId),
        uri: cdktn.stringToTerraform(struct!.uri),
    }
}


export function ccGatewayTargetTargetConfigurationMcpLambdaToolSchemaS3PropertyToHclTerraform(struct?: CcGatewayTarget.TargetConfigurationMcpLambdaToolSchemaS3Property | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        bucket_owner_account_id: {
            value: cdktn.stringToHclTerraform(struct!.bucketOwnerAccountId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        uri: {
            value: cdktn.stringToHclTerraform(struct!.uri),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetToolSchemaPropertyToTerraform(struct?: CcGatewayTarget.ToolSchemaProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        inline_payload: cdktn.listMapper(ccGatewayTargetToolDefinitionPropertyToTerraform, false)(struct!.inlinePayload),
        s3: ccGatewayTargetTargetConfigurationMcpLambdaToolSchemaS3PropertyToTerraform(struct!.s3),
    }
}


export function ccGatewayTargetToolSchemaPropertyToHclTerraform(struct?: CcGatewayTarget.ToolSchemaProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        inline_payload: {
            value: cdktn.listMapperHcl(ccGatewayTargetToolDefinitionPropertyToHclTerraform, false)(struct!.inlinePayload),
            isBlock: true,
            type: "list",
            storageClassType: "ToolDefinitionPropertyList",
        },
        s3: {
            value: ccGatewayTargetTargetConfigurationMcpLambdaToolSchemaS3PropertyToHclTerraform(struct!.s3),
            isBlock: true,
            type: "struct",
            storageClassType: "TargetConfigurationMcpLambdaToolSchemaS3Property",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetMcpLambdaTargetConfigurationPropertyToTerraform(struct?: CcGatewayTarget.McpLambdaTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        lambda_arn: cdktn.stringToTerraform(struct!.lambdaArn),
        tool_schema: ccGatewayTargetToolSchemaPropertyToTerraform(struct!.toolSchema),
    }
}


export function ccGatewayTargetMcpLambdaTargetConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.McpLambdaTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        lambda_arn: {
            value: cdktn.stringToHclTerraform(struct!.lambdaArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        tool_schema: {
            value: ccGatewayTargetToolSchemaPropertyToHclTerraform(struct!.toolSchema),
            isBlock: true,
            type: "struct",
            storageClassType: "ToolSchemaProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetTargetConfigurationMcpMcpServerMcpToolSchemaS3PropertyToTerraform(struct?: CcGatewayTarget.TargetConfigurationMcpMcpServerMcpToolSchemaS3Property | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_owner_account_id: cdktn.stringToTerraform(struct!.bucketOwnerAccountId),
        uri: cdktn.stringToTerraform(struct!.uri),
    }
}


export function ccGatewayTargetTargetConfigurationMcpMcpServerMcpToolSchemaS3PropertyToHclTerraform(struct?: CcGatewayTarget.TargetConfigurationMcpMcpServerMcpToolSchemaS3Property | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        bucket_owner_account_id: {
            value: cdktn.stringToHclTerraform(struct!.bucketOwnerAccountId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        uri: {
            value: cdktn.stringToHclTerraform(struct!.uri),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetMcpToolSchemaConfigurationPropertyToTerraform(struct?: CcGatewayTarget.McpToolSchemaConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        inline_payload: cdktn.stringToTerraform(struct!.inlinePayload),
        s3: ccGatewayTargetTargetConfigurationMcpMcpServerMcpToolSchemaS3PropertyToTerraform(struct!.s3),
    }
}


export function ccGatewayTargetMcpToolSchemaConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.McpToolSchemaConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        inline_payload: {
            value: cdktn.stringToHclTerraform(struct!.inlinePayload),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        s3: {
            value: ccGatewayTargetTargetConfigurationMcpMcpServerMcpToolSchemaS3PropertyToHclTerraform(struct!.s3),
            isBlock: true,
            type: "struct",
            storageClassType: "TargetConfigurationMcpMcpServerMcpToolSchemaS3Property",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetMcpServerTargetConfigurationPropertyToTerraform(struct?: CcGatewayTarget.McpServerTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        endpoint: cdktn.stringToTerraform(struct!.endpoint),
        listing_mode: cdktn.stringToTerraform(struct!.listingMode),
        mcp_tool_schema: ccGatewayTargetMcpToolSchemaConfigurationPropertyToTerraform(struct!.mcpToolSchema),
        resource_priority: cdktn.numberToTerraform(struct!.resourcePriority),
    }
}


export function ccGatewayTargetMcpServerTargetConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.McpServerTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        endpoint: {
            value: cdktn.stringToHclTerraform(struct!.endpoint),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        listing_mode: {
            value: cdktn.stringToHclTerraform(struct!.listingMode),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        mcp_tool_schema: {
            value: ccGatewayTargetMcpToolSchemaConfigurationPropertyToHclTerraform(struct!.mcpToolSchema),
            isBlock: true,
            type: "struct",
            storageClassType: "McpToolSchemaConfigurationProperty",
        },
        resource_priority: {
            value: cdktn.numberToHclTerraform(struct!.resourcePriority),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetTargetConfigurationMcpOpenApiSchemaS3PropertyToTerraform(struct?: CcGatewayTarget.TargetConfigurationMcpOpenApiSchemaS3Property | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_owner_account_id: cdktn.stringToTerraform(struct!.bucketOwnerAccountId),
        uri: cdktn.stringToTerraform(struct!.uri),
    }
}


export function ccGatewayTargetTargetConfigurationMcpOpenApiSchemaS3PropertyToHclTerraform(struct?: CcGatewayTarget.TargetConfigurationMcpOpenApiSchemaS3Property | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        bucket_owner_account_id: {
            value: cdktn.stringToHclTerraform(struct!.bucketOwnerAccountId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        uri: {
            value: cdktn.stringToHclTerraform(struct!.uri),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetOpenApiSchemaPropertyToTerraform(struct?: CcGatewayTarget.OpenApiSchemaProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        inline_payload: cdktn.stringToTerraform(struct!.inlinePayload),
        s3: ccGatewayTargetTargetConfigurationMcpOpenApiSchemaS3PropertyToTerraform(struct!.s3),
    }
}


export function ccGatewayTargetOpenApiSchemaPropertyToHclTerraform(struct?: CcGatewayTarget.OpenApiSchemaProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        inline_payload: {
            value: cdktn.stringToHclTerraform(struct!.inlinePayload),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        s3: {
            value: ccGatewayTargetTargetConfigurationMcpOpenApiSchemaS3PropertyToHclTerraform(struct!.s3),
            isBlock: true,
            type: "struct",
            storageClassType: "TargetConfigurationMcpOpenApiSchemaS3Property",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetTargetConfigurationMcpSmithyModelS3PropertyToTerraform(struct?: CcGatewayTarget.TargetConfigurationMcpSmithyModelS3Property | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_owner_account_id: cdktn.stringToTerraform(struct!.bucketOwnerAccountId),
        uri: cdktn.stringToTerraform(struct!.uri),
    }
}


export function ccGatewayTargetTargetConfigurationMcpSmithyModelS3PropertyToHclTerraform(struct?: CcGatewayTarget.TargetConfigurationMcpSmithyModelS3Property | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        bucket_owner_account_id: {
            value: cdktn.stringToHclTerraform(struct!.bucketOwnerAccountId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        uri: {
            value: cdktn.stringToHclTerraform(struct!.uri),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetSmithyModelPropertyToTerraform(struct?: CcGatewayTarget.SmithyModelProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        inline_payload: cdktn.stringToTerraform(struct!.inlinePayload),
        s3: ccGatewayTargetTargetConfigurationMcpSmithyModelS3PropertyToTerraform(struct!.s3),
    }
}


export function ccGatewayTargetSmithyModelPropertyToHclTerraform(struct?: CcGatewayTarget.SmithyModelProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        inline_payload: {
            value: cdktn.stringToHclTerraform(struct!.inlinePayload),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        s3: {
            value: ccGatewayTargetTargetConfigurationMcpSmithyModelS3PropertyToHclTerraform(struct!.s3),
            isBlock: true,
            type: "struct",
            storageClassType: "TargetConfigurationMcpSmithyModelS3Property",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetMcpTargetConfigurationPropertyToTerraform(struct?: CcGatewayTarget.McpTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        api_gateway: ccGatewayTargetApiGatewayTargetConfigurationPropertyToTerraform(struct!.apiGateway),
        connector: ccGatewayTargetConnectorTargetConfigurationPropertyToTerraform(struct!.connector),
        lambda: ccGatewayTargetMcpLambdaTargetConfigurationPropertyToTerraform(struct!.lambda),
        mcp_server: ccGatewayTargetMcpServerTargetConfigurationPropertyToTerraform(struct!.mcpServer),
        open_api_schema: ccGatewayTargetOpenApiSchemaPropertyToTerraform(struct!.openApiSchema),
        smithy_model: ccGatewayTargetSmithyModelPropertyToTerraform(struct!.smithyModel),
    }
}


export function ccGatewayTargetMcpTargetConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.McpTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        api_gateway: {
            value: ccGatewayTargetApiGatewayTargetConfigurationPropertyToHclTerraform(struct!.apiGateway),
            isBlock: true,
            type: "struct",
            storageClassType: "ApiGatewayTargetConfigurationProperty",
        },
        connector: {
            value: ccGatewayTargetConnectorTargetConfigurationPropertyToHclTerraform(struct!.connector),
            isBlock: true,
            type: "struct",
            storageClassType: "ConnectorTargetConfigurationProperty",
        },
        lambda: {
            value: ccGatewayTargetMcpLambdaTargetConfigurationPropertyToHclTerraform(struct!.lambda),
            isBlock: true,
            type: "struct",
            storageClassType: "McpLambdaTargetConfigurationProperty",
        },
        mcp_server: {
            value: ccGatewayTargetMcpServerTargetConfigurationPropertyToHclTerraform(struct!.mcpServer),
            isBlock: true,
            type: "struct",
            storageClassType: "McpServerTargetConfigurationProperty",
        },
        open_api_schema: {
            value: ccGatewayTargetOpenApiSchemaPropertyToHclTerraform(struct!.openApiSchema),
            isBlock: true,
            type: "struct",
            storageClassType: "OpenApiSchemaProperty",
        },
        smithy_model: {
            value: ccGatewayTargetSmithyModelPropertyToHclTerraform(struct!.smithyModel),
            isBlock: true,
            type: "struct",
            storageClassType: "SmithyModelProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGatewayTargetTargetConfigurationPropertyToTerraform(struct?: CcGatewayTarget.TargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        http: ccGatewayTargetHttpTargetConfigurationPropertyToTerraform(struct!.http),
        inference: ccGatewayTargetInferenceTargetConfigurationPropertyToTerraform(struct!.inference),
        mcp: ccGatewayTargetMcpTargetConfigurationPropertyToTerraform(struct!.mcp),
    }
}


export function ccGatewayTargetTargetConfigurationPropertyToHclTerraform(struct?: CcGatewayTarget.TargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        http: {
            value: ccGatewayTargetHttpTargetConfigurationPropertyToHclTerraform(struct!.http),
            isBlock: true,
            type: "struct",
            storageClassType: "HttpTargetConfigurationProperty",
        },
        inference: {
            value: ccGatewayTargetInferenceTargetConfigurationPropertyToHclTerraform(struct!.inference),
            isBlock: true,
            type: "struct",
            storageClassType: "InferenceTargetConfigurationProperty",
        },
        mcp: {
            value: ccGatewayTargetMcpTargetConfigurationPropertyToHclTerraform(struct!.mcp),
            isBlock: true,
            type: "struct",
            storageClassType: "McpTargetConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export namespace CcGatewayTarget {
export interface Oauth2Property {
}
export class Oauth2PropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): Oauth2Property | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: Oauth2Property | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_url - computed: true, optional: false, required: false
    public get authorizationUrl() {
        return this.getStringAttribute('authorization_url');
    }

    // user_id - computed: true, optional: false, required: false
    public get userId() {
        return this.getStringAttribute('user_id');
    }
}
export interface AuthorizationDataProperty {
}
export class AuthorizationDataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AuthorizationDataProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AuthorizationDataProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // oauth_2 - computed: true, optional: false, required: false
    private _oauth2 = new Oauth2PropertyOutputReference(this, "oauth_2");
    public get oauth2() {
        return this._oauth2;
    }
}
export interface ApiKeyCredentialProviderProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#credential_location CcGatewayTarget#credential_location}
    */
    readonly credentialLocation?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#credential_parameter_name CcGatewayTarget#credential_parameter_name}
    */
    readonly credentialParameterName?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#credential_prefix CcGatewayTarget#credential_prefix}
    */
    readonly credentialPrefix?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#provider_arn CcGatewayTarget#provider_arn}
    */
    readonly providerArn?: string;
}
export class ApiKeyCredentialProviderPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ApiKeyCredentialProviderProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._credentialLocation !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialLocation = this._credentialLocation;
        }
        if (this._credentialParameterName !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialParameterName = this._credentialParameterName;
        }
        if (this._credentialPrefix !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialPrefix = this._credentialPrefix;
        }
        if (this._providerArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.providerArn = this._providerArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ApiKeyCredentialProviderProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._credentialLocation = undefined;
            this._credentialParameterName = undefined;
            this._credentialPrefix = undefined;
            this._providerArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._credentialLocation = value.credentialLocation;
            this._credentialParameterName = value.credentialParameterName;
            this._credentialPrefix = value.credentialPrefix;
            this._providerArn = value.providerArn;
        }
    }

    // credential_location - computed: true, optional: true, required: false
    private _credentialLocation?: string; 
    public get credentialLocation() {
        return this.getStringAttribute('credential_location');
    }
    public set credentialLocation(value: string) {
        this._credentialLocation = value;
    }
    public resetCredentialLocation() {
        this._credentialLocation = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialLocationInput() {
        return this._credentialLocation;
    }

    // credential_parameter_name - computed: true, optional: true, required: false
    private _credentialParameterName?: string; 
    public get credentialParameterName() {
        return this.getStringAttribute('credential_parameter_name');
    }
    public set credentialParameterName(value: string) {
        this._credentialParameterName = value;
    }
    public resetCredentialParameterName() {
        this._credentialParameterName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialParameterNameInput() {
        return this._credentialParameterName;
    }

    // credential_prefix - computed: true, optional: true, required: false
    private _credentialPrefix?: string; 
    public get credentialPrefix() {
        return this.getStringAttribute('credential_prefix');
    }
    public set credentialPrefix(value: string) {
        this._credentialPrefix = value;
    }
    public resetCredentialPrefix() {
        this._credentialPrefix = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialPrefixInput() {
        return this._credentialPrefix;
    }

    // provider_arn - computed: true, optional: true, required: false
    private _providerArn?: string; 
    public get providerArn() {
        return this.getStringAttribute('provider_arn');
    }
    public set providerArn(value: string) {
        this._providerArn = value;
    }
    public resetProviderArn() {
        this._providerArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get providerArnInput() {
        return this._providerArn;
    }
}
export interface IamCredentialProviderProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#region CcGatewayTarget#region}
    */
    readonly region?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#service CcGatewayTarget#service}
    */
    readonly service?: string;
}
export class IamCredentialProviderPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): IamCredentialProviderProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._region !== undefined) {
            hasAnyValues = true;
            internalValueResult.region = this._region;
        }
        if (this._service !== undefined) {
            hasAnyValues = true;
            internalValueResult.service = this._service;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: IamCredentialProviderProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._region = undefined;
            this._service = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._region = value.region;
            this._service = value.service;
        }
    }

    // region - computed: true, optional: true, required: false
    private _region?: string; 
    public get region() {
        return this.getStringAttribute('region');
    }
    public set region(value: string) {
        this._region = value;
    }
    public resetRegion() {
        this._region = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get regionInput() {
        return this._region;
    }

    // service - computed: true, optional: true, required: false
    private _service?: string; 
    public get service() {
        return this.getStringAttribute('service');
    }
    public set service(value: string) {
        this._service = value;
    }
    public resetService() {
        this._service = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get serviceInput() {
        return this._service;
    }
}
export interface OAuthCredentialProviderProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#custom_parameters CcGatewayTarget#custom_parameters}
    */
    readonly customParameters?: { [key: string]: string };
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#default_return_url CcGatewayTarget#default_return_url}
    */
    readonly defaultReturnUrl?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#grant_type CcGatewayTarget#grant_type}
    */
    readonly grantType?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#provider_arn CcGatewayTarget#provider_arn}
    */
    readonly providerArn?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#scopes CcGatewayTarget#scopes}
    */
    readonly scopes?: string[];
}
export class OAuthCredentialProviderPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): OAuthCredentialProviderProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._customParameters !== undefined) {
            hasAnyValues = true;
            internalValueResult.customParameters = this._customParameters;
        }
        if (this._defaultReturnUrl !== undefined) {
            hasAnyValues = true;
            internalValueResult.defaultReturnUrl = this._defaultReturnUrl;
        }
        if (this._grantType !== undefined) {
            hasAnyValues = true;
            internalValueResult.grantType = this._grantType;
        }
        if (this._providerArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.providerArn = this._providerArn;
        }
        if (this._scopes !== undefined) {
            hasAnyValues = true;
            internalValueResult.scopes = this._scopes;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: OAuthCredentialProviderProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._customParameters = undefined;
            this._defaultReturnUrl = undefined;
            this._grantType = undefined;
            this._providerArn = undefined;
            this._scopes = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._customParameters = value.customParameters;
            this._defaultReturnUrl = value.defaultReturnUrl;
            this._grantType = value.grantType;
            this._providerArn = value.providerArn;
            this._scopes = value.scopes;
        }
    }

    // custom_parameters - computed: true, optional: true, required: false
    private _customParameters?: { [key: string]: string }; 
    public get customParameters() {
        return this.getStringMapAttribute('custom_parameters');
    }
    public set customParameters(value: { [key: string]: string }) {
        this._customParameters = value;
    }
    public resetCustomParameters() {
        this._customParameters = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get customParametersInput() {
        return this._customParameters;
    }

    // default_return_url - computed: true, optional: true, required: false
    private _defaultReturnUrl?: string; 
    public get defaultReturnUrl() {
        return this.getStringAttribute('default_return_url');
    }
    public set defaultReturnUrl(value: string) {
        this._defaultReturnUrl = value;
    }
    public resetDefaultReturnUrl() {
        this._defaultReturnUrl = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get defaultReturnUrlInput() {
        return this._defaultReturnUrl;
    }

    // grant_type - computed: true, optional: true, required: false
    private _grantType?: string; 
    public get grantType() {
        return this.getStringAttribute('grant_type');
    }
    public set grantType(value: string) {
        this._grantType = value;
    }
    public resetGrantType() {
        this._grantType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get grantTypeInput() {
        return this._grantType;
    }

    // provider_arn - computed: true, optional: true, required: false
    private _providerArn?: string; 
    public get providerArn() {
        return this.getStringAttribute('provider_arn');
    }
    public set providerArn(value: string) {
        this._providerArn = value;
    }
    public resetProviderArn() {
        this._providerArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get providerArnInput() {
        return this._providerArn;
    }

    // scopes - computed: true, optional: true, required: false
    private _scopes?: string[]; 
    public get scopes() {
        return this.getListAttribute('scopes');
    }
    public set scopes(value: string[]) {
        this._scopes = value;
    }
    public resetScopes() {
        this._scopes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get scopesInput() {
        return this._scopes;
    }
}
export interface CredentialProviderProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#api_key_credential_provider CcGatewayTarget#api_key_credential_provider}
    */
    readonly apiKeyCredentialProvider?: ApiKeyCredentialProviderProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#iam_credential_provider CcGatewayTarget#iam_credential_provider}
    */
    readonly iamCredentialProvider?: IamCredentialProviderProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#oauth_credential_provider CcGatewayTarget#oauth_credential_provider}
    */
    readonly oauthCredentialProvider?: OAuthCredentialProviderProperty;
}
export class CredentialProviderPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): CredentialProviderProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._apiKeyCredentialProvider?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.apiKeyCredentialProvider = this._apiKeyCredentialProvider?.internalValue;
        }
        if (this._iamCredentialProvider?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.iamCredentialProvider = this._iamCredentialProvider?.internalValue;
        }
        if (this._oauthCredentialProvider?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.oauthCredentialProvider = this._oauthCredentialProvider?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CredentialProviderProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._apiKeyCredentialProvider.internalValue = undefined;
            this._iamCredentialProvider.internalValue = undefined;
            this._oauthCredentialProvider.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._apiKeyCredentialProvider.internalValue = value.apiKeyCredentialProvider;
            this._iamCredentialProvider.internalValue = value.iamCredentialProvider;
            this._oauthCredentialProvider.internalValue = value.oauthCredentialProvider;
        }
    }

    // api_key_credential_provider - computed: true, optional: true, required: false
    private _apiKeyCredentialProvider = new ApiKeyCredentialProviderPropertyOutputReference(this, "api_key_credential_provider");
    public get apiKeyCredentialProvider() {
        return this._apiKeyCredentialProvider;
    }
    public putApiKeyCredentialProvider(value: ApiKeyCredentialProviderProperty) {
        this._apiKeyCredentialProvider.internalValue = value;
    }
    public resetApiKeyCredentialProvider() {
        this._apiKeyCredentialProvider.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get apiKeyCredentialProviderInput() {
        return this._apiKeyCredentialProvider.internalValue;
    }

    // iam_credential_provider - computed: true, optional: true, required: false
    private _iamCredentialProvider = new IamCredentialProviderPropertyOutputReference(this, "iam_credential_provider");
    public get iamCredentialProvider() {
        return this._iamCredentialProvider;
    }
    public putIamCredentialProvider(value: IamCredentialProviderProperty) {
        this._iamCredentialProvider.internalValue = value;
    }
    public resetIamCredentialProvider() {
        this._iamCredentialProvider.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get iamCredentialProviderInput() {
        return this._iamCredentialProvider.internalValue;
    }

    // oauth_credential_provider - computed: true, optional: true, required: false
    private _oauthCredentialProvider = new OAuthCredentialProviderPropertyOutputReference(this, "oauth_credential_provider");
    public get oauthCredentialProvider() {
        return this._oauthCredentialProvider;
    }
    public putOauthCredentialProvider(value: OAuthCredentialProviderProperty) {
        this._oauthCredentialProvider.internalValue = value;
    }
    public resetOauthCredentialProvider() {
        this._oauthCredentialProvider.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get oauthCredentialProviderInput() {
        return this._oauthCredentialProvider.internalValue;
    }
}
export interface CredentialProviderConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#credential_provider CcGatewayTarget#credential_provider}
    */
    readonly credentialProvider?: CredentialProviderProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#credential_provider_type CcGatewayTarget#credential_provider_type}
    */
    readonly credentialProviderType?: string;
}
export class CredentialProviderConfigurationPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): CredentialProviderConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._credentialProvider?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialProvider = this._credentialProvider?.internalValue;
        }
        if (this._credentialProviderType !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialProviderType = this._credentialProviderType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CredentialProviderConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._credentialProvider.internalValue = undefined;
            this._credentialProviderType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._credentialProvider.internalValue = value.credentialProvider;
            this._credentialProviderType = value.credentialProviderType;
        }
    }

    // credential_provider - computed: true, optional: true, required: false
    private _credentialProvider = new CredentialProviderPropertyOutputReference(this, "credential_provider");
    public get credentialProvider() {
        return this._credentialProvider;
    }
    public putCredentialProvider(value: CredentialProviderProperty) {
        this._credentialProvider.internalValue = value;
    }
    public resetCredentialProvider() {
        this._credentialProvider.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderInput() {
        return this._credentialProvider.internalValue;
    }

    // credential_provider_type - computed: true, optional: true, required: false
    private _credentialProviderType?: string; 
    public get credentialProviderType() {
        return this.getStringAttribute('credential_provider_type');
    }
    public set credentialProviderType(value: string) {
        this._credentialProviderType = value;
    }
    public resetCredentialProviderType() {
        this._credentialProviderType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderTypeInput() {
        return this._credentialProviderType;
    }
}

export class CredentialProviderConfigurationPropertyList extends cdktn.ComplexList {
    public internalValue? : CredentialProviderConfigurationProperty[] | cdktn.IResolvable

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
    public get(index: number): CredentialProviderConfigurationPropertyOutputReference {
        return new CredentialProviderConfigurationPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface MetadataConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#allowed_query_parameters CcGatewayTarget#allowed_query_parameters}
    */
    readonly allowedQueryParameters?: string[];
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#allowed_request_headers CcGatewayTarget#allowed_request_headers}
    */
    readonly allowedRequestHeaders?: string[];
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#allowed_response_headers CcGatewayTarget#allowed_response_headers}
    */
    readonly allowedResponseHeaders?: string[];
}
export class MetadataConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): MetadataConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._allowedQueryParameters !== undefined) {
            hasAnyValues = true;
            internalValueResult.allowedQueryParameters = this._allowedQueryParameters;
        }
        if (this._allowedRequestHeaders !== undefined) {
            hasAnyValues = true;
            internalValueResult.allowedRequestHeaders = this._allowedRequestHeaders;
        }
        if (this._allowedResponseHeaders !== undefined) {
            hasAnyValues = true;
            internalValueResult.allowedResponseHeaders = this._allowedResponseHeaders;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: MetadataConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._allowedQueryParameters = undefined;
            this._allowedRequestHeaders = undefined;
            this._allowedResponseHeaders = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._allowedQueryParameters = value.allowedQueryParameters;
            this._allowedRequestHeaders = value.allowedRequestHeaders;
            this._allowedResponseHeaders = value.allowedResponseHeaders;
        }
    }

    // allowed_query_parameters - computed: true, optional: true, required: false
    private _allowedQueryParameters?: string[]; 
    public get allowedQueryParameters() {
        return this.getListAttribute('allowed_query_parameters');
    }
    public set allowedQueryParameters(value: string[]) {
        this._allowedQueryParameters = value;
    }
    public resetAllowedQueryParameters() {
        this._allowedQueryParameters = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get allowedQueryParametersInput() {
        return this._allowedQueryParameters;
    }

    // allowed_request_headers - computed: true, optional: true, required: false
    private _allowedRequestHeaders?: string[]; 
    public get allowedRequestHeaders() {
        return this.getListAttribute('allowed_request_headers');
    }
    public set allowedRequestHeaders(value: string[]) {
        this._allowedRequestHeaders = value;
    }
    public resetAllowedRequestHeaders() {
        this._allowedRequestHeaders = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get allowedRequestHeadersInput() {
        return this._allowedRequestHeaders;
    }

    // allowed_response_headers - computed: true, optional: true, required: false
    private _allowedResponseHeaders?: string[]; 
    public get allowedResponseHeaders() {
        return this.getListAttribute('allowed_response_headers');
    }
    public set allowedResponseHeaders(value: string[]) {
        this._allowedResponseHeaders = value;
    }
    public resetAllowedResponseHeaders() {
        this._allowedResponseHeaders = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get allowedResponseHeadersInput() {
        return this._allowedResponseHeaders;
    }
}
export interface ManagedVpcResourceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#endpoint_ip_address_type CcGatewayTarget#endpoint_ip_address_type}
    */
    readonly endpointIpAddressType?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#routing_domain CcGatewayTarget#routing_domain}
    */
    readonly routingDomain?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#security_group_ids CcGatewayTarget#security_group_ids}
    */
    readonly securityGroupIds?: string[];
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#subnet_ids CcGatewayTarget#subnet_ids}
    */
    readonly subnetIds?: string[];
    /**
    * Tags applied to the AWS-managed VPC Lattice resource gateway when it is created on your behalf (tag-on-create). Useful for cost allocation. These tags are forwarded to VPC Lattice and are not stored on the gateway target itself.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#tags CcGatewayTarget#tags}
    */
    readonly tags?: { [key: string]: string };
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#vpc_identifier CcGatewayTarget#vpc_identifier}
    */
    readonly vpcIdentifier?: string;
}
export class ManagedVpcResourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ManagedVpcResourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._endpointIpAddressType !== undefined) {
            hasAnyValues = true;
            internalValueResult.endpointIpAddressType = this._endpointIpAddressType;
        }
        if (this._routingDomain !== undefined) {
            hasAnyValues = true;
            internalValueResult.routingDomain = this._routingDomain;
        }
        if (this._securityGroupIds !== undefined) {
            hasAnyValues = true;
            internalValueResult.securityGroupIds = this._securityGroupIds;
        }
        if (this._subnetIds !== undefined) {
            hasAnyValues = true;
            internalValueResult.subnetIds = this._subnetIds;
        }
        if (this._tags !== undefined) {
            hasAnyValues = true;
            internalValueResult.tags = this._tags;
        }
        if (this._vpcIdentifier !== undefined) {
            hasAnyValues = true;
            internalValueResult.vpcIdentifier = this._vpcIdentifier;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ManagedVpcResourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._endpointIpAddressType = undefined;
            this._routingDomain = undefined;
            this._securityGroupIds = undefined;
            this._subnetIds = undefined;
            this._tags = undefined;
            this._vpcIdentifier = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._endpointIpAddressType = value.endpointIpAddressType;
            this._routingDomain = value.routingDomain;
            this._securityGroupIds = value.securityGroupIds;
            this._subnetIds = value.subnetIds;
            this._tags = value.tags;
            this._vpcIdentifier = value.vpcIdentifier;
        }
    }

    // endpoint_ip_address_type - computed: true, optional: true, required: false
    private _endpointIpAddressType?: string; 
    public get endpointIpAddressType() {
        return this.getStringAttribute('endpoint_ip_address_type');
    }
    public set endpointIpAddressType(value: string) {
        this._endpointIpAddressType = value;
    }
    public resetEndpointIpAddressType() {
        this._endpointIpAddressType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get endpointIpAddressTypeInput() {
        return this._endpointIpAddressType;
    }

    // routing_domain - computed: true, optional: true, required: false
    private _routingDomain?: string; 
    public get routingDomain() {
        return this.getStringAttribute('routing_domain');
    }
    public set routingDomain(value: string) {
        this._routingDomain = value;
    }
    public resetRoutingDomain() {
        this._routingDomain = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get routingDomainInput() {
        return this._routingDomain;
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

    // subnet_ids - computed: true, optional: true, required: false
    private _subnetIds?: string[]; 
    public get subnetIds() {
        return this.getListAttribute('subnet_ids');
    }
    public set subnetIds(value: string[]) {
        this._subnetIds = value;
    }
    public resetSubnetIds() {
        this._subnetIds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get subnetIdsInput() {
        return this._subnetIds;
    }

    // tags - computed: true, optional: true, required: false
    private _tags?: { [key: string]: string }; 
    public get tags() {
        return this.getStringMapAttribute('tags');
    }
    public set tags(value: { [key: string]: string }) {
        this._tags = value;
    }
    public resetTags() {
        this._tags = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags;
    }

    // vpc_identifier - computed: true, optional: true, required: false
    private _vpcIdentifier?: string; 
    public get vpcIdentifier() {
        return this.getStringAttribute('vpc_identifier');
    }
    public set vpcIdentifier(value: string) {
        this._vpcIdentifier = value;
    }
    public resetVpcIdentifier() {
        this._vpcIdentifier = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get vpcIdentifierInput() {
        return this._vpcIdentifier;
    }
}
export interface SelfManagedLatticeResourceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#resource_configuration_identifier CcGatewayTarget#resource_configuration_identifier}
    */
    readonly resourceConfigurationIdentifier?: string;
}
export class SelfManagedLatticeResourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SelfManagedLatticeResourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._resourceConfigurationIdentifier !== undefined) {
            hasAnyValues = true;
            internalValueResult.resourceConfigurationIdentifier = this._resourceConfigurationIdentifier;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SelfManagedLatticeResourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._resourceConfigurationIdentifier = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._resourceConfigurationIdentifier = value.resourceConfigurationIdentifier;
        }
    }

    // resource_configuration_identifier - computed: true, optional: true, required: false
    private _resourceConfigurationIdentifier?: string; 
    public get resourceConfigurationIdentifier() {
        return this.getStringAttribute('resource_configuration_identifier');
    }
    public set resourceConfigurationIdentifier(value: string) {
        this._resourceConfigurationIdentifier = value;
    }
    public resetResourceConfigurationIdentifier() {
        this._resourceConfigurationIdentifier = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get resourceConfigurationIdentifierInput() {
        return this._resourceConfigurationIdentifier;
    }
}
export interface PrivateEndpointProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#managed_vpc_resource CcGatewayTarget#managed_vpc_resource}
    */
    readonly managedVpcResource?: ManagedVpcResourceProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#self_managed_lattice_resource CcGatewayTarget#self_managed_lattice_resource}
    */
    readonly selfManagedLatticeResource?: SelfManagedLatticeResourceProperty;
}
export class PrivateEndpointPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PrivateEndpointProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._managedVpcResource?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.managedVpcResource = this._managedVpcResource?.internalValue;
        }
        if (this._selfManagedLatticeResource?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.selfManagedLatticeResource = this._selfManagedLatticeResource?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PrivateEndpointProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._managedVpcResource.internalValue = undefined;
            this._selfManagedLatticeResource.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._managedVpcResource.internalValue = value.managedVpcResource;
            this._selfManagedLatticeResource.internalValue = value.selfManagedLatticeResource;
        }
    }

    // managed_vpc_resource - computed: true, optional: true, required: false
    private _managedVpcResource = new ManagedVpcResourcePropertyOutputReference(this, "managed_vpc_resource");
    public get managedVpcResource() {
        return this._managedVpcResource;
    }
    public putManagedVpcResource(value: ManagedVpcResourceProperty) {
        this._managedVpcResource.internalValue = value;
    }
    public resetManagedVpcResource() {
        this._managedVpcResource.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get managedVpcResourceInput() {
        return this._managedVpcResource.internalValue;
    }

    // self_managed_lattice_resource - computed: true, optional: true, required: false
    private _selfManagedLatticeResource = new SelfManagedLatticeResourcePropertyOutputReference(this, "self_managed_lattice_resource");
    public get selfManagedLatticeResource() {
        return this._selfManagedLatticeResource;
    }
    public putSelfManagedLatticeResource(value: SelfManagedLatticeResourceProperty) {
        this._selfManagedLatticeResource.internalValue = value;
    }
    public resetSelfManagedLatticeResource() {
        this._selfManagedLatticeResource.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get selfManagedLatticeResourceInput() {
        return this._selfManagedLatticeResource.internalValue;
    }
}
export interface PrivateEndpointManagedResourcesProperty {
}
export class PrivateEndpointManagedResourcesPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    * @param complexObjectIndex the index of this item in the list
    * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
        super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
    }

    public get internalValue(): PrivateEndpointManagedResourcesProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PrivateEndpointManagedResourcesProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // domain - computed: true, optional: false, required: false
    public get domain() {
        return this.getStringAttribute('domain');
    }

    // resource_association_arn - computed: true, optional: false, required: false
    public get resourceAssociationArn() {
        return this.getStringAttribute('resource_association_arn');
    }

    // resource_gateway_arn - computed: true, optional: false, required: false
    public get resourceGatewayArn() {
        return this.getStringAttribute('resource_gateway_arn');
    }
}

export class PrivateEndpointManagedResourcesPropertyList extends cdktn.ComplexList {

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
    public get(index: number): PrivateEndpointManagedResourcesPropertyOutputReference {
        return new PrivateEndpointManagedResourcesPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface S3ConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#bucket_owner_account_id CcGatewayTarget#bucket_owner_account_id}
    */
    readonly bucketOwnerAccountId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#uri CcGatewayTarget#uri}
    */
    readonly uri?: string;
}
export class S3ConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): S3ConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketOwnerAccountId !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketOwnerAccountId = this._bucketOwnerAccountId;
        }
        if (this._uri !== undefined) {
            hasAnyValues = true;
            internalValueResult.uri = this._uri;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: S3ConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketOwnerAccountId = undefined;
            this._uri = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketOwnerAccountId = value.bucketOwnerAccountId;
            this._uri = value.uri;
        }
    }

    // bucket_owner_account_id - computed: true, optional: true, required: false
    private _bucketOwnerAccountId?: string; 
    public get bucketOwnerAccountId() {
        return this.getStringAttribute('bucket_owner_account_id');
    }
    public set bucketOwnerAccountId(value: string) {
        this._bucketOwnerAccountId = value;
    }
    public resetBucketOwnerAccountId() {
        this._bucketOwnerAccountId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get bucketOwnerAccountIdInput() {
        return this._bucketOwnerAccountId;
    }

    // uri - computed: true, optional: true, required: false
    private _uri?: string; 
    public get uri() {
        return this.getStringAttribute('uri');
    }
    public set uri(value: string) {
        this._uri = value;
    }
    public resetUri() {
        this._uri = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get uriInput() {
        return this._uri;
    }
}
export interface ApiSchemaConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#inline_payload CcGatewayTarget#inline_payload}
    */
    readonly inlinePayload?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#s3 CcGatewayTarget#s3}
    */
    readonly s3?: S3ConfigurationProperty;
}
export class ApiSchemaConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ApiSchemaConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._inlinePayload !== undefined) {
            hasAnyValues = true;
            internalValueResult.inlinePayload = this._inlinePayload;
        }
        if (this._s3?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3 = this._s3?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ApiSchemaConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._inlinePayload = undefined;
            this._s3.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._inlinePayload = value.inlinePayload;
            this._s3.internalValue = value.s3;
        }
    }

    // inline_payload - computed: true, optional: true, required: false
    private _inlinePayload?: string; 
    public get inlinePayload() {
        return this.getStringAttribute('inline_payload');
    }
    public set inlinePayload(value: string) {
        this._inlinePayload = value;
    }
    public resetInlinePayload() {
        this._inlinePayload = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get inlinePayloadInput() {
        return this._inlinePayload;
    }

    // s3 - computed: true, optional: true, required: false
    private _s3 = new S3ConfigurationPropertyOutputReference(this, "s3");
    public get s3() {
        return this._s3;
    }
    public putS3(value: S3ConfigurationProperty) {
        this._s3.internalValue = value;
    }
    public resetS3() {
        this._s3.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3Input() {
        return this._s3.internalValue;
    }
}
export interface HttpApiSchemaConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#source CcGatewayTarget#source}
    */
    readonly source?: ApiSchemaConfigurationProperty;
}
export class HttpApiSchemaConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): HttpApiSchemaConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._source?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: HttpApiSchemaConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._source.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._source.internalValue = value.source;
        }
    }

    // source - computed: true, optional: true, required: false
    private _source = new ApiSchemaConfigurationPropertyOutputReference(this, "source");
    public get source() {
        return this._source;
    }
    public putSource(value: ApiSchemaConfigurationProperty) {
        this._source.internalValue = value;
    }
    public resetSource() {
        this._source.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source.internalValue;
    }
}
export interface RuntimeTargetConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#arn CcGatewayTarget#arn}
    */
    readonly arn?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#qualifier CcGatewayTarget#qualifier}
    */
    readonly qualifier?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#schema CcGatewayTarget#schema}
    */
    readonly schema?: HttpApiSchemaConfigurationProperty;
}
export class RuntimeTargetConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RuntimeTargetConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._arn !== undefined) {
            hasAnyValues = true;
            internalValueResult.arn = this._arn;
        }
        if (this._qualifier !== undefined) {
            hasAnyValues = true;
            internalValueResult.qualifier = this._qualifier;
        }
        if (this._schema?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.schema = this._schema?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RuntimeTargetConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._arn = undefined;
            this._qualifier = undefined;
            this._schema.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._arn = value.arn;
            this._qualifier = value.qualifier;
            this._schema.internalValue = value.schema;
        }
    }

    // arn - computed: true, optional: true, required: false
    private _arn?: string; 
    public get arn() {
        return this.getStringAttribute('arn');
    }
    public set arn(value: string) {
        this._arn = value;
    }
    public resetArn() {
        this._arn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get arnInput() {
        return this._arn;
    }

    // qualifier - computed: true, optional: true, required: false
    private _qualifier?: string; 
    public get qualifier() {
        return this.getStringAttribute('qualifier');
    }
    public set qualifier(value: string) {
        this._qualifier = value;
    }
    public resetQualifier() {
        this._qualifier = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get qualifierInput() {
        return this._qualifier;
    }

    // schema - computed: true, optional: true, required: false
    private _schema = new HttpApiSchemaConfigurationPropertyOutputReference(this, "schema");
    public get schema() {
        return this._schema;
    }
    public putSchema(value: HttpApiSchemaConfigurationProperty) {
        this._schema.internalValue = value;
    }
    public resetSchema() {
        this._schema.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get schemaInput() {
        return this._schema.internalValue;
    }
}
export interface HttpConnectorSourceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#connector_id CcGatewayTarget#connector_id}
    */
    readonly connectorId?: string;
}
export class HttpConnectorSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): HttpConnectorSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._connectorId !== undefined) {
            hasAnyValues = true;
            internalValueResult.connectorId = this._connectorId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: HttpConnectorSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._connectorId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._connectorId = value.connectorId;
        }
    }

    // connector_id - computed: true, optional: true, required: false
    private _connectorId?: string; 
    public get connectorId() {
        return this.getStringAttribute('connector_id');
    }
    public set connectorId(value: string) {
        this._connectorId = value;
    }
    public resetConnectorId() {
        this._connectorId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get connectorIdInput() {
        return this._connectorId;
    }
}
export interface HttpConnectorTargetConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#parameters CcGatewayTarget#parameters}
    */
    readonly parameters?: { [key: string]: string };
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#source CcGatewayTarget#source}
    */
    readonly source?: HttpConnectorSourceProperty;
}
export class HttpConnectorTargetConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): HttpConnectorTargetConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._parameters !== undefined) {
            hasAnyValues = true;
            internalValueResult.parameters = this._parameters;
        }
        if (this._source?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: HttpConnectorTargetConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._parameters = undefined;
            this._source.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._parameters = value.parameters;
            this._source.internalValue = value.source;
        }
    }

    // parameters - computed: true, optional: true, required: false
    private _parameters?: { [key: string]: string }; 
    public get parameters() {
        return this.getStringMapAttribute('parameters');
    }
    public set parameters(value: { [key: string]: string }) {
        this._parameters = value;
    }
    public resetParameters() {
        this._parameters = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get parametersInput() {
        return this._parameters;
    }

    // source - computed: true, optional: true, required: false
    private _source = new HttpConnectorSourcePropertyOutputReference(this, "source");
    public get source() {
        return this._source;
    }
    public putSource(value: HttpConnectorSourceProperty) {
        this._source.internalValue = value;
    }
    public resetSource() {
        this._source.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source.internalValue;
    }
}
export interface TargetConfigurationHttpPassthroughSchemaSourceS3Property {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#bucket_owner_account_id CcGatewayTarget#bucket_owner_account_id}
    */
    readonly bucketOwnerAccountId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#uri CcGatewayTarget#uri}
    */
    readonly uri?: string;
}
export class TargetConfigurationHttpPassthroughSchemaSourceS3PropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TargetConfigurationHttpPassthroughSchemaSourceS3Property | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketOwnerAccountId !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketOwnerAccountId = this._bucketOwnerAccountId;
        }
        if (this._uri !== undefined) {
            hasAnyValues = true;
            internalValueResult.uri = this._uri;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TargetConfigurationHttpPassthroughSchemaSourceS3Property | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketOwnerAccountId = undefined;
            this._uri = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketOwnerAccountId = value.bucketOwnerAccountId;
            this._uri = value.uri;
        }
    }

    // bucket_owner_account_id - computed: true, optional: true, required: false
    private _bucketOwnerAccountId?: string; 
    public get bucketOwnerAccountId() {
        return this.getStringAttribute('bucket_owner_account_id');
    }
    public set bucketOwnerAccountId(value: string) {
        this._bucketOwnerAccountId = value;
    }
    public resetBucketOwnerAccountId() {
        this._bucketOwnerAccountId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get bucketOwnerAccountIdInput() {
        return this._bucketOwnerAccountId;
    }

    // uri - computed: true, optional: true, required: false
    private _uri?: string; 
    public get uri() {
        return this.getStringAttribute('uri');
    }
    public set uri(value: string) {
        this._uri = value;
    }
    public resetUri() {
        this._uri = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get uriInput() {
        return this._uri;
    }
}
export interface SourceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#inline_payload CcGatewayTarget#inline_payload}
    */
    readonly inlinePayload?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#s3 CcGatewayTarget#s3}
    */
    readonly s3?: TargetConfigurationHttpPassthroughSchemaSourceS3Property;
}
export class SourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._inlinePayload !== undefined) {
            hasAnyValues = true;
            internalValueResult.inlinePayload = this._inlinePayload;
        }
        if (this._s3?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3 = this._s3?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._inlinePayload = undefined;
            this._s3.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._inlinePayload = value.inlinePayload;
            this._s3.internalValue = value.s3;
        }
    }

    // inline_payload - computed: true, optional: true, required: false
    private _inlinePayload?: string; 
    public get inlinePayload() {
        return this.getStringAttribute('inline_payload');
    }
    public set inlinePayload(value: string) {
        this._inlinePayload = value;
    }
    public resetInlinePayload() {
        this._inlinePayload = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get inlinePayloadInput() {
        return this._inlinePayload;
    }

    // s3 - computed: true, optional: true, required: false
    private _s3 = new TargetConfigurationHttpPassthroughSchemaSourceS3PropertyOutputReference(this, "s3");
    public get s3() {
        return this._s3;
    }
    public putS3(value: TargetConfigurationHttpPassthroughSchemaSourceS3Property) {
        this._s3.internalValue = value;
    }
    public resetS3() {
        this._s3.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3Input() {
        return this._s3.internalValue;
    }
}
export interface SchemaProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#source CcGatewayTarget#source}
    */
    readonly source?: SourceProperty;
}
export class SchemaPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SchemaProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._source?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SchemaProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._source.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._source.internalValue = value.source;
        }
    }

    // source - computed: true, optional: true, required: false
    private _source = new SourcePropertyOutputReference(this, "source");
    public get source() {
        return this._source;
    }
    public putSource(value: SourceProperty) {
        this._source.internalValue = value;
    }
    public resetSource() {
        this._source.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source.internalValue;
    }
}
export interface StickinessConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#identifier CcGatewayTarget#identifier}
    */
    readonly identifier?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#timeout CcGatewayTarget#timeout}
    */
    readonly timeout?: number;
}
export class StickinessConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): StickinessConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._identifier !== undefined) {
            hasAnyValues = true;
            internalValueResult.identifier = this._identifier;
        }
        if (this._timeout !== undefined) {
            hasAnyValues = true;
            internalValueResult.timeout = this._timeout;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: StickinessConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._identifier = undefined;
            this._timeout = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._identifier = value.identifier;
            this._timeout = value.timeout;
        }
    }

    // identifier - computed: true, optional: true, required: false
    private _identifier?: string; 
    public get identifier() {
        return this.getStringAttribute('identifier');
    }
    public set identifier(value: string) {
        this._identifier = value;
    }
    public resetIdentifier() {
        this._identifier = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get identifierInput() {
        return this._identifier;
    }

    // timeout - computed: true, optional: true, required: false
    private _timeout?: number; 
    public get timeout() {
        return this.getNumberAttribute('timeout');
    }
    public set timeout(value: number) {
        this._timeout = value;
    }
    public resetTimeout() {
        this._timeout = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get timeoutInput() {
        return this._timeout;
    }
}
export interface PassthroughTargetConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#endpoint CcGatewayTarget#endpoint}
    */
    readonly endpoint?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#protocol_type CcGatewayTarget#protocol_type}
    */
    readonly protocolType?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#schema CcGatewayTarget#schema}
    */
    readonly schema?: SchemaProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#stickiness_configuration CcGatewayTarget#stickiness_configuration}
    */
    readonly stickinessConfiguration?: StickinessConfigurationProperty;
}
export class PassthroughTargetConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PassthroughTargetConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._endpoint !== undefined) {
            hasAnyValues = true;
            internalValueResult.endpoint = this._endpoint;
        }
        if (this._protocolType !== undefined) {
            hasAnyValues = true;
            internalValueResult.protocolType = this._protocolType;
        }
        if (this._schema?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.schema = this._schema?.internalValue;
        }
        if (this._stickinessConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.stickinessConfiguration = this._stickinessConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PassthroughTargetConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._endpoint = undefined;
            this._protocolType = undefined;
            this._schema.internalValue = undefined;
            this._stickinessConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._endpoint = value.endpoint;
            this._protocolType = value.protocolType;
            this._schema.internalValue = value.schema;
            this._stickinessConfiguration.internalValue = value.stickinessConfiguration;
        }
    }

    // endpoint - computed: true, optional: true, required: false
    private _endpoint?: string; 
    public get endpoint() {
        return this.getStringAttribute('endpoint');
    }
    public set endpoint(value: string) {
        this._endpoint = value;
    }
    public resetEndpoint() {
        this._endpoint = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get endpointInput() {
        return this._endpoint;
    }

    // protocol_type - computed: true, optional: true, required: false
    private _protocolType?: string; 
    public get protocolType() {
        return this.getStringAttribute('protocol_type');
    }
    public set protocolType(value: string) {
        this._protocolType = value;
    }
    public resetProtocolType() {
        this._protocolType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get protocolTypeInput() {
        return this._protocolType;
    }

    // schema - computed: true, optional: true, required: false
    private _schema = new SchemaPropertyOutputReference(this, "schema");
    public get schema() {
        return this._schema;
    }
    public putSchema(value: SchemaProperty) {
        this._schema.internalValue = value;
    }
    public resetSchema() {
        this._schema.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get schemaInput() {
        return this._schema.internalValue;
    }

    // stickiness_configuration - computed: true, optional: true, required: false
    private _stickinessConfiguration = new StickinessConfigurationPropertyOutputReference(this, "stickiness_configuration");
    public get stickinessConfiguration() {
        return this._stickinessConfiguration;
    }
    public putStickinessConfiguration(value: StickinessConfigurationProperty) {
        this._stickinessConfiguration.internalValue = value;
    }
    public resetStickinessConfiguration() {
        this._stickinessConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get stickinessConfigurationInput() {
        return this._stickinessConfiguration.internalValue;
    }
}
export interface HttpTargetConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#agentcore_runtime CcGatewayTarget#agentcore_runtime}
    */
    readonly agentcoreRuntime?: RuntimeTargetConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#connector CcGatewayTarget#connector}
    */
    readonly connector?: HttpConnectorTargetConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#passthrough CcGatewayTarget#passthrough}
    */
    readonly passthrough?: PassthroughTargetConfigurationProperty;
}
export class HttpTargetConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): HttpTargetConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._agentcoreRuntime?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.agentcoreRuntime = this._agentcoreRuntime?.internalValue;
        }
        if (this._connector?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.connector = this._connector?.internalValue;
        }
        if (this._passthrough?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.passthrough = this._passthrough?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: HttpTargetConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._agentcoreRuntime.internalValue = undefined;
            this._connector.internalValue = undefined;
            this._passthrough.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._agentcoreRuntime.internalValue = value.agentcoreRuntime;
            this._connector.internalValue = value.connector;
            this._passthrough.internalValue = value.passthrough;
        }
    }

    // agentcore_runtime - computed: true, optional: true, required: false
    private _agentcoreRuntime = new RuntimeTargetConfigurationPropertyOutputReference(this, "agentcore_runtime");
    public get agentcoreRuntime() {
        return this._agentcoreRuntime;
    }
    public putAgentcoreRuntime(value: RuntimeTargetConfigurationProperty) {
        this._agentcoreRuntime.internalValue = value;
    }
    public resetAgentcoreRuntime() {
        this._agentcoreRuntime.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get agentcoreRuntimeInput() {
        return this._agentcoreRuntime.internalValue;
    }

    // connector - computed: true, optional: true, required: false
    private _connector = new HttpConnectorTargetConfigurationPropertyOutputReference(this, "connector");
    public get connector() {
        return this._connector;
    }
    public putConnector(value: HttpConnectorTargetConfigurationProperty) {
        this._connector.internalValue = value;
    }
    public resetConnector() {
        this._connector.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get connectorInput() {
        return this._connector.internalValue;
    }

    // passthrough - computed: true, optional: true, required: false
    private _passthrough = new PassthroughTargetConfigurationPropertyOutputReference(this, "passthrough");
    public get passthrough() {
        return this._passthrough;
    }
    public putPassthrough(value: PassthroughTargetConfigurationProperty) {
        this._passthrough.internalValue = value;
    }
    public resetPassthrough() {
        this._passthrough.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get passthroughInput() {
        return this._passthrough.internalValue;
    }
}
export interface InferenceConnectorSourceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#connector_id CcGatewayTarget#connector_id}
    */
    readonly connectorId?: string;
}
export class InferenceConnectorSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InferenceConnectorSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._connectorId !== undefined) {
            hasAnyValues = true;
            internalValueResult.connectorId = this._connectorId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InferenceConnectorSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._connectorId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._connectorId = value.connectorId;
        }
    }

    // connector_id - computed: true, optional: true, required: false
    private _connectorId?: string; 
    public get connectorId() {
        return this.getStringAttribute('connector_id');
    }
    public set connectorId(value: string) {
        this._connectorId = value;
    }
    public resetConnectorId() {
        this._connectorId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get connectorIdInput() {
        return this._connectorId;
    }
}
export interface InferenceConnectorTargetConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#source CcGatewayTarget#source}
    */
    readonly source?: InferenceConnectorSourceProperty;
}
export class InferenceConnectorTargetConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InferenceConnectorTargetConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._source?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InferenceConnectorTargetConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._source.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._source.internalValue = value.source;
        }
    }

    // source - computed: true, optional: true, required: false
    private _source = new InferenceConnectorSourcePropertyOutputReference(this, "source");
    public get source() {
        return this._source;
    }
    public putSource(value: InferenceConnectorSourceProperty) {
        this._source.internalValue = value;
    }
    public resetSource() {
        this._source.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source.internalValue;
    }
}
export interface ProviderPrefixProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#separator CcGatewayTarget#separator}
    */
    readonly separator?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#strip CcGatewayTarget#strip}
    */
    readonly strip?: boolean | cdktn.IResolvable;
}
export class ProviderPrefixPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderPrefixProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._separator !== undefined) {
            hasAnyValues = true;
            internalValueResult.separator = this._separator;
        }
        if (this._strip !== undefined) {
            hasAnyValues = true;
            internalValueResult.strip = this._strip;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderPrefixProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._separator = undefined;
            this._strip = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._separator = value.separator;
            this._strip = value.strip;
        }
    }

    // separator - computed: true, optional: true, required: false
    private _separator?: string; 
    public get separator() {
        return this.getStringAttribute('separator');
    }
    public set separator(value: string) {
        this._separator = value;
    }
    public resetSeparator() {
        this._separator = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get separatorInput() {
        return this._separator;
    }

    // strip - computed: true, optional: true, required: false
    private _strip?: boolean | cdktn.IResolvable; 
    public get strip() {
        return this.getBooleanAttribute('strip');
    }
    public set strip(value: boolean | cdktn.IResolvable) {
        this._strip = value;
    }
    public resetStrip() {
        this._strip = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get stripInput() {
        return this._strip;
    }
}
export interface ModelMappingProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#provider_prefix CcGatewayTarget#provider_prefix}
    */
    readonly providerPrefix?: ProviderPrefixProperty;
}
export class ModelMappingPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ModelMappingProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._providerPrefix?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.providerPrefix = this._providerPrefix?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ModelMappingProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._providerPrefix.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._providerPrefix.internalValue = value.providerPrefix;
        }
    }

    // provider_prefix - computed: true, optional: true, required: false
    private _providerPrefix = new ProviderPrefixPropertyOutputReference(this, "provider_prefix");
    public get providerPrefix() {
        return this._providerPrefix;
    }
    public putProviderPrefix(value: ProviderPrefixProperty) {
        this._providerPrefix.internalValue = value;
    }
    public resetProviderPrefix() {
        this._providerPrefix.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get providerPrefixInput() {
        return this._providerPrefix.internalValue;
    }
}
export interface ModelEntryProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#model CcGatewayTarget#model}
    */
    readonly model?: string;
}
export class ModelEntryPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): ModelEntryProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._model !== undefined) {
            hasAnyValues = true;
            internalValueResult.model = this._model;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ModelEntryProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._model = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._model = value.model;
        }
    }

    // model - computed: true, optional: true, required: false
    private _model?: string; 
    public get model() {
        return this.getStringAttribute('model');
    }
    public set model(value: string) {
        this._model = value;
    }
    public resetModel() {
        this._model = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get modelInput() {
        return this._model;
    }
}

export class ModelEntryPropertyList extends cdktn.ComplexList {
    public internalValue? : ModelEntryProperty[] | cdktn.IResolvable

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
    public get(index: number): ModelEntryPropertyOutputReference {
        return new ModelEntryPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface InferenceOperationConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#models CcGatewayTarget#models}
    */
    readonly models?: ModelEntryProperty[] | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#path CcGatewayTarget#path}
    */
    readonly path?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#provider_path CcGatewayTarget#provider_path}
    */
    readonly providerPath?: string;
}
export class InferenceOperationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): InferenceOperationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._models?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.models = this._models?.internalValue;
        }
        if (this._path !== undefined) {
            hasAnyValues = true;
            internalValueResult.path = this._path;
        }
        if (this._providerPath !== undefined) {
            hasAnyValues = true;
            internalValueResult.providerPath = this._providerPath;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InferenceOperationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._models.internalValue = undefined;
            this._path = undefined;
            this._providerPath = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._models.internalValue = value.models;
            this._path = value.path;
            this._providerPath = value.providerPath;
        }
    }

    // models - computed: true, optional: true, required: false
    private _models = new ModelEntryPropertyList(this, "models", false);
    public get models() {
        return this._models;
    }
    public putModels(value: ModelEntryProperty[] | cdktn.IResolvable) {
        this._models.internalValue = value;
    }
    public resetModels() {
        this._models.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get modelsInput() {
        return this._models.internalValue;
    }

    // path - computed: true, optional: true, required: false
    private _path?: string; 
    public get path() {
        return this.getStringAttribute('path');
    }
    public set path(value: string) {
        this._path = value;
    }
    public resetPath() {
        this._path = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get pathInput() {
        return this._path;
    }

    // provider_path - computed: true, optional: true, required: false
    private _providerPath?: string; 
    public get providerPath() {
        return this.getStringAttribute('provider_path');
    }
    public set providerPath(value: string) {
        this._providerPath = value;
    }
    public resetProviderPath() {
        this._providerPath = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get providerPathInput() {
        return this._providerPath;
    }
}

export class InferenceOperationConfigurationPropertyList extends cdktn.ComplexList {
    public internalValue? : InferenceOperationConfigurationProperty[] | cdktn.IResolvable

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
    public get(index: number): InferenceOperationConfigurationPropertyOutputReference {
        return new InferenceOperationConfigurationPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface InferenceProviderTargetConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#endpoint CcGatewayTarget#endpoint}
    */
    readonly endpoint?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#model_mapping CcGatewayTarget#model_mapping}
    */
    readonly modelMapping?: ModelMappingProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#operations CcGatewayTarget#operations}
    */
    readonly operations?: InferenceOperationConfigurationProperty[] | cdktn.IResolvable;
}
export class InferenceProviderTargetConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InferenceProviderTargetConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._endpoint !== undefined) {
            hasAnyValues = true;
            internalValueResult.endpoint = this._endpoint;
        }
        if (this._modelMapping?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.modelMapping = this._modelMapping?.internalValue;
        }
        if (this._operations?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.operations = this._operations?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InferenceProviderTargetConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._endpoint = undefined;
            this._modelMapping.internalValue = undefined;
            this._operations.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._endpoint = value.endpoint;
            this._modelMapping.internalValue = value.modelMapping;
            this._operations.internalValue = value.operations;
        }
    }

    // endpoint - computed: true, optional: true, required: false
    private _endpoint?: string; 
    public get endpoint() {
        return this.getStringAttribute('endpoint');
    }
    public set endpoint(value: string) {
        this._endpoint = value;
    }
    public resetEndpoint() {
        this._endpoint = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get endpointInput() {
        return this._endpoint;
    }

    // model_mapping - computed: true, optional: true, required: false
    private _modelMapping = new ModelMappingPropertyOutputReference(this, "model_mapping");
    public get modelMapping() {
        return this._modelMapping;
    }
    public putModelMapping(value: ModelMappingProperty) {
        this._modelMapping.internalValue = value;
    }
    public resetModelMapping() {
        this._modelMapping.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get modelMappingInput() {
        return this._modelMapping.internalValue;
    }

    // operations - computed: true, optional: true, required: false
    private _operations = new InferenceOperationConfigurationPropertyList(this, "operations", false);
    public get operations() {
        return this._operations;
    }
    public putOperations(value: InferenceOperationConfigurationProperty[] | cdktn.IResolvable) {
        this._operations.internalValue = value;
    }
    public resetOperations() {
        this._operations.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get operationsInput() {
        return this._operations.internalValue;
    }
}
export interface InferenceTargetConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#connector CcGatewayTarget#connector}
    */
    readonly connector?: InferenceConnectorTargetConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#provider CcGatewayTarget#provider}
    */
    readonly provider?: InferenceProviderTargetConfigurationProperty;
}
export class InferenceTargetConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InferenceTargetConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._connector?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.connector = this._connector?.internalValue;
        }
        if (this._provider?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.provider = this._provider?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InferenceTargetConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._connector.internalValue = undefined;
            this._provider.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._connector.internalValue = value.connector;
            this._provider.internalValue = value.provider;
        }
    }

    // connector - computed: true, optional: true, required: false
    private _connector = new InferenceConnectorTargetConfigurationPropertyOutputReference(this, "connector");
    public get connector() {
        return this._connector;
    }
    public putConnector(value: InferenceConnectorTargetConfigurationProperty) {
        this._connector.internalValue = value;
    }
    public resetConnector() {
        this._connector.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get connectorInput() {
        return this._connector.internalValue;
    }

    // provider - computed: true, optional: true, required: false
    private _provider = new InferenceProviderTargetConfigurationPropertyOutputReference(this, "provider");
    public get provider() {
        return this._provider;
    }
    public putProvider(value: InferenceProviderTargetConfigurationProperty) {
        this._provider.internalValue = value;
    }
    public resetProvider() {
        this._provider.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get providerInput() {
        return this._provider.internalValue;
    }
}
export interface ApiGatewayToolFilterProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#filter_path CcGatewayTarget#filter_path}
    */
    readonly filterPath?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#methods CcGatewayTarget#methods}
    */
    readonly methods?: string[];
}
export class ApiGatewayToolFilterPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): ApiGatewayToolFilterProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._filterPath !== undefined) {
            hasAnyValues = true;
            internalValueResult.filterPath = this._filterPath;
        }
        if (this._methods !== undefined) {
            hasAnyValues = true;
            internalValueResult.methods = this._methods;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ApiGatewayToolFilterProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._filterPath = undefined;
            this._methods = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._filterPath = value.filterPath;
            this._methods = value.methods;
        }
    }

    // filter_path - computed: true, optional: true, required: false
    private _filterPath?: string; 
    public get filterPath() {
        return this.getStringAttribute('filter_path');
    }
    public set filterPath(value: string) {
        this._filterPath = value;
    }
    public resetFilterPath() {
        this._filterPath = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get filterPathInput() {
        return this._filterPath;
    }

    // methods - computed: true, optional: true, required: false
    private _methods?: string[]; 
    public get methods() {
        return this.getListAttribute('methods');
    }
    public set methods(value: string[]) {
        this._methods = value;
    }
    public resetMethods() {
        this._methods = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get methodsInput() {
        return this._methods;
    }
}

export class ApiGatewayToolFilterPropertyList extends cdktn.ComplexList {
    public internalValue? : ApiGatewayToolFilterProperty[] | cdktn.IResolvable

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
    public get(index: number): ApiGatewayToolFilterPropertyOutputReference {
        return new ApiGatewayToolFilterPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface ApiGatewayToolOverrideProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#description CcGatewayTarget#description}
    */
    readonly description?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#method CcGatewayTarget#method}
    */
    readonly method?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#name CcGatewayTarget#name}
    */
    readonly name?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#path CcGatewayTarget#path}
    */
    readonly path?: string;
}
export class ApiGatewayToolOverridePropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): ApiGatewayToolOverrideProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._description !== undefined) {
            hasAnyValues = true;
            internalValueResult.description = this._description;
        }
        if (this._method !== undefined) {
            hasAnyValues = true;
            internalValueResult.method = this._method;
        }
        if (this._name !== undefined) {
            hasAnyValues = true;
            internalValueResult.name = this._name;
        }
        if (this._path !== undefined) {
            hasAnyValues = true;
            internalValueResult.path = this._path;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ApiGatewayToolOverrideProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._description = undefined;
            this._method = undefined;
            this._name = undefined;
            this._path = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._description = value.description;
            this._method = value.method;
            this._name = value.name;
            this._path = value.path;
        }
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

    // method - computed: true, optional: true, required: false
    private _method?: string; 
    public get method() {
        return this.getStringAttribute('method');
    }
    public set method(value: string) {
        this._method = value;
    }
    public resetMethod() {
        this._method = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get methodInput() {
        return this._method;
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

    // path - computed: true, optional: true, required: false
    private _path?: string; 
    public get path() {
        return this.getStringAttribute('path');
    }
    public set path(value: string) {
        this._path = value;
    }
    public resetPath() {
        this._path = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get pathInput() {
        return this._path;
    }
}

export class ApiGatewayToolOverridePropertyList extends cdktn.ComplexList {
    public internalValue? : ApiGatewayToolOverrideProperty[] | cdktn.IResolvable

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
    public get(index: number): ApiGatewayToolOverridePropertyOutputReference {
        return new ApiGatewayToolOverridePropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface ApiGatewayToolConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#tool_filters CcGatewayTarget#tool_filters}
    */
    readonly toolFilters?: ApiGatewayToolFilterProperty[] | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#tool_overrides CcGatewayTarget#tool_overrides}
    */
    readonly toolOverrides?: ApiGatewayToolOverrideProperty[] | cdktn.IResolvable;
}
export class ApiGatewayToolConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ApiGatewayToolConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._toolFilters?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.toolFilters = this._toolFilters?.internalValue;
        }
        if (this._toolOverrides?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.toolOverrides = this._toolOverrides?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ApiGatewayToolConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._toolFilters.internalValue = undefined;
            this._toolOverrides.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._toolFilters.internalValue = value.toolFilters;
            this._toolOverrides.internalValue = value.toolOverrides;
        }
    }

    // tool_filters - computed: true, optional: true, required: false
    private _toolFilters = new ApiGatewayToolFilterPropertyList(this, "tool_filters", false);
    public get toolFilters() {
        return this._toolFilters;
    }
    public putToolFilters(value: ApiGatewayToolFilterProperty[] | cdktn.IResolvable) {
        this._toolFilters.internalValue = value;
    }
    public resetToolFilters() {
        this._toolFilters.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get toolFiltersInput() {
        return this._toolFilters.internalValue;
    }

    // tool_overrides - computed: true, optional: true, required: false
    private _toolOverrides = new ApiGatewayToolOverridePropertyList(this, "tool_overrides", false);
    public get toolOverrides() {
        return this._toolOverrides;
    }
    public putToolOverrides(value: ApiGatewayToolOverrideProperty[] | cdktn.IResolvable) {
        this._toolOverrides.internalValue = value;
    }
    public resetToolOverrides() {
        this._toolOverrides.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get toolOverridesInput() {
        return this._toolOverrides.internalValue;
    }
}
export interface ApiGatewayTargetConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#api_gateway_tool_configuration CcGatewayTarget#api_gateway_tool_configuration}
    */
    readonly apiGatewayToolConfiguration?: ApiGatewayToolConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#rest_api_id CcGatewayTarget#rest_api_id}
    */
    readonly restApiId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#stage CcGatewayTarget#stage}
    */
    readonly stage?: string;
}
export class ApiGatewayTargetConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ApiGatewayTargetConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._apiGatewayToolConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.apiGatewayToolConfiguration = this._apiGatewayToolConfiguration?.internalValue;
        }
        if (this._restApiId !== undefined) {
            hasAnyValues = true;
            internalValueResult.restApiId = this._restApiId;
        }
        if (this._stage !== undefined) {
            hasAnyValues = true;
            internalValueResult.stage = this._stage;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ApiGatewayTargetConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._apiGatewayToolConfiguration.internalValue = undefined;
            this._restApiId = undefined;
            this._stage = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._apiGatewayToolConfiguration.internalValue = value.apiGatewayToolConfiguration;
            this._restApiId = value.restApiId;
            this._stage = value.stage;
        }
    }

    // api_gateway_tool_configuration - computed: true, optional: true, required: false
    private _apiGatewayToolConfiguration = new ApiGatewayToolConfigurationPropertyOutputReference(this, "api_gateway_tool_configuration");
    public get apiGatewayToolConfiguration() {
        return this._apiGatewayToolConfiguration;
    }
    public putApiGatewayToolConfiguration(value: ApiGatewayToolConfigurationProperty) {
        this._apiGatewayToolConfiguration.internalValue = value;
    }
    public resetApiGatewayToolConfiguration() {
        this._apiGatewayToolConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get apiGatewayToolConfigurationInput() {
        return this._apiGatewayToolConfiguration.internalValue;
    }

    // rest_api_id - computed: true, optional: true, required: false
    private _restApiId?: string; 
    public get restApiId() {
        return this.getStringAttribute('rest_api_id');
    }
    public set restApiId(value: string) {
        this._restApiId = value;
    }
    public resetRestApiId() {
        this._restApiId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get restApiIdInput() {
        return this._restApiId;
    }

    // stage - computed: true, optional: true, required: false
    private _stage?: string; 
    public get stage() {
        return this.getStringAttribute('stage');
    }
    public set stage(value: string) {
        this._stage = value;
    }
    public resetStage() {
        this._stage = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get stageInput() {
        return this._stage;
    }
}
export interface ConnectorParameterOverrideProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#description CcGatewayTarget#description}
    */
    readonly description?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#path CcGatewayTarget#path}
    */
    readonly path?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#visible CcGatewayTarget#visible}
    */
    readonly visible?: boolean | cdktn.IResolvable;
}
export class ConnectorParameterOverridePropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): ConnectorParameterOverrideProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._description !== undefined) {
            hasAnyValues = true;
            internalValueResult.description = this._description;
        }
        if (this._path !== undefined) {
            hasAnyValues = true;
            internalValueResult.path = this._path;
        }
        if (this._visible !== undefined) {
            hasAnyValues = true;
            internalValueResult.visible = this._visible;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ConnectorParameterOverrideProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._description = undefined;
            this._path = undefined;
            this._visible = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._description = value.description;
            this._path = value.path;
            this._visible = value.visible;
        }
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

    // path - computed: true, optional: true, required: false
    private _path?: string; 
    public get path() {
        return this.getStringAttribute('path');
    }
    public set path(value: string) {
        this._path = value;
    }
    public resetPath() {
        this._path = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get pathInput() {
        return this._path;
    }

    // visible - computed: true, optional: true, required: false
    private _visible?: boolean | cdktn.IResolvable; 
    public get visible() {
        return this.getBooleanAttribute('visible');
    }
    public set visible(value: boolean | cdktn.IResolvable) {
        this._visible = value;
    }
    public resetVisible() {
        this._visible = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get visibleInput() {
        return this._visible;
    }
}

export class ConnectorParameterOverridePropertyList extends cdktn.ComplexList {
    public internalValue? : ConnectorParameterOverrideProperty[] | cdktn.IResolvable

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
    public get(index: number): ConnectorParameterOverridePropertyOutputReference {
        return new ConnectorParameterOverridePropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface ConnectorConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#description CcGatewayTarget#description}
    */
    readonly description?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#name CcGatewayTarget#name}
    */
    readonly name?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#parameter_overrides CcGatewayTarget#parameter_overrides}
    */
    readonly parameterOverrides?: ConnectorParameterOverrideProperty[] | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#parameter_values CcGatewayTarget#parameter_values}
    */
    readonly parameterValues?: string;
}
export class ConnectorConfigurationPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): ConnectorConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._description !== undefined) {
            hasAnyValues = true;
            internalValueResult.description = this._description;
        }
        if (this._name !== undefined) {
            hasAnyValues = true;
            internalValueResult.name = this._name;
        }
        if (this._parameterOverrides?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.parameterOverrides = this._parameterOverrides?.internalValue;
        }
        if (this._parameterValues !== undefined) {
            hasAnyValues = true;
            internalValueResult.parameterValues = this._parameterValues;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ConnectorConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._description = undefined;
            this._name = undefined;
            this._parameterOverrides.internalValue = undefined;
            this._parameterValues = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._description = value.description;
            this._name = value.name;
            this._parameterOverrides.internalValue = value.parameterOverrides;
            this._parameterValues = value.parameterValues;
        }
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

    // parameter_overrides - computed: true, optional: true, required: false
    private _parameterOverrides = new ConnectorParameterOverridePropertyList(this, "parameter_overrides", false);
    public get parameterOverrides() {
        return this._parameterOverrides;
    }
    public putParameterOverrides(value: ConnectorParameterOverrideProperty[] | cdktn.IResolvable) {
        this._parameterOverrides.internalValue = value;
    }
    public resetParameterOverrides() {
        this._parameterOverrides.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get parameterOverridesInput() {
        return this._parameterOverrides.internalValue;
    }

    // parameter_values - computed: true, optional: true, required: false
    private _parameterValues?: string; 
    public get parameterValues() {
        return this.getStringAttribute('parameter_values');
    }
    public set parameterValues(value: string) {
        this._parameterValues = value;
    }
    public resetParameterValues() {
        this._parameterValues = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get parameterValuesInput() {
        return this._parameterValues;
    }
}

export class ConnectorConfigurationPropertyList extends cdktn.ComplexList {
    public internalValue? : ConnectorConfigurationProperty[] | cdktn.IResolvable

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
    public get(index: number): ConnectorConfigurationPropertyOutputReference {
        return new ConnectorConfigurationPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface ConnectorSourceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#connector_id CcGatewayTarget#connector_id}
    */
    readonly connectorId?: string;
}
export class ConnectorSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ConnectorSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._connectorId !== undefined) {
            hasAnyValues = true;
            internalValueResult.connectorId = this._connectorId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ConnectorSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._connectorId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._connectorId = value.connectorId;
        }
    }

    // connector_id - computed: true, optional: true, required: false
    private _connectorId?: string; 
    public get connectorId() {
        return this.getStringAttribute('connector_id');
    }
    public set connectorId(value: string) {
        this._connectorId = value;
    }
    public resetConnectorId() {
        this._connectorId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get connectorIdInput() {
        return this._connectorId;
    }
}
export interface ConnectorTargetConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#configurations CcGatewayTarget#configurations}
    */
    readonly configurations?: ConnectorConfigurationProperty[] | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#enabled CcGatewayTarget#enabled}
    */
    readonly enabled?: string[];
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#source CcGatewayTarget#source}
    */
    readonly source?: ConnectorSourceProperty;
}
export class ConnectorTargetConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ConnectorTargetConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._configurations?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.configurations = this._configurations?.internalValue;
        }
        if (this._enabled !== undefined) {
            hasAnyValues = true;
            internalValueResult.enabled = this._enabled;
        }
        if (this._source?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ConnectorTargetConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._configurations.internalValue = undefined;
            this._enabled = undefined;
            this._source.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._configurations.internalValue = value.configurations;
            this._enabled = value.enabled;
            this._source.internalValue = value.source;
        }
    }

    // configurations - computed: true, optional: true, required: false
    private _configurations = new ConnectorConfigurationPropertyList(this, "configurations", false);
    public get configurations() {
        return this._configurations;
    }
    public putConfigurations(value: ConnectorConfigurationProperty[] | cdktn.IResolvable) {
        this._configurations.internalValue = value;
    }
    public resetConfigurations() {
        this._configurations.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get configurationsInput() {
        return this._configurations.internalValue;
    }

    // enabled - computed: true, optional: true, required: false
    private _enabled?: string[]; 
    public get enabled() {
        return this.getListAttribute('enabled');
    }
    public set enabled(value: string[]) {
        this._enabled = value;
    }
    public resetEnabled() {
        this._enabled = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get enabledInput() {
        return this._enabled;
    }

    // source - computed: true, optional: true, required: false
    private _source = new ConnectorSourcePropertyOutputReference(this, "source");
    public get source() {
        return this._source;
    }
    public putSource(value: ConnectorSourceProperty) {
        this._source.internalValue = value;
    }
    public resetSource() {
        this._source.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source.internalValue;
    }
}
export interface ToolDefinitionProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#description CcGatewayTarget#description}
    */
    readonly description?: string;
    /**
    * A JSON document: the CloudFormation definition SchemaDefinition is recursive and has no nested attribute form. Its keys are CloudFormation property names.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#input_schema CcGatewayTarget#input_schema}
    */
    readonly inputSchema?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#name CcGatewayTarget#name}
    */
    readonly name?: string;
    /**
    * A JSON document: the CloudFormation definition SchemaDefinition is recursive and has no nested attribute form. Its keys are CloudFormation property names.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#output_schema CcGatewayTarget#output_schema}
    */
    readonly outputSchema?: string;
}
export class ToolDefinitionPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): ToolDefinitionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._description !== undefined) {
            hasAnyValues = true;
            internalValueResult.description = this._description;
        }
        if (this._inputSchema !== undefined) {
            hasAnyValues = true;
            internalValueResult.inputSchema = this._inputSchema;
        }
        if (this._name !== undefined) {
            hasAnyValues = true;
            internalValueResult.name = this._name;
        }
        if (this._outputSchema !== undefined) {
            hasAnyValues = true;
            internalValueResult.outputSchema = this._outputSchema;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ToolDefinitionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._description = undefined;
            this._inputSchema = undefined;
            this._name = undefined;
            this._outputSchema = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._description = value.description;
            this._inputSchema = value.inputSchema;
            this._name = value.name;
            this._outputSchema = value.outputSchema;
        }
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

    // input_schema - computed: true, optional: true, required: false
    private _inputSchema?: string; 
    public get inputSchema() {
        return this.getStringAttribute('input_schema');
    }
    public set inputSchema(value: string) {
        this._inputSchema = value;
    }
    public resetInputSchema() {
        this._inputSchema = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get inputSchemaInput() {
        return this._inputSchema;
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

    // output_schema - computed: true, optional: true, required: false
    private _outputSchema?: string; 
    public get outputSchema() {
        return this.getStringAttribute('output_schema');
    }
    public set outputSchema(value: string) {
        this._outputSchema = value;
    }
    public resetOutputSchema() {
        this._outputSchema = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get outputSchemaInput() {
        return this._outputSchema;
    }
}

export class ToolDefinitionPropertyList extends cdktn.ComplexList {
    public internalValue? : ToolDefinitionProperty[] | cdktn.IResolvable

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
    public get(index: number): ToolDefinitionPropertyOutputReference {
        return new ToolDefinitionPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface TargetConfigurationMcpLambdaToolSchemaS3Property {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#bucket_owner_account_id CcGatewayTarget#bucket_owner_account_id}
    */
    readonly bucketOwnerAccountId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#uri CcGatewayTarget#uri}
    */
    readonly uri?: string;
}
export class TargetConfigurationMcpLambdaToolSchemaS3PropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TargetConfigurationMcpLambdaToolSchemaS3Property | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketOwnerAccountId !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketOwnerAccountId = this._bucketOwnerAccountId;
        }
        if (this._uri !== undefined) {
            hasAnyValues = true;
            internalValueResult.uri = this._uri;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TargetConfigurationMcpLambdaToolSchemaS3Property | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketOwnerAccountId = undefined;
            this._uri = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketOwnerAccountId = value.bucketOwnerAccountId;
            this._uri = value.uri;
        }
    }

    // bucket_owner_account_id - computed: true, optional: true, required: false
    private _bucketOwnerAccountId?: string; 
    public get bucketOwnerAccountId() {
        return this.getStringAttribute('bucket_owner_account_id');
    }
    public set bucketOwnerAccountId(value: string) {
        this._bucketOwnerAccountId = value;
    }
    public resetBucketOwnerAccountId() {
        this._bucketOwnerAccountId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get bucketOwnerAccountIdInput() {
        return this._bucketOwnerAccountId;
    }

    // uri - computed: true, optional: true, required: false
    private _uri?: string; 
    public get uri() {
        return this.getStringAttribute('uri');
    }
    public set uri(value: string) {
        this._uri = value;
    }
    public resetUri() {
        this._uri = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get uriInput() {
        return this._uri;
    }
}
export interface ToolSchemaProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#inline_payload CcGatewayTarget#inline_payload}
    */
    readonly inlinePayload?: ToolDefinitionProperty[] | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#s3 CcGatewayTarget#s3}
    */
    readonly s3?: TargetConfigurationMcpLambdaToolSchemaS3Property;
}
export class ToolSchemaPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ToolSchemaProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._inlinePayload?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.inlinePayload = this._inlinePayload?.internalValue;
        }
        if (this._s3?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3 = this._s3?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ToolSchemaProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._inlinePayload.internalValue = undefined;
            this._s3.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._inlinePayload.internalValue = value.inlinePayload;
            this._s3.internalValue = value.s3;
        }
    }

    // inline_payload - computed: true, optional: true, required: false
    private _inlinePayload = new ToolDefinitionPropertyList(this, "inline_payload", false);
    public get inlinePayload() {
        return this._inlinePayload;
    }
    public putInlinePayload(value: ToolDefinitionProperty[] | cdktn.IResolvable) {
        this._inlinePayload.internalValue = value;
    }
    public resetInlinePayload() {
        this._inlinePayload.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get inlinePayloadInput() {
        return this._inlinePayload.internalValue;
    }

    // s3 - computed: true, optional: true, required: false
    private _s3 = new TargetConfigurationMcpLambdaToolSchemaS3PropertyOutputReference(this, "s3");
    public get s3() {
        return this._s3;
    }
    public putS3(value: TargetConfigurationMcpLambdaToolSchemaS3Property) {
        this._s3.internalValue = value;
    }
    public resetS3() {
        this._s3.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3Input() {
        return this._s3.internalValue;
    }
}
export interface McpLambdaTargetConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#lambda_arn CcGatewayTarget#lambda_arn}
    */
    readonly lambdaArn?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#tool_schema CcGatewayTarget#tool_schema}
    */
    readonly toolSchema?: ToolSchemaProperty;
}
export class McpLambdaTargetConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): McpLambdaTargetConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._lambdaArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.lambdaArn = this._lambdaArn;
        }
        if (this._toolSchema?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.toolSchema = this._toolSchema?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: McpLambdaTargetConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._lambdaArn = undefined;
            this._toolSchema.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._lambdaArn = value.lambdaArn;
            this._toolSchema.internalValue = value.toolSchema;
        }
    }

    // lambda_arn - computed: true, optional: true, required: false
    private _lambdaArn?: string; 
    public get lambdaArn() {
        return this.getStringAttribute('lambda_arn');
    }
    public set lambdaArn(value: string) {
        this._lambdaArn = value;
    }
    public resetLambdaArn() {
        this._lambdaArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lambdaArnInput() {
        return this._lambdaArn;
    }

    // tool_schema - computed: true, optional: true, required: false
    private _toolSchema = new ToolSchemaPropertyOutputReference(this, "tool_schema");
    public get toolSchema() {
        return this._toolSchema;
    }
    public putToolSchema(value: ToolSchemaProperty) {
        this._toolSchema.internalValue = value;
    }
    public resetToolSchema() {
        this._toolSchema.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get toolSchemaInput() {
        return this._toolSchema.internalValue;
    }
}
export interface TargetConfigurationMcpMcpServerMcpToolSchemaS3Property {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#bucket_owner_account_id CcGatewayTarget#bucket_owner_account_id}
    */
    readonly bucketOwnerAccountId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#uri CcGatewayTarget#uri}
    */
    readonly uri?: string;
}
export class TargetConfigurationMcpMcpServerMcpToolSchemaS3PropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TargetConfigurationMcpMcpServerMcpToolSchemaS3Property | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketOwnerAccountId !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketOwnerAccountId = this._bucketOwnerAccountId;
        }
        if (this._uri !== undefined) {
            hasAnyValues = true;
            internalValueResult.uri = this._uri;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TargetConfigurationMcpMcpServerMcpToolSchemaS3Property | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketOwnerAccountId = undefined;
            this._uri = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketOwnerAccountId = value.bucketOwnerAccountId;
            this._uri = value.uri;
        }
    }

    // bucket_owner_account_id - computed: true, optional: true, required: false
    private _bucketOwnerAccountId?: string; 
    public get bucketOwnerAccountId() {
        return this.getStringAttribute('bucket_owner_account_id');
    }
    public set bucketOwnerAccountId(value: string) {
        this._bucketOwnerAccountId = value;
    }
    public resetBucketOwnerAccountId() {
        this._bucketOwnerAccountId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get bucketOwnerAccountIdInput() {
        return this._bucketOwnerAccountId;
    }

    // uri - computed: true, optional: true, required: false
    private _uri?: string; 
    public get uri() {
        return this.getStringAttribute('uri');
    }
    public set uri(value: string) {
        this._uri = value;
    }
    public resetUri() {
        this._uri = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get uriInput() {
        return this._uri;
    }
}
export interface McpToolSchemaConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#inline_payload CcGatewayTarget#inline_payload}
    */
    readonly inlinePayload?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#s3 CcGatewayTarget#s3}
    */
    readonly s3?: TargetConfigurationMcpMcpServerMcpToolSchemaS3Property;
}
export class McpToolSchemaConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): McpToolSchemaConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._inlinePayload !== undefined) {
            hasAnyValues = true;
            internalValueResult.inlinePayload = this._inlinePayload;
        }
        if (this._s3?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3 = this._s3?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: McpToolSchemaConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._inlinePayload = undefined;
            this._s3.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._inlinePayload = value.inlinePayload;
            this._s3.internalValue = value.s3;
        }
    }

    // inline_payload - computed: true, optional: true, required: false
    private _inlinePayload?: string; 
    public get inlinePayload() {
        return this.getStringAttribute('inline_payload');
    }
    public set inlinePayload(value: string) {
        this._inlinePayload = value;
    }
    public resetInlinePayload() {
        this._inlinePayload = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get inlinePayloadInput() {
        return this._inlinePayload;
    }

    // s3 - computed: true, optional: true, required: false
    private _s3 = new TargetConfigurationMcpMcpServerMcpToolSchemaS3PropertyOutputReference(this, "s3");
    public get s3() {
        return this._s3;
    }
    public putS3(value: TargetConfigurationMcpMcpServerMcpToolSchemaS3Property) {
        this._s3.internalValue = value;
    }
    public resetS3() {
        this._s3.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3Input() {
        return this._s3.internalValue;
    }
}
export interface McpServerTargetConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#endpoint CcGatewayTarget#endpoint}
    */
    readonly endpoint?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#listing_mode CcGatewayTarget#listing_mode}
    */
    readonly listingMode?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#mcp_tool_schema CcGatewayTarget#mcp_tool_schema}
    */
    readonly mcpToolSchema?: McpToolSchemaConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#resource_priority CcGatewayTarget#resource_priority}
    */
    readonly resourcePriority?: number;
}
export class McpServerTargetConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): McpServerTargetConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._endpoint !== undefined) {
            hasAnyValues = true;
            internalValueResult.endpoint = this._endpoint;
        }
        if (this._listingMode !== undefined) {
            hasAnyValues = true;
            internalValueResult.listingMode = this._listingMode;
        }
        if (this._mcpToolSchema?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.mcpToolSchema = this._mcpToolSchema?.internalValue;
        }
        if (this._resourcePriority !== undefined) {
            hasAnyValues = true;
            internalValueResult.resourcePriority = this._resourcePriority;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: McpServerTargetConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._endpoint = undefined;
            this._listingMode = undefined;
            this._mcpToolSchema.internalValue = undefined;
            this._resourcePriority = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._endpoint = value.endpoint;
            this._listingMode = value.listingMode;
            this._mcpToolSchema.internalValue = value.mcpToolSchema;
            this._resourcePriority = value.resourcePriority;
        }
    }

    // endpoint - computed: true, optional: true, required: false
    private _endpoint?: string; 
    public get endpoint() {
        return this.getStringAttribute('endpoint');
    }
    public set endpoint(value: string) {
        this._endpoint = value;
    }
    public resetEndpoint() {
        this._endpoint = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get endpointInput() {
        return this._endpoint;
    }

    // listing_mode - computed: true, optional: true, required: false
    private _listingMode?: string; 
    public get listingMode() {
        return this.getStringAttribute('listing_mode');
    }
    public set listingMode(value: string) {
        this._listingMode = value;
    }
    public resetListingMode() {
        this._listingMode = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get listingModeInput() {
        return this._listingMode;
    }

    // mcp_tool_schema - computed: true, optional: true, required: false
    private _mcpToolSchema = new McpToolSchemaConfigurationPropertyOutputReference(this, "mcp_tool_schema");
    public get mcpToolSchema() {
        return this._mcpToolSchema;
    }
    public putMcpToolSchema(value: McpToolSchemaConfigurationProperty) {
        this._mcpToolSchema.internalValue = value;
    }
    public resetMcpToolSchema() {
        this._mcpToolSchema.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get mcpToolSchemaInput() {
        return this._mcpToolSchema.internalValue;
    }

    // resource_priority - computed: true, optional: true, required: false
    private _resourcePriority?: number; 
    public get resourcePriority() {
        return this.getNumberAttribute('resource_priority');
    }
    public set resourcePriority(value: number) {
        this._resourcePriority = value;
    }
    public resetResourcePriority() {
        this._resourcePriority = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get resourcePriorityInput() {
        return this._resourcePriority;
    }
}
export interface TargetConfigurationMcpOpenApiSchemaS3Property {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#bucket_owner_account_id CcGatewayTarget#bucket_owner_account_id}
    */
    readonly bucketOwnerAccountId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#uri CcGatewayTarget#uri}
    */
    readonly uri?: string;
}
export class TargetConfigurationMcpOpenApiSchemaS3PropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TargetConfigurationMcpOpenApiSchemaS3Property | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketOwnerAccountId !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketOwnerAccountId = this._bucketOwnerAccountId;
        }
        if (this._uri !== undefined) {
            hasAnyValues = true;
            internalValueResult.uri = this._uri;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TargetConfigurationMcpOpenApiSchemaS3Property | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketOwnerAccountId = undefined;
            this._uri = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketOwnerAccountId = value.bucketOwnerAccountId;
            this._uri = value.uri;
        }
    }

    // bucket_owner_account_id - computed: true, optional: true, required: false
    private _bucketOwnerAccountId?: string; 
    public get bucketOwnerAccountId() {
        return this.getStringAttribute('bucket_owner_account_id');
    }
    public set bucketOwnerAccountId(value: string) {
        this._bucketOwnerAccountId = value;
    }
    public resetBucketOwnerAccountId() {
        this._bucketOwnerAccountId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get bucketOwnerAccountIdInput() {
        return this._bucketOwnerAccountId;
    }

    // uri - computed: true, optional: true, required: false
    private _uri?: string; 
    public get uri() {
        return this.getStringAttribute('uri');
    }
    public set uri(value: string) {
        this._uri = value;
    }
    public resetUri() {
        this._uri = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get uriInput() {
        return this._uri;
    }
}
export interface OpenApiSchemaProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#inline_payload CcGatewayTarget#inline_payload}
    */
    readonly inlinePayload?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#s3 CcGatewayTarget#s3}
    */
    readonly s3?: TargetConfigurationMcpOpenApiSchemaS3Property;
}
export class OpenApiSchemaPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): OpenApiSchemaProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._inlinePayload !== undefined) {
            hasAnyValues = true;
            internalValueResult.inlinePayload = this._inlinePayload;
        }
        if (this._s3?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3 = this._s3?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: OpenApiSchemaProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._inlinePayload = undefined;
            this._s3.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._inlinePayload = value.inlinePayload;
            this._s3.internalValue = value.s3;
        }
    }

    // inline_payload - computed: true, optional: true, required: false
    private _inlinePayload?: string; 
    public get inlinePayload() {
        return this.getStringAttribute('inline_payload');
    }
    public set inlinePayload(value: string) {
        this._inlinePayload = value;
    }
    public resetInlinePayload() {
        this._inlinePayload = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get inlinePayloadInput() {
        return this._inlinePayload;
    }

    // s3 - computed: true, optional: true, required: false
    private _s3 = new TargetConfigurationMcpOpenApiSchemaS3PropertyOutputReference(this, "s3");
    public get s3() {
        return this._s3;
    }
    public putS3(value: TargetConfigurationMcpOpenApiSchemaS3Property) {
        this._s3.internalValue = value;
    }
    public resetS3() {
        this._s3.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3Input() {
        return this._s3.internalValue;
    }
}
export interface TargetConfigurationMcpSmithyModelS3Property {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#bucket_owner_account_id CcGatewayTarget#bucket_owner_account_id}
    */
    readonly bucketOwnerAccountId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#uri CcGatewayTarget#uri}
    */
    readonly uri?: string;
}
export class TargetConfigurationMcpSmithyModelS3PropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TargetConfigurationMcpSmithyModelS3Property | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketOwnerAccountId !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketOwnerAccountId = this._bucketOwnerAccountId;
        }
        if (this._uri !== undefined) {
            hasAnyValues = true;
            internalValueResult.uri = this._uri;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TargetConfigurationMcpSmithyModelS3Property | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketOwnerAccountId = undefined;
            this._uri = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketOwnerAccountId = value.bucketOwnerAccountId;
            this._uri = value.uri;
        }
    }

    // bucket_owner_account_id - computed: true, optional: true, required: false
    private _bucketOwnerAccountId?: string; 
    public get bucketOwnerAccountId() {
        return this.getStringAttribute('bucket_owner_account_id');
    }
    public set bucketOwnerAccountId(value: string) {
        this._bucketOwnerAccountId = value;
    }
    public resetBucketOwnerAccountId() {
        this._bucketOwnerAccountId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get bucketOwnerAccountIdInput() {
        return this._bucketOwnerAccountId;
    }

    // uri - computed: true, optional: true, required: false
    private _uri?: string; 
    public get uri() {
        return this.getStringAttribute('uri');
    }
    public set uri(value: string) {
        this._uri = value;
    }
    public resetUri() {
        this._uri = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get uriInput() {
        return this._uri;
    }
}
export interface SmithyModelProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#inline_payload CcGatewayTarget#inline_payload}
    */
    readonly inlinePayload?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#s3 CcGatewayTarget#s3}
    */
    readonly s3?: TargetConfigurationMcpSmithyModelS3Property;
}
export class SmithyModelPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SmithyModelProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._inlinePayload !== undefined) {
            hasAnyValues = true;
            internalValueResult.inlinePayload = this._inlinePayload;
        }
        if (this._s3?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3 = this._s3?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SmithyModelProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._inlinePayload = undefined;
            this._s3.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._inlinePayload = value.inlinePayload;
            this._s3.internalValue = value.s3;
        }
    }

    // inline_payload - computed: true, optional: true, required: false
    private _inlinePayload?: string; 
    public get inlinePayload() {
        return this.getStringAttribute('inline_payload');
    }
    public set inlinePayload(value: string) {
        this._inlinePayload = value;
    }
    public resetInlinePayload() {
        this._inlinePayload = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get inlinePayloadInput() {
        return this._inlinePayload;
    }

    // s3 - computed: true, optional: true, required: false
    private _s3 = new TargetConfigurationMcpSmithyModelS3PropertyOutputReference(this, "s3");
    public get s3() {
        return this._s3;
    }
    public putS3(value: TargetConfigurationMcpSmithyModelS3Property) {
        this._s3.internalValue = value;
    }
    public resetS3() {
        this._s3.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3Input() {
        return this._s3.internalValue;
    }
}
export interface McpTargetConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#api_gateway CcGatewayTarget#api_gateway}
    */
    readonly apiGateway?: ApiGatewayTargetConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#connector CcGatewayTarget#connector}
    */
    readonly connector?: ConnectorTargetConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#lambda CcGatewayTarget#lambda}
    */
    readonly lambda?: McpLambdaTargetConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#mcp_server CcGatewayTarget#mcp_server}
    */
    readonly mcpServer?: McpServerTargetConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#open_api_schema CcGatewayTarget#open_api_schema}
    */
    readonly openApiSchema?: OpenApiSchemaProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#smithy_model CcGatewayTarget#smithy_model}
    */
    readonly smithyModel?: SmithyModelProperty;
}
export class McpTargetConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): McpTargetConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._apiGateway?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.apiGateway = this._apiGateway?.internalValue;
        }
        if (this._connector?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.connector = this._connector?.internalValue;
        }
        if (this._lambda?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.lambda = this._lambda?.internalValue;
        }
        if (this._mcpServer?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.mcpServer = this._mcpServer?.internalValue;
        }
        if (this._openApiSchema?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.openApiSchema = this._openApiSchema?.internalValue;
        }
        if (this._smithyModel?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.smithyModel = this._smithyModel?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: McpTargetConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._apiGateway.internalValue = undefined;
            this._connector.internalValue = undefined;
            this._lambda.internalValue = undefined;
            this._mcpServer.internalValue = undefined;
            this._openApiSchema.internalValue = undefined;
            this._smithyModel.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._apiGateway.internalValue = value.apiGateway;
            this._connector.internalValue = value.connector;
            this._lambda.internalValue = value.lambda;
            this._mcpServer.internalValue = value.mcpServer;
            this._openApiSchema.internalValue = value.openApiSchema;
            this._smithyModel.internalValue = value.smithyModel;
        }
    }

    // api_gateway - computed: true, optional: true, required: false
    private _apiGateway = new ApiGatewayTargetConfigurationPropertyOutputReference(this, "api_gateway");
    public get apiGateway() {
        return this._apiGateway;
    }
    public putApiGateway(value: ApiGatewayTargetConfigurationProperty) {
        this._apiGateway.internalValue = value;
    }
    public resetApiGateway() {
        this._apiGateway.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get apiGatewayInput() {
        return this._apiGateway.internalValue;
    }

    // connector - computed: true, optional: true, required: false
    private _connector = new ConnectorTargetConfigurationPropertyOutputReference(this, "connector");
    public get connector() {
        return this._connector;
    }
    public putConnector(value: ConnectorTargetConfigurationProperty) {
        this._connector.internalValue = value;
    }
    public resetConnector() {
        this._connector.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get connectorInput() {
        return this._connector.internalValue;
    }

    // lambda - computed: true, optional: true, required: false
    private _lambda = new McpLambdaTargetConfigurationPropertyOutputReference(this, "lambda");
    public get lambda() {
        return this._lambda;
    }
    public putLambda(value: McpLambdaTargetConfigurationProperty) {
        this._lambda.internalValue = value;
    }
    public resetLambda() {
        this._lambda.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lambdaInput() {
        return this._lambda.internalValue;
    }

    // mcp_server - computed: true, optional: true, required: false
    private _mcpServer = new McpServerTargetConfigurationPropertyOutputReference(this, "mcp_server");
    public get mcpServer() {
        return this._mcpServer;
    }
    public putMcpServer(value: McpServerTargetConfigurationProperty) {
        this._mcpServer.internalValue = value;
    }
    public resetMcpServer() {
        this._mcpServer.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get mcpServerInput() {
        return this._mcpServer.internalValue;
    }

    // open_api_schema - computed: true, optional: true, required: false
    private _openApiSchema = new OpenApiSchemaPropertyOutputReference(this, "open_api_schema");
    public get openApiSchema() {
        return this._openApiSchema;
    }
    public putOpenApiSchema(value: OpenApiSchemaProperty) {
        this._openApiSchema.internalValue = value;
    }
    public resetOpenApiSchema() {
        this._openApiSchema.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get openApiSchemaInput() {
        return this._openApiSchema.internalValue;
    }

    // smithy_model - computed: true, optional: true, required: false
    private _smithyModel = new SmithyModelPropertyOutputReference(this, "smithy_model");
    public get smithyModel() {
        return this._smithyModel;
    }
    public putSmithyModel(value: SmithyModelProperty) {
        this._smithyModel.internalValue = value;
    }
    public resetSmithyModel() {
        this._smithyModel.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get smithyModelInput() {
        return this._smithyModel.internalValue;
    }
}
export interface TargetConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#http CcGatewayTarget#http}
    */
    readonly http?: HttpTargetConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#inference CcGatewayTarget#inference}
    */
    readonly inference?: InferenceTargetConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/bedrockagentcore_gateway_target#mcp CcGatewayTarget#mcp}
    */
    readonly mcp?: McpTargetConfigurationProperty;
}
export class TargetConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TargetConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._http?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.http = this._http?.internalValue;
        }
        if (this._inference?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.inference = this._inference?.internalValue;
        }
        if (this._mcp?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.mcp = this._mcp?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TargetConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._http.internalValue = undefined;
            this._inference.internalValue = undefined;
            this._mcp.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._http.internalValue = value.http;
            this._inference.internalValue = value.inference;
            this._mcp.internalValue = value.mcp;
        }
    }

    // http - computed: true, optional: true, required: false
    private _http = new HttpTargetConfigurationPropertyOutputReference(this, "http");
    public get http() {
        return this._http;
    }
    public putHttp(value: HttpTargetConfigurationProperty) {
        this._http.internalValue = value;
    }
    public resetHttp() {
        this._http.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get httpInput() {
        return this._http.internalValue;
    }

    // inference - computed: true, optional: true, required: false
    private _inference = new InferenceTargetConfigurationPropertyOutputReference(this, "inference");
    public get inference() {
        return this._inference;
    }
    public putInference(value: InferenceTargetConfigurationProperty) {
        this._inference.internalValue = value;
    }
    public resetInference() {
        this._inference.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get inferenceInput() {
        return this._inference.internalValue;
    }

    // mcp - computed: true, optional: true, required: false
    private _mcp = new McpTargetConfigurationPropertyOutputReference(this, "mcp");
    public get mcp() {
        return this._mcp;
    }
    public putMcp(value: McpTargetConfigurationProperty) {
        this._mcp.internalValue = value;
    }
    public resetMcp() {
        this._mcp.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get mcpInput() {
        return this._mcp.internalValue;
    }
}
}

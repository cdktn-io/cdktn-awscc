// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcIntegrationConfigurationProps extends cdktn.TerraformMetaArguments {
    /**
    * The environment variables the integration provides to connected apps.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#environment_variables CcIntegrationConfiguration#environment_variables}
    */
    readonly environmentVariables?: CcIntegrationConfiguration.EnvironmentVariablesProperty[] | cdktn.IResolvable;
    /**
    * The name of the integration configuration. The name must be unique within the account and Region.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#integration_name CcIntegrationConfiguration#integration_name}
    */
    readonly integrationName: string;
    /**
    * The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#integration_type_id CcIntegrationConfiguration#integration_type_id}
    */
    readonly integrationTypeId: string;
    /**
    * The resource the integration targets. The Amazon S3, Aurora DSQL and custom targets cannot be changed after creation; the Amazon Bedrock target can.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#resource_configuration CcIntegrationConfiguration#resource_configuration}
    */
    readonly resourceConfiguration?: CcIntegrationConfiguration.ResourceConfigurationProperty;
    /**
    * The tags to apply to the integration configuration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#tags CcIntegrationConfiguration#tags}
    */
    readonly tags?: CcIntegrationConfiguration.TagsProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration awscc_amplifygen3_integration_configuration}
*/
export class CcIntegrationConfiguration extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_amplifygen3_integration_configuration";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcIntegrationConfiguration resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcIntegrationConfiguration to import
    * @param importFromId The id of the existing CcIntegrationConfiguration that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcIntegrationConfiguration to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_amplifygen3_integration_configuration", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcIntegrationConfiguration { return cfnRuntime.fromCfn(CcIntegrationConfiguration, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration awscc_amplifygen3_integration_configuration} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcIntegrationConfigurationProps
    */
    public constructor(scope: Construct, id: string, config: CcIntegrationConfigurationProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_amplifygen3_integration_configuration',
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
    public _hydrate(config: CcIntegrationConfigurationProps) {
        if (config.environmentVariables !== undefined) { this._environmentVariables.internalValue = config.environmentVariables; }
        if (config.integrationName !== undefined) { this._integrationName = config.integrationName; }
        if (config.integrationTypeId !== undefined) { this._integrationTypeId = config.integrationTypeId; }
        if (config.resourceConfiguration !== undefined) { this._resourceConfiguration.internalValue = config.resourceConfiguration; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // created_at - computed: true, optional: false, required: false
    public get createdAt() {
        return this.getStringAttribute('created_at');
    }

    // environment_variables - computed: true, optional: true, required: false
    private _environmentVariables = new CcIntegrationConfiguration.EnvironmentVariablesPropertyList(this, "environment_variables", true);
    public get environmentVariables() {
        return this._environmentVariables;
    }
    public putEnvironmentVariables(value: CcIntegrationConfiguration.EnvironmentVariablesProperty[] | cdktn.IResolvable) {
        this._environmentVariables.internalValue = value;
    }
    public resetEnvironmentVariables() {
        this._environmentVariables.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get environmentVariablesInput() {
        return this._environmentVariables.internalValue;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // integration_arn - computed: true, optional: false, required: false
    public get integrationArn() {
        return this.getStringAttribute('integration_arn');
    }

    // integration_name - computed: false, optional: false, required: true
    private _integrationName?: string; 
    public get integrationName() {
        return this.getStringAttribute('integration_name');
    }
    public set integrationName(value: string) {
        this._integrationName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get integrationNameInput() {
        return this._integrationName;
    }

    // integration_type_id - computed: false, optional: false, required: true
    private _integrationTypeId?: string; 
    public get integrationTypeId() {
        return this.getStringAttribute('integration_type_id');
    }
    public set integrationTypeId(value: string) {
        this._integrationTypeId = value;
    }
    // Temporarily expose input value. Use with caution.
    public get integrationTypeIdInput() {
        return this._integrationTypeId;
    }

    // resource_configuration - computed: true, optional: true, required: false
    private _resourceConfiguration = new CcIntegrationConfiguration.ResourceConfigurationPropertyOutputReference(this, "resource_configuration");
    public get resourceConfiguration() {
        return this._resourceConfiguration;
    }
    public putResourceConfiguration(value: CcIntegrationConfiguration.ResourceConfigurationProperty) {
        this._resourceConfiguration.internalValue = value;
    }
    public resetResourceConfiguration() {
        this._resourceConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get resourceConfigurationInput() {
        return this._resourceConfiguration.internalValue;
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcIntegrationConfiguration.TagsPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcIntegrationConfiguration.TagsProperty[] | cdktn.IResolvable) {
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
            environment_variables: cdktn.listMapper(ccIntegrationConfigurationEnvironmentVariablesPropertyToTerraform, false)(this._environmentVariables.internalValue),
            integration_name: cdktn.stringToTerraform(this._integrationName),
            integration_type_id: cdktn.stringToTerraform(this._integrationTypeId),
            resource_configuration: ccIntegrationConfigurationResourceConfigurationPropertyToTerraform(this._resourceConfiguration.internalValue),
            tags: cdktn.listMapper(ccIntegrationConfigurationTagsPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            environment_variables: {
                value: cdktn.listMapperHcl(ccIntegrationConfigurationEnvironmentVariablesPropertyToHclTerraform, false)(this._environmentVariables.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcIntegrationConfiguration.EnvironmentVariablesPropertyList",
            },
            integration_name: {
                value: cdktn.stringToHclTerraform(this._integrationName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            integration_type_id: {
                value: cdktn.stringToHclTerraform(this._integrationTypeId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            resource_configuration: {
                value: ccIntegrationConfigurationResourceConfigurationPropertyToHclTerraform(this._resourceConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcIntegrationConfiguration.ResourceConfigurationProperty",
            },
            tags: {
                value: cdktn.listMapperHcl(ccIntegrationConfigurationTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcIntegrationConfiguration.TagsPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccIntegrationConfigurationEnvironmentVariablesPropertyToTerraform(struct?: CcIntegrationConfiguration.EnvironmentVariablesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        key_override: cdktn.stringToTerraform(struct!.keyOverride),
        type: cdktn.stringToTerraform(struct!.type),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccIntegrationConfigurationEnvironmentVariablesPropertyToHclTerraform(struct?: CcIntegrationConfiguration.EnvironmentVariablesProperty | cdktn.IResolvable): any {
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
        key_override: {
            value: cdktn.stringToHclTerraform(struct!.keyOverride),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        type: {
            value: cdktn.stringToHclTerraform(struct!.type),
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


export function ccIntegrationConfigurationBedrockPropertyToTerraform(struct?: CcIntegrationConfiguration.BedrockProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        model_id: cdktn.stringToTerraform(struct!.modelId),
        region_name: cdktn.stringToTerraform(struct!.regionName),
    }
}


export function ccIntegrationConfigurationBedrockPropertyToHclTerraform(struct?: CcIntegrationConfiguration.BedrockProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        model_id: {
            value: cdktn.stringToHclTerraform(struct!.modelId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        region_name: {
            value: cdktn.stringToHclTerraform(struct!.regionName),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccIntegrationConfigurationCustomPropertyToTerraform(struct?: CcIntegrationConfiguration.CustomProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        resource_arn: cdktn.stringToTerraform(struct!.resourceArn),
    }
}


export function ccIntegrationConfigurationCustomPropertyToHclTerraform(struct?: CcIntegrationConfiguration.CustomProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        resource_arn: {
            value: cdktn.stringToHclTerraform(struct!.resourceArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccIntegrationConfigurationDsqlPropertyToTerraform(struct?: CcIntegrationConfiguration.DsqlProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cluster_arn: cdktn.stringToTerraform(struct!.clusterArn),
        database_user: cdktn.stringToTerraform(struct!.databaseUser),
    }
}


export function ccIntegrationConfigurationDsqlPropertyToHclTerraform(struct?: CcIntegrationConfiguration.DsqlProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cluster_arn: {
            value: cdktn.stringToHclTerraform(struct!.clusterArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        database_user: {
            value: cdktn.stringToHclTerraform(struct!.databaseUser),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccIntegrationConfigurationS3PropertyToTerraform(struct?: CcIntegrationConfiguration.S3Property | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_arn: cdktn.stringToTerraform(struct!.bucketArn),
    }
}


export function ccIntegrationConfigurationS3PropertyToHclTerraform(struct?: CcIntegrationConfiguration.S3Property | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        bucket_arn: {
            value: cdktn.stringToHclTerraform(struct!.bucketArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccIntegrationConfigurationResourceConfigurationPropertyToTerraform(struct?: CcIntegrationConfiguration.ResourceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bedrock: ccIntegrationConfigurationBedrockPropertyToTerraform(struct!.bedrock),
        custom: ccIntegrationConfigurationCustomPropertyToTerraform(struct!.custom),
        dsql: ccIntegrationConfigurationDsqlPropertyToTerraform(struct!.dsql),
        s3: ccIntegrationConfigurationS3PropertyToTerraform(struct!.s3),
    }
}


export function ccIntegrationConfigurationResourceConfigurationPropertyToHclTerraform(struct?: CcIntegrationConfiguration.ResourceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        bedrock: {
            value: ccIntegrationConfigurationBedrockPropertyToHclTerraform(struct!.bedrock),
            isBlock: true,
            type: "struct",
            storageClassType: "BedrockProperty",
        },
        custom: {
            value: ccIntegrationConfigurationCustomPropertyToHclTerraform(struct!.custom),
            isBlock: true,
            type: "struct",
            storageClassType: "CustomProperty",
        },
        dsql: {
            value: ccIntegrationConfigurationDsqlPropertyToHclTerraform(struct!.dsql),
            isBlock: true,
            type: "struct",
            storageClassType: "DsqlProperty",
        },
        s3: {
            value: ccIntegrationConfigurationS3PropertyToHclTerraform(struct!.s3),
            isBlock: true,
            type: "struct",
            storageClassType: "S3Property",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccIntegrationConfigurationTagsPropertyToTerraform(struct?: CcIntegrationConfiguration.TagsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccIntegrationConfigurationTagsPropertyToHclTerraform(struct?: CcIntegrationConfiguration.TagsProperty | cdktn.IResolvable): any {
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


export namespace CcIntegrationConfiguration {
export interface EnvironmentVariablesProperty {
    /**
    * The name of a variable the integration type provides.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#key CcIntegrationConfiguration#key}
    */
    readonly key?: string;
    /**
    * The name that connected apps see the variable as, in place of Key. Must differ from Key. Required for integration types other than custom.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#key_override CcIntegrationConfiguration#key_override}
    */
    readonly keyOverride?: string;
    /**
    * Whether a custom integration's variable value is plaintext or sensitive. Required for custom integrations and can't be changed for an existing Key. Not allowed for other integration types.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#type CcIntegrationConfiguration#type}
    */
    readonly type?: string;
    /**
    * The value of a custom integration's variable. Write-only. CloudFormation can't detect drift on it. Not allowed for other integration types.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#value CcIntegrationConfiguration#value}
    */
    readonly value?: string;
}
export class EnvironmentVariablesPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): EnvironmentVariablesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._key !== undefined) {
            hasAnyValues = true;
            internalValueResult.key = this._key;
        }
        if (this._keyOverride !== undefined) {
            hasAnyValues = true;
            internalValueResult.keyOverride = this._keyOverride;
        }
        if (this._type !== undefined) {
            hasAnyValues = true;
            internalValueResult.type = this._type;
        }
        if (this._value !== undefined) {
            hasAnyValues = true;
            internalValueResult.value = this._value;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: EnvironmentVariablesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._key = undefined;
            this._keyOverride = undefined;
            this._type = undefined;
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
            this._keyOverride = value.keyOverride;
            this._type = value.type;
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

    // key_override - computed: true, optional: true, required: false
    private _keyOverride?: string; 
    public get keyOverride() {
        return this.getStringAttribute('key_override');
    }
    public set keyOverride(value: string) {
        this._keyOverride = value;
    }
    public resetKeyOverride() {
        this._keyOverride = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get keyOverrideInput() {
        return this._keyOverride;
    }

    // type - computed: true, optional: true, required: false
    private _type?: string; 
    public get type() {
        return this.getStringAttribute('type');
    }
    public set type(value: string) {
        this._type = value;
    }
    public resetType() {
        this._type = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get typeInput() {
        return this._type;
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

export class EnvironmentVariablesPropertyList extends cdktn.ComplexList {
    public internalValue? : EnvironmentVariablesProperty[] | cdktn.IResolvable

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
    public get(index: number): EnvironmentVariablesPropertyOutputReference {
        return new EnvironmentVariablesPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface BedrockProperty {
    /**
    * The ID of the foundation model or system-defined inference profile.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#model_id CcIntegrationConfiguration#model_id}
    */
    readonly modelId?: string;
    /**
    * The Region that apps invoke Amazon Bedrock in.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#region_name CcIntegrationConfiguration#region_name}
    */
    readonly regionName?: string;
}
export class BedrockPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): BedrockProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._modelId !== undefined) {
            hasAnyValues = true;
            internalValueResult.modelId = this._modelId;
        }
        if (this._regionName !== undefined) {
            hasAnyValues = true;
            internalValueResult.regionName = this._regionName;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: BedrockProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._modelId = undefined;
            this._regionName = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._modelId = value.modelId;
            this._regionName = value.regionName;
        }
    }

    // model_id - computed: true, optional: true, required: false
    private _modelId?: string; 
    public get modelId() {
        return this.getStringAttribute('model_id');
    }
    public set modelId(value: string) {
        this._modelId = value;
    }
    public resetModelId() {
        this._modelId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get modelIdInput() {
        return this._modelId;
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
}
export interface CustomProperty {
    /**
    * The ARN of the custom resource, when the target is ARN-addressable.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#resource_arn CcIntegrationConfiguration#resource_arn}
    */
    readonly resourceArn?: string;
}
export class CustomPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): CustomProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._resourceArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.resourceArn = this._resourceArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CustomProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._resourceArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._resourceArn = value.resourceArn;
        }
    }

    // resource_arn - computed: true, optional: true, required: false
    private _resourceArn?: string; 
    public get resourceArn() {
        return this.getStringAttribute('resource_arn');
    }
    public set resourceArn(value: string) {
        this._resourceArn = value;
    }
    public resetResourceArn() {
        this._resourceArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get resourceArnInput() {
        return this._resourceArn;
    }
}
export interface DsqlProperty {
    /**
    * The ARN of the Aurora DSQL cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#cluster_arn CcIntegrationConfiguration#cluster_arn}
    */
    readonly clusterArn?: string;
    /**
    * The database user that apps connect as.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#database_user CcIntegrationConfiguration#database_user}
    */
    readonly databaseUser?: string;
}
export class DsqlPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DsqlProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clusterArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.clusterArn = this._clusterArn;
        }
        if (this._databaseUser !== undefined) {
            hasAnyValues = true;
            internalValueResult.databaseUser = this._databaseUser;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DsqlProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clusterArn = undefined;
            this._databaseUser = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clusterArn = value.clusterArn;
            this._databaseUser = value.databaseUser;
        }
    }

    // cluster_arn - computed: true, optional: true, required: false
    private _clusterArn?: string; 
    public get clusterArn() {
        return this.getStringAttribute('cluster_arn');
    }
    public set clusterArn(value: string) {
        this._clusterArn = value;
    }
    public resetClusterArn() {
        this._clusterArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clusterArnInput() {
        return this._clusterArn;
    }

    // database_user - computed: true, optional: true, required: false
    private _databaseUser?: string; 
    public get databaseUser() {
        return this.getStringAttribute('database_user');
    }
    public set databaseUser(value: string) {
        this._databaseUser = value;
    }
    public resetDatabaseUser() {
        this._databaseUser = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get databaseUserInput() {
        return this._databaseUser;
    }
}
export interface S3Property {
    /**
    * The ARN of the Amazon S3 bucket.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#bucket_arn CcIntegrationConfiguration#bucket_arn}
    */
    readonly bucketArn?: string;
}
export class S3PropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): S3Property | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketArn = this._bucketArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: S3Property | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketArn = value.bucketArn;
        }
    }

    // bucket_arn - computed: true, optional: true, required: false
    private _bucketArn?: string; 
    public get bucketArn() {
        return this.getStringAttribute('bucket_arn');
    }
    public set bucketArn(value: string) {
        this._bucketArn = value;
    }
    public resetBucketArn() {
        this._bucketArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get bucketArnInput() {
        return this._bucketArn;
    }
}
export interface ResourceConfigurationProperty {
    /**
    * An Amazon Bedrock model. Use with integration type aws:bedrock:model.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#bedrock CcIntegrationConfiguration#bedrock}
    */
    readonly bedrock?: BedrockProperty;
    /**
    * A custom resource. Use with integration type custom.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#custom CcIntegrationConfiguration#custom}
    */
    readonly custom?: CustomProperty;
    /**
    * An Aurora DSQL cluster. Use with integration type aws:dsql:cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#dsql CcIntegrationConfiguration#dsql}
    */
    readonly dsql?: DsqlProperty;
    /**
    * An Amazon S3 bucket. Use with integration type aws:s3:bucket.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#s3 CcIntegrationConfiguration#s3}
    */
    readonly s3?: S3Property;
}
export class ResourceConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ResourceConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bedrock?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.bedrock = this._bedrock?.internalValue;
        }
        if (this._custom?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.custom = this._custom?.internalValue;
        }
        if (this._dsql?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.dsql = this._dsql?.internalValue;
        }
        if (this._s3?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3 = this._s3?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ResourceConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bedrock.internalValue = undefined;
            this._custom.internalValue = undefined;
            this._dsql.internalValue = undefined;
            this._s3.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bedrock.internalValue = value.bedrock;
            this._custom.internalValue = value.custom;
            this._dsql.internalValue = value.dsql;
            this._s3.internalValue = value.s3;
        }
    }

    // bedrock - computed: true, optional: true, required: false
    private _bedrock = new BedrockPropertyOutputReference(this, "bedrock");
    public get bedrock() {
        return this._bedrock;
    }
    public putBedrock(value: BedrockProperty) {
        this._bedrock.internalValue = value;
    }
    public resetBedrock() {
        this._bedrock.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get bedrockInput() {
        return this._bedrock.internalValue;
    }

    // custom - computed: true, optional: true, required: false
    private _custom = new CustomPropertyOutputReference(this, "custom");
    public get custom() {
        return this._custom;
    }
    public putCustom(value: CustomProperty) {
        this._custom.internalValue = value;
    }
    public resetCustom() {
        this._custom.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get customInput() {
        return this._custom.internalValue;
    }

    // dsql - computed: true, optional: true, required: false
    private _dsql = new DsqlPropertyOutputReference(this, "dsql");
    public get dsql() {
        return this._dsql;
    }
    public putDsql(value: DsqlProperty) {
        this._dsql.internalValue = value;
    }
    public resetDsql() {
        this._dsql.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dsqlInput() {
        return this._dsql.internalValue;
    }

    // s3 - computed: true, optional: true, required: false
    private _s3 = new S3PropertyOutputReference(this, "s3");
    public get s3() {
        return this._s3;
    }
    public putS3(value: S3Property) {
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
export interface TagsProperty {
    /**
    * The key name of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#key CcIntegrationConfiguration#key}
    */
    readonly key?: string;
    /**
    * The value for the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_configuration#value CcIntegrationConfiguration#value}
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

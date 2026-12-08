// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcRegistryRecordProps extends cdktn.TerraformMetaArguments {
    /**
    * The custom metadata to attach to the registry record. Each key must match a property defined in the registry's custom metadata schema. Values can be strings (maximum 128 characters) or native JSON booleans (true or false).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#custom_metadata CcRegistryRecord#custom_metadata}
    */
    readonly customMetadata?: string;
    /**
    * The description of the registry record.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#description CcRegistryRecord#description}
    */
    readonly description?: string;
    /**
    * The typed set of descriptors for a registry record. Exactly one descriptor field is populated based on the record type.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#descriptors CcRegistryRecord#descriptors}
    */
    readonly descriptors: CcRegistryRecord.DescriptorsProperty;
    /**
    * The human-readable display name of the registry record.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#display_name CcRegistryRecord#display_name}
    */
    readonly displayName?: string;
    /**
    * The name of the registry record.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#name CcRegistryRecord#name}
    */
    readonly name: string;
    /**
    * The type of the registry record.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#record_type CcRegistryRecord#record_type}
    */
    readonly recordType: string;
    /**
    * The version of the registry record.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#record_version CcRegistryRecord#record_version}
    */
    readonly recordVersion?: string;
    /**
    * The identifier of the registry in which to create the record. You can specify either the registry ID or the registry Amazon Resource Name (ARN). Use the ARN form to reference a registry shared from another account via AWS Resource Access Manager (RAM).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#registry_id CcRegistryRecord#registry_id}
    */
    readonly registryId?: string;
    /**
    * Tags to assign to the registry record.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#tags CcRegistryRecord#tags}
    */
    readonly tags?: CcRegistryRecord.TagProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record awscc_agentregistry_registry_record}
*/
export class CcRegistryRecord extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_agentregistry_registry_record";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcRegistryRecord resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcRegistryRecord to import
    * @param importFromId The id of the existing CcRegistryRecord that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcRegistryRecord to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_agentregistry_registry_record", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::AgentRegistry::RegistryRecord",l:[
        {CustomMetadata:"j",Description:1,Descriptors:"@1",DisplayName:1,Name:1,RecordType:1,RecordVersion:1,RegistryId:1,Tags:"[@19]"},
        {A2aAgentCard:["@2","a2_a_agent_card"],AgentSkillsDefinition:"@9",Agui:"@14",Custom:"@15",Http:"@14",McpServer:"@16"},
        {Data:1,DataSchemaVersion:1,Source:"@3"},
        {FromUrl:"@4"},
        {CredentialProviderConfigurations:"[@5]",Url:1},
        {CredentialProvider:"@6",CredentialProviderType:1},
        {IamCredentialProvider:"@7",OauthCredentialProvider:"@8"},
        {Region:1,RoleArn:1,Service:1},
        {CustomParameters:"<s>",GrantType:1,ProviderArn:1,Scopes:"[s]"},
        {AdditionalData:"@10",Data:1,DataSchemaVersion:1},
        {SkillMd:"@11"},
        {Data:1,DataSchemaVersion:1,Source:"@12"},
        {FromUrl:"@13"},
        {Url:1},
        {Source:"@12"},
        {Data:1},
        {AdditionalData:"@17",Data:1,DataSchemaVersion:1,Source:"@3"},
        {Tools:"@18"},
        {Data:1,DataSchemaVersion:1},
        {Key:1,Value:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcRegistryRecord { return cfnRuntime.fromCfn(CcRegistryRecord, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record awscc_agentregistry_registry_record} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcRegistryRecordProps
    */
    public constructor(scope: Construct, id: string, config: CcRegistryRecordProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_agentregistry_registry_record',
            terraformGeneratorMetadata: {
                providerName: 'awscc',
                providerVersion: '1.111.0'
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
    public _hydrate(config: CcRegistryRecordProps) {
        if (config.customMetadata !== undefined) { this._customMetadata = config.customMetadata; }
        if (config.description !== undefined) { this._description = config.description; }
        if (config.descriptors !== undefined) { this._descriptors.internalValue = config.descriptors; }
        if (config.displayName !== undefined) { this._displayName = config.displayName; }
        if (config.name !== undefined) { this._name = config.name; }
        if (config.recordType !== undefined) { this._recordType = config.recordType; }
        if (config.recordVersion !== undefined) { this._recordVersion = config.recordVersion; }
        if (config.registryId !== undefined) { this._registryId = config.registryId; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // artifact - computed: true, optional: false, required: false
    private _artifact = new CcRegistryRecord.ArtifactPropertyOutputReference(this, "artifact");
    public get artifact() {
        return this._artifact;
    }

    // created_at - computed: true, optional: false, required: false
    public get createdAt() {
        return this.getStringAttribute('created_at');
    }

    // created_by - computed: true, optional: false, required: false
    public get createdBy() {
        return this.getStringAttribute('created_by');
    }

    // custom_metadata - computed: true, optional: true, required: false
    private _customMetadata?: string; 
    public get customMetadata() {
        return this.getStringAttribute('custom_metadata');
    }
    public set customMetadata(value: string) {
        this._customMetadata = value;
    }
    public resetCustomMetadata() {
        this._customMetadata = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get customMetadataInput() {
        return this._customMetadata;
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

    // descriptors - computed: false, optional: false, required: true
    private _descriptors = new CcRegistryRecord.DescriptorsPropertyOutputReference(this, "descriptors");
    public get descriptors() {
        return this._descriptors;
    }
    public putDescriptors(value: CcRegistryRecord.DescriptorsProperty) {
        this._descriptors.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get descriptorsInput() {
        return this._descriptors.internalValue;
    }

    // display_name - computed: true, optional: true, required: false
    private _displayName?: string; 
    public get displayName() {
        return this.getStringAttribute('display_name');
    }
    public set displayName(value: string) {
        this._displayName = value;
    }
    public resetDisplayName() {
        this._displayName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get displayNameInput() {
        return this._displayName;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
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

    // record_arn - computed: true, optional: false, required: false
    public get recordArn() {
        return this.getStringAttribute('record_arn');
    }

    // record_id - computed: true, optional: false, required: false
    public get recordId() {
        return this.getStringAttribute('record_id');
    }

    // record_type - computed: false, optional: false, required: true
    private _recordType?: string; 
    public get recordType() {
        return this.getStringAttribute('record_type');
    }
    public set recordType(value: string) {
        this._recordType = value;
    }
    // Temporarily expose input value. Use with caution.
    public get recordTypeInput() {
        return this._recordType;
    }

    // record_version - computed: true, optional: true, required: false
    private _recordVersion?: string; 
    public get recordVersion() {
        return this.getStringAttribute('record_version');
    }
    public set recordVersion(value: string) {
        this._recordVersion = value;
    }
    public resetRecordVersion() {
        this._recordVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get recordVersionInput() {
        return this._recordVersion;
    }

    // registry_arn - computed: true, optional: false, required: false
    public get registryArn() {
        return this.getStringAttribute('registry_arn');
    }

    // registry_id - computed: true, optional: true, required: false
    private _registryId?: string; 
    public get registryId() {
        return this.getStringAttribute('registry_id');
    }
    public set registryId(value: string) {
        this._registryId = value;
    }
    public resetRegistryId() {
        this._registryId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get registryIdInput() {
        return this._registryId;
    }

    // status - computed: true, optional: false, required: false
    public get status() {
        return this.getStringAttribute('status');
    }

    // synchronized_source - computed: true, optional: false, required: false
    private _synchronizedSource = new CcRegistryRecord.SynchronizedSourcePropertyOutputReference(this, "synchronized_source");
    public get synchronizedSource() {
        return this._synchronizedSource;
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcRegistryRecord.TagPropertyList(this, "tags", false);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcRegistryRecord.TagProperty[] | cdktn.IResolvable) {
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
            custom_metadata: cdktn.stringToTerraform(this._customMetadata),
            description: cdktn.stringToTerraform(this._description),
            descriptors: ccRegistryRecordDescriptorsPropertyToTerraform(this._descriptors.internalValue),
            display_name: cdktn.stringToTerraform(this._displayName),
            name: cdktn.stringToTerraform(this._name),
            record_type: cdktn.stringToTerraform(this._recordType),
            record_version: cdktn.stringToTerraform(this._recordVersion),
            registry_id: cdktn.stringToTerraform(this._registryId),
            tags: cdktn.listMapper(ccRegistryRecordTagPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            custom_metadata: {
                value: cdktn.stringToHclTerraform(this._customMetadata),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            description: {
                value: cdktn.stringToHclTerraform(this._description),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            descriptors: {
                value: ccRegistryRecordDescriptorsPropertyToHclTerraform(this._descriptors.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcRegistryRecord.DescriptorsProperty",
            },
            display_name: {
                value: cdktn.stringToHclTerraform(this._displayName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            name: {
                value: cdktn.stringToHclTerraform(this._name),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            record_type: {
                value: cdktn.stringToHclTerraform(this._recordType),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            record_version: {
                value: cdktn.stringToHclTerraform(this._recordVersion),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            registry_id: {
                value: cdktn.stringToHclTerraform(this._registryId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            tags: {
                value: cdktn.listMapperHcl(ccRegistryRecordTagPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcRegistryRecord.TagPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccRegistryRecordArtifactPropertyToTerraform(struct?: CcRegistryRecord.ArtifactProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccRegistryRecordArtifactPropertyToHclTerraform(struct?: CcRegistryRecord.ArtifactProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccRegistryRecordRegistryRecordIamCredentialProviderPropertyToTerraform(struct?: CcRegistryRecord.RegistryRecordIamCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        region: cdktn.stringToTerraform(struct!.region),
        role_arn: cdktn.stringToTerraform(struct!.roleArn),
        service: cdktn.stringToTerraform(struct!.service),
    }
}


export function ccRegistryRecordRegistryRecordIamCredentialProviderPropertyToHclTerraform(struct?: CcRegistryRecord.RegistryRecordIamCredentialProviderProperty | cdktn.IResolvable): any {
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
        role_arn: {
            value: cdktn.stringToHclTerraform(struct!.roleArn),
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


export function ccRegistryRecordRegistryRecordOAuthCredentialProviderPropertyToTerraform(struct?: CcRegistryRecord.RegistryRecordOAuthCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        custom_parameters: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.customParameters),
        grant_type: cdktn.stringToTerraform(struct!.grantType),
        provider_arn: cdktn.stringToTerraform(struct!.providerArn),
        scopes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.scopes),
    }
}


export function ccRegistryRecordRegistryRecordOAuthCredentialProviderPropertyToHclTerraform(struct?: CcRegistryRecord.RegistryRecordOAuthCredentialProviderProperty | cdktn.IResolvable): any {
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


export function ccRegistryRecordRegistryRecordCredentialProviderUnionPropertyToTerraform(struct?: CcRegistryRecord.RegistryRecordCredentialProviderUnionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        iam_credential_provider: ccRegistryRecordRegistryRecordIamCredentialProviderPropertyToTerraform(struct!.iamCredentialProvider),
        oauth_credential_provider: ccRegistryRecordRegistryRecordOAuthCredentialProviderPropertyToTerraform(struct!.oauthCredentialProvider),
    }
}


export function ccRegistryRecordRegistryRecordCredentialProviderUnionPropertyToHclTerraform(struct?: CcRegistryRecord.RegistryRecordCredentialProviderUnionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        iam_credential_provider: {
            value: ccRegistryRecordRegistryRecordIamCredentialProviderPropertyToHclTerraform(struct!.iamCredentialProvider),
            isBlock: true,
            type: "struct",
            storageClassType: "RegistryRecordIamCredentialProviderProperty",
        },
        oauth_credential_provider: {
            value: ccRegistryRecordRegistryRecordOAuthCredentialProviderPropertyToHclTerraform(struct!.oauthCredentialProvider),
            isBlock: true,
            type: "struct",
            storageClassType: "RegistryRecordOAuthCredentialProviderProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordRegistryRecordCredentialProviderConfigurationPropertyToTerraform(struct?: CcRegistryRecord.RegistryRecordCredentialProviderConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        credential_provider: ccRegistryRecordRegistryRecordCredentialProviderUnionPropertyToTerraform(struct!.credentialProvider),
        credential_provider_type: cdktn.stringToTerraform(struct!.credentialProviderType),
    }
}


export function ccRegistryRecordRegistryRecordCredentialProviderConfigurationPropertyToHclTerraform(struct?: CcRegistryRecord.RegistryRecordCredentialProviderConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        credential_provider: {
            value: ccRegistryRecordRegistryRecordCredentialProviderUnionPropertyToHclTerraform(struct!.credentialProvider),
            isBlock: true,
            type: "struct",
            storageClassType: "RegistryRecordCredentialProviderUnionProperty",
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


export function ccRegistryRecordDescriptorSourceFromUrlPropertyToTerraform(struct?: CcRegistryRecord.DescriptorSourceFromUrlProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        credential_provider_configurations: cdktn.listMapper(ccRegistryRecordRegistryRecordCredentialProviderConfigurationPropertyToTerraform, false)(struct!.credentialProviderConfigurations),
        url: cdktn.stringToTerraform(struct!.url),
    }
}


export function ccRegistryRecordDescriptorSourceFromUrlPropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorSourceFromUrlProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        credential_provider_configurations: {
            value: cdktn.listMapperHcl(ccRegistryRecordRegistryRecordCredentialProviderConfigurationPropertyToHclTerraform, false)(struct!.credentialProviderConfigurations),
            isBlock: true,
            type: "list",
            storageClassType: "RegistryRecordCredentialProviderConfigurationPropertyList",
        },
        url: {
            value: cdktn.stringToHclTerraform(struct!.url),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordDescriptorSourcePropertyToTerraform(struct?: CcRegistryRecord.DescriptorSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        from_url: ccRegistryRecordDescriptorSourceFromUrlPropertyToTerraform(struct!.fromUrl),
    }
}


export function ccRegistryRecordDescriptorSourcePropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        from_url: {
            value: ccRegistryRecordDescriptorSourceFromUrlPropertyToHclTerraform(struct!.fromUrl),
            isBlock: true,
            type: "struct",
            storageClassType: "DescriptorSourceFromUrlProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordA2aAgentCardDescriptorPropertyToTerraform(struct?: CcRegistryRecord.A2aAgentCardDescriptorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        data: cdktn.stringToTerraform(struct!.data),
        data_schema_version: cdktn.stringToTerraform(struct!.dataSchemaVersion),
        source: ccRegistryRecordDescriptorSourcePropertyToTerraform(struct!.source),
    }
}


export function ccRegistryRecordA2aAgentCardDescriptorPropertyToHclTerraform(struct?: CcRegistryRecord.A2aAgentCardDescriptorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        data: {
            value: cdktn.stringToHclTerraform(struct!.data),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        data_schema_version: {
            value: cdktn.stringToHclTerraform(struct!.dataSchemaVersion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        source: {
            value: ccRegistryRecordDescriptorSourcePropertyToHclTerraform(struct!.source),
            isBlock: true,
            type: "struct",
            storageClassType: "DescriptorSourceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyToTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        region: cdktn.stringToTerraform(struct!.region),
        role_arn: cdktn.stringToTerraform(struct!.roleArn),
        service: cdktn.stringToTerraform(struct!.service),
    }
}


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty | cdktn.IResolvable): any {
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
        role_arn: {
            value: cdktn.stringToHclTerraform(struct!.roleArn),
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


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyToTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        iam_credential_provider: ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyToTerraform(struct!.iamCredentialProvider),
    }
}


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        iam_credential_provider: {
            value: ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyToHclTerraform(struct!.iamCredentialProvider),
            isBlock: true,
            type: "struct",
            storageClassType: "DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsPropertyToTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        credential_provider: ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyToTerraform(struct!.credentialProvider),
        credential_provider_type: cdktn.stringToTerraform(struct!.credentialProviderType),
    }
}


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsPropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        credential_provider: {
            value: ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyToHclTerraform(struct!.credentialProvider),
            isBlock: true,
            type: "struct",
            storageClassType: "DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty",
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


export function ccRegistryRecordSkillMdSourceFromUrlPropertyToTerraform(struct?: CcRegistryRecord.SkillMdSourceFromUrlProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        credential_provider_configurations: cdktn.listMapper(ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsPropertyToTerraform, false)(struct!.credentialProviderConfigurations),
        url: cdktn.stringToTerraform(struct!.url),
    }
}


export function ccRegistryRecordSkillMdSourceFromUrlPropertyToHclTerraform(struct?: CcRegistryRecord.SkillMdSourceFromUrlProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        credential_provider_configurations: {
            value: cdktn.listMapperHcl(ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsPropertyToHclTerraform, false)(struct!.credentialProviderConfigurations),
            isBlock: true,
            type: "list",
            storageClassType: "DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsPropertyList",
        },
        url: {
            value: cdktn.stringToHclTerraform(struct!.url),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordSkillMdSourcePropertyToTerraform(struct?: CcRegistryRecord.SkillMdSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        from_url: ccRegistryRecordSkillMdSourceFromUrlPropertyToTerraform(struct!.fromUrl),
    }
}


export function ccRegistryRecordSkillMdSourcePropertyToHclTerraform(struct?: CcRegistryRecord.SkillMdSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        from_url: {
            value: ccRegistryRecordSkillMdSourceFromUrlPropertyToHclTerraform(struct!.fromUrl),
            isBlock: true,
            type: "struct",
            storageClassType: "SkillMdSourceFromUrlProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordAgentSkillsMdDescriptorPropertyToTerraform(struct?: CcRegistryRecord.AgentSkillsMdDescriptorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        data: cdktn.stringToTerraform(struct!.data),
        data_schema_version: cdktn.stringToTerraform(struct!.dataSchemaVersion),
        source: ccRegistryRecordSkillMdSourcePropertyToTerraform(struct!.source),
    }
}


export function ccRegistryRecordAgentSkillsMdDescriptorPropertyToHclTerraform(struct?: CcRegistryRecord.AgentSkillsMdDescriptorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        data: {
            value: cdktn.stringToHclTerraform(struct!.data),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        data_schema_version: {
            value: cdktn.stringToHclTerraform(struct!.dataSchemaVersion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        source: {
            value: ccRegistryRecordSkillMdSourcePropertyToHclTerraform(struct!.source),
            isBlock: true,
            type: "struct",
            storageClassType: "SkillMdSourceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyToTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        region: cdktn.stringToTerraform(struct!.region),
        role_arn: cdktn.stringToTerraform(struct!.roleArn),
        service: cdktn.stringToTerraform(struct!.service),
    }
}


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty | cdktn.IResolvable): any {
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
        role_arn: {
            value: cdktn.stringToHclTerraform(struct!.roleArn),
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


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyToTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        iam_credential_provider: ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyToTerraform(struct!.iamCredentialProvider),
    }
}


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        iam_credential_provider: {
            value: ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyToHclTerraform(struct!.iamCredentialProvider),
            isBlock: true,
            type: "struct",
            storageClassType: "DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsPropertyToTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        credential_provider: ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyToTerraform(struct!.credentialProvider),
        credential_provider_type: cdktn.stringToTerraform(struct!.credentialProviderType),
    }
}


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsPropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        credential_provider: {
            value: ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyToHclTerraform(struct!.credentialProvider),
            isBlock: true,
            type: "struct",
            storageClassType: "DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty",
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


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlPropertyToTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        credential_provider_configurations: cdktn.listMapper(ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsPropertyToTerraform, false)(struct!.credentialProviderConfigurations),
        url: cdktn.stringToTerraform(struct!.url),
    }
}


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlPropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        credential_provider_configurations: {
            value: cdktn.listMapperHcl(ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsPropertyToHclTerraform, false)(struct!.credentialProviderConfigurations),
            isBlock: true,
            type: "list",
            storageClassType: "DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsPropertyList",
        },
        url: {
            value: cdktn.stringToHclTerraform(struct!.url),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourcePropertyToTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        from_url: ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlPropertyToTerraform(struct!.fromUrl),
    }
}


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourcePropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        from_url: {
            value: ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlPropertyToHclTerraform(struct!.fromUrl),
            isBlock: true,
            type: "struct",
            storageClassType: "DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordSkillPackagePropertyToTerraform(struct?: CcRegistryRecord.SkillPackageProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        source: ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourcePropertyToTerraform(struct!.source),
    }
}


export function ccRegistryRecordSkillPackagePropertyToHclTerraform(struct?: CcRegistryRecord.SkillPackageProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        source: {
            value: ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourcePropertyToHclTerraform(struct!.source),
            isBlock: true,
            type: "struct",
            storageClassType: "DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSourceConfigurationS3PropertyToTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSourceConfigurationS3Property | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_owner_account_id: cdktn.stringToTerraform(struct!.bucketOwnerAccountId),
    }
}


export function ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSourceConfigurationS3PropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorsAgentSkillsDefinitionAdditionalDataSourceConfigurationS3Property | cdktn.IResolvable): any {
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
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordSourceConfigurationPropertyToTerraform(struct?: CcRegistryRecord.SourceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        s3: ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSourceConfigurationS3PropertyToTerraform(struct!.s3),
    }
}


export function ccRegistryRecordSourceConfigurationPropertyToHclTerraform(struct?: CcRegistryRecord.SourceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        s3: {
            value: ccRegistryRecordDescriptorsAgentSkillsDefinitionAdditionalDataSourceConfigurationS3PropertyToHclTerraform(struct!.s3),
            isBlock: true,
            type: "struct",
            storageClassType: "DescriptorsAgentSkillsDefinitionAdditionalDataSourceConfigurationS3Property",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordAgentSkillsAdditionalDataPropertyToTerraform(struct?: CcRegistryRecord.AgentSkillsAdditionalDataProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        skill_md: ccRegistryRecordAgentSkillsMdDescriptorPropertyToTerraform(struct!.skillMd),
        skill_package: ccRegistryRecordSkillPackagePropertyToTerraform(struct!.skillPackage),
        source_configuration: ccRegistryRecordSourceConfigurationPropertyToTerraform(struct!.sourceConfiguration),
    }
}


export function ccRegistryRecordAgentSkillsAdditionalDataPropertyToHclTerraform(struct?: CcRegistryRecord.AgentSkillsAdditionalDataProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        skill_md: {
            value: ccRegistryRecordAgentSkillsMdDescriptorPropertyToHclTerraform(struct!.skillMd),
            isBlock: true,
            type: "struct",
            storageClassType: "AgentSkillsMdDescriptorProperty",
        },
        skill_package: {
            value: ccRegistryRecordSkillPackagePropertyToHclTerraform(struct!.skillPackage),
            isBlock: true,
            type: "struct",
            storageClassType: "SkillPackageProperty",
        },
        source_configuration: {
            value: ccRegistryRecordSourceConfigurationPropertyToHclTerraform(struct!.sourceConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "SourceConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordAgentSkillsDefinitionDescriptorPropertyToTerraform(struct?: CcRegistryRecord.AgentSkillsDefinitionDescriptorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        additional_data: ccRegistryRecordAgentSkillsAdditionalDataPropertyToTerraform(struct!.additionalData),
        data: cdktn.stringToTerraform(struct!.data),
        data_schema_version: cdktn.stringToTerraform(struct!.dataSchemaVersion),
    }
}


export function ccRegistryRecordAgentSkillsDefinitionDescriptorPropertyToHclTerraform(struct?: CcRegistryRecord.AgentSkillsDefinitionDescriptorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        additional_data: {
            value: ccRegistryRecordAgentSkillsAdditionalDataPropertyToHclTerraform(struct!.additionalData),
            isBlock: true,
            type: "struct",
            storageClassType: "AgentSkillsAdditionalDataProperty",
        },
        data: {
            value: cdktn.stringToHclTerraform(struct!.data),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        data_schema_version: {
            value: cdktn.stringToHclTerraform(struct!.dataSchemaVersion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordSourceOnlyDescriptorSourceFromUrlPropertyToTerraform(struct?: CcRegistryRecord.SourceOnlyDescriptorSourceFromUrlProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        url: cdktn.stringToTerraform(struct!.url),
    }
}


export function ccRegistryRecordSourceOnlyDescriptorSourceFromUrlPropertyToHclTerraform(struct?: CcRegistryRecord.SourceOnlyDescriptorSourceFromUrlProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        url: {
            value: cdktn.stringToHclTerraform(struct!.url),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordSourceOnlyDescriptorSourcePropertyToTerraform(struct?: CcRegistryRecord.SourceOnlyDescriptorSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        from_url: ccRegistryRecordSourceOnlyDescriptorSourceFromUrlPropertyToTerraform(struct!.fromUrl),
    }
}


export function ccRegistryRecordSourceOnlyDescriptorSourcePropertyToHclTerraform(struct?: CcRegistryRecord.SourceOnlyDescriptorSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        from_url: {
            value: ccRegistryRecordSourceOnlyDescriptorSourceFromUrlPropertyToHclTerraform(struct!.fromUrl),
            isBlock: true,
            type: "struct",
            storageClassType: "SourceOnlyDescriptorSourceFromUrlProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordAgUiDescriptorPropertyToTerraform(struct?: CcRegistryRecord.AgUiDescriptorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        source: ccRegistryRecordSourceOnlyDescriptorSourcePropertyToTerraform(struct!.source),
    }
}


export function ccRegistryRecordAgUiDescriptorPropertyToHclTerraform(struct?: CcRegistryRecord.AgUiDescriptorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        source: {
            value: ccRegistryRecordSourceOnlyDescriptorSourcePropertyToHclTerraform(struct!.source),
            isBlock: true,
            type: "struct",
            storageClassType: "SourceOnlyDescriptorSourceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordCustomDescriptorPropertyToTerraform(struct?: CcRegistryRecord.CustomDescriptorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        data: cdktn.stringToTerraform(struct!.data),
    }
}


export function ccRegistryRecordCustomDescriptorPropertyToHclTerraform(struct?: CcRegistryRecord.CustomDescriptorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        data: {
            value: cdktn.stringToHclTerraform(struct!.data),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordDescriptorsHttpSourceFromUrlPropertyToTerraform(struct?: CcRegistryRecord.DescriptorsHttpSourceFromUrlProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        url: cdktn.stringToTerraform(struct!.url),
    }
}


export function ccRegistryRecordDescriptorsHttpSourceFromUrlPropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorsHttpSourceFromUrlProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        url: {
            value: cdktn.stringToHclTerraform(struct!.url),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordDescriptorsHttpSourcePropertyToTerraform(struct?: CcRegistryRecord.DescriptorsHttpSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        from_url: ccRegistryRecordDescriptorsHttpSourceFromUrlPropertyToTerraform(struct!.fromUrl),
    }
}


export function ccRegistryRecordDescriptorsHttpSourcePropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorsHttpSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        from_url: {
            value: ccRegistryRecordDescriptorsHttpSourceFromUrlPropertyToHclTerraform(struct!.fromUrl),
            isBlock: true,
            type: "struct",
            storageClassType: "DescriptorsHttpSourceFromUrlProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordHttpDescriptorPropertyToTerraform(struct?: CcRegistryRecord.HttpDescriptorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        source: ccRegistryRecordDescriptorsHttpSourcePropertyToTerraform(struct!.source),
    }
}


export function ccRegistryRecordHttpDescriptorPropertyToHclTerraform(struct?: CcRegistryRecord.HttpDescriptorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        source: {
            value: ccRegistryRecordDescriptorsHttpSourcePropertyToHclTerraform(struct!.source),
            isBlock: true,
            type: "struct",
            storageClassType: "DescriptorsHttpSourceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordMcpToolsDescriptorPropertyToTerraform(struct?: CcRegistryRecord.McpToolsDescriptorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        data: cdktn.stringToTerraform(struct!.data),
        data_schema_version: cdktn.stringToTerraform(struct!.dataSchemaVersion),
    }
}


export function ccRegistryRecordMcpToolsDescriptorPropertyToHclTerraform(struct?: CcRegistryRecord.McpToolsDescriptorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        data: {
            value: cdktn.stringToHclTerraform(struct!.data),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        data_schema_version: {
            value: cdktn.stringToHclTerraform(struct!.dataSchemaVersion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordMcpServerAdditionalDataPropertyToTerraform(struct?: CcRegistryRecord.McpServerAdditionalDataProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        tools: ccRegistryRecordMcpToolsDescriptorPropertyToTerraform(struct!.tools),
    }
}


export function ccRegistryRecordMcpServerAdditionalDataPropertyToHclTerraform(struct?: CcRegistryRecord.McpServerAdditionalDataProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        tools: {
            value: ccRegistryRecordMcpToolsDescriptorPropertyToHclTerraform(struct!.tools),
            isBlock: true,
            type: "struct",
            storageClassType: "McpToolsDescriptorProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordDescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyToTerraform(struct?: CcRegistryRecord.DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        region: cdktn.stringToTerraform(struct!.region),
        role_arn: cdktn.stringToTerraform(struct!.roleArn),
        service: cdktn.stringToTerraform(struct!.service),
    }
}


export function ccRegistryRecordDescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty | cdktn.IResolvable): any {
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
        role_arn: {
            value: cdktn.stringToHclTerraform(struct!.roleArn),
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


export function ccRegistryRecordOauthCredentialProviderPropertyToTerraform(struct?: CcRegistryRecord.OauthCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        custom_parameters: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.customParameters),
        grant_type: cdktn.stringToTerraform(struct!.grantType),
        provider_arn: cdktn.stringToTerraform(struct!.providerArn),
        scopes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.scopes),
    }
}


export function ccRegistryRecordOauthCredentialProviderPropertyToHclTerraform(struct?: CcRegistryRecord.OauthCredentialProviderProperty | cdktn.IResolvable): any {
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


export function ccRegistryRecordDescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyToTerraform(struct?: CcRegistryRecord.DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        iam_credential_provider: ccRegistryRecordDescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyToTerraform(struct!.iamCredentialProvider),
        oauth_credential_provider: ccRegistryRecordOauthCredentialProviderPropertyToTerraform(struct!.oauthCredentialProvider),
    }
}


export function ccRegistryRecordDescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        iam_credential_provider: {
            value: ccRegistryRecordDescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyToHclTerraform(struct!.iamCredentialProvider),
            isBlock: true,
            type: "struct",
            storageClassType: "DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty",
        },
        oauth_credential_provider: {
            value: ccRegistryRecordOauthCredentialProviderPropertyToHclTerraform(struct!.oauthCredentialProvider),
            isBlock: true,
            type: "struct",
            storageClassType: "OauthCredentialProviderProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordDescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsPropertyToTerraform(struct?: CcRegistryRecord.DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        credential_provider: ccRegistryRecordDescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyToTerraform(struct!.credentialProvider),
        credential_provider_type: cdktn.stringToTerraform(struct!.credentialProviderType),
    }
}


export function ccRegistryRecordDescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsPropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        credential_provider: {
            value: ccRegistryRecordDescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyToHclTerraform(struct!.credentialProvider),
            isBlock: true,
            type: "struct",
            storageClassType: "DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty",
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


export function ccRegistryRecordDescriptorsMcpServerSourceFromUrlPropertyToTerraform(struct?: CcRegistryRecord.DescriptorsMcpServerSourceFromUrlProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        credential_provider_configurations: cdktn.listMapper(ccRegistryRecordDescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsPropertyToTerraform, false)(struct!.credentialProviderConfigurations),
        url: cdktn.stringToTerraform(struct!.url),
    }
}


export function ccRegistryRecordDescriptorsMcpServerSourceFromUrlPropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorsMcpServerSourceFromUrlProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        credential_provider_configurations: {
            value: cdktn.listMapperHcl(ccRegistryRecordDescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsPropertyToHclTerraform, false)(struct!.credentialProviderConfigurations),
            isBlock: true,
            type: "list",
            storageClassType: "DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsPropertyList",
        },
        url: {
            value: cdktn.stringToHclTerraform(struct!.url),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordDescriptorsMcpServerSourcePropertyToTerraform(struct?: CcRegistryRecord.DescriptorsMcpServerSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        from_url: ccRegistryRecordDescriptorsMcpServerSourceFromUrlPropertyToTerraform(struct!.fromUrl),
    }
}


export function ccRegistryRecordDescriptorsMcpServerSourcePropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorsMcpServerSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        from_url: {
            value: ccRegistryRecordDescriptorsMcpServerSourceFromUrlPropertyToHclTerraform(struct!.fromUrl),
            isBlock: true,
            type: "struct",
            storageClassType: "DescriptorsMcpServerSourceFromUrlProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordMcpServerDescriptorPropertyToTerraform(struct?: CcRegistryRecord.McpServerDescriptorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        additional_data: ccRegistryRecordMcpServerAdditionalDataPropertyToTerraform(struct!.additionalData),
        data: cdktn.stringToTerraform(struct!.data),
        data_schema_version: cdktn.stringToTerraform(struct!.dataSchemaVersion),
        source: ccRegistryRecordDescriptorsMcpServerSourcePropertyToTerraform(struct!.source),
    }
}


export function ccRegistryRecordMcpServerDescriptorPropertyToHclTerraform(struct?: CcRegistryRecord.McpServerDescriptorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        additional_data: {
            value: ccRegistryRecordMcpServerAdditionalDataPropertyToHclTerraform(struct!.additionalData),
            isBlock: true,
            type: "struct",
            storageClassType: "McpServerAdditionalDataProperty",
        },
        data: {
            value: cdktn.stringToHclTerraform(struct!.data),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        data_schema_version: {
            value: cdktn.stringToHclTerraform(struct!.dataSchemaVersion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        source: {
            value: ccRegistryRecordDescriptorsMcpServerSourcePropertyToHclTerraform(struct!.source),
            isBlock: true,
            type: "struct",
            storageClassType: "DescriptorsMcpServerSourceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordDescriptorsPropertyToTerraform(struct?: CcRegistryRecord.DescriptorsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        a2_a_agent_card: ccRegistryRecordA2aAgentCardDescriptorPropertyToTerraform(struct!.a2AAgentCard),
        agent_skills_definition: ccRegistryRecordAgentSkillsDefinitionDescriptorPropertyToTerraform(struct!.agentSkillsDefinition),
        agui: ccRegistryRecordAgUiDescriptorPropertyToTerraform(struct!.agui),
        custom: ccRegistryRecordCustomDescriptorPropertyToTerraform(struct!.custom),
        http: ccRegistryRecordHttpDescriptorPropertyToTerraform(struct!.http),
        mcp_server: ccRegistryRecordMcpServerDescriptorPropertyToTerraform(struct!.mcpServer),
    }
}


export function ccRegistryRecordDescriptorsPropertyToHclTerraform(struct?: CcRegistryRecord.DescriptorsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        a2_a_agent_card: {
            value: ccRegistryRecordA2aAgentCardDescriptorPropertyToHclTerraform(struct!.a2AAgentCard),
            isBlock: true,
            type: "struct",
            storageClassType: "A2aAgentCardDescriptorProperty",
        },
        agent_skills_definition: {
            value: ccRegistryRecordAgentSkillsDefinitionDescriptorPropertyToHclTerraform(struct!.agentSkillsDefinition),
            isBlock: true,
            type: "struct",
            storageClassType: "AgentSkillsDefinitionDescriptorProperty",
        },
        agui: {
            value: ccRegistryRecordAgUiDescriptorPropertyToHclTerraform(struct!.agui),
            isBlock: true,
            type: "struct",
            storageClassType: "AgUiDescriptorProperty",
        },
        custom: {
            value: ccRegistryRecordCustomDescriptorPropertyToHclTerraform(struct!.custom),
            isBlock: true,
            type: "struct",
            storageClassType: "CustomDescriptorProperty",
        },
        http: {
            value: ccRegistryRecordHttpDescriptorPropertyToHclTerraform(struct!.http),
            isBlock: true,
            type: "struct",
            storageClassType: "HttpDescriptorProperty",
        },
        mcp_server: {
            value: ccRegistryRecordMcpServerDescriptorPropertyToHclTerraform(struct!.mcpServer),
            isBlock: true,
            type: "struct",
            storageClassType: "McpServerDescriptorProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccRegistryRecordSynchronizedSourceS3PropertyToTerraform(struct?: CcRegistryRecord.SynchronizedSourceS3Property): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccRegistryRecordSynchronizedSourceS3PropertyToHclTerraform(struct?: CcRegistryRecord.SynchronizedSourceS3Property): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccRegistryRecordSynchronizedSourcePropertyToTerraform(struct?: CcRegistryRecord.SynchronizedSourceProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccRegistryRecordSynchronizedSourcePropertyToHclTerraform(struct?: CcRegistryRecord.SynchronizedSourceProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccRegistryRecordTagPropertyToTerraform(struct?: CcRegistryRecord.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccRegistryRecordTagPropertyToHclTerraform(struct?: CcRegistryRecord.TagProperty | cdktn.IResolvable): any {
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


export namespace CcRegistryRecord {
export interface ArtifactProperty {
}
export class ArtifactPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ArtifactProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ArtifactProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // sha_256 - computed: true, optional: false, required: false
    public get sha256() {
        return this.getStringAttribute('sha_256');
    }
}
export interface RegistryRecordIamCredentialProviderProperty {
    /**
    * The SigV4 signing region.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#region CcRegistryRecord#region}
    */
    readonly region?: string;
    /**
    * The ARN of the IAM role.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#role_arn CcRegistryRecord#role_arn}
    */
    readonly roleArn?: string;
    /**
    * The SigV4 signing service name.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#service CcRegistryRecord#service}
    */
    readonly service?: string;
}
export class RegistryRecordIamCredentialProviderPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RegistryRecordIamCredentialProviderProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._region !== undefined) {
            hasAnyValues = true;
            internalValueResult.region = this._region;
        }
        if (this._roleArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.roleArn = this._roleArn;
        }
        if (this._service !== undefined) {
            hasAnyValues = true;
            internalValueResult.service = this._service;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RegistryRecordIamCredentialProviderProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._region = undefined;
            this._roleArn = undefined;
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
            this._roleArn = value.roleArn;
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

    // role_arn - computed: true, optional: true, required: false
    private _roleArn?: string; 
    public get roleArn() {
        return this.getStringAttribute('role_arn');
    }
    public set roleArn(value: string) {
        this._roleArn = value;
    }
    public resetRoleArn() {
        this._roleArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get roleArnInput() {
        return this._roleArn;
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
export interface RegistryRecordOAuthCredentialProviderProperty {
    /**
    * Additional custom parameters for the OAuth flow.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#custom_parameters CcRegistryRecord#custom_parameters}
    */
    readonly customParameters?: { [key: string]: string };
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#grant_type CcRegistryRecord#grant_type}
    */
    readonly grantType?: string;
    /**
    * The ARN of the OAuth credential provider.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#provider_arn CcRegistryRecord#provider_arn}
    */
    readonly providerArn?: string;
    /**
    * OAuth scopes to request.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#scopes CcRegistryRecord#scopes}
    */
    readonly scopes?: string[];
}
export class RegistryRecordOAuthCredentialProviderPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RegistryRecordOAuthCredentialProviderProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._customParameters !== undefined) {
            hasAnyValues = true;
            internalValueResult.customParameters = this._customParameters;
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

    public set internalValue(value: RegistryRecordOAuthCredentialProviderProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._customParameters = undefined;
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
export interface RegistryRecordCredentialProviderUnionProperty {
    /**
    * IAM credential provider configuration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#iam_credential_provider CcRegistryRecord#iam_credential_provider}
    */
    readonly iamCredentialProvider?: RegistryRecordIamCredentialProviderProperty;
    /**
    * OAuth credential provider configuration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#oauth_credential_provider CcRegistryRecord#oauth_credential_provider}
    */
    readonly oauthCredentialProvider?: RegistryRecordOAuthCredentialProviderProperty;
}
export class RegistryRecordCredentialProviderUnionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RegistryRecordCredentialProviderUnionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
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

    public set internalValue(value: RegistryRecordCredentialProviderUnionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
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
            this._iamCredentialProvider.internalValue = value.iamCredentialProvider;
            this._oauthCredentialProvider.internalValue = value.oauthCredentialProvider;
        }
    }

    // iam_credential_provider - computed: true, optional: true, required: false
    private _iamCredentialProvider = new RegistryRecordIamCredentialProviderPropertyOutputReference(this, "iam_credential_provider");
    public get iamCredentialProvider() {
        return this._iamCredentialProvider;
    }
    public putIamCredentialProvider(value: RegistryRecordIamCredentialProviderProperty) {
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
    private _oauthCredentialProvider = new RegistryRecordOAuthCredentialProviderPropertyOutputReference(this, "oauth_credential_provider");
    public get oauthCredentialProvider() {
        return this._oauthCredentialProvider;
    }
    public putOauthCredentialProvider(value: RegistryRecordOAuthCredentialProviderProperty) {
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
export interface RegistryRecordCredentialProviderConfigurationProperty {
    /**
    * The credential provider details. Specify exactly one member.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#credential_provider CcRegistryRecord#credential_provider}
    */
    readonly credentialProvider?: RegistryRecordCredentialProviderUnionProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#credential_provider_type CcRegistryRecord#credential_provider_type}
    */
    readonly credentialProviderType?: string;
}
export class RegistryRecordCredentialProviderConfigurationPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): RegistryRecordCredentialProviderConfigurationProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: RegistryRecordCredentialProviderConfigurationProperty | cdktn.IResolvable | undefined) {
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
    private _credentialProvider = new RegistryRecordCredentialProviderUnionPropertyOutputReference(this, "credential_provider");
    public get credentialProvider() {
        return this._credentialProvider;
    }
    public putCredentialProvider(value: RegistryRecordCredentialProviderUnionProperty) {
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

export class RegistryRecordCredentialProviderConfigurationPropertyList extends cdktn.ComplexList {
    public internalValue? : RegistryRecordCredentialProviderConfigurationProperty[] | cdktn.IResolvable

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
    public get(index: number): RegistryRecordCredentialProviderConfigurationPropertyOutputReference {
        return new RegistryRecordCredentialProviderConfigurationPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface DescriptorSourceFromUrlProperty {
    /**
    * The credential providers used to authenticate when fetching descriptor content from the source URL.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#credential_provider_configurations CcRegistryRecord#credential_provider_configurations}
    */
    readonly credentialProviderConfigurations?: RegistryRecordCredentialProviderConfigurationProperty[] | cdktn.IResolvable;
    /**
    * URL source for descriptor content.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#url CcRegistryRecord#url}
    */
    readonly url?: string;
}
export class DescriptorSourceFromUrlPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DescriptorSourceFromUrlProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._credentialProviderConfigurations?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialProviderConfigurations = this._credentialProviderConfigurations?.internalValue;
        }
        if (this._url !== undefined) {
            hasAnyValues = true;
            internalValueResult.url = this._url;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DescriptorSourceFromUrlProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._credentialProviderConfigurations.internalValue = undefined;
            this._url = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._credentialProviderConfigurations.internalValue = value.credentialProviderConfigurations;
            this._url = value.url;
        }
    }

    // credential_provider_configurations - computed: true, optional: true, required: false
    private _credentialProviderConfigurations = new RegistryRecordCredentialProviderConfigurationPropertyList(this, "credential_provider_configurations", false);
    public get credentialProviderConfigurations() {
        return this._credentialProviderConfigurations;
    }
    public putCredentialProviderConfigurations(value: RegistryRecordCredentialProviderConfigurationProperty[] | cdktn.IResolvable) {
        this._credentialProviderConfigurations.internalValue = value;
    }
    public resetCredentialProviderConfigurations() {
        this._credentialProviderConfigurations.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderConfigurationsInput() {
        return this._credentialProviderConfigurations.internalValue;
    }

    // url - computed: true, optional: true, required: false
    private _url?: string; 
    public get url() {
        return this.getStringAttribute('url');
    }
    public set url(value: string) {
        this._url = value;
    }
    public resetUrl() {
        this._url = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get urlInput() {
        return this._url;
    }
}
export interface DescriptorSourceProperty {
    /**
    * URL-based descriptor source configuration, with credential provider configurations for authenticated URL retrieval.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#from_url CcRegistryRecord#from_url}
    */
    readonly fromUrl?: DescriptorSourceFromUrlProperty;
}
export class DescriptorSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DescriptorSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._fromUrl?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.fromUrl = this._fromUrl?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DescriptorSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._fromUrl.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._fromUrl.internalValue = value.fromUrl;
        }
    }

    // from_url - computed: true, optional: true, required: false
    private _fromUrl = new DescriptorSourceFromUrlPropertyOutputReference(this, "from_url");
    public get fromUrl() {
        return this._fromUrl;
    }
    public putFromUrl(value: DescriptorSourceFromUrlProperty) {
        this._fromUrl.internalValue = value;
    }
    public resetFromUrl() {
        this._fromUrl.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get fromUrlInput() {
        return this._fromUrl.internalValue;
    }
}
export interface A2aAgentCardDescriptorProperty {
    /**
    * Descriptor payload data.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#data CcRegistryRecord#data}
    */
    readonly data?: string;
    /**
    * Version of the descriptor type schema.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#data_schema_version CcRegistryRecord#data_schema_version}
    */
    readonly dataSchemaVersion?: string;
    /**
    * The source configuration that defines where descriptor content is retrieved from.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#source CcRegistryRecord#source}
    */
    readonly source?: DescriptorSourceProperty;
}
export class A2aAgentCardDescriptorPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): A2aAgentCardDescriptorProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._data !== undefined) {
            hasAnyValues = true;
            internalValueResult.data = this._data;
        }
        if (this._dataSchemaVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.dataSchemaVersion = this._dataSchemaVersion;
        }
        if (this._source?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: A2aAgentCardDescriptorProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._data = undefined;
            this._dataSchemaVersion = undefined;
            this._source.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._data = value.data;
            this._dataSchemaVersion = value.dataSchemaVersion;
            this._source.internalValue = value.source;
        }
    }

    // data - computed: true, optional: true, required: false
    private _data?: string; 
    public get data() {
        return this.getStringAttribute('data');
    }
    public set data(value: string) {
        this._data = value;
    }
    public resetData() {
        this._data = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataInput() {
        return this._data;
    }

    // data_schema_version - computed: true, optional: true, required: false
    private _dataSchemaVersion?: string; 
    public get dataSchemaVersion() {
        return this.getStringAttribute('data_schema_version');
    }
    public set dataSchemaVersion(value: string) {
        this._dataSchemaVersion = value;
    }
    public resetDataSchemaVersion() {
        this._dataSchemaVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataSchemaVersionInput() {
        return this._dataSchemaVersion;
    }

    // source - computed: true, optional: true, required: false
    private _source = new DescriptorSourcePropertyOutputReference(this, "source");
    public get source() {
        return this._source;
    }
    public putSource(value: DescriptorSourceProperty) {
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
export interface DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty {
    /**
    * The SigV4 signing region.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#region CcRegistryRecord#region}
    */
    readonly region?: string;
    /**
    * The ARN of the IAM role.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#role_arn CcRegistryRecord#role_arn}
    */
    readonly roleArn?: string;
    /**
    * The SigV4 signing service name.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#service CcRegistryRecord#service}
    */
    readonly service?: string;
}
export class DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._region !== undefined) {
            hasAnyValues = true;
            internalValueResult.region = this._region;
        }
        if (this._roleArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.roleArn = this._roleArn;
        }
        if (this._service !== undefined) {
            hasAnyValues = true;
            internalValueResult.service = this._service;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._region = undefined;
            this._roleArn = undefined;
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
            this._roleArn = value.roleArn;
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

    // role_arn - computed: true, optional: true, required: false
    private _roleArn?: string; 
    public get roleArn() {
        return this.getStringAttribute('role_arn');
    }
    public set roleArn(value: string) {
        this._roleArn = value;
    }
    public resetRoleArn() {
        this._roleArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get roleArnInput() {
        return this._roleArn;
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
export interface DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty {
    /**
    * The IAM role that the registry assumes to read the source. For an Amazon S3 source, omit Service or set it to s3, and omit Region or set it to the registry's Region.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#iam_credential_provider CcRegistryRecord#iam_credential_provider}
    */
    readonly iamCredentialProvider?: DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty;
}
export class DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._iamCredentialProvider?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.iamCredentialProvider = this._iamCredentialProvider?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._iamCredentialProvider.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._iamCredentialProvider.internalValue = value.iamCredentialProvider;
        }
    }

    // iam_credential_provider - computed: true, optional: true, required: false
    private _iamCredentialProvider = new DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyOutputReference(this, "iam_credential_provider");
    public get iamCredentialProvider() {
        return this._iamCredentialProvider;
    }
    public putIamCredentialProvider(value: DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty) {
        this._iamCredentialProvider.internalValue = value;
    }
    public resetIamCredentialProvider() {
        this._iamCredentialProvider.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get iamCredentialProviderInput() {
        return this._iamCredentialProvider.internalValue;
    }
}
export interface DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsProperty {
    /**
    * The credential provider details.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#credential_provider CcRegistryRecord#credential_provider}
    */
    readonly credentialProvider?: DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty;
    /**
    * The type of the credential provider.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#credential_provider_type CcRegistryRecord#credential_provider_type}
    */
    readonly credentialProviderType?: string;
}
export class DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsProperty | cdktn.IResolvable | undefined) {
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
    private _credentialProvider = new DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyOutputReference(this, "credential_provider");
    public get credentialProvider() {
        return this._credentialProvider;
    }
    public putCredentialProvider(value: DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty) {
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

export class DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsPropertyList extends cdktn.ComplexList {
    public internalValue? : DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsProperty[] | cdktn.IResolvable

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
    public get(index: number): DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsPropertyOutputReference {
        return new DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface SkillMdSourceFromUrlProperty {
    /**
    * The credential provider that the registry uses to read the source. For an Amazon S3 source, specify an IAM role in your account that the agent-registry.amazonaws.com service principal can assume and that can read the object. Omit it to read a public object, and set SourceConfiguration.S3.BucketOwnerAccountId instead.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#credential_provider_configurations CcRegistryRecord#credential_provider_configurations}
    */
    readonly credentialProviderConfigurations?: DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsProperty[] | cdktn.IResolvable;
    /**
    * The URL of the source. For synchronization, specify an s3://<bucket>/<key> URL that names one object in a bucket in the same AWS Region as the registry: a SKILL.md object for SkillMd, or a skill package ZIP object for SkillPackage.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#url CcRegistryRecord#url}
    */
    readonly url?: string;
}
export class SkillMdSourceFromUrlPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SkillMdSourceFromUrlProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._credentialProviderConfigurations?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialProviderConfigurations = this._credentialProviderConfigurations?.internalValue;
        }
        if (this._url !== undefined) {
            hasAnyValues = true;
            internalValueResult.url = this._url;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SkillMdSourceFromUrlProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._credentialProviderConfigurations.internalValue = undefined;
            this._url = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._credentialProviderConfigurations.internalValue = value.credentialProviderConfigurations;
            this._url = value.url;
        }
    }

    // credential_provider_configurations - computed: true, optional: true, required: false
    private _credentialProviderConfigurations = new DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsPropertyList(this, "credential_provider_configurations", false);
    public get credentialProviderConfigurations() {
        return this._credentialProviderConfigurations;
    }
    public putCredentialProviderConfigurations(value: DescriptorsAgentSkillsDefinitionAdditionalDataSkillMdSourceFromUrlCredentialProviderConfigurationsProperty[] | cdktn.IResolvable) {
        this._credentialProviderConfigurations.internalValue = value;
    }
    public resetCredentialProviderConfigurations() {
        this._credentialProviderConfigurations.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderConfigurationsInput() {
        return this._credentialProviderConfigurations.internalValue;
    }

    // url - computed: true, optional: true, required: false
    private _url?: string; 
    public get url() {
        return this.getStringAttribute('url');
    }
    public set url(value: string) {
        this._url = value;
    }
    public resetUrl() {
        this._url = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get urlInput() {
        return this._url;
    }
}
export interface SkillMdSourceProperty {
    /**
    * URL-based source of agent skills content. With an s3:// URL, the registry reads the Amazon S3 object when the record is created, and again whenever the URL, the credential provider or the bucket owner changes. Each read replaces the SKILL.md Data and sets the record's Name and Description from the name and description in the SKILL.md frontmatter, so set Name and Description to the same values and don't set SkillMd Data. An https:// URL is a reference URL that the registry doesn't synchronize from: where Amazon S3 skill synchronization is available, the registry accepts an https:// URL only on a record that already stores it, with the content provided inline in SkillMd Data.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#from_url CcRegistryRecord#from_url}
    */
    readonly fromUrl?: SkillMdSourceFromUrlProperty;
}
export class SkillMdSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SkillMdSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._fromUrl?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.fromUrl = this._fromUrl?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SkillMdSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._fromUrl.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._fromUrl.internalValue = value.fromUrl;
        }
    }

    // from_url - computed: true, optional: true, required: false
    private _fromUrl = new SkillMdSourceFromUrlPropertyOutputReference(this, "from_url");
    public get fromUrl() {
        return this._fromUrl;
    }
    public putFromUrl(value: SkillMdSourceFromUrlProperty) {
        this._fromUrl.internalValue = value;
    }
    public resetFromUrl() {
        this._fromUrl.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get fromUrlInput() {
        return this._fromUrl.internalValue;
    }
}
export interface AgentSkillsMdDescriptorProperty {
    /**
    * Descriptor payload data.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#data CcRegistryRecord#data}
    */
    readonly data?: string;
    /**
    * Version of the descriptor type schema.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#data_schema_version CcRegistryRecord#data_schema_version}
    */
    readonly dataSchemaVersion?: string;
    /**
    * The source that the registry synchronizes agent skills content from: a SKILL.md document in SkillMd.Source, or a skill package in SkillPackage.Source.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#source CcRegistryRecord#source}
    */
    readonly source?: SkillMdSourceProperty;
}
export class AgentSkillsMdDescriptorPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AgentSkillsMdDescriptorProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._data !== undefined) {
            hasAnyValues = true;
            internalValueResult.data = this._data;
        }
        if (this._dataSchemaVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.dataSchemaVersion = this._dataSchemaVersion;
        }
        if (this._source?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AgentSkillsMdDescriptorProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._data = undefined;
            this._dataSchemaVersion = undefined;
            this._source.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._data = value.data;
            this._dataSchemaVersion = value.dataSchemaVersion;
            this._source.internalValue = value.source;
        }
    }

    // data - computed: true, optional: true, required: false
    private _data?: string; 
    public get data() {
        return this.getStringAttribute('data');
    }
    public set data(value: string) {
        this._data = value;
    }
    public resetData() {
        this._data = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataInput() {
        return this._data;
    }

    // data_schema_version - computed: true, optional: true, required: false
    private _dataSchemaVersion?: string; 
    public get dataSchemaVersion() {
        return this.getStringAttribute('data_schema_version');
    }
    public set dataSchemaVersion(value: string) {
        this._dataSchemaVersion = value;
    }
    public resetDataSchemaVersion() {
        this._dataSchemaVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataSchemaVersionInput() {
        return this._dataSchemaVersion;
    }

    // source - computed: true, optional: true, required: false
    private _source = new SkillMdSourcePropertyOutputReference(this, "source");
    public get source() {
        return this._source;
    }
    public putSource(value: SkillMdSourceProperty) {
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
export interface DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty {
    /**
    * The SigV4 signing region.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#region CcRegistryRecord#region}
    */
    readonly region?: string;
    /**
    * The ARN of the IAM role.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#role_arn CcRegistryRecord#role_arn}
    */
    readonly roleArn?: string;
    /**
    * The SigV4 signing service name.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#service CcRegistryRecord#service}
    */
    readonly service?: string;
}
export class DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._region !== undefined) {
            hasAnyValues = true;
            internalValueResult.region = this._region;
        }
        if (this._roleArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.roleArn = this._roleArn;
        }
        if (this._service !== undefined) {
            hasAnyValues = true;
            internalValueResult.service = this._service;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._region = undefined;
            this._roleArn = undefined;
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
            this._roleArn = value.roleArn;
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

    // role_arn - computed: true, optional: true, required: false
    private _roleArn?: string; 
    public get roleArn() {
        return this.getStringAttribute('role_arn');
    }
    public set roleArn(value: string) {
        this._roleArn = value;
    }
    public resetRoleArn() {
        this._roleArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get roleArnInput() {
        return this._roleArn;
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
export interface DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty {
    /**
    * The IAM role that the registry assumes to read the source. For an Amazon S3 source, omit Service or set it to s3, and omit Region or set it to the registry's Region.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#iam_credential_provider CcRegistryRecord#iam_credential_provider}
    */
    readonly iamCredentialProvider?: DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty;
}
export class DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._iamCredentialProvider?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.iamCredentialProvider = this._iamCredentialProvider?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._iamCredentialProvider.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._iamCredentialProvider.internalValue = value.iamCredentialProvider;
        }
    }

    // iam_credential_provider - computed: true, optional: true, required: false
    private _iamCredentialProvider = new DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyOutputReference(this, "iam_credential_provider");
    public get iamCredentialProvider() {
        return this._iamCredentialProvider;
    }
    public putIamCredentialProvider(value: DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty) {
        this._iamCredentialProvider.internalValue = value;
    }
    public resetIamCredentialProvider() {
        this._iamCredentialProvider.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get iamCredentialProviderInput() {
        return this._iamCredentialProvider.internalValue;
    }
}
export interface DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsProperty {
    /**
    * The credential provider details.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#credential_provider CcRegistryRecord#credential_provider}
    */
    readonly credentialProvider?: DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty;
    /**
    * The type of the credential provider.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#credential_provider_type CcRegistryRecord#credential_provider_type}
    */
    readonly credentialProviderType?: string;
}
export class DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsProperty | cdktn.IResolvable | undefined) {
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
    private _credentialProvider = new DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyOutputReference(this, "credential_provider");
    public get credentialProvider() {
        return this._credentialProvider;
    }
    public putCredentialProvider(value: DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty) {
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

export class DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsPropertyList extends cdktn.ComplexList {
    public internalValue? : DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsProperty[] | cdktn.IResolvable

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
    public get(index: number): DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsPropertyOutputReference {
        return new DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlProperty {
    /**
    * The credential provider that the registry uses to read the source. For an Amazon S3 source, specify an IAM role in your account that the agent-registry.amazonaws.com service principal can assume and that can read the object. Omit it to read a public object, and set SourceConfiguration.S3.BucketOwnerAccountId instead.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#credential_provider_configurations CcRegistryRecord#credential_provider_configurations}
    */
    readonly credentialProviderConfigurations?: DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsProperty[] | cdktn.IResolvable;
    /**
    * The URL of the source. For synchronization, specify an s3://<bucket>/<key> URL that names one object in a bucket in the same AWS Region as the registry: a SKILL.md object for SkillMd, or a skill package ZIP object for SkillPackage.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#url CcRegistryRecord#url}
    */
    readonly url?: string;
}
export class DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._credentialProviderConfigurations?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialProviderConfigurations = this._credentialProviderConfigurations?.internalValue;
        }
        if (this._url !== undefined) {
            hasAnyValues = true;
            internalValueResult.url = this._url;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._credentialProviderConfigurations.internalValue = undefined;
            this._url = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._credentialProviderConfigurations.internalValue = value.credentialProviderConfigurations;
            this._url = value.url;
        }
    }

    // credential_provider_configurations - computed: true, optional: true, required: false
    private _credentialProviderConfigurations = new DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsPropertyList(this, "credential_provider_configurations", false);
    public get credentialProviderConfigurations() {
        return this._credentialProviderConfigurations;
    }
    public putCredentialProviderConfigurations(value: DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlCredentialProviderConfigurationsProperty[] | cdktn.IResolvable) {
        this._credentialProviderConfigurations.internalValue = value;
    }
    public resetCredentialProviderConfigurations() {
        this._credentialProviderConfigurations.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderConfigurationsInput() {
        return this._credentialProviderConfigurations.internalValue;
    }

    // url - computed: true, optional: true, required: false
    private _url?: string; 
    public get url() {
        return this.getStringAttribute('url');
    }
    public set url(value: string) {
        this._url = value;
    }
    public resetUrl() {
        this._url = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get urlInput() {
        return this._url;
    }
}
export interface DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceProperty {
    /**
    * URL-based source of agent skills content. With an s3:// URL, the registry reads the Amazon S3 object when the record is created, and again whenever the URL, the credential provider or the bucket owner changes. Each read replaces the SKILL.md Data and sets the record's Name and Description from the name and description in the SKILL.md frontmatter, so set Name and Description to the same values and don't set SkillMd Data. An https:// URL is a reference URL that the registry doesn't synchronize from: where Amazon S3 skill synchronization is available, the registry accepts an https:// URL only on a record that already stores it, with the content provided inline in SkillMd Data.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#from_url CcRegistryRecord#from_url}
    */
    readonly fromUrl?: DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlProperty;
}
export class DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._fromUrl?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.fromUrl = this._fromUrl?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._fromUrl.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._fromUrl.internalValue = value.fromUrl;
        }
    }

    // from_url - computed: true, optional: true, required: false
    private _fromUrl = new DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlPropertyOutputReference(this, "from_url");
    public get fromUrl() {
        return this._fromUrl;
    }
    public putFromUrl(value: DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceFromUrlProperty) {
        this._fromUrl.internalValue = value;
    }
    public resetFromUrl() {
        this._fromUrl.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get fromUrlInput() {
        return this._fromUrl.internalValue;
    }
}
export interface SkillPackageProperty {
    /**
    * The source of the skill package, as an s3:// URL of a ZIP object.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#source CcRegistryRecord#source}
    */
    readonly source?: DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceProperty;
}
export class SkillPackagePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SkillPackageProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: SkillPackageProperty | cdktn.IResolvable | undefined) {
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
    private _source = new DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourcePropertyOutputReference(this, "source");
    public get source() {
        return this._source;
    }
    public putSource(value: DescriptorsAgentSkillsDefinitionAdditionalDataSkillPackageSourceProperty) {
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
export interface DescriptorsAgentSkillsDefinitionAdditionalDataSourceConfigurationS3Property {
    /**
    * The ID of the AWS account that owns the source bucket. The registry checks that the bucket belongs to this account each time it reads the source. If you omit it for a source that uses an IAM role, the registry expects the bucket in the role's account. A source without a credential provider, which the registry reads as a public object, requires it.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#bucket_owner_account_id CcRegistryRecord#bucket_owner_account_id}
    */
    readonly bucketOwnerAccountId?: string;
}
export class DescriptorsAgentSkillsDefinitionAdditionalDataSourceConfigurationS3PropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DescriptorsAgentSkillsDefinitionAdditionalDataSourceConfigurationS3Property | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketOwnerAccountId !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketOwnerAccountId = this._bucketOwnerAccountId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DescriptorsAgentSkillsDefinitionAdditionalDataSourceConfigurationS3Property | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketOwnerAccountId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketOwnerAccountId = value.bucketOwnerAccountId;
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
}
export interface SourceConfigurationProperty {
    /**
    * The settings of an Amazon S3 source.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#s3 CcRegistryRecord#s3}
    */
    readonly s3?: DescriptorsAgentSkillsDefinitionAdditionalDataSourceConfigurationS3Property;
}
export class SourceConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SourceConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._s3?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3 = this._s3?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SourceConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._s3.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._s3.internalValue = value.s3;
        }
    }

    // s3 - computed: true, optional: true, required: false
    private _s3 = new DescriptorsAgentSkillsDefinitionAdditionalDataSourceConfigurationS3PropertyOutputReference(this, "s3");
    public get s3() {
        return this._s3;
    }
    public putS3(value: DescriptorsAgentSkillsDefinitionAdditionalDataSourceConfigurationS3Property) {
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
export interface AgentSkillsAdditionalDataProperty {
    /**
    * Markdown-format descriptor containing an agent skills document.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#skill_md CcRegistryRecord#skill_md}
    */
    readonly skillMd?: AgentSkillsMdDescriptorProperty;
    /**
    * The source that the registry synchronizes the full skill package from. You can't set it together with SkillMd.Source or SkillMd Data.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#skill_package CcRegistryRecord#skill_package}
    */
    readonly skillPackage?: SkillPackageProperty;
    /**
    * The provider-specific settings of the record's skill source.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#source_configuration CcRegistryRecord#source_configuration}
    */
    readonly sourceConfiguration?: SourceConfigurationProperty;
}
export class AgentSkillsAdditionalDataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AgentSkillsAdditionalDataProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._skillMd?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.skillMd = this._skillMd?.internalValue;
        }
        if (this._skillPackage?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.skillPackage = this._skillPackage?.internalValue;
        }
        if (this._sourceConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.sourceConfiguration = this._sourceConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AgentSkillsAdditionalDataProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._skillMd.internalValue = undefined;
            this._skillPackage.internalValue = undefined;
            this._sourceConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._skillMd.internalValue = value.skillMd;
            this._skillPackage.internalValue = value.skillPackage;
            this._sourceConfiguration.internalValue = value.sourceConfiguration;
        }
    }

    // skill_md - computed: true, optional: true, required: false
    private _skillMd = new AgentSkillsMdDescriptorPropertyOutputReference(this, "skill_md");
    public get skillMd() {
        return this._skillMd;
    }
    public putSkillMd(value: AgentSkillsMdDescriptorProperty) {
        this._skillMd.internalValue = value;
    }
    public resetSkillMd() {
        this._skillMd.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get skillMdInput() {
        return this._skillMd.internalValue;
    }

    // skill_package - computed: true, optional: true, required: false
    private _skillPackage = new SkillPackagePropertyOutputReference(this, "skill_package");
    public get skillPackage() {
        return this._skillPackage;
    }
    public putSkillPackage(value: SkillPackageProperty) {
        this._skillPackage.internalValue = value;
    }
    public resetSkillPackage() {
        this._skillPackage.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get skillPackageInput() {
        return this._skillPackage.internalValue;
    }

    // source_configuration - computed: true, optional: true, required: false
    private _sourceConfiguration = new SourceConfigurationPropertyOutputReference(this, "source_configuration");
    public get sourceConfiguration() {
        return this._sourceConfiguration;
    }
    public putSourceConfiguration(value: SourceConfigurationProperty) {
        this._sourceConfiguration.internalValue = value;
    }
    public resetSourceConfiguration() {
        this._sourceConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceConfigurationInput() {
        return this._sourceConfiguration.internalValue;
    }
}
export interface AgentSkillsDefinitionDescriptorProperty {
    /**
    * Additional data associated with an agent skills definition descriptor.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#additional_data CcRegistryRecord#additional_data}
    */
    readonly additionalData?: AgentSkillsAdditionalDataProperty;
    /**
    * Descriptor payload data.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#data CcRegistryRecord#data}
    */
    readonly data?: string;
    /**
    * Version of the descriptor type schema.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#data_schema_version CcRegistryRecord#data_schema_version}
    */
    readonly dataSchemaVersion?: string;
}
export class AgentSkillsDefinitionDescriptorPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AgentSkillsDefinitionDescriptorProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._additionalData?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.additionalData = this._additionalData?.internalValue;
        }
        if (this._data !== undefined) {
            hasAnyValues = true;
            internalValueResult.data = this._data;
        }
        if (this._dataSchemaVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.dataSchemaVersion = this._dataSchemaVersion;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AgentSkillsDefinitionDescriptorProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._additionalData.internalValue = undefined;
            this._data = undefined;
            this._dataSchemaVersion = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._additionalData.internalValue = value.additionalData;
            this._data = value.data;
            this._dataSchemaVersion = value.dataSchemaVersion;
        }
    }

    // additional_data - computed: true, optional: true, required: false
    private _additionalData = new AgentSkillsAdditionalDataPropertyOutputReference(this, "additional_data");
    public get additionalData() {
        return this._additionalData;
    }
    public putAdditionalData(value: AgentSkillsAdditionalDataProperty) {
        this._additionalData.internalValue = value;
    }
    public resetAdditionalData() {
        this._additionalData.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get additionalDataInput() {
        return this._additionalData.internalValue;
    }

    // data - computed: true, optional: true, required: false
    private _data?: string; 
    public get data() {
        return this.getStringAttribute('data');
    }
    public set data(value: string) {
        this._data = value;
    }
    public resetData() {
        this._data = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataInput() {
        return this._data;
    }

    // data_schema_version - computed: true, optional: true, required: false
    private _dataSchemaVersion?: string; 
    public get dataSchemaVersion() {
        return this.getStringAttribute('data_schema_version');
    }
    public set dataSchemaVersion(value: string) {
        this._dataSchemaVersion = value;
    }
    public resetDataSchemaVersion() {
        this._dataSchemaVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataSchemaVersionInput() {
        return this._dataSchemaVersion;
    }
}
export interface SourceOnlyDescriptorSourceFromUrlProperty {
    /**
    * URL source for descriptor content.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#url CcRegistryRecord#url}
    */
    readonly url?: string;
}
export class SourceOnlyDescriptorSourceFromUrlPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SourceOnlyDescriptorSourceFromUrlProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._url !== undefined) {
            hasAnyValues = true;
            internalValueResult.url = this._url;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SourceOnlyDescriptorSourceFromUrlProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._url = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._url = value.url;
        }
    }

    // url - computed: true, optional: true, required: false
    private _url?: string; 
    public get url() {
        return this.getStringAttribute('url');
    }
    public set url(value: string) {
        this._url = value;
    }
    public resetUrl() {
        this._url = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get urlInput() {
        return this._url;
    }
}
export interface SourceOnlyDescriptorSourceProperty {
    /**
    * URL-based source configuration for a source-only descriptor.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#from_url CcRegistryRecord#from_url}
    */
    readonly fromUrl?: SourceOnlyDescriptorSourceFromUrlProperty;
}
export class SourceOnlyDescriptorSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SourceOnlyDescriptorSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._fromUrl?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.fromUrl = this._fromUrl?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SourceOnlyDescriptorSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._fromUrl.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._fromUrl.internalValue = value.fromUrl;
        }
    }

    // from_url - computed: true, optional: true, required: false
    private _fromUrl = new SourceOnlyDescriptorSourceFromUrlPropertyOutputReference(this, "from_url");
    public get fromUrl() {
        return this._fromUrl;
    }
    public putFromUrl(value: SourceOnlyDescriptorSourceFromUrlProperty) {
        this._fromUrl.internalValue = value;
    }
    public resetFromUrl() {
        this._fromUrl.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get fromUrlInput() {
        return this._fromUrl.internalValue;
    }
}
export interface AgUiDescriptorProperty {
    /**
    * Source configuration for a source-only descriptor. Unlike mcpServer/a2aAgentCard sources, source-only descriptors do not support credential providers.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#source CcRegistryRecord#source}
    */
    readonly source?: SourceOnlyDescriptorSourceProperty;
}
export class AgUiDescriptorPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AgUiDescriptorProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: AgUiDescriptorProperty | cdktn.IResolvable | undefined) {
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
    private _source = new SourceOnlyDescriptorSourcePropertyOutputReference(this, "source");
    public get source() {
        return this._source;
    }
    public putSource(value: SourceOnlyDescriptorSourceProperty) {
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
export interface CustomDescriptorProperty {
    /**
    * Descriptor payload data.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#data CcRegistryRecord#data}
    */
    readonly data?: string;
}
export class CustomDescriptorPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): CustomDescriptorProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._data !== undefined) {
            hasAnyValues = true;
            internalValueResult.data = this._data;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CustomDescriptorProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._data = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._data = value.data;
        }
    }

    // data - computed: true, optional: true, required: false
    private _data?: string; 
    public get data() {
        return this.getStringAttribute('data');
    }
    public set data(value: string) {
        this._data = value;
    }
    public resetData() {
        this._data = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataInput() {
        return this._data;
    }
}
export interface DescriptorsHttpSourceFromUrlProperty {
    /**
    * URL source for descriptor content.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#url CcRegistryRecord#url}
    */
    readonly url?: string;
}
export class DescriptorsHttpSourceFromUrlPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DescriptorsHttpSourceFromUrlProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._url !== undefined) {
            hasAnyValues = true;
            internalValueResult.url = this._url;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DescriptorsHttpSourceFromUrlProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._url = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._url = value.url;
        }
    }

    // url - computed: true, optional: true, required: false
    private _url?: string; 
    public get url() {
        return this.getStringAttribute('url');
    }
    public set url(value: string) {
        this._url = value;
    }
    public resetUrl() {
        this._url = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get urlInput() {
        return this._url;
    }
}
export interface DescriptorsHttpSourceProperty {
    /**
    * URL-based source configuration for a source-only descriptor.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#from_url CcRegistryRecord#from_url}
    */
    readonly fromUrl?: DescriptorsHttpSourceFromUrlProperty;
}
export class DescriptorsHttpSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DescriptorsHttpSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._fromUrl?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.fromUrl = this._fromUrl?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DescriptorsHttpSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._fromUrl.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._fromUrl.internalValue = value.fromUrl;
        }
    }

    // from_url - computed: true, optional: true, required: false
    private _fromUrl = new DescriptorsHttpSourceFromUrlPropertyOutputReference(this, "from_url");
    public get fromUrl() {
        return this._fromUrl;
    }
    public putFromUrl(value: DescriptorsHttpSourceFromUrlProperty) {
        this._fromUrl.internalValue = value;
    }
    public resetFromUrl() {
        this._fromUrl.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get fromUrlInput() {
        return this._fromUrl.internalValue;
    }
}
export interface HttpDescriptorProperty {
    /**
    * Source configuration for a source-only descriptor. Unlike mcpServer/a2aAgentCard sources, source-only descriptors do not support credential providers.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#source CcRegistryRecord#source}
    */
    readonly source?: DescriptorsHttpSourceProperty;
}
export class HttpDescriptorPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): HttpDescriptorProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: HttpDescriptorProperty | cdktn.IResolvable | undefined) {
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
    private _source = new DescriptorsHttpSourcePropertyOutputReference(this, "source");
    public get source() {
        return this._source;
    }
    public putSource(value: DescriptorsHttpSourceProperty) {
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
export interface McpToolsDescriptorProperty {
    /**
    * Descriptor payload data.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#data CcRegistryRecord#data}
    */
    readonly data?: string;
    /**
    * Version of the tools descriptor schema.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#data_schema_version CcRegistryRecord#data_schema_version}
    */
    readonly dataSchemaVersion?: string;
}
export class McpToolsDescriptorPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): McpToolsDescriptorProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._data !== undefined) {
            hasAnyValues = true;
            internalValueResult.data = this._data;
        }
        if (this._dataSchemaVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.dataSchemaVersion = this._dataSchemaVersion;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: McpToolsDescriptorProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._data = undefined;
            this._dataSchemaVersion = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._data = value.data;
            this._dataSchemaVersion = value.dataSchemaVersion;
        }
    }

    // data - computed: true, optional: true, required: false
    private _data?: string; 
    public get data() {
        return this.getStringAttribute('data');
    }
    public set data(value: string) {
        this._data = value;
    }
    public resetData() {
        this._data = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataInput() {
        return this._data;
    }

    // data_schema_version - computed: true, optional: true, required: false
    private _dataSchemaVersion?: string; 
    public get dataSchemaVersion() {
        return this.getStringAttribute('data_schema_version');
    }
    public set dataSchemaVersion(value: string) {
        this._dataSchemaVersion = value;
    }
    public resetDataSchemaVersion() {
        this._dataSchemaVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataSchemaVersionInput() {
        return this._dataSchemaVersion;
    }
}
export interface McpServerAdditionalDataProperty {
    /**
    * The MCP tools descriptor.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#tools CcRegistryRecord#tools}
    */
    readonly tools?: McpToolsDescriptorProperty;
}
export class McpServerAdditionalDataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): McpServerAdditionalDataProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._tools?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.tools = this._tools?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: McpServerAdditionalDataProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._tools.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._tools.internalValue = value.tools;
        }
    }

    // tools - computed: true, optional: true, required: false
    private _tools = new McpToolsDescriptorPropertyOutputReference(this, "tools");
    public get tools() {
        return this._tools;
    }
    public putTools(value: McpToolsDescriptorProperty) {
        this._tools.internalValue = value;
    }
    public resetTools() {
        this._tools.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get toolsInput() {
        return this._tools.internalValue;
    }
}
export interface DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty {
    /**
    * The SigV4 signing region.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#region CcRegistryRecord#region}
    */
    readonly region?: string;
    /**
    * The ARN of the IAM role.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#role_arn CcRegistryRecord#role_arn}
    */
    readonly roleArn?: string;
    /**
    * The SigV4 signing service name.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#service CcRegistryRecord#service}
    */
    readonly service?: string;
}
export class DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._region !== undefined) {
            hasAnyValues = true;
            internalValueResult.region = this._region;
        }
        if (this._roleArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.roleArn = this._roleArn;
        }
        if (this._service !== undefined) {
            hasAnyValues = true;
            internalValueResult.service = this._service;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._region = undefined;
            this._roleArn = undefined;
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
            this._roleArn = value.roleArn;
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

    // role_arn - computed: true, optional: true, required: false
    private _roleArn?: string; 
    public get roleArn() {
        return this.getStringAttribute('role_arn');
    }
    public set roleArn(value: string) {
        this._roleArn = value;
    }
    public resetRoleArn() {
        this._roleArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get roleArnInput() {
        return this._roleArn;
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
export interface OauthCredentialProviderProperty {
    /**
    * Additional custom parameters for the OAuth flow.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#custom_parameters CcRegistryRecord#custom_parameters}
    */
    readonly customParameters?: { [key: string]: string };
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#grant_type CcRegistryRecord#grant_type}
    */
    readonly grantType?: string;
    /**
    * The ARN of the OAuth credential provider.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#provider_arn CcRegistryRecord#provider_arn}
    */
    readonly providerArn?: string;
    /**
    * OAuth scopes to request.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#scopes CcRegistryRecord#scopes}
    */
    readonly scopes?: string[];
}
export class OauthCredentialProviderPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): OauthCredentialProviderProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._customParameters !== undefined) {
            hasAnyValues = true;
            internalValueResult.customParameters = this._customParameters;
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

    public set internalValue(value: OauthCredentialProviderProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._customParameters = undefined;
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
export interface DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty {
    /**
    * IAM credential provider configuration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#iam_credential_provider CcRegistryRecord#iam_credential_provider}
    */
    readonly iamCredentialProvider?: DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty;
    /**
    * OAuth credential provider configuration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#oauth_credential_provider CcRegistryRecord#oauth_credential_provider}
    */
    readonly oauthCredentialProvider?: OauthCredentialProviderProperty;
}
export class DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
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

    public set internalValue(value: DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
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
            this._iamCredentialProvider.internalValue = value.iamCredentialProvider;
            this._oauthCredentialProvider.internalValue = value.oauthCredentialProvider;
        }
    }

    // iam_credential_provider - computed: true, optional: true, required: false
    private _iamCredentialProvider = new DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderPropertyOutputReference(this, "iam_credential_provider");
    public get iamCredentialProvider() {
        return this._iamCredentialProvider;
    }
    public putIamCredentialProvider(value: DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderIamCredentialProviderProperty) {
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
    private _oauthCredentialProvider = new OauthCredentialProviderPropertyOutputReference(this, "oauth_credential_provider");
    public get oauthCredentialProvider() {
        return this._oauthCredentialProvider;
    }
    public putOauthCredentialProvider(value: OauthCredentialProviderProperty) {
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
export interface DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsProperty {
    /**
    * The credential provider details. Specify exactly one member.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#credential_provider CcRegistryRecord#credential_provider}
    */
    readonly credentialProvider?: DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#credential_provider_type CcRegistryRecord#credential_provider_type}
    */
    readonly credentialProviderType?: string;
}
export class DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsProperty | cdktn.IResolvable | undefined) {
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
    private _credentialProvider = new DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderPropertyOutputReference(this, "credential_provider");
    public get credentialProvider() {
        return this._credentialProvider;
    }
    public putCredentialProvider(value: DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsCredentialProviderProperty) {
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

export class DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsPropertyList extends cdktn.ComplexList {
    public internalValue? : DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsProperty[] | cdktn.IResolvable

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
    public get(index: number): DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsPropertyOutputReference {
        return new DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface DescriptorsMcpServerSourceFromUrlProperty {
    /**
    * The credential providers used to authenticate when fetching descriptor content from the source URL.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#credential_provider_configurations CcRegistryRecord#credential_provider_configurations}
    */
    readonly credentialProviderConfigurations?: DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsProperty[] | cdktn.IResolvable;
    /**
    * URL source for descriptor content.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#url CcRegistryRecord#url}
    */
    readonly url?: string;
}
export class DescriptorsMcpServerSourceFromUrlPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DescriptorsMcpServerSourceFromUrlProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._credentialProviderConfigurations?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialProviderConfigurations = this._credentialProviderConfigurations?.internalValue;
        }
        if (this._url !== undefined) {
            hasAnyValues = true;
            internalValueResult.url = this._url;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DescriptorsMcpServerSourceFromUrlProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._credentialProviderConfigurations.internalValue = undefined;
            this._url = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._credentialProviderConfigurations.internalValue = value.credentialProviderConfigurations;
            this._url = value.url;
        }
    }

    // credential_provider_configurations - computed: true, optional: true, required: false
    private _credentialProviderConfigurations = new DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsPropertyList(this, "credential_provider_configurations", false);
    public get credentialProviderConfigurations() {
        return this._credentialProviderConfigurations;
    }
    public putCredentialProviderConfigurations(value: DescriptorsMcpServerSourceFromUrlCredentialProviderConfigurationsProperty[] | cdktn.IResolvable) {
        this._credentialProviderConfigurations.internalValue = value;
    }
    public resetCredentialProviderConfigurations() {
        this._credentialProviderConfigurations.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderConfigurationsInput() {
        return this._credentialProviderConfigurations.internalValue;
    }

    // url - computed: true, optional: true, required: false
    private _url?: string; 
    public get url() {
        return this.getStringAttribute('url');
    }
    public set url(value: string) {
        this._url = value;
    }
    public resetUrl() {
        this._url = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get urlInput() {
        return this._url;
    }
}
export interface DescriptorsMcpServerSourceProperty {
    /**
    * URL-based descriptor source configuration, with credential provider configurations for authenticated URL retrieval.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#from_url CcRegistryRecord#from_url}
    */
    readonly fromUrl?: DescriptorsMcpServerSourceFromUrlProperty;
}
export class DescriptorsMcpServerSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DescriptorsMcpServerSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._fromUrl?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.fromUrl = this._fromUrl?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DescriptorsMcpServerSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._fromUrl.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._fromUrl.internalValue = value.fromUrl;
        }
    }

    // from_url - computed: true, optional: true, required: false
    private _fromUrl = new DescriptorsMcpServerSourceFromUrlPropertyOutputReference(this, "from_url");
    public get fromUrl() {
        return this._fromUrl;
    }
    public putFromUrl(value: DescriptorsMcpServerSourceFromUrlProperty) {
        this._fromUrl.internalValue = value;
    }
    public resetFromUrl() {
        this._fromUrl.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get fromUrlInput() {
        return this._fromUrl.internalValue;
    }
}
export interface McpServerDescriptorProperty {
    /**
    * Additional data associated with an MCP server descriptor.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#additional_data CcRegistryRecord#additional_data}
    */
    readonly additionalData?: McpServerAdditionalDataProperty;
    /**
    * Descriptor payload data.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#data CcRegistryRecord#data}
    */
    readonly data?: string;
    /**
    * Version of the descriptor type schema.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#data_schema_version CcRegistryRecord#data_schema_version}
    */
    readonly dataSchemaVersion?: string;
    /**
    * The source configuration that defines where descriptor content is retrieved from.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#source CcRegistryRecord#source}
    */
    readonly source?: DescriptorsMcpServerSourceProperty;
}
export class McpServerDescriptorPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): McpServerDescriptorProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._additionalData?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.additionalData = this._additionalData?.internalValue;
        }
        if (this._data !== undefined) {
            hasAnyValues = true;
            internalValueResult.data = this._data;
        }
        if (this._dataSchemaVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.dataSchemaVersion = this._dataSchemaVersion;
        }
        if (this._source?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: McpServerDescriptorProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._additionalData.internalValue = undefined;
            this._data = undefined;
            this._dataSchemaVersion = undefined;
            this._source.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._additionalData.internalValue = value.additionalData;
            this._data = value.data;
            this._dataSchemaVersion = value.dataSchemaVersion;
            this._source.internalValue = value.source;
        }
    }

    // additional_data - computed: true, optional: true, required: false
    private _additionalData = new McpServerAdditionalDataPropertyOutputReference(this, "additional_data");
    public get additionalData() {
        return this._additionalData;
    }
    public putAdditionalData(value: McpServerAdditionalDataProperty) {
        this._additionalData.internalValue = value;
    }
    public resetAdditionalData() {
        this._additionalData.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get additionalDataInput() {
        return this._additionalData.internalValue;
    }

    // data - computed: true, optional: true, required: false
    private _data?: string; 
    public get data() {
        return this.getStringAttribute('data');
    }
    public set data(value: string) {
        this._data = value;
    }
    public resetData() {
        this._data = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataInput() {
        return this._data;
    }

    // data_schema_version - computed: true, optional: true, required: false
    private _dataSchemaVersion?: string; 
    public get dataSchemaVersion() {
        return this.getStringAttribute('data_schema_version');
    }
    public set dataSchemaVersion(value: string) {
        this._dataSchemaVersion = value;
    }
    public resetDataSchemaVersion() {
        this._dataSchemaVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataSchemaVersionInput() {
        return this._dataSchemaVersion;
    }

    // source - computed: true, optional: true, required: false
    private _source = new DescriptorsMcpServerSourcePropertyOutputReference(this, "source");
    public get source() {
        return this._source;
    }
    public putSource(value: DescriptorsMcpServerSourceProperty) {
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
export interface DescriptorsProperty {
    /**
    * The A2A agent card descriptor, populated when the record type is AGENT.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#a2_a_agent_card CcRegistryRecord#a2_a_agent_card}
    */
    readonly a2AAgentCard?: A2aAgentCardDescriptorProperty;
    /**
    * The agent skills definition descriptor, populated when the record type is SKILL.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#agent_skills_definition CcRegistryRecord#agent_skills_definition}
    */
    readonly agentSkillsDefinition?: AgentSkillsDefinitionDescriptorProperty;
    /**
    * The AG-UI (Agent-User Interaction) descriptor, populated for records detected from an AG-UI protocol source. This descriptor is source-only: its content is synchronized from the configured source URL rather than supplied inline.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#agui CcRegistryRecord#agui}
    */
    readonly agui?: AgUiDescriptorProperty;
    /**
    * The custom descriptor, populated when the record type is CUSTOM.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#custom CcRegistryRecord#custom}
    */
    readonly custom?: CustomDescriptorProperty;
    /**
    * The HTTP descriptor, populated for records detected from an HTTP protocol source. This descriptor is source-only: its content is synchronized from the configured source URL rather than supplied inline.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#http CcRegistryRecord#http}
    */
    readonly http?: HttpDescriptorProperty;
    /**
    * The MCP server descriptor, populated when the record type is MCP.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#mcp_server CcRegistryRecord#mcp_server}
    */
    readonly mcpServer?: McpServerDescriptorProperty;
}
export class DescriptorsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DescriptorsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._a2AAgentCard?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.a2AAgentCard = this._a2AAgentCard?.internalValue;
        }
        if (this._agentSkillsDefinition?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.agentSkillsDefinition = this._agentSkillsDefinition?.internalValue;
        }
        if (this._agui?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.agui = this._agui?.internalValue;
        }
        if (this._custom?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.custom = this._custom?.internalValue;
        }
        if (this._http?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.http = this._http?.internalValue;
        }
        if (this._mcpServer?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.mcpServer = this._mcpServer?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DescriptorsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._a2AAgentCard.internalValue = undefined;
            this._agentSkillsDefinition.internalValue = undefined;
            this._agui.internalValue = undefined;
            this._custom.internalValue = undefined;
            this._http.internalValue = undefined;
            this._mcpServer.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._a2AAgentCard.internalValue = value.a2AAgentCard;
            this._agentSkillsDefinition.internalValue = value.agentSkillsDefinition;
            this._agui.internalValue = value.agui;
            this._custom.internalValue = value.custom;
            this._http.internalValue = value.http;
            this._mcpServer.internalValue = value.mcpServer;
        }
    }

    // a2_a_agent_card - computed: true, optional: true, required: false
    private _a2AAgentCard = new A2aAgentCardDescriptorPropertyOutputReference(this, "a2_a_agent_card");
    public get a2AAgentCard() {
        return this._a2AAgentCard;
    }
    public putA2AAgentCard(value: A2aAgentCardDescriptorProperty) {
        this._a2AAgentCard.internalValue = value;
    }
    public resetA2AAgentCard() {
        this._a2AAgentCard.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get a2AAgentCardInput() {
        return this._a2AAgentCard.internalValue;
    }

    // agent_skills_definition - computed: true, optional: true, required: false
    private _agentSkillsDefinition = new AgentSkillsDefinitionDescriptorPropertyOutputReference(this, "agent_skills_definition");
    public get agentSkillsDefinition() {
        return this._agentSkillsDefinition;
    }
    public putAgentSkillsDefinition(value: AgentSkillsDefinitionDescriptorProperty) {
        this._agentSkillsDefinition.internalValue = value;
    }
    public resetAgentSkillsDefinition() {
        this._agentSkillsDefinition.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get agentSkillsDefinitionInput() {
        return this._agentSkillsDefinition.internalValue;
    }

    // agui - computed: true, optional: true, required: false
    private _agui = new AgUiDescriptorPropertyOutputReference(this, "agui");
    public get agui() {
        return this._agui;
    }
    public putAgui(value: AgUiDescriptorProperty) {
        this._agui.internalValue = value;
    }
    public resetAgui() {
        this._agui.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get aguiInput() {
        return this._agui.internalValue;
    }

    // custom - computed: true, optional: true, required: false
    private _custom = new CustomDescriptorPropertyOutputReference(this, "custom");
    public get custom() {
        return this._custom;
    }
    public putCustom(value: CustomDescriptorProperty) {
        this._custom.internalValue = value;
    }
    public resetCustom() {
        this._custom.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get customInput() {
        return this._custom.internalValue;
    }

    // http - computed: true, optional: true, required: false
    private _http = new HttpDescriptorPropertyOutputReference(this, "http");
    public get http() {
        return this._http;
    }
    public putHttp(value: HttpDescriptorProperty) {
        this._http.internalValue = value;
    }
    public resetHttp() {
        this._http.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get httpInput() {
        return this._http.internalValue;
    }

    // mcp_server - computed: true, optional: true, required: false
    private _mcpServer = new McpServerDescriptorPropertyOutputReference(this, "mcp_server");
    public get mcpServer() {
        return this._mcpServer;
    }
    public putMcpServer(value: McpServerDescriptorProperty) {
        this._mcpServer.internalValue = value;
    }
    public resetMcpServer() {
        this._mcpServer.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get mcpServerInput() {
        return this._mcpServer.internalValue;
    }
}
export interface SynchronizedSourceS3Property {
}
export class SynchronizedSourceS3PropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SynchronizedSourceS3Property | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SynchronizedSourceS3Property | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // e_tag - computed: true, optional: false, required: false
    public get eTag() {
        return this.getStringAttribute('e_tag');
    }

    // synchronized_at - computed: true, optional: false, required: false
    public get synchronizedAt() {
        return this.getStringAttribute('synchronized_at');
    }

    // version_id - computed: true, optional: false, required: false
    public get versionId() {
        return this.getStringAttribute('version_id');
    }
}
export interface SynchronizedSourceProperty {
}
export class SynchronizedSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SynchronizedSourceProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SynchronizedSourceProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // s3 - computed: true, optional: false, required: false
    private _s3 = new SynchronizedSourceS3PropertyOutputReference(this, "s3");
    public get s3() {
        return this._s3;
    }
}
export interface TagProperty {
    /**
    * The key of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#key CcRegistryRecord#key}
    */
    readonly key?: string;
    /**
    * The value of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/agentregistry_registry_record#value CcRegistryRecord#value}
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

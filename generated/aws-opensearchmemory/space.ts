// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcSpaceProps extends cdktn.TerraformMetaArguments {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#encryption_configuration CcSpace#encryption_configuration}
    */
    readonly encryptionConfiguration?: CcSpace.EncryptionConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#event_expiry_days CcSpace#event_expiry_days}
    */
    readonly eventExpiryDays?: number;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#extraction_model_id CcSpace#extraction_model_id}
    */
    readonly extractionModelId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#memory_expiry_days CcSpace#memory_expiry_days}
    */
    readonly memoryExpiryDays?: number;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#memory_strategies CcSpace#memory_strategies}
    */
    readonly memoryStrategies?: CcSpace.MemoryStrategiesProperty[] | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#name CcSpace#name}
    */
    readonly name: string;
    /**
    * An array of key-value pairs to apply to this resource.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#tags CcSpace#tags}
    */
    readonly tags?: CcSpace.TagsProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space awscc_opensearchmemory_space}
*/
export class CcSpace extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_opensearchmemory_space";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcSpace resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcSpace to import
    * @param importFromId The id of the existing CcSpace that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcSpace to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_opensearchmemory_space", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcSpace { return cfnRuntime.fromCfn(CcSpace, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space awscc_opensearchmemory_space} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcSpaceProps
    */
    public constructor(scope: Construct, id: string, config: CcSpaceProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_opensearchmemory_space',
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
    public _hydrate(config: CcSpaceProps) {
        if (config.encryptionConfiguration !== undefined) { this._encryptionConfiguration.internalValue = config.encryptionConfiguration; }
        if (config.eventExpiryDays !== undefined) { this._eventExpiryDays = config.eventExpiryDays; }
        if (config.extractionModelId !== undefined) { this._extractionModelId = config.extractionModelId; }
        if (config.memoryExpiryDays !== undefined) { this._memoryExpiryDays = config.memoryExpiryDays; }
        if (config.memoryStrategies !== undefined) { this._memoryStrategies.internalValue = config.memoryStrategies; }
        if (config.name !== undefined) { this._name = config.name; }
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

    // created_at - computed: true, optional: false, required: false
    public get createdAt() {
        return this.getStringAttribute('created_at');
    }

    // encryption_configuration - computed: true, optional: true, required: false
    private _encryptionConfiguration = new CcSpace.EncryptionConfigurationPropertyOutputReference(this, "encryption_configuration");
    public get encryptionConfiguration() {
        return this._encryptionConfiguration;
    }
    public putEncryptionConfiguration(value: CcSpace.EncryptionConfigurationProperty) {
        this._encryptionConfiguration.internalValue = value;
    }
    public resetEncryptionConfiguration() {
        this._encryptionConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get encryptionConfigurationInput() {
        return this._encryptionConfiguration.internalValue;
    }

    // event_expiry_days - computed: true, optional: true, required: false
    private _eventExpiryDays?: number; 
    public get eventExpiryDays() {
        return this.getNumberAttribute('event_expiry_days');
    }
    public set eventExpiryDays(value: number) {
        this._eventExpiryDays = value;
    }
    public resetEventExpiryDays() {
        this._eventExpiryDays = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get eventExpiryDaysInput() {
        return this._eventExpiryDays;
    }

    // extraction_model_id - computed: true, optional: true, required: false
    private _extractionModelId?: string; 
    public get extractionModelId() {
        return this.getStringAttribute('extraction_model_id');
    }
    public set extractionModelId(value: string) {
        this._extractionModelId = value;
    }
    public resetExtractionModelId() {
        this._extractionModelId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get extractionModelIdInput() {
        return this._extractionModelId;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // memory_expiry_days - computed: true, optional: true, required: false
    private _memoryExpiryDays?: number; 
    public get memoryExpiryDays() {
        return this.getNumberAttribute('memory_expiry_days');
    }
    public set memoryExpiryDays(value: number) {
        this._memoryExpiryDays = value;
    }
    public resetMemoryExpiryDays() {
        this._memoryExpiryDays = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get memoryExpiryDaysInput() {
        return this._memoryExpiryDays;
    }

    // memory_strategies - computed: true, optional: true, required: false
    private _memoryStrategies = new CcSpace.MemoryStrategiesPropertyList(this, "memory_strategies", false);
    public get memoryStrategies() {
        return this._memoryStrategies;
    }
    public putMemoryStrategies(value: CcSpace.MemoryStrategiesProperty[] | cdktn.IResolvable) {
        this._memoryStrategies.internalValue = value;
    }
    public resetMemoryStrategies() {
        this._memoryStrategies.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get memoryStrategiesInput() {
        return this._memoryStrategies.internalValue;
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

    // space_id - computed: true, optional: false, required: false
    public get spaceId() {
        return this.getStringAttribute('space_id');
    }

    // status - computed: true, optional: false, required: false
    public get status() {
        return this.getStringAttribute('status');
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcSpace.TagsPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcSpace.TagsProperty[] | cdktn.IResolvable) {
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
            encryption_configuration: ccSpaceEncryptionConfigurationPropertyToTerraform(this._encryptionConfiguration.internalValue),
            event_expiry_days: cdktn.numberToTerraform(this._eventExpiryDays),
            extraction_model_id: cdktn.stringToTerraform(this._extractionModelId),
            memory_expiry_days: cdktn.numberToTerraform(this._memoryExpiryDays),
            memory_strategies: cdktn.listMapper(ccSpaceMemoryStrategiesPropertyToTerraform, false)(this._memoryStrategies.internalValue),
            name: cdktn.stringToTerraform(this._name),
            tags: cdktn.listMapper(ccSpaceTagsPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            encryption_configuration: {
                value: ccSpaceEncryptionConfigurationPropertyToHclTerraform(this._encryptionConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcSpace.EncryptionConfigurationProperty",
            },
            event_expiry_days: {
                value: cdktn.numberToHclTerraform(this._eventExpiryDays),
                isBlock: false,
                type: "simple",
                storageClassType: "number",
            },
            extraction_model_id: {
                value: cdktn.stringToHclTerraform(this._extractionModelId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            memory_expiry_days: {
                value: cdktn.numberToHclTerraform(this._memoryExpiryDays),
                isBlock: false,
                type: "simple",
                storageClassType: "number",
            },
            memory_strategies: {
                value: cdktn.listMapperHcl(ccSpaceMemoryStrategiesPropertyToHclTerraform, false)(this._memoryStrategies.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcSpace.MemoryStrategiesPropertyList",
            },
            name: {
                value: cdktn.stringToHclTerraform(this._name),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            tags: {
                value: cdktn.listMapperHcl(ccSpaceTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcSpace.TagsPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccSpaceEncryptionConfigurationPropertyToTerraform(struct?: CcSpace.EncryptionConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        kms_key_arn: cdktn.stringToTerraform(struct!.kmsKeyArn),
    }
}


export function ccSpaceEncryptionConfigurationPropertyToHclTerraform(struct?: CcSpace.EncryptionConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        kms_key_arn: {
            value: cdktn.stringToHclTerraform(struct!.kmsKeyArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccSpaceConfigurationPropertyToTerraform(struct?: CcSpace.ConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        consolidation_enabled: cdktn.booleanToTerraform(struct!.consolidationEnabled),
        extract_every_n_messages: cdktn.numberToTerraform(struct!.extractEveryNMessages),
        extract_every_n_tokens: cdktn.numberToTerraform(struct!.extractEveryNTokens),
        extraction_prompt: cdktn.stringToTerraform(struct!.extractionPrompt),
        extraction_seed_recent_n: cdktn.numberToTerraform(struct!.extractionSeedRecentN),
        extraction_seed_top_k: cdktn.numberToTerraform(struct!.extractionSeedTopK),
        idle_timeout_seconds: cdktn.numberToTerraform(struct!.idleTimeoutSeconds),
    }
}


export function ccSpaceConfigurationPropertyToHclTerraform(struct?: CcSpace.ConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        consolidation_enabled: {
            value: cdktn.booleanToHclTerraform(struct!.consolidationEnabled),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        extract_every_n_messages: {
            value: cdktn.numberToHclTerraform(struct!.extractEveryNMessages),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        extract_every_n_tokens: {
            value: cdktn.numberToHclTerraform(struct!.extractEveryNTokens),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        extraction_prompt: {
            value: cdktn.stringToHclTerraform(struct!.extractionPrompt),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        extraction_seed_recent_n: {
            value: cdktn.numberToHclTerraform(struct!.extractionSeedRecentN),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        extraction_seed_top_k: {
            value: cdktn.numberToHclTerraform(struct!.extractionSeedTopK),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        idle_timeout_seconds: {
            value: cdktn.numberToHclTerraform(struct!.idleTimeoutSeconds),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccSpaceMemoryStrategiesPropertyToTerraform(struct?: CcSpace.MemoryStrategiesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        configuration: ccSpaceConfigurationPropertyToTerraform(struct!.configuration),
        description: cdktn.stringToTerraform(struct!.description),
        name: cdktn.stringToTerraform(struct!.name),
        type: cdktn.stringToTerraform(struct!.type),
    }
}


export function ccSpaceMemoryStrategiesPropertyToHclTerraform(struct?: CcSpace.MemoryStrategiesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        configuration: {
            value: ccSpaceConfigurationPropertyToHclTerraform(struct!.configuration),
            isBlock: true,
            type: "struct",
            storageClassType: "ConfigurationProperty",
        },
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
        type: {
            value: cdktn.stringToHclTerraform(struct!.type),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccSpaceTagsPropertyToTerraform(struct?: CcSpace.TagsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccSpaceTagsPropertyToHclTerraform(struct?: CcSpace.TagsProperty | cdktn.IResolvable): any {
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


export namespace CcSpace {
export interface EncryptionConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#kms_key_arn CcSpace#kms_key_arn}
    */
    readonly kmsKeyArn?: string;
}
export class EncryptionConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): EncryptionConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._kmsKeyArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.kmsKeyArn = this._kmsKeyArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: EncryptionConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._kmsKeyArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._kmsKeyArn = value.kmsKeyArn;
        }
    }

    // kms_key_arn - computed: true, optional: true, required: false
    private _kmsKeyArn?: string; 
    public get kmsKeyArn() {
        return this.getStringAttribute('kms_key_arn');
    }
    public set kmsKeyArn(value: string) {
        this._kmsKeyArn = value;
    }
    public resetKmsKeyArn() {
        this._kmsKeyArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get kmsKeyArnInput() {
        return this._kmsKeyArn;
    }
}
export interface ConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#consolidation_enabled CcSpace#consolidation_enabled}
    */
    readonly consolidationEnabled?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#extract_every_n_messages CcSpace#extract_every_n_messages}
    */
    readonly extractEveryNMessages?: number;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#extract_every_n_tokens CcSpace#extract_every_n_tokens}
    */
    readonly extractEveryNTokens?: number;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#extraction_prompt CcSpace#extraction_prompt}
    */
    readonly extractionPrompt?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#extraction_seed_recent_n CcSpace#extraction_seed_recent_n}
    */
    readonly extractionSeedRecentN?: number;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#extraction_seed_top_k CcSpace#extraction_seed_top_k}
    */
    readonly extractionSeedTopK?: number;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#idle_timeout_seconds CcSpace#idle_timeout_seconds}
    */
    readonly idleTimeoutSeconds?: number;
}
export class ConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._consolidationEnabled !== undefined) {
            hasAnyValues = true;
            internalValueResult.consolidationEnabled = this._consolidationEnabled;
        }
        if (this._extractEveryNMessages !== undefined) {
            hasAnyValues = true;
            internalValueResult.extractEveryNMessages = this._extractEveryNMessages;
        }
        if (this._extractEveryNTokens !== undefined) {
            hasAnyValues = true;
            internalValueResult.extractEveryNTokens = this._extractEveryNTokens;
        }
        if (this._extractionPrompt !== undefined) {
            hasAnyValues = true;
            internalValueResult.extractionPrompt = this._extractionPrompt;
        }
        if (this._extractionSeedRecentN !== undefined) {
            hasAnyValues = true;
            internalValueResult.extractionSeedRecentN = this._extractionSeedRecentN;
        }
        if (this._extractionSeedTopK !== undefined) {
            hasAnyValues = true;
            internalValueResult.extractionSeedTopK = this._extractionSeedTopK;
        }
        if (this._idleTimeoutSeconds !== undefined) {
            hasAnyValues = true;
            internalValueResult.idleTimeoutSeconds = this._idleTimeoutSeconds;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._consolidationEnabled = undefined;
            this._extractEveryNMessages = undefined;
            this._extractEveryNTokens = undefined;
            this._extractionPrompt = undefined;
            this._extractionSeedRecentN = undefined;
            this._extractionSeedTopK = undefined;
            this._idleTimeoutSeconds = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._consolidationEnabled = value.consolidationEnabled;
            this._extractEveryNMessages = value.extractEveryNMessages;
            this._extractEveryNTokens = value.extractEveryNTokens;
            this._extractionPrompt = value.extractionPrompt;
            this._extractionSeedRecentN = value.extractionSeedRecentN;
            this._extractionSeedTopK = value.extractionSeedTopK;
            this._idleTimeoutSeconds = value.idleTimeoutSeconds;
        }
    }

    // consolidation_enabled - computed: true, optional: true, required: false
    private _consolidationEnabled?: boolean | cdktn.IResolvable; 
    public get consolidationEnabled() {
        return this.getBooleanAttribute('consolidation_enabled');
    }
    public set consolidationEnabled(value: boolean | cdktn.IResolvable) {
        this._consolidationEnabled = value;
    }
    public resetConsolidationEnabled() {
        this._consolidationEnabled = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get consolidationEnabledInput() {
        return this._consolidationEnabled;
    }

    // extract_every_n_messages - computed: true, optional: true, required: false
    private _extractEveryNMessages?: number; 
    public get extractEveryNMessages() {
        return this.getNumberAttribute('extract_every_n_messages');
    }
    public set extractEveryNMessages(value: number) {
        this._extractEveryNMessages = value;
    }
    public resetExtractEveryNMessages() {
        this._extractEveryNMessages = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get extractEveryNMessagesInput() {
        return this._extractEveryNMessages;
    }

    // extract_every_n_tokens - computed: true, optional: true, required: false
    private _extractEveryNTokens?: number; 
    public get extractEveryNTokens() {
        return this.getNumberAttribute('extract_every_n_tokens');
    }
    public set extractEveryNTokens(value: number) {
        this._extractEveryNTokens = value;
    }
    public resetExtractEveryNTokens() {
        this._extractEveryNTokens = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get extractEveryNTokensInput() {
        return this._extractEveryNTokens;
    }

    // extraction_prompt - computed: true, optional: true, required: false
    private _extractionPrompt?: string; 
    public get extractionPrompt() {
        return this.getStringAttribute('extraction_prompt');
    }
    public set extractionPrompt(value: string) {
        this._extractionPrompt = value;
    }
    public resetExtractionPrompt() {
        this._extractionPrompt = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get extractionPromptInput() {
        return this._extractionPrompt;
    }

    // extraction_seed_recent_n - computed: true, optional: true, required: false
    private _extractionSeedRecentN?: number; 
    public get extractionSeedRecentN() {
        return this.getNumberAttribute('extraction_seed_recent_n');
    }
    public set extractionSeedRecentN(value: number) {
        this._extractionSeedRecentN = value;
    }
    public resetExtractionSeedRecentN() {
        this._extractionSeedRecentN = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get extractionSeedRecentNInput() {
        return this._extractionSeedRecentN;
    }

    // extraction_seed_top_k - computed: true, optional: true, required: false
    private _extractionSeedTopK?: number; 
    public get extractionSeedTopK() {
        return this.getNumberAttribute('extraction_seed_top_k');
    }
    public set extractionSeedTopK(value: number) {
        this._extractionSeedTopK = value;
    }
    public resetExtractionSeedTopK() {
        this._extractionSeedTopK = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get extractionSeedTopKInput() {
        return this._extractionSeedTopK;
    }

    // idle_timeout_seconds - computed: true, optional: true, required: false
    private _idleTimeoutSeconds?: number; 
    public get idleTimeoutSeconds() {
        return this.getNumberAttribute('idle_timeout_seconds');
    }
    public set idleTimeoutSeconds(value: number) {
        this._idleTimeoutSeconds = value;
    }
    public resetIdleTimeoutSeconds() {
        this._idleTimeoutSeconds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get idleTimeoutSecondsInput() {
        return this._idleTimeoutSeconds;
    }
}
export interface MemoryStrategiesProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#configuration CcSpace#configuration}
    */
    readonly configuration?: ConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#description CcSpace#description}
    */
    readonly description?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#name CcSpace#name}
    */
    readonly name?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#type CcSpace#type}
    */
    readonly type?: string;
}
export class MemoryStrategiesPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): MemoryStrategiesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._configuration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.configuration = this._configuration?.internalValue;
        }
        if (this._description !== undefined) {
            hasAnyValues = true;
            internalValueResult.description = this._description;
        }
        if (this._name !== undefined) {
            hasAnyValues = true;
            internalValueResult.name = this._name;
        }
        if (this._type !== undefined) {
            hasAnyValues = true;
            internalValueResult.type = this._type;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: MemoryStrategiesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._configuration.internalValue = undefined;
            this._description = undefined;
            this._name = undefined;
            this._type = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._configuration.internalValue = value.configuration;
            this._description = value.description;
            this._name = value.name;
            this._type = value.type;
        }
    }

    // configuration - computed: true, optional: true, required: false
    private _configuration = new ConfigurationPropertyOutputReference(this, "configuration");
    public get configuration() {
        return this._configuration;
    }
    public putConfiguration(value: ConfigurationProperty) {
        this._configuration.internalValue = value;
    }
    public resetConfiguration() {
        this._configuration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get configurationInput() {
        return this._configuration.internalValue;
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
}

export class MemoryStrategiesPropertyList extends cdktn.ComplexList {
    public internalValue? : MemoryStrategiesProperty[] | cdktn.IResolvable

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
    public get(index: number): MemoryStrategiesPropertyOutputReference {
        return new MemoryStrategiesPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface TagsProperty {
    /**
    * The key name of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#key CcSpace#key}
    */
    readonly key?: string;
    /**
    * The value for the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/opensearchmemory_space#value CcSpace#value}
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

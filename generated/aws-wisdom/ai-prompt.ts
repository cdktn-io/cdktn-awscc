// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcAIPromptProps extends cdktn.TerraformMetaArguments {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt#api_format CcAIPrompt#api_format}
    */
    readonly apiFormat: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt#assistant_id CcAIPrompt#assistant_id}
    */
    readonly assistantId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt#description CcAIPrompt#description}
    */
    readonly description?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt#inference_configuration CcAIPrompt#inference_configuration}
    */
    readonly inferenceConfiguration?: CcAIPrompt.AIPromptInferenceConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt#model_id CcAIPrompt#model_id}
    */
    readonly modelId: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt#name CcAIPrompt#name}
    */
    readonly name?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt#tags CcAIPrompt#tags}
    */
    readonly tags?: { [key: string]: string };
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt#template_configuration CcAIPrompt#template_configuration}
    */
    readonly templateConfiguration: CcAIPrompt.AIPromptTemplateConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt#template_type CcAIPrompt#template_type}
    */
    readonly templateType: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt#type CcAIPrompt#type}
    */
    readonly type: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt awscc_wisdom_ai_prompt}
*/
export class CcAIPrompt extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_wisdom_ai_prompt";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcAIPrompt resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcAIPrompt to import
    * @param importFromId The id of the existing CcAIPrompt that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcAIPrompt to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_wisdom_ai_prompt", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::Wisdom::AIPrompt",l:[
        {ApiFormat:1,AssistantId:1,Description:1,InferenceConfiguration:"@1",ModelId:1,Name:1,Tags:"<s>",TemplateConfiguration:"@2",TemplateType:1,Type:1},
        {MaxTokensToSample:"n",Temperature:"n",TopK:"n",TopP:"n"},
        {TextFullAIPromptEditTemplateConfiguration:"@3"},
        {Text:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcAIPrompt { return cfnRuntime.fromCfn(CcAIPrompt, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt awscc_wisdom_ai_prompt} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcAIPromptProps
    */
    public constructor(scope: Construct, id: string, config: CcAIPromptProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_wisdom_ai_prompt',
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
    public _hydrate(config: CcAIPromptProps) {
        if (config.apiFormat !== undefined) { this._apiFormat = config.apiFormat; }
        if (config.assistantId !== undefined) { this._assistantId = config.assistantId; }
        if (config.description !== undefined) { this._description = config.description; }
        if (config.inferenceConfiguration !== undefined) { this._inferenceConfiguration.internalValue = config.inferenceConfiguration; }
        if (config.modelId !== undefined) { this._modelId = config.modelId; }
        if (config.name !== undefined) { this._name = config.name; }
        if (config.tags !== undefined) { this._tags = config.tags; }
        if (config.templateConfiguration !== undefined) { this._templateConfiguration.internalValue = config.templateConfiguration; }
        if (config.templateType !== undefined) { this._templateType = config.templateType; }
        if (config.type !== undefined) { this._type = config.type; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // ai_prompt_arn - computed: true, optional: false, required: false
    public get aiPromptArn() {
        return this.getStringAttribute('ai_prompt_arn');
    }

    // ai_prompt_id - computed: true, optional: false, required: false
    public get aiPromptId() {
        return this.getStringAttribute('ai_prompt_id');
    }

    // api_format - computed: false, optional: false, required: true
    private _apiFormat?: string; 
    public get apiFormat() {
        return this.getStringAttribute('api_format');
    }
    public set apiFormat(value: string) {
        this._apiFormat = value;
    }
    // Temporarily expose input value. Use with caution.
    public get apiFormatInput() {
        return this._apiFormat;
    }

    // assistant_arn - computed: true, optional: false, required: false
    public get assistantArn() {
        return this.getStringAttribute('assistant_arn');
    }

    // assistant_id - computed: true, optional: true, required: false
    private _assistantId?: string; 
    public get assistantId() {
        return this.getStringAttribute('assistant_id');
    }
    public set assistantId(value: string) {
        this._assistantId = value;
    }
    public resetAssistantId() {
        this._assistantId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get assistantIdInput() {
        return this._assistantId;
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

    // inference_configuration - computed: true, optional: true, required: false
    private _inferenceConfiguration = new CcAIPrompt.AIPromptInferenceConfigurationPropertyOutputReference(this, "inference_configuration");
    public get inferenceConfiguration() {
        return this._inferenceConfiguration;
    }
    public putInferenceConfiguration(value: CcAIPrompt.AIPromptInferenceConfigurationProperty) {
        this._inferenceConfiguration.internalValue = value;
    }
    public resetInferenceConfiguration() {
        this._inferenceConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get inferenceConfigurationInput() {
        return this._inferenceConfiguration.internalValue;
    }

    // model_id - computed: false, optional: false, required: true
    private _modelId?: string; 
    public get modelId() {
        return this.getStringAttribute('model_id');
    }
    public set modelId(value: string) {
        this._modelId = value;
    }
    // Temporarily expose input value. Use with caution.
    public get modelIdInput() {
        return this._modelId;
    }

    // modified_time_seconds - computed: true, optional: false, required: false
    public get modifiedTimeSeconds() {
        return this.getNumberAttribute('modified_time_seconds');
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

    // template_configuration - computed: false, optional: false, required: true
    private _templateConfiguration = new CcAIPrompt.AIPromptTemplateConfigurationPropertyOutputReference(this, "template_configuration");
    public get templateConfiguration() {
        return this._templateConfiguration;
    }
    public putTemplateConfiguration(value: CcAIPrompt.AIPromptTemplateConfigurationProperty) {
        this._templateConfiguration.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get templateConfigurationInput() {
        return this._templateConfiguration.internalValue;
    }

    // template_type - computed: false, optional: false, required: true
    private _templateType?: string; 
    public get templateType() {
        return this.getStringAttribute('template_type');
    }
    public set templateType(value: string) {
        this._templateType = value;
    }
    // Temporarily expose input value. Use with caution.
    public get templateTypeInput() {
        return this._templateType;
    }

    // type - computed: false, optional: false, required: true
    private _type?: string; 
    public get type() {
        return this.getStringAttribute('type');
    }
    public set type(value: string) {
        this._type = value;
    }
    // Temporarily expose input value. Use with caution.
    public get typeInput() {
        return this._type;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            api_format: cdktn.stringToTerraform(this._apiFormat),
            assistant_id: cdktn.stringToTerraform(this._assistantId),
            description: cdktn.stringToTerraform(this._description),
            inference_configuration: ccAIPromptAIPromptInferenceConfigurationPropertyToTerraform(this._inferenceConfiguration.internalValue),
            model_id: cdktn.stringToTerraform(this._modelId),
            name: cdktn.stringToTerraform(this._name),
            tags: cdktn.hashMapper(cdktn.stringToTerraform)(this._tags),
            template_configuration: ccAIPromptAIPromptTemplateConfigurationPropertyToTerraform(this._templateConfiguration.internalValue),
            template_type: cdktn.stringToTerraform(this._templateType),
            type: cdktn.stringToTerraform(this._type),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            api_format: {
                value: cdktn.stringToHclTerraform(this._apiFormat),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            assistant_id: {
                value: cdktn.stringToHclTerraform(this._assistantId),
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
            inference_configuration: {
                value: ccAIPromptAIPromptInferenceConfigurationPropertyToHclTerraform(this._inferenceConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcAIPrompt.AIPromptInferenceConfigurationProperty",
            },
            model_id: {
                value: cdktn.stringToHclTerraform(this._modelId),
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
            tags: {
                value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._tags),
                isBlock: false,
                type: "map",
                storageClassType: "stringMap",
            },
            template_configuration: {
                value: ccAIPromptAIPromptTemplateConfigurationPropertyToHclTerraform(this._templateConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcAIPrompt.AIPromptTemplateConfigurationProperty",
            },
            template_type: {
                value: cdktn.stringToHclTerraform(this._templateType),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            type: {
                value: cdktn.stringToHclTerraform(this._type),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccAIPromptAIPromptInferenceConfigurationPropertyToTerraform(struct?: CcAIPrompt.AIPromptInferenceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        max_tokens_to_sample: cdktn.numberToTerraform(struct!.maxTokensToSample),
        temperature: cdktn.numberToTerraform(struct!.temperature),
        top_k: cdktn.numberToTerraform(struct!.topK),
        top_p: cdktn.numberToTerraform(struct!.topP),
    }
}


export function ccAIPromptAIPromptInferenceConfigurationPropertyToHclTerraform(struct?: CcAIPrompt.AIPromptInferenceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        max_tokens_to_sample: {
            value: cdktn.numberToHclTerraform(struct!.maxTokensToSample),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        temperature: {
            value: cdktn.numberToHclTerraform(struct!.temperature),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        top_k: {
            value: cdktn.numberToHclTerraform(struct!.topK),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        top_p: {
            value: cdktn.numberToHclTerraform(struct!.topP),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAIPromptTextFullAIPromptEditTemplateConfigurationPropertyToTerraform(struct?: CcAIPrompt.TextFullAIPromptEditTemplateConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        text: cdktn.stringToTerraform(struct!.text),
    }
}


export function ccAIPromptTextFullAIPromptEditTemplateConfigurationPropertyToHclTerraform(struct?: CcAIPrompt.TextFullAIPromptEditTemplateConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        text: {
            value: cdktn.stringToHclTerraform(struct!.text),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAIPromptAIPromptTemplateConfigurationPropertyToTerraform(struct?: CcAIPrompt.AIPromptTemplateConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        text_full_ai_prompt_edit_template_configuration: ccAIPromptTextFullAIPromptEditTemplateConfigurationPropertyToTerraform(struct!.textFullAiPromptEditTemplateConfiguration),
    }
}


export function ccAIPromptAIPromptTemplateConfigurationPropertyToHclTerraform(struct?: CcAIPrompt.AIPromptTemplateConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        text_full_ai_prompt_edit_template_configuration: {
            value: ccAIPromptTextFullAIPromptEditTemplateConfigurationPropertyToHclTerraform(struct!.textFullAiPromptEditTemplateConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "TextFullAIPromptEditTemplateConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export namespace CcAIPrompt {
export interface AIPromptInferenceConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt#max_tokens_to_sample CcAIPrompt#max_tokens_to_sample}
    */
    readonly maxTokensToSample?: number;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt#temperature CcAIPrompt#temperature}
    */
    readonly temperature?: number;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt#top_k CcAIPrompt#top_k}
    */
    readonly topK?: number;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt#top_p CcAIPrompt#top_p}
    */
    readonly topP?: number;
}
export class AIPromptInferenceConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AIPromptInferenceConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._maxTokensToSample !== undefined) {
            hasAnyValues = true;
            internalValueResult.maxTokensToSample = this._maxTokensToSample;
        }
        if (this._temperature !== undefined) {
            hasAnyValues = true;
            internalValueResult.temperature = this._temperature;
        }
        if (this._topK !== undefined) {
            hasAnyValues = true;
            internalValueResult.topK = this._topK;
        }
        if (this._topP !== undefined) {
            hasAnyValues = true;
            internalValueResult.topP = this._topP;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AIPromptInferenceConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._maxTokensToSample = undefined;
            this._temperature = undefined;
            this._topK = undefined;
            this._topP = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._maxTokensToSample = value.maxTokensToSample;
            this._temperature = value.temperature;
            this._topK = value.topK;
            this._topP = value.topP;
        }
    }

    // max_tokens_to_sample - computed: true, optional: true, required: false
    private _maxTokensToSample?: number; 
    public get maxTokensToSample() {
        return this.getNumberAttribute('max_tokens_to_sample');
    }
    public set maxTokensToSample(value: number) {
        this._maxTokensToSample = value;
    }
    public resetMaxTokensToSample() {
        this._maxTokensToSample = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get maxTokensToSampleInput() {
        return this._maxTokensToSample;
    }

    // temperature - computed: true, optional: true, required: false
    private _temperature?: number; 
    public get temperature() {
        return this.getNumberAttribute('temperature');
    }
    public set temperature(value: number) {
        this._temperature = value;
    }
    public resetTemperature() {
        this._temperature = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get temperatureInput() {
        return this._temperature;
    }

    // top_k - computed: true, optional: true, required: false
    private _topK?: number; 
    public get topK() {
        return this.getNumberAttribute('top_k');
    }
    public set topK(value: number) {
        this._topK = value;
    }
    public resetTopK() {
        this._topK = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get topKInput() {
        return this._topK;
    }

    // top_p - computed: true, optional: true, required: false
    private _topP?: number; 
    public get topP() {
        return this.getNumberAttribute('top_p');
    }
    public set topP(value: number) {
        this._topP = value;
    }
    public resetTopP() {
        this._topP = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get topPInput() {
        return this._topP;
    }
}
export interface TextFullAIPromptEditTemplateConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt#text CcAIPrompt#text}
    */
    readonly text?: string;
}
export class TextFullAIPromptEditTemplateConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TextFullAIPromptEditTemplateConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._text !== undefined) {
            hasAnyValues = true;
            internalValueResult.text = this._text;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TextFullAIPromptEditTemplateConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._text = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._text = value.text;
        }
    }

    // text - computed: true, optional: true, required: false
    private _text?: string; 
    public get text() {
        return this.getStringAttribute('text');
    }
    public set text(value: string) {
        this._text = value;
    }
    public resetText() {
        this._text = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get textInput() {
        return this._text;
    }
}
export interface AIPromptTemplateConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/wisdom_ai_prompt#text_full_ai_prompt_edit_template_configuration CcAIPrompt#text_full_ai_prompt_edit_template_configuration}
    */
    readonly textFullAiPromptEditTemplateConfiguration?: TextFullAIPromptEditTemplateConfigurationProperty;
}
export class AIPromptTemplateConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AIPromptTemplateConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._textFullAiPromptEditTemplateConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.textFullAiPromptEditTemplateConfiguration = this._textFullAiPromptEditTemplateConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AIPromptTemplateConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._textFullAiPromptEditTemplateConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._textFullAiPromptEditTemplateConfiguration.internalValue = value.textFullAiPromptEditTemplateConfiguration;
        }
    }

    // text_full_ai_prompt_edit_template_configuration - computed: true, optional: true, required: false
    private _textFullAiPromptEditTemplateConfiguration = new TextFullAIPromptEditTemplateConfigurationPropertyOutputReference(this, "text_full_ai_prompt_edit_template_configuration");
    public get textFullAiPromptEditTemplateConfiguration() {
        return this._textFullAiPromptEditTemplateConfiguration;
    }
    public putTextFullAiPromptEditTemplateConfiguration(value: TextFullAIPromptEditTemplateConfigurationProperty) {
        this._textFullAiPromptEditTemplateConfiguration.internalValue = value;
    }
    public resetTextFullAiPromptEditTemplateConfiguration() {
        this._textFullAiPromptEditTemplateConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get textFullAiPromptEditTemplateConfigurationInput() {
        return this._textFullAiPromptEditTemplateConfiguration.internalValue;
    }
}
}

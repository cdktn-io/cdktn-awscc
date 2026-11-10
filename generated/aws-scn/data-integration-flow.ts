// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcDataIntegrationFlowProps extends cdktn.TerraformMetaArguments {
    /**
    * The Amazon Web Services Supply Chain instance identifier.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#instance_id CcDataIntegrationFlow#instance_id}
    */
    readonly instanceId: string;
    /**
    * The name of the DataIntegrationFlow.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#name CcDataIntegrationFlow#name}
    */
    readonly name: string;
    /**
    * The source configurations for the DataIntegrationFlow.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#sources CcDataIntegrationFlow#sources}
    */
    readonly sources: CcDataIntegrationFlow.DataIntegrationFlowSourceProperty[] | cdktn.IResolvable;
    /**
    * The tags for the DataIntegrationFlow.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#tags CcDataIntegrationFlow#tags}
    */
    readonly tags?: CcDataIntegrationFlow.TagProperty[] | cdktn.IResolvable;
    /**
    * The DataIntegrationFlow target parameters.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#target CcDataIntegrationFlow#target}
    */
    readonly target: CcDataIntegrationFlow.DataIntegrationFlowTargetProperty;
    /**
    * The DataIntegrationFlow transformation parameters.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#transformation CcDataIntegrationFlow#transformation}
    */
    readonly transformation: CcDataIntegrationFlow.DataIntegrationFlowTransformationProperty;
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow awscc_scn_data_integration_flow}
*/
export class CcDataIntegrationFlow extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_scn_data_integration_flow";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcDataIntegrationFlow resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcDataIntegrationFlow to import
    * @param importFromId The id of the existing CcDataIntegrationFlow that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcDataIntegrationFlow to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_scn_data_integration_flow", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::SCN::DataIntegrationFlow",l:[
        {InstanceId:1,Name:1,Sources:"[@1]",Tags:"(@9)",Target:"@10",Transformation:"@11"},
        {DatasetSource:"@2",S3Source:"@7",SourceName:1,SourceType:1},
        {DatasetIdentifier:1,Options:"@3"},
        {DedupeRecords:"b",DedupeStrategy:"@4",LoadType:1},
        {FieldPriority:"@5",Type:1},
        {Fields:"[@6]"},
        {Name:1,SortOrder:1},
        {BucketName:1,Options:"@8",Prefix:1},
        {FileType:1},
        {Key:1,Value:1},
        {DatasetTarget:"@2",TargetType:1},
        {SqlTransformation:"@12",TransformationType:1},
        {Query:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcDataIntegrationFlow { return cfnRuntime.fromCfn(CcDataIntegrationFlow, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow awscc_scn_data_integration_flow} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcDataIntegrationFlowProps
    */
    public constructor(scope: Construct, id: string, config: CcDataIntegrationFlowProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_scn_data_integration_flow',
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
    public _hydrate(config: CcDataIntegrationFlowProps) {
        if (config.instanceId !== undefined) { this._instanceId = config.instanceId; }
        if (config.name !== undefined) { this._name = config.name; }
        if (config.sources !== undefined) { this._sources.internalValue = config.sources; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
        if (config.target !== undefined) { this._target.internalValue = config.target; }
        if (config.transformation !== undefined) { this._transformation.internalValue = config.transformation; }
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

    // created_time - computed: true, optional: false, required: false
    public get createdTime() {
        return this.getStringAttribute('created_time');
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // instance_id - computed: false, optional: false, required: true
    private _instanceId?: string; 
    public get instanceId() {
        return this.getStringAttribute('instance_id');
    }
    public set instanceId(value: string) {
        this._instanceId = value;
    }
    // Temporarily expose input value. Use with caution.
    public get instanceIdInput() {
        return this._instanceId;
    }

    // last_modified_time - computed: true, optional: false, required: false
    public get lastModifiedTime() {
        return this.getStringAttribute('last_modified_time');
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

    // sources - computed: false, optional: false, required: true
    private _sources = new CcDataIntegrationFlow.DataIntegrationFlowSourcePropertyList(this, "sources", false);
    public get sources() {
        return this._sources;
    }
    public putSources(value: CcDataIntegrationFlow.DataIntegrationFlowSourceProperty[] | cdktn.IResolvable) {
        this._sources.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get sourcesInput() {
        return this._sources.internalValue;
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcDataIntegrationFlow.TagPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcDataIntegrationFlow.TagProperty[] | cdktn.IResolvable) {
        this._tags.internalValue = value;
    }
    public resetTags() {
        this._tags.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags.internalValue;
    }

    // target - computed: false, optional: false, required: true
    private _target = new CcDataIntegrationFlow.DataIntegrationFlowTargetPropertyOutputReference(this, "target");
    public get target() {
        return this._target;
    }
    public putTarget(value: CcDataIntegrationFlow.DataIntegrationFlowTargetProperty) {
        this._target.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get targetInput() {
        return this._target.internalValue;
    }

    // transformation - computed: false, optional: false, required: true
    private _transformation = new CcDataIntegrationFlow.DataIntegrationFlowTransformationPropertyOutputReference(this, "transformation");
    public get transformation() {
        return this._transformation;
    }
    public putTransformation(value: CcDataIntegrationFlow.DataIntegrationFlowTransformationProperty) {
        this._transformation.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get transformationInput() {
        return this._transformation.internalValue;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            instance_id: cdktn.stringToTerraform(this._instanceId),
            name: cdktn.stringToTerraform(this._name),
            sources: cdktn.listMapper(ccDataIntegrationFlowDataIntegrationFlowSourcePropertyToTerraform, false)(this._sources.internalValue),
            tags: cdktn.listMapper(ccDataIntegrationFlowTagPropertyToTerraform, false)(this._tags.internalValue),
            target: ccDataIntegrationFlowDataIntegrationFlowTargetPropertyToTerraform(this._target.internalValue),
            transformation: ccDataIntegrationFlowDataIntegrationFlowTransformationPropertyToTerraform(this._transformation.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            instance_id: {
                value: cdktn.stringToHclTerraform(this._instanceId),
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
            sources: {
                value: cdktn.listMapperHcl(ccDataIntegrationFlowDataIntegrationFlowSourcePropertyToHclTerraform, false)(this._sources.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcDataIntegrationFlow.DataIntegrationFlowSourcePropertyList",
            },
            tags: {
                value: cdktn.listMapperHcl(ccDataIntegrationFlowTagPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcDataIntegrationFlow.TagPropertyList",
            },
            target: {
                value: ccDataIntegrationFlowDataIntegrationFlowTargetPropertyToHclTerraform(this._target.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcDataIntegrationFlow.DataIntegrationFlowTargetProperty",
            },
            transformation: {
                value: ccDataIntegrationFlowDataIntegrationFlowTransformationPropertyToHclTerraform(this._transformation.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcDataIntegrationFlow.DataIntegrationFlowTransformationProperty",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccDataIntegrationFlowFieldPriorityDedupeFieldPropertyToTerraform(struct?: CcDataIntegrationFlow.FieldPriorityDedupeFieldProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        name: cdktn.stringToTerraform(struct!.name),
        sort_order: cdktn.stringToTerraform(struct!.sortOrder),
    }
}


export function ccDataIntegrationFlowFieldPriorityDedupeFieldPropertyToHclTerraform(struct?: CcDataIntegrationFlow.FieldPriorityDedupeFieldProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        name: {
            value: cdktn.stringToHclTerraform(struct!.name),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        sort_order: {
            value: cdktn.stringToHclTerraform(struct!.sortOrder),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDataIntegrationFlowFieldPriorityDedupeStrategyConfigurationPropertyToTerraform(struct?: CcDataIntegrationFlow.FieldPriorityDedupeStrategyConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        fields: cdktn.listMapper(ccDataIntegrationFlowFieldPriorityDedupeFieldPropertyToTerraform, false)(struct!.fields),
    }
}


export function ccDataIntegrationFlowFieldPriorityDedupeStrategyConfigurationPropertyToHclTerraform(struct?: CcDataIntegrationFlow.FieldPriorityDedupeStrategyConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        fields: {
            value: cdktn.listMapperHcl(ccDataIntegrationFlowFieldPriorityDedupeFieldPropertyToHclTerraform, false)(struct!.fields),
            isBlock: true,
            type: "list",
            storageClassType: "FieldPriorityDedupeFieldPropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDataIntegrationFlowDedupeStrategyPropertyToTerraform(struct?: CcDataIntegrationFlow.DedupeStrategyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        field_priority: ccDataIntegrationFlowFieldPriorityDedupeStrategyConfigurationPropertyToTerraform(struct!.fieldPriority),
        type: cdktn.stringToTerraform(struct!.type),
    }
}


export function ccDataIntegrationFlowDedupeStrategyPropertyToHclTerraform(struct?: CcDataIntegrationFlow.DedupeStrategyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        field_priority: {
            value: ccDataIntegrationFlowFieldPriorityDedupeStrategyConfigurationPropertyToHclTerraform(struct!.fieldPriority),
            isBlock: true,
            type: "struct",
            storageClassType: "FieldPriorityDedupeStrategyConfigurationProperty",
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


export function ccDataIntegrationFlowDatasetOptionsPropertyToTerraform(struct?: CcDataIntegrationFlow.DatasetOptionsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        dedupe_records: cdktn.booleanToTerraform(struct!.dedupeRecords),
        dedupe_strategy: ccDataIntegrationFlowDedupeStrategyPropertyToTerraform(struct!.dedupeStrategy),
        load_type: cdktn.stringToTerraform(struct!.loadType),
    }
}


export function ccDataIntegrationFlowDatasetOptionsPropertyToHclTerraform(struct?: CcDataIntegrationFlow.DatasetOptionsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        dedupe_records: {
            value: cdktn.booleanToHclTerraform(struct!.dedupeRecords),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        dedupe_strategy: {
            value: ccDataIntegrationFlowDedupeStrategyPropertyToHclTerraform(struct!.dedupeStrategy),
            isBlock: true,
            type: "struct",
            storageClassType: "DedupeStrategyProperty",
        },
        load_type: {
            value: cdktn.stringToHclTerraform(struct!.loadType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDataIntegrationFlowDatasetSourceConfigurationPropertyToTerraform(struct?: CcDataIntegrationFlow.DatasetSourceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        dataset_identifier: cdktn.stringToTerraform(struct!.datasetIdentifier),
        options: ccDataIntegrationFlowDatasetOptionsPropertyToTerraform(struct!.options),
    }
}


export function ccDataIntegrationFlowDatasetSourceConfigurationPropertyToHclTerraform(struct?: CcDataIntegrationFlow.DatasetSourceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        dataset_identifier: {
            value: cdktn.stringToHclTerraform(struct!.datasetIdentifier),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        options: {
            value: ccDataIntegrationFlowDatasetOptionsPropertyToHclTerraform(struct!.options),
            isBlock: true,
            type: "struct",
            storageClassType: "DatasetOptionsProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDataIntegrationFlowS3OptionsPropertyToTerraform(struct?: CcDataIntegrationFlow.S3OptionsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        file_type: cdktn.stringToTerraform(struct!.fileType),
    }
}


export function ccDataIntegrationFlowS3OptionsPropertyToHclTerraform(struct?: CcDataIntegrationFlow.S3OptionsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        file_type: {
            value: cdktn.stringToHclTerraform(struct!.fileType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDataIntegrationFlowS3SourceConfigurationPropertyToTerraform(struct?: CcDataIntegrationFlow.S3SourceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_name: cdktn.stringToTerraform(struct!.bucketName),
        options: ccDataIntegrationFlowS3OptionsPropertyToTerraform(struct!.options),
        prefix: cdktn.stringToTerraform(struct!.prefix),
    }
}


export function ccDataIntegrationFlowS3SourceConfigurationPropertyToHclTerraform(struct?: CcDataIntegrationFlow.S3SourceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        bucket_name: {
            value: cdktn.stringToHclTerraform(struct!.bucketName),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        options: {
            value: ccDataIntegrationFlowS3OptionsPropertyToHclTerraform(struct!.options),
            isBlock: true,
            type: "struct",
            storageClassType: "S3OptionsProperty",
        },
        prefix: {
            value: cdktn.stringToHclTerraform(struct!.prefix),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDataIntegrationFlowDataIntegrationFlowSourcePropertyToTerraform(struct?: CcDataIntegrationFlow.DataIntegrationFlowSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        dataset_source: ccDataIntegrationFlowDatasetSourceConfigurationPropertyToTerraform(struct!.datasetSource),
        s3_source: ccDataIntegrationFlowS3SourceConfigurationPropertyToTerraform(struct!.s3Source),
        source_name: cdktn.stringToTerraform(struct!.sourceName),
        source_type: cdktn.stringToTerraform(struct!.sourceType),
    }
}


export function ccDataIntegrationFlowDataIntegrationFlowSourcePropertyToHclTerraform(struct?: CcDataIntegrationFlow.DataIntegrationFlowSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        dataset_source: {
            value: ccDataIntegrationFlowDatasetSourceConfigurationPropertyToHclTerraform(struct!.datasetSource),
            isBlock: true,
            type: "struct",
            storageClassType: "DatasetSourceConfigurationProperty",
        },
        s3_source: {
            value: ccDataIntegrationFlowS3SourceConfigurationPropertyToHclTerraform(struct!.s3Source),
            isBlock: true,
            type: "struct",
            storageClassType: "S3SourceConfigurationProperty",
        },
        source_name: {
            value: cdktn.stringToHclTerraform(struct!.sourceName),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        source_type: {
            value: cdktn.stringToHclTerraform(struct!.sourceType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDataIntegrationFlowTagPropertyToTerraform(struct?: CcDataIntegrationFlow.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccDataIntegrationFlowTagPropertyToHclTerraform(struct?: CcDataIntegrationFlow.TagProperty | cdktn.IResolvable): any {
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


export function ccDataIntegrationFlowFieldsPropertyToTerraform(struct?: CcDataIntegrationFlow.FieldsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        name: cdktn.stringToTerraform(struct!.name),
        sort_order: cdktn.stringToTerraform(struct!.sortOrder),
    }
}


export function ccDataIntegrationFlowFieldsPropertyToHclTerraform(struct?: CcDataIntegrationFlow.FieldsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        name: {
            value: cdktn.stringToHclTerraform(struct!.name),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        sort_order: {
            value: cdktn.stringToHclTerraform(struct!.sortOrder),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDataIntegrationFlowFieldPriorityPropertyToTerraform(struct?: CcDataIntegrationFlow.FieldPriorityProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        fields: cdktn.listMapper(ccDataIntegrationFlowFieldsPropertyToTerraform, false)(struct!.fields),
    }
}


export function ccDataIntegrationFlowFieldPriorityPropertyToHclTerraform(struct?: CcDataIntegrationFlow.FieldPriorityProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        fields: {
            value: cdktn.listMapperHcl(ccDataIntegrationFlowFieldsPropertyToHclTerraform, false)(struct!.fields),
            isBlock: true,
            type: "list",
            storageClassType: "FieldsPropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDataIntegrationFlowTargetDatasetTargetOptionsDedupeStrategyPropertyToTerraform(struct?: CcDataIntegrationFlow.TargetDatasetTargetOptionsDedupeStrategyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        field_priority: ccDataIntegrationFlowFieldPriorityPropertyToTerraform(struct!.fieldPriority),
        type: cdktn.stringToTerraform(struct!.type),
    }
}


export function ccDataIntegrationFlowTargetDatasetTargetOptionsDedupeStrategyPropertyToHclTerraform(struct?: CcDataIntegrationFlow.TargetDatasetTargetOptionsDedupeStrategyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        field_priority: {
            value: ccDataIntegrationFlowFieldPriorityPropertyToHclTerraform(struct!.fieldPriority),
            isBlock: true,
            type: "struct",
            storageClassType: "FieldPriorityProperty",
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


export function ccDataIntegrationFlowOptionsPropertyToTerraform(struct?: CcDataIntegrationFlow.OptionsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        dedupe_records: cdktn.booleanToTerraform(struct!.dedupeRecords),
        dedupe_strategy: ccDataIntegrationFlowTargetDatasetTargetOptionsDedupeStrategyPropertyToTerraform(struct!.dedupeStrategy),
        load_type: cdktn.stringToTerraform(struct!.loadType),
    }
}


export function ccDataIntegrationFlowOptionsPropertyToHclTerraform(struct?: CcDataIntegrationFlow.OptionsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        dedupe_records: {
            value: cdktn.booleanToHclTerraform(struct!.dedupeRecords),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        dedupe_strategy: {
            value: ccDataIntegrationFlowTargetDatasetTargetOptionsDedupeStrategyPropertyToHclTerraform(struct!.dedupeStrategy),
            isBlock: true,
            type: "struct",
            storageClassType: "TargetDatasetTargetOptionsDedupeStrategyProperty",
        },
        load_type: {
            value: cdktn.stringToHclTerraform(struct!.loadType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDataIntegrationFlowDatasetTargetConfigurationPropertyToTerraform(struct?: CcDataIntegrationFlow.DatasetTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        dataset_identifier: cdktn.stringToTerraform(struct!.datasetIdentifier),
        options: ccDataIntegrationFlowOptionsPropertyToTerraform(struct!.options),
    }
}


export function ccDataIntegrationFlowDatasetTargetConfigurationPropertyToHclTerraform(struct?: CcDataIntegrationFlow.DatasetTargetConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        dataset_identifier: {
            value: cdktn.stringToHclTerraform(struct!.datasetIdentifier),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        options: {
            value: ccDataIntegrationFlowOptionsPropertyToHclTerraform(struct!.options),
            isBlock: true,
            type: "struct",
            storageClassType: "OptionsProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDataIntegrationFlowDataIntegrationFlowTargetPropertyToTerraform(struct?: CcDataIntegrationFlow.DataIntegrationFlowTargetProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        dataset_target: ccDataIntegrationFlowDatasetTargetConfigurationPropertyToTerraform(struct!.datasetTarget),
        target_type: cdktn.stringToTerraform(struct!.targetType),
    }
}


export function ccDataIntegrationFlowDataIntegrationFlowTargetPropertyToHclTerraform(struct?: CcDataIntegrationFlow.DataIntegrationFlowTargetProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        dataset_target: {
            value: ccDataIntegrationFlowDatasetTargetConfigurationPropertyToHclTerraform(struct!.datasetTarget),
            isBlock: true,
            type: "struct",
            storageClassType: "DatasetTargetConfigurationProperty",
        },
        target_type: {
            value: cdktn.stringToHclTerraform(struct!.targetType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDataIntegrationFlowSqlTransformationConfigurationPropertyToTerraform(struct?: CcDataIntegrationFlow.SqlTransformationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        query: cdktn.stringToTerraform(struct!.query),
    }
}


export function ccDataIntegrationFlowSqlTransformationConfigurationPropertyToHclTerraform(struct?: CcDataIntegrationFlow.SqlTransformationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        query: {
            value: cdktn.stringToHclTerraform(struct!.query),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDataIntegrationFlowDataIntegrationFlowTransformationPropertyToTerraform(struct?: CcDataIntegrationFlow.DataIntegrationFlowTransformationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        sql_transformation: ccDataIntegrationFlowSqlTransformationConfigurationPropertyToTerraform(struct!.sqlTransformation),
        transformation_type: cdktn.stringToTerraform(struct!.transformationType),
    }
}


export function ccDataIntegrationFlowDataIntegrationFlowTransformationPropertyToHclTerraform(struct?: CcDataIntegrationFlow.DataIntegrationFlowTransformationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        sql_transformation: {
            value: ccDataIntegrationFlowSqlTransformationConfigurationPropertyToHclTerraform(struct!.sqlTransformation),
            isBlock: true,
            type: "struct",
            storageClassType: "SqlTransformationConfigurationProperty",
        },
        transformation_type: {
            value: cdktn.stringToHclTerraform(struct!.transformationType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export namespace CcDataIntegrationFlow {
export interface FieldPriorityDedupeFieldProperty {
    /**
    * The name of the deduplication field.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#name CcDataIntegrationFlow#name}
    */
    readonly name?: string;
    /**
    * The sort order.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#sort_order CcDataIntegrationFlow#sort_order}
    */
    readonly sortOrder?: string;
}
export class FieldPriorityDedupeFieldPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): FieldPriorityDedupeFieldProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._name !== undefined) {
            hasAnyValues = true;
            internalValueResult.name = this._name;
        }
        if (this._sortOrder !== undefined) {
            hasAnyValues = true;
            internalValueResult.sortOrder = this._sortOrder;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: FieldPriorityDedupeFieldProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._name = undefined;
            this._sortOrder = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._name = value.name;
            this._sortOrder = value.sortOrder;
        }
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

    // sort_order - computed: true, optional: true, required: false
    private _sortOrder?: string; 
    public get sortOrder() {
        return this.getStringAttribute('sort_order');
    }
    public set sortOrder(value: string) {
        this._sortOrder = value;
    }
    public resetSortOrder() {
        this._sortOrder = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sortOrderInput() {
        return this._sortOrder;
    }
}

export class FieldPriorityDedupeFieldPropertyList extends cdktn.ComplexList {
    public internalValue? : FieldPriorityDedupeFieldProperty[] | cdktn.IResolvable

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
    public get(index: number): FieldPriorityDedupeFieldPropertyOutputReference {
        return new FieldPriorityDedupeFieldPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface FieldPriorityDedupeStrategyConfigurationProperty {
    /**
    * The list of field names and their sort order for deduplication.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#fields CcDataIntegrationFlow#fields}
    */
    readonly fields?: FieldPriorityDedupeFieldProperty[] | cdktn.IResolvable;
}
export class FieldPriorityDedupeStrategyConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): FieldPriorityDedupeStrategyConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._fields?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.fields = this._fields?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: FieldPriorityDedupeStrategyConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._fields.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._fields.internalValue = value.fields;
        }
    }

    // fields - computed: true, optional: true, required: false
    private _fields = new FieldPriorityDedupeFieldPropertyList(this, "fields", false);
    public get fields() {
        return this._fields;
    }
    public putFields(value: FieldPriorityDedupeFieldProperty[] | cdktn.IResolvable) {
        this._fields.internalValue = value;
    }
    public resetFields() {
        this._fields.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get fieldsInput() {
        return this._fields.internalValue;
    }
}
export interface DedupeStrategyProperty {
    /**
    * The field priority deduplication strategy configuration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#field_priority CcDataIntegrationFlow#field_priority}
    */
    readonly fieldPriority?: FieldPriorityDedupeStrategyConfigurationProperty;
    /**
    * The deduplication strategy type.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#type CcDataIntegrationFlow#type}
    */
    readonly type?: string;
}
export class DedupeStrategyPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DedupeStrategyProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._fieldPriority?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.fieldPriority = this._fieldPriority?.internalValue;
        }
        if (this._type !== undefined) {
            hasAnyValues = true;
            internalValueResult.type = this._type;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DedupeStrategyProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._fieldPriority.internalValue = undefined;
            this._type = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._fieldPriority.internalValue = value.fieldPriority;
            this._type = value.type;
        }
    }

    // field_priority - computed: true, optional: true, required: false
    private _fieldPriority = new FieldPriorityDedupeStrategyConfigurationPropertyOutputReference(this, "field_priority");
    public get fieldPriority() {
        return this._fieldPriority;
    }
    public putFieldPriority(value: FieldPriorityDedupeStrategyConfigurationProperty) {
        this._fieldPriority.internalValue = value;
    }
    public resetFieldPriority() {
        this._fieldPriority.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get fieldPriorityInput() {
        return this._fieldPriority.internalValue;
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
export interface DatasetOptionsProperty {
    /**
    * The option to perform deduplication on data records sharing same primary key values.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#dedupe_records CcDataIntegrationFlow#dedupe_records}
    */
    readonly dedupeRecords?: boolean | cdktn.IResolvable;
    /**
    * The deduplication strategy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#dedupe_strategy CcDataIntegrationFlow#dedupe_strategy}
    */
    readonly dedupeStrategy?: DedupeStrategyProperty;
    /**
    * The load type.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#load_type CcDataIntegrationFlow#load_type}
    */
    readonly loadType?: string;
}
export class DatasetOptionsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DatasetOptionsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._dedupeRecords !== undefined) {
            hasAnyValues = true;
            internalValueResult.dedupeRecords = this._dedupeRecords;
        }
        if (this._dedupeStrategy?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.dedupeStrategy = this._dedupeStrategy?.internalValue;
        }
        if (this._loadType !== undefined) {
            hasAnyValues = true;
            internalValueResult.loadType = this._loadType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DatasetOptionsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._dedupeRecords = undefined;
            this._dedupeStrategy.internalValue = undefined;
            this._loadType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._dedupeRecords = value.dedupeRecords;
            this._dedupeStrategy.internalValue = value.dedupeStrategy;
            this._loadType = value.loadType;
        }
    }

    // dedupe_records - computed: true, optional: true, required: false
    private _dedupeRecords?: boolean | cdktn.IResolvable; 
    public get dedupeRecords() {
        return this.getBooleanAttribute('dedupe_records');
    }
    public set dedupeRecords(value: boolean | cdktn.IResolvable) {
        this._dedupeRecords = value;
    }
    public resetDedupeRecords() {
        this._dedupeRecords = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dedupeRecordsInput() {
        return this._dedupeRecords;
    }

    // dedupe_strategy - computed: true, optional: true, required: false
    private _dedupeStrategy = new DedupeStrategyPropertyOutputReference(this, "dedupe_strategy");
    public get dedupeStrategy() {
        return this._dedupeStrategy;
    }
    public putDedupeStrategy(value: DedupeStrategyProperty) {
        this._dedupeStrategy.internalValue = value;
    }
    public resetDedupeStrategy() {
        this._dedupeStrategy.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dedupeStrategyInput() {
        return this._dedupeStrategy.internalValue;
    }

    // load_type - computed: true, optional: true, required: false
    private _loadType?: string; 
    public get loadType() {
        return this.getStringAttribute('load_type');
    }
    public set loadType(value: string) {
        this._loadType = value;
    }
    public resetLoadType() {
        this._loadType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get loadTypeInput() {
        return this._loadType;
    }
}
export interface DatasetSourceConfigurationProperty {
    /**
    * The ARN of the dataset.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#dataset_identifier CcDataIntegrationFlow#dataset_identifier}
    */
    readonly datasetIdentifier?: string;
    /**
    * The dataset options.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#options CcDataIntegrationFlow#options}
    */
    readonly options?: DatasetOptionsProperty;
}
export class DatasetSourceConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DatasetSourceConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._datasetIdentifier !== undefined) {
            hasAnyValues = true;
            internalValueResult.datasetIdentifier = this._datasetIdentifier;
        }
        if (this._options?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.options = this._options?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DatasetSourceConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._datasetIdentifier = undefined;
            this._options.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._datasetIdentifier = value.datasetIdentifier;
            this._options.internalValue = value.options;
        }
    }

    // dataset_identifier - computed: true, optional: true, required: false
    private _datasetIdentifier?: string; 
    public get datasetIdentifier() {
        return this.getStringAttribute('dataset_identifier');
    }
    public set datasetIdentifier(value: string) {
        this._datasetIdentifier = value;
    }
    public resetDatasetIdentifier() {
        this._datasetIdentifier = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get datasetIdentifierInput() {
        return this._datasetIdentifier;
    }

    // options - computed: true, optional: true, required: false
    private _options = new DatasetOptionsPropertyOutputReference(this, "options");
    public get options() {
        return this._options;
    }
    public putOptions(value: DatasetOptionsProperty) {
        this._options.internalValue = value;
    }
    public resetOptions() {
        this._options.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get optionsInput() {
        return this._options.internalValue;
    }
}
export interface S3OptionsProperty {
    /**
    * The file type.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#file_type CcDataIntegrationFlow#file_type}
    */
    readonly fileType?: string;
}
export class S3OptionsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): S3OptionsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._fileType !== undefined) {
            hasAnyValues = true;
            internalValueResult.fileType = this._fileType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: S3OptionsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._fileType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._fileType = value.fileType;
        }
    }

    // file_type - computed: true, optional: true, required: false
    private _fileType?: string; 
    public get fileType() {
        return this.getStringAttribute('file_type');
    }
    public set fileType(value: string) {
        this._fileType = value;
    }
    public resetFileType() {
        this._fileType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get fileTypeInput() {
        return this._fileType;
    }
}
export interface S3SourceConfigurationProperty {
    /**
    * The S3 bucket name.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#bucket_name CcDataIntegrationFlow#bucket_name}
    */
    readonly bucketName?: string;
    /**
    * The Amazon S3 options.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#options CcDataIntegrationFlow#options}
    */
    readonly options?: S3OptionsProperty;
    /**
    * The S3 prefix.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#prefix CcDataIntegrationFlow#prefix}
    */
    readonly prefix?: string;
}
export class S3SourceConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): S3SourceConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketName !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketName = this._bucketName;
        }
        if (this._options?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.options = this._options?.internalValue;
        }
        if (this._prefix !== undefined) {
            hasAnyValues = true;
            internalValueResult.prefix = this._prefix;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: S3SourceConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketName = undefined;
            this._options.internalValue = undefined;
            this._prefix = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketName = value.bucketName;
            this._options.internalValue = value.options;
            this._prefix = value.prefix;
        }
    }

    // bucket_name - computed: true, optional: true, required: false
    private _bucketName?: string; 
    public get bucketName() {
        return this.getStringAttribute('bucket_name');
    }
    public set bucketName(value: string) {
        this._bucketName = value;
    }
    public resetBucketName() {
        this._bucketName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get bucketNameInput() {
        return this._bucketName;
    }

    // options - computed: true, optional: true, required: false
    private _options = new S3OptionsPropertyOutputReference(this, "options");
    public get options() {
        return this._options;
    }
    public putOptions(value: S3OptionsProperty) {
        this._options.internalValue = value;
    }
    public resetOptions() {
        this._options.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get optionsInput() {
        return this._options.internalValue;
    }

    // prefix - computed: true, optional: true, required: false
    private _prefix?: string; 
    public get prefix() {
        return this.getStringAttribute('prefix');
    }
    public set prefix(value: string) {
        this._prefix = value;
    }
    public resetPrefix() {
        this._prefix = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get prefixInput() {
        return this._prefix;
    }
}
export interface DataIntegrationFlowSourceProperty {
    /**
    * The dataset source configuration parameters.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#dataset_source CcDataIntegrationFlow#dataset_source}
    */
    readonly datasetSource?: DatasetSourceConfigurationProperty;
    /**
    * The S3 source configuration parameters.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#s3_source CcDataIntegrationFlow#s3_source}
    */
    readonly s3Source?: S3SourceConfigurationProperty;
    /**
    * The source name that can be used as table alias in SQL transformation query.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#source_name CcDataIntegrationFlow#source_name}
    */
    readonly sourceName: string;
    /**
    * The source type.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#source_type CcDataIntegrationFlow#source_type}
    */
    readonly sourceType: string;
}
export class DataIntegrationFlowSourcePropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): DataIntegrationFlowSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._datasetSource?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.datasetSource = this._datasetSource?.internalValue;
        }
        if (this._s3Source?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3Source = this._s3Source?.internalValue;
        }
        if (this._sourceName !== undefined) {
            hasAnyValues = true;
            internalValueResult.sourceName = this._sourceName;
        }
        if (this._sourceType !== undefined) {
            hasAnyValues = true;
            internalValueResult.sourceType = this._sourceType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DataIntegrationFlowSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._datasetSource.internalValue = undefined;
            this._s3Source.internalValue = undefined;
            this._sourceName = undefined;
            this._sourceType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._datasetSource.internalValue = value.datasetSource;
            this._s3Source.internalValue = value.s3Source;
            this._sourceName = value.sourceName;
            this._sourceType = value.sourceType;
        }
    }

    // dataset_source - computed: true, optional: true, required: false
    private _datasetSource = new DatasetSourceConfigurationPropertyOutputReference(this, "dataset_source");
    public get datasetSource() {
        return this._datasetSource;
    }
    public putDatasetSource(value: DatasetSourceConfigurationProperty) {
        this._datasetSource.internalValue = value;
    }
    public resetDatasetSource() {
        this._datasetSource.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get datasetSourceInput() {
        return this._datasetSource.internalValue;
    }

    // s3_source - computed: true, optional: true, required: false
    private _s3Source = new S3SourceConfigurationPropertyOutputReference(this, "s3_source");
    public get s3Source() {
        return this._s3Source;
    }
    public putS3Source(value: S3SourceConfigurationProperty) {
        this._s3Source.internalValue = value;
    }
    public resetS3Source() {
        this._s3Source.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3SourceInput() {
        return this._s3Source.internalValue;
    }

    // source_name - computed: false, optional: false, required: true
    private _sourceName?: string; 
    public get sourceName() {
        return this.getStringAttribute('source_name');
    }
    public set sourceName(value: string) {
        this._sourceName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceNameInput() {
        return this._sourceName;
    }

    // source_type - computed: false, optional: false, required: true
    private _sourceType?: string; 
    public get sourceType() {
        return this.getStringAttribute('source_type');
    }
    public set sourceType(value: string) {
        this._sourceType = value;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceTypeInput() {
        return this._sourceType;
    }
}

export class DataIntegrationFlowSourcePropertyList extends cdktn.ComplexList {
    public internalValue? : DataIntegrationFlowSourceProperty[] | cdktn.IResolvable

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
    public get(index: number): DataIntegrationFlowSourcePropertyOutputReference {
        return new DataIntegrationFlowSourcePropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface TagProperty {
    /**
    * The key name of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#key CcDataIntegrationFlow#key}
    */
    readonly key?: string;
    /**
    * The value for the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#value CcDataIntegrationFlow#value}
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
export interface FieldsProperty {
    /**
    * The name of the deduplication field.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#name CcDataIntegrationFlow#name}
    */
    readonly name?: string;
    /**
    * The sort order.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#sort_order CcDataIntegrationFlow#sort_order}
    */
    readonly sortOrder?: string;
}
export class FieldsPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): FieldsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._name !== undefined) {
            hasAnyValues = true;
            internalValueResult.name = this._name;
        }
        if (this._sortOrder !== undefined) {
            hasAnyValues = true;
            internalValueResult.sortOrder = this._sortOrder;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: FieldsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._name = undefined;
            this._sortOrder = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._name = value.name;
            this._sortOrder = value.sortOrder;
        }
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

    // sort_order - computed: true, optional: true, required: false
    private _sortOrder?: string; 
    public get sortOrder() {
        return this.getStringAttribute('sort_order');
    }
    public set sortOrder(value: string) {
        this._sortOrder = value;
    }
    public resetSortOrder() {
        this._sortOrder = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sortOrderInput() {
        return this._sortOrder;
    }
}

export class FieldsPropertyList extends cdktn.ComplexList {
    public internalValue? : FieldsProperty[] | cdktn.IResolvable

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
    public get(index: number): FieldsPropertyOutputReference {
        return new FieldsPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface FieldPriorityProperty {
    /**
    * The list of field names and their sort order for deduplication.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#fields CcDataIntegrationFlow#fields}
    */
    readonly fields?: FieldsProperty[] | cdktn.IResolvable;
}
export class FieldPriorityPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): FieldPriorityProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._fields?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.fields = this._fields?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: FieldPriorityProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._fields.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._fields.internalValue = value.fields;
        }
    }

    // fields - computed: true, optional: true, required: false
    private _fields = new FieldsPropertyList(this, "fields", false);
    public get fields() {
        return this._fields;
    }
    public putFields(value: FieldsProperty[] | cdktn.IResolvable) {
        this._fields.internalValue = value;
    }
    public resetFields() {
        this._fields.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get fieldsInput() {
        return this._fields.internalValue;
    }
}
export interface TargetDatasetTargetOptionsDedupeStrategyProperty {
    /**
    * The field priority deduplication strategy configuration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#field_priority CcDataIntegrationFlow#field_priority}
    */
    readonly fieldPriority?: FieldPriorityProperty;
    /**
    * The deduplication strategy type.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#type CcDataIntegrationFlow#type}
    */
    readonly type?: string;
}
export class TargetDatasetTargetOptionsDedupeStrategyPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TargetDatasetTargetOptionsDedupeStrategyProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._fieldPriority?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.fieldPriority = this._fieldPriority?.internalValue;
        }
        if (this._type !== undefined) {
            hasAnyValues = true;
            internalValueResult.type = this._type;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TargetDatasetTargetOptionsDedupeStrategyProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._fieldPriority.internalValue = undefined;
            this._type = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._fieldPriority.internalValue = value.fieldPriority;
            this._type = value.type;
        }
    }

    // field_priority - computed: true, optional: true, required: false
    private _fieldPriority = new FieldPriorityPropertyOutputReference(this, "field_priority");
    public get fieldPriority() {
        return this._fieldPriority;
    }
    public putFieldPriority(value: FieldPriorityProperty) {
        this._fieldPriority.internalValue = value;
    }
    public resetFieldPriority() {
        this._fieldPriority.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get fieldPriorityInput() {
        return this._fieldPriority.internalValue;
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
export interface OptionsProperty {
    /**
    * The option to perform deduplication on data records sharing same primary key values.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#dedupe_records CcDataIntegrationFlow#dedupe_records}
    */
    readonly dedupeRecords?: boolean | cdktn.IResolvable;
    /**
    * The deduplication strategy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#dedupe_strategy CcDataIntegrationFlow#dedupe_strategy}
    */
    readonly dedupeStrategy?: TargetDatasetTargetOptionsDedupeStrategyProperty;
    /**
    * The load type.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#load_type CcDataIntegrationFlow#load_type}
    */
    readonly loadType?: string;
}
export class OptionsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): OptionsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._dedupeRecords !== undefined) {
            hasAnyValues = true;
            internalValueResult.dedupeRecords = this._dedupeRecords;
        }
        if (this._dedupeStrategy?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.dedupeStrategy = this._dedupeStrategy?.internalValue;
        }
        if (this._loadType !== undefined) {
            hasAnyValues = true;
            internalValueResult.loadType = this._loadType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: OptionsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._dedupeRecords = undefined;
            this._dedupeStrategy.internalValue = undefined;
            this._loadType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._dedupeRecords = value.dedupeRecords;
            this._dedupeStrategy.internalValue = value.dedupeStrategy;
            this._loadType = value.loadType;
        }
    }

    // dedupe_records - computed: true, optional: true, required: false
    private _dedupeRecords?: boolean | cdktn.IResolvable; 
    public get dedupeRecords() {
        return this.getBooleanAttribute('dedupe_records');
    }
    public set dedupeRecords(value: boolean | cdktn.IResolvable) {
        this._dedupeRecords = value;
    }
    public resetDedupeRecords() {
        this._dedupeRecords = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dedupeRecordsInput() {
        return this._dedupeRecords;
    }

    // dedupe_strategy - computed: true, optional: true, required: false
    private _dedupeStrategy = new TargetDatasetTargetOptionsDedupeStrategyPropertyOutputReference(this, "dedupe_strategy");
    public get dedupeStrategy() {
        return this._dedupeStrategy;
    }
    public putDedupeStrategy(value: TargetDatasetTargetOptionsDedupeStrategyProperty) {
        this._dedupeStrategy.internalValue = value;
    }
    public resetDedupeStrategy() {
        this._dedupeStrategy.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dedupeStrategyInput() {
        return this._dedupeStrategy.internalValue;
    }

    // load_type - computed: true, optional: true, required: false
    private _loadType?: string; 
    public get loadType() {
        return this.getStringAttribute('load_type');
    }
    public set loadType(value: string) {
        this._loadType = value;
    }
    public resetLoadType() {
        this._loadType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get loadTypeInput() {
        return this._loadType;
    }
}
export interface DatasetTargetConfigurationProperty {
    /**
    * The dataset ARN.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#dataset_identifier CcDataIntegrationFlow#dataset_identifier}
    */
    readonly datasetIdentifier?: string;
    /**
    * The dataset options.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#options CcDataIntegrationFlow#options}
    */
    readonly options?: OptionsProperty;
}
export class DatasetTargetConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DatasetTargetConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._datasetIdentifier !== undefined) {
            hasAnyValues = true;
            internalValueResult.datasetIdentifier = this._datasetIdentifier;
        }
        if (this._options?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.options = this._options?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DatasetTargetConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._datasetIdentifier = undefined;
            this._options.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._datasetIdentifier = value.datasetIdentifier;
            this._options.internalValue = value.options;
        }
    }

    // dataset_identifier - computed: true, optional: true, required: false
    private _datasetIdentifier?: string; 
    public get datasetIdentifier() {
        return this.getStringAttribute('dataset_identifier');
    }
    public set datasetIdentifier(value: string) {
        this._datasetIdentifier = value;
    }
    public resetDatasetIdentifier() {
        this._datasetIdentifier = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get datasetIdentifierInput() {
        return this._datasetIdentifier;
    }

    // options - computed: true, optional: true, required: false
    private _options = new OptionsPropertyOutputReference(this, "options");
    public get options() {
        return this._options;
    }
    public putOptions(value: OptionsProperty) {
        this._options.internalValue = value;
    }
    public resetOptions() {
        this._options.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get optionsInput() {
        return this._options.internalValue;
    }
}
export interface DataIntegrationFlowTargetProperty {
    /**
    * The dataset target configuration parameters.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#dataset_target CcDataIntegrationFlow#dataset_target}
    */
    readonly datasetTarget?: DatasetTargetConfigurationProperty;
    /**
    * The target type.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#target_type CcDataIntegrationFlow#target_type}
    */
    readonly targetType: string;
}
export class DataIntegrationFlowTargetPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DataIntegrationFlowTargetProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._datasetTarget?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.datasetTarget = this._datasetTarget?.internalValue;
        }
        if (this._targetType !== undefined) {
            hasAnyValues = true;
            internalValueResult.targetType = this._targetType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DataIntegrationFlowTargetProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._datasetTarget.internalValue = undefined;
            this._targetType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._datasetTarget.internalValue = value.datasetTarget;
            this._targetType = value.targetType;
        }
    }

    // dataset_target - computed: true, optional: true, required: false
    private _datasetTarget = new DatasetTargetConfigurationPropertyOutputReference(this, "dataset_target");
    public get datasetTarget() {
        return this._datasetTarget;
    }
    public putDatasetTarget(value: DatasetTargetConfigurationProperty) {
        this._datasetTarget.internalValue = value;
    }
    public resetDatasetTarget() {
        this._datasetTarget.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get datasetTargetInput() {
        return this._datasetTarget.internalValue;
    }

    // target_type - computed: false, optional: false, required: true
    private _targetType?: string; 
    public get targetType() {
        return this.getStringAttribute('target_type');
    }
    public set targetType(value: string) {
        this._targetType = value;
    }
    // Temporarily expose input value. Use with caution.
    public get targetTypeInput() {
        return this._targetType;
    }
}
export interface SqlTransformationConfigurationProperty {
    /**
    * The transformation SQL query body based on SparkSQL.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#query CcDataIntegrationFlow#query}
    */
    readonly query?: string;
}
export class SqlTransformationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SqlTransformationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._query !== undefined) {
            hasAnyValues = true;
            internalValueResult.query = this._query;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SqlTransformationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._query = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._query = value.query;
        }
    }

    // query - computed: true, optional: true, required: false
    private _query?: string; 
    public get query() {
        return this.getStringAttribute('query');
    }
    public set query(value: string) {
        this._query = value;
    }
    public resetQuery() {
        this._query = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get queryInput() {
        return this._query;
    }
}
export interface DataIntegrationFlowTransformationProperty {
    /**
    * The SQL transformation configuration parameters.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#sql_transformation CcDataIntegrationFlow#sql_transformation}
    */
    readonly sqlTransformation?: SqlTransformationConfigurationProperty;
    /**
    * The transformation type.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/scn_data_integration_flow#transformation_type CcDataIntegrationFlow#transformation_type}
    */
    readonly transformationType: string;
}
export class DataIntegrationFlowTransformationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DataIntegrationFlowTransformationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._sqlTransformation?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.sqlTransformation = this._sqlTransformation?.internalValue;
        }
        if (this._transformationType !== undefined) {
            hasAnyValues = true;
            internalValueResult.transformationType = this._transformationType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DataIntegrationFlowTransformationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._sqlTransformation.internalValue = undefined;
            this._transformationType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._sqlTransformation.internalValue = value.sqlTransformation;
            this._transformationType = value.transformationType;
        }
    }

    // sql_transformation - computed: true, optional: true, required: false
    private _sqlTransformation = new SqlTransformationConfigurationPropertyOutputReference(this, "sql_transformation");
    public get sqlTransformation() {
        return this._sqlTransformation;
    }
    public putSqlTransformation(value: SqlTransformationConfigurationProperty) {
        this._sqlTransformation.internalValue = value;
    }
    public resetSqlTransformation() {
        this._sqlTransformation.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sqlTransformationInput() {
        return this._sqlTransformation.internalValue;
    }

    // transformation_type - computed: false, optional: false, required: true
    private _transformationType?: string; 
    public get transformationType() {
        return this.getStringAttribute('transformation_type');
    }
    public set transformationType(value: string) {
        this._transformationType = value;
    }
    // Temporarily expose input value. Use with caution.
    public get transformationTypeInput() {
        return this._transformationType;
    }
}
}

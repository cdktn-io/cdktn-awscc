// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcDatasetProps extends cdktn.TerraformMetaArguments {
    /**
    * The configuration for the dataset.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#dataset_config CcDataset#dataset_config}
    */
    readonly datasetConfig?: CcDataset.DatasetConfigProperty;
    /**
    * A description about the dataset, and its functionality.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#dataset_description CcDataset#dataset_description}
    */
    readonly datasetDescription?: string;
    /**
    * The name of the dataset.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#dataset_name CcDataset#dataset_name}
    */
    readonly datasetName: string;
    /**
    * The data source for the dataset.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#dataset_source CcDataset#dataset_source}
    */
    readonly datasetSource?: CcDataset.DatasetSourceProperty;
    /**
    * The type of the dataset.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#dataset_type CcDataset#dataset_type}
    */
    readonly datasetType?: string;
    /**
    * An array of key-value pairs to apply to this resource.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#tags CcDataset#tags}
    */
    readonly tags?: CcDataset.TagProperty[] | cdktn.IResolvable;
    /**
    * The name of the workspace associated with the dataset.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#workspace_name CcDataset#workspace_name}
    */
    readonly workspaceName?: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset awscc_iotsitewise_dataset}
*/
export class CcDataset extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_iotsitewise_dataset";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcDataset resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcDataset to import
    * @param importFromId The id of the existing CcDataset that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcDataset to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_iotsitewise_dataset", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::IoTSiteWise::Dataset",l:[
        {DatasetConfig:"@1",DatasetDescription:1,DatasetName:1,DatasetSource:"@3",DatasetType:1,Tags:"(@6)",WorkspaceName:1},
        {Session:"@2"},
        {SessionEndTime:1,SessionStartTime:1},
        {SourceDetail:"@4",SourceFormat:1,SourceType:1},
        {Kendra:"@5"},
        {KnowledgeBaseArn:1,RoleArn:1},
        {Key:1,Value:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcDataset { return cfnRuntime.fromCfn(CcDataset, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset awscc_iotsitewise_dataset} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcDatasetProps
    */
    public constructor(scope: Construct, id: string, config: CcDatasetProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_iotsitewise_dataset',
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
    public _hydrate(config: CcDatasetProps) {
        if (config.datasetConfig !== undefined) { this._datasetConfig.internalValue = config.datasetConfig; }
        if (config.datasetDescription !== undefined) { this._datasetDescription = config.datasetDescription; }
        if (config.datasetName !== undefined) { this._datasetName = config.datasetName; }
        if (config.datasetSource !== undefined) { this._datasetSource.internalValue = config.datasetSource; }
        if (config.datasetType !== undefined) { this._datasetType = config.datasetType; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
        if (config.workspaceName !== undefined) { this._workspaceName = config.workspaceName; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // dataset_arn - computed: true, optional: false, required: false
    public get datasetArn() {
        return this.getStringAttribute('dataset_arn');
    }

    // dataset_config - computed: true, optional: true, required: false
    private _datasetConfig = new CcDataset.DatasetConfigPropertyOutputReference(this, "dataset_config");
    public get datasetConfig() {
        return this._datasetConfig;
    }
    public putDatasetConfig(value: CcDataset.DatasetConfigProperty) {
        this._datasetConfig.internalValue = value;
    }
    public resetDatasetConfig() {
        this._datasetConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get datasetConfigInput() {
        return this._datasetConfig.internalValue;
    }

    // dataset_description - computed: true, optional: true, required: false
    private _datasetDescription?: string; 
    public get datasetDescription() {
        return this.getStringAttribute('dataset_description');
    }
    public set datasetDescription(value: string) {
        this._datasetDescription = value;
    }
    public resetDatasetDescription() {
        this._datasetDescription = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get datasetDescriptionInput() {
        return this._datasetDescription;
    }

    // dataset_id - computed: true, optional: false, required: false
    public get datasetId() {
        return this.getStringAttribute('dataset_id');
    }

    // dataset_name - computed: false, optional: false, required: true
    private _datasetName?: string; 
    public get datasetName() {
        return this.getStringAttribute('dataset_name');
    }
    public set datasetName(value: string) {
        this._datasetName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get datasetNameInput() {
        return this._datasetName;
    }

    // dataset_source - computed: true, optional: true, required: false
    private _datasetSource = new CcDataset.DatasetSourcePropertyOutputReference(this, "dataset_source");
    public get datasetSource() {
        return this._datasetSource;
    }
    public putDatasetSource(value: CcDataset.DatasetSourceProperty) {
        this._datasetSource.internalValue = value;
    }
    public resetDatasetSource() {
        this._datasetSource.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get datasetSourceInput() {
        return this._datasetSource.internalValue;
    }

    // dataset_type - computed: true, optional: true, required: false
    private _datasetType?: string; 
    public get datasetType() {
        return this.getStringAttribute('dataset_type');
    }
    public set datasetType(value: string) {
        this._datasetType = value;
    }
    public resetDatasetType() {
        this._datasetType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get datasetTypeInput() {
        return this._datasetType;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcDataset.TagPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcDataset.TagProperty[] | cdktn.IResolvable) {
        this._tags.internalValue = value;
    }
    public resetTags() {
        this._tags.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags.internalValue;
    }

    // workspace_name - computed: true, optional: true, required: false
    private _workspaceName?: string; 
    public get workspaceName() {
        return this.getStringAttribute('workspace_name');
    }
    public set workspaceName(value: string) {
        this._workspaceName = value;
    }
    public resetWorkspaceName() {
        this._workspaceName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get workspaceNameInput() {
        return this._workspaceName;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            dataset_config: ccDatasetDatasetConfigPropertyToTerraform(this._datasetConfig.internalValue),
            dataset_description: cdktn.stringToTerraform(this._datasetDescription),
            dataset_name: cdktn.stringToTerraform(this._datasetName),
            dataset_source: ccDatasetDatasetSourcePropertyToTerraform(this._datasetSource.internalValue),
            dataset_type: cdktn.stringToTerraform(this._datasetType),
            tags: cdktn.listMapper(ccDatasetTagPropertyToTerraform, false)(this._tags.internalValue),
            workspace_name: cdktn.stringToTerraform(this._workspaceName),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            dataset_config: {
                value: ccDatasetDatasetConfigPropertyToHclTerraform(this._datasetConfig.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcDataset.DatasetConfigProperty",
            },
            dataset_description: {
                value: cdktn.stringToHclTerraform(this._datasetDescription),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            dataset_name: {
                value: cdktn.stringToHclTerraform(this._datasetName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            dataset_source: {
                value: ccDatasetDatasetSourcePropertyToHclTerraform(this._datasetSource.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcDataset.DatasetSourceProperty",
            },
            dataset_type: {
                value: cdktn.stringToHclTerraform(this._datasetType),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            tags: {
                value: cdktn.listMapperHcl(ccDatasetTagPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcDataset.TagPropertyList",
            },
            workspace_name: {
                value: cdktn.stringToHclTerraform(this._workspaceName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccDatasetSessionConfigPropertyToTerraform(struct?: CcDataset.SessionConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        session_end_time: cdktn.stringToTerraform(struct!.sessionEndTime),
        session_start_time: cdktn.stringToTerraform(struct!.sessionStartTime),
    }
}


export function ccDatasetSessionConfigPropertyToHclTerraform(struct?: CcDataset.SessionConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        session_end_time: {
            value: cdktn.stringToHclTerraform(struct!.sessionEndTime),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        session_start_time: {
            value: cdktn.stringToHclTerraform(struct!.sessionStartTime),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDatasetDatasetConfigPropertyToTerraform(struct?: CcDataset.DatasetConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        session: ccDatasetSessionConfigPropertyToTerraform(struct!.session),
    }
}


export function ccDatasetDatasetConfigPropertyToHclTerraform(struct?: CcDataset.DatasetConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        session: {
            value: ccDatasetSessionConfigPropertyToHclTerraform(struct!.session),
            isBlock: true,
            type: "struct",
            storageClassType: "SessionConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDatasetKendraSourceDetailPropertyToTerraform(struct?: CcDataset.KendraSourceDetailProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        knowledge_base_arn: cdktn.stringToTerraform(struct!.knowledgeBaseArn),
        role_arn: cdktn.stringToTerraform(struct!.roleArn),
    }
}


export function ccDatasetKendraSourceDetailPropertyToHclTerraform(struct?: CcDataset.KendraSourceDetailProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        knowledge_base_arn: {
            value: cdktn.stringToHclTerraform(struct!.knowledgeBaseArn),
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
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDatasetSourceDetailPropertyToTerraform(struct?: CcDataset.SourceDetailProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        kendra: ccDatasetKendraSourceDetailPropertyToTerraform(struct!.kendra),
    }
}


export function ccDatasetSourceDetailPropertyToHclTerraform(struct?: CcDataset.SourceDetailProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        kendra: {
            value: ccDatasetKendraSourceDetailPropertyToHclTerraform(struct!.kendra),
            isBlock: true,
            type: "struct",
            storageClassType: "KendraSourceDetailProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDatasetDatasetSourcePropertyToTerraform(struct?: CcDataset.DatasetSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        source_detail: ccDatasetSourceDetailPropertyToTerraform(struct!.sourceDetail),
        source_format: cdktn.stringToTerraform(struct!.sourceFormat),
        source_type: cdktn.stringToTerraform(struct!.sourceType),
    }
}


export function ccDatasetDatasetSourcePropertyToHclTerraform(struct?: CcDataset.DatasetSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        source_detail: {
            value: ccDatasetSourceDetailPropertyToHclTerraform(struct!.sourceDetail),
            isBlock: true,
            type: "struct",
            storageClassType: "SourceDetailProperty",
        },
        source_format: {
            value: cdktn.stringToHclTerraform(struct!.sourceFormat),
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


export function ccDatasetTagPropertyToTerraform(struct?: CcDataset.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccDatasetTagPropertyToHclTerraform(struct?: CcDataset.TagProperty | cdktn.IResolvable): any {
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


export namespace CcDataset {
export interface SessionConfigProperty {
    /**
    * The end time of the session as an ISO 8601 UTC instant, for example 2024-12-31T23:59:59Z.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#session_end_time CcDataset#session_end_time}
    */
    readonly sessionEndTime?: string;
    /**
    * The start time of the session as an ISO 8601 UTC instant, for example 2024-01-01T00:00:00Z.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#session_start_time CcDataset#session_start_time}
    */
    readonly sessionStartTime?: string;
}
export class SessionConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SessionConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._sessionEndTime !== undefined) {
            hasAnyValues = true;
            internalValueResult.sessionEndTime = this._sessionEndTime;
        }
        if (this._sessionStartTime !== undefined) {
            hasAnyValues = true;
            internalValueResult.sessionStartTime = this._sessionStartTime;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SessionConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._sessionEndTime = undefined;
            this._sessionStartTime = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._sessionEndTime = value.sessionEndTime;
            this._sessionStartTime = value.sessionStartTime;
        }
    }

    // session_end_time - computed: true, optional: true, required: false
    private _sessionEndTime?: string; 
    public get sessionEndTime() {
        return this.getStringAttribute('session_end_time');
    }
    public set sessionEndTime(value: string) {
        this._sessionEndTime = value;
    }
    public resetSessionEndTime() {
        this._sessionEndTime = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sessionEndTimeInput() {
        return this._sessionEndTime;
    }

    // session_start_time - computed: true, optional: true, required: false
    private _sessionStartTime?: string; 
    public get sessionStartTime() {
        return this.getStringAttribute('session_start_time');
    }
    public set sessionStartTime(value: string) {
        this._sessionStartTime = value;
    }
    public resetSessionStartTime() {
        this._sessionStartTime = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sessionStartTimeInput() {
        return this._sessionStartTime;
    }
}
export interface DatasetConfigProperty {
    /**
    * The session configuration for a SESSION dataset.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#session CcDataset#session}
    */
    readonly session?: SessionConfigProperty;
}
export class DatasetConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DatasetConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._session?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.session = this._session?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DatasetConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._session.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._session.internalValue = value.session;
        }
    }

    // session - computed: true, optional: true, required: false
    private _session = new SessionConfigPropertyOutputReference(this, "session");
    public get session() {
        return this._session;
    }
    public putSession(value: SessionConfigProperty) {
        this._session.internalValue = value;
    }
    public resetSession() {
        this._session.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sessionInput() {
        return this._session.internalValue;
    }
}
export interface KendraSourceDetailProperty {
    /**
    * The knowledgeBaseArn details for the Kendra dataset source.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#knowledge_base_arn CcDataset#knowledge_base_arn}
    */
    readonly knowledgeBaseArn?: string;
    /**
    * The roleARN details for the Kendra dataset source.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#role_arn CcDataset#role_arn}
    */
    readonly roleArn?: string;
}
export class KendraSourceDetailPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): KendraSourceDetailProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._knowledgeBaseArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.knowledgeBaseArn = this._knowledgeBaseArn;
        }
        if (this._roleArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.roleArn = this._roleArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: KendraSourceDetailProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._knowledgeBaseArn = undefined;
            this._roleArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._knowledgeBaseArn = value.knowledgeBaseArn;
            this._roleArn = value.roleArn;
        }
    }

    // knowledge_base_arn - computed: true, optional: true, required: false
    private _knowledgeBaseArn?: string; 
    public get knowledgeBaseArn() {
        return this.getStringAttribute('knowledge_base_arn');
    }
    public set knowledgeBaseArn(value: string) {
        this._knowledgeBaseArn = value;
    }
    public resetKnowledgeBaseArn() {
        this._knowledgeBaseArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get knowledgeBaseArnInput() {
        return this._knowledgeBaseArn;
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
}
export interface SourceDetailProperty {
    /**
    * Contains details about the Kendra dataset source.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#kendra CcDataset#kendra}
    */
    readonly kendra?: KendraSourceDetailProperty;
}
export class SourceDetailPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SourceDetailProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._kendra?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.kendra = this._kendra?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SourceDetailProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._kendra.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._kendra.internalValue = value.kendra;
        }
    }

    // kendra - computed: true, optional: true, required: false
    private _kendra = new KendraSourceDetailPropertyOutputReference(this, "kendra");
    public get kendra() {
        return this._kendra;
    }
    public putKendra(value: KendraSourceDetailProperty) {
        this._kendra.internalValue = value;
    }
    public resetKendra() {
        this._kendra.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get kendraInput() {
        return this._kendra.internalValue;
    }
}
export interface DatasetSourceProperty {
    /**
    * The details of the dataset source associated with the dataset.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#source_detail CcDataset#source_detail}
    */
    readonly sourceDetail?: SourceDetailProperty;
    /**
    * The format of the dataset source associated with the dataset.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#source_format CcDataset#source_format}
    */
    readonly sourceFormat?: string;
    /**
    * The type of data source for the dataset.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#source_type CcDataset#source_type}
    */
    readonly sourceType?: string;
}
export class DatasetSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DatasetSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._sourceDetail?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.sourceDetail = this._sourceDetail?.internalValue;
        }
        if (this._sourceFormat !== undefined) {
            hasAnyValues = true;
            internalValueResult.sourceFormat = this._sourceFormat;
        }
        if (this._sourceType !== undefined) {
            hasAnyValues = true;
            internalValueResult.sourceType = this._sourceType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DatasetSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._sourceDetail.internalValue = undefined;
            this._sourceFormat = undefined;
            this._sourceType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._sourceDetail.internalValue = value.sourceDetail;
            this._sourceFormat = value.sourceFormat;
            this._sourceType = value.sourceType;
        }
    }

    // source_detail - computed: true, optional: true, required: false
    private _sourceDetail = new SourceDetailPropertyOutputReference(this, "source_detail");
    public get sourceDetail() {
        return this._sourceDetail;
    }
    public putSourceDetail(value: SourceDetailProperty) {
        this._sourceDetail.internalValue = value;
    }
    public resetSourceDetail() {
        this._sourceDetail.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceDetailInput() {
        return this._sourceDetail.internalValue;
    }

    // source_format - computed: true, optional: true, required: false
    private _sourceFormat?: string; 
    public get sourceFormat() {
        return this.getStringAttribute('source_format');
    }
    public set sourceFormat(value: string) {
        this._sourceFormat = value;
    }
    public resetSourceFormat() {
        this._sourceFormat = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceFormatInput() {
        return this._sourceFormat;
    }

    // source_type - computed: true, optional: true, required: false
    private _sourceType?: string; 
    public get sourceType() {
        return this.getStringAttribute('source_type');
    }
    public set sourceType(value: string) {
        this._sourceType = value;
    }
    public resetSourceType() {
        this._sourceType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceTypeInput() {
        return this._sourceType;
    }
}
export interface TagProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#key CcDataset#key}
    */
    readonly key?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iotsitewise_dataset#value CcDataset#value}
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

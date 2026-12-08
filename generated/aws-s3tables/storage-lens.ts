// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcStorageLensProps extends cdktn.TerraformMetaArguments {
    /**
    * The advanced metrics categories enabled for the Storage Lens configuration. An empty list enables free metrics only.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#advanced_metrics_categories CcStorageLens#advanced_metrics_categories}
    */
    readonly advancedMetricsCategories: string[];
    /**
    * Specifies the AWS Organization for an organization-level Storage Lens configuration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#aws_org CcStorageLens#aws_org}
    */
    readonly awsOrg?: CcStorageLens.AwsOrgProperty;
    /**
    * Specifies where Storage Lens metrics are exported.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#data_export CcStorageLens#data_export}
    */
    readonly dataExport?: CcStorageLens.DataExportProperty;
    /**
    * Specifies a set of table buckets and regions that scope the Storage Lens configuration. Include and Exclude cannot both be set.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#exclude CcStorageLens#exclude}
    */
    readonly exclude?: CcStorageLens.ExcludeProperty;
    /**
    * Specifies a set of table buckets and regions that scope the Storage Lens configuration. Include and Exclude cannot both be set.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#include CcStorageLens#include}
    */
    readonly include?: CcStorageLens.IncludeProperty;
    /**
    * Indicates whether the Storage Lens configuration is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled CcStorageLens#is_enabled}
    */
    readonly isEnabled: boolean | cdktn.IResolvable;
    /**
    * The customer-provided identifier of the Storage Lens configuration. Unique within the account and region.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#storage_lens_configuration_id CcStorageLens#storage_lens_configuration_id}
    */
    readonly storageLensConfigurationId: string;
    /**
    * User tags (key-value pairs) to associate with the Storage Lens configuration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#tags CcStorageLens#tags}
    */
    readonly tags?: CcStorageLens.TagsProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens awscc_s3tables_storage_lens}
*/
export class CcStorageLens extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_s3tables_storage_lens";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcStorageLens resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcStorageLens to import
    * @param importFromId The id of the existing CcStorageLens that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcStorageLens to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_s3tables_storage_lens", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcStorageLens { return cfnRuntime.fromCfn(CcStorageLens, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens awscc_s3tables_storage_lens} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcStorageLensProps
    */
    public constructor(scope: Construct, id: string, config: CcStorageLensProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_s3tables_storage_lens',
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
    public _hydrate(config: CcStorageLensProps) {
        if (config.advancedMetricsCategories !== undefined) { this._advancedMetricsCategories = config.advancedMetricsCategories; }
        if (config.awsOrg !== undefined) { this._awsOrg.internalValue = config.awsOrg; }
        if (config.dataExport !== undefined) { this._dataExport.internalValue = config.dataExport; }
        if (config.exclude !== undefined) { this._exclude.internalValue = config.exclude; }
        if (config.include !== undefined) { this._include.internalValue = config.include; }
        if (config.isEnabled !== undefined) { this._isEnabled = config.isEnabled; }
        if (config.storageLensConfigurationId !== undefined) { this._storageLensConfigurationId = config.storageLensConfigurationId; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // advanced_metrics_categories - computed: false, optional: false, required: true
    private _advancedMetricsCategories?: string[]; 
    public get advancedMetricsCategories() {
        return cdktn.Fn.tolist(this.getListAttribute('advanced_metrics_categories'));
    }
    public set advancedMetricsCategories(value: string[]) {
        this._advancedMetricsCategories = value;
    }
    // Temporarily expose input value. Use with caution.
    public get advancedMetricsCategoriesInput() {
        return this._advancedMetricsCategories;
    }

    // aws_org - computed: true, optional: true, required: false
    private _awsOrg = new CcStorageLens.AwsOrgPropertyOutputReference(this, "aws_org");
    public get awsOrg() {
        return this._awsOrg;
    }
    public putAwsOrg(value: CcStorageLens.AwsOrgProperty) {
        this._awsOrg.internalValue = value;
    }
    public resetAwsOrg() {
        this._awsOrg.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get awsOrgInput() {
        return this._awsOrg.internalValue;
    }

    // data_export - computed: true, optional: true, required: false
    private _dataExport = new CcStorageLens.DataExportPropertyOutputReference(this, "data_export");
    public get dataExport() {
        return this._dataExport;
    }
    public putDataExport(value: CcStorageLens.DataExportProperty) {
        this._dataExport.internalValue = value;
    }
    public resetDataExport() {
        this._dataExport.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataExportInput() {
        return this._dataExport.internalValue;
    }

    // exclude - computed: true, optional: true, required: false
    private _exclude = new CcStorageLens.ExcludePropertyOutputReference(this, "exclude");
    public get exclude() {
        return this._exclude;
    }
    public putExclude(value: CcStorageLens.ExcludeProperty) {
        this._exclude.internalValue = value;
    }
    public resetExclude() {
        this._exclude.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get excludeInput() {
        return this._exclude.internalValue;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // include - computed: true, optional: true, required: false
    private _include = new CcStorageLens.IncludePropertyOutputReference(this, "include");
    public get include() {
        return this._include;
    }
    public putInclude(value: CcStorageLens.IncludeProperty) {
        this._include.internalValue = value;
    }
    public resetInclude() {
        this._include.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get includeInput() {
        return this._include.internalValue;
    }

    // is_enabled - computed: false, optional: false, required: true
    private _isEnabled?: boolean | cdktn.IResolvable; 
    public get isEnabled() {
        return this.getBooleanAttribute('is_enabled');
    }
    public set isEnabled(value: boolean | cdktn.IResolvable) {
        this._isEnabled = value;
    }
    // Temporarily expose input value. Use with caution.
    public get isEnabledInput() {
        return this._isEnabled;
    }

    // storage_lens_arn - computed: true, optional: false, required: false
    public get storageLensArn() {
        return this.getStringAttribute('storage_lens_arn');
    }

    // storage_lens_configuration_id - computed: false, optional: false, required: true
    private _storageLensConfigurationId?: string; 
    public get storageLensConfigurationId() {
        return this.getStringAttribute('storage_lens_configuration_id');
    }
    public set storageLensConfigurationId(value: string) {
        this._storageLensConfigurationId = value;
    }
    // Temporarily expose input value. Use with caution.
    public get storageLensConfigurationIdInput() {
        return this._storageLensConfigurationId;
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcStorageLens.TagsPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcStorageLens.TagsProperty[] | cdktn.IResolvable) {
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
            advanced_metrics_categories: cdktn.listMapper(cdktn.stringToTerraform, false)(this._advancedMetricsCategories),
            aws_org: ccStorageLensAwsOrgPropertyToTerraform(this._awsOrg.internalValue),
            data_export: ccStorageLensDataExportPropertyToTerraform(this._dataExport.internalValue),
            exclude: ccStorageLensExcludePropertyToTerraform(this._exclude.internalValue),
            include: ccStorageLensIncludePropertyToTerraform(this._include.internalValue),
            is_enabled: cdktn.booleanToTerraform(this._isEnabled),
            storage_lens_configuration_id: cdktn.stringToTerraform(this._storageLensConfigurationId),
            tags: cdktn.listMapper(ccStorageLensTagsPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            advanced_metrics_categories: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._advancedMetricsCategories),
                isBlock: false,
                type: "set",
                storageClassType: "stringList",
            },
            aws_org: {
                value: ccStorageLensAwsOrgPropertyToHclTerraform(this._awsOrg.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcStorageLens.AwsOrgProperty",
            },
            data_export: {
                value: ccStorageLensDataExportPropertyToHclTerraform(this._dataExport.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcStorageLens.DataExportProperty",
            },
            exclude: {
                value: ccStorageLensExcludePropertyToHclTerraform(this._exclude.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcStorageLens.ExcludeProperty",
            },
            include: {
                value: ccStorageLensIncludePropertyToHclTerraform(this._include.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcStorageLens.IncludeProperty",
            },
            is_enabled: {
                value: cdktn.booleanToHclTerraform(this._isEnabled),
                isBlock: false,
                type: "simple",
                storageClassType: "boolean",
            },
            storage_lens_configuration_id: {
                value: cdktn.stringToHclTerraform(this._storageLensConfigurationId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            tags: {
                value: cdktn.listMapperHcl(ccStorageLensTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcStorageLens.TagsPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccStorageLensAwsOrgPropertyToTerraform(struct?: CcStorageLens.AwsOrgProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        arn: cdktn.stringToTerraform(struct!.arn),
    }
}


export function ccStorageLensAwsOrgPropertyToHclTerraform(struct?: CcStorageLens.AwsOrgProperty | cdktn.IResolvable): any {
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
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccStorageLensCloudwatchMetricsPropertyToTerraform(struct?: CcStorageLens.CloudwatchMetricsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        is_enabled: cdktn.booleanToTerraform(struct!.isEnabled),
    }
}


export function ccStorageLensCloudwatchMetricsPropertyToHclTerraform(struct?: CcStorageLens.CloudwatchMetricsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        is_enabled: {
            value: cdktn.booleanToHclTerraform(struct!.isEnabled),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccStorageLensDataExportS3BucketDestinationEncryptionPropertyToTerraform(struct?: CcStorageLens.DataExportS3BucketDestinationEncryptionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        kms_key_arn: cdktn.stringToTerraform(struct!.kmsKeyArn),
        sse_algorithm: cdktn.stringToTerraform(struct!.sseAlgorithm),
    }
}


export function ccStorageLensDataExportS3BucketDestinationEncryptionPropertyToHclTerraform(struct?: CcStorageLens.DataExportS3BucketDestinationEncryptionProperty | cdktn.IResolvable): any {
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
        sse_algorithm: {
            value: cdktn.stringToHclTerraform(struct!.sseAlgorithm),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccStorageLensS3BucketDestinationPropertyToTerraform(struct?: CcStorageLens.S3BucketDestinationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        account_id: cdktn.stringToTerraform(struct!.accountId),
        arn: cdktn.stringToTerraform(struct!.arn),
        encryption: ccStorageLensDataExportS3BucketDestinationEncryptionPropertyToTerraform(struct!.encryption),
        format: cdktn.stringToTerraform(struct!.format),
        output_schema_version: cdktn.stringToTerraform(struct!.outputSchemaVersion),
        prefix: cdktn.stringToTerraform(struct!.prefix),
    }
}


export function ccStorageLensS3BucketDestinationPropertyToHclTerraform(struct?: CcStorageLens.S3BucketDestinationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        account_id: {
            value: cdktn.stringToHclTerraform(struct!.accountId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        arn: {
            value: cdktn.stringToHclTerraform(struct!.arn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        encryption: {
            value: ccStorageLensDataExportS3BucketDestinationEncryptionPropertyToHclTerraform(struct!.encryption),
            isBlock: true,
            type: "struct",
            storageClassType: "DataExportS3BucketDestinationEncryptionProperty",
        },
        format: {
            value: cdktn.stringToHclTerraform(struct!.format),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        output_schema_version: {
            value: cdktn.stringToHclTerraform(struct!.outputSchemaVersion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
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


export function ccStorageLensDataExportStorageLensTableDestinationEncryptionPropertyToTerraform(struct?: CcStorageLens.DataExportStorageLensTableDestinationEncryptionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        kms_key_arn: cdktn.stringToTerraform(struct!.kmsKeyArn),
        sse_algorithm: cdktn.stringToTerraform(struct!.sseAlgorithm),
    }
}


export function ccStorageLensDataExportStorageLensTableDestinationEncryptionPropertyToHclTerraform(struct?: CcStorageLens.DataExportStorageLensTableDestinationEncryptionProperty | cdktn.IResolvable): any {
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
        sse_algorithm: {
            value: cdktn.stringToHclTerraform(struct!.sseAlgorithm),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccStorageLensStorageLensTableDestinationPropertyToTerraform(struct?: CcStorageLens.StorageLensTableDestinationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        encryption: ccStorageLensDataExportStorageLensTableDestinationEncryptionPropertyToTerraform(struct!.encryption),
        is_enabled: cdktn.booleanToTerraform(struct!.isEnabled),
    }
}


export function ccStorageLensStorageLensTableDestinationPropertyToHclTerraform(struct?: CcStorageLens.StorageLensTableDestinationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        encryption: {
            value: ccStorageLensDataExportStorageLensTableDestinationEncryptionPropertyToHclTerraform(struct!.encryption),
            isBlock: true,
            type: "struct",
            storageClassType: "DataExportStorageLensTableDestinationEncryptionProperty",
        },
        is_enabled: {
            value: cdktn.booleanToHclTerraform(struct!.isEnabled),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccStorageLensDataExportPropertyToTerraform(struct?: CcStorageLens.DataExportProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cloudwatch_metrics: ccStorageLensCloudwatchMetricsPropertyToTerraform(struct!.cloudwatchMetrics),
        s3_bucket_destination: ccStorageLensS3BucketDestinationPropertyToTerraform(struct!.s3BucketDestination),
        storage_lens_table_destination: ccStorageLensStorageLensTableDestinationPropertyToTerraform(struct!.storageLensTableDestination),
    }
}


export function ccStorageLensDataExportPropertyToHclTerraform(struct?: CcStorageLens.DataExportProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cloudwatch_metrics: {
            value: ccStorageLensCloudwatchMetricsPropertyToHclTerraform(struct!.cloudwatchMetrics),
            isBlock: true,
            type: "struct",
            storageClassType: "CloudwatchMetricsProperty",
        },
        s3_bucket_destination: {
            value: ccStorageLensS3BucketDestinationPropertyToHclTerraform(struct!.s3BucketDestination),
            isBlock: true,
            type: "struct",
            storageClassType: "S3BucketDestinationProperty",
        },
        storage_lens_table_destination: {
            value: ccStorageLensStorageLensTableDestinationPropertyToHclTerraform(struct!.storageLensTableDestination),
            isBlock: true,
            type: "struct",
            storageClassType: "StorageLensTableDestinationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccStorageLensExcludePropertyToTerraform(struct?: CcStorageLens.ExcludeProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        regions: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.regions),
        table_buckets: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.tableBuckets),
    }
}


export function ccStorageLensExcludePropertyToHclTerraform(struct?: CcStorageLens.ExcludeProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        regions: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.regions),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
        table_buckets: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.tableBuckets),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccStorageLensIncludePropertyToTerraform(struct?: CcStorageLens.IncludeProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        regions: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.regions),
        table_buckets: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.tableBuckets),
    }
}


export function ccStorageLensIncludePropertyToHclTerraform(struct?: CcStorageLens.IncludeProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        regions: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.regions),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
        table_buckets: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.tableBuckets),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccStorageLensTagsPropertyToTerraform(struct?: CcStorageLens.TagsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccStorageLensTagsPropertyToHclTerraform(struct?: CcStorageLens.TagsProperty | cdktn.IResolvable): any {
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


export namespace CcStorageLens {
export interface AwsOrgProperty {
    /**
    * The ARN of the AWS Organization.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#arn CcStorageLens#arn}
    */
    readonly arn?: string;
}
export class AwsOrgPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AwsOrgProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._arn !== undefined) {
            hasAnyValues = true;
            internalValueResult.arn = this._arn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AwsOrgProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._arn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._arn = value.arn;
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
}
export interface CloudwatchMetricsProperty {
    /**
    * Indicates whether CloudWatch publishing is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled CcStorageLens#is_enabled}
    */
    readonly isEnabled?: boolean | cdktn.IResolvable;
}
export class CloudwatchMetricsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): CloudwatchMetricsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._isEnabled !== undefined) {
            hasAnyValues = true;
            internalValueResult.isEnabled = this._isEnabled;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CloudwatchMetricsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._isEnabled = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._isEnabled = value.isEnabled;
        }
    }

    // is_enabled - computed: true, optional: true, required: false
    private _isEnabled?: boolean | cdktn.IResolvable; 
    public get isEnabled() {
        return this.getBooleanAttribute('is_enabled');
    }
    public set isEnabled(value: boolean | cdktn.IResolvable) {
        this._isEnabled = value;
    }
    public resetIsEnabled() {
        this._isEnabled = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get isEnabledInput() {
        return this._isEnabled;
    }
}
export interface DataExportS3BucketDestinationEncryptionProperty {
    /**
    * ARN of the KMS key to use for encryption
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#kms_key_arn CcStorageLens#kms_key_arn}
    */
    readonly kmsKeyArn?: string;
    /**
    * Server-side encryption algorithm
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#sse_algorithm CcStorageLens#sse_algorithm}
    */
    readonly sseAlgorithm?: string;
}
export class DataExportS3BucketDestinationEncryptionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DataExportS3BucketDestinationEncryptionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._kmsKeyArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.kmsKeyArn = this._kmsKeyArn;
        }
        if (this._sseAlgorithm !== undefined) {
            hasAnyValues = true;
            internalValueResult.sseAlgorithm = this._sseAlgorithm;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DataExportS3BucketDestinationEncryptionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._kmsKeyArn = undefined;
            this._sseAlgorithm = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._kmsKeyArn = value.kmsKeyArn;
            this._sseAlgorithm = value.sseAlgorithm;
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

    // sse_algorithm - computed: true, optional: true, required: false
    private _sseAlgorithm?: string; 
    public get sseAlgorithm() {
        return this.getStringAttribute('sse_algorithm');
    }
    public set sseAlgorithm(value: string) {
        this._sseAlgorithm = value;
    }
    public resetSseAlgorithm() {
        this._sseAlgorithm = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sseAlgorithmInput() {
        return this._sseAlgorithm;
    }
}
export interface S3BucketDestinationProperty {
    /**
    * The AWS account ID that owns the destination bucket. Must match the account that owns the Storage Lens configuration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#account_id CcStorageLens#account_id}
    */
    readonly accountId?: string;
    /**
    * The ARN of the destination bucket.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#arn CcStorageLens#arn}
    */
    readonly arn?: string;
    /**
    * Specifies encryption settings for an export destination
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#encryption CcStorageLens#encryption}
    */
    readonly encryption?: DataExportS3BucketDestinationEncryptionProperty;
    /**
    * The export format.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#format CcStorageLens#format}
    */
    readonly format?: string;
    /**
    * The schema version of the export file.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#output_schema_version CcStorageLens#output_schema_version}
    */
    readonly outputSchemaVersion?: string;
    /**
    * The prefix under which the export is written.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#prefix CcStorageLens#prefix}
    */
    readonly prefix?: string;
}
export class S3BucketDestinationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): S3BucketDestinationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._accountId !== undefined) {
            hasAnyValues = true;
            internalValueResult.accountId = this._accountId;
        }
        if (this._arn !== undefined) {
            hasAnyValues = true;
            internalValueResult.arn = this._arn;
        }
        if (this._encryption?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.encryption = this._encryption?.internalValue;
        }
        if (this._format !== undefined) {
            hasAnyValues = true;
            internalValueResult.format = this._format;
        }
        if (this._outputSchemaVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.outputSchemaVersion = this._outputSchemaVersion;
        }
        if (this._prefix !== undefined) {
            hasAnyValues = true;
            internalValueResult.prefix = this._prefix;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: S3BucketDestinationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._accountId = undefined;
            this._arn = undefined;
            this._encryption.internalValue = undefined;
            this._format = undefined;
            this._outputSchemaVersion = undefined;
            this._prefix = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._accountId = value.accountId;
            this._arn = value.arn;
            this._encryption.internalValue = value.encryption;
            this._format = value.format;
            this._outputSchemaVersion = value.outputSchemaVersion;
            this._prefix = value.prefix;
        }
    }

    // account_id - computed: true, optional: true, required: false
    private _accountId?: string; 
    public get accountId() {
        return this.getStringAttribute('account_id');
    }
    public set accountId(value: string) {
        this._accountId = value;
    }
    public resetAccountId() {
        this._accountId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get accountIdInput() {
        return this._accountId;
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

    // encryption - computed: true, optional: true, required: false
    private _encryption = new DataExportS3BucketDestinationEncryptionPropertyOutputReference(this, "encryption");
    public get encryption() {
        return this._encryption;
    }
    public putEncryption(value: DataExportS3BucketDestinationEncryptionProperty) {
        this._encryption.internalValue = value;
    }
    public resetEncryption() {
        this._encryption.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get encryptionInput() {
        return this._encryption.internalValue;
    }

    // format - computed: true, optional: true, required: false
    private _format?: string; 
    public get format() {
        return this.getStringAttribute('format');
    }
    public set format(value: string) {
        this._format = value;
    }
    public resetFormat() {
        this._format = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get formatInput() {
        return this._format;
    }

    // output_schema_version - computed: true, optional: true, required: false
    private _outputSchemaVersion?: string; 
    public get outputSchemaVersion() {
        return this.getStringAttribute('output_schema_version');
    }
    public set outputSchemaVersion(value: string) {
        this._outputSchemaVersion = value;
    }
    public resetOutputSchemaVersion() {
        this._outputSchemaVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get outputSchemaVersionInput() {
        return this._outputSchemaVersion;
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
export interface DataExportStorageLensTableDestinationEncryptionProperty {
    /**
    * ARN of the KMS key to use for encryption
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#kms_key_arn CcStorageLens#kms_key_arn}
    */
    readonly kmsKeyArn?: string;
    /**
    * Server-side encryption algorithm
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#sse_algorithm CcStorageLens#sse_algorithm}
    */
    readonly sseAlgorithm?: string;
}
export class DataExportStorageLensTableDestinationEncryptionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DataExportStorageLensTableDestinationEncryptionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._kmsKeyArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.kmsKeyArn = this._kmsKeyArn;
        }
        if (this._sseAlgorithm !== undefined) {
            hasAnyValues = true;
            internalValueResult.sseAlgorithm = this._sseAlgorithm;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DataExportStorageLensTableDestinationEncryptionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._kmsKeyArn = undefined;
            this._sseAlgorithm = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._kmsKeyArn = value.kmsKeyArn;
            this._sseAlgorithm = value.sseAlgorithm;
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

    // sse_algorithm - computed: true, optional: true, required: false
    private _sseAlgorithm?: string; 
    public get sseAlgorithm() {
        return this.getStringAttribute('sse_algorithm');
    }
    public set sseAlgorithm(value: string) {
        this._sseAlgorithm = value;
    }
    public resetSseAlgorithm() {
        this._sseAlgorithm = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sseAlgorithmInput() {
        return this._sseAlgorithm;
    }
}
export interface StorageLensTableDestinationProperty {
    /**
    * Specifies encryption settings for an export destination
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#encryption CcStorageLens#encryption}
    */
    readonly encryption?: DataExportStorageLensTableDestinationEncryptionProperty;
    /**
    * Indicates whether the S3 Tables export is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#is_enabled CcStorageLens#is_enabled}
    */
    readonly isEnabled?: boolean | cdktn.IResolvable;
}
export class StorageLensTableDestinationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): StorageLensTableDestinationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._encryption?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.encryption = this._encryption?.internalValue;
        }
        if (this._isEnabled !== undefined) {
            hasAnyValues = true;
            internalValueResult.isEnabled = this._isEnabled;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: StorageLensTableDestinationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._encryption.internalValue = undefined;
            this._isEnabled = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._encryption.internalValue = value.encryption;
            this._isEnabled = value.isEnabled;
        }
    }

    // encryption - computed: true, optional: true, required: false
    private _encryption = new DataExportStorageLensTableDestinationEncryptionPropertyOutputReference(this, "encryption");
    public get encryption() {
        return this._encryption;
    }
    public putEncryption(value: DataExportStorageLensTableDestinationEncryptionProperty) {
        this._encryption.internalValue = value;
    }
    public resetEncryption() {
        this._encryption.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get encryptionInput() {
        return this._encryption.internalValue;
    }

    // is_enabled - computed: true, optional: true, required: false
    private _isEnabled?: boolean | cdktn.IResolvable; 
    public get isEnabled() {
        return this.getBooleanAttribute('is_enabled');
    }
    public set isEnabled(value: boolean | cdktn.IResolvable) {
        this._isEnabled = value;
    }
    public resetIsEnabled() {
        this._isEnabled = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get isEnabledInput() {
        return this._isEnabled;
    }
}
export interface DataExportProperty {
    /**
    * Specifies whether Storage Lens metrics are published to CloudWatch.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#cloudwatch_metrics CcStorageLens#cloudwatch_metrics}
    */
    readonly cloudwatchMetrics?: CloudwatchMetricsProperty;
    /**
    * Specifies the general purpose S3 bucket destination for the Storage Lens metrics export.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#s3_bucket_destination CcStorageLens#s3_bucket_destination}
    */
    readonly s3BucketDestination?: S3BucketDestinationProperty;
    /**
    * Specifies whether Storage Lens metrics are exported to S3 Tables in the account.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#storage_lens_table_destination CcStorageLens#storage_lens_table_destination}
    */
    readonly storageLensTableDestination?: StorageLensTableDestinationProperty;
}
export class DataExportPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DataExportProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cloudwatchMetrics?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.cloudwatchMetrics = this._cloudwatchMetrics?.internalValue;
        }
        if (this._s3BucketDestination?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3BucketDestination = this._s3BucketDestination?.internalValue;
        }
        if (this._storageLensTableDestination?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.storageLensTableDestination = this._storageLensTableDestination?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DataExportProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cloudwatchMetrics.internalValue = undefined;
            this._s3BucketDestination.internalValue = undefined;
            this._storageLensTableDestination.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cloudwatchMetrics.internalValue = value.cloudwatchMetrics;
            this._s3BucketDestination.internalValue = value.s3BucketDestination;
            this._storageLensTableDestination.internalValue = value.storageLensTableDestination;
        }
    }

    // cloudwatch_metrics - computed: true, optional: true, required: false
    private _cloudwatchMetrics = new CloudwatchMetricsPropertyOutputReference(this, "cloudwatch_metrics");
    public get cloudwatchMetrics() {
        return this._cloudwatchMetrics;
    }
    public putCloudwatchMetrics(value: CloudwatchMetricsProperty) {
        this._cloudwatchMetrics.internalValue = value;
    }
    public resetCloudwatchMetrics() {
        this._cloudwatchMetrics.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cloudwatchMetricsInput() {
        return this._cloudwatchMetrics.internalValue;
    }

    // s3_bucket_destination - computed: true, optional: true, required: false
    private _s3BucketDestination = new S3BucketDestinationPropertyOutputReference(this, "s3_bucket_destination");
    public get s3BucketDestination() {
        return this._s3BucketDestination;
    }
    public putS3BucketDestination(value: S3BucketDestinationProperty) {
        this._s3BucketDestination.internalValue = value;
    }
    public resetS3BucketDestination() {
        this._s3BucketDestination.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3BucketDestinationInput() {
        return this._s3BucketDestination.internalValue;
    }

    // storage_lens_table_destination - computed: true, optional: true, required: false
    private _storageLensTableDestination = new StorageLensTableDestinationPropertyOutputReference(this, "storage_lens_table_destination");
    public get storageLensTableDestination() {
        return this._storageLensTableDestination;
    }
    public putStorageLensTableDestination(value: StorageLensTableDestinationProperty) {
        this._storageLensTableDestination.internalValue = value;
    }
    public resetStorageLensTableDestination() {
        this._storageLensTableDestination.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get storageLensTableDestinationInput() {
        return this._storageLensTableDestination.internalValue;
    }
}
export interface ExcludeProperty {
    /**
    * The list of AWS Regions.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#regions CcStorageLens#regions}
    */
    readonly regions?: string[];
    /**
    * The list of table bucket ARNs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#table_buckets CcStorageLens#table_buckets}
    */
    readonly tableBuckets?: string[];
}
export class ExcludePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ExcludeProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._regions !== undefined) {
            hasAnyValues = true;
            internalValueResult.regions = this._regions;
        }
        if (this._tableBuckets !== undefined) {
            hasAnyValues = true;
            internalValueResult.tableBuckets = this._tableBuckets;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ExcludeProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._regions = undefined;
            this._tableBuckets = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._regions = value.regions;
            this._tableBuckets = value.tableBuckets;
        }
    }

    // regions - computed: true, optional: true, required: false
    private _regions?: string[]; 
    public get regions() {
        return cdktn.Fn.tolist(this.getListAttribute('regions'));
    }
    public set regions(value: string[]) {
        this._regions = value;
    }
    public resetRegions() {
        this._regions = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get regionsInput() {
        return this._regions;
    }

    // table_buckets - computed: true, optional: true, required: false
    private _tableBuckets?: string[]; 
    public get tableBuckets() {
        return cdktn.Fn.tolist(this.getListAttribute('table_buckets'));
    }
    public set tableBuckets(value: string[]) {
        this._tableBuckets = value;
    }
    public resetTableBuckets() {
        this._tableBuckets = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tableBucketsInput() {
        return this._tableBuckets;
    }
}
export interface IncludeProperty {
    /**
    * The list of AWS Regions.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#regions CcStorageLens#regions}
    */
    readonly regions?: string[];
    /**
    * The list of table bucket ARNs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#table_buckets CcStorageLens#table_buckets}
    */
    readonly tableBuckets?: string[];
}
export class IncludePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): IncludeProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._regions !== undefined) {
            hasAnyValues = true;
            internalValueResult.regions = this._regions;
        }
        if (this._tableBuckets !== undefined) {
            hasAnyValues = true;
            internalValueResult.tableBuckets = this._tableBuckets;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: IncludeProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._regions = undefined;
            this._tableBuckets = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._regions = value.regions;
            this._tableBuckets = value.tableBuckets;
        }
    }

    // regions - computed: true, optional: true, required: false
    private _regions?: string[]; 
    public get regions() {
        return cdktn.Fn.tolist(this.getListAttribute('regions'));
    }
    public set regions(value: string[]) {
        this._regions = value;
    }
    public resetRegions() {
        this._regions = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get regionsInput() {
        return this._regions;
    }

    // table_buckets - computed: true, optional: true, required: false
    private _tableBuckets?: string[]; 
    public get tableBuckets() {
        return cdktn.Fn.tolist(this.getListAttribute('table_buckets'));
    }
    public set tableBuckets(value: string[]) {
        this._tableBuckets = value;
    }
    public resetTableBuckets() {
        this._tableBuckets = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tableBucketsInput() {
        return this._tableBuckets;
    }
}
export interface TagsProperty {
    /**
    * Tag key must be between 1 to 128 characters in length. Tag key cannot start with 'aws:' and can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#key CcStorageLens#key}
    */
    readonly key?: string;
    /**
    * Tag value must be between 0 to 256 characters in length. Tag value can only contain alphanumeric characters, spaces, _, ., /, =, +, -, and @.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/s3tables_storage_lens#value CcStorageLens#value}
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

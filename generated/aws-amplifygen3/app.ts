// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcAppProps extends cdktn.TerraformMetaArguments {
    /**
    * The name of the app.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#app_name CcApp#app_name}
    */
    readonly appName: string;
    /**
    * The app's backend. An empty object adds a backend with default settings. Removing it deletes the backend and its data.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#backend CcApp#backend}
    */
    readonly backend?: CcApp.BackendProperty;
    /**
    * Configuration of the app's preview environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#preview_environment CcApp#preview_environment}
    */
    readonly previewEnvironment: CcApp.PreviewEnvironmentProperty;
    /**
    * Configuration of the app's production environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#production_environment CcApp#production_environment}
    */
    readonly productionEnvironment: CcApp.ProductionEnvironmentProperty;
    /**
    * The Git repository the app builds from. Specify exactly one source.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#source_config CcApp#source_config}
    */
    readonly sourceConfig?: CcApp.SourceConfigProperty;
    /**
    * Tags to apply to the resource.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#tags CcApp#tags}
    */
    readonly tags?: CcApp.TagsProperty[] | cdktn.IResolvable;
    /**
    * Web hosting settings for the app.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#web CcApp#web}
    */
    readonly web?: CcApp.WebProperty;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app awscc_amplifygen3_app}
*/
export class CcApp extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_amplifygen3_app";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcApp resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcApp to import
    * @param importFromId The id of the existing CcApp that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcApp to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_amplifygen3_app", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcApp { return cfnRuntime.fromCfn(CcApp, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app awscc_amplifygen3_app} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcAppProps
    */
    public constructor(scope: Construct, id: string, config: CcAppProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_amplifygen3_app',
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
    public _hydrate(config: CcAppProps) {
        if (config.appName !== undefined) { this._appName = config.appName; }
        if (config.backend !== undefined) { this._backend.internalValue = config.backend; }
        if (config.previewEnvironment !== undefined) { this._previewEnvironment.internalValue = config.previewEnvironment; }
        if (config.productionEnvironment !== undefined) { this._productionEnvironment.internalValue = config.productionEnvironment; }
        if (config.sourceConfig !== undefined) { this._sourceConfig.internalValue = config.sourceConfig; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
        if (config.web !== undefined) { this._web.internalValue = config.web; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // app_arn - computed: true, optional: false, required: false
    public get appArn() {
        return this.getStringAttribute('app_arn');
    }

    // app_name - computed: false, optional: false, required: true
    private _appName?: string; 
    public get appName() {
        return this.getStringAttribute('app_name');
    }
    public set appName(value: string) {
        this._appName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get appNameInput() {
        return this._appName;
    }

    // backend - computed: true, optional: true, required: false
    private _backend = new CcApp.BackendPropertyOutputReference(this, "backend");
    public get backend() {
        return this._backend;
    }
    public putBackend(value: CcApp.BackendProperty) {
        this._backend.internalValue = value;
    }
    public resetBackend() {
        this._backend.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get backendInput() {
        return this._backend.internalValue;
    }

    // created_at - computed: true, optional: false, required: false
    public get createdAt() {
        return this.getStringAttribute('created_at');
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // preview_environment - computed: false, optional: false, required: true
    private _previewEnvironment = new CcApp.PreviewEnvironmentPropertyOutputReference(this, "preview_environment");
    public get previewEnvironment() {
        return this._previewEnvironment;
    }
    public putPreviewEnvironment(value: CcApp.PreviewEnvironmentProperty) {
        this._previewEnvironment.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get previewEnvironmentInput() {
        return this._previewEnvironment.internalValue;
    }

    // production_environment - computed: false, optional: false, required: true
    private _productionEnvironment = new CcApp.ProductionEnvironmentPropertyOutputReference(this, "production_environment");
    public get productionEnvironment() {
        return this._productionEnvironment;
    }
    public putProductionEnvironment(value: CcApp.ProductionEnvironmentProperty) {
        this._productionEnvironment.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get productionEnvironmentInput() {
        return this._productionEnvironment.internalValue;
    }

    // source_config - computed: true, optional: true, required: false
    private _sourceConfig = new CcApp.SourceConfigPropertyOutputReference(this, "source_config");
    public get sourceConfig() {
        return this._sourceConfig;
    }
    public putSourceConfig(value: CcApp.SourceConfigProperty) {
        this._sourceConfig.internalValue = value;
    }
    public resetSourceConfig() {
        this._sourceConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceConfigInput() {
        return this._sourceConfig.internalValue;
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcApp.TagsPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcApp.TagsProperty[] | cdktn.IResolvable) {
        this._tags.internalValue = value;
    }
    public resetTags() {
        this._tags.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags.internalValue;
    }

    // web - computed: true, optional: true, required: false
    private _web = new CcApp.WebPropertyOutputReference(this, "web");
    public get web() {
        return this._web;
    }
    public putWeb(value: CcApp.WebProperty) {
        this._web.internalValue = value;
    }
    public resetWeb() {
        this._web.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get webInput() {
        return this._web.internalValue;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            app_name: cdktn.stringToTerraform(this._appName),
            backend: ccAppBackendPropertyToTerraform(this._backend.internalValue),
            preview_environment: ccAppPreviewEnvironmentPropertyToTerraform(this._previewEnvironment.internalValue),
            production_environment: ccAppProductionEnvironmentPropertyToTerraform(this._productionEnvironment.internalValue),
            source_config: ccAppSourceConfigPropertyToTerraform(this._sourceConfig.internalValue),
            tags: cdktn.listMapper(ccAppTagsPropertyToTerraform, false)(this._tags.internalValue),
            web: ccAppWebPropertyToTerraform(this._web.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            app_name: {
                value: cdktn.stringToHclTerraform(this._appName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            backend: {
                value: ccAppBackendPropertyToHclTerraform(this._backend.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcApp.BackendProperty",
            },
            preview_environment: {
                value: ccAppPreviewEnvironmentPropertyToHclTerraform(this._previewEnvironment.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcApp.PreviewEnvironmentProperty",
            },
            production_environment: {
                value: ccAppProductionEnvironmentPropertyToHclTerraform(this._productionEnvironment.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcApp.ProductionEnvironmentProperty",
            },
            source_config: {
                value: ccAppSourceConfigPropertyToHclTerraform(this._sourceConfig.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcApp.SourceConfigProperty",
            },
            tags: {
                value: cdktn.listMapperHcl(ccAppTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcApp.TagsPropertyList",
            },
            web: {
                value: ccAppWebPropertyToHclTerraform(this._web.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcApp.WebProperty",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccAppBackendPropertyToTerraform(struct?: CcApp.BackendProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        migrations_directory: cdktn.stringToTerraform(struct!.migrationsDirectory),
    }
}


export function ccAppBackendPropertyToHclTerraform(struct?: CcApp.BackendProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        migrations_directory: {
            value: cdktn.stringToHclTerraform(struct!.migrationsDirectory),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentBackendDatabasePropertyToTerraform(struct?: CcApp.PreviewEnvironmentBackendDatabaseProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        backup_retention_days: cdktn.numberToTerraform(struct!.backupRetentionDays),
        max_backend_capacity_units: cdktn.numberToTerraform(struct!.maxBackendCapacityUnits),
    }
}


export function ccAppPreviewEnvironmentBackendDatabasePropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentBackendDatabaseProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        backup_retention_days: {
            value: cdktn.numberToHclTerraform(struct!.backupRetentionDays),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        max_backend_capacity_units: {
            value: cdktn.numberToHclTerraform(struct!.maxBackendCapacityUnits),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigPropertyToTerraform(struct?: CcApp.PreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccAppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        sampling_rate: {
            value: cdktn.numberToHclTerraform(struct!.samplingRate),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        status: {
            value: cdktn.stringToHclTerraform(struct!.status),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigPropertyToTerraform(struct?: CcApp.PreviewEnvironmentBackendDatabaseLogConfigS3ConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_arn: cdktn.stringToTerraform(struct!.bucketArn),
        sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccAppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentBackendDatabaseLogConfigS3ConfigProperty | cdktn.IResolvable): any {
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
        sampling_rate: {
            value: cdktn.numberToHclTerraform(struct!.samplingRate),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        status: {
            value: cdktn.stringToHclTerraform(struct!.status),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentBackendDatabaseLogConfigPropertyToTerraform(struct?: CcApp.PreviewEnvironmentBackendDatabaseLogConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cloudwatch_logs_config: ccAppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigPropertyToTerraform(struct!.cloudwatchLogsConfig),
        s3_config: ccAppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigPropertyToTerraform(struct!.s3Config),
    }
}


export function ccAppPreviewEnvironmentBackendDatabaseLogConfigPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentBackendDatabaseLogConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cloudwatch_logs_config: {
            value: ccAppPreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigPropertyToHclTerraform(struct!.cloudwatchLogsConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigProperty",
        },
        s3_config: {
            value: ccAppPreviewEnvironmentBackendDatabaseLogConfigS3ConfigPropertyToHclTerraform(struct!.s3Config),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentBackendDatabaseLogConfigS3ConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentBackendPropertyToTerraform(struct?: CcApp.PreviewEnvironmentBackendProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        auth: cdktn.stringToTerraform(struct!.auth),
        database: ccAppPreviewEnvironmentBackendDatabasePropertyToTerraform(struct!.database),
        database_log_config: ccAppPreviewEnvironmentBackendDatabaseLogConfigPropertyToTerraform(struct!.databaseLogConfig),
    }
}


export function ccAppPreviewEnvironmentBackendPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentBackendProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        auth: {
            value: cdktn.stringToHclTerraform(struct!.auth),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        database: {
            value: ccAppPreviewEnvironmentBackendDatabasePropertyToHclTerraform(struct!.database),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentBackendDatabaseProperty",
        },
        database_log_config: {
            value: ccAppPreviewEnvironmentBackendDatabaseLogConfigPropertyToHclTerraform(struct!.databaseLogConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentBackendDatabaseLogConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentEnvironmentVariablesPropertyToTerraform(struct?: CcApp.PreviewEnvironmentEnvironmentVariablesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        comment: cdktn.stringToTerraform(struct!.comment),
        key: cdktn.stringToTerraform(struct!.key),
        scope: cdktn.stringToTerraform(struct!.scope),
        type: cdktn.stringToTerraform(struct!.type),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccAppPreviewEnvironmentEnvironmentVariablesPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentEnvironmentVariablesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        comment: {
            value: cdktn.stringToHclTerraform(struct!.comment),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        key: {
            value: cdktn.stringToHclTerraform(struct!.key),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        scope: {
            value: cdktn.stringToHclTerraform(struct!.scope),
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


export function ccAppPreviewEnvironmentGradualRolloutConfigPresetConfigPropertyToTerraform(struct?: CcApp.PreviewEnvironmentGradualRolloutConfigPresetConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        preset: cdktn.stringToTerraform(struct!.preset),
    }
}


export function ccAppPreviewEnvironmentGradualRolloutConfigPresetConfigPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentGradualRolloutConfigPresetConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        preset: {
            value: cdktn.stringToHclTerraform(struct!.preset),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentGradualRolloutConfigPropertyToTerraform(struct?: CcApp.PreviewEnvironmentGradualRolloutConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        preset_config: ccAppPreviewEnvironmentGradualRolloutConfigPresetConfigPropertyToTerraform(struct!.presetConfig),
    }
}


export function ccAppPreviewEnvironmentGradualRolloutConfigPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentGradualRolloutConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        preset_config: {
            value: ccAppPreviewEnvironmentGradualRolloutConfigPresetConfigPropertyToHclTerraform(struct!.presetConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentGradualRolloutConfigPresetConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentNetworkConfigPropertyToTerraform(struct?: CcApp.PreviewEnvironmentNetworkConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        build_network_connector_arn: cdktn.stringToTerraform(struct!.buildNetworkConnectorArn),
        compute_network_connector_arn: cdktn.stringToTerraform(struct!.computeNetworkConnectorArn),
    }
}


export function ccAppPreviewEnvironmentNetworkConfigPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentNetworkConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        build_network_connector_arn: {
            value: cdktn.stringToHclTerraform(struct!.buildNetworkConnectorArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        compute_network_connector_arn: {
            value: cdktn.stringToHclTerraform(struct!.computeNetworkConnectorArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentSourceConfigGitSourcePropertyToTerraform(struct?: CcApp.PreviewEnvironmentSourceConfigGitSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        branch_match_patterns: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.branchMatchPatterns),
        deployment_trigger_events: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.deploymentTriggerEvents),
    }
}


export function ccAppPreviewEnvironmentSourceConfigGitSourcePropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentSourceConfigGitSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        branch_match_patterns: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.branchMatchPatterns),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        deployment_trigger_events: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.deploymentTriggerEvents),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentSourceConfigPropertyToTerraform(struct?: CcApp.PreviewEnvironmentSourceConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        git_source: ccAppPreviewEnvironmentSourceConfigGitSourcePropertyToTerraform(struct!.gitSource),
    }
}


export function ccAppPreviewEnvironmentSourceConfigPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentSourceConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        git_source: {
            value: ccAppPreviewEnvironmentSourceConfigGitSourcePropertyToHclTerraform(struct!.gitSource),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentSourceConfigGitSourceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigPropertyToTerraform(struct?: CcApp.PreviewEnvironmentWafLogConfigsCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        log_group_arn: cdktn.stringToTerraform(struct!.logGroupArn),
        sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
        scope: cdktn.stringToTerraform(struct!.scope),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccAppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentWafLogConfigsCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        log_group_arn: {
            value: cdktn.stringToHclTerraform(struct!.logGroupArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        sampling_rate: {
            value: cdktn.numberToHclTerraform(struct!.samplingRate),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        scope: {
            value: cdktn.stringToHclTerraform(struct!.scope),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        status: {
            value: cdktn.stringToHclTerraform(struct!.status),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentWafLogConfigsS3ConfigPropertyToTerraform(struct?: CcApp.PreviewEnvironmentWafLogConfigsS3ConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_arn: cdktn.stringToTerraform(struct!.bucketArn),
        sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
        scope: cdktn.stringToTerraform(struct!.scope),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccAppPreviewEnvironmentWafLogConfigsS3ConfigPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentWafLogConfigsS3ConfigProperty | cdktn.IResolvable): any {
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
        sampling_rate: {
            value: cdktn.numberToHclTerraform(struct!.samplingRate),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        scope: {
            value: cdktn.stringToHclTerraform(struct!.scope),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        status: {
            value: cdktn.stringToHclTerraform(struct!.status),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentWafLogConfigsPropertyToTerraform(struct?: CcApp.PreviewEnvironmentWafLogConfigsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cloudwatch_logs_config: ccAppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigPropertyToTerraform(struct!.cloudwatchLogsConfig),
        s3_config: ccAppPreviewEnvironmentWafLogConfigsS3ConfigPropertyToTerraform(struct!.s3Config),
    }
}


export function ccAppPreviewEnvironmentWafLogConfigsPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentWafLogConfigsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cloudwatch_logs_config: {
            value: ccAppPreviewEnvironmentWafLogConfigsCloudwatchLogsConfigPropertyToHclTerraform(struct!.cloudwatchLogsConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentWafLogConfigsCloudwatchLogsConfigProperty",
        },
        s3_config: {
            value: ccAppPreviewEnvironmentWafLogConfigsS3ConfigPropertyToHclTerraform(struct!.s3Config),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentWafLogConfigsS3ConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigPropertyToTerraform(struct?: CcApp.PreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccAppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        sampling_rate: {
            value: cdktn.numberToHclTerraform(struct!.samplingRate),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        status: {
            value: cdktn.stringToHclTerraform(struct!.status),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentWebAccessLogConfigS3ConfigPropertyToTerraform(struct?: CcApp.PreviewEnvironmentWebAccessLogConfigS3ConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_arn: cdktn.stringToTerraform(struct!.bucketArn),
        sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccAppPreviewEnvironmentWebAccessLogConfigS3ConfigPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentWebAccessLogConfigS3ConfigProperty | cdktn.IResolvable): any {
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
        sampling_rate: {
            value: cdktn.numberToHclTerraform(struct!.samplingRate),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        status: {
            value: cdktn.stringToHclTerraform(struct!.status),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentWebAccessLogConfigPropertyToTerraform(struct?: CcApp.PreviewEnvironmentWebAccessLogConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cloudwatch_logs_config: ccAppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigPropertyToTerraform(struct!.cloudwatchLogsConfig),
        s3_config: ccAppPreviewEnvironmentWebAccessLogConfigS3ConfigPropertyToTerraform(struct!.s3Config),
    }
}


export function ccAppPreviewEnvironmentWebAccessLogConfigPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentWebAccessLogConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cloudwatch_logs_config: {
            value: ccAppPreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigPropertyToHclTerraform(struct!.cloudwatchLogsConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigProperty",
        },
        s3_config: {
            value: ccAppPreviewEnvironmentWebAccessLogConfigS3ConfigPropertyToHclTerraform(struct!.s3Config),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentWebAccessLogConfigS3ConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentWebEnvironmentAliasConfigPropertyToTerraform(struct?: CcApp.PreviewEnvironmentWebEnvironmentAliasConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        routing_mode: cdktn.stringToTerraform(struct!.routingMode),
    }
}


export function ccAppPreviewEnvironmentWebEnvironmentAliasConfigPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentWebEnvironmentAliasConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        routing_mode: {
            value: cdktn.stringToHclTerraform(struct!.routingMode),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentWebSkewProtectionConfigPropertyToTerraform(struct?: CcApp.PreviewEnvironmentWebSkewProtectionConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cookie_max_age_seconds: cdktn.numberToTerraform(struct!.cookieMaxAgeSeconds),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccAppPreviewEnvironmentWebSkewProtectionConfigPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentWebSkewProtectionConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cookie_max_age_seconds: {
            value: cdktn.numberToHclTerraform(struct!.cookieMaxAgeSeconds),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        status: {
            value: cdktn.stringToHclTerraform(struct!.status),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentWebPropertyToTerraform(struct?: CcApp.PreviewEnvironmentWebProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        access_log_config: ccAppPreviewEnvironmentWebAccessLogConfigPropertyToTerraform(struct!.accessLogConfig),
        environment_alias_config: ccAppPreviewEnvironmentWebEnvironmentAliasConfigPropertyToTerraform(struct!.environmentAliasConfig),
        skew_protection_config: ccAppPreviewEnvironmentWebSkewProtectionConfigPropertyToTerraform(struct!.skewProtectionConfig),
    }
}


export function ccAppPreviewEnvironmentWebPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentWebProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        access_log_config: {
            value: ccAppPreviewEnvironmentWebAccessLogConfigPropertyToHclTerraform(struct!.accessLogConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentWebAccessLogConfigProperty",
        },
        environment_alias_config: {
            value: ccAppPreviewEnvironmentWebEnvironmentAliasConfigPropertyToHclTerraform(struct!.environmentAliasConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentWebEnvironmentAliasConfigProperty",
        },
        skew_protection_config: {
            value: ccAppPreviewEnvironmentWebSkewProtectionConfigPropertyToHclTerraform(struct!.skewProtectionConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentWebSkewProtectionConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppPreviewEnvironmentPropertyToTerraform(struct?: CcApp.PreviewEnvironmentProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        backend: ccAppPreviewEnvironmentBackendPropertyToTerraform(struct!.backend),
        environment_role_arn: cdktn.stringToTerraform(struct!.environmentRoleArn),
        environment_role_permission_mode: cdktn.stringToTerraform(struct!.environmentRolePermissionMode),
        environment_variables: cdktn.listMapper(ccAppPreviewEnvironmentEnvironmentVariablesPropertyToTerraform, false)(struct!.environmentVariables),
        gradual_rollout_config: ccAppPreviewEnvironmentGradualRolloutConfigPropertyToTerraform(struct!.gradualRolloutConfig),
        network_config: ccAppPreviewEnvironmentNetworkConfigPropertyToTerraform(struct!.networkConfig),
        source_config: ccAppPreviewEnvironmentSourceConfigPropertyToTerraform(struct!.sourceConfig),
        waf_log_configs: cdktn.listMapper(ccAppPreviewEnvironmentWafLogConfigsPropertyToTerraform, false)(struct!.wafLogConfigs),
        web: ccAppPreviewEnvironmentWebPropertyToTerraform(struct!.web),
    }
}


export function ccAppPreviewEnvironmentPropertyToHclTerraform(struct?: CcApp.PreviewEnvironmentProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        backend: {
            value: ccAppPreviewEnvironmentBackendPropertyToHclTerraform(struct!.backend),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentBackendProperty",
        },
        environment_role_arn: {
            value: cdktn.stringToHclTerraform(struct!.environmentRoleArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        environment_role_permission_mode: {
            value: cdktn.stringToHclTerraform(struct!.environmentRolePermissionMode),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        environment_variables: {
            value: cdktn.listMapperHcl(ccAppPreviewEnvironmentEnvironmentVariablesPropertyToHclTerraform, false)(struct!.environmentVariables),
            isBlock: true,
            type: "list",
            storageClassType: "PreviewEnvironmentEnvironmentVariablesPropertyList",
        },
        gradual_rollout_config: {
            value: ccAppPreviewEnvironmentGradualRolloutConfigPropertyToHclTerraform(struct!.gradualRolloutConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentGradualRolloutConfigProperty",
        },
        network_config: {
            value: ccAppPreviewEnvironmentNetworkConfigPropertyToHclTerraform(struct!.networkConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentNetworkConfigProperty",
        },
        source_config: {
            value: ccAppPreviewEnvironmentSourceConfigPropertyToHclTerraform(struct!.sourceConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentSourceConfigProperty",
        },
        waf_log_configs: {
            value: cdktn.listMapperHcl(ccAppPreviewEnvironmentWafLogConfigsPropertyToHclTerraform, false)(struct!.wafLogConfigs),
            isBlock: true,
            type: "list",
            storageClassType: "PreviewEnvironmentWafLogConfigsPropertyList",
        },
        web: {
            value: ccAppPreviewEnvironmentWebPropertyToHclTerraform(struct!.web),
            isBlock: true,
            type: "struct",
            storageClassType: "PreviewEnvironmentWebProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentBackendDatabasePropertyToTerraform(struct?: CcApp.ProductionEnvironmentBackendDatabaseProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        backup_retention_days: cdktn.numberToTerraform(struct!.backupRetentionDays),
        max_backend_capacity_units: cdktn.numberToTerraform(struct!.maxBackendCapacityUnits),
    }
}


export function ccAppProductionEnvironmentBackendDatabasePropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentBackendDatabaseProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        backup_retention_days: {
            value: cdktn.numberToHclTerraform(struct!.backupRetentionDays),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        max_backend_capacity_units: {
            value: cdktn.numberToHclTerraform(struct!.maxBackendCapacityUnits),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigPropertyToTerraform(struct?: CcApp.ProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccAppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        sampling_rate: {
            value: cdktn.numberToHclTerraform(struct!.samplingRate),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        status: {
            value: cdktn.stringToHclTerraform(struct!.status),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentBackendDatabaseLogConfigS3ConfigPropertyToTerraform(struct?: CcApp.ProductionEnvironmentBackendDatabaseLogConfigS3ConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_arn: cdktn.stringToTerraform(struct!.bucketArn),
        sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccAppProductionEnvironmentBackendDatabaseLogConfigS3ConfigPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentBackendDatabaseLogConfigS3ConfigProperty | cdktn.IResolvable): any {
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
        sampling_rate: {
            value: cdktn.numberToHclTerraform(struct!.samplingRate),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        status: {
            value: cdktn.stringToHclTerraform(struct!.status),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentBackendDatabaseLogConfigPropertyToTerraform(struct?: CcApp.ProductionEnvironmentBackendDatabaseLogConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cloudwatch_logs_config: ccAppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigPropertyToTerraform(struct!.cloudwatchLogsConfig),
        s3_config: ccAppProductionEnvironmentBackendDatabaseLogConfigS3ConfigPropertyToTerraform(struct!.s3Config),
    }
}


export function ccAppProductionEnvironmentBackendDatabaseLogConfigPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentBackendDatabaseLogConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cloudwatch_logs_config: {
            value: ccAppProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigPropertyToHclTerraform(struct!.cloudwatchLogsConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigProperty",
        },
        s3_config: {
            value: ccAppProductionEnvironmentBackendDatabaseLogConfigS3ConfigPropertyToHclTerraform(struct!.s3Config),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentBackendDatabaseLogConfigS3ConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentBackendPropertyToTerraform(struct?: CcApp.ProductionEnvironmentBackendProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        auth: cdktn.stringToTerraform(struct!.auth),
        database: ccAppProductionEnvironmentBackendDatabasePropertyToTerraform(struct!.database),
        database_log_config: ccAppProductionEnvironmentBackendDatabaseLogConfigPropertyToTerraform(struct!.databaseLogConfig),
    }
}


export function ccAppProductionEnvironmentBackendPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentBackendProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        auth: {
            value: cdktn.stringToHclTerraform(struct!.auth),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        database: {
            value: ccAppProductionEnvironmentBackendDatabasePropertyToHclTerraform(struct!.database),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentBackendDatabaseProperty",
        },
        database_log_config: {
            value: ccAppProductionEnvironmentBackendDatabaseLogConfigPropertyToHclTerraform(struct!.databaseLogConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentBackendDatabaseLogConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentEnvironmentVariablesPropertyToTerraform(struct?: CcApp.ProductionEnvironmentEnvironmentVariablesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        comment: cdktn.stringToTerraform(struct!.comment),
        key: cdktn.stringToTerraform(struct!.key),
        scope: cdktn.stringToTerraform(struct!.scope),
        type: cdktn.stringToTerraform(struct!.type),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccAppProductionEnvironmentEnvironmentVariablesPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentEnvironmentVariablesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        comment: {
            value: cdktn.stringToHclTerraform(struct!.comment),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        key: {
            value: cdktn.stringToHclTerraform(struct!.key),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        scope: {
            value: cdktn.stringToHclTerraform(struct!.scope),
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


export function ccAppProductionEnvironmentGradualRolloutConfigPresetConfigPropertyToTerraform(struct?: CcApp.ProductionEnvironmentGradualRolloutConfigPresetConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        preset: cdktn.stringToTerraform(struct!.preset),
    }
}


export function ccAppProductionEnvironmentGradualRolloutConfigPresetConfigPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentGradualRolloutConfigPresetConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        preset: {
            value: cdktn.stringToHclTerraform(struct!.preset),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentGradualRolloutConfigPropertyToTerraform(struct?: CcApp.ProductionEnvironmentGradualRolloutConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        preset_config: ccAppProductionEnvironmentGradualRolloutConfigPresetConfigPropertyToTerraform(struct!.presetConfig),
    }
}


export function ccAppProductionEnvironmentGradualRolloutConfigPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentGradualRolloutConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        preset_config: {
            value: ccAppProductionEnvironmentGradualRolloutConfigPresetConfigPropertyToHclTerraform(struct!.presetConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentGradualRolloutConfigPresetConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentNetworkConfigPropertyToTerraform(struct?: CcApp.ProductionEnvironmentNetworkConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        build_network_connector_arn: cdktn.stringToTerraform(struct!.buildNetworkConnectorArn),
        compute_network_connector_arn: cdktn.stringToTerraform(struct!.computeNetworkConnectorArn),
    }
}


export function ccAppProductionEnvironmentNetworkConfigPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentNetworkConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        build_network_connector_arn: {
            value: cdktn.stringToHclTerraform(struct!.buildNetworkConnectorArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        compute_network_connector_arn: {
            value: cdktn.stringToHclTerraform(struct!.computeNetworkConnectorArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentSourceConfigGitSourcePropertyToTerraform(struct?: CcApp.ProductionEnvironmentSourceConfigGitSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        branch_match_patterns: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.branchMatchPatterns),
        deployment_trigger_events: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.deploymentTriggerEvents),
    }
}


export function ccAppProductionEnvironmentSourceConfigGitSourcePropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentSourceConfigGitSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        branch_match_patterns: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.branchMatchPatterns),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        deployment_trigger_events: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.deploymentTriggerEvents),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentSourceConfigPropertyToTerraform(struct?: CcApp.ProductionEnvironmentSourceConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        git_source: ccAppProductionEnvironmentSourceConfigGitSourcePropertyToTerraform(struct!.gitSource),
    }
}


export function ccAppProductionEnvironmentSourceConfigPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentSourceConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        git_source: {
            value: ccAppProductionEnvironmentSourceConfigGitSourcePropertyToHclTerraform(struct!.gitSource),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentSourceConfigGitSourceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigPropertyToTerraform(struct?: CcApp.ProductionEnvironmentWafLogConfigsCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        log_group_arn: cdktn.stringToTerraform(struct!.logGroupArn),
        sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
        scope: cdktn.stringToTerraform(struct!.scope),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccAppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentWafLogConfigsCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        log_group_arn: {
            value: cdktn.stringToHclTerraform(struct!.logGroupArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        sampling_rate: {
            value: cdktn.numberToHclTerraform(struct!.samplingRate),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        scope: {
            value: cdktn.stringToHclTerraform(struct!.scope),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        status: {
            value: cdktn.stringToHclTerraform(struct!.status),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentWafLogConfigsS3ConfigPropertyToTerraform(struct?: CcApp.ProductionEnvironmentWafLogConfigsS3ConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_arn: cdktn.stringToTerraform(struct!.bucketArn),
        sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
        scope: cdktn.stringToTerraform(struct!.scope),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccAppProductionEnvironmentWafLogConfigsS3ConfigPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentWafLogConfigsS3ConfigProperty | cdktn.IResolvable): any {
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
        sampling_rate: {
            value: cdktn.numberToHclTerraform(struct!.samplingRate),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        scope: {
            value: cdktn.stringToHclTerraform(struct!.scope),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        status: {
            value: cdktn.stringToHclTerraform(struct!.status),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentWafLogConfigsPropertyToTerraform(struct?: CcApp.ProductionEnvironmentWafLogConfigsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cloudwatch_logs_config: ccAppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigPropertyToTerraform(struct!.cloudwatchLogsConfig),
        s3_config: ccAppProductionEnvironmentWafLogConfigsS3ConfigPropertyToTerraform(struct!.s3Config),
    }
}


export function ccAppProductionEnvironmentWafLogConfigsPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentWafLogConfigsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cloudwatch_logs_config: {
            value: ccAppProductionEnvironmentWafLogConfigsCloudwatchLogsConfigPropertyToHclTerraform(struct!.cloudwatchLogsConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentWafLogConfigsCloudwatchLogsConfigProperty",
        },
        s3_config: {
            value: ccAppProductionEnvironmentWafLogConfigsS3ConfigPropertyToHclTerraform(struct!.s3Config),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentWafLogConfigsS3ConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigPropertyToTerraform(struct?: CcApp.ProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccAppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        sampling_rate: {
            value: cdktn.numberToHclTerraform(struct!.samplingRate),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        status: {
            value: cdktn.stringToHclTerraform(struct!.status),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentWebAccessLogConfigS3ConfigPropertyToTerraform(struct?: CcApp.ProductionEnvironmentWebAccessLogConfigS3ConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_arn: cdktn.stringToTerraform(struct!.bucketArn),
        sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccAppProductionEnvironmentWebAccessLogConfigS3ConfigPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentWebAccessLogConfigS3ConfigProperty | cdktn.IResolvable): any {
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
        sampling_rate: {
            value: cdktn.numberToHclTerraform(struct!.samplingRate),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        status: {
            value: cdktn.stringToHclTerraform(struct!.status),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentWebAccessLogConfigPropertyToTerraform(struct?: CcApp.ProductionEnvironmentWebAccessLogConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cloudwatch_logs_config: ccAppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigPropertyToTerraform(struct!.cloudwatchLogsConfig),
        s3_config: ccAppProductionEnvironmentWebAccessLogConfigS3ConfigPropertyToTerraform(struct!.s3Config),
    }
}


export function ccAppProductionEnvironmentWebAccessLogConfigPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentWebAccessLogConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cloudwatch_logs_config: {
            value: ccAppProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigPropertyToHclTerraform(struct!.cloudwatchLogsConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigProperty",
        },
        s3_config: {
            value: ccAppProductionEnvironmentWebAccessLogConfigS3ConfigPropertyToHclTerraform(struct!.s3Config),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentWebAccessLogConfigS3ConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentWebEnvironmentAliasConfigPropertyToTerraform(struct?: CcApp.ProductionEnvironmentWebEnvironmentAliasConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        routing_mode: cdktn.stringToTerraform(struct!.routingMode),
    }
}


export function ccAppProductionEnvironmentWebEnvironmentAliasConfigPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentWebEnvironmentAliasConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        routing_mode: {
            value: cdktn.stringToHclTerraform(struct!.routingMode),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentWebSkewProtectionConfigPropertyToTerraform(struct?: CcApp.ProductionEnvironmentWebSkewProtectionConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cookie_max_age_seconds: cdktn.numberToTerraform(struct!.cookieMaxAgeSeconds),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccAppProductionEnvironmentWebSkewProtectionConfigPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentWebSkewProtectionConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cookie_max_age_seconds: {
            value: cdktn.numberToHclTerraform(struct!.cookieMaxAgeSeconds),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        status: {
            value: cdktn.stringToHclTerraform(struct!.status),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentWebPropertyToTerraform(struct?: CcApp.ProductionEnvironmentWebProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        access_log_config: ccAppProductionEnvironmentWebAccessLogConfigPropertyToTerraform(struct!.accessLogConfig),
        environment_alias_config: ccAppProductionEnvironmentWebEnvironmentAliasConfigPropertyToTerraform(struct!.environmentAliasConfig),
        skew_protection_config: ccAppProductionEnvironmentWebSkewProtectionConfigPropertyToTerraform(struct!.skewProtectionConfig),
    }
}


export function ccAppProductionEnvironmentWebPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentWebProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        access_log_config: {
            value: ccAppProductionEnvironmentWebAccessLogConfigPropertyToHclTerraform(struct!.accessLogConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentWebAccessLogConfigProperty",
        },
        environment_alias_config: {
            value: ccAppProductionEnvironmentWebEnvironmentAliasConfigPropertyToHclTerraform(struct!.environmentAliasConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentWebEnvironmentAliasConfigProperty",
        },
        skew_protection_config: {
            value: ccAppProductionEnvironmentWebSkewProtectionConfigPropertyToHclTerraform(struct!.skewProtectionConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentWebSkewProtectionConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppProductionEnvironmentPropertyToTerraform(struct?: CcApp.ProductionEnvironmentProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        backend: ccAppProductionEnvironmentBackendPropertyToTerraform(struct!.backend),
        environment_role_arn: cdktn.stringToTerraform(struct!.environmentRoleArn),
        environment_role_permission_mode: cdktn.stringToTerraform(struct!.environmentRolePermissionMode),
        environment_variables: cdktn.listMapper(ccAppProductionEnvironmentEnvironmentVariablesPropertyToTerraform, false)(struct!.environmentVariables),
        gradual_rollout_config: ccAppProductionEnvironmentGradualRolloutConfigPropertyToTerraform(struct!.gradualRolloutConfig),
        network_config: ccAppProductionEnvironmentNetworkConfigPropertyToTerraform(struct!.networkConfig),
        source_config: ccAppProductionEnvironmentSourceConfigPropertyToTerraform(struct!.sourceConfig),
        waf_log_configs: cdktn.listMapper(ccAppProductionEnvironmentWafLogConfigsPropertyToTerraform, false)(struct!.wafLogConfigs),
        web: ccAppProductionEnvironmentWebPropertyToTerraform(struct!.web),
    }
}


export function ccAppProductionEnvironmentPropertyToHclTerraform(struct?: CcApp.ProductionEnvironmentProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        backend: {
            value: ccAppProductionEnvironmentBackendPropertyToHclTerraform(struct!.backend),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentBackendProperty",
        },
        environment_role_arn: {
            value: cdktn.stringToHclTerraform(struct!.environmentRoleArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        environment_role_permission_mode: {
            value: cdktn.stringToHclTerraform(struct!.environmentRolePermissionMode),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        environment_variables: {
            value: cdktn.listMapperHcl(ccAppProductionEnvironmentEnvironmentVariablesPropertyToHclTerraform, false)(struct!.environmentVariables),
            isBlock: true,
            type: "list",
            storageClassType: "ProductionEnvironmentEnvironmentVariablesPropertyList",
        },
        gradual_rollout_config: {
            value: ccAppProductionEnvironmentGradualRolloutConfigPropertyToHclTerraform(struct!.gradualRolloutConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentGradualRolloutConfigProperty",
        },
        network_config: {
            value: ccAppProductionEnvironmentNetworkConfigPropertyToHclTerraform(struct!.networkConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentNetworkConfigProperty",
        },
        source_config: {
            value: ccAppProductionEnvironmentSourceConfigPropertyToHclTerraform(struct!.sourceConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentSourceConfigProperty",
        },
        waf_log_configs: {
            value: cdktn.listMapperHcl(ccAppProductionEnvironmentWafLogConfigsPropertyToHclTerraform, false)(struct!.wafLogConfigs),
            isBlock: true,
            type: "list",
            storageClassType: "ProductionEnvironmentWafLogConfigsPropertyList",
        },
        web: {
            value: ccAppProductionEnvironmentWebPropertyToHclTerraform(struct!.web),
            isBlock: true,
            type: "struct",
            storageClassType: "ProductionEnvironmentWebProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppGitHubSourcePropertyToTerraform(struct?: CcApp.GitHubSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        production_branch: cdktn.stringToTerraform(struct!.productionBranch),
        repository_url: cdktn.stringToTerraform(struct!.repositoryUrl),
    }
}


export function ccAppGitHubSourcePropertyToHclTerraform(struct?: CcApp.GitHubSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        production_branch: {
            value: cdktn.stringToHclTerraform(struct!.productionBranch),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        repository_url: {
            value: cdktn.stringToHclTerraform(struct!.repositoryUrl),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppGitLabSourcePropertyToTerraform(struct?: CcApp.GitLabSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        owner: cdktn.stringToTerraform(struct!.owner),
        production_branch: cdktn.stringToTerraform(struct!.productionBranch),
        repository_url: cdktn.stringToTerraform(struct!.repositoryUrl),
    }
}


export function ccAppGitLabSourcePropertyToHclTerraform(struct?: CcApp.GitLabSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        owner: {
            value: cdktn.stringToHclTerraform(struct!.owner),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        production_branch: {
            value: cdktn.stringToHclTerraform(struct!.productionBranch),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        repository_url: {
            value: cdktn.stringToHclTerraform(struct!.repositoryUrl),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppSourceConfigPropertyToTerraform(struct?: CcApp.SourceConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        git_hub_source: ccAppGitHubSourcePropertyToTerraform(struct!.gitHubSource),
        git_lab_source: ccAppGitLabSourcePropertyToTerraform(struct!.gitLabSource),
    }
}


export function ccAppSourceConfigPropertyToHclTerraform(struct?: CcApp.SourceConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        git_hub_source: {
            value: ccAppGitHubSourcePropertyToHclTerraform(struct!.gitHubSource),
            isBlock: true,
            type: "struct",
            storageClassType: "GitHubSourceProperty",
        },
        git_lab_source: {
            value: ccAppGitLabSourcePropertyToHclTerraform(struct!.gitLabSource),
            isBlock: true,
            type: "struct",
            storageClassType: "GitLabSourceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppTagsPropertyToTerraform(struct?: CcApp.TagsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccAppTagsPropertyToHclTerraform(struct?: CcApp.TagsProperty | cdktn.IResolvable): any {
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


export function ccAppBuildConfigPropertyToTerraform(struct?: CcApp.BuildConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        build_command: cdktn.stringToTerraform(struct!.buildCommand),
        install_command: cdktn.stringToTerraform(struct!.installCommand),
        output_directory: cdktn.stringToTerraform(struct!.outputDirectory),
        root_directory: cdktn.stringToTerraform(struct!.rootDirectory),
    }
}


export function ccAppBuildConfigPropertyToHclTerraform(struct?: CcApp.BuildConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        build_command: {
            value: cdktn.stringToHclTerraform(struct!.buildCommand),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        install_command: {
            value: cdktn.stringToHclTerraform(struct!.installCommand),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        output_directory: {
            value: cdktn.stringToHclTerraform(struct!.outputDirectory),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        root_directory: {
            value: cdktn.stringToHclTerraform(struct!.rootDirectory),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAppWebPropertyToTerraform(struct?: CcApp.WebProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        build_config: ccAppBuildConfigPropertyToTerraform(struct!.buildConfig),
    }
}


export function ccAppWebPropertyToHclTerraform(struct?: CcApp.WebProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        build_config: {
            value: ccAppBuildConfigPropertyToHclTerraform(struct!.buildConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "BuildConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export namespace CcApp {
export interface BackendProperty {
    /**
    * Where the migration files are, as a path from the root of the source.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#migrations_directory CcApp#migrations_directory}
    */
    readonly migrationsDirectory?: string;
}
export class BackendPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): BackendProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._migrationsDirectory !== undefined) {
            hasAnyValues = true;
            internalValueResult.migrationsDirectory = this._migrationsDirectory;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: BackendProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._migrationsDirectory = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._migrationsDirectory = value.migrationsDirectory;
        }
    }

    // migrations_directory - computed: true, optional: true, required: false
    private _migrationsDirectory?: string; 
    public get migrationsDirectory() {
        return this.getStringAttribute('migrations_directory');
    }
    public set migrationsDirectory(value: string) {
        this._migrationsDirectory = value;
    }
    public resetMigrationsDirectory() {
        this._migrationsDirectory = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get migrationsDirectoryInput() {
        return this._migrationsDirectory;
    }
}
export interface PreviewEnvironmentBackendDatabaseProperty {
    /**
    * The number of days to keep database backups.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#backup_retention_days CcApp#backup_retention_days}
    */
    readonly backupRetentionDays?: number;
    /**
    * The maximum backend capacity units.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#max_backend_capacity_units CcApp#max_backend_capacity_units}
    */
    readonly maxBackendCapacityUnits?: number;
}
export class PreviewEnvironmentBackendDatabasePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentBackendDatabaseProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._backupRetentionDays !== undefined) {
            hasAnyValues = true;
            internalValueResult.backupRetentionDays = this._backupRetentionDays;
        }
        if (this._maxBackendCapacityUnits !== undefined) {
            hasAnyValues = true;
            internalValueResult.maxBackendCapacityUnits = this._maxBackendCapacityUnits;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentBackendDatabaseProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._backupRetentionDays = undefined;
            this._maxBackendCapacityUnits = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._backupRetentionDays = value.backupRetentionDays;
            this._maxBackendCapacityUnits = value.maxBackendCapacityUnits;
        }
    }

    // backup_retention_days - computed: true, optional: true, required: false
    private _backupRetentionDays?: number; 
    public get backupRetentionDays() {
        return this.getNumberAttribute('backup_retention_days');
    }
    public set backupRetentionDays(value: number) {
        this._backupRetentionDays = value;
    }
    public resetBackupRetentionDays() {
        this._backupRetentionDays = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get backupRetentionDaysInput() {
        return this._backupRetentionDays;
    }

    // max_backend_capacity_units - computed: true, optional: true, required: false
    private _maxBackendCapacityUnits?: number; 
    public get maxBackendCapacityUnits() {
        return this.getNumberAttribute('max_backend_capacity_units');
    }
    public set maxBackendCapacityUnits(value: number) {
        this._maxBackendCapacityUnits = value;
    }
    public resetMaxBackendCapacityUnits() {
        this._maxBackendCapacityUnits = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get maxBackendCapacityUnitsInput() {
        return this._maxBackendCapacityUnits;
    }
}
export interface PreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigProperty {
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate CcApp#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#status CcApp#status}
    */
    readonly status?: string;
}
export class PreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._samplingRate !== undefined) {
            hasAnyValues = true;
            internalValueResult.samplingRate = this._samplingRate;
        }
        if (this._status !== undefined) {
            hasAnyValues = true;
            internalValueResult.status = this._status;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._samplingRate = undefined;
            this._status = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._samplingRate = value.samplingRate;
            this._status = value.status;
        }
    }

    // log_group_arn - computed: true, optional: false, required: false
    public get logGroupArn() {
        return this.getStringAttribute('log_group_arn');
    }

    // sampling_rate - computed: true, optional: true, required: false
    private _samplingRate?: number; 
    public get samplingRate() {
        return this.getNumberAttribute('sampling_rate');
    }
    public set samplingRate(value: number) {
        this._samplingRate = value;
    }
    public resetSamplingRate() {
        this._samplingRate = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get samplingRateInput() {
        return this._samplingRate;
    }

    // status - computed: true, optional: true, required: false
    private _status?: string; 
    public get status() {
        return this.getStringAttribute('status');
    }
    public set status(value: string) {
        this._status = value;
    }
    public resetStatus() {
        this._status = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusInput() {
        return this._status;
    }
}
export interface PreviewEnvironmentBackendDatabaseLogConfigS3ConfigProperty {
    /**
    * The ARN of the bucket that receives the logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn CcApp#bucket_arn}
    */
    readonly bucketArn?: string;
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate CcApp#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#status CcApp#status}
    */
    readonly status?: string;
}
export class PreviewEnvironmentBackendDatabaseLogConfigS3ConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentBackendDatabaseLogConfigS3ConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketArn = this._bucketArn;
        }
        if (this._samplingRate !== undefined) {
            hasAnyValues = true;
            internalValueResult.samplingRate = this._samplingRate;
        }
        if (this._status !== undefined) {
            hasAnyValues = true;
            internalValueResult.status = this._status;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentBackendDatabaseLogConfigS3ConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketArn = undefined;
            this._samplingRate = undefined;
            this._status = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketArn = value.bucketArn;
            this._samplingRate = value.samplingRate;
            this._status = value.status;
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

    // sampling_rate - computed: true, optional: true, required: false
    private _samplingRate?: number; 
    public get samplingRate() {
        return this.getNumberAttribute('sampling_rate');
    }
    public set samplingRate(value: number) {
        this._samplingRate = value;
    }
    public resetSamplingRate() {
        this._samplingRate = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get samplingRateInput() {
        return this._samplingRate;
    }

    // status - computed: true, optional: true, required: false
    private _status?: string; 
    public get status() {
        return this.getStringAttribute('status');
    }
    public set status(value: string) {
        this._status = value;
    }
    public resetStatus() {
        this._status = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusInput() {
        return this._status;
    }
}
export interface PreviewEnvironmentBackendDatabaseLogConfigProperty {
    /**
    * Delivery of database logs to CloudWatch Logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config CcApp#cloudwatch_logs_config}
    */
    readonly cloudwatchLogsConfig?: PreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigProperty;
    /**
    * Delivery of database logs to Amazon S3.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config CcApp#s3_config}
    */
    readonly s3Config?: PreviewEnvironmentBackendDatabaseLogConfigS3ConfigProperty;
}
export class PreviewEnvironmentBackendDatabaseLogConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentBackendDatabaseLogConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cloudwatchLogsConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.cloudwatchLogsConfig = this._cloudwatchLogsConfig?.internalValue;
        }
        if (this._s3Config?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3Config = this._s3Config?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentBackendDatabaseLogConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cloudwatchLogsConfig.internalValue = undefined;
            this._s3Config.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cloudwatchLogsConfig.internalValue = value.cloudwatchLogsConfig;
            this._s3Config.internalValue = value.s3Config;
        }
    }

    // cloudwatch_logs_config - computed: true, optional: true, required: false
    private _cloudwatchLogsConfig = new PreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigPropertyOutputReference(this, "cloudwatch_logs_config");
    public get cloudwatchLogsConfig() {
        return this._cloudwatchLogsConfig;
    }
    public putCloudwatchLogsConfig(value: PreviewEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigProperty) {
        this._cloudwatchLogsConfig.internalValue = value;
    }
    public resetCloudwatchLogsConfig() {
        this._cloudwatchLogsConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cloudwatchLogsConfigInput() {
        return this._cloudwatchLogsConfig.internalValue;
    }

    // s3_config - computed: true, optional: true, required: false
    private _s3Config = new PreviewEnvironmentBackendDatabaseLogConfigS3ConfigPropertyOutputReference(this, "s3_config");
    public get s3Config() {
        return this._s3Config;
    }
    public putS3Config(value: PreviewEnvironmentBackendDatabaseLogConfigS3ConfigProperty) {
        this._s3Config.internalValue = value;
    }
    public resetS3Config() {
        this._s3Config.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3ConfigInput() {
        return this._s3Config.internalValue;
    }
}
export interface PreviewEnvironmentBackendProperty {
    /**
    * The authentication configuration document.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#auth CcApp#auth}
    */
    readonly auth?: string;
    /**
    * Database settings for the environment's backend.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#database CcApp#database}
    */
    readonly database?: PreviewEnvironmentBackendDatabaseProperty;
    /**
    * Database log delivery settings.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#database_log_config CcApp#database_log_config}
    */
    readonly databaseLogConfig?: PreviewEnvironmentBackendDatabaseLogConfigProperty;
}
export class PreviewEnvironmentBackendPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentBackendProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._auth !== undefined) {
            hasAnyValues = true;
            internalValueResult.auth = this._auth;
        }
        if (this._database?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.database = this._database?.internalValue;
        }
        if (this._databaseLogConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.databaseLogConfig = this._databaseLogConfig?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentBackendProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._auth = undefined;
            this._database.internalValue = undefined;
            this._databaseLogConfig.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._auth = value.auth;
            this._database.internalValue = value.database;
            this._databaseLogConfig.internalValue = value.databaseLogConfig;
        }
    }

    // auth - computed: true, optional: true, required: false
    private _auth?: string; 
    public get auth() {
        return this.getStringAttribute('auth');
    }
    public set auth(value: string) {
        this._auth = value;
    }
    public resetAuth() {
        this._auth = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get authInput() {
        return this._auth;
    }

    // database - computed: true, optional: true, required: false
    private _database = new PreviewEnvironmentBackendDatabasePropertyOutputReference(this, "database");
    public get database() {
        return this._database;
    }
    public putDatabase(value: PreviewEnvironmentBackendDatabaseProperty) {
        this._database.internalValue = value;
    }
    public resetDatabase() {
        this._database.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get databaseInput() {
        return this._database.internalValue;
    }

    // database_log_config - computed: true, optional: true, required: false
    private _databaseLogConfig = new PreviewEnvironmentBackendDatabaseLogConfigPropertyOutputReference(this, "database_log_config");
    public get databaseLogConfig() {
        return this._databaseLogConfig;
    }
    public putDatabaseLogConfig(value: PreviewEnvironmentBackendDatabaseLogConfigProperty) {
        this._databaseLogConfig.internalValue = value;
    }
    public resetDatabaseLogConfig() {
        this._databaseLogConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get databaseLogConfigInput() {
        return this._databaseLogConfig.internalValue;
    }
}
export interface PreviewEnvironmentEnvironmentVariablesProperty {
    /**
    * A comment about the environment variable.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#comment CcApp#comment}
    */
    readonly comment?: string;
    /**
    * The name of the environment variable.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#key CcApp#key}
    */
    readonly key?: string;
    /**
    * Where the environment variable is available.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#scope CcApp#scope}
    */
    readonly scope?: string;
    /**
    * Whether the value is plaintext or sensitive.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#type CcApp#type}
    */
    readonly type?: string;
    /**
    * The write-only value of the environment variable.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#value CcApp#value}
    */
    readonly value?: string;
}
export class PreviewEnvironmentEnvironmentVariablesPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): PreviewEnvironmentEnvironmentVariablesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._comment !== undefined) {
            hasAnyValues = true;
            internalValueResult.comment = this._comment;
        }
        if (this._key !== undefined) {
            hasAnyValues = true;
            internalValueResult.key = this._key;
        }
        if (this._scope !== undefined) {
            hasAnyValues = true;
            internalValueResult.scope = this._scope;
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

    public set internalValue(value: PreviewEnvironmentEnvironmentVariablesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._comment = undefined;
            this._key = undefined;
            this._scope = undefined;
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
            this._comment = value.comment;
            this._key = value.key;
            this._scope = value.scope;
            this._type = value.type;
            this._value = value.value;
        }
    }

    // comment - computed: true, optional: true, required: false
    private _comment?: string; 
    public get comment() {
        return this.getStringAttribute('comment');
    }
    public set comment(value: string) {
        this._comment = value;
    }
    public resetComment() {
        this._comment = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get commentInput() {
        return this._comment;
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

    // scope - computed: true, optional: true, required: false
    private _scope?: string; 
    public get scope() {
        return this.getStringAttribute('scope');
    }
    public set scope(value: string) {
        this._scope = value;
    }
    public resetScope() {
        this._scope = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get scopeInput() {
        return this._scope;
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

export class PreviewEnvironmentEnvironmentVariablesPropertyList extends cdktn.ComplexList {
    public internalValue? : PreviewEnvironmentEnvironmentVariablesProperty[] | cdktn.IResolvable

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
    public get(index: number): PreviewEnvironmentEnvironmentVariablesPropertyOutputReference {
        return new PreviewEnvironmentEnvironmentVariablesPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface PreviewEnvironmentGradualRolloutConfigPresetConfigProperty {
    /**
    * The rollout preset.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#preset CcApp#preset}
    */
    readonly preset?: string;
}
export class PreviewEnvironmentGradualRolloutConfigPresetConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentGradualRolloutConfigPresetConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._preset !== undefined) {
            hasAnyValues = true;
            internalValueResult.preset = this._preset;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentGradualRolloutConfigPresetConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._preset = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._preset = value.preset;
        }
    }

    // preset - computed: true, optional: true, required: false
    private _preset?: string; 
    public get preset() {
        return this.getStringAttribute('preset');
    }
    public set preset(value: string) {
        this._preset = value;
    }
    public resetPreset() {
        this._preset = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get presetInput() {
        return this._preset;
    }
}
export interface PreviewEnvironmentGradualRolloutConfigProperty {
    /**
    * A preset gradual rollout strategy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#preset_config CcApp#preset_config}
    */
    readonly presetConfig?: PreviewEnvironmentGradualRolloutConfigPresetConfigProperty;
}
export class PreviewEnvironmentGradualRolloutConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentGradualRolloutConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._presetConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.presetConfig = this._presetConfig?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentGradualRolloutConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._presetConfig.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._presetConfig.internalValue = value.presetConfig;
        }
    }

    // preset_config - computed: true, optional: true, required: false
    private _presetConfig = new PreviewEnvironmentGradualRolloutConfigPresetConfigPropertyOutputReference(this, "preset_config");
    public get presetConfig() {
        return this._presetConfig;
    }
    public putPresetConfig(value: PreviewEnvironmentGradualRolloutConfigPresetConfigProperty) {
        this._presetConfig.internalValue = value;
    }
    public resetPresetConfig() {
        this._presetConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get presetConfigInput() {
        return this._presetConfig.internalValue;
    }
}
export interface PreviewEnvironmentNetworkConfigProperty {
    /**
    * The ARN of the network connector that builds use.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#build_network_connector_arn CcApp#build_network_connector_arn}
    */
    readonly buildNetworkConnectorArn?: string;
    /**
    * The ARN of the network connector that runtime compute uses.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#compute_network_connector_arn CcApp#compute_network_connector_arn}
    */
    readonly computeNetworkConnectorArn?: string;
}
export class PreviewEnvironmentNetworkConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentNetworkConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._buildNetworkConnectorArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.buildNetworkConnectorArn = this._buildNetworkConnectorArn;
        }
        if (this._computeNetworkConnectorArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.computeNetworkConnectorArn = this._computeNetworkConnectorArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentNetworkConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._buildNetworkConnectorArn = undefined;
            this._computeNetworkConnectorArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._buildNetworkConnectorArn = value.buildNetworkConnectorArn;
            this._computeNetworkConnectorArn = value.computeNetworkConnectorArn;
        }
    }

    // build_network_connector_arn - computed: true, optional: true, required: false
    private _buildNetworkConnectorArn?: string; 
    public get buildNetworkConnectorArn() {
        return this.getStringAttribute('build_network_connector_arn');
    }
    public set buildNetworkConnectorArn(value: string) {
        this._buildNetworkConnectorArn = value;
    }
    public resetBuildNetworkConnectorArn() {
        this._buildNetworkConnectorArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get buildNetworkConnectorArnInput() {
        return this._buildNetworkConnectorArn;
    }

    // compute_network_connector_arn - computed: true, optional: true, required: false
    private _computeNetworkConnectorArn?: string; 
    public get computeNetworkConnectorArn() {
        return this.getStringAttribute('compute_network_connector_arn');
    }
    public set computeNetworkConnectorArn(value: string) {
        this._computeNetworkConnectorArn = value;
    }
    public resetComputeNetworkConnectorArn() {
        this._computeNetworkConnectorArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get computeNetworkConnectorArnInput() {
        return this._computeNetworkConnectorArn;
    }
}
export interface PreviewEnvironmentSourceConfigGitSourceProperty {
    /**
    * Patterns of the branches that the environment deploys.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#branch_match_patterns CcApp#branch_match_patterns}
    */
    readonly branchMatchPatterns?: string[];
    /**
    * The Git events that start a deployment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#deployment_trigger_events CcApp#deployment_trigger_events}
    */
    readonly deploymentTriggerEvents?: string[];
}
export class PreviewEnvironmentSourceConfigGitSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentSourceConfigGitSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._branchMatchPatterns !== undefined) {
            hasAnyValues = true;
            internalValueResult.branchMatchPatterns = this._branchMatchPatterns;
        }
        if (this._deploymentTriggerEvents !== undefined) {
            hasAnyValues = true;
            internalValueResult.deploymentTriggerEvents = this._deploymentTriggerEvents;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentSourceConfigGitSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._branchMatchPatterns = undefined;
            this._deploymentTriggerEvents = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._branchMatchPatterns = value.branchMatchPatterns;
            this._deploymentTriggerEvents = value.deploymentTriggerEvents;
        }
    }

    // branch_match_patterns - computed: true, optional: true, required: false
    private _branchMatchPatterns?: string[]; 
    public get branchMatchPatterns() {
        return this.getListAttribute('branch_match_patterns');
    }
    public set branchMatchPatterns(value: string[]) {
        this._branchMatchPatterns = value;
    }
    public resetBranchMatchPatterns() {
        this._branchMatchPatterns = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get branchMatchPatternsInput() {
        return this._branchMatchPatterns;
    }

    // deployment_trigger_events - computed: true, optional: true, required: false
    private _deploymentTriggerEvents?: string[]; 
    public get deploymentTriggerEvents() {
        return cdktn.Fn.tolist(this.getListAttribute('deployment_trigger_events'));
    }
    public set deploymentTriggerEvents(value: string[]) {
        this._deploymentTriggerEvents = value;
    }
    public resetDeploymentTriggerEvents() {
        this._deploymentTriggerEvents = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get deploymentTriggerEventsInput() {
        return this._deploymentTriggerEvents;
    }
}
export interface PreviewEnvironmentSourceConfigProperty {
    /**
    * The Git branches the environment deploys from.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#git_source CcApp#git_source}
    */
    readonly gitSource?: PreviewEnvironmentSourceConfigGitSourceProperty;
}
export class PreviewEnvironmentSourceConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentSourceConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._gitSource?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.gitSource = this._gitSource?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentSourceConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._gitSource.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._gitSource.internalValue = value.gitSource;
        }
    }

    // git_source - computed: true, optional: true, required: false
    private _gitSource = new PreviewEnvironmentSourceConfigGitSourcePropertyOutputReference(this, "git_source");
    public get gitSource() {
        return this._gitSource;
    }
    public putGitSource(value: PreviewEnvironmentSourceConfigGitSourceProperty) {
        this._gitSource.internalValue = value;
    }
    public resetGitSource() {
        this._gitSource.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get gitSourceInput() {
        return this._gitSource.internalValue;
    }
}
export interface PreviewEnvironmentWafLogConfigsCloudwatchLogsConfigProperty {
    /**
    * The ARN of the log group that receives the logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#log_group_arn CcApp#log_group_arn}
    */
    readonly logGroupArn?: string;
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate CcApp#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Which requests to log.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#scope CcApp#scope}
    */
    readonly scope?: string;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#status CcApp#status}
    */
    readonly status?: string;
}
export class PreviewEnvironmentWafLogConfigsCloudwatchLogsConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentWafLogConfigsCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._logGroupArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.logGroupArn = this._logGroupArn;
        }
        if (this._samplingRate !== undefined) {
            hasAnyValues = true;
            internalValueResult.samplingRate = this._samplingRate;
        }
        if (this._scope !== undefined) {
            hasAnyValues = true;
            internalValueResult.scope = this._scope;
        }
        if (this._status !== undefined) {
            hasAnyValues = true;
            internalValueResult.status = this._status;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentWafLogConfigsCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._logGroupArn = undefined;
            this._samplingRate = undefined;
            this._scope = undefined;
            this._status = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._logGroupArn = value.logGroupArn;
            this._samplingRate = value.samplingRate;
            this._scope = value.scope;
            this._status = value.status;
        }
    }

    // log_group_arn - computed: true, optional: true, required: false
    private _logGroupArn?: string; 
    public get logGroupArn() {
        return this.getStringAttribute('log_group_arn');
    }
    public set logGroupArn(value: string) {
        this._logGroupArn = value;
    }
    public resetLogGroupArn() {
        this._logGroupArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get logGroupArnInput() {
        return this._logGroupArn;
    }

    // sampling_rate - computed: true, optional: true, required: false
    private _samplingRate?: number; 
    public get samplingRate() {
        return this.getNumberAttribute('sampling_rate');
    }
    public set samplingRate(value: number) {
        this._samplingRate = value;
    }
    public resetSamplingRate() {
        this._samplingRate = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get samplingRateInput() {
        return this._samplingRate;
    }

    // scope - computed: true, optional: true, required: false
    private _scope?: string; 
    public get scope() {
        return this.getStringAttribute('scope');
    }
    public set scope(value: string) {
        this._scope = value;
    }
    public resetScope() {
        this._scope = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get scopeInput() {
        return this._scope;
    }

    // status - computed: true, optional: true, required: false
    private _status?: string; 
    public get status() {
        return this.getStringAttribute('status');
    }
    public set status(value: string) {
        this._status = value;
    }
    public resetStatus() {
        this._status = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusInput() {
        return this._status;
    }
}
export interface PreviewEnvironmentWafLogConfigsS3ConfigProperty {
    /**
    * The ARN of the bucket that receives the logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn CcApp#bucket_arn}
    */
    readonly bucketArn?: string;
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate CcApp#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Which requests to log.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#scope CcApp#scope}
    */
    readonly scope?: string;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#status CcApp#status}
    */
    readonly status?: string;
}
export class PreviewEnvironmentWafLogConfigsS3ConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentWafLogConfigsS3ConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketArn = this._bucketArn;
        }
        if (this._samplingRate !== undefined) {
            hasAnyValues = true;
            internalValueResult.samplingRate = this._samplingRate;
        }
        if (this._scope !== undefined) {
            hasAnyValues = true;
            internalValueResult.scope = this._scope;
        }
        if (this._status !== undefined) {
            hasAnyValues = true;
            internalValueResult.status = this._status;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentWafLogConfigsS3ConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketArn = undefined;
            this._samplingRate = undefined;
            this._scope = undefined;
            this._status = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketArn = value.bucketArn;
            this._samplingRate = value.samplingRate;
            this._scope = value.scope;
            this._status = value.status;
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

    // sampling_rate - computed: true, optional: true, required: false
    private _samplingRate?: number; 
    public get samplingRate() {
        return this.getNumberAttribute('sampling_rate');
    }
    public set samplingRate(value: number) {
        this._samplingRate = value;
    }
    public resetSamplingRate() {
        this._samplingRate = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get samplingRateInput() {
        return this._samplingRate;
    }

    // scope - computed: true, optional: true, required: false
    private _scope?: string; 
    public get scope() {
        return this.getStringAttribute('scope');
    }
    public set scope(value: string) {
        this._scope = value;
    }
    public resetScope() {
        this._scope = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get scopeInput() {
        return this._scope;
    }

    // status - computed: true, optional: true, required: false
    private _status?: string; 
    public get status() {
        return this.getStringAttribute('status');
    }
    public set status(value: string) {
        this._status = value;
    }
    public resetStatus() {
        this._status = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusInput() {
        return this._status;
    }
}
export interface PreviewEnvironmentWafLogConfigsProperty {
    /**
    * Delivery of WAF logs to CloudWatch Logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config CcApp#cloudwatch_logs_config}
    */
    readonly cloudwatchLogsConfig?: PreviewEnvironmentWafLogConfigsCloudwatchLogsConfigProperty;
    /**
    * Delivery of WAF logs to Amazon S3.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config CcApp#s3_config}
    */
    readonly s3Config?: PreviewEnvironmentWafLogConfigsS3ConfigProperty;
}
export class PreviewEnvironmentWafLogConfigsPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): PreviewEnvironmentWafLogConfigsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cloudwatchLogsConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.cloudwatchLogsConfig = this._cloudwatchLogsConfig?.internalValue;
        }
        if (this._s3Config?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3Config = this._s3Config?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentWafLogConfigsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cloudwatchLogsConfig.internalValue = undefined;
            this._s3Config.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cloudwatchLogsConfig.internalValue = value.cloudwatchLogsConfig;
            this._s3Config.internalValue = value.s3Config;
        }
    }

    // cloudwatch_logs_config - computed: true, optional: true, required: false
    private _cloudwatchLogsConfig = new PreviewEnvironmentWafLogConfigsCloudwatchLogsConfigPropertyOutputReference(this, "cloudwatch_logs_config");
    public get cloudwatchLogsConfig() {
        return this._cloudwatchLogsConfig;
    }
    public putCloudwatchLogsConfig(value: PreviewEnvironmentWafLogConfigsCloudwatchLogsConfigProperty) {
        this._cloudwatchLogsConfig.internalValue = value;
    }
    public resetCloudwatchLogsConfig() {
        this._cloudwatchLogsConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cloudwatchLogsConfigInput() {
        return this._cloudwatchLogsConfig.internalValue;
    }

    // s3_config - computed: true, optional: true, required: false
    private _s3Config = new PreviewEnvironmentWafLogConfigsS3ConfigPropertyOutputReference(this, "s3_config");
    public get s3Config() {
        return this._s3Config;
    }
    public putS3Config(value: PreviewEnvironmentWafLogConfigsS3ConfigProperty) {
        this._s3Config.internalValue = value;
    }
    public resetS3Config() {
        this._s3Config.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3ConfigInput() {
        return this._s3Config.internalValue;
    }
}

export class PreviewEnvironmentWafLogConfigsPropertyList extends cdktn.ComplexList {
    public internalValue? : PreviewEnvironmentWafLogConfigsProperty[] | cdktn.IResolvable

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
    public get(index: number): PreviewEnvironmentWafLogConfigsPropertyOutputReference {
        return new PreviewEnvironmentWafLogConfigsPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface PreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigProperty {
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate CcApp#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#status CcApp#status}
    */
    readonly status?: string;
}
export class PreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._samplingRate !== undefined) {
            hasAnyValues = true;
            internalValueResult.samplingRate = this._samplingRate;
        }
        if (this._status !== undefined) {
            hasAnyValues = true;
            internalValueResult.status = this._status;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._samplingRate = undefined;
            this._status = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._samplingRate = value.samplingRate;
            this._status = value.status;
        }
    }

    // log_group_arn - computed: true, optional: false, required: false
    public get logGroupArn() {
        return this.getStringAttribute('log_group_arn');
    }

    // sampling_rate - computed: true, optional: true, required: false
    private _samplingRate?: number; 
    public get samplingRate() {
        return this.getNumberAttribute('sampling_rate');
    }
    public set samplingRate(value: number) {
        this._samplingRate = value;
    }
    public resetSamplingRate() {
        this._samplingRate = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get samplingRateInput() {
        return this._samplingRate;
    }

    // status - computed: true, optional: true, required: false
    private _status?: string; 
    public get status() {
        return this.getStringAttribute('status');
    }
    public set status(value: string) {
        this._status = value;
    }
    public resetStatus() {
        this._status = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusInput() {
        return this._status;
    }
}
export interface PreviewEnvironmentWebAccessLogConfigS3ConfigProperty {
    /**
    * The ARN of the bucket that receives the logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn CcApp#bucket_arn}
    */
    readonly bucketArn?: string;
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate CcApp#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#status CcApp#status}
    */
    readonly status?: string;
}
export class PreviewEnvironmentWebAccessLogConfigS3ConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentWebAccessLogConfigS3ConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketArn = this._bucketArn;
        }
        if (this._samplingRate !== undefined) {
            hasAnyValues = true;
            internalValueResult.samplingRate = this._samplingRate;
        }
        if (this._status !== undefined) {
            hasAnyValues = true;
            internalValueResult.status = this._status;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentWebAccessLogConfigS3ConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketArn = undefined;
            this._samplingRate = undefined;
            this._status = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketArn = value.bucketArn;
            this._samplingRate = value.samplingRate;
            this._status = value.status;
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

    // sampling_rate - computed: true, optional: true, required: false
    private _samplingRate?: number; 
    public get samplingRate() {
        return this.getNumberAttribute('sampling_rate');
    }
    public set samplingRate(value: number) {
        this._samplingRate = value;
    }
    public resetSamplingRate() {
        this._samplingRate = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get samplingRateInput() {
        return this._samplingRate;
    }

    // status - computed: true, optional: true, required: false
    private _status?: string; 
    public get status() {
        return this.getStringAttribute('status');
    }
    public set status(value: string) {
        this._status = value;
    }
    public resetStatus() {
        this._status = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusInput() {
        return this._status;
    }
}
export interface PreviewEnvironmentWebAccessLogConfigProperty {
    /**
    * Delivery of access logs to CloudWatch Logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config CcApp#cloudwatch_logs_config}
    */
    readonly cloudwatchLogsConfig?: PreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigProperty;
    /**
    * Delivery of access logs to Amazon S3.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config CcApp#s3_config}
    */
    readonly s3Config?: PreviewEnvironmentWebAccessLogConfigS3ConfigProperty;
}
export class PreviewEnvironmentWebAccessLogConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentWebAccessLogConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cloudwatchLogsConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.cloudwatchLogsConfig = this._cloudwatchLogsConfig?.internalValue;
        }
        if (this._s3Config?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3Config = this._s3Config?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentWebAccessLogConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cloudwatchLogsConfig.internalValue = undefined;
            this._s3Config.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cloudwatchLogsConfig.internalValue = value.cloudwatchLogsConfig;
            this._s3Config.internalValue = value.s3Config;
        }
    }

    // cloudwatch_logs_config - computed: true, optional: true, required: false
    private _cloudwatchLogsConfig = new PreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigPropertyOutputReference(this, "cloudwatch_logs_config");
    public get cloudwatchLogsConfig() {
        return this._cloudwatchLogsConfig;
    }
    public putCloudwatchLogsConfig(value: PreviewEnvironmentWebAccessLogConfigCloudwatchLogsConfigProperty) {
        this._cloudwatchLogsConfig.internalValue = value;
    }
    public resetCloudwatchLogsConfig() {
        this._cloudwatchLogsConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cloudwatchLogsConfigInput() {
        return this._cloudwatchLogsConfig.internalValue;
    }

    // s3_config - computed: true, optional: true, required: false
    private _s3Config = new PreviewEnvironmentWebAccessLogConfigS3ConfigPropertyOutputReference(this, "s3_config");
    public get s3Config() {
        return this._s3Config;
    }
    public putS3Config(value: PreviewEnvironmentWebAccessLogConfigS3ConfigProperty) {
        this._s3Config.internalValue = value;
    }
    public resetS3Config() {
        this._s3Config.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3ConfigInput() {
        return this._s3Config.internalValue;
    }
}
export interface PreviewEnvironmentWebEnvironmentAliasConfigProperty {
    /**
    * The routing mode.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#routing_mode CcApp#routing_mode}
    */
    readonly routingMode?: string;
}
export class PreviewEnvironmentWebEnvironmentAliasConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentWebEnvironmentAliasConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._routingMode !== undefined) {
            hasAnyValues = true;
            internalValueResult.routingMode = this._routingMode;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentWebEnvironmentAliasConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._routingMode = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._routingMode = value.routingMode;
        }
    }

    // routing_mode - computed: true, optional: true, required: false
    private _routingMode?: string; 
    public get routingMode() {
        return this.getStringAttribute('routing_mode');
    }
    public set routingMode(value: string) {
        this._routingMode = value;
    }
    public resetRoutingMode() {
        this._routingMode = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get routingModeInput() {
        return this._routingMode;
    }
}
export interface PreviewEnvironmentWebSkewProtectionConfigProperty {
    /**
    * The maximum age of the skew protection cookie, in seconds.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#cookie_max_age_seconds CcApp#cookie_max_age_seconds}
    */
    readonly cookieMaxAgeSeconds?: number;
    /**
    * Whether skew protection is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#status CcApp#status}
    */
    readonly status?: string;
}
export class PreviewEnvironmentWebSkewProtectionConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentWebSkewProtectionConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cookieMaxAgeSeconds !== undefined) {
            hasAnyValues = true;
            internalValueResult.cookieMaxAgeSeconds = this._cookieMaxAgeSeconds;
        }
        if (this._status !== undefined) {
            hasAnyValues = true;
            internalValueResult.status = this._status;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentWebSkewProtectionConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cookieMaxAgeSeconds = undefined;
            this._status = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cookieMaxAgeSeconds = value.cookieMaxAgeSeconds;
            this._status = value.status;
        }
    }

    // cookie_max_age_seconds - computed: true, optional: true, required: false
    private _cookieMaxAgeSeconds?: number; 
    public get cookieMaxAgeSeconds() {
        return this.getNumberAttribute('cookie_max_age_seconds');
    }
    public set cookieMaxAgeSeconds(value: number) {
        this._cookieMaxAgeSeconds = value;
    }
    public resetCookieMaxAgeSeconds() {
        this._cookieMaxAgeSeconds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cookieMaxAgeSecondsInput() {
        return this._cookieMaxAgeSeconds;
    }

    // status - computed: true, optional: true, required: false
    private _status?: string; 
    public get status() {
        return this.getStringAttribute('status');
    }
    public set status(value: string) {
        this._status = value;
    }
    public resetStatus() {
        this._status = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusInput() {
        return this._status;
    }
}
export interface PreviewEnvironmentWebProperty {
    /**
    * Access log delivery settings.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#access_log_config CcApp#access_log_config}
    */
    readonly accessLogConfig?: PreviewEnvironmentWebAccessLogConfigProperty;
    /**
    * How the environment alias routes traffic.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#environment_alias_config CcApp#environment_alias_config}
    */
    readonly environmentAliasConfig?: PreviewEnvironmentWebEnvironmentAliasConfigProperty;
    /**
    * Skew protection settings.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#skew_protection_config CcApp#skew_protection_config}
    */
    readonly skewProtectionConfig?: PreviewEnvironmentWebSkewProtectionConfigProperty;
}
export class PreviewEnvironmentWebPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentWebProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._accessLogConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.accessLogConfig = this._accessLogConfig?.internalValue;
        }
        if (this._environmentAliasConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.environmentAliasConfig = this._environmentAliasConfig?.internalValue;
        }
        if (this._skewProtectionConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.skewProtectionConfig = this._skewProtectionConfig?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentWebProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._accessLogConfig.internalValue = undefined;
            this._environmentAliasConfig.internalValue = undefined;
            this._skewProtectionConfig.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._accessLogConfig.internalValue = value.accessLogConfig;
            this._environmentAliasConfig.internalValue = value.environmentAliasConfig;
            this._skewProtectionConfig.internalValue = value.skewProtectionConfig;
        }
    }

    // access_log_config - computed: true, optional: true, required: false
    private _accessLogConfig = new PreviewEnvironmentWebAccessLogConfigPropertyOutputReference(this, "access_log_config");
    public get accessLogConfig() {
        return this._accessLogConfig;
    }
    public putAccessLogConfig(value: PreviewEnvironmentWebAccessLogConfigProperty) {
        this._accessLogConfig.internalValue = value;
    }
    public resetAccessLogConfig() {
        this._accessLogConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get accessLogConfigInput() {
        return this._accessLogConfig.internalValue;
    }

    // environment_alias_config - computed: true, optional: true, required: false
    private _environmentAliasConfig = new PreviewEnvironmentWebEnvironmentAliasConfigPropertyOutputReference(this, "environment_alias_config");
    public get environmentAliasConfig() {
        return this._environmentAliasConfig;
    }
    public putEnvironmentAliasConfig(value: PreviewEnvironmentWebEnvironmentAliasConfigProperty) {
        this._environmentAliasConfig.internalValue = value;
    }
    public resetEnvironmentAliasConfig() {
        this._environmentAliasConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get environmentAliasConfigInput() {
        return this._environmentAliasConfig.internalValue;
    }

    // skew_protection_config - computed: true, optional: true, required: false
    private _skewProtectionConfig = new PreviewEnvironmentWebSkewProtectionConfigPropertyOutputReference(this, "skew_protection_config");
    public get skewProtectionConfig() {
        return this._skewProtectionConfig;
    }
    public putSkewProtectionConfig(value: PreviewEnvironmentWebSkewProtectionConfigProperty) {
        this._skewProtectionConfig.internalValue = value;
    }
    public resetSkewProtectionConfig() {
        this._skewProtectionConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get skewProtectionConfigInput() {
        return this._skewProtectionConfig.internalValue;
    }
}
export interface PreviewEnvironmentProperty {
    /**
    * Backend settings for the environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#backend CcApp#backend}
    */
    readonly backend?: PreviewEnvironmentBackendProperty;
    /**
    * The ARN of the IAM role that the environment's compute assumes.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_arn CcApp#environment_role_arn}
    */
    readonly environmentRoleArn: string;
    /**
    * SCOPED limits the role with session policies; FULL assumes it with its full permissions.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_permission_mode CcApp#environment_role_permission_mode}
    */
    readonly environmentRolePermissionMode?: string;
    /**
    * Environment variables for the environment. Changes take effect on the next deployment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#environment_variables CcApp#environment_variables}
    */
    readonly environmentVariables?: PreviewEnvironmentEnvironmentVariablesProperty[] | cdktn.IResolvable;
    /**
    * How deployments roll out to the environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#gradual_rollout_config CcApp#gradual_rollout_config}
    */
    readonly gradualRolloutConfig?: PreviewEnvironmentGradualRolloutConfigProperty;
    /**
    * The network connectors that the environment's build and runtime compute use.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#network_config CcApp#network_config}
    */
    readonly networkConfig?: PreviewEnvironmentNetworkConfigProperty;
    /**
    * The source configuration of the environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#source_config CcApp#source_config}
    */
    readonly sourceConfig?: PreviewEnvironmentSourceConfigProperty;
    /**
    * WAF log delivery settings.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#waf_log_configs CcApp#waf_log_configs}
    */
    readonly wafLogConfigs?: PreviewEnvironmentWafLogConfigsProperty[] | cdktn.IResolvable;
    /**
    * Web hosting settings for the environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#web CcApp#web}
    */
    readonly web?: PreviewEnvironmentWebProperty;
}
export class PreviewEnvironmentPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreviewEnvironmentProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._backend?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.backend = this._backend?.internalValue;
        }
        if (this._environmentRoleArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.environmentRoleArn = this._environmentRoleArn;
        }
        if (this._environmentRolePermissionMode !== undefined) {
            hasAnyValues = true;
            internalValueResult.environmentRolePermissionMode = this._environmentRolePermissionMode;
        }
        if (this._environmentVariables?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.environmentVariables = this._environmentVariables?.internalValue;
        }
        if (this._gradualRolloutConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.gradualRolloutConfig = this._gradualRolloutConfig?.internalValue;
        }
        if (this._networkConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.networkConfig = this._networkConfig?.internalValue;
        }
        if (this._sourceConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.sourceConfig = this._sourceConfig?.internalValue;
        }
        if (this._wafLogConfigs?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.wafLogConfigs = this._wafLogConfigs?.internalValue;
        }
        if (this._web?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.web = this._web?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreviewEnvironmentProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._backend.internalValue = undefined;
            this._environmentRoleArn = undefined;
            this._environmentRolePermissionMode = undefined;
            this._environmentVariables.internalValue = undefined;
            this._gradualRolloutConfig.internalValue = undefined;
            this._networkConfig.internalValue = undefined;
            this._sourceConfig.internalValue = undefined;
            this._wafLogConfigs.internalValue = undefined;
            this._web.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._backend.internalValue = value.backend;
            this._environmentRoleArn = value.environmentRoleArn;
            this._environmentRolePermissionMode = value.environmentRolePermissionMode;
            this._environmentVariables.internalValue = value.environmentVariables;
            this._gradualRolloutConfig.internalValue = value.gradualRolloutConfig;
            this._networkConfig.internalValue = value.networkConfig;
            this._sourceConfig.internalValue = value.sourceConfig;
            this._wafLogConfigs.internalValue = value.wafLogConfigs;
            this._web.internalValue = value.web;
        }
    }

    // backend - computed: true, optional: true, required: false
    private _backend = new PreviewEnvironmentBackendPropertyOutputReference(this, "backend");
    public get backend() {
        return this._backend;
    }
    public putBackend(value: PreviewEnvironmentBackendProperty) {
        this._backend.internalValue = value;
    }
    public resetBackend() {
        this._backend.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get backendInput() {
        return this._backend.internalValue;
    }

    // created_at - computed: true, optional: false, required: false
    public get createdAt() {
        return this.getStringAttribute('created_at');
    }

    // environment_arn - computed: true, optional: false, required: false
    public get environmentArn() {
        return this.getStringAttribute('environment_arn');
    }

    // environment_name - computed: true, optional: false, required: false
    public get environmentName() {
        return this.getStringAttribute('environment_name');
    }

    // environment_role_arn - computed: false, optional: false, required: true
    private _environmentRoleArn?: string; 
    public get environmentRoleArn() {
        return this.getStringAttribute('environment_role_arn');
    }
    public set environmentRoleArn(value: string) {
        this._environmentRoleArn = value;
    }
    // Temporarily expose input value. Use with caution.
    public get environmentRoleArnInput() {
        return this._environmentRoleArn;
    }

    // environment_role_permission_mode - computed: true, optional: true, required: false
    private _environmentRolePermissionMode?: string; 
    public get environmentRolePermissionMode() {
        return this.getStringAttribute('environment_role_permission_mode');
    }
    public set environmentRolePermissionMode(value: string) {
        this._environmentRolePermissionMode = value;
    }
    public resetEnvironmentRolePermissionMode() {
        this._environmentRolePermissionMode = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get environmentRolePermissionModeInput() {
        return this._environmentRolePermissionMode;
    }

    // environment_variables - computed: true, optional: true, required: false
    private _environmentVariables = new PreviewEnvironmentEnvironmentVariablesPropertyList(this, "environment_variables", false);
    public get environmentVariables() {
        return this._environmentVariables;
    }
    public putEnvironmentVariables(value: PreviewEnvironmentEnvironmentVariablesProperty[] | cdktn.IResolvable) {
        this._environmentVariables.internalValue = value;
    }
    public resetEnvironmentVariables() {
        this._environmentVariables.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get environmentVariablesInput() {
        return this._environmentVariables.internalValue;
    }

    // gradual_rollout_config - computed: true, optional: true, required: false
    private _gradualRolloutConfig = new PreviewEnvironmentGradualRolloutConfigPropertyOutputReference(this, "gradual_rollout_config");
    public get gradualRolloutConfig() {
        return this._gradualRolloutConfig;
    }
    public putGradualRolloutConfig(value: PreviewEnvironmentGradualRolloutConfigProperty) {
        this._gradualRolloutConfig.internalValue = value;
    }
    public resetGradualRolloutConfig() {
        this._gradualRolloutConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get gradualRolloutConfigInput() {
        return this._gradualRolloutConfig.internalValue;
    }

    // network_config - computed: true, optional: true, required: false
    private _networkConfig = new PreviewEnvironmentNetworkConfigPropertyOutputReference(this, "network_config");
    public get networkConfig() {
        return this._networkConfig;
    }
    public putNetworkConfig(value: PreviewEnvironmentNetworkConfigProperty) {
        this._networkConfig.internalValue = value;
    }
    public resetNetworkConfig() {
        this._networkConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get networkConfigInput() {
        return this._networkConfig.internalValue;
    }

    // source_config - computed: true, optional: true, required: false
    private _sourceConfig = new PreviewEnvironmentSourceConfigPropertyOutputReference(this, "source_config");
    public get sourceConfig() {
        return this._sourceConfig;
    }
    public putSourceConfig(value: PreviewEnvironmentSourceConfigProperty) {
        this._sourceConfig.internalValue = value;
    }
    public resetSourceConfig() {
        this._sourceConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceConfigInput() {
        return this._sourceConfig.internalValue;
    }

    // waf_log_configs - computed: true, optional: true, required: false
    private _wafLogConfigs = new PreviewEnvironmentWafLogConfigsPropertyList(this, "waf_log_configs", false);
    public get wafLogConfigs() {
        return this._wafLogConfigs;
    }
    public putWafLogConfigs(value: PreviewEnvironmentWafLogConfigsProperty[] | cdktn.IResolvable) {
        this._wafLogConfigs.internalValue = value;
    }
    public resetWafLogConfigs() {
        this._wafLogConfigs.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get wafLogConfigsInput() {
        return this._wafLogConfigs.internalValue;
    }

    // web - computed: true, optional: true, required: false
    private _web = new PreviewEnvironmentWebPropertyOutputReference(this, "web");
    public get web() {
        return this._web;
    }
    public putWeb(value: PreviewEnvironmentWebProperty) {
        this._web.internalValue = value;
    }
    public resetWeb() {
        this._web.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get webInput() {
        return this._web.internalValue;
    }
}
export interface ProductionEnvironmentBackendDatabaseProperty {
    /**
    * The number of days to keep database backups.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#backup_retention_days CcApp#backup_retention_days}
    */
    readonly backupRetentionDays?: number;
    /**
    * The maximum backend capacity units.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#max_backend_capacity_units CcApp#max_backend_capacity_units}
    */
    readonly maxBackendCapacityUnits?: number;
}
export class ProductionEnvironmentBackendDatabasePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentBackendDatabaseProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._backupRetentionDays !== undefined) {
            hasAnyValues = true;
            internalValueResult.backupRetentionDays = this._backupRetentionDays;
        }
        if (this._maxBackendCapacityUnits !== undefined) {
            hasAnyValues = true;
            internalValueResult.maxBackendCapacityUnits = this._maxBackendCapacityUnits;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentBackendDatabaseProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._backupRetentionDays = undefined;
            this._maxBackendCapacityUnits = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._backupRetentionDays = value.backupRetentionDays;
            this._maxBackendCapacityUnits = value.maxBackendCapacityUnits;
        }
    }

    // backup_retention_days - computed: true, optional: true, required: false
    private _backupRetentionDays?: number; 
    public get backupRetentionDays() {
        return this.getNumberAttribute('backup_retention_days');
    }
    public set backupRetentionDays(value: number) {
        this._backupRetentionDays = value;
    }
    public resetBackupRetentionDays() {
        this._backupRetentionDays = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get backupRetentionDaysInput() {
        return this._backupRetentionDays;
    }

    // max_backend_capacity_units - computed: true, optional: true, required: false
    private _maxBackendCapacityUnits?: number; 
    public get maxBackendCapacityUnits() {
        return this.getNumberAttribute('max_backend_capacity_units');
    }
    public set maxBackendCapacityUnits(value: number) {
        this._maxBackendCapacityUnits = value;
    }
    public resetMaxBackendCapacityUnits() {
        this._maxBackendCapacityUnits = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get maxBackendCapacityUnitsInput() {
        return this._maxBackendCapacityUnits;
    }
}
export interface ProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigProperty {
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate CcApp#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#status CcApp#status}
    */
    readonly status?: string;
}
export class ProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._samplingRate !== undefined) {
            hasAnyValues = true;
            internalValueResult.samplingRate = this._samplingRate;
        }
        if (this._status !== undefined) {
            hasAnyValues = true;
            internalValueResult.status = this._status;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._samplingRate = undefined;
            this._status = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._samplingRate = value.samplingRate;
            this._status = value.status;
        }
    }

    // log_group_arn - computed: true, optional: false, required: false
    public get logGroupArn() {
        return this.getStringAttribute('log_group_arn');
    }

    // sampling_rate - computed: true, optional: true, required: false
    private _samplingRate?: number; 
    public get samplingRate() {
        return this.getNumberAttribute('sampling_rate');
    }
    public set samplingRate(value: number) {
        this._samplingRate = value;
    }
    public resetSamplingRate() {
        this._samplingRate = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get samplingRateInput() {
        return this._samplingRate;
    }

    // status - computed: true, optional: true, required: false
    private _status?: string; 
    public get status() {
        return this.getStringAttribute('status');
    }
    public set status(value: string) {
        this._status = value;
    }
    public resetStatus() {
        this._status = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusInput() {
        return this._status;
    }
}
export interface ProductionEnvironmentBackendDatabaseLogConfigS3ConfigProperty {
    /**
    * The ARN of the bucket that receives the logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn CcApp#bucket_arn}
    */
    readonly bucketArn?: string;
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate CcApp#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#status CcApp#status}
    */
    readonly status?: string;
}
export class ProductionEnvironmentBackendDatabaseLogConfigS3ConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentBackendDatabaseLogConfigS3ConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketArn = this._bucketArn;
        }
        if (this._samplingRate !== undefined) {
            hasAnyValues = true;
            internalValueResult.samplingRate = this._samplingRate;
        }
        if (this._status !== undefined) {
            hasAnyValues = true;
            internalValueResult.status = this._status;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentBackendDatabaseLogConfigS3ConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketArn = undefined;
            this._samplingRate = undefined;
            this._status = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketArn = value.bucketArn;
            this._samplingRate = value.samplingRate;
            this._status = value.status;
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

    // sampling_rate - computed: true, optional: true, required: false
    private _samplingRate?: number; 
    public get samplingRate() {
        return this.getNumberAttribute('sampling_rate');
    }
    public set samplingRate(value: number) {
        this._samplingRate = value;
    }
    public resetSamplingRate() {
        this._samplingRate = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get samplingRateInput() {
        return this._samplingRate;
    }

    // status - computed: true, optional: true, required: false
    private _status?: string; 
    public get status() {
        return this.getStringAttribute('status');
    }
    public set status(value: string) {
        this._status = value;
    }
    public resetStatus() {
        this._status = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusInput() {
        return this._status;
    }
}
export interface ProductionEnvironmentBackendDatabaseLogConfigProperty {
    /**
    * Delivery of database logs to CloudWatch Logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config CcApp#cloudwatch_logs_config}
    */
    readonly cloudwatchLogsConfig?: ProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigProperty;
    /**
    * Delivery of database logs to Amazon S3.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config CcApp#s3_config}
    */
    readonly s3Config?: ProductionEnvironmentBackendDatabaseLogConfigS3ConfigProperty;
}
export class ProductionEnvironmentBackendDatabaseLogConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentBackendDatabaseLogConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cloudwatchLogsConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.cloudwatchLogsConfig = this._cloudwatchLogsConfig?.internalValue;
        }
        if (this._s3Config?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3Config = this._s3Config?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentBackendDatabaseLogConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cloudwatchLogsConfig.internalValue = undefined;
            this._s3Config.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cloudwatchLogsConfig.internalValue = value.cloudwatchLogsConfig;
            this._s3Config.internalValue = value.s3Config;
        }
    }

    // cloudwatch_logs_config - computed: true, optional: true, required: false
    private _cloudwatchLogsConfig = new ProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigPropertyOutputReference(this, "cloudwatch_logs_config");
    public get cloudwatchLogsConfig() {
        return this._cloudwatchLogsConfig;
    }
    public putCloudwatchLogsConfig(value: ProductionEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigProperty) {
        this._cloudwatchLogsConfig.internalValue = value;
    }
    public resetCloudwatchLogsConfig() {
        this._cloudwatchLogsConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cloudwatchLogsConfigInput() {
        return this._cloudwatchLogsConfig.internalValue;
    }

    // s3_config - computed: true, optional: true, required: false
    private _s3Config = new ProductionEnvironmentBackendDatabaseLogConfigS3ConfigPropertyOutputReference(this, "s3_config");
    public get s3Config() {
        return this._s3Config;
    }
    public putS3Config(value: ProductionEnvironmentBackendDatabaseLogConfigS3ConfigProperty) {
        this._s3Config.internalValue = value;
    }
    public resetS3Config() {
        this._s3Config.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3ConfigInput() {
        return this._s3Config.internalValue;
    }
}
export interface ProductionEnvironmentBackendProperty {
    /**
    * The authentication configuration document.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#auth CcApp#auth}
    */
    readonly auth?: string;
    /**
    * Database settings for the environment's backend.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#database CcApp#database}
    */
    readonly database?: ProductionEnvironmentBackendDatabaseProperty;
    /**
    * Database log delivery settings.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#database_log_config CcApp#database_log_config}
    */
    readonly databaseLogConfig?: ProductionEnvironmentBackendDatabaseLogConfigProperty;
}
export class ProductionEnvironmentBackendPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentBackendProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._auth !== undefined) {
            hasAnyValues = true;
            internalValueResult.auth = this._auth;
        }
        if (this._database?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.database = this._database?.internalValue;
        }
        if (this._databaseLogConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.databaseLogConfig = this._databaseLogConfig?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentBackendProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._auth = undefined;
            this._database.internalValue = undefined;
            this._databaseLogConfig.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._auth = value.auth;
            this._database.internalValue = value.database;
            this._databaseLogConfig.internalValue = value.databaseLogConfig;
        }
    }

    // auth - computed: true, optional: true, required: false
    private _auth?: string; 
    public get auth() {
        return this.getStringAttribute('auth');
    }
    public set auth(value: string) {
        this._auth = value;
    }
    public resetAuth() {
        this._auth = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get authInput() {
        return this._auth;
    }

    // database - computed: true, optional: true, required: false
    private _database = new ProductionEnvironmentBackendDatabasePropertyOutputReference(this, "database");
    public get database() {
        return this._database;
    }
    public putDatabase(value: ProductionEnvironmentBackendDatabaseProperty) {
        this._database.internalValue = value;
    }
    public resetDatabase() {
        this._database.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get databaseInput() {
        return this._database.internalValue;
    }

    // database_log_config - computed: true, optional: true, required: false
    private _databaseLogConfig = new ProductionEnvironmentBackendDatabaseLogConfigPropertyOutputReference(this, "database_log_config");
    public get databaseLogConfig() {
        return this._databaseLogConfig;
    }
    public putDatabaseLogConfig(value: ProductionEnvironmentBackendDatabaseLogConfigProperty) {
        this._databaseLogConfig.internalValue = value;
    }
    public resetDatabaseLogConfig() {
        this._databaseLogConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get databaseLogConfigInput() {
        return this._databaseLogConfig.internalValue;
    }
}
export interface ProductionEnvironmentEnvironmentVariablesProperty {
    /**
    * A comment about the environment variable.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#comment CcApp#comment}
    */
    readonly comment?: string;
    /**
    * The name of the environment variable.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#key CcApp#key}
    */
    readonly key?: string;
    /**
    * Where the environment variable is available.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#scope CcApp#scope}
    */
    readonly scope?: string;
    /**
    * Whether the value is plaintext or sensitive.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#type CcApp#type}
    */
    readonly type?: string;
    /**
    * The write-only value of the environment variable.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#value CcApp#value}
    */
    readonly value?: string;
}
export class ProductionEnvironmentEnvironmentVariablesPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): ProductionEnvironmentEnvironmentVariablesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._comment !== undefined) {
            hasAnyValues = true;
            internalValueResult.comment = this._comment;
        }
        if (this._key !== undefined) {
            hasAnyValues = true;
            internalValueResult.key = this._key;
        }
        if (this._scope !== undefined) {
            hasAnyValues = true;
            internalValueResult.scope = this._scope;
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

    public set internalValue(value: ProductionEnvironmentEnvironmentVariablesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._comment = undefined;
            this._key = undefined;
            this._scope = undefined;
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
            this._comment = value.comment;
            this._key = value.key;
            this._scope = value.scope;
            this._type = value.type;
            this._value = value.value;
        }
    }

    // comment - computed: true, optional: true, required: false
    private _comment?: string; 
    public get comment() {
        return this.getStringAttribute('comment');
    }
    public set comment(value: string) {
        this._comment = value;
    }
    public resetComment() {
        this._comment = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get commentInput() {
        return this._comment;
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

    // scope - computed: true, optional: true, required: false
    private _scope?: string; 
    public get scope() {
        return this.getStringAttribute('scope');
    }
    public set scope(value: string) {
        this._scope = value;
    }
    public resetScope() {
        this._scope = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get scopeInput() {
        return this._scope;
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

export class ProductionEnvironmentEnvironmentVariablesPropertyList extends cdktn.ComplexList {
    public internalValue? : ProductionEnvironmentEnvironmentVariablesProperty[] | cdktn.IResolvable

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
    public get(index: number): ProductionEnvironmentEnvironmentVariablesPropertyOutputReference {
        return new ProductionEnvironmentEnvironmentVariablesPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface ProductionEnvironmentGradualRolloutConfigPresetConfigProperty {
    /**
    * The rollout preset.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#preset CcApp#preset}
    */
    readonly preset?: string;
}
export class ProductionEnvironmentGradualRolloutConfigPresetConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentGradualRolloutConfigPresetConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._preset !== undefined) {
            hasAnyValues = true;
            internalValueResult.preset = this._preset;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentGradualRolloutConfigPresetConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._preset = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._preset = value.preset;
        }
    }

    // preset - computed: true, optional: true, required: false
    private _preset?: string; 
    public get preset() {
        return this.getStringAttribute('preset');
    }
    public set preset(value: string) {
        this._preset = value;
    }
    public resetPreset() {
        this._preset = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get presetInput() {
        return this._preset;
    }
}
export interface ProductionEnvironmentGradualRolloutConfigProperty {
    /**
    * A preset gradual rollout strategy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#preset_config CcApp#preset_config}
    */
    readonly presetConfig?: ProductionEnvironmentGradualRolloutConfigPresetConfigProperty;
}
export class ProductionEnvironmentGradualRolloutConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentGradualRolloutConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._presetConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.presetConfig = this._presetConfig?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentGradualRolloutConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._presetConfig.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._presetConfig.internalValue = value.presetConfig;
        }
    }

    // preset_config - computed: true, optional: true, required: false
    private _presetConfig = new ProductionEnvironmentGradualRolloutConfigPresetConfigPropertyOutputReference(this, "preset_config");
    public get presetConfig() {
        return this._presetConfig;
    }
    public putPresetConfig(value: ProductionEnvironmentGradualRolloutConfigPresetConfigProperty) {
        this._presetConfig.internalValue = value;
    }
    public resetPresetConfig() {
        this._presetConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get presetConfigInput() {
        return this._presetConfig.internalValue;
    }
}
export interface ProductionEnvironmentNetworkConfigProperty {
    /**
    * The ARN of the network connector that builds use.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#build_network_connector_arn CcApp#build_network_connector_arn}
    */
    readonly buildNetworkConnectorArn?: string;
    /**
    * The ARN of the network connector that runtime compute uses.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#compute_network_connector_arn CcApp#compute_network_connector_arn}
    */
    readonly computeNetworkConnectorArn?: string;
}
export class ProductionEnvironmentNetworkConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentNetworkConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._buildNetworkConnectorArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.buildNetworkConnectorArn = this._buildNetworkConnectorArn;
        }
        if (this._computeNetworkConnectorArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.computeNetworkConnectorArn = this._computeNetworkConnectorArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentNetworkConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._buildNetworkConnectorArn = undefined;
            this._computeNetworkConnectorArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._buildNetworkConnectorArn = value.buildNetworkConnectorArn;
            this._computeNetworkConnectorArn = value.computeNetworkConnectorArn;
        }
    }

    // build_network_connector_arn - computed: true, optional: true, required: false
    private _buildNetworkConnectorArn?: string; 
    public get buildNetworkConnectorArn() {
        return this.getStringAttribute('build_network_connector_arn');
    }
    public set buildNetworkConnectorArn(value: string) {
        this._buildNetworkConnectorArn = value;
    }
    public resetBuildNetworkConnectorArn() {
        this._buildNetworkConnectorArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get buildNetworkConnectorArnInput() {
        return this._buildNetworkConnectorArn;
    }

    // compute_network_connector_arn - computed: true, optional: true, required: false
    private _computeNetworkConnectorArn?: string; 
    public get computeNetworkConnectorArn() {
        return this.getStringAttribute('compute_network_connector_arn');
    }
    public set computeNetworkConnectorArn(value: string) {
        this._computeNetworkConnectorArn = value;
    }
    public resetComputeNetworkConnectorArn() {
        this._computeNetworkConnectorArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get computeNetworkConnectorArnInput() {
        return this._computeNetworkConnectorArn;
    }
}
export interface ProductionEnvironmentSourceConfigGitSourceProperty {
    /**
    * Patterns of the branches that the environment deploys.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#branch_match_patterns CcApp#branch_match_patterns}
    */
    readonly branchMatchPatterns?: string[];
    /**
    * The Git events that start a deployment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#deployment_trigger_events CcApp#deployment_trigger_events}
    */
    readonly deploymentTriggerEvents?: string[];
}
export class ProductionEnvironmentSourceConfigGitSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentSourceConfigGitSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._branchMatchPatterns !== undefined) {
            hasAnyValues = true;
            internalValueResult.branchMatchPatterns = this._branchMatchPatterns;
        }
        if (this._deploymentTriggerEvents !== undefined) {
            hasAnyValues = true;
            internalValueResult.deploymentTriggerEvents = this._deploymentTriggerEvents;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentSourceConfigGitSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._branchMatchPatterns = undefined;
            this._deploymentTriggerEvents = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._branchMatchPatterns = value.branchMatchPatterns;
            this._deploymentTriggerEvents = value.deploymentTriggerEvents;
        }
    }

    // branch_match_patterns - computed: true, optional: true, required: false
    private _branchMatchPatterns?: string[]; 
    public get branchMatchPatterns() {
        return this.getListAttribute('branch_match_patterns');
    }
    public set branchMatchPatterns(value: string[]) {
        this._branchMatchPatterns = value;
    }
    public resetBranchMatchPatterns() {
        this._branchMatchPatterns = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get branchMatchPatternsInput() {
        return this._branchMatchPatterns;
    }

    // deployment_trigger_events - computed: true, optional: true, required: false
    private _deploymentTriggerEvents?: string[]; 
    public get deploymentTriggerEvents() {
        return cdktn.Fn.tolist(this.getListAttribute('deployment_trigger_events'));
    }
    public set deploymentTriggerEvents(value: string[]) {
        this._deploymentTriggerEvents = value;
    }
    public resetDeploymentTriggerEvents() {
        this._deploymentTriggerEvents = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get deploymentTriggerEventsInput() {
        return this._deploymentTriggerEvents;
    }
}
export interface ProductionEnvironmentSourceConfigProperty {
    /**
    * The Git branches the environment deploys from.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#git_source CcApp#git_source}
    */
    readonly gitSource?: ProductionEnvironmentSourceConfigGitSourceProperty;
}
export class ProductionEnvironmentSourceConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentSourceConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._gitSource?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.gitSource = this._gitSource?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentSourceConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._gitSource.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._gitSource.internalValue = value.gitSource;
        }
    }

    // git_source - computed: true, optional: true, required: false
    private _gitSource = new ProductionEnvironmentSourceConfigGitSourcePropertyOutputReference(this, "git_source");
    public get gitSource() {
        return this._gitSource;
    }
    public putGitSource(value: ProductionEnvironmentSourceConfigGitSourceProperty) {
        this._gitSource.internalValue = value;
    }
    public resetGitSource() {
        this._gitSource.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get gitSourceInput() {
        return this._gitSource.internalValue;
    }
}
export interface ProductionEnvironmentWafLogConfigsCloudwatchLogsConfigProperty {
    /**
    * The ARN of the log group that receives the logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#log_group_arn CcApp#log_group_arn}
    */
    readonly logGroupArn?: string;
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate CcApp#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Which requests to log.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#scope CcApp#scope}
    */
    readonly scope?: string;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#status CcApp#status}
    */
    readonly status?: string;
}
export class ProductionEnvironmentWafLogConfigsCloudwatchLogsConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentWafLogConfigsCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._logGroupArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.logGroupArn = this._logGroupArn;
        }
        if (this._samplingRate !== undefined) {
            hasAnyValues = true;
            internalValueResult.samplingRate = this._samplingRate;
        }
        if (this._scope !== undefined) {
            hasAnyValues = true;
            internalValueResult.scope = this._scope;
        }
        if (this._status !== undefined) {
            hasAnyValues = true;
            internalValueResult.status = this._status;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentWafLogConfigsCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._logGroupArn = undefined;
            this._samplingRate = undefined;
            this._scope = undefined;
            this._status = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._logGroupArn = value.logGroupArn;
            this._samplingRate = value.samplingRate;
            this._scope = value.scope;
            this._status = value.status;
        }
    }

    // log_group_arn - computed: true, optional: true, required: false
    private _logGroupArn?: string; 
    public get logGroupArn() {
        return this.getStringAttribute('log_group_arn');
    }
    public set logGroupArn(value: string) {
        this._logGroupArn = value;
    }
    public resetLogGroupArn() {
        this._logGroupArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get logGroupArnInput() {
        return this._logGroupArn;
    }

    // sampling_rate - computed: true, optional: true, required: false
    private _samplingRate?: number; 
    public get samplingRate() {
        return this.getNumberAttribute('sampling_rate');
    }
    public set samplingRate(value: number) {
        this._samplingRate = value;
    }
    public resetSamplingRate() {
        this._samplingRate = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get samplingRateInput() {
        return this._samplingRate;
    }

    // scope - computed: true, optional: true, required: false
    private _scope?: string; 
    public get scope() {
        return this.getStringAttribute('scope');
    }
    public set scope(value: string) {
        this._scope = value;
    }
    public resetScope() {
        this._scope = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get scopeInput() {
        return this._scope;
    }

    // status - computed: true, optional: true, required: false
    private _status?: string; 
    public get status() {
        return this.getStringAttribute('status');
    }
    public set status(value: string) {
        this._status = value;
    }
    public resetStatus() {
        this._status = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusInput() {
        return this._status;
    }
}
export interface ProductionEnvironmentWafLogConfigsS3ConfigProperty {
    /**
    * The ARN of the bucket that receives the logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn CcApp#bucket_arn}
    */
    readonly bucketArn?: string;
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate CcApp#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Which requests to log.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#scope CcApp#scope}
    */
    readonly scope?: string;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#status CcApp#status}
    */
    readonly status?: string;
}
export class ProductionEnvironmentWafLogConfigsS3ConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentWafLogConfigsS3ConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketArn = this._bucketArn;
        }
        if (this._samplingRate !== undefined) {
            hasAnyValues = true;
            internalValueResult.samplingRate = this._samplingRate;
        }
        if (this._scope !== undefined) {
            hasAnyValues = true;
            internalValueResult.scope = this._scope;
        }
        if (this._status !== undefined) {
            hasAnyValues = true;
            internalValueResult.status = this._status;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentWafLogConfigsS3ConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketArn = undefined;
            this._samplingRate = undefined;
            this._scope = undefined;
            this._status = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketArn = value.bucketArn;
            this._samplingRate = value.samplingRate;
            this._scope = value.scope;
            this._status = value.status;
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

    // sampling_rate - computed: true, optional: true, required: false
    private _samplingRate?: number; 
    public get samplingRate() {
        return this.getNumberAttribute('sampling_rate');
    }
    public set samplingRate(value: number) {
        this._samplingRate = value;
    }
    public resetSamplingRate() {
        this._samplingRate = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get samplingRateInput() {
        return this._samplingRate;
    }

    // scope - computed: true, optional: true, required: false
    private _scope?: string; 
    public get scope() {
        return this.getStringAttribute('scope');
    }
    public set scope(value: string) {
        this._scope = value;
    }
    public resetScope() {
        this._scope = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get scopeInput() {
        return this._scope;
    }

    // status - computed: true, optional: true, required: false
    private _status?: string; 
    public get status() {
        return this.getStringAttribute('status');
    }
    public set status(value: string) {
        this._status = value;
    }
    public resetStatus() {
        this._status = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusInput() {
        return this._status;
    }
}
export interface ProductionEnvironmentWafLogConfigsProperty {
    /**
    * Delivery of WAF logs to CloudWatch Logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config CcApp#cloudwatch_logs_config}
    */
    readonly cloudwatchLogsConfig?: ProductionEnvironmentWafLogConfigsCloudwatchLogsConfigProperty;
    /**
    * Delivery of WAF logs to Amazon S3.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config CcApp#s3_config}
    */
    readonly s3Config?: ProductionEnvironmentWafLogConfigsS3ConfigProperty;
}
export class ProductionEnvironmentWafLogConfigsPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): ProductionEnvironmentWafLogConfigsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cloudwatchLogsConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.cloudwatchLogsConfig = this._cloudwatchLogsConfig?.internalValue;
        }
        if (this._s3Config?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3Config = this._s3Config?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentWafLogConfigsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cloudwatchLogsConfig.internalValue = undefined;
            this._s3Config.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cloudwatchLogsConfig.internalValue = value.cloudwatchLogsConfig;
            this._s3Config.internalValue = value.s3Config;
        }
    }

    // cloudwatch_logs_config - computed: true, optional: true, required: false
    private _cloudwatchLogsConfig = new ProductionEnvironmentWafLogConfigsCloudwatchLogsConfigPropertyOutputReference(this, "cloudwatch_logs_config");
    public get cloudwatchLogsConfig() {
        return this._cloudwatchLogsConfig;
    }
    public putCloudwatchLogsConfig(value: ProductionEnvironmentWafLogConfigsCloudwatchLogsConfigProperty) {
        this._cloudwatchLogsConfig.internalValue = value;
    }
    public resetCloudwatchLogsConfig() {
        this._cloudwatchLogsConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cloudwatchLogsConfigInput() {
        return this._cloudwatchLogsConfig.internalValue;
    }

    // s3_config - computed: true, optional: true, required: false
    private _s3Config = new ProductionEnvironmentWafLogConfigsS3ConfigPropertyOutputReference(this, "s3_config");
    public get s3Config() {
        return this._s3Config;
    }
    public putS3Config(value: ProductionEnvironmentWafLogConfigsS3ConfigProperty) {
        this._s3Config.internalValue = value;
    }
    public resetS3Config() {
        this._s3Config.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3ConfigInput() {
        return this._s3Config.internalValue;
    }
}

export class ProductionEnvironmentWafLogConfigsPropertyList extends cdktn.ComplexList {
    public internalValue? : ProductionEnvironmentWafLogConfigsProperty[] | cdktn.IResolvable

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
    public get(index: number): ProductionEnvironmentWafLogConfigsPropertyOutputReference {
        return new ProductionEnvironmentWafLogConfigsPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface ProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigProperty {
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate CcApp#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#status CcApp#status}
    */
    readonly status?: string;
}
export class ProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._samplingRate !== undefined) {
            hasAnyValues = true;
            internalValueResult.samplingRate = this._samplingRate;
        }
        if (this._status !== undefined) {
            hasAnyValues = true;
            internalValueResult.status = this._status;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._samplingRate = undefined;
            this._status = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._samplingRate = value.samplingRate;
            this._status = value.status;
        }
    }

    // log_group_arn - computed: true, optional: false, required: false
    public get logGroupArn() {
        return this.getStringAttribute('log_group_arn');
    }

    // sampling_rate - computed: true, optional: true, required: false
    private _samplingRate?: number; 
    public get samplingRate() {
        return this.getNumberAttribute('sampling_rate');
    }
    public set samplingRate(value: number) {
        this._samplingRate = value;
    }
    public resetSamplingRate() {
        this._samplingRate = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get samplingRateInput() {
        return this._samplingRate;
    }

    // status - computed: true, optional: true, required: false
    private _status?: string; 
    public get status() {
        return this.getStringAttribute('status');
    }
    public set status(value: string) {
        this._status = value;
    }
    public resetStatus() {
        this._status = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusInput() {
        return this._status;
    }
}
export interface ProductionEnvironmentWebAccessLogConfigS3ConfigProperty {
    /**
    * The ARN of the bucket that receives the logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#bucket_arn CcApp#bucket_arn}
    */
    readonly bucketArn?: string;
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#sampling_rate CcApp#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#status CcApp#status}
    */
    readonly status?: string;
}
export class ProductionEnvironmentWebAccessLogConfigS3ConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentWebAccessLogConfigS3ConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketArn = this._bucketArn;
        }
        if (this._samplingRate !== undefined) {
            hasAnyValues = true;
            internalValueResult.samplingRate = this._samplingRate;
        }
        if (this._status !== undefined) {
            hasAnyValues = true;
            internalValueResult.status = this._status;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentWebAccessLogConfigS3ConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketArn = undefined;
            this._samplingRate = undefined;
            this._status = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketArn = value.bucketArn;
            this._samplingRate = value.samplingRate;
            this._status = value.status;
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

    // sampling_rate - computed: true, optional: true, required: false
    private _samplingRate?: number; 
    public get samplingRate() {
        return this.getNumberAttribute('sampling_rate');
    }
    public set samplingRate(value: number) {
        this._samplingRate = value;
    }
    public resetSamplingRate() {
        this._samplingRate = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get samplingRateInput() {
        return this._samplingRate;
    }

    // status - computed: true, optional: true, required: false
    private _status?: string; 
    public get status() {
        return this.getStringAttribute('status');
    }
    public set status(value: string) {
        this._status = value;
    }
    public resetStatus() {
        this._status = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusInput() {
        return this._status;
    }
}
export interface ProductionEnvironmentWebAccessLogConfigProperty {
    /**
    * Delivery of access logs to CloudWatch Logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#cloudwatch_logs_config CcApp#cloudwatch_logs_config}
    */
    readonly cloudwatchLogsConfig?: ProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigProperty;
    /**
    * Delivery of access logs to Amazon S3.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#s3_config CcApp#s3_config}
    */
    readonly s3Config?: ProductionEnvironmentWebAccessLogConfigS3ConfigProperty;
}
export class ProductionEnvironmentWebAccessLogConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentWebAccessLogConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cloudwatchLogsConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.cloudwatchLogsConfig = this._cloudwatchLogsConfig?.internalValue;
        }
        if (this._s3Config?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3Config = this._s3Config?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentWebAccessLogConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cloudwatchLogsConfig.internalValue = undefined;
            this._s3Config.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cloudwatchLogsConfig.internalValue = value.cloudwatchLogsConfig;
            this._s3Config.internalValue = value.s3Config;
        }
    }

    // cloudwatch_logs_config - computed: true, optional: true, required: false
    private _cloudwatchLogsConfig = new ProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigPropertyOutputReference(this, "cloudwatch_logs_config");
    public get cloudwatchLogsConfig() {
        return this._cloudwatchLogsConfig;
    }
    public putCloudwatchLogsConfig(value: ProductionEnvironmentWebAccessLogConfigCloudwatchLogsConfigProperty) {
        this._cloudwatchLogsConfig.internalValue = value;
    }
    public resetCloudwatchLogsConfig() {
        this._cloudwatchLogsConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cloudwatchLogsConfigInput() {
        return this._cloudwatchLogsConfig.internalValue;
    }

    // s3_config - computed: true, optional: true, required: false
    private _s3Config = new ProductionEnvironmentWebAccessLogConfigS3ConfigPropertyOutputReference(this, "s3_config");
    public get s3Config() {
        return this._s3Config;
    }
    public putS3Config(value: ProductionEnvironmentWebAccessLogConfigS3ConfigProperty) {
        this._s3Config.internalValue = value;
    }
    public resetS3Config() {
        this._s3Config.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3ConfigInput() {
        return this._s3Config.internalValue;
    }
}
export interface ProductionEnvironmentWebEnvironmentAliasConfigProperty {
    /**
    * The routing mode.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#routing_mode CcApp#routing_mode}
    */
    readonly routingMode?: string;
}
export class ProductionEnvironmentWebEnvironmentAliasConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentWebEnvironmentAliasConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._routingMode !== undefined) {
            hasAnyValues = true;
            internalValueResult.routingMode = this._routingMode;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentWebEnvironmentAliasConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._routingMode = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._routingMode = value.routingMode;
        }
    }

    // routing_mode - computed: true, optional: true, required: false
    private _routingMode?: string; 
    public get routingMode() {
        return this.getStringAttribute('routing_mode');
    }
    public set routingMode(value: string) {
        this._routingMode = value;
    }
    public resetRoutingMode() {
        this._routingMode = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get routingModeInput() {
        return this._routingMode;
    }
}
export interface ProductionEnvironmentWebSkewProtectionConfigProperty {
    /**
    * The maximum age of the skew protection cookie, in seconds.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#cookie_max_age_seconds CcApp#cookie_max_age_seconds}
    */
    readonly cookieMaxAgeSeconds?: number;
    /**
    * Whether skew protection is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#status CcApp#status}
    */
    readonly status?: string;
}
export class ProductionEnvironmentWebSkewProtectionConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentWebSkewProtectionConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cookieMaxAgeSeconds !== undefined) {
            hasAnyValues = true;
            internalValueResult.cookieMaxAgeSeconds = this._cookieMaxAgeSeconds;
        }
        if (this._status !== undefined) {
            hasAnyValues = true;
            internalValueResult.status = this._status;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentWebSkewProtectionConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cookieMaxAgeSeconds = undefined;
            this._status = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cookieMaxAgeSeconds = value.cookieMaxAgeSeconds;
            this._status = value.status;
        }
    }

    // cookie_max_age_seconds - computed: true, optional: true, required: false
    private _cookieMaxAgeSeconds?: number; 
    public get cookieMaxAgeSeconds() {
        return this.getNumberAttribute('cookie_max_age_seconds');
    }
    public set cookieMaxAgeSeconds(value: number) {
        this._cookieMaxAgeSeconds = value;
    }
    public resetCookieMaxAgeSeconds() {
        this._cookieMaxAgeSeconds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cookieMaxAgeSecondsInput() {
        return this._cookieMaxAgeSeconds;
    }

    // status - computed: true, optional: true, required: false
    private _status?: string; 
    public get status() {
        return this.getStringAttribute('status');
    }
    public set status(value: string) {
        this._status = value;
    }
    public resetStatus() {
        this._status = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusInput() {
        return this._status;
    }
}
export interface ProductionEnvironmentWebProperty {
    /**
    * Access log delivery settings.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#access_log_config CcApp#access_log_config}
    */
    readonly accessLogConfig?: ProductionEnvironmentWebAccessLogConfigProperty;
    /**
    * How the environment alias routes traffic.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#environment_alias_config CcApp#environment_alias_config}
    */
    readonly environmentAliasConfig?: ProductionEnvironmentWebEnvironmentAliasConfigProperty;
    /**
    * Skew protection settings.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#skew_protection_config CcApp#skew_protection_config}
    */
    readonly skewProtectionConfig?: ProductionEnvironmentWebSkewProtectionConfigProperty;
}
export class ProductionEnvironmentWebPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentWebProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._accessLogConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.accessLogConfig = this._accessLogConfig?.internalValue;
        }
        if (this._environmentAliasConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.environmentAliasConfig = this._environmentAliasConfig?.internalValue;
        }
        if (this._skewProtectionConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.skewProtectionConfig = this._skewProtectionConfig?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentWebProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._accessLogConfig.internalValue = undefined;
            this._environmentAliasConfig.internalValue = undefined;
            this._skewProtectionConfig.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._accessLogConfig.internalValue = value.accessLogConfig;
            this._environmentAliasConfig.internalValue = value.environmentAliasConfig;
            this._skewProtectionConfig.internalValue = value.skewProtectionConfig;
        }
    }

    // access_log_config - computed: true, optional: true, required: false
    private _accessLogConfig = new ProductionEnvironmentWebAccessLogConfigPropertyOutputReference(this, "access_log_config");
    public get accessLogConfig() {
        return this._accessLogConfig;
    }
    public putAccessLogConfig(value: ProductionEnvironmentWebAccessLogConfigProperty) {
        this._accessLogConfig.internalValue = value;
    }
    public resetAccessLogConfig() {
        this._accessLogConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get accessLogConfigInput() {
        return this._accessLogConfig.internalValue;
    }

    // environment_alias_config - computed: true, optional: true, required: false
    private _environmentAliasConfig = new ProductionEnvironmentWebEnvironmentAliasConfigPropertyOutputReference(this, "environment_alias_config");
    public get environmentAliasConfig() {
        return this._environmentAliasConfig;
    }
    public putEnvironmentAliasConfig(value: ProductionEnvironmentWebEnvironmentAliasConfigProperty) {
        this._environmentAliasConfig.internalValue = value;
    }
    public resetEnvironmentAliasConfig() {
        this._environmentAliasConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get environmentAliasConfigInput() {
        return this._environmentAliasConfig.internalValue;
    }

    // skew_protection_config - computed: true, optional: true, required: false
    private _skewProtectionConfig = new ProductionEnvironmentWebSkewProtectionConfigPropertyOutputReference(this, "skew_protection_config");
    public get skewProtectionConfig() {
        return this._skewProtectionConfig;
    }
    public putSkewProtectionConfig(value: ProductionEnvironmentWebSkewProtectionConfigProperty) {
        this._skewProtectionConfig.internalValue = value;
    }
    public resetSkewProtectionConfig() {
        this._skewProtectionConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get skewProtectionConfigInput() {
        return this._skewProtectionConfig.internalValue;
    }
}
export interface ProductionEnvironmentProperty {
    /**
    * Backend settings for the environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#backend CcApp#backend}
    */
    readonly backend?: ProductionEnvironmentBackendProperty;
    /**
    * The ARN of the IAM role that the environment's compute assumes.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_arn CcApp#environment_role_arn}
    */
    readonly environmentRoleArn: string;
    /**
    * SCOPED limits the role with session policies; FULL assumes it with its full permissions.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#environment_role_permission_mode CcApp#environment_role_permission_mode}
    */
    readonly environmentRolePermissionMode?: string;
    /**
    * Environment variables for the environment. Changes take effect on the next deployment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#environment_variables CcApp#environment_variables}
    */
    readonly environmentVariables?: ProductionEnvironmentEnvironmentVariablesProperty[] | cdktn.IResolvable;
    /**
    * How deployments roll out to the environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#gradual_rollout_config CcApp#gradual_rollout_config}
    */
    readonly gradualRolloutConfig?: ProductionEnvironmentGradualRolloutConfigProperty;
    /**
    * The network connectors that the environment's build and runtime compute use.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#network_config CcApp#network_config}
    */
    readonly networkConfig?: ProductionEnvironmentNetworkConfigProperty;
    /**
    * The source configuration of the environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#source_config CcApp#source_config}
    */
    readonly sourceConfig?: ProductionEnvironmentSourceConfigProperty;
    /**
    * WAF log delivery settings.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#waf_log_configs CcApp#waf_log_configs}
    */
    readonly wafLogConfigs?: ProductionEnvironmentWafLogConfigsProperty[] | cdktn.IResolvable;
    /**
    * Web hosting settings for the environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#web CcApp#web}
    */
    readonly web?: ProductionEnvironmentWebProperty;
}
export class ProductionEnvironmentPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProductionEnvironmentProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._backend?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.backend = this._backend?.internalValue;
        }
        if (this._environmentRoleArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.environmentRoleArn = this._environmentRoleArn;
        }
        if (this._environmentRolePermissionMode !== undefined) {
            hasAnyValues = true;
            internalValueResult.environmentRolePermissionMode = this._environmentRolePermissionMode;
        }
        if (this._environmentVariables?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.environmentVariables = this._environmentVariables?.internalValue;
        }
        if (this._gradualRolloutConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.gradualRolloutConfig = this._gradualRolloutConfig?.internalValue;
        }
        if (this._networkConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.networkConfig = this._networkConfig?.internalValue;
        }
        if (this._sourceConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.sourceConfig = this._sourceConfig?.internalValue;
        }
        if (this._wafLogConfigs?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.wafLogConfigs = this._wafLogConfigs?.internalValue;
        }
        if (this._web?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.web = this._web?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProductionEnvironmentProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._backend.internalValue = undefined;
            this._environmentRoleArn = undefined;
            this._environmentRolePermissionMode = undefined;
            this._environmentVariables.internalValue = undefined;
            this._gradualRolloutConfig.internalValue = undefined;
            this._networkConfig.internalValue = undefined;
            this._sourceConfig.internalValue = undefined;
            this._wafLogConfigs.internalValue = undefined;
            this._web.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._backend.internalValue = value.backend;
            this._environmentRoleArn = value.environmentRoleArn;
            this._environmentRolePermissionMode = value.environmentRolePermissionMode;
            this._environmentVariables.internalValue = value.environmentVariables;
            this._gradualRolloutConfig.internalValue = value.gradualRolloutConfig;
            this._networkConfig.internalValue = value.networkConfig;
            this._sourceConfig.internalValue = value.sourceConfig;
            this._wafLogConfigs.internalValue = value.wafLogConfigs;
            this._web.internalValue = value.web;
        }
    }

    // backend - computed: true, optional: true, required: false
    private _backend = new ProductionEnvironmentBackendPropertyOutputReference(this, "backend");
    public get backend() {
        return this._backend;
    }
    public putBackend(value: ProductionEnvironmentBackendProperty) {
        this._backend.internalValue = value;
    }
    public resetBackend() {
        this._backend.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get backendInput() {
        return this._backend.internalValue;
    }

    // created_at - computed: true, optional: false, required: false
    public get createdAt() {
        return this.getStringAttribute('created_at');
    }

    // environment_arn - computed: true, optional: false, required: false
    public get environmentArn() {
        return this.getStringAttribute('environment_arn');
    }

    // environment_name - computed: true, optional: false, required: false
    public get environmentName() {
        return this.getStringAttribute('environment_name');
    }

    // environment_role_arn - computed: false, optional: false, required: true
    private _environmentRoleArn?: string; 
    public get environmentRoleArn() {
        return this.getStringAttribute('environment_role_arn');
    }
    public set environmentRoleArn(value: string) {
        this._environmentRoleArn = value;
    }
    // Temporarily expose input value. Use with caution.
    public get environmentRoleArnInput() {
        return this._environmentRoleArn;
    }

    // environment_role_permission_mode - computed: true, optional: true, required: false
    private _environmentRolePermissionMode?: string; 
    public get environmentRolePermissionMode() {
        return this.getStringAttribute('environment_role_permission_mode');
    }
    public set environmentRolePermissionMode(value: string) {
        this._environmentRolePermissionMode = value;
    }
    public resetEnvironmentRolePermissionMode() {
        this._environmentRolePermissionMode = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get environmentRolePermissionModeInput() {
        return this._environmentRolePermissionMode;
    }

    // environment_variables - computed: true, optional: true, required: false
    private _environmentVariables = new ProductionEnvironmentEnvironmentVariablesPropertyList(this, "environment_variables", false);
    public get environmentVariables() {
        return this._environmentVariables;
    }
    public putEnvironmentVariables(value: ProductionEnvironmentEnvironmentVariablesProperty[] | cdktn.IResolvable) {
        this._environmentVariables.internalValue = value;
    }
    public resetEnvironmentVariables() {
        this._environmentVariables.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get environmentVariablesInput() {
        return this._environmentVariables.internalValue;
    }

    // gradual_rollout_config - computed: true, optional: true, required: false
    private _gradualRolloutConfig = new ProductionEnvironmentGradualRolloutConfigPropertyOutputReference(this, "gradual_rollout_config");
    public get gradualRolloutConfig() {
        return this._gradualRolloutConfig;
    }
    public putGradualRolloutConfig(value: ProductionEnvironmentGradualRolloutConfigProperty) {
        this._gradualRolloutConfig.internalValue = value;
    }
    public resetGradualRolloutConfig() {
        this._gradualRolloutConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get gradualRolloutConfigInput() {
        return this._gradualRolloutConfig.internalValue;
    }

    // network_config - computed: true, optional: true, required: false
    private _networkConfig = new ProductionEnvironmentNetworkConfigPropertyOutputReference(this, "network_config");
    public get networkConfig() {
        return this._networkConfig;
    }
    public putNetworkConfig(value: ProductionEnvironmentNetworkConfigProperty) {
        this._networkConfig.internalValue = value;
    }
    public resetNetworkConfig() {
        this._networkConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get networkConfigInput() {
        return this._networkConfig.internalValue;
    }

    // source_config - computed: true, optional: true, required: false
    private _sourceConfig = new ProductionEnvironmentSourceConfigPropertyOutputReference(this, "source_config");
    public get sourceConfig() {
        return this._sourceConfig;
    }
    public putSourceConfig(value: ProductionEnvironmentSourceConfigProperty) {
        this._sourceConfig.internalValue = value;
    }
    public resetSourceConfig() {
        this._sourceConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceConfigInput() {
        return this._sourceConfig.internalValue;
    }

    // waf_log_configs - computed: true, optional: true, required: false
    private _wafLogConfigs = new ProductionEnvironmentWafLogConfigsPropertyList(this, "waf_log_configs", false);
    public get wafLogConfigs() {
        return this._wafLogConfigs;
    }
    public putWafLogConfigs(value: ProductionEnvironmentWafLogConfigsProperty[] | cdktn.IResolvable) {
        this._wafLogConfigs.internalValue = value;
    }
    public resetWafLogConfigs() {
        this._wafLogConfigs.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get wafLogConfigsInput() {
        return this._wafLogConfigs.internalValue;
    }

    // web - computed: true, optional: true, required: false
    private _web = new ProductionEnvironmentWebPropertyOutputReference(this, "web");
    public get web() {
        return this._web;
    }
    public putWeb(value: ProductionEnvironmentWebProperty) {
        this._web.internalValue = value;
    }
    public resetWeb() {
        this._web.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get webInput() {
        return this._web.internalValue;
    }
}
export interface GitHubSourceProperty {
    /**
    * The branch that the production environment deploys. CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#production_branch CcApp#production_branch}
    */
    readonly productionBranch?: string;
    /**
    * The URL of the repository.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#repository_url CcApp#repository_url}
    */
    readonly repositoryUrl?: string;
}
export class GitHubSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): GitHubSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._productionBranch !== undefined) {
            hasAnyValues = true;
            internalValueResult.productionBranch = this._productionBranch;
        }
        if (this._repositoryUrl !== undefined) {
            hasAnyValues = true;
            internalValueResult.repositoryUrl = this._repositoryUrl;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: GitHubSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._productionBranch = undefined;
            this._repositoryUrl = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._productionBranch = value.productionBranch;
            this._repositoryUrl = value.repositoryUrl;
        }
    }

    // production_branch - computed: true, optional: true, required: false
    private _productionBranch?: string; 
    public get productionBranch() {
        return this.getStringAttribute('production_branch');
    }
    public set productionBranch(value: string) {
        this._productionBranch = value;
    }
    public resetProductionBranch() {
        this._productionBranch = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get productionBranchInput() {
        return this._productionBranch;
    }

    // repository_url - computed: true, optional: true, required: false
    private _repositoryUrl?: string; 
    public get repositoryUrl() {
        return this.getStringAttribute('repository_url');
    }
    public set repositoryUrl(value: string) {
        this._repositoryUrl = value;
    }
    public resetRepositoryUrl() {
        this._repositoryUrl = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get repositoryUrlInput() {
        return this._repositoryUrl;
    }
}
export interface GitLabSourceProperty {
    /**
    * The owner of the repository.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#owner CcApp#owner}
    */
    readonly owner?: string;
    /**
    * The branch that the production environment deploys. CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#production_branch CcApp#production_branch}
    */
    readonly productionBranch?: string;
    /**
    * The URL of the repository.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#repository_url CcApp#repository_url}
    */
    readonly repositoryUrl?: string;
}
export class GitLabSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): GitLabSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._owner !== undefined) {
            hasAnyValues = true;
            internalValueResult.owner = this._owner;
        }
        if (this._productionBranch !== undefined) {
            hasAnyValues = true;
            internalValueResult.productionBranch = this._productionBranch;
        }
        if (this._repositoryUrl !== undefined) {
            hasAnyValues = true;
            internalValueResult.repositoryUrl = this._repositoryUrl;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: GitLabSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._owner = undefined;
            this._productionBranch = undefined;
            this._repositoryUrl = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._owner = value.owner;
            this._productionBranch = value.productionBranch;
            this._repositoryUrl = value.repositoryUrl;
        }
    }

    // owner - computed: true, optional: true, required: false
    private _owner?: string; 
    public get owner() {
        return this.getStringAttribute('owner');
    }
    public set owner(value: string) {
        this._owner = value;
    }
    public resetOwner() {
        this._owner = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get ownerInput() {
        return this._owner;
    }

    // production_branch - computed: true, optional: true, required: false
    private _productionBranch?: string; 
    public get productionBranch() {
        return this.getStringAttribute('production_branch');
    }
    public set productionBranch(value: string) {
        this._productionBranch = value;
    }
    public resetProductionBranch() {
        this._productionBranch = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get productionBranchInput() {
        return this._productionBranch;
    }

    // repository_url - computed: true, optional: true, required: false
    private _repositoryUrl?: string; 
    public get repositoryUrl() {
        return this.getStringAttribute('repository_url');
    }
    public set repositoryUrl(value: string) {
        this._repositoryUrl = value;
    }
    public resetRepositoryUrl() {
        this._repositoryUrl = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get repositoryUrlInput() {
        return this._repositoryUrl;
    }
}
export interface SourceConfigProperty {
    /**
    * A GitHub repository source.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#git_hub_source CcApp#git_hub_source}
    */
    readonly gitHubSource?: GitHubSourceProperty;
    /**
    * A GitLab repository source.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#git_lab_source CcApp#git_lab_source}
    */
    readonly gitLabSource?: GitLabSourceProperty;
}
export class SourceConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SourceConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._gitHubSource?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.gitHubSource = this._gitHubSource?.internalValue;
        }
        if (this._gitLabSource?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.gitLabSource = this._gitLabSource?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SourceConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._gitHubSource.internalValue = undefined;
            this._gitLabSource.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._gitHubSource.internalValue = value.gitHubSource;
            this._gitLabSource.internalValue = value.gitLabSource;
        }
    }

    // git_hub_source - computed: true, optional: true, required: false
    private _gitHubSource = new GitHubSourcePropertyOutputReference(this, "git_hub_source");
    public get gitHubSource() {
        return this._gitHubSource;
    }
    public putGitHubSource(value: GitHubSourceProperty) {
        this._gitHubSource.internalValue = value;
    }
    public resetGitHubSource() {
        this._gitHubSource.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get gitHubSourceInput() {
        return this._gitHubSource.internalValue;
    }

    // git_lab_source - computed: true, optional: true, required: false
    private _gitLabSource = new GitLabSourcePropertyOutputReference(this, "git_lab_source");
    public get gitLabSource() {
        return this._gitLabSource;
    }
    public putGitLabSource(value: GitLabSourceProperty) {
        this._gitLabSource.internalValue = value;
    }
    public resetGitLabSource() {
        this._gitLabSource.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get gitLabSourceInput() {
        return this._gitLabSource.internalValue;
    }
}
export interface TagsProperty {
    /**
    * The tag key.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#key CcApp#key}
    */
    readonly key?: string;
    /**
    * The tag value.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#value CcApp#value}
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
export interface BuildConfigProperty {
    /**
    * The command that builds the app.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#build_command CcApp#build_command}
    */
    readonly buildCommand?: string;
    /**
    * The command that installs dependencies.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#install_command CcApp#install_command}
    */
    readonly installCommand?: string;
    /**
    * The directory that the build writes its output to.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#output_directory CcApp#output_directory}
    */
    readonly outputDirectory?: string;
    /**
    * The directory, relative to the repository root, that the build runs in.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#root_directory CcApp#root_directory}
    */
    readonly rootDirectory?: string;
}
export class BuildConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): BuildConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._buildCommand !== undefined) {
            hasAnyValues = true;
            internalValueResult.buildCommand = this._buildCommand;
        }
        if (this._installCommand !== undefined) {
            hasAnyValues = true;
            internalValueResult.installCommand = this._installCommand;
        }
        if (this._outputDirectory !== undefined) {
            hasAnyValues = true;
            internalValueResult.outputDirectory = this._outputDirectory;
        }
        if (this._rootDirectory !== undefined) {
            hasAnyValues = true;
            internalValueResult.rootDirectory = this._rootDirectory;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: BuildConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._buildCommand = undefined;
            this._installCommand = undefined;
            this._outputDirectory = undefined;
            this._rootDirectory = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._buildCommand = value.buildCommand;
            this._installCommand = value.installCommand;
            this._outputDirectory = value.outputDirectory;
            this._rootDirectory = value.rootDirectory;
        }
    }

    // build_command - computed: true, optional: true, required: false
    private _buildCommand?: string; 
    public get buildCommand() {
        return this.getStringAttribute('build_command');
    }
    public set buildCommand(value: string) {
        this._buildCommand = value;
    }
    public resetBuildCommand() {
        this._buildCommand = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get buildCommandInput() {
        return this._buildCommand;
    }

    // install_command - computed: true, optional: true, required: false
    private _installCommand?: string; 
    public get installCommand() {
        return this.getStringAttribute('install_command');
    }
    public set installCommand(value: string) {
        this._installCommand = value;
    }
    public resetInstallCommand() {
        this._installCommand = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get installCommandInput() {
        return this._installCommand;
    }

    // output_directory - computed: true, optional: true, required: false
    private _outputDirectory?: string; 
    public get outputDirectory() {
        return this.getStringAttribute('output_directory');
    }
    public set outputDirectory(value: string) {
        this._outputDirectory = value;
    }
    public resetOutputDirectory() {
        this._outputDirectory = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get outputDirectoryInput() {
        return this._outputDirectory;
    }

    // root_directory - computed: true, optional: true, required: false
    private _rootDirectory?: string; 
    public get rootDirectory() {
        return this.getStringAttribute('root_directory');
    }
    public set rootDirectory(value: string) {
        this._rootDirectory = value;
    }
    public resetRootDirectory() {
        this._rootDirectory = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get rootDirectoryInput() {
        return this._rootDirectory;
    }
}
export interface WebProperty {
    /**
    * How the app's frontend is built.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_app#build_config CcApp#build_config}
    */
    readonly buildConfig?: BuildConfigProperty;
}
export class WebPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): WebProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._buildConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.buildConfig = this._buildConfig?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: WebProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._buildConfig.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._buildConfig.internalValue = value.buildConfig;
        }
    }

    // build_config - computed: true, optional: true, required: false
    private _buildConfig = new BuildConfigPropertyOutputReference(this, "build_config");
    public get buildConfig() {
        return this._buildConfig;
    }
    public putBuildConfig(value: BuildConfigProperty) {
        this._buildConfig.internalValue = value;
    }
    public resetBuildConfig() {
        this._buildConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get buildConfigInput() {
        return this._buildConfig.internalValue;
    }
}
}

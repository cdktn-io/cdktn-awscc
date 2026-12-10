// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcEnvironmentProps extends cdktn.TerraformMetaArguments {
    /**
    * The name of the app the environment belongs to.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#app_name CcEnvironment#app_name}
    */
    readonly appName: string;
    /**
    * Backend settings for the environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#backend CcEnvironment#backend}
    */
    readonly backend?: CcEnvironment.BackendProperty;
    /**
    * The name of the environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#environment_name CcEnvironment#environment_name}
    */
    readonly environmentName: string;
    /**
    * The ARN of the IAM role that the environment's compute assumes.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#environment_role_arn CcEnvironment#environment_role_arn}
    */
    readonly environmentRoleArn: string;
    /**
    * SCOPED limits the role with session policies; FULL assumes it with its full permissions.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#environment_role_permission_mode CcEnvironment#environment_role_permission_mode}
    */
    readonly environmentRolePermissionMode?: string;
    /**
    * Environment variables for the environment. Changes take effect on the next deployment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#environment_variables CcEnvironment#environment_variables}
    */
    readonly environmentVariables?: CcEnvironment.EnvironmentVariablesProperty[] | cdktn.IResolvable;
    /**
    * How deployments roll out to the environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#gradual_rollout_config CcEnvironment#gradual_rollout_config}
    */
    readonly gradualRolloutConfig?: CcEnvironment.GradualRolloutConfigProperty;
    /**
    * The network connectors that the environment's build and runtime compute use.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#network_config CcEnvironment#network_config}
    */
    readonly networkConfig?: CcEnvironment.NetworkConfigProperty;
    /**
    * The source configuration of the environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#source_config CcEnvironment#source_config}
    */
    readonly sourceConfig?: CcEnvironment.SourceConfigProperty;
    /**
    * Tags to apply to the resource.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#tags CcEnvironment#tags}
    */
    readonly tags?: CcEnvironment.TagsProperty[] | cdktn.IResolvable;
    /**
    * WAF log delivery settings.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#waf_log_configs CcEnvironment#waf_log_configs}
    */
    readonly wafLogConfigs?: CcEnvironment.WafLogConfigsProperty[] | cdktn.IResolvable;
    /**
    * Web hosting settings for the environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#web CcEnvironment#web}
    */
    readonly web?: CcEnvironment.WebProperty;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment awscc_amplifygen3_environment}
*/
export class CcEnvironment extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_amplifygen3_environment";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcEnvironment resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcEnvironment to import
    * @param importFromId The id of the existing CcEnvironment that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcEnvironment to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_amplifygen3_environment", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcEnvironment { return cfnRuntime.fromCfn(CcEnvironment, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment awscc_amplifygen3_environment} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcEnvironmentProps
    */
    public constructor(scope: Construct, id: string, config: CcEnvironmentProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_amplifygen3_environment',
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
    public _hydrate(config: CcEnvironmentProps) {
        if (config.appName !== undefined) { this._appName = config.appName; }
        if (config.backend !== undefined) { this._backend.internalValue = config.backend; }
        if (config.environmentName !== undefined) { this._environmentName = config.environmentName; }
        if (config.environmentRoleArn !== undefined) { this._environmentRoleArn = config.environmentRoleArn; }
        if (config.environmentRolePermissionMode !== undefined) { this._environmentRolePermissionMode = config.environmentRolePermissionMode; }
        if (config.environmentVariables !== undefined) { this._environmentVariables.internalValue = config.environmentVariables; }
        if (config.gradualRolloutConfig !== undefined) { this._gradualRolloutConfig.internalValue = config.gradualRolloutConfig; }
        if (config.networkConfig !== undefined) { this._networkConfig.internalValue = config.networkConfig; }
        if (config.sourceConfig !== undefined) { this._sourceConfig.internalValue = config.sourceConfig; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
        if (config.wafLogConfigs !== undefined) { this._wafLogConfigs.internalValue = config.wafLogConfigs; }
        if (config.web !== undefined) { this._web.internalValue = config.web; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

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
    private _backend = new CcEnvironment.BackendPropertyOutputReference(this, "backend");
    public get backend() {
        return this._backend;
    }
    public putBackend(value: CcEnvironment.BackendProperty) {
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

    // environment_name - computed: false, optional: false, required: true
    private _environmentName?: string; 
    public get environmentName() {
        return this.getStringAttribute('environment_name');
    }
    public set environmentName(value: string) {
        this._environmentName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get environmentNameInput() {
        return this._environmentName;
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
    private _environmentVariables = new CcEnvironment.EnvironmentVariablesPropertyList(this, "environment_variables", false);
    public get environmentVariables() {
        return this._environmentVariables;
    }
    public putEnvironmentVariables(value: CcEnvironment.EnvironmentVariablesProperty[] | cdktn.IResolvable) {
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
    private _gradualRolloutConfig = new CcEnvironment.GradualRolloutConfigPropertyOutputReference(this, "gradual_rollout_config");
    public get gradualRolloutConfig() {
        return this._gradualRolloutConfig;
    }
    public putGradualRolloutConfig(value: CcEnvironment.GradualRolloutConfigProperty) {
        this._gradualRolloutConfig.internalValue = value;
    }
    public resetGradualRolloutConfig() {
        this._gradualRolloutConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get gradualRolloutConfigInput() {
        return this._gradualRolloutConfig.internalValue;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // network_config - computed: true, optional: true, required: false
    private _networkConfig = new CcEnvironment.NetworkConfigPropertyOutputReference(this, "network_config");
    public get networkConfig() {
        return this._networkConfig;
    }
    public putNetworkConfig(value: CcEnvironment.NetworkConfigProperty) {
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
    private _sourceConfig = new CcEnvironment.SourceConfigPropertyOutputReference(this, "source_config");
    public get sourceConfig() {
        return this._sourceConfig;
    }
    public putSourceConfig(value: CcEnvironment.SourceConfigProperty) {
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
    private _tags = new CcEnvironment.TagsPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcEnvironment.TagsProperty[] | cdktn.IResolvable) {
        this._tags.internalValue = value;
    }
    public resetTags() {
        this._tags.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags.internalValue;
    }

    // type - computed: true, optional: false, required: false
    public get type() {
        return this.getStringAttribute('type');
    }

    // waf_log_configs - computed: true, optional: true, required: false
    private _wafLogConfigs = new CcEnvironment.WafLogConfigsPropertyList(this, "waf_log_configs", false);
    public get wafLogConfigs() {
        return this._wafLogConfigs;
    }
    public putWafLogConfigs(value: CcEnvironment.WafLogConfigsProperty[] | cdktn.IResolvable) {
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
    private _web = new CcEnvironment.WebPropertyOutputReference(this, "web");
    public get web() {
        return this._web;
    }
    public putWeb(value: CcEnvironment.WebProperty) {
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
            backend: ccEnvironmentBackendPropertyToTerraform(this._backend.internalValue),
            environment_name: cdktn.stringToTerraform(this._environmentName),
            environment_role_arn: cdktn.stringToTerraform(this._environmentRoleArn),
            environment_role_permission_mode: cdktn.stringToTerraform(this._environmentRolePermissionMode),
            environment_variables: cdktn.listMapper(ccEnvironmentEnvironmentVariablesPropertyToTerraform, false)(this._environmentVariables.internalValue),
            gradual_rollout_config: ccEnvironmentGradualRolloutConfigPropertyToTerraform(this._gradualRolloutConfig.internalValue),
            network_config: ccEnvironmentNetworkConfigPropertyToTerraform(this._networkConfig.internalValue),
            source_config: ccEnvironmentSourceConfigPropertyToTerraform(this._sourceConfig.internalValue),
            tags: cdktn.listMapper(ccEnvironmentTagsPropertyToTerraform, false)(this._tags.internalValue),
            waf_log_configs: cdktn.listMapper(ccEnvironmentWafLogConfigsPropertyToTerraform, false)(this._wafLogConfigs.internalValue),
            web: ccEnvironmentWebPropertyToTerraform(this._web.internalValue),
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
                value: ccEnvironmentBackendPropertyToHclTerraform(this._backend.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcEnvironment.BackendProperty",
            },
            environment_name: {
                value: cdktn.stringToHclTerraform(this._environmentName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            environment_role_arn: {
                value: cdktn.stringToHclTerraform(this._environmentRoleArn),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            environment_role_permission_mode: {
                value: cdktn.stringToHclTerraform(this._environmentRolePermissionMode),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            environment_variables: {
                value: cdktn.listMapperHcl(ccEnvironmentEnvironmentVariablesPropertyToHclTerraform, false)(this._environmentVariables.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcEnvironment.EnvironmentVariablesPropertyList",
            },
            gradual_rollout_config: {
                value: ccEnvironmentGradualRolloutConfigPropertyToHclTerraform(this._gradualRolloutConfig.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcEnvironment.GradualRolloutConfigProperty",
            },
            network_config: {
                value: ccEnvironmentNetworkConfigPropertyToHclTerraform(this._networkConfig.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcEnvironment.NetworkConfigProperty",
            },
            source_config: {
                value: ccEnvironmentSourceConfigPropertyToHclTerraform(this._sourceConfig.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcEnvironment.SourceConfigProperty",
            },
            tags: {
                value: cdktn.listMapperHcl(ccEnvironmentTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcEnvironment.TagsPropertyList",
            },
            waf_log_configs: {
                value: cdktn.listMapperHcl(ccEnvironmentWafLogConfigsPropertyToHclTerraform, false)(this._wafLogConfigs.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcEnvironment.WafLogConfigsPropertyList",
            },
            web: {
                value: ccEnvironmentWebPropertyToHclTerraform(this._web.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcEnvironment.WebProperty",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccEnvironmentDatabasePropertyToTerraform(struct?: CcEnvironment.DatabaseProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        backup_retention_days: cdktn.numberToTerraform(struct!.backupRetentionDays),
        max_backend_capacity_units: cdktn.numberToTerraform(struct!.maxBackendCapacityUnits),
    }
}


export function ccEnvironmentDatabasePropertyToHclTerraform(struct?: CcEnvironment.DatabaseProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigPropertyToTerraform(struct?: CcEnvironment.BackendDatabaseLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigPropertyToHclTerraform(struct?: CcEnvironment.BackendDatabaseLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentBackendDatabaseLogConfigS3ConfigPropertyToTerraform(struct?: CcEnvironment.BackendDatabaseLogConfigS3ConfigProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentBackendDatabaseLogConfigS3ConfigPropertyToHclTerraform(struct?: CcEnvironment.BackendDatabaseLogConfigS3ConfigProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentDatabaseLogConfigPropertyToTerraform(struct?: CcEnvironment.DatabaseLogConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cloudwatch_logs_config: ccEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigPropertyToTerraform(struct!.cloudwatchLogsConfig),
        s3_config: ccEnvironmentBackendDatabaseLogConfigS3ConfigPropertyToTerraform(struct!.s3Config),
    }
}


export function ccEnvironmentDatabaseLogConfigPropertyToHclTerraform(struct?: CcEnvironment.DatabaseLogConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cloudwatch_logs_config: {
            value: ccEnvironmentBackendDatabaseLogConfigCloudwatchLogsConfigPropertyToHclTerraform(struct!.cloudwatchLogsConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "BackendDatabaseLogConfigCloudwatchLogsConfigProperty",
        },
        s3_config: {
            value: ccEnvironmentBackendDatabaseLogConfigS3ConfigPropertyToHclTerraform(struct!.s3Config),
            isBlock: true,
            type: "struct",
            storageClassType: "BackendDatabaseLogConfigS3ConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccEnvironmentBackendPropertyToTerraform(struct?: CcEnvironment.BackendProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        auth: cdktn.stringToTerraform(struct!.auth),
        database: ccEnvironmentDatabasePropertyToTerraform(struct!.database),
        database_log_config: ccEnvironmentDatabaseLogConfigPropertyToTerraform(struct!.databaseLogConfig),
    }
}


export function ccEnvironmentBackendPropertyToHclTerraform(struct?: CcEnvironment.BackendProperty | cdktn.IResolvable): any {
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
            value: ccEnvironmentDatabasePropertyToHclTerraform(struct!.database),
            isBlock: true,
            type: "struct",
            storageClassType: "DatabaseProperty",
        },
        database_log_config: {
            value: ccEnvironmentDatabaseLogConfigPropertyToHclTerraform(struct!.databaseLogConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "DatabaseLogConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccEnvironmentEnvironmentVariablesPropertyToTerraform(struct?: CcEnvironment.EnvironmentVariablesProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentEnvironmentVariablesPropertyToHclTerraform(struct?: CcEnvironment.EnvironmentVariablesProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentPresetConfigPropertyToTerraform(struct?: CcEnvironment.PresetConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        preset: cdktn.stringToTerraform(struct!.preset),
    }
}


export function ccEnvironmentPresetConfigPropertyToHclTerraform(struct?: CcEnvironment.PresetConfigProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentGradualRolloutConfigPropertyToTerraform(struct?: CcEnvironment.GradualRolloutConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        preset_config: ccEnvironmentPresetConfigPropertyToTerraform(struct!.presetConfig),
    }
}


export function ccEnvironmentGradualRolloutConfigPropertyToHclTerraform(struct?: CcEnvironment.GradualRolloutConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        preset_config: {
            value: ccEnvironmentPresetConfigPropertyToHclTerraform(struct!.presetConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "PresetConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccEnvironmentNetworkConfigPropertyToTerraform(struct?: CcEnvironment.NetworkConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        build_network_connector_arn: cdktn.stringToTerraform(struct!.buildNetworkConnectorArn),
        compute_network_connector_arn: cdktn.stringToTerraform(struct!.computeNetworkConnectorArn),
    }
}


export function ccEnvironmentNetworkConfigPropertyToHclTerraform(struct?: CcEnvironment.NetworkConfigProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentGitSourcePropertyToTerraform(struct?: CcEnvironment.GitSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        branch_match_patterns: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.branchMatchPatterns),
        deployment_trigger_events: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.deploymentTriggerEvents),
    }
}


export function ccEnvironmentGitSourcePropertyToHclTerraform(struct?: CcEnvironment.GitSourceProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentSourceConfigPropertyToTerraform(struct?: CcEnvironment.SourceConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        git_source: ccEnvironmentGitSourcePropertyToTerraform(struct!.gitSource),
    }
}


export function ccEnvironmentSourceConfigPropertyToHclTerraform(struct?: CcEnvironment.SourceConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        git_source: {
            value: ccEnvironmentGitSourcePropertyToHclTerraform(struct!.gitSource),
            isBlock: true,
            type: "struct",
            storageClassType: "GitSourceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccEnvironmentTagsPropertyToTerraform(struct?: CcEnvironment.TagsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccEnvironmentTagsPropertyToHclTerraform(struct?: CcEnvironment.TagsProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentWafLogConfigsCloudwatchLogsConfigPropertyToTerraform(struct?: CcEnvironment.WafLogConfigsCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentWafLogConfigsCloudwatchLogsConfigPropertyToHclTerraform(struct?: CcEnvironment.WafLogConfigsCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentWafLogConfigsS3ConfigPropertyToTerraform(struct?: CcEnvironment.WafLogConfigsS3ConfigProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentWafLogConfigsS3ConfigPropertyToHclTerraform(struct?: CcEnvironment.WafLogConfigsS3ConfigProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentWafLogConfigsPropertyToTerraform(struct?: CcEnvironment.WafLogConfigsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cloudwatch_logs_config: ccEnvironmentWafLogConfigsCloudwatchLogsConfigPropertyToTerraform(struct!.cloudwatchLogsConfig),
        s3_config: ccEnvironmentWafLogConfigsS3ConfigPropertyToTerraform(struct!.s3Config),
    }
}


export function ccEnvironmentWafLogConfigsPropertyToHclTerraform(struct?: CcEnvironment.WafLogConfigsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cloudwatch_logs_config: {
            value: ccEnvironmentWafLogConfigsCloudwatchLogsConfigPropertyToHclTerraform(struct!.cloudwatchLogsConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "WafLogConfigsCloudwatchLogsConfigProperty",
        },
        s3_config: {
            value: ccEnvironmentWafLogConfigsS3ConfigPropertyToHclTerraform(struct!.s3Config),
            isBlock: true,
            type: "struct",
            storageClassType: "WafLogConfigsS3ConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccEnvironmentWebAccessLogConfigCloudwatchLogsConfigPropertyToTerraform(struct?: CcEnvironment.WebAccessLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        sampling_rate: cdktn.numberToTerraform(struct!.samplingRate),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccEnvironmentWebAccessLogConfigCloudwatchLogsConfigPropertyToHclTerraform(struct?: CcEnvironment.WebAccessLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentWebAccessLogConfigS3ConfigPropertyToTerraform(struct?: CcEnvironment.WebAccessLogConfigS3ConfigProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentWebAccessLogConfigS3ConfigPropertyToHclTerraform(struct?: CcEnvironment.WebAccessLogConfigS3ConfigProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentAccessLogConfigPropertyToTerraform(struct?: CcEnvironment.AccessLogConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cloudwatch_logs_config: ccEnvironmentWebAccessLogConfigCloudwatchLogsConfigPropertyToTerraform(struct!.cloudwatchLogsConfig),
        s3_config: ccEnvironmentWebAccessLogConfigS3ConfigPropertyToTerraform(struct!.s3Config),
    }
}


export function ccEnvironmentAccessLogConfigPropertyToHclTerraform(struct?: CcEnvironment.AccessLogConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cloudwatch_logs_config: {
            value: ccEnvironmentWebAccessLogConfigCloudwatchLogsConfigPropertyToHclTerraform(struct!.cloudwatchLogsConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "WebAccessLogConfigCloudwatchLogsConfigProperty",
        },
        s3_config: {
            value: ccEnvironmentWebAccessLogConfigS3ConfigPropertyToHclTerraform(struct!.s3Config),
            isBlock: true,
            type: "struct",
            storageClassType: "WebAccessLogConfigS3ConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccEnvironmentEnvironmentAliasConfigPropertyToTerraform(struct?: CcEnvironment.EnvironmentAliasConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        routing_mode: cdktn.stringToTerraform(struct!.routingMode),
    }
}


export function ccEnvironmentEnvironmentAliasConfigPropertyToHclTerraform(struct?: CcEnvironment.EnvironmentAliasConfigProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentSkewProtectionConfigPropertyToTerraform(struct?: CcEnvironment.SkewProtectionConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cookie_max_age_seconds: cdktn.numberToTerraform(struct!.cookieMaxAgeSeconds),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccEnvironmentSkewProtectionConfigPropertyToHclTerraform(struct?: CcEnvironment.SkewProtectionConfigProperty | cdktn.IResolvable): any {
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


export function ccEnvironmentWebPropertyToTerraform(struct?: CcEnvironment.WebProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        access_log_config: ccEnvironmentAccessLogConfigPropertyToTerraform(struct!.accessLogConfig),
        environment_alias_config: ccEnvironmentEnvironmentAliasConfigPropertyToTerraform(struct!.environmentAliasConfig),
        skew_protection_config: ccEnvironmentSkewProtectionConfigPropertyToTerraform(struct!.skewProtectionConfig),
    }
}


export function ccEnvironmentWebPropertyToHclTerraform(struct?: CcEnvironment.WebProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        access_log_config: {
            value: ccEnvironmentAccessLogConfigPropertyToHclTerraform(struct!.accessLogConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "AccessLogConfigProperty",
        },
        environment_alias_config: {
            value: ccEnvironmentEnvironmentAliasConfigPropertyToHclTerraform(struct!.environmentAliasConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "EnvironmentAliasConfigProperty",
        },
        skew_protection_config: {
            value: ccEnvironmentSkewProtectionConfigPropertyToHclTerraform(struct!.skewProtectionConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "SkewProtectionConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export namespace CcEnvironment {
export interface DatabaseProperty {
    /**
    * The number of days to keep database backups.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#backup_retention_days CcEnvironment#backup_retention_days}
    */
    readonly backupRetentionDays?: number;
    /**
    * The maximum backend capacity units.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#max_backend_capacity_units CcEnvironment#max_backend_capacity_units}
    */
    readonly maxBackendCapacityUnits?: number;
}
export class DatabasePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DatabaseProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: DatabaseProperty | cdktn.IResolvable | undefined) {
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
export interface BackendDatabaseLogConfigCloudwatchLogsConfigProperty {
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#sampling_rate CcEnvironment#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#status CcEnvironment#status}
    */
    readonly status?: string;
}
export class BackendDatabaseLogConfigCloudwatchLogsConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): BackendDatabaseLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: BackendDatabaseLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined) {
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
export interface BackendDatabaseLogConfigS3ConfigProperty {
    /**
    * The ARN of the bucket that receives the logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#bucket_arn CcEnvironment#bucket_arn}
    */
    readonly bucketArn?: string;
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#sampling_rate CcEnvironment#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#status CcEnvironment#status}
    */
    readonly status?: string;
}
export class BackendDatabaseLogConfigS3ConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): BackendDatabaseLogConfigS3ConfigProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: BackendDatabaseLogConfigS3ConfigProperty | cdktn.IResolvable | undefined) {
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
export interface DatabaseLogConfigProperty {
    /**
    * Delivery of database logs to CloudWatch Logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#cloudwatch_logs_config CcEnvironment#cloudwatch_logs_config}
    */
    readonly cloudwatchLogsConfig?: BackendDatabaseLogConfigCloudwatchLogsConfigProperty;
    /**
    * Delivery of database logs to Amazon S3.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#s3_config CcEnvironment#s3_config}
    */
    readonly s3Config?: BackendDatabaseLogConfigS3ConfigProperty;
}
export class DatabaseLogConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DatabaseLogConfigProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: DatabaseLogConfigProperty | cdktn.IResolvable | undefined) {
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
    private _cloudwatchLogsConfig = new BackendDatabaseLogConfigCloudwatchLogsConfigPropertyOutputReference(this, "cloudwatch_logs_config");
    public get cloudwatchLogsConfig() {
        return this._cloudwatchLogsConfig;
    }
    public putCloudwatchLogsConfig(value: BackendDatabaseLogConfigCloudwatchLogsConfigProperty) {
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
    private _s3Config = new BackendDatabaseLogConfigS3ConfigPropertyOutputReference(this, "s3_config");
    public get s3Config() {
        return this._s3Config;
    }
    public putS3Config(value: BackendDatabaseLogConfigS3ConfigProperty) {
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
export interface BackendProperty {
    /**
    * The authentication configuration document.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#auth CcEnvironment#auth}
    */
    readonly auth?: string;
    /**
    * Database settings for the environment's backend.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#database CcEnvironment#database}
    */
    readonly database?: DatabaseProperty;
    /**
    * Database log delivery settings.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#database_log_config CcEnvironment#database_log_config}
    */
    readonly databaseLogConfig?: DatabaseLogConfigProperty;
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

    public set internalValue(value: BackendProperty | cdktn.IResolvable | undefined) {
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
    private _database = new DatabasePropertyOutputReference(this, "database");
    public get database() {
        return this._database;
    }
    public putDatabase(value: DatabaseProperty) {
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
    private _databaseLogConfig = new DatabaseLogConfigPropertyOutputReference(this, "database_log_config");
    public get databaseLogConfig() {
        return this._databaseLogConfig;
    }
    public putDatabaseLogConfig(value: DatabaseLogConfigProperty) {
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
export interface EnvironmentVariablesProperty {
    /**
    * A comment about the environment variable.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#comment CcEnvironment#comment}
    */
    readonly comment?: string;
    /**
    * The name of the environment variable.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#key CcEnvironment#key}
    */
    readonly key?: string;
    /**
    * Where the environment variable is available.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#scope CcEnvironment#scope}
    */
    readonly scope?: string;
    /**
    * Whether the value is plaintext or sensitive.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#type CcEnvironment#type}
    */
    readonly type?: string;
    /**
    * The write-only value of the environment variable.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#value CcEnvironment#value}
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

    public set internalValue(value: EnvironmentVariablesProperty | cdktn.IResolvable | undefined) {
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
export interface PresetConfigProperty {
    /**
    * The rollout preset.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#preset CcEnvironment#preset}
    */
    readonly preset?: string;
}
export class PresetConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PresetConfigProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: PresetConfigProperty | cdktn.IResolvable | undefined) {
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
export interface GradualRolloutConfigProperty {
    /**
    * A preset gradual rollout strategy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#preset_config CcEnvironment#preset_config}
    */
    readonly presetConfig?: PresetConfigProperty;
}
export class GradualRolloutConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): GradualRolloutConfigProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: GradualRolloutConfigProperty | cdktn.IResolvable | undefined) {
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
    private _presetConfig = new PresetConfigPropertyOutputReference(this, "preset_config");
    public get presetConfig() {
        return this._presetConfig;
    }
    public putPresetConfig(value: PresetConfigProperty) {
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
export interface NetworkConfigProperty {
    /**
    * The ARN of the network connector that builds use.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#build_network_connector_arn CcEnvironment#build_network_connector_arn}
    */
    readonly buildNetworkConnectorArn?: string;
    /**
    * The ARN of the network connector that runtime compute uses.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#compute_network_connector_arn CcEnvironment#compute_network_connector_arn}
    */
    readonly computeNetworkConnectorArn?: string;
}
export class NetworkConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): NetworkConfigProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: NetworkConfigProperty | cdktn.IResolvable | undefined) {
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
export interface GitSourceProperty {
    /**
    * Patterns of the branches that the environment deploys.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#branch_match_patterns CcEnvironment#branch_match_patterns}
    */
    readonly branchMatchPatterns?: string[];
    /**
    * The Git events that start a deployment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#deployment_trigger_events CcEnvironment#deployment_trigger_events}
    */
    readonly deploymentTriggerEvents?: string[];
}
export class GitSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): GitSourceProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: GitSourceProperty | cdktn.IResolvable | undefined) {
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
export interface SourceConfigProperty {
    /**
    * The Git branches the environment deploys from.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#git_source CcEnvironment#git_source}
    */
    readonly gitSource?: GitSourceProperty;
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
        if (this._gitSource?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.gitSource = this._gitSource?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SourceConfigProperty | cdktn.IResolvable | undefined) {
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
    private _gitSource = new GitSourcePropertyOutputReference(this, "git_source");
    public get gitSource() {
        return this._gitSource;
    }
    public putGitSource(value: GitSourceProperty) {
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
export interface TagsProperty {
    /**
    * The tag key.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#key CcEnvironment#key}
    */
    readonly key?: string;
    /**
    * The tag value.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#value CcEnvironment#value}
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
export interface WafLogConfigsCloudwatchLogsConfigProperty {
    /**
    * The ARN of the log group that receives the logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#log_group_arn CcEnvironment#log_group_arn}
    */
    readonly logGroupArn?: string;
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#sampling_rate CcEnvironment#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Which requests to log.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#scope CcEnvironment#scope}
    */
    readonly scope?: string;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#status CcEnvironment#status}
    */
    readonly status?: string;
}
export class WafLogConfigsCloudwatchLogsConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): WafLogConfigsCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: WafLogConfigsCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined) {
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
export interface WafLogConfigsS3ConfigProperty {
    /**
    * The ARN of the bucket that receives the logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#bucket_arn CcEnvironment#bucket_arn}
    */
    readonly bucketArn?: string;
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#sampling_rate CcEnvironment#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Which requests to log.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#scope CcEnvironment#scope}
    */
    readonly scope?: string;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#status CcEnvironment#status}
    */
    readonly status?: string;
}
export class WafLogConfigsS3ConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): WafLogConfigsS3ConfigProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: WafLogConfigsS3ConfigProperty | cdktn.IResolvable | undefined) {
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
export interface WafLogConfigsProperty {
    /**
    * Delivery of WAF logs to CloudWatch Logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#cloudwatch_logs_config CcEnvironment#cloudwatch_logs_config}
    */
    readonly cloudwatchLogsConfig?: WafLogConfigsCloudwatchLogsConfigProperty;
    /**
    * Delivery of WAF logs to Amazon S3.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#s3_config CcEnvironment#s3_config}
    */
    readonly s3Config?: WafLogConfigsS3ConfigProperty;
}
export class WafLogConfigsPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): WafLogConfigsProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: WafLogConfigsProperty | cdktn.IResolvable | undefined) {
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
    private _cloudwatchLogsConfig = new WafLogConfigsCloudwatchLogsConfigPropertyOutputReference(this, "cloudwatch_logs_config");
    public get cloudwatchLogsConfig() {
        return this._cloudwatchLogsConfig;
    }
    public putCloudwatchLogsConfig(value: WafLogConfigsCloudwatchLogsConfigProperty) {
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
    private _s3Config = new WafLogConfigsS3ConfigPropertyOutputReference(this, "s3_config");
    public get s3Config() {
        return this._s3Config;
    }
    public putS3Config(value: WafLogConfigsS3ConfigProperty) {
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

export class WafLogConfigsPropertyList extends cdktn.ComplexList {
    public internalValue? : WafLogConfigsProperty[] | cdktn.IResolvable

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
    public get(index: number): WafLogConfigsPropertyOutputReference {
        return new WafLogConfigsPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface WebAccessLogConfigCloudwatchLogsConfigProperty {
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#sampling_rate CcEnvironment#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#status CcEnvironment#status}
    */
    readonly status?: string;
}
export class WebAccessLogConfigCloudwatchLogsConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): WebAccessLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: WebAccessLogConfigCloudwatchLogsConfigProperty | cdktn.IResolvable | undefined) {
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
export interface WebAccessLogConfigS3ConfigProperty {
    /**
    * The ARN of the bucket that receives the logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#bucket_arn CcEnvironment#bucket_arn}
    */
    readonly bucketArn?: string;
    /**
    * The percentage of requests to log, from 0 to 100.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#sampling_rate CcEnvironment#sampling_rate}
    */
    readonly samplingRate?: number;
    /**
    * Whether delivery is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#status CcEnvironment#status}
    */
    readonly status?: string;
}
export class WebAccessLogConfigS3ConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): WebAccessLogConfigS3ConfigProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: WebAccessLogConfigS3ConfigProperty | cdktn.IResolvable | undefined) {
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
export interface AccessLogConfigProperty {
    /**
    * Delivery of access logs to CloudWatch Logs.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#cloudwatch_logs_config CcEnvironment#cloudwatch_logs_config}
    */
    readonly cloudwatchLogsConfig?: WebAccessLogConfigCloudwatchLogsConfigProperty;
    /**
    * Delivery of access logs to Amazon S3.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#s3_config CcEnvironment#s3_config}
    */
    readonly s3Config?: WebAccessLogConfigS3ConfigProperty;
}
export class AccessLogConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AccessLogConfigProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: AccessLogConfigProperty | cdktn.IResolvable | undefined) {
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
    private _cloudwatchLogsConfig = new WebAccessLogConfigCloudwatchLogsConfigPropertyOutputReference(this, "cloudwatch_logs_config");
    public get cloudwatchLogsConfig() {
        return this._cloudwatchLogsConfig;
    }
    public putCloudwatchLogsConfig(value: WebAccessLogConfigCloudwatchLogsConfigProperty) {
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
    private _s3Config = new WebAccessLogConfigS3ConfigPropertyOutputReference(this, "s3_config");
    public get s3Config() {
        return this._s3Config;
    }
    public putS3Config(value: WebAccessLogConfigS3ConfigProperty) {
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
export interface EnvironmentAliasConfigProperty {
    /**
    * The routing mode.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#routing_mode CcEnvironment#routing_mode}
    */
    readonly routingMode?: string;
}
export class EnvironmentAliasConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): EnvironmentAliasConfigProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: EnvironmentAliasConfigProperty | cdktn.IResolvable | undefined) {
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
export interface SkewProtectionConfigProperty {
    /**
    * The maximum age of the skew protection cookie, in seconds.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#cookie_max_age_seconds CcEnvironment#cookie_max_age_seconds}
    */
    readonly cookieMaxAgeSeconds?: number;
    /**
    * Whether skew protection is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#status CcEnvironment#status}
    */
    readonly status?: string;
}
export class SkewProtectionConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SkewProtectionConfigProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: SkewProtectionConfigProperty | cdktn.IResolvable | undefined) {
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
export interface WebProperty {
    /**
    * Access log delivery settings.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#access_log_config CcEnvironment#access_log_config}
    */
    readonly accessLogConfig?: AccessLogConfigProperty;
    /**
    * How the environment alias routes traffic.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#environment_alias_config CcEnvironment#environment_alias_config}
    */
    readonly environmentAliasConfig?: EnvironmentAliasConfigProperty;
    /**
    * Skew protection settings.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_environment#skew_protection_config CcEnvironment#skew_protection_config}
    */
    readonly skewProtectionConfig?: SkewProtectionConfigProperty;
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

    public set internalValue(value: WebProperty | cdktn.IResolvable | undefined) {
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
    private _accessLogConfig = new AccessLogConfigPropertyOutputReference(this, "access_log_config");
    public get accessLogConfig() {
        return this._accessLogConfig;
    }
    public putAccessLogConfig(value: AccessLogConfigProperty) {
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
    private _environmentAliasConfig = new EnvironmentAliasConfigPropertyOutputReference(this, "environment_alias_config");
    public get environmentAliasConfig() {
        return this._environmentAliasConfig;
    }
    public putEnvironmentAliasConfig(value: EnvironmentAliasConfigProperty) {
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
    private _skewProtectionConfig = new SkewProtectionConfigPropertyOutputReference(this, "skew_protection_config");
    public get skewProtectionConfig() {
        return this._skewProtectionConfig;
    }
    public putSkewProtectionConfig(value: SkewProtectionConfigProperty) {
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
}

// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcExperimentProps extends cdktn.TerraformMetaArguments {
    /**
    * A description of the experiment. Up to 1,024 characters, with no control characters.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#description CcExperiment#description}
    */
    readonly description?: string;
    /**
    * The configuration for the experiment's type. Its member must match ExperimentType: a DATASET experiment takes ExperimentConfig.Dataset.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#experiment_config CcExperiment#experiment_config}
    */
    readonly experimentConfig: CcExperiment.ExperimentConfigProperty;
    /**
    * The type of the experiment, which determines what its runs test the target against. Cannot be changed after the experiment is created.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#experiment_type CcExperiment#experiment_type}
    */
    readonly experimentType: string;
    /**
    * The name of the experiment, 1 to 256 characters with no control characters.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#name CcExperiment#name}
    */
    readonly name?: string;
    /**
    * An array of key-value pairs to apply to this resource.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#tags CcExperiment#tags}
    */
    readonly tags?: CcExperiment.TagsProperty[] | cdktn.IResolvable;
    /**
    * The target that the experiment tests, including its service name, environment, and definition. Cannot be changed after the experiment is created.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#target CcExperiment#target}
    */
    readonly target: CcExperiment.TargetProperty;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment awscc_cloudwatch_experiment}
*/
export class CcExperiment extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_cloudwatch_experiment";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcExperiment resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcExperiment to import
    * @param importFromId The id of the existing CcExperiment that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcExperiment to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_cloudwatch_experiment", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcExperiment { return cfnRuntime.fromCfn(CcExperiment, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment awscc_cloudwatch_experiment} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcExperimentProps
    */
    public constructor(scope: Construct, id: string, config: CcExperimentProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_cloudwatch_experiment',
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
    public _hydrate(config: CcExperimentProps) {
        if (config.description !== undefined) { this._description = config.description; }
        if (config.experimentConfig !== undefined) { this._experimentConfig.internalValue = config.experimentConfig; }
        if (config.experimentType !== undefined) { this._experimentType = config.experimentType; }
        if (config.name !== undefined) { this._name = config.name; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
        if (config.target !== undefined) { this._target.internalValue = config.target; }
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

    // experiment_config - computed: false, optional: false, required: true
    private _experimentConfig = new CcExperiment.ExperimentConfigPropertyOutputReference(this, "experiment_config");
    public get experimentConfig() {
        return this._experimentConfig;
    }
    public putExperimentConfig(value: CcExperiment.ExperimentConfigProperty) {
        this._experimentConfig.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get experimentConfigInput() {
        return this._experimentConfig.internalValue;
    }

    // experiment_id - computed: true, optional: false, required: false
    public get experimentId() {
        return this.getStringAttribute('experiment_id');
    }

    // experiment_type - computed: false, optional: false, required: true
    private _experimentType?: string; 
    public get experimentType() {
        return this.getStringAttribute('experiment_type');
    }
    public set experimentType(value: string) {
        this._experimentType = value;
    }
    // Temporarily expose input value. Use with caution.
    public get experimentTypeInput() {
        return this._experimentType;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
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
    private _tags = new CcExperiment.TagsPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcExperiment.TagsProperty[] | cdktn.IResolvable) {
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
    private _target = new CcExperiment.TargetPropertyOutputReference(this, "target");
    public get target() {
        return this._target;
    }
    public putTarget(value: CcExperiment.TargetProperty) {
        this._target.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get targetInput() {
        return this._target.internalValue;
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
            description: cdktn.stringToTerraform(this._description),
            experiment_config: ccExperimentExperimentConfigPropertyToTerraform(this._experimentConfig.internalValue),
            experiment_type: cdktn.stringToTerraform(this._experimentType),
            name: cdktn.stringToTerraform(this._name),
            tags: cdktn.listMapper(ccExperimentTagsPropertyToTerraform, false)(this._tags.internalValue),
            target: ccExperimentTargetPropertyToTerraform(this._target.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            description: {
                value: cdktn.stringToHclTerraform(this._description),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            experiment_config: {
                value: ccExperimentExperimentConfigPropertyToHclTerraform(this._experimentConfig.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcExperiment.ExperimentConfigProperty",
            },
            experiment_type: {
                value: cdktn.stringToHclTerraform(this._experimentType),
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
                value: cdktn.listMapperHcl(ccExperimentTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcExperiment.TagsPropertyList",
            },
            target: {
                value: ccExperimentTargetPropertyToHclTerraform(this._target.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcExperiment.TargetProperty",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccExperimentDatasetPropertyToTerraform(struct?: CcExperiment.DatasetProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        collect_trace_stats: cdktn.booleanToTerraform(struct!.collectTraceStats),
        execution_role_arn: cdktn.stringToTerraform(struct!.executionRoleArn),
        results_log_group: cdktn.stringToTerraform(struct!.resultsLogGroup),
        trace_log_groups: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.traceLogGroups),
    }
}


export function ccExperimentDatasetPropertyToHclTerraform(struct?: CcExperiment.DatasetProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        collect_trace_stats: {
            value: cdktn.booleanToHclTerraform(struct!.collectTraceStats),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        execution_role_arn: {
            value: cdktn.stringToHclTerraform(struct!.executionRoleArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        results_log_group: {
            value: cdktn.stringToHclTerraform(struct!.resultsLogGroup),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        trace_log_groups: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.traceLogGroups),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccExperimentExperimentConfigPropertyToTerraform(struct?: CcExperiment.ExperimentConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        dataset: ccExperimentDatasetPropertyToTerraform(struct!.dataset),
    }
}


export function ccExperimentExperimentConfigPropertyToHclTerraform(struct?: CcExperiment.ExperimentConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        dataset: {
            value: ccExperimentDatasetPropertyToHclTerraform(struct!.dataset),
            isBlock: true,
            type: "struct",
            storageClassType: "DatasetProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccExperimentTagsPropertyToTerraform(struct?: CcExperiment.TagsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccExperimentTagsPropertyToHclTerraform(struct?: CcExperiment.TagsProperty | cdktn.IResolvable): any {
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


export function ccExperimentAgentCoreRuntimePropertyToTerraform(struct?: CcExperiment.AgentCoreRuntimeProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        runtime_arn: cdktn.stringToTerraform(struct!.runtimeArn),
    }
}


export function ccExperimentAgentCoreRuntimePropertyToHclTerraform(struct?: CcExperiment.AgentCoreRuntimeProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        runtime_arn: {
            value: cdktn.stringToHclTerraform(struct!.runtimeArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccExperimentHttpsEndpointPropertyToTerraform(struct?: CcExperiment.HttpsEndpointProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        base_url: cdktn.stringToTerraform(struct!.baseUrl),
    }
}


export function ccExperimentHttpsEndpointPropertyToHclTerraform(struct?: CcExperiment.HttpsEndpointProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        base_url: {
            value: cdktn.stringToHclTerraform(struct!.baseUrl),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccExperimentDefinitionPropertyToTerraform(struct?: CcExperiment.DefinitionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        agent_core_runtime: ccExperimentAgentCoreRuntimePropertyToTerraform(struct!.agentCoreRuntime),
        custom: cdktn.stringToTerraform(struct!.custom),
        https_endpoint: ccExperimentHttpsEndpointPropertyToTerraform(struct!.httpsEndpoint),
    }
}


export function ccExperimentDefinitionPropertyToHclTerraform(struct?: CcExperiment.DefinitionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        agent_core_runtime: {
            value: ccExperimentAgentCoreRuntimePropertyToHclTerraform(struct!.agentCoreRuntime),
            isBlock: true,
            type: "struct",
            storageClassType: "AgentCoreRuntimeProperty",
        },
        custom: {
            value: cdktn.stringToHclTerraform(struct!.custom),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        https_endpoint: {
            value: ccExperimentHttpsEndpointPropertyToHclTerraform(struct!.httpsEndpoint),
            isBlock: true,
            type: "struct",
            storageClassType: "HttpsEndpointProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccExperimentTargetPropertyToTerraform(struct?: CcExperiment.TargetProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        definition: ccExperimentDefinitionPropertyToTerraform(struct!.definition),
        environment: cdktn.stringToTerraform(struct!.environment),
        name: cdktn.stringToTerraform(struct!.name),
        service_name: cdktn.stringToTerraform(struct!.serviceName),
    }
}


export function ccExperimentTargetPropertyToHclTerraform(struct?: CcExperiment.TargetProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        definition: {
            value: ccExperimentDefinitionPropertyToHclTerraform(struct!.definition),
            isBlock: true,
            type: "struct",
            storageClassType: "DefinitionProperty",
        },
        environment: {
            value: cdktn.stringToHclTerraform(struct!.environment),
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
        service_name: {
            value: cdktn.stringToHclTerraform(struct!.serviceName),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export namespace CcExperiment {
export interface DatasetProperty {
    /**
    * Whether to collect statistics from the target's spans after each run ends. When true, the execution role needs telemetry query permissions, and the queries are billed to the account.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#collect_trace_stats CcExperiment#collect_trace_stats}
    */
    readonly collectTraceStats?: boolean | cdktn.IResolvable;
    /**
    * The ARN of the IAM role that the service assumes to perform hosted runs and write run records. The role's trust policy must allow the CloudWatch service principal to assume it, with conditions on the experiment's account (aws:SourceAccount) and ARN (aws:SourceArn).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#execution_role_arn CcExperiment#execution_role_arn}
    */
    readonly executionRoleArn: string;
    /**
    * The name of a Standard-class log group in the account for run results, starting with /aws/cloudwatch/experiments/. Each run writes to its own log stream in it.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#results_log_group CcExperiment#results_log_group}
    */
    readonly resultsLogGroup: string;
    /**
    * The log groups that contain the target's spans, if they are not in aws/spans.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#trace_log_groups CcExperiment#trace_log_groups}
    */
    readonly traceLogGroups?: string[];
}
export class DatasetPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DatasetProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._collectTraceStats !== undefined) {
            hasAnyValues = true;
            internalValueResult.collectTraceStats = this._collectTraceStats;
        }
        if (this._executionRoleArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.executionRoleArn = this._executionRoleArn;
        }
        if (this._resultsLogGroup !== undefined) {
            hasAnyValues = true;
            internalValueResult.resultsLogGroup = this._resultsLogGroup;
        }
        if (this._traceLogGroups !== undefined) {
            hasAnyValues = true;
            internalValueResult.traceLogGroups = this._traceLogGroups;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DatasetProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._collectTraceStats = undefined;
            this._executionRoleArn = undefined;
            this._resultsLogGroup = undefined;
            this._traceLogGroups = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._collectTraceStats = value.collectTraceStats;
            this._executionRoleArn = value.executionRoleArn;
            this._resultsLogGroup = value.resultsLogGroup;
            this._traceLogGroups = value.traceLogGroups;
        }
    }

    // collect_trace_stats - computed: true, optional: true, required: false
    private _collectTraceStats?: boolean | cdktn.IResolvable; 
    public get collectTraceStats() {
        return this.getBooleanAttribute('collect_trace_stats');
    }
    public set collectTraceStats(value: boolean | cdktn.IResolvable) {
        this._collectTraceStats = value;
    }
    public resetCollectTraceStats() {
        this._collectTraceStats = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get collectTraceStatsInput() {
        return this._collectTraceStats;
    }

    // execution_role_arn - computed: false, optional: false, required: true
    private _executionRoleArn?: string; 
    public get executionRoleArn() {
        return this.getStringAttribute('execution_role_arn');
    }
    public set executionRoleArn(value: string) {
        this._executionRoleArn = value;
    }
    // Temporarily expose input value. Use with caution.
    public get executionRoleArnInput() {
        return this._executionRoleArn;
    }

    // results_log_group - computed: false, optional: false, required: true
    private _resultsLogGroup?: string; 
    public get resultsLogGroup() {
        return this.getStringAttribute('results_log_group');
    }
    public set resultsLogGroup(value: string) {
        this._resultsLogGroup = value;
    }
    // Temporarily expose input value. Use with caution.
    public get resultsLogGroupInput() {
        return this._resultsLogGroup;
    }

    // trace_log_groups - computed: true, optional: true, required: false
    private _traceLogGroups?: string[]; 
    public get traceLogGroups() {
        return this.getListAttribute('trace_log_groups');
    }
    public set traceLogGroups(value: string[]) {
        this._traceLogGroups = value;
    }
    public resetTraceLogGroups() {
        this._traceLogGroups = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get traceLogGroupsInput() {
        return this._traceLogGroups;
    }
}
export interface ExperimentConfigProperty {
    /**
    * Configuration for a DATASET experiment, whose runs test the target against a dataset's cases.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#dataset CcExperiment#dataset}
    */
    readonly dataset: DatasetProperty;
}
export class ExperimentConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ExperimentConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._dataset?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.dataset = this._dataset?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ExperimentConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._dataset.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._dataset.internalValue = value.dataset;
        }
    }

    // dataset - computed: false, optional: false, required: true
    private _dataset = new DatasetPropertyOutputReference(this, "dataset");
    public get dataset() {
        return this._dataset;
    }
    public putDataset(value: DatasetProperty) {
        this._dataset.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get datasetInput() {
        return this._dataset.internalValue;
    }
}
export interface TagsProperty {
    /**
    * The key name of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#key CcExperiment#key}
    */
    readonly key?: string;
    /**
    * The value for the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#value CcExperiment#value}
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
export interface AgentCoreRuntimeProperty {
    /**
    * The ARN of the AgentCore Runtime.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#runtime_arn CcExperiment#runtime_arn}
    */
    readonly runtimeArn?: string;
}
export class AgentCoreRuntimePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AgentCoreRuntimeProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._runtimeArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.runtimeArn = this._runtimeArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AgentCoreRuntimeProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._runtimeArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._runtimeArn = value.runtimeArn;
        }
    }

    // runtime_arn - computed: true, optional: true, required: false
    private _runtimeArn?: string; 
    public get runtimeArn() {
        return this.getStringAttribute('runtime_arn');
    }
    public set runtimeArn(value: string) {
        this._runtimeArn = value;
    }
    public resetRuntimeArn() {
        this._runtimeArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get runtimeArnInput() {
        return this._runtimeArn;
    }
}
export interface HttpsEndpointProperty {
    /**
    * The base URL of the service. Must use https:// and cannot include userinfo, a query, or a fragment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#base_url CcExperiment#base_url}
    */
    readonly baseUrl?: string;
}
export class HttpsEndpointPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): HttpsEndpointProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._baseUrl !== undefined) {
            hasAnyValues = true;
            internalValueResult.baseUrl = this._baseUrl;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: HttpsEndpointProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._baseUrl = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._baseUrl = value.baseUrl;
        }
    }

    // base_url - computed: true, optional: true, required: false
    private _baseUrl?: string; 
    public get baseUrl() {
        return this.getStringAttribute('base_url');
    }
    public set baseUrl(value: string) {
        this._baseUrl = value;
    }
    public resetBaseUrl() {
        this._baseUrl = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get baseUrlInput() {
        return this._baseUrl;
    }
}
export interface DefinitionProperty {
    /**
    * An AgentCore Runtime target. Each run specifies one of its endpoints.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#agent_core_runtime CcExperiment#agent_core_runtime}
    */
    readonly agentCoreRuntime?: AgentCoreRuntimeProperty;
    /**
    * Any other target, such as a prompt, a model, or a script. Used by runs reported from your own code.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#custom CcExperiment#custom}
    */
    readonly custom?: string;
    /**
    * A service target reached over HTTPS.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#https_endpoint CcExperiment#https_endpoint}
    */
    readonly httpsEndpoint?: HttpsEndpointProperty;
}
export class DefinitionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DefinitionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._agentCoreRuntime?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.agentCoreRuntime = this._agentCoreRuntime?.internalValue;
        }
        if (this._custom !== undefined) {
            hasAnyValues = true;
            internalValueResult.custom = this._custom;
        }
        if (this._httpsEndpoint?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.httpsEndpoint = this._httpsEndpoint?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DefinitionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._agentCoreRuntime.internalValue = undefined;
            this._custom = undefined;
            this._httpsEndpoint.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._agentCoreRuntime.internalValue = value.agentCoreRuntime;
            this._custom = value.custom;
            this._httpsEndpoint.internalValue = value.httpsEndpoint;
        }
    }

    // agent_core_runtime - computed: true, optional: true, required: false
    private _agentCoreRuntime = new AgentCoreRuntimePropertyOutputReference(this, "agent_core_runtime");
    public get agentCoreRuntime() {
        return this._agentCoreRuntime;
    }
    public putAgentCoreRuntime(value: AgentCoreRuntimeProperty) {
        this._agentCoreRuntime.internalValue = value;
    }
    public resetAgentCoreRuntime() {
        this._agentCoreRuntime.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get agentCoreRuntimeInput() {
        return this._agentCoreRuntime.internalValue;
    }

    // custom - computed: true, optional: true, required: false
    private _custom?: string; 
    public get custom() {
        return this.getStringAttribute('custom');
    }
    public set custom(value: string) {
        this._custom = value;
    }
    public resetCustom() {
        this._custom = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get customInput() {
        return this._custom;
    }

    // https_endpoint - computed: true, optional: true, required: false
    private _httpsEndpoint = new HttpsEndpointPropertyOutputReference(this, "https_endpoint");
    public get httpsEndpoint() {
        return this._httpsEndpoint;
    }
    public putHttpsEndpoint(value: HttpsEndpointProperty) {
        this._httpsEndpoint.internalValue = value;
    }
    public resetHttpsEndpoint() {
        this._httpsEndpoint.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get httpsEndpointInput() {
        return this._httpsEndpoint.internalValue;
    }
}
export interface TargetProperty {
    /**
    * The kind of target and its identity. Cannot be changed after the experiment is created.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#definition CcExperiment#definition}
    */
    readonly definition: DefinitionProperty;
    /**
    * The environment the target runs in, for example beta or prod. Copied, with ServiceName, into every case and run record.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#environment CcExperiment#environment}
    */
    readonly environment: string;
    /**
    * A display name for the target.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#name CcExperiment#name}
    */
    readonly name?: string;
    /**
    * The service.name of the target's spans. Copied, with Environment, into every case and run record. Control characters, apostrophes and backslashes are not allowed.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_experiment#service_name CcExperiment#service_name}
    */
    readonly serviceName: string;
}
export class TargetPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TargetProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._definition?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.definition = this._definition?.internalValue;
        }
        if (this._environment !== undefined) {
            hasAnyValues = true;
            internalValueResult.environment = this._environment;
        }
        if (this._name !== undefined) {
            hasAnyValues = true;
            internalValueResult.name = this._name;
        }
        if (this._serviceName !== undefined) {
            hasAnyValues = true;
            internalValueResult.serviceName = this._serviceName;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TargetProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._definition.internalValue = undefined;
            this._environment = undefined;
            this._name = undefined;
            this._serviceName = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._definition.internalValue = value.definition;
            this._environment = value.environment;
            this._name = value.name;
            this._serviceName = value.serviceName;
        }
    }

    // definition - computed: false, optional: false, required: true
    private _definition = new DefinitionPropertyOutputReference(this, "definition");
    public get definition() {
        return this._definition;
    }
    public putDefinition(value: DefinitionProperty) {
        this._definition.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get definitionInput() {
        return this._definition.internalValue;
    }

    // environment - computed: false, optional: false, required: true
    private _environment?: string; 
    public get environment() {
        return this.getStringAttribute('environment');
    }
    public set environment(value: string) {
        this._environment = value;
    }
    // Temporarily expose input value. Use with caution.
    public get environmentInput() {
        return this._environment;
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

    // service_name - computed: false, optional: false, required: true
    private _serviceName?: string; 
    public get serviceName() {
        return this.getStringAttribute('service_name');
    }
    public set serviceName(value: string) {
        this._serviceName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get serviceNameInput() {
        return this._serviceName;
    }
}
}

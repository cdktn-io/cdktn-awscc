// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcQueueProps extends cdktn.TerraformMetaArguments {
    /**
    * Mutable attributes that control queue consumption behavior.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue#queue_attributes CcQueue#queue_attributes}
    */
    readonly queueAttributes?: CcQueue.QueueAttributesProperty;
    /**
    * The name of the queue. The name's uniqueness is scoped per AWS account and region.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue#queue_name CcQueue#queue_name}
    */
    readonly queueName: string;
    /**
    * List of stream configurations associated with the queue. v1 supports a single element; the list shape allows future extensibility to fan in from multiple streams.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue#stream_configuration_list CcQueue#stream_configuration_list}
    */
    readonly streamConfigurationList: CcQueue.StreamConfigurationListProperty[] | cdktn.IResolvable;
    /**
    * An arbitrary set of tags (key-value pairs) to associate with the Kinesis queue.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue#tags CcQueue#tags}
    */
    readonly tags?: CcQueue.TagsProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue awscc_kinesis_queue}
*/
export class CcQueue extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_kinesis_queue";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcQueue resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcQueue to import
    * @param importFromId The id of the existing CcQueue that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcQueue to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_kinesis_queue", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcQueue { return cfnRuntime.fromCfn(CcQueue, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue awscc_kinesis_queue} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcQueueProps
    */
    public constructor(scope: Construct, id: string, config: CcQueueProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_kinesis_queue',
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
    public _hydrate(config: CcQueueProps) {
        if (config.queueAttributes !== undefined) { this._queueAttributes.internalValue = config.queueAttributes; }
        if (config.queueName !== undefined) { this._queueName = config.queueName; }
        if (config.streamConfigurationList !== undefined) { this._streamConfigurationList.internalValue = config.streamConfigurationList; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // queue_arn - computed: true, optional: false, required: false
    public get queueArn() {
        return this.getStringAttribute('queue_arn');
    }

    // queue_attributes - computed: true, optional: true, required: false
    private _queueAttributes = new CcQueue.QueueAttributesPropertyOutputReference(this, "queue_attributes");
    public get queueAttributes() {
        return this._queueAttributes;
    }
    public putQueueAttributes(value: CcQueue.QueueAttributesProperty) {
        this._queueAttributes.internalValue = value;
    }
    public resetQueueAttributes() {
        this._queueAttributes.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get queueAttributesInput() {
        return this._queueAttributes.internalValue;
    }

    // queue_creation_timestamp - computed: true, optional: false, required: false
    public get queueCreationTimestamp() {
        return this.getStringAttribute('queue_creation_timestamp');
    }

    // queue_name - computed: false, optional: false, required: true
    private _queueName?: string; 
    public get queueName() {
        return this.getStringAttribute('queue_name');
    }
    public set queueName(value: string) {
        this._queueName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get queueNameInput() {
        return this._queueName;
    }

    // queue_status - computed: true, optional: false, required: false
    public get queueStatus() {
        return this.getStringAttribute('queue_status');
    }

    // stream_configuration_list - computed: false, optional: false, required: true
    private _streamConfigurationList = new CcQueue.StreamConfigurationListPropertyList(this, "stream_configuration_list", false);
    public get streamConfigurationList() {
        return this._streamConfigurationList;
    }
    public putStreamConfigurationList(value: CcQueue.StreamConfigurationListProperty[] | cdktn.IResolvable) {
        this._streamConfigurationList.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get streamConfigurationListInput() {
        return this._streamConfigurationList.internalValue;
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcQueue.TagsPropertyList(this, "tags", false);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcQueue.TagsProperty[] | cdktn.IResolvable) {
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
            queue_attributes: ccQueueQueueAttributesPropertyToTerraform(this._queueAttributes.internalValue),
            queue_name: cdktn.stringToTerraform(this._queueName),
            stream_configuration_list: cdktn.listMapper(ccQueueStreamConfigurationListPropertyToTerraform, false)(this._streamConfigurationList.internalValue),
            tags: cdktn.listMapper(ccQueueTagsPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            queue_attributes: {
                value: ccQueueQueueAttributesPropertyToHclTerraform(this._queueAttributes.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcQueue.QueueAttributesProperty",
            },
            queue_name: {
                value: cdktn.stringToHclTerraform(this._queueName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            stream_configuration_list: {
                value: cdktn.listMapperHcl(ccQueueStreamConfigurationListPropertyToHclTerraform, false)(this._streamConfigurationList.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcQueue.StreamConfigurationListPropertyList",
            },
            tags: {
                value: cdktn.listMapperHcl(ccQueueTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcQueue.TagsPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccQueueDeadLetterConfigurationPropertyToTerraform(struct?: CcQueue.DeadLetterConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        max_receive_count: cdktn.numberToTerraform(struct!.maxReceiveCount),
        target_type: cdktn.stringToTerraform(struct!.targetType),
    }
}


export function ccQueueDeadLetterConfigurationPropertyToHclTerraform(struct?: CcQueue.DeadLetterConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        max_receive_count: {
            value: cdktn.numberToHclTerraform(struct!.maxReceiveCount),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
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


export function ccQueueQueueAttributesPropertyToTerraform(struct?: CcQueue.QueueAttributesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        dead_letter_configuration: ccQueueDeadLetterConfigurationPropertyToTerraform(struct!.deadLetterConfiguration),
        visibility_timeout_seconds: cdktn.numberToTerraform(struct!.visibilityTimeoutSeconds),
    }
}


export function ccQueueQueueAttributesPropertyToHclTerraform(struct?: CcQueue.QueueAttributesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        dead_letter_configuration: {
            value: ccQueueDeadLetterConfigurationPropertyToHclTerraform(struct!.deadLetterConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "DeadLetterConfigurationProperty",
        },
        visibility_timeout_seconds: {
            value: cdktn.numberToHclTerraform(struct!.visibilityTimeoutSeconds),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccQueueStartingPositionPropertyToTerraform(struct?: CcQueue.StartingPositionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        timestamp: cdktn.stringToTerraform(struct!.timestamp),
        type: cdktn.stringToTerraform(struct!.type),
    }
}


export function ccQueueStartingPositionPropertyToHclTerraform(struct?: CcQueue.StartingPositionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        timestamp: {
            value: cdktn.stringToHclTerraform(struct!.timestamp),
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


export function ccQueueStreamConfigurationListPropertyToTerraform(struct?: CcQueue.StreamConfigurationListProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        starting_position: ccQueueStartingPositionPropertyToTerraform(struct!.startingPosition),
        stream_arn: cdktn.stringToTerraform(struct!.streamArn),
    }
}


export function ccQueueStreamConfigurationListPropertyToHclTerraform(struct?: CcQueue.StreamConfigurationListProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        starting_position: {
            value: ccQueueStartingPositionPropertyToHclTerraform(struct!.startingPosition),
            isBlock: true,
            type: "struct",
            storageClassType: "StartingPositionProperty",
        },
        stream_arn: {
            value: cdktn.stringToHclTerraform(struct!.streamArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccQueueTagsPropertyToTerraform(struct?: CcQueue.TagsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccQueueTagsPropertyToHclTerraform(struct?: CcQueue.TagsProperty | cdktn.IResolvable): any {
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


export namespace CcQueue {
export interface DeadLetterConfigurationProperty {
    /**
    * The maximum number of times a record can be received before it is moved to the dead-letter target. Required when TargetType is BUILT_IN.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue#max_receive_count CcQueue#max_receive_count}
    */
    readonly maxReceiveCount?: number;
    /**
    * The dead-letter target type. BUILT_IN uses a service-managed dead-letter target; NONE disables dead-lettering.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue#target_type CcQueue#target_type}
    */
    readonly targetType?: string;
}
export class DeadLetterConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DeadLetterConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._maxReceiveCount !== undefined) {
            hasAnyValues = true;
            internalValueResult.maxReceiveCount = this._maxReceiveCount;
        }
        if (this._targetType !== undefined) {
            hasAnyValues = true;
            internalValueResult.targetType = this._targetType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DeadLetterConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._maxReceiveCount = undefined;
            this._targetType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._maxReceiveCount = value.maxReceiveCount;
            this._targetType = value.targetType;
        }
    }

    // max_receive_count - computed: true, optional: true, required: false
    private _maxReceiveCount?: number; 
    public get maxReceiveCount() {
        return this.getNumberAttribute('max_receive_count');
    }
    public set maxReceiveCount(value: number) {
        this._maxReceiveCount = value;
    }
    public resetMaxReceiveCount() {
        this._maxReceiveCount = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get maxReceiveCountInput() {
        return this._maxReceiveCount;
    }

    // target_type - computed: true, optional: true, required: false
    private _targetType?: string; 
    public get targetType() {
        return this.getStringAttribute('target_type');
    }
    public set targetType(value: string) {
        this._targetType = value;
    }
    public resetTargetType() {
        this._targetType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get targetTypeInput() {
        return this._targetType;
    }
}
export interface QueueAttributesProperty {
    /**
    * The dead-letter configuration applied to records that exceed the maximum receive count.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue#dead_letter_configuration CcQueue#dead_letter_configuration}
    */
    readonly deadLetterConfiguration?: DeadLetterConfigurationProperty;
    /**
    * The duration, in seconds, that a received record is hidden from subsequent receive calls after being handed out to a consumer. Defaults to 30 seconds.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue#visibility_timeout_seconds CcQueue#visibility_timeout_seconds}
    */
    readonly visibilityTimeoutSeconds?: number;
}
export class QueueAttributesPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): QueueAttributesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._deadLetterConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.deadLetterConfiguration = this._deadLetterConfiguration?.internalValue;
        }
        if (this._visibilityTimeoutSeconds !== undefined) {
            hasAnyValues = true;
            internalValueResult.visibilityTimeoutSeconds = this._visibilityTimeoutSeconds;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: QueueAttributesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._deadLetterConfiguration.internalValue = undefined;
            this._visibilityTimeoutSeconds = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._deadLetterConfiguration.internalValue = value.deadLetterConfiguration;
            this._visibilityTimeoutSeconds = value.visibilityTimeoutSeconds;
        }
    }

    // dead_letter_configuration - computed: true, optional: true, required: false
    private _deadLetterConfiguration = new DeadLetterConfigurationPropertyOutputReference(this, "dead_letter_configuration");
    public get deadLetterConfiguration() {
        return this._deadLetterConfiguration;
    }
    public putDeadLetterConfiguration(value: DeadLetterConfigurationProperty) {
        this._deadLetterConfiguration.internalValue = value;
    }
    public resetDeadLetterConfiguration() {
        this._deadLetterConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get deadLetterConfigurationInput() {
        return this._deadLetterConfiguration.internalValue;
    }

    // visibility_timeout_seconds - computed: true, optional: true, required: false
    private _visibilityTimeoutSeconds?: number; 
    public get visibilityTimeoutSeconds() {
        return this.getNumberAttribute('visibility_timeout_seconds');
    }
    public set visibilityTimeoutSeconds(value: number) {
        this._visibilityTimeoutSeconds = value;
    }
    public resetVisibilityTimeoutSeconds() {
        this._visibilityTimeoutSeconds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get visibilityTimeoutSecondsInput() {
        return this._visibilityTimeoutSeconds;
    }
}
export interface StartingPositionProperty {
    /**
    * The timestamp to start reading from. Required when Type is AT_TIMESTAMP; the timestamp must not be in the future.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue#timestamp CcQueue#timestamp}
    */
    readonly timestamp?: string;
    /**
    * The starting position type.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue#type CcQueue#type}
    */
    readonly type?: string;
}
export class StartingPositionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): StartingPositionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._timestamp !== undefined) {
            hasAnyValues = true;
            internalValueResult.timestamp = this._timestamp;
        }
        if (this._type !== undefined) {
            hasAnyValues = true;
            internalValueResult.type = this._type;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: StartingPositionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._timestamp = undefined;
            this._type = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._timestamp = value.timestamp;
            this._type = value.type;
        }
    }

    // timestamp - computed: true, optional: true, required: false
    private _timestamp?: string; 
    public get timestamp() {
        return this.getStringAttribute('timestamp');
    }
    public set timestamp(value: string) {
        this._timestamp = value;
    }
    public resetTimestamp() {
        this._timestamp = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get timestampInput() {
        return this._timestamp;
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
export interface StreamConfigurationListProperty {
    /**
    * The position in the stream from which the queue starts reading records.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue#starting_position CcQueue#starting_position}
    */
    readonly startingPosition?: StartingPositionProperty;
    /**
    * The Amazon resource name (ARN) of the Kinesis data stream that the queue reads from.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue#stream_arn CcQueue#stream_arn}
    */
    readonly streamArn: string;
}
export class StreamConfigurationListPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): StreamConfigurationListProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._startingPosition?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.startingPosition = this._startingPosition?.internalValue;
        }
        if (this._streamArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.streamArn = this._streamArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: StreamConfigurationListProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._startingPosition.internalValue = undefined;
            this._streamArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._startingPosition.internalValue = value.startingPosition;
            this._streamArn = value.streamArn;
        }
    }

    // starting_position - computed: true, optional: true, required: false
    private _startingPosition = new StartingPositionPropertyOutputReference(this, "starting_position");
    public get startingPosition() {
        return this._startingPosition;
    }
    public putStartingPosition(value: StartingPositionProperty) {
        this._startingPosition.internalValue = value;
    }
    public resetStartingPosition() {
        this._startingPosition.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get startingPositionInput() {
        return this._startingPosition.internalValue;
    }

    // stream_arn - computed: false, optional: false, required: true
    private _streamArn?: string; 
    public get streamArn() {
        return this.getStringAttribute('stream_arn');
    }
    public set streamArn(value: string) {
        this._streamArn = value;
    }
    // Temporarily expose input value. Use with caution.
    public get streamArnInput() {
        return this._streamArn;
    }
}

export class StreamConfigurationListPropertyList extends cdktn.ComplexList {
    public internalValue? : StreamConfigurationListProperty[] | cdktn.IResolvable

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
    public get(index: number): StreamConfigurationListPropertyOutputReference {
        return new StreamConfigurationListPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface TagsProperty {
    /**
    * The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue#key CcQueue#key}
    */
    readonly key?: string;
    /**
    * The value for the tag. You can specify a value that is 0 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/kinesis_queue#value CcQueue#value}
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

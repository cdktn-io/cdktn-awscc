// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcEventSourceProps extends cdktn.TerraformMetaArguments {
    /**
    * The event source configuration. Specify exactly one of AwsServiceEventsConfiguration, PartnerEventsConfiguration or WebhookEventsConfiguration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#configuration CcEventSource#configuration}
    */
    readonly configuration: CcEventSource.EventSourceConfigurationProperty;
    /**
    * A description of the event source. Control characters and Unicode line separators are not allowed.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#description CcEventSource#description}
    */
    readonly description?: string;
    /**
    * Values EventBridge generated for the event source, such as a webhook's URL and the ARN of its secret. Absent for event source types that have no generated values.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#details CcEventSource#details}
    */
    readonly details?: CcEventSource.DetailsProperty;
    /**
    * The ARN of the custom event bus the event source forwards onto.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#event_bus_arn CcEventSource#event_bus_arn}
    */
    readonly eventBusArn: string;
    /**
    * The name of the event source. The first character must be alphanumeric; the remaining characters may also include '.', '-', and '_'. Names cannot begin with the reserved aws. prefix.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#name CcEventSource#name}
    */
    readonly name: string;
    /**
    * The tags assigned to the event source.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#tags CcEventSource#tags}
    */
    readonly tags?: CcEventSource.TagProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source awscc_eventsv2_event_source}
*/
export class CcEventSource extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_eventsv2_event_source";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcEventSource resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcEventSource to import
    * @param importFromId The id of the existing CcEventSource that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcEventSource to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_eventsv2_event_source", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::EventsV2::EventSource",l:[
        {Configuration:"@1",Description:1,EventBusArn:1,Name:1,Tags:"(@5)"},
        {AwsServiceEventsConfiguration:"@2",PartnerEventsConfiguration:"@4"},
        {AwsService:1,OnFailureConfiguration:"@3",Pattern:1},
        {Arn:1},
        {OnFailureConfiguration:"@3",PartnerBusKmsKeyIdentifier:1,PartnerEventSourceArn:1,Pattern:1},
        {Key:1,Value:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcEventSource { return cfnRuntime.fromCfn(CcEventSource, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source awscc_eventsv2_event_source} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcEventSourceProps
    */
    public constructor(scope: Construct, id: string, config: CcEventSourceProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_eventsv2_event_source',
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
    public _hydrate(config: CcEventSourceProps) {
        if (config.configuration !== undefined) { this._configuration.internalValue = config.configuration; }
        if (config.description !== undefined) { this._description = config.description; }
        if (config.details !== undefined) { this._details.internalValue = config.details; }
        if (config.eventBusArn !== undefined) { this._eventBusArn = config.eventBusArn; }
        if (config.name !== undefined) { this._name = config.name; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // configuration - computed: false, optional: false, required: true
    private _configuration = new CcEventSource.EventSourceConfigurationPropertyOutputReference(this, "configuration");
    public get configuration() {
        return this._configuration;
    }
    public putConfiguration(value: CcEventSource.EventSourceConfigurationProperty) {
        this._configuration.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get configurationInput() {
        return this._configuration.internalValue;
    }

    // creation_time - computed: true, optional: false, required: false
    public get creationTime() {
        return this.getStringAttribute('creation_time');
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

    // details - computed: true, optional: true, required: false
    private _details = new CcEventSource.DetailsPropertyOutputReference(this, "details");
    public get details() {
        return this._details;
    }
    public putDetails(value: CcEventSource.DetailsProperty) {
        this._details.internalValue = value;
    }
    public resetDetails() {
        this._details.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get detailsInput() {
        return this._details.internalValue;
    }

    // event_bus_arn - computed: false, optional: false, required: true
    private _eventBusArn?: string; 
    public get eventBusArn() {
        return this.getStringAttribute('event_bus_arn');
    }
    public set eventBusArn(value: string) {
        this._eventBusArn = value;
    }
    // Temporarily expose input value. Use with caution.
    public get eventBusArnInput() {
        return this._eventBusArn;
    }

    // event_source_arn - computed: true, optional: false, required: false
    public get eventSourceArn() {
        return this.getStringAttribute('event_source_arn');
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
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

    // revoked - computed: true, optional: false, required: false
    public get revoked() {
        return this.getBooleanAttribute('revoked');
    }

    // state - computed: true, optional: false, required: false
    public get state() {
        return this.getStringAttribute('state');
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcEventSource.TagPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcEventSource.TagProperty[] | cdktn.IResolvable) {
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
            configuration: ccEventSourceEventSourceConfigurationPropertyToTerraform(this._configuration.internalValue),
            description: cdktn.stringToTerraform(this._description),
            details: ccEventSourceDetailsPropertyToTerraform(this._details.internalValue),
            event_bus_arn: cdktn.stringToTerraform(this._eventBusArn),
            name: cdktn.stringToTerraform(this._name),
            tags: cdktn.listMapper(ccEventSourceTagPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            configuration: {
                value: ccEventSourceEventSourceConfigurationPropertyToHclTerraform(this._configuration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcEventSource.EventSourceConfigurationProperty",
            },
            description: {
                value: cdktn.stringToHclTerraform(this._description),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            details: {
                value: ccEventSourceDetailsPropertyToHclTerraform(this._details.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcEventSource.DetailsProperty",
            },
            event_bus_arn: {
                value: cdktn.stringToHclTerraform(this._eventBusArn),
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
                value: cdktn.listMapperHcl(ccEventSourceTagPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcEventSource.TagPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccEventSourceOnFailureConfigurationPropertyToTerraform(struct?: CcEventSource.OnFailureConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        arn: cdktn.stringToTerraform(struct!.arn),
    }
}


export function ccEventSourceOnFailureConfigurationPropertyToHclTerraform(struct?: CcEventSource.OnFailureConfigurationProperty | cdktn.IResolvable): any {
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


export function ccEventSourceAwsServiceEventsConfigurationPropertyToTerraform(struct?: CcEventSource.AwsServiceEventsConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        aws_service: cdktn.stringToTerraform(struct!.awsService),
        on_failure_configuration: ccEventSourceOnFailureConfigurationPropertyToTerraform(struct!.onFailureConfiguration),
        pattern: cdktn.stringToTerraform(struct!.pattern),
    }
}


export function ccEventSourceAwsServiceEventsConfigurationPropertyToHclTerraform(struct?: CcEventSource.AwsServiceEventsConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        aws_service: {
            value: cdktn.stringToHclTerraform(struct!.awsService),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        on_failure_configuration: {
            value: ccEventSourceOnFailureConfigurationPropertyToHclTerraform(struct!.onFailureConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "OnFailureConfigurationProperty",
        },
        pattern: {
            value: cdktn.stringToHclTerraform(struct!.pattern),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccEventSourceConfigurationPartnerEventsConfigurationOnFailureConfigurationPropertyToTerraform(struct?: CcEventSource.ConfigurationPartnerEventsConfigurationOnFailureConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        arn: cdktn.stringToTerraform(struct!.arn),
    }
}


export function ccEventSourceConfigurationPartnerEventsConfigurationOnFailureConfigurationPropertyToHclTerraform(struct?: CcEventSource.ConfigurationPartnerEventsConfigurationOnFailureConfigurationProperty | cdktn.IResolvable): any {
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


export function ccEventSourcePartnerEventsConfigurationPropertyToTerraform(struct?: CcEventSource.PartnerEventsConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        on_failure_configuration: ccEventSourceConfigurationPartnerEventsConfigurationOnFailureConfigurationPropertyToTerraform(struct!.onFailureConfiguration),
        partner_bus_kms_key_identifier: cdktn.stringToTerraform(struct!.partnerBusKmsKeyIdentifier),
        partner_event_source_arn: cdktn.stringToTerraform(struct!.partnerEventSourceArn),
        pattern: cdktn.stringToTerraform(struct!.pattern),
    }
}


export function ccEventSourcePartnerEventsConfigurationPropertyToHclTerraform(struct?: CcEventSource.PartnerEventsConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        on_failure_configuration: {
            value: ccEventSourceConfigurationPartnerEventsConfigurationOnFailureConfigurationPropertyToHclTerraform(struct!.onFailureConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ConfigurationPartnerEventsConfigurationOnFailureConfigurationProperty",
        },
        partner_bus_kms_key_identifier: {
            value: cdktn.stringToHclTerraform(struct!.partnerBusKmsKeyIdentifier),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        partner_event_source_arn: {
            value: cdktn.stringToHclTerraform(struct!.partnerEventSourceArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        pattern: {
            value: cdktn.stringToHclTerraform(struct!.pattern),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccEventSourceBasicHttpAuthConfigurationPropertyToTerraform(struct?: CcEventSource.BasicHttpAuthConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        password: cdktn.stringToTerraform(struct!.password),
        username: cdktn.stringToTerraform(struct!.username),
    }
}


export function ccEventSourceBasicHttpAuthConfigurationPropertyToHclTerraform(struct?: CcEventSource.BasicHttpAuthConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        password: {
            value: cdktn.stringToHclTerraform(struct!.password),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        username: {
            value: cdktn.stringToHclTerraform(struct!.username),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccEventSourceHmacAuthConfigurationPropertyToTerraform(struct?: CcEventSource.HmacAuthConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        algorithm: cdktn.stringToTerraform(struct!.algorithm),
        delimiter: cdktn.stringToTerraform(struct!.delimiter),
        encoding: cdktn.stringToTerraform(struct!.encoding),
        message_id_http_header: cdktn.stringToTerraform(struct!.messageIdHttpHeader),
        secret_encoding: cdktn.stringToTerraform(struct!.secretEncoding),
        secret_value: cdktn.stringToTerraform(struct!.secretValue),
        signature_http_header: cdktn.stringToTerraform(struct!.signatureHttpHeader),
        signature_prefix: cdktn.stringToTerraform(struct!.signaturePrefix),
        signed_message_composition: cdktn.stringToTerraform(struct!.signedMessageComposition),
        timestamp_http_header: cdktn.stringToTerraform(struct!.timestampHttpHeader),
        timestamp_prefix: cdktn.stringToTerraform(struct!.timestampPrefix),
        timestamp_tolerance_in_seconds: cdktn.numberToTerraform(struct!.timestampToleranceInSeconds),
    }
}


export function ccEventSourceHmacAuthConfigurationPropertyToHclTerraform(struct?: CcEventSource.HmacAuthConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        algorithm: {
            value: cdktn.stringToHclTerraform(struct!.algorithm),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        delimiter: {
            value: cdktn.stringToHclTerraform(struct!.delimiter),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        encoding: {
            value: cdktn.stringToHclTerraform(struct!.encoding),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        message_id_http_header: {
            value: cdktn.stringToHclTerraform(struct!.messageIdHttpHeader),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_encoding: {
            value: cdktn.stringToHclTerraform(struct!.secretEncoding),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_value: {
            value: cdktn.stringToHclTerraform(struct!.secretValue),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        signature_http_header: {
            value: cdktn.stringToHclTerraform(struct!.signatureHttpHeader),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        signature_prefix: {
            value: cdktn.stringToHclTerraform(struct!.signaturePrefix),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        signed_message_composition: {
            value: cdktn.stringToHclTerraform(struct!.signedMessageComposition),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        timestamp_http_header: {
            value: cdktn.stringToHclTerraform(struct!.timestampHttpHeader),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        timestamp_prefix: {
            value: cdktn.stringToHclTerraform(struct!.timestampPrefix),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        timestamp_tolerance_in_seconds: {
            value: cdktn.numberToHclTerraform(struct!.timestampToleranceInSeconds),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccEventSourceStaticTokenAuthConfigurationPropertyToTerraform(struct?: CcEventSource.StaticTokenAuthConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        secret_value: cdktn.stringToTerraform(struct!.secretValue),
        token_http_header: cdktn.stringToTerraform(struct!.tokenHttpHeader),
    }
}


export function ccEventSourceStaticTokenAuthConfigurationPropertyToHclTerraform(struct?: CcEventSource.StaticTokenAuthConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        secret_value: {
            value: cdktn.stringToHclTerraform(struct!.secretValue),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        token_http_header: {
            value: cdktn.stringToHclTerraform(struct!.tokenHttpHeader),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccEventSourceAuthConfigurationPropertyToTerraform(struct?: CcEventSource.AuthConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        basic_http_auth_configuration: ccEventSourceBasicHttpAuthConfigurationPropertyToTerraform(struct!.basicHttpAuthConfiguration),
        hmac_auth_configuration: ccEventSourceHmacAuthConfigurationPropertyToTerraform(struct!.hmacAuthConfiguration),
        static_token_auth_configuration: ccEventSourceStaticTokenAuthConfigurationPropertyToTerraform(struct!.staticTokenAuthConfiguration),
    }
}


export function ccEventSourceAuthConfigurationPropertyToHclTerraform(struct?: CcEventSource.AuthConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        basic_http_auth_configuration: {
            value: ccEventSourceBasicHttpAuthConfigurationPropertyToHclTerraform(struct!.basicHttpAuthConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "BasicHttpAuthConfigurationProperty",
        },
        hmac_auth_configuration: {
            value: ccEventSourceHmacAuthConfigurationPropertyToHclTerraform(struct!.hmacAuthConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "HmacAuthConfigurationProperty",
        },
        static_token_auth_configuration: {
            value: ccEventSourceStaticTokenAuthConfigurationPropertyToHclTerraform(struct!.staticTokenAuthConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "StaticTokenAuthConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccEventSourceDeduplicationConfigurationPropertyToTerraform(struct?: CcEventSource.DeduplicationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        deduplication_type: cdktn.stringToTerraform(struct!.deduplicationType),
    }
}


export function ccEventSourceDeduplicationConfigurationPropertyToHclTerraform(struct?: CcEventSource.DeduplicationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        deduplication_type: {
            value: cdktn.stringToHclTerraform(struct!.deduplicationType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccEventSourceLogConfigurationPropertyToTerraform(struct?: CcEventSource.LogConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        include_payload: cdktn.stringToTerraform(struct!.includePayload),
        level: cdktn.stringToTerraform(struct!.level),
    }
}


export function ccEventSourceLogConfigurationPropertyToHclTerraform(struct?: CcEventSource.LogConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        include_payload: {
            value: cdktn.stringToHclTerraform(struct!.includePayload),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        level: {
            value: cdktn.stringToHclTerraform(struct!.level),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccEventSourceWebhookEventsConfigurationPropertyToTerraform(struct?: CcEventSource.WebhookEventsConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        auth_configuration: ccEventSourceAuthConfigurationPropertyToTerraform(struct!.authConfiguration),
        deduplication_configuration: ccEventSourceDeduplicationConfigurationPropertyToTerraform(struct!.deduplicationConfiguration),
        kms_key_identifier: cdktn.stringToTerraform(struct!.kmsKeyIdentifier),
        log_configuration: ccEventSourceLogConfigurationPropertyToTerraform(struct!.logConfiguration),
        metadata_http_headers: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.metadataHttpHeaders),
        role_arn: cdktn.stringToTerraform(struct!.roleArn),
    }
}


export function ccEventSourceWebhookEventsConfigurationPropertyToHclTerraform(struct?: CcEventSource.WebhookEventsConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        auth_configuration: {
            value: ccEventSourceAuthConfigurationPropertyToHclTerraform(struct!.authConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "AuthConfigurationProperty",
        },
        deduplication_configuration: {
            value: ccEventSourceDeduplicationConfigurationPropertyToHclTerraform(struct!.deduplicationConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "DeduplicationConfigurationProperty",
        },
        kms_key_identifier: {
            value: cdktn.stringToHclTerraform(struct!.kmsKeyIdentifier),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        log_configuration: {
            value: ccEventSourceLogConfigurationPropertyToHclTerraform(struct!.logConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "LogConfigurationProperty",
        },
        metadata_http_headers: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.metadataHttpHeaders),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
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


export function ccEventSourceEventSourceConfigurationPropertyToTerraform(struct?: CcEventSource.EventSourceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        aws_service_events_configuration: ccEventSourceAwsServiceEventsConfigurationPropertyToTerraform(struct!.awsServiceEventsConfiguration),
        partner_events_configuration: ccEventSourcePartnerEventsConfigurationPropertyToTerraform(struct!.partnerEventsConfiguration),
        webhook_events_configuration: ccEventSourceWebhookEventsConfigurationPropertyToTerraform(struct!.webhookEventsConfiguration),
    }
}


export function ccEventSourceEventSourceConfigurationPropertyToHclTerraform(struct?: CcEventSource.EventSourceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        aws_service_events_configuration: {
            value: ccEventSourceAwsServiceEventsConfigurationPropertyToHclTerraform(struct!.awsServiceEventsConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "AwsServiceEventsConfigurationProperty",
        },
        partner_events_configuration: {
            value: ccEventSourcePartnerEventsConfigurationPropertyToHclTerraform(struct!.partnerEventsConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "PartnerEventsConfigurationProperty",
        },
        webhook_events_configuration: {
            value: ccEventSourceWebhookEventsConfigurationPropertyToHclTerraform(struct!.webhookEventsConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "WebhookEventsConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccEventSourceWebhookDetailsPropertyToTerraform(struct?: CcEventSource.WebhookDetailsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccEventSourceWebhookDetailsPropertyToHclTerraform(struct?: CcEventSource.WebhookDetailsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccEventSourceDetailsPropertyToTerraform(struct?: CcEventSource.DetailsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        webhook_details: ccEventSourceWebhookDetailsPropertyToTerraform(struct!.webhookDetails),
    }
}


export function ccEventSourceDetailsPropertyToHclTerraform(struct?: CcEventSource.DetailsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        webhook_details: {
            value: ccEventSourceWebhookDetailsPropertyToHclTerraform(struct!.webhookDetails),
            isBlock: true,
            type: "struct",
            storageClassType: "WebhookDetailsProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccEventSourceTagPropertyToTerraform(struct?: CcEventSource.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccEventSourceTagPropertyToHclTerraform(struct?: CcEventSource.TagProperty | cdktn.IResolvable): any {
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


export namespace CcEventSource {
export interface OnFailureConfigurationProperty {
    /**
    * The ARN of the Amazon SQS standard queue that receives events that could not be forwarded. FIFO queues are not supported.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#arn CcEventSource#arn}
    */
    readonly arn?: string;
}
export class OnFailureConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): OnFailureConfigurationProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: OnFailureConfigurationProperty | cdktn.IResolvable | undefined) {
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
export interface AwsServiceEventsConfigurationProperty {
    /**
    * A single AWS service source identifier, for example aws.s3. Wildcards and lists are not allowed.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#aws_service CcEventSource#aws_service}
    */
    readonly awsService?: string;
    /**
    * The destination for events that could not be forwarded.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#on_failure_configuration CcEventSource#on_failure_configuration}
    */
    readonly onFailureConfiguration?: OnFailureConfigurationProperty;
    /**
    * A filter pattern, as a JSON string, that defines which events from the specified AWS service are forwarded to the event bus. Do not include source, account, or region as top-level fields. If you do not specify a pattern, all events from the service are forwarded.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#pattern CcEventSource#pattern}
    */
    readonly pattern?: string;
}
export class AwsServiceEventsConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AwsServiceEventsConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._awsService !== undefined) {
            hasAnyValues = true;
            internalValueResult.awsService = this._awsService;
        }
        if (this._onFailureConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.onFailureConfiguration = this._onFailureConfiguration?.internalValue;
        }
        if (this._pattern !== undefined) {
            hasAnyValues = true;
            internalValueResult.pattern = this._pattern;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AwsServiceEventsConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._awsService = undefined;
            this._onFailureConfiguration.internalValue = undefined;
            this._pattern = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._awsService = value.awsService;
            this._onFailureConfiguration.internalValue = value.onFailureConfiguration;
            this._pattern = value.pattern;
        }
    }

    // aws_service - computed: true, optional: true, required: false
    private _awsService?: string; 
    public get awsService() {
        return this.getStringAttribute('aws_service');
    }
    public set awsService(value: string) {
        this._awsService = value;
    }
    public resetAwsService() {
        this._awsService = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get awsServiceInput() {
        return this._awsService;
    }

    // on_failure_configuration - computed: true, optional: true, required: false
    private _onFailureConfiguration = new OnFailureConfigurationPropertyOutputReference(this, "on_failure_configuration");
    public get onFailureConfiguration() {
        return this._onFailureConfiguration;
    }
    public putOnFailureConfiguration(value: OnFailureConfigurationProperty) {
        this._onFailureConfiguration.internalValue = value;
    }
    public resetOnFailureConfiguration() {
        this._onFailureConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get onFailureConfigurationInput() {
        return this._onFailureConfiguration.internalValue;
    }

    // pattern - computed: true, optional: true, required: false
    private _pattern?: string; 
    public get pattern() {
        return this.getStringAttribute('pattern');
    }
    public set pattern(value: string) {
        this._pattern = value;
    }
    public resetPattern() {
        this._pattern = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get patternInput() {
        return this._pattern;
    }
}
export interface ConfigurationPartnerEventsConfigurationOnFailureConfigurationProperty {
    /**
    * The ARN of the Amazon SQS standard queue that receives events that could not be forwarded. FIFO queues are not supported.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#arn CcEventSource#arn}
    */
    readonly arn?: string;
}
export class ConfigurationPartnerEventsConfigurationOnFailureConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ConfigurationPartnerEventsConfigurationOnFailureConfigurationProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: ConfigurationPartnerEventsConfigurationOnFailureConfigurationProperty | cdktn.IResolvable | undefined) {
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
export interface PartnerEventsConfigurationProperty {
    /**
    * The destination for events that could not be forwarded, covering both the forwarding target and the managed partner event bus.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#on_failure_configuration CcEventSource#on_failure_configuration}
    */
    readonly onFailureConfiguration?: ConfigurationPartnerEventsConfigurationOnFailureConfigurationProperty;
    /**
    * The identifier of the AWS KMS customer managed key for EventBridge to use, if you choose to use a customer managed key to encrypt events on the managed partner event bus. The identifier can be the key Amazon Resource Name (ARN), KeyId, key alias, or key alias ARN. If you do not specify a customer managed key identifier, EventBridge uses an AWS owned key to encrypt events on the event bus.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#partner_bus_kms_key_identifier CcEventSource#partner_bus_kms_key_identifier}
    */
    readonly partnerBusKmsKeyIdentifier?: string;
    /**
    * The ARN of the partner event source to forward. The partner owns the event source, so the ARN's account segment is empty. Changing this property replaces the event source. Because Name and EventBusArn together identify an event source, and the replacement is created before the old resource is deleted, change Name in the same update.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#partner_event_source_arn CcEventSource#partner_event_source_arn}
    */
    readonly partnerEventSourceArn?: string;
    /**
    * A filter pattern, as a JSON string, that defines which events from the specified partner event source are forwarded to the event bus. If you do not specify a pattern, all events from the partner event source are forwarded.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#pattern CcEventSource#pattern}
    */
    readonly pattern?: string;
}
export class PartnerEventsConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PartnerEventsConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._onFailureConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.onFailureConfiguration = this._onFailureConfiguration?.internalValue;
        }
        if (this._partnerBusKmsKeyIdentifier !== undefined) {
            hasAnyValues = true;
            internalValueResult.partnerBusKmsKeyIdentifier = this._partnerBusKmsKeyIdentifier;
        }
        if (this._partnerEventSourceArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.partnerEventSourceArn = this._partnerEventSourceArn;
        }
        if (this._pattern !== undefined) {
            hasAnyValues = true;
            internalValueResult.pattern = this._pattern;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PartnerEventsConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._onFailureConfiguration.internalValue = undefined;
            this._partnerBusKmsKeyIdentifier = undefined;
            this._partnerEventSourceArn = undefined;
            this._pattern = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._onFailureConfiguration.internalValue = value.onFailureConfiguration;
            this._partnerBusKmsKeyIdentifier = value.partnerBusKmsKeyIdentifier;
            this._partnerEventSourceArn = value.partnerEventSourceArn;
            this._pattern = value.pattern;
        }
    }

    // on_failure_configuration - computed: true, optional: true, required: false
    private _onFailureConfiguration = new ConfigurationPartnerEventsConfigurationOnFailureConfigurationPropertyOutputReference(this, "on_failure_configuration");
    public get onFailureConfiguration() {
        return this._onFailureConfiguration;
    }
    public putOnFailureConfiguration(value: ConfigurationPartnerEventsConfigurationOnFailureConfigurationProperty) {
        this._onFailureConfiguration.internalValue = value;
    }
    public resetOnFailureConfiguration() {
        this._onFailureConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get onFailureConfigurationInput() {
        return this._onFailureConfiguration.internalValue;
    }

    // partner_bus_kms_key_identifier - computed: true, optional: true, required: false
    private _partnerBusKmsKeyIdentifier?: string; 
    public get partnerBusKmsKeyIdentifier() {
        return this.getStringAttribute('partner_bus_kms_key_identifier');
    }
    public set partnerBusKmsKeyIdentifier(value: string) {
        this._partnerBusKmsKeyIdentifier = value;
    }
    public resetPartnerBusKmsKeyIdentifier() {
        this._partnerBusKmsKeyIdentifier = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get partnerBusKmsKeyIdentifierInput() {
        return this._partnerBusKmsKeyIdentifier;
    }

    // partner_event_source_arn - computed: true, optional: true, required: false
    private _partnerEventSourceArn?: string; 
    public get partnerEventSourceArn() {
        return this.getStringAttribute('partner_event_source_arn');
    }
    public set partnerEventSourceArn(value: string) {
        this._partnerEventSourceArn = value;
    }
    public resetPartnerEventSourceArn() {
        this._partnerEventSourceArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get partnerEventSourceArnInput() {
        return this._partnerEventSourceArn;
    }

    // pattern - computed: true, optional: true, required: false
    private _pattern?: string; 
    public get pattern() {
        return this.getStringAttribute('pattern');
    }
    public set pattern(value: string) {
        this._pattern = value;
    }
    public resetPattern() {
        this._pattern = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get patternInput() {
        return this._pattern;
    }
}
export interface BasicHttpAuthConfigurationProperty {
    /**
    * The password. Set on create only: changing this value in a template has no effect. To change the password, call RotateWebhookCredentials. The username and the webhook URL do not change.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#password CcEventSource#password}
    */
    readonly password?: string;
    /**
    * The username. Cannot contain a colon or whitespace. Changing the username requires replacing the event source, which also requires a new Name and gives the event source a new webhook URL. RotateWebhookCredentials cannot change the username.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#username CcEventSource#username}
    */
    readonly username?: string;
}
export class BasicHttpAuthConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): BasicHttpAuthConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._password !== undefined) {
            hasAnyValues = true;
            internalValueResult.password = this._password;
        }
        if (this._username !== undefined) {
            hasAnyValues = true;
            internalValueResult.username = this._username;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: BasicHttpAuthConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._password = undefined;
            this._username = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._password = value.password;
            this._username = value.username;
        }
    }

    // password - computed: true, optional: true, required: false
    private _password?: string; 
    public get password() {
        return this.getStringAttribute('password');
    }
    public set password(value: string) {
        this._password = value;
    }
    public resetPassword() {
        this._password = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get passwordInput() {
        return this._password;
    }

    // username - computed: true, optional: true, required: false
    private _username?: string; 
    public get username() {
        return this.getStringAttribute('username');
    }
    public set username(value: string) {
        this._username = value;
    }
    public resetUsername() {
        this._username = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get usernameInput() {
        return this._username;
    }
}
export interface HmacAuthConfigurationProperty {
    /**
    * The hash algorithm the provider uses to compute the signature.
    * 
    * Valid values:
    * - SHA256 - SHA-256.
    * - SHA1 - SHA-1. Not recommended. Use SHA1 only for interoperability with a provider that cannot sign with SHA-256.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#algorithm CcEventSource#algorithm}
    */
    readonly algorithm?: string;
    /**
    * The separator between parts of the signature header value, for example a comma for a header value of t=1727816400,v1=<signature>, or a space when the header carries several signatures. Required when TimestampHttpHeader is the same header as SignatureHttpHeader.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#delimiter CcEventSource#delimiter}
    */
    readonly delimiter?: string;
    /**
    * How the provider encodes the signature in the header.
    * 
    * Valid values:
    * - HEX - Hexadecimal.
    * - BASE64 - Base64.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#encoding CcEventSource#encoding}
    */
    readonly encoding?: string;
    /**
    * The name of the header that carries the message ID. Required when SignedMessageComposition is MESSAGE_ID_DOT_TIMESTAMP_DOT_BODY.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#message_id_http_header CcEventSource#message_id_http_header}
    */
    readonly messageIdHttpHeader?: string;
    /**
    * How the secret is encoded. RAW uses the secret's characters as the signing key. BASE64 decodes the secret first, as required by providers that issue Base64-encoded signing keys, such as those following the Standard Webhooks specification. If you do not specify an encoding, EventBridge uses RAW. Changing the encoding replaces the event source.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#secret_encoding CcEventSource#secret_encoding}
    */
    readonly secretEncoding?: string;
    /**
    * The signing key shared with the provider. If you do not specify a key, EventBridge generates one. EventBridge stores the key only in AWS Secrets Manager and never returns it. Set on create only: changing this value in a template has no effect. To change the key, call RotateWebhookCredentials. The webhook URL does not change.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#secret_value CcEventSource#secret_value}
    */
    readonly secretValue?: string;
    /**
    * The name of the header that carries the signature, for example X-Hub-Signature-256. When TimestampHttpHeader names the same header, Delimiter, SignaturePrefix and TimestampPrefix are all required.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#signature_http_header CcEventSource#signature_http_header}
    */
    readonly signatureHttpHeader?: string;
    /**
    * The text that precedes the signature in the header value, for example sha256=. Required when TimestampHttpHeader is the same header as SignatureHttpHeader.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#signature_prefix CcEventSource#signature_prefix}
    */
    readonly signaturePrefix?: string;
    /**
    * How the provider assembles the message it signs from the request.
    * 
    * Valid values:
    * - BODY - The request body alone.
    * - TIMESTAMP_DOT_BODY - <timestamp>.<body>. Requires TimestampHttpHeader.
    * - MESSAGE_ID_DOT_TIMESTAMP_DOT_BODY - <messageId>.<timestamp>.<body>, as in the Standard Webhooks specification. Requires TimestampHttpHeader and MessageIdHttpHeader.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#signed_message_composition CcEventSource#signed_message_composition}
    */
    readonly signedMessageComposition?: string;
    /**
    * The name of the header that carries the request timestamp. Required when SignedMessageComposition is TIMESTAMP_DOT_BODY or MESSAGE_ID_DOT_TIMESTAMP_DOT_BODY, or when TimestampToleranceInSeconds is set. When it names the same header as SignatureHttpHeader, Delimiter, SignaturePrefix and TimestampPrefix are all required.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#timestamp_http_header CcEventSource#timestamp_http_header}
    */
    readonly timestampHttpHeader?: string;
    /**
    * The text that precedes the timestamp in the header value, for example t=. Required when TimestampHttpHeader is the same header as SignatureHttpHeader.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#timestamp_prefix CcEventSource#timestamp_prefix}
    */
    readonly timestampPrefix?: string;
    /**
    * The maximum difference, in seconds, allowed between the request timestamp and the time EventBridge receives the request. Requests outside this window are rejected. If you do not specify a tolerance, EventBridge uses 300 seconds. Requires TimestampHttpHeader.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#timestamp_tolerance_in_seconds CcEventSource#timestamp_tolerance_in_seconds}
    */
    readonly timestampToleranceInSeconds?: number;
}
export class HmacAuthConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): HmacAuthConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._algorithm !== undefined) {
            hasAnyValues = true;
            internalValueResult.algorithm = this._algorithm;
        }
        if (this._delimiter !== undefined) {
            hasAnyValues = true;
            internalValueResult.delimiter = this._delimiter;
        }
        if (this._encoding !== undefined) {
            hasAnyValues = true;
            internalValueResult.encoding = this._encoding;
        }
        if (this._messageIdHttpHeader !== undefined) {
            hasAnyValues = true;
            internalValueResult.messageIdHttpHeader = this._messageIdHttpHeader;
        }
        if (this._secretEncoding !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretEncoding = this._secretEncoding;
        }
        if (this._secretValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretValue = this._secretValue;
        }
        if (this._signatureHttpHeader !== undefined) {
            hasAnyValues = true;
            internalValueResult.signatureHttpHeader = this._signatureHttpHeader;
        }
        if (this._signaturePrefix !== undefined) {
            hasAnyValues = true;
            internalValueResult.signaturePrefix = this._signaturePrefix;
        }
        if (this._signedMessageComposition !== undefined) {
            hasAnyValues = true;
            internalValueResult.signedMessageComposition = this._signedMessageComposition;
        }
        if (this._timestampHttpHeader !== undefined) {
            hasAnyValues = true;
            internalValueResult.timestampHttpHeader = this._timestampHttpHeader;
        }
        if (this._timestampPrefix !== undefined) {
            hasAnyValues = true;
            internalValueResult.timestampPrefix = this._timestampPrefix;
        }
        if (this._timestampToleranceInSeconds !== undefined) {
            hasAnyValues = true;
            internalValueResult.timestampToleranceInSeconds = this._timestampToleranceInSeconds;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: HmacAuthConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._algorithm = undefined;
            this._delimiter = undefined;
            this._encoding = undefined;
            this._messageIdHttpHeader = undefined;
            this._secretEncoding = undefined;
            this._secretValue = undefined;
            this._signatureHttpHeader = undefined;
            this._signaturePrefix = undefined;
            this._signedMessageComposition = undefined;
            this._timestampHttpHeader = undefined;
            this._timestampPrefix = undefined;
            this._timestampToleranceInSeconds = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._algorithm = value.algorithm;
            this._delimiter = value.delimiter;
            this._encoding = value.encoding;
            this._messageIdHttpHeader = value.messageIdHttpHeader;
            this._secretEncoding = value.secretEncoding;
            this._secretValue = value.secretValue;
            this._signatureHttpHeader = value.signatureHttpHeader;
            this._signaturePrefix = value.signaturePrefix;
            this._signedMessageComposition = value.signedMessageComposition;
            this._timestampHttpHeader = value.timestampHttpHeader;
            this._timestampPrefix = value.timestampPrefix;
            this._timestampToleranceInSeconds = value.timestampToleranceInSeconds;
        }
    }

    // algorithm - computed: true, optional: true, required: false
    private _algorithm?: string; 
    public get algorithm() {
        return this.getStringAttribute('algorithm');
    }
    public set algorithm(value: string) {
        this._algorithm = value;
    }
    public resetAlgorithm() {
        this._algorithm = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get algorithmInput() {
        return this._algorithm;
    }

    // delimiter - computed: true, optional: true, required: false
    private _delimiter?: string; 
    public get delimiter() {
        return this.getStringAttribute('delimiter');
    }
    public set delimiter(value: string) {
        this._delimiter = value;
    }
    public resetDelimiter() {
        this._delimiter = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get delimiterInput() {
        return this._delimiter;
    }

    // encoding - computed: true, optional: true, required: false
    private _encoding?: string; 
    public get encoding() {
        return this.getStringAttribute('encoding');
    }
    public set encoding(value: string) {
        this._encoding = value;
    }
    public resetEncoding() {
        this._encoding = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get encodingInput() {
        return this._encoding;
    }

    // message_id_http_header - computed: true, optional: true, required: false
    private _messageIdHttpHeader?: string; 
    public get messageIdHttpHeader() {
        return this.getStringAttribute('message_id_http_header');
    }
    public set messageIdHttpHeader(value: string) {
        this._messageIdHttpHeader = value;
    }
    public resetMessageIdHttpHeader() {
        this._messageIdHttpHeader = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get messageIdHttpHeaderInput() {
        return this._messageIdHttpHeader;
    }

    // secret_encoding - computed: true, optional: true, required: false
    private _secretEncoding?: string; 
    public get secretEncoding() {
        return this.getStringAttribute('secret_encoding');
    }
    public set secretEncoding(value: string) {
        this._secretEncoding = value;
    }
    public resetSecretEncoding() {
        this._secretEncoding = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretEncodingInput() {
        return this._secretEncoding;
    }

    // secret_value - computed: true, optional: true, required: false
    private _secretValue?: string; 
    public get secretValue() {
        return this.getStringAttribute('secret_value');
    }
    public set secretValue(value: string) {
        this._secretValue = value;
    }
    public resetSecretValue() {
        this._secretValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretValueInput() {
        return this._secretValue;
    }

    // signature_http_header - computed: true, optional: true, required: false
    private _signatureHttpHeader?: string; 
    public get signatureHttpHeader() {
        return this.getStringAttribute('signature_http_header');
    }
    public set signatureHttpHeader(value: string) {
        this._signatureHttpHeader = value;
    }
    public resetSignatureHttpHeader() {
        this._signatureHttpHeader = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get signatureHttpHeaderInput() {
        return this._signatureHttpHeader;
    }

    // signature_prefix - computed: true, optional: true, required: false
    private _signaturePrefix?: string; 
    public get signaturePrefix() {
        return this.getStringAttribute('signature_prefix');
    }
    public set signaturePrefix(value: string) {
        this._signaturePrefix = value;
    }
    public resetSignaturePrefix() {
        this._signaturePrefix = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get signaturePrefixInput() {
        return this._signaturePrefix;
    }

    // signed_message_composition - computed: true, optional: true, required: false
    private _signedMessageComposition?: string; 
    public get signedMessageComposition() {
        return this.getStringAttribute('signed_message_composition');
    }
    public set signedMessageComposition(value: string) {
        this._signedMessageComposition = value;
    }
    public resetSignedMessageComposition() {
        this._signedMessageComposition = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get signedMessageCompositionInput() {
        return this._signedMessageComposition;
    }

    // timestamp_http_header - computed: true, optional: true, required: false
    private _timestampHttpHeader?: string; 
    public get timestampHttpHeader() {
        return this.getStringAttribute('timestamp_http_header');
    }
    public set timestampHttpHeader(value: string) {
        this._timestampHttpHeader = value;
    }
    public resetTimestampHttpHeader() {
        this._timestampHttpHeader = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get timestampHttpHeaderInput() {
        return this._timestampHttpHeader;
    }

    // timestamp_prefix - computed: true, optional: true, required: false
    private _timestampPrefix?: string; 
    public get timestampPrefix() {
        return this.getStringAttribute('timestamp_prefix');
    }
    public set timestampPrefix(value: string) {
        this._timestampPrefix = value;
    }
    public resetTimestampPrefix() {
        this._timestampPrefix = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get timestampPrefixInput() {
        return this._timestampPrefix;
    }

    // timestamp_tolerance_in_seconds - computed: true, optional: true, required: false
    private _timestampToleranceInSeconds?: number; 
    public get timestampToleranceInSeconds() {
        return this.getNumberAttribute('timestamp_tolerance_in_seconds');
    }
    public set timestampToleranceInSeconds(value: number) {
        this._timestampToleranceInSeconds = value;
    }
    public resetTimestampToleranceInSeconds() {
        this._timestampToleranceInSeconds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get timestampToleranceInSecondsInput() {
        return this._timestampToleranceInSeconds;
    }
}
export interface StaticTokenAuthConfigurationProperty {
    /**
    * The token the provider sends in the header. If you do not specify a token, Amazon EventBridge generates one. EventBridge stores the token only in AWS Secrets Manager and never returns it. Set on create only: changing this value in a template has no effect. To change the token, call RotateWebhookCredentials. The webhook URL does not change.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#secret_value CcEventSource#secret_value}
    */
    readonly secretValue?: string;
    /**
    * The name of the header that carries the secret, for example X-Webhook-Secret. Must be a valid header name as defined in RFC 7230.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#token_http_header CcEventSource#token_http_header}
    */
    readonly tokenHttpHeader?: string;
}
export class StaticTokenAuthConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): StaticTokenAuthConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._secretValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretValue = this._secretValue;
        }
        if (this._tokenHttpHeader !== undefined) {
            hasAnyValues = true;
            internalValueResult.tokenHttpHeader = this._tokenHttpHeader;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: StaticTokenAuthConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._secretValue = undefined;
            this._tokenHttpHeader = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._secretValue = value.secretValue;
            this._tokenHttpHeader = value.tokenHttpHeader;
        }
    }

    // secret_value - computed: true, optional: true, required: false
    private _secretValue?: string; 
    public get secretValue() {
        return this.getStringAttribute('secret_value');
    }
    public set secretValue(value: string) {
        this._secretValue = value;
    }
    public resetSecretValue() {
        this._secretValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretValueInput() {
        return this._secretValue;
    }

    // token_http_header - computed: true, optional: true, required: false
    private _tokenHttpHeader?: string; 
    public get tokenHttpHeader() {
        return this.getStringAttribute('token_http_header');
    }
    public set tokenHttpHeader(value: string) {
        this._tokenHttpHeader = value;
    }
    public resetTokenHttpHeader() {
        this._tokenHttpHeader = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tokenHttpHeaderInput() {
        return this._tokenHttpHeader;
    }
}
export interface AuthConfigurationProperty {
    /**
    * The provider sends HTTP Basic authentication credentials.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#basic_http_auth_configuration CcEventSource#basic_http_auth_configuration}
    */
    readonly basicHttpAuthConfiguration?: BasicHttpAuthConfigurationProperty;
    /**
    * The provider signs each request with a hash-based message authentication code (HMAC) of the secret.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#hmac_auth_configuration CcEventSource#hmac_auth_configuration}
    */
    readonly hmacAuthConfiguration?: HmacAuthConfigurationProperty;
    /**
    * The provider sends the secret as the value of an HTTP header.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#static_token_auth_configuration CcEventSource#static_token_auth_configuration}
    */
    readonly staticTokenAuthConfiguration?: StaticTokenAuthConfigurationProperty;
}
export class AuthConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AuthConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._basicHttpAuthConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.basicHttpAuthConfiguration = this._basicHttpAuthConfiguration?.internalValue;
        }
        if (this._hmacAuthConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.hmacAuthConfiguration = this._hmacAuthConfiguration?.internalValue;
        }
        if (this._staticTokenAuthConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.staticTokenAuthConfiguration = this._staticTokenAuthConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AuthConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._basicHttpAuthConfiguration.internalValue = undefined;
            this._hmacAuthConfiguration.internalValue = undefined;
            this._staticTokenAuthConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._basicHttpAuthConfiguration.internalValue = value.basicHttpAuthConfiguration;
            this._hmacAuthConfiguration.internalValue = value.hmacAuthConfiguration;
            this._staticTokenAuthConfiguration.internalValue = value.staticTokenAuthConfiguration;
        }
    }

    // basic_http_auth_configuration - computed: true, optional: true, required: false
    private _basicHttpAuthConfiguration = new BasicHttpAuthConfigurationPropertyOutputReference(this, "basic_http_auth_configuration");
    public get basicHttpAuthConfiguration() {
        return this._basicHttpAuthConfiguration;
    }
    public putBasicHttpAuthConfiguration(value: BasicHttpAuthConfigurationProperty) {
        this._basicHttpAuthConfiguration.internalValue = value;
    }
    public resetBasicHttpAuthConfiguration() {
        this._basicHttpAuthConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get basicHttpAuthConfigurationInput() {
        return this._basicHttpAuthConfiguration.internalValue;
    }

    // hmac_auth_configuration - computed: true, optional: true, required: false
    private _hmacAuthConfiguration = new HmacAuthConfigurationPropertyOutputReference(this, "hmac_auth_configuration");
    public get hmacAuthConfiguration() {
        return this._hmacAuthConfiguration;
    }
    public putHmacAuthConfiguration(value: HmacAuthConfigurationProperty) {
        this._hmacAuthConfiguration.internalValue = value;
    }
    public resetHmacAuthConfiguration() {
        this._hmacAuthConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get hmacAuthConfigurationInput() {
        return this._hmacAuthConfiguration.internalValue;
    }

    // static_token_auth_configuration - computed: true, optional: true, required: false
    private _staticTokenAuthConfiguration = new StaticTokenAuthConfigurationPropertyOutputReference(this, "static_token_auth_configuration");
    public get staticTokenAuthConfiguration() {
        return this._staticTokenAuthConfiguration;
    }
    public putStaticTokenAuthConfiguration(value: StaticTokenAuthConfigurationProperty) {
        this._staticTokenAuthConfiguration.internalValue = value;
    }
    public resetStaticTokenAuthConfiguration() {
        this._staticTokenAuthConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get staticTokenAuthConfigurationInput() {
        return this._staticTokenAuthConfiguration.internalValue;
    }
}
export interface DeduplicationConfigurationProperty {
    /**
    * How EventBridge detects duplicate events.
    * 
    * Valid values:
    * - CONTENT_BASED - Detects duplicates by a hash of the event content.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#deduplication_type CcEventSource#deduplication_type}
    */
    readonly deduplicationType?: string;
}
export class DeduplicationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DeduplicationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._deduplicationType !== undefined) {
            hasAnyValues = true;
            internalValueResult.deduplicationType = this._deduplicationType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DeduplicationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._deduplicationType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._deduplicationType = value.deduplicationType;
        }
    }

    // deduplication_type - computed: true, optional: true, required: false
    private _deduplicationType?: string; 
    public get deduplicationType() {
        return this.getStringAttribute('deduplication_type');
    }
    public set deduplicationType(value: string) {
        this._deduplicationType = value;
    }
    public resetDeduplicationType() {
        this._deduplicationType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get deduplicationTypeInput() {
        return this._deduplicationType;
    }
}
export interface LogConfigurationProperty {
    /**
    * Whether the event payload is included in emitted log records: FULL includes it in every emitted record, and ON_ERROR_ONLY includes it only in error records. The default is ON_ERROR_ONLY.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#include_payload CcEventSource#include_payload}
    */
    readonly includePayload?: string;
    /**
    * The minimum log level: OFF (no logging), ERROR, or INFO. Records below this level are not emitted. The default is OFF.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#level CcEventSource#level}
    */
    readonly level?: string;
}
export class LogConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): LogConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._includePayload !== undefined) {
            hasAnyValues = true;
            internalValueResult.includePayload = this._includePayload;
        }
        if (this._level !== undefined) {
            hasAnyValues = true;
            internalValueResult.level = this._level;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: LogConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._includePayload = undefined;
            this._level = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._includePayload = value.includePayload;
            this._level = value.level;
        }
    }

    // include_payload - computed: true, optional: true, required: false
    private _includePayload?: string; 
    public get includePayload() {
        return this.getStringAttribute('include_payload');
    }
    public set includePayload(value: string) {
        this._includePayload = value;
    }
    public resetIncludePayload() {
        this._includePayload = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get includePayloadInput() {
        return this._includePayload;
    }

    // level - computed: true, optional: true, required: false
    private _level?: string; 
    public get level() {
        return this.getStringAttribute('level');
    }
    public set level(value: string) {
        this._level = value;
    }
    public resetLevel() {
        this._level = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get levelInput() {
        return this._level;
    }
}
export interface WebhookEventsConfigurationProperty {
    /**
    * How the provider authenticates its requests. Set exactly one authentication type. You can't change the type after you create the event source.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#auth_configuration CcEventSource#auth_configuration}
    */
    readonly authConfiguration?: AuthConfigurationProperty;
    /**
    * Deduplicates the event source's events on the event bus. If you do not specify a configuration, EventBridge does not deduplicate events.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#deduplication_configuration CcEventSource#deduplication_configuration}
    */
    readonly deduplicationConfiguration?: DeduplicationConfigurationProperty;
    /**
    * The AWS KMS key that encrypts the event source's secret in AWS Secrets Manager. If you do not specify a key, the secret is encrypted with the AWS managed key aws/secretsmanager. A key you specify must be an enabled customer managed key in your account and Region. Changing the key re-encrypts the secret under the new key. The previous key can still decrypt the stored versions until the credential is next rotated.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#kms_key_identifier CcEventSource#kms_key_identifier}
    */
    readonly kmsKeyIdentifier?: string;
    /**
    * The log records Amazon EventBridge delivers for the webhook requests this event source receives. If you do not specify a configuration, EventBridge delivers no logs. Logs are delivered to the destinations you configure with Amazon CloudWatch Logs vended log delivery.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#log_configuration CcEventSource#log_configuration}
    */
    readonly logConfiguration?: LogConfigurationProperty;
    /**
    * The HTTP request headers to add to each event's metadata, up to 20. Header names are case-insensitive and cannot repeat. Amazon EventBridge adds each header under its lowercase name. If you do not specify headers, EventBridge adds none. You cannot list headers that carry credentials or describe the network path, or the header that carries the static token.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#metadata_http_headers CcEventSource#metadata_http_headers}
    */
    readonly metadataHttpHeaders?: string[];
    /**
    * The ARN of the IAM role that Amazon EventBridge assumes to put the webhook's events on the event bus. The role must belong to the calling account.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#role_arn CcEventSource#role_arn}
    */
    readonly roleArn?: string;
}
export class WebhookEventsConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): WebhookEventsConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._authConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.authConfiguration = this._authConfiguration?.internalValue;
        }
        if (this._deduplicationConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.deduplicationConfiguration = this._deduplicationConfiguration?.internalValue;
        }
        if (this._kmsKeyIdentifier !== undefined) {
            hasAnyValues = true;
            internalValueResult.kmsKeyIdentifier = this._kmsKeyIdentifier;
        }
        if (this._logConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.logConfiguration = this._logConfiguration?.internalValue;
        }
        if (this._metadataHttpHeaders !== undefined) {
            hasAnyValues = true;
            internalValueResult.metadataHttpHeaders = this._metadataHttpHeaders;
        }
        if (this._roleArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.roleArn = this._roleArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: WebhookEventsConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._authConfiguration.internalValue = undefined;
            this._deduplicationConfiguration.internalValue = undefined;
            this._kmsKeyIdentifier = undefined;
            this._logConfiguration.internalValue = undefined;
            this._metadataHttpHeaders = undefined;
            this._roleArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._authConfiguration.internalValue = value.authConfiguration;
            this._deduplicationConfiguration.internalValue = value.deduplicationConfiguration;
            this._kmsKeyIdentifier = value.kmsKeyIdentifier;
            this._logConfiguration.internalValue = value.logConfiguration;
            this._metadataHttpHeaders = value.metadataHttpHeaders;
            this._roleArn = value.roleArn;
        }
    }

    // auth_configuration - computed: true, optional: true, required: false
    private _authConfiguration = new AuthConfigurationPropertyOutputReference(this, "auth_configuration");
    public get authConfiguration() {
        return this._authConfiguration;
    }
    public putAuthConfiguration(value: AuthConfigurationProperty) {
        this._authConfiguration.internalValue = value;
    }
    public resetAuthConfiguration() {
        this._authConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get authConfigurationInput() {
        return this._authConfiguration.internalValue;
    }

    // deduplication_configuration - computed: true, optional: true, required: false
    private _deduplicationConfiguration = new DeduplicationConfigurationPropertyOutputReference(this, "deduplication_configuration");
    public get deduplicationConfiguration() {
        return this._deduplicationConfiguration;
    }
    public putDeduplicationConfiguration(value: DeduplicationConfigurationProperty) {
        this._deduplicationConfiguration.internalValue = value;
    }
    public resetDeduplicationConfiguration() {
        this._deduplicationConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get deduplicationConfigurationInput() {
        return this._deduplicationConfiguration.internalValue;
    }

    // kms_key_identifier - computed: true, optional: true, required: false
    private _kmsKeyIdentifier?: string; 
    public get kmsKeyIdentifier() {
        return this.getStringAttribute('kms_key_identifier');
    }
    public set kmsKeyIdentifier(value: string) {
        this._kmsKeyIdentifier = value;
    }
    public resetKmsKeyIdentifier() {
        this._kmsKeyIdentifier = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get kmsKeyIdentifierInput() {
        return this._kmsKeyIdentifier;
    }

    // log_configuration - computed: true, optional: true, required: false
    private _logConfiguration = new LogConfigurationPropertyOutputReference(this, "log_configuration");
    public get logConfiguration() {
        return this._logConfiguration;
    }
    public putLogConfiguration(value: LogConfigurationProperty) {
        this._logConfiguration.internalValue = value;
    }
    public resetLogConfiguration() {
        this._logConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get logConfigurationInput() {
        return this._logConfiguration.internalValue;
    }

    // metadata_http_headers - computed: true, optional: true, required: false
    private _metadataHttpHeaders?: string[]; 
    public get metadataHttpHeaders() {
        return this.getListAttribute('metadata_http_headers');
    }
    public set metadataHttpHeaders(value: string[]) {
        this._metadataHttpHeaders = value;
    }
    public resetMetadataHttpHeaders() {
        this._metadataHttpHeaders = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get metadataHttpHeadersInput() {
        return this._metadataHttpHeaders;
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
export interface EventSourceConfigurationProperty {
    /**
    * Configuration for forwarding a single AWS service's events.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#aws_service_events_configuration CcEventSource#aws_service_events_configuration}
    */
    readonly awsServiceEventsConfiguration?: AwsServiceEventsConfigurationProperty;
    /**
    * Configuration for forwarding a partner event source's events.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#partner_events_configuration CcEventSource#partner_events_configuration}
    */
    readonly partnerEventsConfiguration?: PartnerEventsConfigurationProperty;
    /**
    * Configuration for receiving events that an external provider sends to a webhook URL.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#webhook_events_configuration CcEventSource#webhook_events_configuration}
    */
    readonly webhookEventsConfiguration?: WebhookEventsConfigurationProperty;
}
export class EventSourceConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): EventSourceConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._awsServiceEventsConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.awsServiceEventsConfiguration = this._awsServiceEventsConfiguration?.internalValue;
        }
        if (this._partnerEventsConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.partnerEventsConfiguration = this._partnerEventsConfiguration?.internalValue;
        }
        if (this._webhookEventsConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.webhookEventsConfiguration = this._webhookEventsConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: EventSourceConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._awsServiceEventsConfiguration.internalValue = undefined;
            this._partnerEventsConfiguration.internalValue = undefined;
            this._webhookEventsConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._awsServiceEventsConfiguration.internalValue = value.awsServiceEventsConfiguration;
            this._partnerEventsConfiguration.internalValue = value.partnerEventsConfiguration;
            this._webhookEventsConfiguration.internalValue = value.webhookEventsConfiguration;
        }
    }

    // aws_service_events_configuration - computed: true, optional: true, required: false
    private _awsServiceEventsConfiguration = new AwsServiceEventsConfigurationPropertyOutputReference(this, "aws_service_events_configuration");
    public get awsServiceEventsConfiguration() {
        return this._awsServiceEventsConfiguration;
    }
    public putAwsServiceEventsConfiguration(value: AwsServiceEventsConfigurationProperty) {
        this._awsServiceEventsConfiguration.internalValue = value;
    }
    public resetAwsServiceEventsConfiguration() {
        this._awsServiceEventsConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get awsServiceEventsConfigurationInput() {
        return this._awsServiceEventsConfiguration.internalValue;
    }

    // partner_events_configuration - computed: true, optional: true, required: false
    private _partnerEventsConfiguration = new PartnerEventsConfigurationPropertyOutputReference(this, "partner_events_configuration");
    public get partnerEventsConfiguration() {
        return this._partnerEventsConfiguration;
    }
    public putPartnerEventsConfiguration(value: PartnerEventsConfigurationProperty) {
        this._partnerEventsConfiguration.internalValue = value;
    }
    public resetPartnerEventsConfiguration() {
        this._partnerEventsConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get partnerEventsConfigurationInput() {
        return this._partnerEventsConfiguration.internalValue;
    }

    // webhook_events_configuration - computed: true, optional: true, required: false
    private _webhookEventsConfiguration = new WebhookEventsConfigurationPropertyOutputReference(this, "webhook_events_configuration");
    public get webhookEventsConfiguration() {
        return this._webhookEventsConfiguration;
    }
    public putWebhookEventsConfiguration(value: WebhookEventsConfigurationProperty) {
        this._webhookEventsConfiguration.internalValue = value;
    }
    public resetWebhookEventsConfiguration() {
        this._webhookEventsConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get webhookEventsConfigurationInput() {
        return this._webhookEventsConfiguration.internalValue;
    }
}
export interface WebhookDetailsProperty {
}
export class WebhookDetailsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): WebhookDetailsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: WebhookDetailsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
        }
    }

    // secret_arn - computed: true, optional: false, required: false
    public get secretArn() {
        return this.getStringAttribute('secret_arn');
    }

    // webhook_url - computed: true, optional: false, required: false
    public get webhookUrl() {
        return this.getStringAttribute('webhook_url');
    }
}
export interface DetailsProperty {
    /**
    * Values generated for a webhook event source.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#webhook_details CcEventSource#webhook_details}
    */
    readonly webhookDetails?: WebhookDetailsProperty;
}
export class DetailsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DetailsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._webhookDetails?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.webhookDetails = this._webhookDetails?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DetailsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._webhookDetails.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._webhookDetails.internalValue = value.webhookDetails;
        }
    }

    // webhook_details - computed: true, optional: true, required: false
    private _webhookDetails = new WebhookDetailsPropertyOutputReference(this, "webhook_details");
    public get webhookDetails() {
        return this._webhookDetails;
    }
    public putWebhookDetails(value: WebhookDetailsProperty) {
        this._webhookDetails.internalValue = value;
    }
    public resetWebhookDetails() {
        this._webhookDetails.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get webhookDetailsInput() {
        return this._webhookDetails.internalValue;
    }
}
export interface TagProperty {
    /**
    * The tag key. Unique per resource; keys are case sensitive. No leading or trailing whitespace (interior whitespace is allowed).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#key CcEventSource#key}
    */
    readonly key?: string;
    /**
    * The tag value. May be empty. No leading or trailing whitespace (interior whitespace is allowed).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/eventsv2_event_source#value CcEventSource#value}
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

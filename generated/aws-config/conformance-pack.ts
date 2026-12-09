// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcConformancePackProps extends cdktn.TerraformMetaArguments {
    /**
    * A list of ConformancePackInputParameter objects.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#conformance_pack_input_parameters CcConformancePack#conformance_pack_input_parameters}
    */
    readonly conformancePackInputParameters?: CcConformancePack.ConformancePackInputParameterProperty[] | cdktn.IResolvable;
    /**
    * Name of the conformance pack which will be assigned as the unique identifier.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#conformance_pack_name CcConformancePack#conformance_pack_name}
    */
    readonly conformancePackName: string;
    /**
    * AWS Config stores intermediate files while processing conformance pack template.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#delivery_s3_bucket CcConformancePack#delivery_s3_bucket}
    */
    readonly deliveryS3Bucket?: string;
    /**
    * The prefix for delivery S3 bucket.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#delivery_s3_key_prefix CcConformancePack#delivery_s3_key_prefix}
    */
    readonly deliveryS3KeyPrefix?: string;
    /**
    * The global tag scope of the managed conformance pack. If specified, only resources with this tag key and value pair are in scope of the conformance pack.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#scope CcConformancePack#scope}
    */
    readonly scope?: CcConformancePack.ScopeProperty;
    /**
    * The source of a managed conformance pack. Specifying Source creates a managed conformance pack, whose Config rules are managed by AWS. You can only specify one of Source or the template body or template S3Uri fields.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#source CcConformancePack#source}
    */
    readonly source?: CcConformancePack.SourceProperty;
    /**
    * The tags for the conformance pack.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#tags CcConformancePack#tags}
    */
    readonly tags?: CcConformancePack.TagProperty[] | cdktn.IResolvable;
    /**
    * A string containing full conformance pack template body. You can only specify one of the template body or template S3Uri fields.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#template_body CcConformancePack#template_body}
    */
    readonly templateBody?: string;
    /**
    * Location of file containing the template body which points to the conformance pack template that is located in an Amazon S3 bucket. You can only specify one of the template body or template S3Uri fields.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#template_s3_uri CcConformancePack#template_s3_uri}
    */
    readonly templateS3Uri?: string;
    /**
    * The TemplateSSMDocumentDetails object contains the name of the SSM document and the version of the SSM document.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#template_ssm_document_details CcConformancePack#template_ssm_document_details}
    */
    readonly templateSsmDocumentDetails?: CcConformancePack.TemplateSSMDocumentDetailsProperty;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack awscc_config_conformance_pack}
*/
export class CcConformancePack extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_config_conformance_pack";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcConformancePack resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcConformancePack to import
    * @param importFromId The id of the existing CcConformancePack that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcConformancePack to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_config_conformance_pack", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::Config::ConformancePack",l:[
        {ConformancePackInputParameters:"[@1]",ConformancePackName:1,DeliveryS3Bucket:1,DeliveryS3KeyPrefix:1,Scope:"@2",Source:"@3",Tags:"[@4]",TemplateBody:1,TemplateS3Uri:1,TemplateSSMDocumentDetails:"@5"},
        {ParameterName:1,ParameterValue:1},
        {TagKey:1,TagValue:1},
        {SourceIdentifier:1},
        {Key:1,Value:1},
        {DocumentName:1,DocumentVersion:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcConformancePack { return cfnRuntime.fromCfn(CcConformancePack, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack awscc_config_conformance_pack} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcConformancePackProps
    */
    public constructor(scope: Construct, id: string, config: CcConformancePackProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_config_conformance_pack',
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
    public _hydrate(config: CcConformancePackProps) {
        if (config.conformancePackInputParameters !== undefined) { this._conformancePackInputParameters.internalValue = config.conformancePackInputParameters; }
        if (config.conformancePackName !== undefined) { this._conformancePackName = config.conformancePackName; }
        if (config.deliveryS3Bucket !== undefined) { this._deliveryS3Bucket = config.deliveryS3Bucket; }
        if (config.deliveryS3KeyPrefix !== undefined) { this._deliveryS3KeyPrefix = config.deliveryS3KeyPrefix; }
        if (config.scope !== undefined) { this._scope.internalValue = config.scope; }
        if (config.source !== undefined) { this._source.internalValue = config.source; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
        if (config.templateBody !== undefined) { this._templateBody = config.templateBody; }
        if (config.templateS3Uri !== undefined) { this._templateS3Uri = config.templateS3Uri; }
        if (config.templateSsmDocumentDetails !== undefined) { this._templateSsmDocumentDetails.internalValue = config.templateSsmDocumentDetails; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // conformance_pack_arn - computed: true, optional: false, required: false
    public get conformancePackArn() {
        return this.getStringAttribute('conformance_pack_arn');
    }

    // conformance_pack_input_parameters - computed: true, optional: true, required: false
    private _conformancePackInputParameters = new CcConformancePack.ConformancePackInputParameterPropertyList(this, "conformance_pack_input_parameters", false);
    public get conformancePackInputParameters() {
        return this._conformancePackInputParameters;
    }
    public putConformancePackInputParameters(value: CcConformancePack.ConformancePackInputParameterProperty[] | cdktn.IResolvable) {
        this._conformancePackInputParameters.internalValue = value;
    }
    public resetConformancePackInputParameters() {
        this._conformancePackInputParameters.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get conformancePackInputParametersInput() {
        return this._conformancePackInputParameters.internalValue;
    }

    // conformance_pack_name - computed: false, optional: false, required: true
    private _conformancePackName?: string; 
    public get conformancePackName() {
        return this.getStringAttribute('conformance_pack_name');
    }
    public set conformancePackName(value: string) {
        this._conformancePackName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get conformancePackNameInput() {
        return this._conformancePackName;
    }

    // delivery_s3_bucket - computed: true, optional: true, required: false
    private _deliveryS3Bucket?: string; 
    public get deliveryS3Bucket() {
        return this.getStringAttribute('delivery_s3_bucket');
    }
    public set deliveryS3Bucket(value: string) {
        this._deliveryS3Bucket = value;
    }
    public resetDeliveryS3Bucket() {
        this._deliveryS3Bucket = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get deliveryS3BucketInput() {
        return this._deliveryS3Bucket;
    }

    // delivery_s3_key_prefix - computed: true, optional: true, required: false
    private _deliveryS3KeyPrefix?: string; 
    public get deliveryS3KeyPrefix() {
        return this.getStringAttribute('delivery_s3_key_prefix');
    }
    public set deliveryS3KeyPrefix(value: string) {
        this._deliveryS3KeyPrefix = value;
    }
    public resetDeliveryS3KeyPrefix() {
        this._deliveryS3KeyPrefix = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get deliveryS3KeyPrefixInput() {
        return this._deliveryS3KeyPrefix;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // scope - computed: true, optional: true, required: false
    private _scope = new CcConformancePack.ScopePropertyOutputReference(this, "scope");
    public get scope() {
        return this._scope;
    }
    public putScope(value: CcConformancePack.ScopeProperty) {
        this._scope.internalValue = value;
    }
    public resetScope() {
        this._scope.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get scopeInput() {
        return this._scope.internalValue;
    }

    // source - computed: true, optional: true, required: false
    private _source = new CcConformancePack.SourcePropertyOutputReference(this, "source");
    public get source() {
        return this._source;
    }
    public putSource(value: CcConformancePack.SourceProperty) {
        this._source.internalValue = value;
    }
    public resetSource() {
        this._source.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source.internalValue;
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcConformancePack.TagPropertyList(this, "tags", false);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcConformancePack.TagProperty[] | cdktn.IResolvable) {
        this._tags.internalValue = value;
    }
    public resetTags() {
        this._tags.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags.internalValue;
    }

    // template_body - computed: true, optional: true, required: false
    private _templateBody?: string; 
    public get templateBody() {
        return this.getStringAttribute('template_body');
    }
    public set templateBody(value: string) {
        this._templateBody = value;
    }
    public resetTemplateBody() {
        this._templateBody = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get templateBodyInput() {
        return this._templateBody;
    }

    // template_s3_uri - computed: true, optional: true, required: false
    private _templateS3Uri?: string; 
    public get templateS3Uri() {
        return this.getStringAttribute('template_s3_uri');
    }
    public set templateS3Uri(value: string) {
        this._templateS3Uri = value;
    }
    public resetTemplateS3Uri() {
        this._templateS3Uri = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get templateS3UriInput() {
        return this._templateS3Uri;
    }

    // template_ssm_document_details - computed: true, optional: true, required: false
    private _templateSsmDocumentDetails = new CcConformancePack.TemplateSSMDocumentDetailsPropertyOutputReference(this, "template_ssm_document_details");
    public get templateSsmDocumentDetails() {
        return this._templateSsmDocumentDetails;
    }
    public putTemplateSsmDocumentDetails(value: CcConformancePack.TemplateSSMDocumentDetailsProperty) {
        this._templateSsmDocumentDetails.internalValue = value;
    }
    public resetTemplateSsmDocumentDetails() {
        this._templateSsmDocumentDetails.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get templateSsmDocumentDetailsInput() {
        return this._templateSsmDocumentDetails.internalValue;
    }

    // type - computed: true, optional: false, required: false
    public get type() {
        return this.getStringAttribute('type');
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            conformance_pack_input_parameters: cdktn.listMapper(ccConformancePackConformancePackInputParameterPropertyToTerraform, false)(this._conformancePackInputParameters.internalValue),
            conformance_pack_name: cdktn.stringToTerraform(this._conformancePackName),
            delivery_s3_bucket: cdktn.stringToTerraform(this._deliveryS3Bucket),
            delivery_s3_key_prefix: cdktn.stringToTerraform(this._deliveryS3KeyPrefix),
            scope: ccConformancePackScopePropertyToTerraform(this._scope.internalValue),
            source: ccConformancePackSourcePropertyToTerraform(this._source.internalValue),
            tags: cdktn.listMapper(ccConformancePackTagPropertyToTerraform, false)(this._tags.internalValue),
            template_body: cdktn.stringToTerraform(this._templateBody),
            template_s3_uri: cdktn.stringToTerraform(this._templateS3Uri),
            template_ssm_document_details: ccConformancePackTemplateSSMDocumentDetailsPropertyToTerraform(this._templateSsmDocumentDetails.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            conformance_pack_input_parameters: {
                value: cdktn.listMapperHcl(ccConformancePackConformancePackInputParameterPropertyToHclTerraform, false)(this._conformancePackInputParameters.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcConformancePack.ConformancePackInputParameterPropertyList",
            },
            conformance_pack_name: {
                value: cdktn.stringToHclTerraform(this._conformancePackName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            delivery_s3_bucket: {
                value: cdktn.stringToHclTerraform(this._deliveryS3Bucket),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            delivery_s3_key_prefix: {
                value: cdktn.stringToHclTerraform(this._deliveryS3KeyPrefix),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            scope: {
                value: ccConformancePackScopePropertyToHclTerraform(this._scope.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcConformancePack.ScopeProperty",
            },
            source: {
                value: ccConformancePackSourcePropertyToHclTerraform(this._source.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcConformancePack.SourceProperty",
            },
            tags: {
                value: cdktn.listMapperHcl(ccConformancePackTagPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcConformancePack.TagPropertyList",
            },
            template_body: {
                value: cdktn.stringToHclTerraform(this._templateBody),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            template_s3_uri: {
                value: cdktn.stringToHclTerraform(this._templateS3Uri),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            template_ssm_document_details: {
                value: ccConformancePackTemplateSSMDocumentDetailsPropertyToHclTerraform(this._templateSsmDocumentDetails.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcConformancePack.TemplateSSMDocumentDetailsProperty",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccConformancePackConformancePackInputParameterPropertyToTerraform(struct?: CcConformancePack.ConformancePackInputParameterProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        parameter_name: cdktn.stringToTerraform(struct!.parameterName),
        parameter_value: cdktn.stringToTerraform(struct!.parameterValue),
    }
}


export function ccConformancePackConformancePackInputParameterPropertyToHclTerraform(struct?: CcConformancePack.ConformancePackInputParameterProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        parameter_name: {
            value: cdktn.stringToHclTerraform(struct!.parameterName),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        parameter_value: {
            value: cdktn.stringToHclTerraform(struct!.parameterValue),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccConformancePackScopePropertyToTerraform(struct?: CcConformancePack.ScopeProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        tag_key: cdktn.stringToTerraform(struct!.tagKey),
        tag_value: cdktn.stringToTerraform(struct!.tagValue),
    }
}


export function ccConformancePackScopePropertyToHclTerraform(struct?: CcConformancePack.ScopeProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        tag_key: {
            value: cdktn.stringToHclTerraform(struct!.tagKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        tag_value: {
            value: cdktn.stringToHclTerraform(struct!.tagValue),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccConformancePackSourcePropertyToTerraform(struct?: CcConformancePack.SourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        source_identifier: cdktn.stringToTerraform(struct!.sourceIdentifier),
    }
}


export function ccConformancePackSourcePropertyToHclTerraform(struct?: CcConformancePack.SourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        source_identifier: {
            value: cdktn.stringToHclTerraform(struct!.sourceIdentifier),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccConformancePackTagPropertyToTerraform(struct?: CcConformancePack.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccConformancePackTagPropertyToHclTerraform(struct?: CcConformancePack.TagProperty | cdktn.IResolvable): any {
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


export function ccConformancePackTemplateSSMDocumentDetailsPropertyToTerraform(struct?: CcConformancePack.TemplateSSMDocumentDetailsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        document_name: cdktn.stringToTerraform(struct!.documentName),
        document_version: cdktn.stringToTerraform(struct!.documentVersion),
    }
}


export function ccConformancePackTemplateSSMDocumentDetailsPropertyToHclTerraform(struct?: CcConformancePack.TemplateSSMDocumentDetailsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        document_name: {
            value: cdktn.stringToHclTerraform(struct!.documentName),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        document_version: {
            value: cdktn.stringToHclTerraform(struct!.documentVersion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export namespace CcConformancePack {
export interface ConformancePackInputParameterProperty {
    /**
    * Key part of key-value pair with value being parameter value
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#parameter_name CcConformancePack#parameter_name}
    */
    readonly parameterName?: string;
    /**
    * Value part of key-value pair with key being parameter Name
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#parameter_value CcConformancePack#parameter_value}
    */
    readonly parameterValue?: string;
}
export class ConformancePackInputParameterPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): ConformancePackInputParameterProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._parameterName !== undefined) {
            hasAnyValues = true;
            internalValueResult.parameterName = this._parameterName;
        }
        if (this._parameterValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.parameterValue = this._parameterValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ConformancePackInputParameterProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._parameterName = undefined;
            this._parameterValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._parameterName = value.parameterName;
            this._parameterValue = value.parameterValue;
        }
    }

    // parameter_name - computed: true, optional: true, required: false
    private _parameterName?: string; 
    public get parameterName() {
        return this.getStringAttribute('parameter_name');
    }
    public set parameterName(value: string) {
        this._parameterName = value;
    }
    public resetParameterName() {
        this._parameterName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get parameterNameInput() {
        return this._parameterName;
    }

    // parameter_value - computed: true, optional: true, required: false
    private _parameterValue?: string; 
    public get parameterValue() {
        return this.getStringAttribute('parameter_value');
    }
    public set parameterValue(value: string) {
        this._parameterValue = value;
    }
    public resetParameterValue() {
        this._parameterValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get parameterValueInput() {
        return this._parameterValue;
    }
}

export class ConformancePackInputParameterPropertyList extends cdktn.ComplexList {
    public internalValue? : ConformancePackInputParameterProperty[] | cdktn.IResolvable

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
    public get(index: number): ConformancePackInputParameterPropertyOutputReference {
        return new ConformancePackInputParameterPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface ScopeProperty {
    /**
    * The tag key of the tag scope. Only resources with this tag key are in scope of the conformance pack.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#tag_key CcConformancePack#tag_key}
    */
    readonly tagKey?: string;
    /**
    * The tag value of the tag scope. If omitted, resources are in scope based on the presence of the tag key alone, regardless of its value.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#tag_value CcConformancePack#tag_value}
    */
    readonly tagValue?: string;
}
export class ScopePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ScopeProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._tagKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.tagKey = this._tagKey;
        }
        if (this._tagValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.tagValue = this._tagValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ScopeProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._tagKey = undefined;
            this._tagValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._tagKey = value.tagKey;
            this._tagValue = value.tagValue;
        }
    }

    // tag_key - computed: true, optional: true, required: false
    private _tagKey?: string; 
    public get tagKey() {
        return this.getStringAttribute('tag_key');
    }
    public set tagKey(value: string) {
        this._tagKey = value;
    }
    public resetTagKey() {
        this._tagKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagKeyInput() {
        return this._tagKey;
    }

    // tag_value - computed: true, optional: true, required: false
    private _tagValue?: string; 
    public get tagValue() {
        return this.getStringAttribute('tag_value');
    }
    public set tagValue(value: string) {
        this._tagValue = value;
    }
    public resetTagValue() {
        this._tagValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagValueInput() {
        return this._tagValue;
    }
}
export interface SourceProperty {
    /**
    * The identifier specifying which managed conformance pack is being deployed.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#source_identifier CcConformancePack#source_identifier}
    */
    readonly sourceIdentifier?: string;
}
export class SourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._sourceIdentifier !== undefined) {
            hasAnyValues = true;
            internalValueResult.sourceIdentifier = this._sourceIdentifier;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._sourceIdentifier = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._sourceIdentifier = value.sourceIdentifier;
        }
    }

    // source_identifier - computed: true, optional: true, required: false
    private _sourceIdentifier?: string; 
    public get sourceIdentifier() {
        return this.getStringAttribute('source_identifier');
    }
    public set sourceIdentifier(value: string) {
        this._sourceIdentifier = value;
    }
    public resetSourceIdentifier() {
        this._sourceIdentifier = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceIdentifierInput() {
        return this._sourceIdentifier;
    }
}
export interface TagProperty {
    /**
    * The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. 
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#key CcConformancePack#key}
    */
    readonly key?: string;
    /**
    * The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. 
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#value CcConformancePack#value}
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
export interface TemplateSSMDocumentDetailsProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#document_name CcConformancePack#document_name}
    */
    readonly documentName?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/config_conformance_pack#document_version CcConformancePack#document_version}
    */
    readonly documentVersion?: string;
}
export class TemplateSSMDocumentDetailsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TemplateSSMDocumentDetailsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._documentName !== undefined) {
            hasAnyValues = true;
            internalValueResult.documentName = this._documentName;
        }
        if (this._documentVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.documentVersion = this._documentVersion;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TemplateSSMDocumentDetailsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._documentName = undefined;
            this._documentVersion = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._documentName = value.documentName;
            this._documentVersion = value.documentVersion;
        }
    }

    // document_name - computed: true, optional: true, required: false
    private _documentName?: string; 
    public get documentName() {
        return this.getStringAttribute('document_name');
    }
    public set documentName(value: string) {
        this._documentName = value;
    }
    public resetDocumentName() {
        this._documentName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get documentNameInput() {
        return this._documentName;
    }

    // document_version - computed: true, optional: true, required: false
    private _documentVersion?: string; 
    public get documentVersion() {
        return this.getStringAttribute('document_version');
    }
    public set documentVersion(value: string) {
        this._documentVersion = value;
    }
    public resetDocumentVersion() {
        this._documentVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get documentVersionInput() {
        return this._documentVersion;
    }
}
}

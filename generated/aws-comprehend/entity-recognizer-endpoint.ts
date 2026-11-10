// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/comprehend_entity_recognizer_endpoint

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcEntityRecognizerEndpointProps extends cdktn.TerraformMetaArguments {
    /**
    * The Amazon Resource Name (ARN) of the IAM role that grants Amazon Comprehend read access to trained custom models encrypted with a customer managed key (ModelKmsKeyId).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/comprehend_entity_recognizer_endpoint#data_access_role_arn CcEntityRecognizerEndpoint#data_access_role_arn}
    */
    readonly dataAccessRoleArn?: string;
    /**
    * The desired number of inference units to be used by the model. Each inference unit represents throughput of 100 characters per second.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/comprehend_entity_recognizer_endpoint#desired_inference_units CcEntityRecognizerEndpoint#desired_inference_units}
    */
    readonly desiredInferenceUnits: number;
    /**
    * The name of the endpoint. The name must be unique within the AWS Region and account.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/comprehend_entity_recognizer_endpoint#endpoint_name CcEntityRecognizerEndpoint#endpoint_name}
    */
    readonly endpointName: string;
    /**
    * The Amazon Resource Name (ARN) of the flywheel to which the endpoint is attached.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/comprehend_entity_recognizer_endpoint#flywheel_arn CcEntityRecognizerEndpoint#flywheel_arn}
    */
    readonly flywheelArn?: string;
    /**
    * The Amazon Resource Name (ARN) of the entity recognizer model to which the endpoint is attached.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/comprehend_entity_recognizer_endpoint#model_arn CcEntityRecognizerEndpoint#model_arn}
    */
    readonly modelArn?: string;
    /**
    * Tags associated with the endpoint being created.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/comprehend_entity_recognizer_endpoint#tags CcEntityRecognizerEndpoint#tags}
    */
    readonly tags?: CcEntityRecognizerEndpoint.TagProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/comprehend_entity_recognizer_endpoint awscc_comprehend_entity_recognizer_endpoint}
*/
export class CcEntityRecognizerEndpoint extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_comprehend_entity_recognizer_endpoint";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcEntityRecognizerEndpoint resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcEntityRecognizerEndpoint to import
    * @param importFromId The id of the existing CcEntityRecognizerEndpoint that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/comprehend_entity_recognizer_endpoint#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcEntityRecognizerEndpoint to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_comprehend_entity_recognizer_endpoint", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::Comprehend::EntityRecognizerEndpoint",l:[
        {DataAccessRoleArn:1,DesiredInferenceUnits:"n",EndpointName:1,FlywheelArn:1,ModelArn:1,Tags:"[@1]"},
        {Key:1,Value:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcEntityRecognizerEndpoint { return cfnRuntime.fromCfn(CcEntityRecognizerEndpoint, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/comprehend_entity_recognizer_endpoint awscc_comprehend_entity_recognizer_endpoint} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcEntityRecognizerEndpointProps
    */
    public constructor(scope: Construct, id: string, config: CcEntityRecognizerEndpointProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_comprehend_entity_recognizer_endpoint',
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
    public _hydrate(config: CcEntityRecognizerEndpointProps) {
        if (config.dataAccessRoleArn !== undefined) { this._dataAccessRoleArn = config.dataAccessRoleArn; }
        if (config.desiredInferenceUnits !== undefined) { this._desiredInferenceUnits = config.desiredInferenceUnits; }
        if (config.endpointName !== undefined) { this._endpointName = config.endpointName; }
        if (config.flywheelArn !== undefined) { this._flywheelArn = config.flywheelArn; }
        if (config.modelArn !== undefined) { this._modelArn = config.modelArn; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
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

    // creation_time - computed: true, optional: false, required: false
    public get creationTime() {
        return this.getStringAttribute('creation_time');
    }

    // current_inference_units - computed: true, optional: false, required: false
    public get currentInferenceUnits() {
        return this.getNumberAttribute('current_inference_units');
    }

    // data_access_role_arn - computed: true, optional: true, required: false
    private _dataAccessRoleArn?: string; 
    public get dataAccessRoleArn() {
        return this.getStringAttribute('data_access_role_arn');
    }
    public set dataAccessRoleArn(value: string) {
        this._dataAccessRoleArn = value;
    }
    public resetDataAccessRoleArn() {
        this._dataAccessRoleArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataAccessRoleArnInput() {
        return this._dataAccessRoleArn;
    }

    // desired_inference_units - computed: false, optional: false, required: true
    private _desiredInferenceUnits?: number; 
    public get desiredInferenceUnits() {
        return this.getNumberAttribute('desired_inference_units');
    }
    public set desiredInferenceUnits(value: number) {
        this._desiredInferenceUnits = value;
    }
    // Temporarily expose input value. Use with caution.
    public get desiredInferenceUnitsInput() {
        return this._desiredInferenceUnits;
    }

    // endpoint_name - computed: false, optional: false, required: true
    private _endpointName?: string; 
    public get endpointName() {
        return this.getStringAttribute('endpoint_name');
    }
    public set endpointName(value: string) {
        this._endpointName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get endpointNameInput() {
        return this._endpointName;
    }

    // endpoint_status - computed: true, optional: false, required: false
    public get endpointStatus() {
        return this.getStringAttribute('endpoint_status');
    }

    // flywheel_arn - computed: true, optional: true, required: false
    private _flywheelArn?: string; 
    public get flywheelArn() {
        return this.getStringAttribute('flywheel_arn');
    }
    public set flywheelArn(value: string) {
        this._flywheelArn = value;
    }
    public resetFlywheelArn() {
        this._flywheelArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get flywheelArnInput() {
        return this._flywheelArn;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // last_modified_time - computed: true, optional: false, required: false
    public get lastModifiedTime() {
        return this.getStringAttribute('last_modified_time');
    }

    // model_arn - computed: true, optional: true, required: false
    private _modelArn?: string; 
    public get modelArn() {
        return this.getStringAttribute('model_arn');
    }
    public set modelArn(value: string) {
        this._modelArn = value;
    }
    public resetModelArn() {
        this._modelArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get modelArnInput() {
        return this._modelArn;
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcEntityRecognizerEndpoint.TagPropertyList(this, "tags", false);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcEntityRecognizerEndpoint.TagProperty[] | cdktn.IResolvable) {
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
            data_access_role_arn: cdktn.stringToTerraform(this._dataAccessRoleArn),
            desired_inference_units: cdktn.numberToTerraform(this._desiredInferenceUnits),
            endpoint_name: cdktn.stringToTerraform(this._endpointName),
            flywheel_arn: cdktn.stringToTerraform(this._flywheelArn),
            model_arn: cdktn.stringToTerraform(this._modelArn),
            tags: cdktn.listMapper(ccEntityRecognizerEndpointTagPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            data_access_role_arn: {
                value: cdktn.stringToHclTerraform(this._dataAccessRoleArn),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            desired_inference_units: {
                value: cdktn.numberToHclTerraform(this._desiredInferenceUnits),
                isBlock: false,
                type: "simple",
                storageClassType: "number",
            },
            endpoint_name: {
                value: cdktn.stringToHclTerraform(this._endpointName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            flywheel_arn: {
                value: cdktn.stringToHclTerraform(this._flywheelArn),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            model_arn: {
                value: cdktn.stringToHclTerraform(this._modelArn),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            tags: {
                value: cdktn.listMapperHcl(ccEntityRecognizerEndpointTagPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcEntityRecognizerEndpoint.TagPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccEntityRecognizerEndpointTagPropertyToTerraform(struct?: CcEntityRecognizerEndpoint.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccEntityRecognizerEndpointTagPropertyToHclTerraform(struct?: CcEntityRecognizerEndpoint.TagProperty | cdktn.IResolvable): any {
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


export namespace CcEntityRecognizerEndpoint {
export interface TagProperty {
    /**
    * The initial part of a key-value pair that forms a tag associated with a given resource.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/comprehend_entity_recognizer_endpoint#key CcEntityRecognizerEndpoint#key}
    */
    readonly key?: string;
    /**
    * The second part of a key-value pair that forms a tag associated with a given resource.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/comprehend_entity_recognizer_endpoint#value CcEntityRecognizerEndpoint#value}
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

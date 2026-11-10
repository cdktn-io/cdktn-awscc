// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/bedrockagentcore_harness_endpoint

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcHarnessEndpointProps extends cdktn.TerraformMetaArguments {
    /**
    * The description of the endpoint.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/bedrockagentcore_harness_endpoint#description CcHarnessEndpoint#description}
    */
    readonly description?: string;
    /**
    * The name of the endpoint. Must start with a letter and contain only alphanumeric characters and underscores.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/bedrockagentcore_harness_endpoint#endpoint_name CcHarnessEndpoint#endpoint_name}
    */
    readonly endpointName: string;
    /**
    * The ID of the harness that the endpoint belongs to.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/bedrockagentcore_harness_endpoint#harness_id CcHarnessEndpoint#harness_id}
    */
    readonly harnessId: string;
    /**
    * Tags to apply to the harness endpoint resource.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/bedrockagentcore_harness_endpoint#tags CcHarnessEndpoint#tags}
    */
    readonly tags?: CcHarnessEndpoint.TagProperty[] | cdktn.IResolvable;
    /**
    * The harness version that the endpoint points to and serves invocations from.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/bedrockagentcore_harness_endpoint#target_version CcHarnessEndpoint#target_version}
    */
    readonly targetVersion?: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/bedrockagentcore_harness_endpoint awscc_bedrockagentcore_harness_endpoint}
*/
export class CcHarnessEndpoint extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_bedrockagentcore_harness_endpoint";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcHarnessEndpoint resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcHarnessEndpoint to import
    * @param importFromId The id of the existing CcHarnessEndpoint that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/bedrockagentcore_harness_endpoint#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcHarnessEndpoint to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_bedrockagentcore_harness_endpoint", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::BedrockAgentCore::HarnessEndpoint",l:[
        {Description:1,EndpointName:1,HarnessId:1,Tags:"[@1]",TargetVersion:1},
        {Key:1,Value:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcHarnessEndpoint { return cfnRuntime.fromCfn(CcHarnessEndpoint, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/bedrockagentcore_harness_endpoint awscc_bedrockagentcore_harness_endpoint} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcHarnessEndpointProps
    */
    public constructor(scope: Construct, id: string, config: CcHarnessEndpointProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_bedrockagentcore_harness_endpoint',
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
    public _hydrate(config: CcHarnessEndpointProps) {
        if (config.description !== undefined) { this._description = config.description; }
        if (config.endpointName !== undefined) { this._endpointName = config.endpointName; }
        if (config.harnessId !== undefined) { this._harnessId = config.harnessId; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
        if (config.targetVersion !== undefined) { this._targetVersion = config.targetVersion; }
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

    // harness_id - computed: false, optional: false, required: true
    private _harnessId?: string; 
    public get harnessId() {
        return this.getStringAttribute('harness_id');
    }
    public set harnessId(value: string) {
        this._harnessId = value;
    }
    // Temporarily expose input value. Use with caution.
    public get harnessIdInput() {
        return this._harnessId;
    }

    // harness_name - computed: true, optional: false, required: false
    public get harnessName() {
        return this.getStringAttribute('harness_name');
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // live_version - computed: true, optional: false, required: false
    public get liveVersion() {
        return this.getStringAttribute('live_version');
    }

    // status - computed: true, optional: false, required: false
    public get status() {
        return this.getStringAttribute('status');
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcHarnessEndpoint.TagPropertyList(this, "tags", false);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcHarnessEndpoint.TagProperty[] | cdktn.IResolvable) {
        this._tags.internalValue = value;
    }
    public resetTags() {
        this._tags.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags.internalValue;
    }

    // target_version - computed: true, optional: true, required: false
    private _targetVersion?: string; 
    public get targetVersion() {
        return this.getStringAttribute('target_version');
    }
    public set targetVersion(value: string) {
        this._targetVersion = value;
    }
    public resetTargetVersion() {
        this._targetVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get targetVersionInput() {
        return this._targetVersion;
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
            endpoint_name: cdktn.stringToTerraform(this._endpointName),
            harness_id: cdktn.stringToTerraform(this._harnessId),
            tags: cdktn.listMapper(ccHarnessEndpointTagPropertyToTerraform, false)(this._tags.internalValue),
            target_version: cdktn.stringToTerraform(this._targetVersion),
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
            endpoint_name: {
                value: cdktn.stringToHclTerraform(this._endpointName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            harness_id: {
                value: cdktn.stringToHclTerraform(this._harnessId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            tags: {
                value: cdktn.listMapperHcl(ccHarnessEndpointTagPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcHarnessEndpoint.TagPropertyList",
            },
            target_version: {
                value: cdktn.stringToHclTerraform(this._targetVersion),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccHarnessEndpointTagPropertyToTerraform(struct?: CcHarnessEndpoint.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccHarnessEndpointTagPropertyToHclTerraform(struct?: CcHarnessEndpoint.TagProperty | cdktn.IResolvable): any {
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


export namespace CcHarnessEndpoint {
export interface TagProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/bedrockagentcore_harness_endpoint#key CcHarnessEndpoint#key}
    */
    readonly key?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/bedrockagentcore_harness_endpoint#value CcHarnessEndpoint#value}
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

// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/connect_integration_association

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcIntegrationAssociationProps extends cdktn.TerraformMetaArguments {
    /**
    * Amazon Connect instance identifier
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/connect_integration_association#instance_id CcIntegrationAssociation#instance_id}
    */
    readonly instanceId: string;
    /**
    * ARN of Integration being associated with the instance
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/connect_integration_association#integration_arn CcIntegrationAssociation#integration_arn}
    */
    readonly integrationArn: string;
    /**
    * Specifies the integration type to be associated with the instance
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/connect_integration_association#integration_type CcIntegrationAssociation#integration_type}
    */
    readonly integrationType: string;
    /**
    * The name of the external application. This is only supported for the EVENT integration type
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/connect_integration_association#source_application_name CcIntegrationAssociation#source_application_name}
    */
    readonly sourceApplicationName?: string;
    /**
    * The URL for the external application. This is only supported for the EVENT integration type
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/connect_integration_association#source_application_url CcIntegrationAssociation#source_application_url}
    */
    readonly sourceApplicationUrl?: string;
    /**
    * The type of the data source. This is only supported for the EVENT integration type
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/connect_integration_association#source_type CcIntegrationAssociation#source_type}
    */
    readonly sourceType?: string;
    /**
    * The tags used to organize, track, or control access for this resource.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/connect_integration_association#tags CcIntegrationAssociation#tags}
    */
    readonly tags?: CcIntegrationAssociation.TagProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/connect_integration_association awscc_connect_integration_association}
*/
export class CcIntegrationAssociation extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_connect_integration_association";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcIntegrationAssociation resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcIntegrationAssociation to import
    * @param importFromId The id of the existing CcIntegrationAssociation that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/connect_integration_association#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcIntegrationAssociation to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_connect_integration_association", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::Connect::IntegrationAssociation",l:[
        {InstanceId:1,IntegrationArn:1,IntegrationType:1,SourceApplicationName:1,SourceApplicationUrl:1,SourceType:1,Tags:"[@1]"},
        {Key:1,Value:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcIntegrationAssociation { return cfnRuntime.fromCfn(CcIntegrationAssociation, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/connect_integration_association awscc_connect_integration_association} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcIntegrationAssociationProps
    */
    public constructor(scope: Construct, id: string, config: CcIntegrationAssociationProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_connect_integration_association',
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
    public _hydrate(config: CcIntegrationAssociationProps) {
        if (config.instanceId !== undefined) { this._instanceId = config.instanceId; }
        if (config.integrationArn !== undefined) { this._integrationArn = config.integrationArn; }
        if (config.integrationType !== undefined) { this._integrationType = config.integrationType; }
        if (config.sourceApplicationName !== undefined) { this._sourceApplicationName = config.sourceApplicationName; }
        if (config.sourceApplicationUrl !== undefined) { this._sourceApplicationUrl = config.sourceApplicationUrl; }
        if (config.sourceType !== undefined) { this._sourceType = config.sourceType; }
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

    // instance_id - computed: false, optional: false, required: true
    private _instanceId?: string; 
    public get instanceId() {
        return this.getStringAttribute('instance_id');
    }
    public set instanceId(value: string) {
        this._instanceId = value;
    }
    // Temporarily expose input value. Use with caution.
    public get instanceIdInput() {
        return this._instanceId;
    }

    // integration_arn - computed: false, optional: false, required: true
    private _integrationArn?: string; 
    public get integrationArn() {
        return this.getStringAttribute('integration_arn');
    }
    public set integrationArn(value: string) {
        this._integrationArn = value;
    }
    // Temporarily expose input value. Use with caution.
    public get integrationArnInput() {
        return this._integrationArn;
    }

    // integration_association_id - computed: true, optional: false, required: false
    public get integrationAssociationId() {
        return this.getStringAttribute('integration_association_id');
    }

    // integration_type - computed: false, optional: false, required: true
    private _integrationType?: string; 
    public get integrationType() {
        return this.getStringAttribute('integration_type');
    }
    public set integrationType(value: string) {
        this._integrationType = value;
    }
    // Temporarily expose input value. Use with caution.
    public get integrationTypeInput() {
        return this._integrationType;
    }

    // source_application_name - computed: true, optional: true, required: false
    private _sourceApplicationName?: string; 
    public get sourceApplicationName() {
        return this.getStringAttribute('source_application_name');
    }
    public set sourceApplicationName(value: string) {
        this._sourceApplicationName = value;
    }
    public resetSourceApplicationName() {
        this._sourceApplicationName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceApplicationNameInput() {
        return this._sourceApplicationName;
    }

    // source_application_url - computed: true, optional: true, required: false
    private _sourceApplicationUrl?: string; 
    public get sourceApplicationUrl() {
        return this.getStringAttribute('source_application_url');
    }
    public set sourceApplicationUrl(value: string) {
        this._sourceApplicationUrl = value;
    }
    public resetSourceApplicationUrl() {
        this._sourceApplicationUrl = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceApplicationUrlInput() {
        return this._sourceApplicationUrl;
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

    // tags - computed: true, optional: true, required: false
    private _tags = new CcIntegrationAssociation.TagPropertyList(this, "tags", false);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcIntegrationAssociation.TagProperty[] | cdktn.IResolvable) {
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
            instance_id: cdktn.stringToTerraform(this._instanceId),
            integration_arn: cdktn.stringToTerraform(this._integrationArn),
            integration_type: cdktn.stringToTerraform(this._integrationType),
            source_application_name: cdktn.stringToTerraform(this._sourceApplicationName),
            source_application_url: cdktn.stringToTerraform(this._sourceApplicationUrl),
            source_type: cdktn.stringToTerraform(this._sourceType),
            tags: cdktn.listMapper(ccIntegrationAssociationTagPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            instance_id: {
                value: cdktn.stringToHclTerraform(this._instanceId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            integration_arn: {
                value: cdktn.stringToHclTerraform(this._integrationArn),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            integration_type: {
                value: cdktn.stringToHclTerraform(this._integrationType),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            source_application_name: {
                value: cdktn.stringToHclTerraform(this._sourceApplicationName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            source_application_url: {
                value: cdktn.stringToHclTerraform(this._sourceApplicationUrl),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            source_type: {
                value: cdktn.stringToHclTerraform(this._sourceType),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            tags: {
                value: cdktn.listMapperHcl(ccIntegrationAssociationTagPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcIntegrationAssociation.TagPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccIntegrationAssociationTagPropertyToTerraform(struct?: CcIntegrationAssociation.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccIntegrationAssociationTagPropertyToHclTerraform(struct?: CcIntegrationAssociation.TagProperty | cdktn.IResolvable): any {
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


export namespace CcIntegrationAssociation {
export interface TagProperty {
    /**
    * The key name of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/connect_integration_association#key CcIntegrationAssociation#key}
    */
    readonly key?: string;
    /**
    * The value for the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/connect_integration_association#value CcIntegrationAssociation#value}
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

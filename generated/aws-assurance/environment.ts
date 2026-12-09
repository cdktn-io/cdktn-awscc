// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcEnvironmentProps extends cdktn.TerraformMetaArguments {
    /**
    * Human-readable description of the environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment#description CcEnvironment#description}
    */
    readonly description?: string;
    /**
    * Domain prefix for the environment portal URL. Must start with a lowercase letter, contain only lowercase letters, digits, and hyphens, and end with a lowercase letter or digit.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment#domain_prefix CcEnvironment#domain_prefix}
    */
    readonly domainPrefix?: string;
    /**
    * The name of the environment. Constrained to alphanumeric characters, dots, underscores, and hyphens.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment#environment_name CcEnvironment#environment_name}
    */
    readonly environmentName: string;
    /**
    * The set of AWS accounts the environment evaluates. ORGANIZATION evaluates the member accounts of the caller's AWS Organization and is created in the organization's management account; SINGLE_ACCOUNT evaluates only the caller's account. Defaults to SINGLE_ACCOUNT.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment#environment_scope CcEnvironment#environment_scope}
    */
    readonly environmentScope?: string;
    /**
    * Identity store configuration for the environment. AWS Assurance creates and manages the IAM Identity Center application on the customer's behalf.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment#identity_store CcEnvironment#identity_store}
    */
    readonly identityStore?: CcEnvironment.IdentityStoreProperty;
    /**
    * ARN of a customer-managed KMS key for evidence encryption.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment#kms_key_arn CcEnvironment#kms_key_arn}
    */
    readonly kmsKeyArn?: string;
    /**
    * ARN of the IAM operator role used by AWS Assurance.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment#operator_role CcEnvironment#operator_role}
    */
    readonly operatorRole?: string;
    /**
    * Organizational units that narrow an organization environment's scope. Omit to evaluate the entire organization.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment#organizational_unit_ids CcEnvironment#organizational_unit_ids}
    */
    readonly organizationalUnitIds?: string[];
    /**
    * List of AWS regions in scope for evaluation.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment#regions CcEnvironment#regions}
    */
    readonly regions?: string[];
    /**
    * The tags associated with the environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment#tags CcEnvironment#tags}
    */
    readonly tags?: CcEnvironment.TagsProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment awscc_assurance_environment}
*/
export class CcEnvironment extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_assurance_environment";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcEnvironment resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcEnvironment to import
    * @param importFromId The id of the existing CcEnvironment that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcEnvironment to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_assurance_environment", importId: importFromId, provider });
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
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment awscc_assurance_environment} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcEnvironmentProps
    */
    public constructor(scope: Construct, id: string, config: CcEnvironmentProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_assurance_environment',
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
        if (config.description !== undefined) { this._description = config.description; }
        if (config.domainPrefix !== undefined) { this._domainPrefix = config.domainPrefix; }
        if (config.environmentName !== undefined) { this._environmentName = config.environmentName; }
        if (config.environmentScope !== undefined) { this._environmentScope = config.environmentScope; }
        if (config.identityStore !== undefined) { this._identityStore.internalValue = config.identityStore; }
        if (config.kmsKeyArn !== undefined) { this._kmsKeyArn = config.kmsKeyArn; }
        if (config.operatorRole !== undefined) { this._operatorRole = config.operatorRole; }
        if (config.organizationalUnitIds !== undefined) { this._organizationalUnitIds = config.organizationalUnitIds; }
        if (config.regions !== undefined) { this._regions = config.regions; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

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

    // domain_prefix - computed: true, optional: true, required: false
    private _domainPrefix?: string; 
    public get domainPrefix() {
        return this.getStringAttribute('domain_prefix');
    }
    public set domainPrefix(value: string) {
        this._domainPrefix = value;
    }
    public resetDomainPrefix() {
        this._domainPrefix = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get domainPrefixInput() {
        return this._domainPrefix;
    }

    // environment_arn - computed: true, optional: false, required: false
    public get environmentArn() {
        return this.getStringAttribute('environment_arn');
    }

    // environment_id - computed: true, optional: false, required: false
    public get environmentId() {
        return this.getStringAttribute('environment_id');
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

    // environment_scope - computed: true, optional: true, required: false
    private _environmentScope?: string; 
    public get environmentScope() {
        return this.getStringAttribute('environment_scope');
    }
    public set environmentScope(value: string) {
        this._environmentScope = value;
    }
    public resetEnvironmentScope() {
        this._environmentScope = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get environmentScopeInput() {
        return this._environmentScope;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // identity_store - computed: true, optional: true, required: false
    private _identityStore = new CcEnvironment.IdentityStorePropertyOutputReference(this, "identity_store");
    public get identityStore() {
        return this._identityStore;
    }
    public putIdentityStore(value: CcEnvironment.IdentityStoreProperty) {
        this._identityStore.internalValue = value;
    }
    public resetIdentityStore() {
        this._identityStore.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get identityStoreInput() {
        return this._identityStore.internalValue;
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

    // operator_role - computed: true, optional: true, required: false
    private _operatorRole?: string; 
    public get operatorRole() {
        return this.getStringAttribute('operator_role');
    }
    public set operatorRole(value: string) {
        this._operatorRole = value;
    }
    public resetOperatorRole() {
        this._operatorRole = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get operatorRoleInput() {
        return this._operatorRole;
    }

    // organizational_unit_ids - computed: true, optional: true, required: false
    private _organizationalUnitIds?: string[]; 
    public get organizationalUnitIds() {
        return this.getListAttribute('organizational_unit_ids');
    }
    public set organizationalUnitIds(value: string[]) {
        this._organizationalUnitIds = value;
    }
    public resetOrganizationalUnitIds() {
        this._organizationalUnitIds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get organizationalUnitIdsInput() {
        return this._organizationalUnitIds;
    }

    // regions - computed: true, optional: true, required: false
    private _regions?: string[]; 
    public get regions() {
        return this.getListAttribute('regions');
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

    // service_role - computed: true, optional: false, required: false
    public get serviceRole() {
        return this.getStringAttribute('service_role');
    }

    // status - computed: true, optional: false, required: false
    public get status() {
        return this.getStringAttribute('status');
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
            domain_prefix: cdktn.stringToTerraform(this._domainPrefix),
            environment_name: cdktn.stringToTerraform(this._environmentName),
            environment_scope: cdktn.stringToTerraform(this._environmentScope),
            identity_store: ccEnvironmentIdentityStorePropertyToTerraform(this._identityStore.internalValue),
            kms_key_arn: cdktn.stringToTerraform(this._kmsKeyArn),
            operator_role: cdktn.stringToTerraform(this._operatorRole),
            organizational_unit_ids: cdktn.listMapper(cdktn.stringToTerraform, false)(this._organizationalUnitIds),
            regions: cdktn.listMapper(cdktn.stringToTerraform, false)(this._regions),
            tags: cdktn.listMapper(ccEnvironmentTagsPropertyToTerraform, false)(this._tags.internalValue),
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
            domain_prefix: {
                value: cdktn.stringToHclTerraform(this._domainPrefix),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            environment_name: {
                value: cdktn.stringToHclTerraform(this._environmentName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            environment_scope: {
                value: cdktn.stringToHclTerraform(this._environmentScope),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            identity_store: {
                value: ccEnvironmentIdentityStorePropertyToHclTerraform(this._identityStore.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcEnvironment.IdentityStoreProperty",
            },
            kms_key_arn: {
                value: cdktn.stringToHclTerraform(this._kmsKeyArn),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            operator_role: {
                value: cdktn.stringToHclTerraform(this._operatorRole),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            organizational_unit_ids: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._organizationalUnitIds),
                isBlock: false,
                type: "list",
                storageClassType: "stringList",
            },
            regions: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._regions),
                isBlock: false,
                type: "list",
                storageClassType: "stringList",
            },
            tags: {
                value: cdktn.listMapperHcl(ccEnvironmentTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcEnvironment.TagsPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccEnvironmentIdentityStorePropertyToTerraform(struct?: CcEnvironment.IdentityStoreProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        identity_center_role: cdktn.stringToTerraform(struct!.identityCenterRole),
        instance_arn: cdktn.stringToTerraform(struct!.instanceArn),
    }
}


export function ccEnvironmentIdentityStorePropertyToHclTerraform(struct?: CcEnvironment.IdentityStoreProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        identity_center_role: {
            value: cdktn.stringToHclTerraform(struct!.identityCenterRole),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        instance_arn: {
            value: cdktn.stringToHclTerraform(struct!.instanceArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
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


export namespace CcEnvironment {
export interface IdentityStoreProperty {
    /**
    * IAM role assumed via Trusted Identity Propagation to vend credentials for Identity Center users.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment#identity_center_role CcEnvironment#identity_center_role}
    */
    readonly identityCenterRole?: string;
    /**
    * ARN of the customer's IAM Identity Center instance.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment#instance_arn CcEnvironment#instance_arn}
    */
    readonly instanceArn?: string;
}
export class IdentityStorePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): IdentityStoreProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._identityCenterRole !== undefined) {
            hasAnyValues = true;
            internalValueResult.identityCenterRole = this._identityCenterRole;
        }
        if (this._instanceArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.instanceArn = this._instanceArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: IdentityStoreProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._identityCenterRole = undefined;
            this._instanceArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._identityCenterRole = value.identityCenterRole;
            this._instanceArn = value.instanceArn;
        }
    }

    // application_arn - computed: true, optional: false, required: false
    public get applicationArn() {
        return this.getStringAttribute('application_arn');
    }

    // identity_center_role - computed: true, optional: true, required: false
    private _identityCenterRole?: string; 
    public get identityCenterRole() {
        return this.getStringAttribute('identity_center_role');
    }
    public set identityCenterRole(value: string) {
        this._identityCenterRole = value;
    }
    public resetIdentityCenterRole() {
        this._identityCenterRole = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get identityCenterRoleInput() {
        return this._identityCenterRole;
    }

    // instance_arn - computed: true, optional: true, required: false
    private _instanceArn?: string; 
    public get instanceArn() {
        return this.getStringAttribute('instance_arn');
    }
    public set instanceArn(value: string) {
        this._instanceArn = value;
    }
    public resetInstanceArn() {
        this._instanceArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get instanceArnInput() {
        return this._instanceArn;
    }

    // region - computed: true, optional: false, required: false
    public get region() {
        return this.getStringAttribute('region');
    }
}
export interface TagsProperty {
    /**
    * The tag key.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment#key CcEnvironment#key}
    */
    readonly key?: string;
    /**
    * The tag value.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/assurance_environment#value CcEnvironment#value}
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

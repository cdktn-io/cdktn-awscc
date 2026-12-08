// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcCredentialProviderPoolProps extends cdktn.TerraformMetaArguments {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#encryption_configuration CcCredentialProviderPool#encryption_configuration}
    */
    readonly encryptionConfiguration?: CcCredentialProviderPool.EncryptionConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#identity_center_configuration CcCredentialProviderPool#identity_center_configuration}
    */
    readonly identityCenterConfiguration?: CcCredentialProviderPool.IdentityCenterConfigurationProperty;
    /**
    * The name of a credential provider pool. Must be unique among the pools that currently exist in
    * your account, and can be changed after creation with UpdateCredentialProviderPool. A deleted
    * pool's name becomes available for reuse.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#name CcCredentialProviderPool#name}
    */
    readonly name: string;
    /**
    * An array of key-value pairs to apply to this resource. You can specify up to 50 tags.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#tags CcCredentialProviderPool#tags}
    */
    readonly tags?: CcCredentialProviderPool.TagsProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool awscc_credentialbroker_credential_provider_pool}
*/
export class CcCredentialProviderPool extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_credentialbroker_credential_provider_pool";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcCredentialProviderPool resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcCredentialProviderPool to import
    * @param importFromId The id of the existing CcCredentialProviderPool that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcCredentialProviderPool to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_credentialbroker_credential_provider_pool", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcCredentialProviderPool { return cfnRuntime.fromCfn(CcCredentialProviderPool, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool awscc_credentialbroker_credential_provider_pool} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcCredentialProviderPoolProps
    */
    public constructor(scope: Construct, id: string, config: CcCredentialProviderPoolProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_credentialbroker_credential_provider_pool',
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
    public _hydrate(config: CcCredentialProviderPoolProps) {
        if (config.encryptionConfiguration !== undefined) { this._encryptionConfiguration.internalValue = config.encryptionConfiguration; }
        if (config.identityCenterConfiguration !== undefined) { this._identityCenterConfiguration.internalValue = config.identityCenterConfiguration; }
        if (config.name !== undefined) { this._name = config.name; }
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

    // credential_provider_pool_arn - computed: true, optional: false, required: false
    public get credentialProviderPoolArn() {
        return this.getStringAttribute('credential_provider_pool_arn');
    }

    // credential_provider_pool_identifier - computed: true, optional: false, required: false
    public get credentialProviderPoolIdentifier() {
        return this.getStringAttribute('credential_provider_pool_identifier');
    }

    // encryption_configuration - computed: true, optional: true, required: false
    private _encryptionConfiguration = new CcCredentialProviderPool.EncryptionConfigurationPropertyOutputReference(this, "encryption_configuration");
    public get encryptionConfiguration() {
        return this._encryptionConfiguration;
    }
    public putEncryptionConfiguration(value: CcCredentialProviderPool.EncryptionConfigurationProperty) {
        this._encryptionConfiguration.internalValue = value;
    }
    public resetEncryptionConfiguration() {
        this._encryptionConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get encryptionConfigurationInput() {
        return this._encryptionConfiguration.internalValue;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // identity_center_application_arn - computed: true, optional: false, required: false
    public get identityCenterApplicationArn() {
        return this.getStringAttribute('identity_center_application_arn');
    }

    // identity_center_configuration - computed: true, optional: true, required: false
    private _identityCenterConfiguration = new CcCredentialProviderPool.IdentityCenterConfigurationPropertyOutputReference(this, "identity_center_configuration");
    public get identityCenterConfiguration() {
        return this._identityCenterConfiguration;
    }
    public putIdentityCenterConfiguration(value: CcCredentialProviderPool.IdentityCenterConfigurationProperty) {
        this._identityCenterConfiguration.internalValue = value;
    }
    public resetIdentityCenterConfiguration() {
        this._identityCenterConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get identityCenterConfigurationInput() {
        return this._identityCenterConfiguration.internalValue;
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

    // status - computed: true, optional: false, required: false
    public get status() {
        return this.getStringAttribute('status');
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcCredentialProviderPool.TagsPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcCredentialProviderPool.TagsProperty[] | cdktn.IResolvable) {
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
            encryption_configuration: ccCredentialProviderPoolEncryptionConfigurationPropertyToTerraform(this._encryptionConfiguration.internalValue),
            identity_center_configuration: ccCredentialProviderPoolIdentityCenterConfigurationPropertyToTerraform(this._identityCenterConfiguration.internalValue),
            name: cdktn.stringToTerraform(this._name),
            tags: cdktn.listMapper(ccCredentialProviderPoolTagsPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            encryption_configuration: {
                value: ccCredentialProviderPoolEncryptionConfigurationPropertyToHclTerraform(this._encryptionConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcCredentialProviderPool.EncryptionConfigurationProperty",
            },
            identity_center_configuration: {
                value: ccCredentialProviderPoolIdentityCenterConfigurationPropertyToHclTerraform(this._identityCenterConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcCredentialProviderPool.IdentityCenterConfigurationProperty",
            },
            name: {
                value: cdktn.stringToHclTerraform(this._name),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            tags: {
                value: cdktn.listMapperHcl(ccCredentialProviderPoolTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcCredentialProviderPool.TagsPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccCredentialProviderPoolCustomerManagedPropertyToTerraform(struct?: CcCredentialProviderPool.CustomerManagedProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        kms_key_identifier: cdktn.stringToTerraform(struct!.kmsKeyIdentifier),
    }
}


export function ccCredentialProviderPoolCustomerManagedPropertyToHclTerraform(struct?: CcCredentialProviderPool.CustomerManagedProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        kms_key_identifier: {
            value: cdktn.stringToHclTerraform(struct!.kmsKeyIdentifier),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderPoolEncryptionConfigurationPropertyToTerraform(struct?: CcCredentialProviderPool.EncryptionConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        customer_managed: ccCredentialProviderPoolCustomerManagedPropertyToTerraform(struct!.customerManaged),
        service_managed: cdktn.stringToTerraform(struct!.serviceManaged),
    }
}


export function ccCredentialProviderPoolEncryptionConfigurationPropertyToHclTerraform(struct?: CcCredentialProviderPool.EncryptionConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        customer_managed: {
            value: ccCredentialProviderPoolCustomerManagedPropertyToHclTerraform(struct!.customerManaged),
            isBlock: true,
            type: "struct",
            storageClassType: "CustomerManagedProperty",
        },
        service_managed: {
            value: cdktn.stringToHclTerraform(struct!.serviceManaged),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderPoolIdentityCenterConfigurationPropertyToTerraform(struct?: CcCredentialProviderPool.IdentityCenterConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        idc_instance_arn: cdktn.stringToTerraform(struct!.idcInstanceArn),
    }
}


export function ccCredentialProviderPoolIdentityCenterConfigurationPropertyToHclTerraform(struct?: CcCredentialProviderPool.IdentityCenterConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        idc_instance_arn: {
            value: cdktn.stringToHclTerraform(struct!.idcInstanceArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderPoolTagsPropertyToTerraform(struct?: CcCredentialProviderPool.TagsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccCredentialProviderPoolTagsPropertyToHclTerraform(struct?: CcCredentialProviderPool.TagsProperty | cdktn.IResolvable): any {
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


export namespace CcCredentialProviderPool {
export interface CustomerManagedProperty {
    /**
    * The ARN of the customer managed AWS KMS key. A key ID, alias name or alias ARN is not accepted.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#kms_key_identifier CcCredentialProviderPool#kms_key_identifier}
    */
    readonly kmsKeyIdentifier?: string;
}
export class CustomerManagedPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): CustomerManagedProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._kmsKeyIdentifier !== undefined) {
            hasAnyValues = true;
            internalValueResult.kmsKeyIdentifier = this._kmsKeyIdentifier;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CustomerManagedProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._kmsKeyIdentifier = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._kmsKeyIdentifier = value.kmsKeyIdentifier;
        }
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
}
export interface EncryptionConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#customer_managed CcCredentialProviderPool#customer_managed}
    */
    readonly customerManaged?: CustomerManagedProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#service_managed CcCredentialProviderPool#service_managed}
    */
    readonly serviceManaged?: string;
}
export class EncryptionConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): EncryptionConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._customerManaged?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.customerManaged = this._customerManaged?.internalValue;
        }
        if (this._serviceManaged !== undefined) {
            hasAnyValues = true;
            internalValueResult.serviceManaged = this._serviceManaged;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: EncryptionConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._customerManaged.internalValue = undefined;
            this._serviceManaged = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._customerManaged.internalValue = value.customerManaged;
            this._serviceManaged = value.serviceManaged;
        }
    }

    // customer_managed - computed: true, optional: true, required: false
    private _customerManaged = new CustomerManagedPropertyOutputReference(this, "customer_managed");
    public get customerManaged() {
        return this._customerManaged;
    }
    public putCustomerManaged(value: CustomerManagedProperty) {
        this._customerManaged.internalValue = value;
    }
    public resetCustomerManaged() {
        this._customerManaged.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get customerManagedInput() {
        return this._customerManaged.internalValue;
    }

    // service_managed - computed: true, optional: true, required: false
    private _serviceManaged?: string; 
    public get serviceManaged() {
        return this.getStringAttribute('service_managed');
    }
    public set serviceManaged(value: string) {
        this._serviceManaged = value;
    }
    public resetServiceManaged() {
        this._serviceManaged = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get serviceManagedInput() {
        return this._serviceManaged;
    }
}
export interface IdentityCenterConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#idc_instance_arn CcCredentialProviderPool#idc_instance_arn}
    */
    readonly idcInstanceArn?: string;
}
export class IdentityCenterConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): IdentityCenterConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._idcInstanceArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.idcInstanceArn = this._idcInstanceArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: IdentityCenterConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._idcInstanceArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._idcInstanceArn = value.idcInstanceArn;
        }
    }

    // idc_instance_arn - computed: true, optional: true, required: false
    private _idcInstanceArn?: string; 
    public get idcInstanceArn() {
        return this.getStringAttribute('idc_instance_arn');
    }
    public set idcInstanceArn(value: string) {
        this._idcInstanceArn = value;
    }
    public resetIdcInstanceArn() {
        this._idcInstanceArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get idcInstanceArnInput() {
        return this._idcInstanceArn;
    }
}
export interface TagsProperty {
    /**
    * The key name of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#key CcCredentialProviderPool#key}
    */
    readonly key?: string;
    /**
    * The value for the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider_pool#value CcCredentialProviderPool#value}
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

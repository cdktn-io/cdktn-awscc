// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcProfileProps extends cdktn.TerraformMetaArguments {
    /**
    * A human-readable description of the profile's purpose or target environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile#description CcProfile#description}
    */
    readonly description?: string;
    /**
    * Defaults for the entries in this profile. An entry inherits each default it does not set.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile#extension_defaults CcProfile#extension_defaults}
    */
    readonly extensionDefaults?: CcProfile.ExtensionDefaultsProperty;
    /**
    * The profile name, unique in the account and Region.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile#name CcProfile#name}
    */
    readonly name: string;
    /**
    * Tags to assign to the profile.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile#tags CcProfile#tags}
    */
    readonly tags?: CcProfile.TagsProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile awscc_cloudextensions_profile}
*/
export class CcProfile extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_cloudextensions_profile";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcProfile resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcProfile to import
    * @param importFromId The id of the existing CcProfile that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcProfile to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_cloudextensions_profile", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcProfile { return cfnRuntime.fromCfn(CcProfile, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile awscc_cloudextensions_profile} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcProfileProps
    */
    public constructor(scope: Construct, id: string, config: CcProfileProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_cloudextensions_profile',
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
    public _hydrate(config: CcProfileProps) {
        if (config.description !== undefined) { this._description = config.description; }
        if (config.extensionDefaults !== undefined) { this._extensionDefaults.internalValue = config.extensionDefaults; }
        if (config.name !== undefined) { this._name = config.name; }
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

    // entry_count - computed: true, optional: false, required: false
    public get entryCount() {
        return this.getNumberAttribute('entry_count');
    }

    // extension_defaults - computed: true, optional: true, required: false
    private _extensionDefaults = new CcProfile.ExtensionDefaultsPropertyOutputReference(this, "extension_defaults");
    public get extensionDefaults() {
        return this._extensionDefaults;
    }
    public putExtensionDefaults(value: CcProfile.ExtensionDefaultsProperty) {
        this._extensionDefaults.internalValue = value;
    }
    public resetExtensionDefaults() {
        this._extensionDefaults.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get extensionDefaultsInput() {
        return this._extensionDefaults.internalValue;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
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

    // profile_id - computed: true, optional: false, required: false
    public get profileId() {
        return this.getStringAttribute('profile_id');
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcProfile.TagsPropertyList(this, "tags", false);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcProfile.TagsProperty[] | cdktn.IResolvable) {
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
            description: cdktn.stringToTerraform(this._description),
            extension_defaults: ccProfileExtensionDefaultsPropertyToTerraform(this._extensionDefaults.internalValue),
            name: cdktn.stringToTerraform(this._name),
            tags: cdktn.listMapper(ccProfileTagsPropertyToTerraform, false)(this._tags.internalValue),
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
            extension_defaults: {
                value: ccProfileExtensionDefaultsPropertyToHclTerraform(this._extensionDefaults.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcProfile.ExtensionDefaultsProperty",
            },
            name: {
                value: cdktn.stringToHclTerraform(this._name),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            tags: {
                value: cdktn.listMapperHcl(ccProfileTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcProfile.TagsPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccProfileSecretKeyPropertyToTerraform(struct?: CcProfile.SecretKeyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        literal: cdktn.stringToTerraform(struct!.literal),
        reference: cdktn.stringToTerraform(struct!.reference),
    }
}


export function ccProfileSecretKeyPropertyToHclTerraform(struct?: CcProfile.SecretKeyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        literal: {
            value: cdktn.stringToHclTerraform(struct!.literal),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        reference: {
            value: cdktn.stringToHclTerraform(struct!.reference),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccProfileExtensionKeyPropertyToTerraform(struct?: CcProfile.ExtensionKeyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        secret_key: ccProfileSecretKeyPropertyToTerraform(struct!.secretKey),
    }
}


export function ccProfileExtensionKeyPropertyToHclTerraform(struct?: CcProfile.ExtensionKeyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        secret_key: {
            value: ccProfileSecretKeyPropertyToHclTerraform(struct!.secretKey),
            isBlock: true,
            type: "struct",
            storageClassType: "SecretKeyProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccProfileAuthenticationPropertyToTerraform(struct?: CcProfile.AuthenticationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        extension_key: ccProfileExtensionKeyPropertyToTerraform(struct!.extensionKey),
        none: cdktn.booleanToTerraform(struct!.none),
        runtime_credentials: cdktn.stringToTerraform(struct!.runtimeCredentials),
    }
}


export function ccProfileAuthenticationPropertyToHclTerraform(struct?: CcProfile.AuthenticationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        extension_key: {
            value: ccProfileExtensionKeyPropertyToHclTerraform(struct!.extensionKey),
            isBlock: true,
            type: "struct",
            storageClassType: "ExtensionKeyProperty",
        },
        none: {
            value: cdktn.booleanToHclTerraform(struct!.none),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        runtime_credentials: {
            value: cdktn.stringToHclTerraform(struct!.runtimeCredentials),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccProfileHttpPropertyToTerraform(struct?: CcProfile.HttpProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        authentication: ccProfileAuthenticationPropertyToTerraform(struct!.authentication),
    }
}


export function ccProfileHttpPropertyToHclTerraform(struct?: CcProfile.HttpProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        authentication: {
            value: ccProfileAuthenticationPropertyToHclTerraform(struct!.authentication),
            isBlock: true,
            type: "struct",
            storageClassType: "AuthenticationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccProfileInterfaceDefaultsPropertyToTerraform(struct?: CcProfile.InterfaceDefaultsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        http: ccProfileHttpPropertyToTerraform(struct!.http),
    }
}


export function ccProfileInterfaceDefaultsPropertyToHclTerraform(struct?: CcProfile.InterfaceDefaultsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        http: {
            value: ccProfileHttpPropertyToHclTerraform(struct!.http),
            isBlock: true,
            type: "struct",
            storageClassType: "HttpProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccProfileExtensionDefaultsPropertyToTerraform(struct?: CcProfile.ExtensionDefaultsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        execution_role: cdktn.stringToTerraform(struct!.executionRole),
        interface_defaults: ccProfileInterfaceDefaultsPropertyToTerraform(struct!.interfaceDefaults),
    }
}


export function ccProfileExtensionDefaultsPropertyToHclTerraform(struct?: CcProfile.ExtensionDefaultsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        execution_role: {
            value: cdktn.stringToHclTerraform(struct!.executionRole),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        interface_defaults: {
            value: ccProfileInterfaceDefaultsPropertyToHclTerraform(struct!.interfaceDefaults),
            isBlock: true,
            type: "struct",
            storageClassType: "InterfaceDefaultsProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccProfileTagsPropertyToTerraform(struct?: CcProfile.TagsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccProfileTagsPropertyToHclTerraform(struct?: CcProfile.TagsProperty | cdktn.IResolvable): any {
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


export namespace CcProfile {
export interface SecretKeyProperty {
    /**
    * The secret key value supplied inline.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile#literal CcProfile#literal}
    */
    readonly literal?: string;
    /**
    * The ARN of a Secrets Manager secret holding the secret key.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile#reference CcProfile#reference}
    */
    readonly reference?: string;
}
export class SecretKeyPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SecretKeyProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._literal !== undefined) {
            hasAnyValues = true;
            internalValueResult.literal = this._literal;
        }
        if (this._reference !== undefined) {
            hasAnyValues = true;
            internalValueResult.reference = this._reference;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SecretKeyProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._literal = undefined;
            this._reference = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._literal = value.literal;
            this._reference = value.reference;
        }
    }

    // literal - computed: true, optional: true, required: false
    private _literal?: string; 
    public get literal() {
        return this.getStringAttribute('literal');
    }
    public set literal(value: string) {
        this._literal = value;
    }
    public resetLiteral() {
        this._literal = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get literalInput() {
        return this._literal;
    }

    // reference - computed: true, optional: true, required: false
    private _reference?: string; 
    public get reference() {
        return this.getStringAttribute('reference');
    }
    public set reference(value: string) {
        this._reference = value;
    }
    public resetReference() {
        this._reference = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get referenceInput() {
        return this._reference;
    }
}
export interface ExtensionKeyProperty {
    /**
    * The secret key, supplied inline or by reference to a Secrets Manager secret. Omit it to have the service generate one.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile#secret_key CcProfile#secret_key}
    */
    readonly secretKey?: SecretKeyProperty;
}
export class ExtensionKeyPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ExtensionKeyProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._secretKey?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretKey = this._secretKey?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ExtensionKeyProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._secretKey.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._secretKey.internalValue = value.secretKey;
        }
    }

    // access_key_id - computed: true, optional: false, required: false
    public get accessKeyId() {
        return this.getStringAttribute('access_key_id');
    }

    // secret_key - computed: true, optional: true, required: false
    private _secretKey = new SecretKeyPropertyOutputReference(this, "secret_key");
    public get secretKey() {
        return this._secretKey;
    }
    public putSecretKey(value: SecretKeyProperty) {
        this._secretKey.internalValue = value;
    }
    public resetSecretKey() {
        this._secretKey.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretKeyInput() {
        return this._secretKey.internalValue;
    }
}
export interface AuthenticationProperty {
    /**
    * Clients sign their requests with SigV4 using a key the service issues for the interface.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile#extension_key CcProfile#extension_key}
    */
    readonly extensionKey?: ExtensionKeyProperty;
    /**
    * Whether clients may interact with the extension interface without authenticating.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile#none CcProfile#none}
    */
    readonly none?: boolean | cdktn.IResolvable;
    /**
    * Clients sign their requests with SigV4 using the AWS credentials the runtime holds.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile#runtime_credentials CcProfile#runtime_credentials}
    */
    readonly runtimeCredentials?: string;
}
export class AuthenticationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AuthenticationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._extensionKey?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.extensionKey = this._extensionKey?.internalValue;
        }
        if (this._none !== undefined) {
            hasAnyValues = true;
            internalValueResult.none = this._none;
        }
        if (this._runtimeCredentials !== undefined) {
            hasAnyValues = true;
            internalValueResult.runtimeCredentials = this._runtimeCredentials;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AuthenticationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._extensionKey.internalValue = undefined;
            this._none = undefined;
            this._runtimeCredentials = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._extensionKey.internalValue = value.extensionKey;
            this._none = value.none;
            this._runtimeCredentials = value.runtimeCredentials;
        }
    }

    // extension_key - computed: true, optional: true, required: false
    private _extensionKey = new ExtensionKeyPropertyOutputReference(this, "extension_key");
    public get extensionKey() {
        return this._extensionKey;
    }
    public putExtensionKey(value: ExtensionKeyProperty) {
        this._extensionKey.internalValue = value;
    }
    public resetExtensionKey() {
        this._extensionKey.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get extensionKeyInput() {
        return this._extensionKey.internalValue;
    }

    // none - computed: true, optional: true, required: false
    private _none?: boolean | cdktn.IResolvable; 
    public get none() {
        return this.getBooleanAttribute('none');
    }
    public set none(value: boolean | cdktn.IResolvable) {
        this._none = value;
    }
    public resetNone() {
        this._none = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get noneInput() {
        return this._none;
    }

    // runtime_credentials - computed: true, optional: true, required: false
    private _runtimeCredentials?: string; 
    public get runtimeCredentials() {
        return this.getStringAttribute('runtime_credentials');
    }
    public set runtimeCredentials(value: string) {
        this._runtimeCredentials = value;
    }
    public resetRuntimeCredentials() {
        this._runtimeCredentials = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get runtimeCredentialsInput() {
        return this._runtimeCredentials;
    }
}
export interface HttpProperty {
    /**
    * How clients authenticate to HTTP interfaces. When omitted, clients sign with the runtime's AWS credentials (RuntimeCredentials).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile#authentication CcProfile#authentication}
    */
    readonly authentication?: AuthenticationProperty;
}
export class HttpPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): HttpProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._authentication?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.authentication = this._authentication?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: HttpProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._authentication.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._authentication.internalValue = value.authentication;
        }
    }

    // authentication - computed: true, optional: true, required: false
    private _authentication = new AuthenticationPropertyOutputReference(this, "authentication");
    public get authentication() {
        return this._authentication;
    }
    public putAuthentication(value: AuthenticationProperty) {
        this._authentication.internalValue = value;
    }
    public resetAuthentication() {
        this._authentication.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get authenticationInput() {
        return this._authentication.internalValue;
    }
}
export interface InterfaceDefaultsProperty {
    /**
    * Defaults for HTTP interfaces.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile#http CcProfile#http}
    */
    readonly http?: HttpProperty;
}
export class InterfaceDefaultsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InterfaceDefaultsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._http?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.http = this._http?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InterfaceDefaultsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._http.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._http.internalValue = value.http;
        }
    }

    // http - computed: true, optional: true, required: false
    private _http = new HttpPropertyOutputReference(this, "http");
    public get http() {
        return this._http;
    }
    public putHttp(value: HttpProperty) {
        this._http.internalValue = value;
    }
    public resetHttp() {
        this._http.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get httpInput() {
        return this._http.internalValue;
    }
}
export interface ExtensionDefaultsProperty {
    /**
    * The IAM role an extension assumes when calling AWS services.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile#execution_role CcProfile#execution_role}
    */
    readonly executionRole?: string;
    /**
    * Defaults for the interfaces of the profile's entries, by interface type.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile#interface_defaults CcProfile#interface_defaults}
    */
    readonly interfaceDefaults?: InterfaceDefaultsProperty;
}
export class ExtensionDefaultsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ExtensionDefaultsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._executionRole !== undefined) {
            hasAnyValues = true;
            internalValueResult.executionRole = this._executionRole;
        }
        if (this._interfaceDefaults?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.interfaceDefaults = this._interfaceDefaults?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ExtensionDefaultsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._executionRole = undefined;
            this._interfaceDefaults.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._executionRole = value.executionRole;
            this._interfaceDefaults.internalValue = value.interfaceDefaults;
        }
    }

    // execution_role - computed: true, optional: true, required: false
    private _executionRole?: string; 
    public get executionRole() {
        return this.getStringAttribute('execution_role');
    }
    public set executionRole(value: string) {
        this._executionRole = value;
    }
    public resetExecutionRole() {
        this._executionRole = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get executionRoleInput() {
        return this._executionRole;
    }

    // interface_defaults - computed: true, optional: true, required: false
    private _interfaceDefaults = new InterfaceDefaultsPropertyOutputReference(this, "interface_defaults");
    public get interfaceDefaults() {
        return this._interfaceDefaults;
    }
    public putInterfaceDefaults(value: InterfaceDefaultsProperty) {
        this._interfaceDefaults.internalValue = value;
    }
    public resetInterfaceDefaults() {
        this._interfaceDefaults.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get interfaceDefaultsInput() {
        return this._interfaceDefaults.internalValue;
    }
}
export interface TagsProperty {
    /**
    * The key of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile#key CcProfile#key}
    */
    readonly key?: string;
    /**
    * The value of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/cloudextensions_profile#value CcProfile#value}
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

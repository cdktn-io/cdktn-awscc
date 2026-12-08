// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcCredentialProviderProps extends cdktn.TerraformMetaArguments {
    /**
    * Service-generated identifier of a credential provider pool. Opaque and stable for the life of
    * the pool. Accepted anywhere an operation takes a pool identifier, in place of the pool's ARN.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider_pool_identifier CcCredentialProvider#credential_provider_pool_identifier}
    */
    readonly credentialProviderPoolIdentifier: string;
    /**
    * The name of a credential provider. Must be unique among the providers that currently exist in
    * the same pool, and can be changed after creation with UpdateCredentialProvider. A deleted
    * provider's name becomes available for reuse.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#name CcCredentialProvider#name}
    */
    readonly name: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#provider_configuration_input CcCredentialProvider#provider_configuration_input}
    */
    readonly providerConfigurationInput: CcCredentialProvider.ProviderConfigurationInputProperty;
    /**
    * An array of key-value pairs to apply to this resource. You can specify up to 50 tags.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#tags CcCredentialProvider#tags}
    */
    readonly tags?: CcCredentialProvider.TagsProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider awscc_credentialbroker_credential_provider}
*/
export class CcCredentialProvider extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_credentialbroker_credential_provider";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcCredentialProvider resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcCredentialProvider to import
    * @param importFromId The id of the existing CcCredentialProvider that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcCredentialProvider to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_credentialbroker_credential_provider", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcCredentialProvider { return cfnRuntime.fromCfn(CcCredentialProvider, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider awscc_credentialbroker_credential_provider} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcCredentialProviderProps
    */
    public constructor(scope: Construct, id: string, config: CcCredentialProviderProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_credentialbroker_credential_provider',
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
    public _hydrate(config: CcCredentialProviderProps) {
        if (config.credentialProviderPoolIdentifier !== undefined) { this._credentialProviderPoolIdentifier = config.credentialProviderPoolIdentifier; }
        if (config.name !== undefined) { this._name = config.name; }
        if (config.providerConfigurationInput !== undefined) { this._providerConfigurationInput.internalValue = config.providerConfigurationInput; }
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

    // credential_provider_arn - computed: true, optional: false, required: false
    public get credentialProviderArn() {
        return this.getStringAttribute('credential_provider_arn');
    }

    // credential_provider_identifier - computed: true, optional: false, required: false
    public get credentialProviderIdentifier() {
        return this.getStringAttribute('credential_provider_identifier');
    }

    // credential_provider_pool_identifier - computed: false, optional: false, required: true
    private _credentialProviderPoolIdentifier?: string; 
    public get credentialProviderPoolIdentifier() {
        return this.getStringAttribute('credential_provider_pool_identifier');
    }
    public set credentialProviderPoolIdentifier(value: string) {
        this._credentialProviderPoolIdentifier = value;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderPoolIdentifierInput() {
        return this._credentialProviderPoolIdentifier;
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

    // provider_configuration - computed: true, optional: false, required: false
    private _providerConfiguration = new CcCredentialProvider.ProviderConfigurationPropertyOutputReference(this, "provider_configuration");
    public get providerConfiguration() {
        return this._providerConfiguration;
    }

    // provider_configuration_input - computed: false, optional: false, required: true
    private _providerConfigurationInput = new CcCredentialProvider.ProviderConfigurationInputPropertyOutputReference(this, "provider_configuration_input");
    public get providerConfigurationInput() {
        return this._providerConfigurationInput;
    }
    public putProviderConfigurationInput(value: CcCredentialProvider.ProviderConfigurationInputProperty) {
        this._providerConfigurationInput.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get providerConfigurationInputInput() {
        return this._providerConfigurationInput.internalValue;
    }

    // provider_type - computed: true, optional: false, required: false
    public get providerType() {
        return this.getStringAttribute('provider_type');
    }

    // status - computed: true, optional: false, required: false
    public get status() {
        return this.getStringAttribute('status');
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcCredentialProvider.TagsPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcCredentialProvider.TagsProperty[] | cdktn.IResolvable) {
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
            credential_provider_pool_identifier: cdktn.stringToTerraform(this._credentialProviderPoolIdentifier),
            name: cdktn.stringToTerraform(this._name),
            provider_configuration_input: ccCredentialProviderProviderConfigurationInputPropertyToTerraform(this._providerConfigurationInput.internalValue),
            tags: cdktn.listMapper(ccCredentialProviderTagsPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            credential_provider_pool_identifier: {
                value: cdktn.stringToHclTerraform(this._credentialProviderPoolIdentifier),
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
            provider_configuration_input: {
                value: ccCredentialProviderProviderConfigurationInputPropertyToHclTerraform(this._providerConfigurationInput.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcCredentialProvider.ProviderConfigurationInputProperty",
            },
            tags: {
                value: cdktn.listMapperHcl(ccCredentialProviderTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcCredentialProvider.TagsPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccCredentialProviderApiKeySecretOutputPropertyToTerraform(struct?: CcCredentialProvider.ApiKeySecretOutputProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderApiKeySecretOutputPropertyToHclTerraform(struct?: CcCredentialProvider.ApiKeySecretOutputProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationApiKeyConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationApiKeyConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationApiKeyConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationApiKeyConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManagedPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManagedProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManagedPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManagedProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderEncryptionConfigurationPropertyToTerraform(struct?: CcCredentialProvider.EncryptionConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderEncryptionConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.EncryptionConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderVendorConfigurationOutputPropertyToTerraform(struct?: CcCredentialProvider.VendorConfigurationOutputProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderVendorConfigurationOutputPropertyToHclTerraform(struct?: CcCredentialProvider.VendorConfigurationOutputProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationOauthConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationOauthConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderProviderConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCredentialProviderProviderConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCredentialProviderApiKeySecretReferencePropertyToTerraform(struct?: CcCredentialProvider.ApiKeySecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        json_key: cdktn.stringToTerraform(struct!.jsonKey),
        secret_id: cdktn.stringToTerraform(struct!.secretId),
    }
}


export function ccCredentialProviderApiKeySecretReferencePropertyToHclTerraform(struct?: CcCredentialProvider.ApiKeySecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        json_key: {
            value: cdktn.stringToHclTerraform(struct!.jsonKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_id: {
            value: cdktn.stringToHclTerraform(struct!.secretId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderApiKeySecretInputPropertyToTerraform(struct?: CcCredentialProvider.ApiKeySecretInputProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        api_key: cdktn.stringToTerraform(struct!.apiKey),
        api_key_secret_reference: ccCredentialProviderApiKeySecretReferencePropertyToTerraform(struct!.apiKeySecretReference),
    }
}


export function ccCredentialProviderApiKeySecretInputPropertyToHclTerraform(struct?: CcCredentialProvider.ApiKeySecretInputProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        api_key: {
            value: cdktn.stringToHclTerraform(struct!.apiKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        api_key_secret_reference: {
            value: ccCredentialProviderApiKeySecretReferencePropertyToHclTerraform(struct!.apiKeySecretReference),
            isBlock: true,
            type: "struct",
            storageClassType: "ApiKeySecretReferenceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputApiKeyConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputApiKeyConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        api_key_secret_input: ccCredentialProviderApiKeySecretInputPropertyToTerraform(struct!.apiKeySecretInput),
    }
}


export function ccCredentialProviderProviderConfigurationInputApiKeyConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputApiKeyConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        api_key_secret_input: {
            value: ccCredentialProviderApiKeySecretInputPropertyToHclTerraform(struct!.apiKeySecretInput),
            isBlock: true,
            type: "struct",
            storageClassType: "ApiKeySecretInputProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        kms_key_identifier: cdktn.stringToTerraform(struct!.kmsKeyIdentifier),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedProperty | cdktn.IResolvable): any {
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


export function ccCredentialProviderProviderEncryptionConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderEncryptionConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        customer_managed: ccCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedPropertyToTerraform(struct!.customerManaged),
        inherit_from_pool: cdktn.stringToTerraform(struct!.inheritFromPool),
    }
}


export function ccCredentialProviderProviderEncryptionConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderEncryptionConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        customer_managed: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedPropertyToHclTerraform(struct!.customerManaged),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedProperty",
        },
        inherit_from_pool: {
            value: cdktn.stringToHclTerraform(struct!.inheritFromPool),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        json_key: cdktn.stringToTerraform(struct!.jsonKey),
        secret_id: cdktn.stringToTerraform(struct!.secretId),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        json_key: {
            value: cdktn.stringToHclTerraform(struct!.jsonKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_id: {
            value: cdktn.stringToHclTerraform(struct!.secretId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_secret: cdktn.stringToTerraform(struct!.clientSecret),
        client_secret_reference: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct!.clientSecretReference),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_secret: {
            value: cdktn.stringToHclTerraform(struct!.clientSecret),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret_reference: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct!.clientSecretReference),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
        client_id: cdktn.stringToTerraform(struct!.clientId),
        client_secret: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct!.clientSecret),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_method: {
            value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_id: {
            value: cdktn.stringToHclTerraform(struct!.clientId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct!.clientSecret),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct!.clientAuthenticationConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct!.clientAuthenticationConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        json_key: cdktn.stringToTerraform(struct!.jsonKey),
        secret_id: cdktn.stringToTerraform(struct!.secretId),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        json_key: {
            value: cdktn.stringToHclTerraform(struct!.jsonKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_id: {
            value: cdktn.stringToHclTerraform(struct!.secretId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_secret: cdktn.stringToTerraform(struct!.clientSecret),
        client_secret_reference: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct!.clientSecretReference),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_secret: {
            value: cdktn.stringToHclTerraform(struct!.clientSecret),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret_reference: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct!.clientSecretReference),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
        client_id: cdktn.stringToTerraform(struct!.clientId),
        client_secret: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct!.clientSecret),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_method: {
            value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_id: {
            value: cdktn.stringToHclTerraform(struct!.clientId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct!.clientSecret),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        credential_provider: cdktn.stringToTerraform(struct!.credentialProvider),
        credential_provider_self: cdktn.stringToTerraform(struct!.credentialProviderSelf),
        iam_identity_center: cdktn.stringToTerraform(struct!.iamIdentityCenter),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        credential_provider: {
            value: cdktn.stringToHclTerraform(struct!.credentialProvider),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        credential_provider_self: {
            value: cdktn.stringToHclTerraform(struct!.credentialProviderSelf),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        iam_identity_center: {
            value: cdktn.stringToHclTerraform(struct!.iamIdentityCenter),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        actor_token_content: cdktn.stringToTerraform(struct!.actorTokenContent),
        actor_token_scopes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.actorTokenScopes),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        actor_token_content: {
            value: cdktn.stringToHclTerraform(struct!.actorTokenContent),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        actor_token_scopes: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.actorTokenScopes),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        json_key: cdktn.stringToTerraform(struct!.jsonKey),
        secret_id: cdktn.stringToTerraform(struct!.secretId),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        json_key: {
            value: cdktn.stringToHclTerraform(struct!.jsonKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_id: {
            value: cdktn.stringToHclTerraform(struct!.secretId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_secret: cdktn.stringToTerraform(struct!.clientSecret),
        client_secret_reference: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct!.clientSecretReference),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_secret: {
            value: cdktn.stringToHclTerraform(struct!.clientSecret),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret_reference: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct!.clientSecretReference),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
        client_id: cdktn.stringToTerraform(struct!.clientId),
        client_secret: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct!.clientSecret),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_method: {
            value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_id: {
            value: cdktn.stringToHclTerraform(struct!.clientId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct!.clientSecret),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        no_client: cdktn.stringToTerraform(struct!.noClient),
        requester_client_authentication_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToTerraform(struct!.requesterClientAuthenticationConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        no_client: {
            value: cdktn.stringToHclTerraform(struct!.noClient),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        requester_client_authentication_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToHclTerraform(struct!.requesterClientAuthenticationConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        subject_token_source: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToTerraform(struct!.subjectTokenSource),
        token_exchange_actor_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToTerraform(struct!.tokenExchangeActorConfiguration),
        token_exchange_requester_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToTerraform(struct!.tokenExchangeRequesterConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        subject_token_source: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToHclTerraform(struct!.subjectTokenSource),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty",
        },
        token_exchange_actor_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToHclTerraform(struct!.tokenExchangeActorConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty",
        },
        token_exchange_requester_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToHclTerraform(struct!.tokenExchangeRequesterConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct!.clientAuthenticationConfiguration),
        cognito_region: cdktn.stringToTerraform(struct!.cognitoRegion),
        on_behalf_of_token_exchange_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
        user_pool_id: cdktn.stringToTerraform(struct!.userPoolId),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct!.clientAuthenticationConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationProperty",
        },
        cognito_region: {
            value: cdktn.stringToHclTerraform(struct!.cognitoRegion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        on_behalf_of_token_exchange_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToHclTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationProperty",
        },
        user_pool_id: {
            value: cdktn.stringToHclTerraform(struct!.userPoolId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        json_key: cdktn.stringToTerraform(struct!.jsonKey),
        secret_id: cdktn.stringToTerraform(struct!.secretId),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        json_key: {
            value: cdktn.stringToHclTerraform(struct!.jsonKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_id: {
            value: cdktn.stringToHclTerraform(struct!.secretId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_secret: cdktn.stringToTerraform(struct!.clientSecret),
        client_secret_reference: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct!.clientSecretReference),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_secret: {
            value: cdktn.stringToHclTerraform(struct!.clientSecret),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret_reference: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct!.clientSecretReference),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
        client_id: cdktn.stringToTerraform(struct!.clientId),
        client_secret: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct!.clientSecret),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_method: {
            value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_id: {
            value: cdktn.stringToHclTerraform(struct!.clientId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct!.clientSecret),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        authorization_endpoint: cdktn.stringToTerraform(struct!.authorizationEndpoint),
        issuer: cdktn.stringToTerraform(struct!.issuer),
        token_endpoint: cdktn.stringToTerraform(struct!.tokenEndpoint),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        authorization_endpoint: {
            value: cdktn.stringToHclTerraform(struct!.authorizationEndpoint),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        issuer: {
            value: cdktn.stringToHclTerraform(struct!.issuer),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        token_endpoint: {
            value: cdktn.stringToHclTerraform(struct!.tokenEndpoint),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        authorization_server_metadata: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToTerraform(struct!.authorizationServerMetadata),
        discovery_url: cdktn.stringToTerraform(struct!.discoveryUrl),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        authorization_server_metadata: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyToHclTerraform(struct!.authorizationServerMetadata),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataProperty",
        },
        discovery_url: {
            value: cdktn.stringToHclTerraform(struct!.discoveryUrl),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        credential_provider: cdktn.stringToTerraform(struct!.credentialProvider),
        credential_provider_self: cdktn.stringToTerraform(struct!.credentialProviderSelf),
        iam_identity_center: cdktn.stringToTerraform(struct!.iamIdentityCenter),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        credential_provider: {
            value: cdktn.stringToHclTerraform(struct!.credentialProvider),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        credential_provider_self: {
            value: cdktn.stringToHclTerraform(struct!.credentialProviderSelf),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        iam_identity_center: {
            value: cdktn.stringToHclTerraform(struct!.iamIdentityCenter),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        actor_token_content: cdktn.stringToTerraform(struct!.actorTokenContent),
        actor_token_scopes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.actorTokenScopes),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        actor_token_content: {
            value: cdktn.stringToHclTerraform(struct!.actorTokenContent),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        actor_token_scopes: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.actorTokenScopes),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        json_key: cdktn.stringToTerraform(struct!.jsonKey),
        secret_id: cdktn.stringToTerraform(struct!.secretId),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        json_key: {
            value: cdktn.stringToHclTerraform(struct!.jsonKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_id: {
            value: cdktn.stringToHclTerraform(struct!.secretId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_secret: cdktn.stringToTerraform(struct!.clientSecret),
        client_secret_reference: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct!.clientSecretReference),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_secret: {
            value: cdktn.stringToHclTerraform(struct!.clientSecret),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret_reference: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct!.clientSecretReference),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
        client_id: cdktn.stringToTerraform(struct!.clientId),
        client_secret: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct!.clientSecret),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_method: {
            value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_id: {
            value: cdktn.stringToHclTerraform(struct!.clientId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct!.clientSecret),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        no_client: cdktn.stringToTerraform(struct!.noClient),
        requester_client_authentication_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToTerraform(struct!.requesterClientAuthenticationConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        no_client: {
            value: cdktn.stringToHclTerraform(struct!.noClient),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        requester_client_authentication_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToHclTerraform(struct!.requesterClientAuthenticationConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        subject_token_source: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToTerraform(struct!.subjectTokenSource),
        token_exchange_actor_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToTerraform(struct!.tokenExchangeActorConfiguration),
        token_exchange_requester_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToTerraform(struct!.tokenExchangeRequesterConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        subject_token_source: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToHclTerraform(struct!.subjectTokenSource),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty",
        },
        token_exchange_actor_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToHclTerraform(struct!.tokenExchangeActorConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty",
        },
        token_exchange_requester_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToHclTerraform(struct!.tokenExchangeRequesterConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct!.clientAuthenticationConfiguration),
        oauth_discovery: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryPropertyToTerraform(struct!.oauthDiscovery),
        on_behalf_of_token_exchange_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct!.clientAuthenticationConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationProperty",
        },
        oauth_discovery: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryPropertyToHclTerraform(struct!.oauthDiscovery),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryProperty",
        },
        on_behalf_of_token_exchange_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToHclTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        json_key: cdktn.stringToTerraform(struct!.jsonKey),
        secret_id: cdktn.stringToTerraform(struct!.secretId),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        json_key: {
            value: cdktn.stringToHclTerraform(struct!.jsonKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_id: {
            value: cdktn.stringToHclTerraform(struct!.secretId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_secret: cdktn.stringToTerraform(struct!.clientSecret),
        client_secret_reference: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct!.clientSecretReference),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_secret: {
            value: cdktn.stringToHclTerraform(struct!.clientSecret),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret_reference: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct!.clientSecretReference),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
        client_id: cdktn.stringToTerraform(struct!.clientId),
        client_secret: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct!.clientSecret),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_method: {
            value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_id: {
            value: cdktn.stringToHclTerraform(struct!.clientId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct!.clientSecret),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct!.clientAuthenticationConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct!.clientAuthenticationConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        json_key: cdktn.stringToTerraform(struct!.jsonKey),
        secret_id: cdktn.stringToTerraform(struct!.secretId),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        json_key: {
            value: cdktn.stringToHclTerraform(struct!.jsonKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_id: {
            value: cdktn.stringToHclTerraform(struct!.secretId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_secret: cdktn.stringToTerraform(struct!.clientSecret),
        client_secret_reference: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct!.clientSecretReference),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_secret: {
            value: cdktn.stringToHclTerraform(struct!.clientSecret),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret_reference: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct!.clientSecretReference),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
        client_id: cdktn.stringToTerraform(struct!.clientId),
        client_secret: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct!.clientSecret),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_method: {
            value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_id: {
            value: cdktn.stringToHclTerraform(struct!.clientId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct!.clientSecret),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct!.clientAuthenticationConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct!.clientAuthenticationConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        json_key: cdktn.stringToTerraform(struct!.jsonKey),
        secret_id: cdktn.stringToTerraform(struct!.secretId),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        json_key: {
            value: cdktn.stringToHclTerraform(struct!.jsonKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_id: {
            value: cdktn.stringToHclTerraform(struct!.secretId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_secret: cdktn.stringToTerraform(struct!.clientSecret),
        client_secret_reference: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct!.clientSecretReference),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_secret: {
            value: cdktn.stringToHclTerraform(struct!.clientSecret),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret_reference: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct!.clientSecretReference),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
        client_id: cdktn.stringToTerraform(struct!.clientId),
        client_secret: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct!.clientSecret),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_method: {
            value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_id: {
            value: cdktn.stringToHclTerraform(struct!.clientId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct!.clientSecret),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct!.clientAuthenticationConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct!.clientAuthenticationConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        json_key: cdktn.stringToTerraform(struct!.jsonKey),
        secret_id: cdktn.stringToTerraform(struct!.secretId),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        json_key: {
            value: cdktn.stringToHclTerraform(struct!.jsonKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_id: {
            value: cdktn.stringToHclTerraform(struct!.secretId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_secret: cdktn.stringToTerraform(struct!.clientSecret),
        client_secret_reference: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct!.clientSecretReference),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_secret: {
            value: cdktn.stringToHclTerraform(struct!.clientSecret),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret_reference: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct!.clientSecretReference),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
        client_id: cdktn.stringToTerraform(struct!.clientId),
        client_secret: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct!.clientSecret),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_method: {
            value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_id: {
            value: cdktn.stringToHclTerraform(struct!.clientId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct!.clientSecret),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        credential_provider: cdktn.stringToTerraform(struct!.credentialProvider),
        credential_provider_self: cdktn.stringToTerraform(struct!.credentialProviderSelf),
        iam_identity_center: cdktn.stringToTerraform(struct!.iamIdentityCenter),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        credential_provider: {
            value: cdktn.stringToHclTerraform(struct!.credentialProvider),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        credential_provider_self: {
            value: cdktn.stringToHclTerraform(struct!.credentialProviderSelf),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        iam_identity_center: {
            value: cdktn.stringToHclTerraform(struct!.iamIdentityCenter),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        actor_token_content: cdktn.stringToTerraform(struct!.actorTokenContent),
        actor_token_scopes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.actorTokenScopes),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        actor_token_content: {
            value: cdktn.stringToHclTerraform(struct!.actorTokenContent),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        actor_token_scopes: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.actorTokenScopes),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        json_key: cdktn.stringToTerraform(struct!.jsonKey),
        secret_id: cdktn.stringToTerraform(struct!.secretId),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        json_key: {
            value: cdktn.stringToHclTerraform(struct!.jsonKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_id: {
            value: cdktn.stringToHclTerraform(struct!.secretId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_secret: cdktn.stringToTerraform(struct!.clientSecret),
        client_secret_reference: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct!.clientSecretReference),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_secret: {
            value: cdktn.stringToHclTerraform(struct!.clientSecret),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret_reference: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct!.clientSecretReference),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
        client_id: cdktn.stringToTerraform(struct!.clientId),
        client_secret: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct!.clientSecret),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_method: {
            value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_id: {
            value: cdktn.stringToHclTerraform(struct!.clientId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct!.clientSecret),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        no_client: cdktn.stringToTerraform(struct!.noClient),
        requester_client_authentication_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToTerraform(struct!.requesterClientAuthenticationConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        no_client: {
            value: cdktn.stringToHclTerraform(struct!.noClient),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        requester_client_authentication_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToHclTerraform(struct!.requesterClientAuthenticationConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        subject_token_source: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToTerraform(struct!.subjectTokenSource),
        token_exchange_actor_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToTerraform(struct!.tokenExchangeActorConfiguration),
        token_exchange_requester_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToTerraform(struct!.tokenExchangeRequesterConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        subject_token_source: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToHclTerraform(struct!.subjectTokenSource),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty",
        },
        token_exchange_actor_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToHclTerraform(struct!.tokenExchangeActorConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty",
        },
        token_exchange_requester_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToHclTerraform(struct!.tokenExchangeRequesterConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct!.clientAuthenticationConfiguration),
        on_behalf_of_token_exchange_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
        tenant_id: cdktn.stringToTerraform(struct!.tenantId),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct!.clientAuthenticationConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationProperty",
        },
        on_behalf_of_token_exchange_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToHclTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationProperty",
        },
        tenant_id: {
            value: cdktn.stringToHclTerraform(struct!.tenantId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        json_key: cdktn.stringToTerraform(struct!.jsonKey),
        secret_id: cdktn.stringToTerraform(struct!.secretId),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        json_key: {
            value: cdktn.stringToHclTerraform(struct!.jsonKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_id: {
            value: cdktn.stringToHclTerraform(struct!.secretId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_secret: cdktn.stringToTerraform(struct!.clientSecret),
        client_secret_reference: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct!.clientSecretReference),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_secret: {
            value: cdktn.stringToHclTerraform(struct!.clientSecret),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret_reference: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct!.clientSecretReference),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
        client_id: cdktn.stringToTerraform(struct!.clientId),
        client_secret: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct!.clientSecret),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_method: {
            value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_id: {
            value: cdktn.stringToHclTerraform(struct!.clientId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct!.clientSecret),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        credential_provider: cdktn.stringToTerraform(struct!.credentialProvider),
        credential_provider_self: cdktn.stringToTerraform(struct!.credentialProviderSelf),
        iam_identity_center: cdktn.stringToTerraform(struct!.iamIdentityCenter),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        credential_provider: {
            value: cdktn.stringToHclTerraform(struct!.credentialProvider),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        credential_provider_self: {
            value: cdktn.stringToHclTerraform(struct!.credentialProviderSelf),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        iam_identity_center: {
            value: cdktn.stringToHclTerraform(struct!.iamIdentityCenter),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        actor_token_content: cdktn.stringToTerraform(struct!.actorTokenContent),
        actor_token_scopes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.actorTokenScopes),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        actor_token_content: {
            value: cdktn.stringToHclTerraform(struct!.actorTokenContent),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        actor_token_scopes: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.actorTokenScopes),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        json_key: cdktn.stringToTerraform(struct!.jsonKey),
        secret_id: cdktn.stringToTerraform(struct!.secretId),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        json_key: {
            value: cdktn.stringToHclTerraform(struct!.jsonKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_id: {
            value: cdktn.stringToHclTerraform(struct!.secretId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_secret: cdktn.stringToTerraform(struct!.clientSecret),
        client_secret_reference: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct!.clientSecretReference),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_secret: {
            value: cdktn.stringToHclTerraform(struct!.clientSecret),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret_reference: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct!.clientSecretReference),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
        client_id: cdktn.stringToTerraform(struct!.clientId),
        client_secret: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct!.clientSecret),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_method: {
            value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_id: {
            value: cdktn.stringToHclTerraform(struct!.clientId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct!.clientSecret),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        no_client: cdktn.stringToTerraform(struct!.noClient),
        requester_client_authentication_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToTerraform(struct!.requesterClientAuthenticationConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        no_client: {
            value: cdktn.stringToHclTerraform(struct!.noClient),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        requester_client_authentication_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToHclTerraform(struct!.requesterClientAuthenticationConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        subject_token_source: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToTerraform(struct!.subjectTokenSource),
        token_exchange_actor_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToTerraform(struct!.tokenExchangeActorConfiguration),
        token_exchange_requester_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToTerraform(struct!.tokenExchangeRequesterConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        subject_token_source: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToHclTerraform(struct!.subjectTokenSource),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty",
        },
        token_exchange_actor_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToHclTerraform(struct!.tokenExchangeActorConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty",
        },
        token_exchange_requester_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToHclTerraform(struct!.tokenExchangeRequesterConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct!.clientAuthenticationConfiguration),
        okta_domain: cdktn.stringToTerraform(struct!.oktaDomain),
        on_behalf_of_token_exchange_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct!.clientAuthenticationConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationProperty",
        },
        okta_domain: {
            value: cdktn.stringToHclTerraform(struct!.oktaDomain),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        on_behalf_of_token_exchange_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToHclTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        json_key: cdktn.stringToTerraform(struct!.jsonKey),
        secret_id: cdktn.stringToTerraform(struct!.secretId),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        json_key: {
            value: cdktn.stringToHclTerraform(struct!.jsonKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_id: {
            value: cdktn.stringToHclTerraform(struct!.secretId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_secret: cdktn.stringToTerraform(struct!.clientSecret),
        client_secret_reference: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct!.clientSecretReference),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_secret: {
            value: cdktn.stringToHclTerraform(struct!.clientSecret),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret_reference: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct!.clientSecretReference),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
        client_id: cdktn.stringToTerraform(struct!.clientId),
        client_secret: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct!.clientSecret),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_method: {
            value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_id: {
            value: cdktn.stringToHclTerraform(struct!.clientId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct!.clientSecret),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        credential_provider: cdktn.stringToTerraform(struct!.credentialProvider),
        credential_provider_self: cdktn.stringToTerraform(struct!.credentialProviderSelf),
        iam_identity_center: cdktn.stringToTerraform(struct!.iamIdentityCenter),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        credential_provider: {
            value: cdktn.stringToHclTerraform(struct!.credentialProvider),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        credential_provider_self: {
            value: cdktn.stringToHclTerraform(struct!.credentialProviderSelf),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        iam_identity_center: {
            value: cdktn.stringToHclTerraform(struct!.iamIdentityCenter),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        actor_token_content: cdktn.stringToTerraform(struct!.actorTokenContent),
        actor_token_scopes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.actorTokenScopes),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        actor_token_content: {
            value: cdktn.stringToHclTerraform(struct!.actorTokenContent),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        actor_token_scopes: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.actorTokenScopes),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        json_key: cdktn.stringToTerraform(struct!.jsonKey),
        secret_id: cdktn.stringToTerraform(struct!.secretId),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        json_key: {
            value: cdktn.stringToHclTerraform(struct!.jsonKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_id: {
            value: cdktn.stringToHclTerraform(struct!.secretId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_secret: cdktn.stringToTerraform(struct!.clientSecret),
        client_secret_reference: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct!.clientSecretReference),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_secret: {
            value: cdktn.stringToHclTerraform(struct!.clientSecret),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret_reference: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct!.clientSecretReference),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
        client_id: cdktn.stringToTerraform(struct!.clientId),
        client_secret: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct!.clientSecret),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_method: {
            value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_id: {
            value: cdktn.stringToHclTerraform(struct!.clientId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct!.clientSecret),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        no_client: cdktn.stringToTerraform(struct!.noClient),
        requester_client_authentication_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToTerraform(struct!.requesterClientAuthenticationConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        no_client: {
            value: cdktn.stringToHclTerraform(struct!.noClient),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        requester_client_authentication_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyToHclTerraform(struct!.requesterClientAuthenticationConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        subject_token_source: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToTerraform(struct!.subjectTokenSource),
        token_exchange_actor_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToTerraform(struct!.tokenExchangeActorConfiguration),
        token_exchange_requester_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToTerraform(struct!.tokenExchangeRequesterConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        subject_token_source: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyToHclTerraform(struct!.subjectTokenSource),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty",
        },
        token_exchange_actor_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyToHclTerraform(struct!.tokenExchangeActorConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty",
        },
        token_exchange_requester_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyToHclTerraform(struct!.tokenExchangeRequesterConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct!.clientAuthenticationConfiguration),
        instance_url: cdktn.stringToTerraform(struct!.instanceUrl),
        on_behalf_of_token_exchange_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct!.clientAuthenticationConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationProperty",
        },
        instance_url: {
            value: cdktn.stringToHclTerraform(struct!.instanceUrl),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        on_behalf_of_token_exchange_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationPropertyToHclTerraform(struct!.onBehalfOfTokenExchangeConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        json_key: cdktn.stringToTerraform(struct!.jsonKey),
        secret_id: cdktn.stringToTerraform(struct!.secretId),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        json_key: {
            value: cdktn.stringToHclTerraform(struct!.jsonKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_id: {
            value: cdktn.stringToHclTerraform(struct!.secretId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_secret: cdktn.stringToTerraform(struct!.clientSecret),
        client_secret_reference: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToTerraform(struct!.clientSecretReference),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_secret: {
            value: cdktn.stringToHclTerraform(struct!.clientSecret),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret_reference: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyToHclTerraform(struct!.clientSecretReference),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_method: cdktn.stringToTerraform(struct!.clientAuthenticationMethod),
        client_id: cdktn.stringToTerraform(struct!.clientId),
        client_secret: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretPropertyToTerraform(struct!.clientSecret),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_method: {
            value: cdktn.stringToHclTerraform(struct!.clientAuthenticationMethod),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_id: {
            value: cdktn.stringToHclTerraform(struct!.clientId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        client_secret: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretPropertyToHclTerraform(struct!.clientSecret),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_authentication_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationPropertyToTerraform(struct!.clientAuthenticationConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_authentication_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationPropertyToHclTerraform(struct!.clientAuthenticationConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderVendorConfigurationInputPropertyToTerraform(struct?: CcCredentialProvider.VendorConfigurationInputProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        atlassian_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationPropertyToTerraform(struct!.atlassianConfiguration),
        cognito_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationPropertyToTerraform(struct!.cognitoConfiguration),
        custom_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationPropertyToTerraform(struct!.customConfiguration),
        github_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationPropertyToTerraform(struct!.githubConfiguration),
        google_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationPropertyToTerraform(struct!.googleConfiguration),
        linkedin_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationPropertyToTerraform(struct!.linkedinConfiguration),
        microsoft_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationPropertyToTerraform(struct!.microsoftConfiguration),
        okta_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationPropertyToTerraform(struct!.oktaConfiguration),
        salesforce_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationPropertyToTerraform(struct!.salesforceConfiguration),
        slack_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationPropertyToTerraform(struct!.slackConfiguration),
    }
}


export function ccCredentialProviderVendorConfigurationInputPropertyToHclTerraform(struct?: CcCredentialProvider.VendorConfigurationInputProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        atlassian_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationPropertyToHclTerraform(struct!.atlassianConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationProperty",
        },
        cognito_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationPropertyToHclTerraform(struct!.cognitoConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationProperty",
        },
        custom_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationPropertyToHclTerraform(struct!.customConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationProperty",
        },
        github_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationPropertyToHclTerraform(struct!.githubConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationProperty",
        },
        google_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationPropertyToHclTerraform(struct!.googleConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationProperty",
        },
        linkedin_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationPropertyToHclTerraform(struct!.linkedinConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationProperty",
        },
        microsoft_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationPropertyToHclTerraform(struct!.microsoftConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationProperty",
        },
        okta_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationPropertyToHclTerraform(struct!.oktaConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationProperty",
        },
        salesforce_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationPropertyToHclTerraform(struct!.salesforceConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationProperty",
        },
        slack_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationPropertyToHclTerraform(struct!.slackConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        allowed_grant_types: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.allowedGrantTypes),
        allowed_session_binding_urls: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.allowedSessionBindingUrls),
        provider_encryption_configuration: ccCredentialProviderProviderEncryptionConfigurationPropertyToTerraform(struct!.providerEncryptionConfiguration),
        vendor_configuration_input: ccCredentialProviderVendorConfigurationInputPropertyToTerraform(struct!.vendorConfigurationInput),
    }
}


export function ccCredentialProviderProviderConfigurationInputOauthConfigurationPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputOauthConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        allowed_grant_types: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.allowedGrantTypes),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
        allowed_session_binding_urls: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.allowedSessionBindingUrls),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
        provider_encryption_configuration: {
            value: ccCredentialProviderProviderEncryptionConfigurationPropertyToHclTerraform(struct!.providerEncryptionConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderEncryptionConfigurationProperty",
        },
        vendor_configuration_input: {
            value: ccCredentialProviderVendorConfigurationInputPropertyToHclTerraform(struct!.vendorConfigurationInput),
            isBlock: true,
            type: "struct",
            storageClassType: "VendorConfigurationInputProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderProviderConfigurationInputPropertyToTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        api_key_configuration: ccCredentialProviderProviderConfigurationInputApiKeyConfigurationPropertyToTerraform(struct!.apiKeyConfiguration),
        oauth_configuration: ccCredentialProviderProviderConfigurationInputOauthConfigurationPropertyToTerraform(struct!.oauthConfiguration),
    }
}


export function ccCredentialProviderProviderConfigurationInputPropertyToHclTerraform(struct?: CcCredentialProvider.ProviderConfigurationInputProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        api_key_configuration: {
            value: ccCredentialProviderProviderConfigurationInputApiKeyConfigurationPropertyToHclTerraform(struct!.apiKeyConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputApiKeyConfigurationProperty",
        },
        oauth_configuration: {
            value: ccCredentialProviderProviderConfigurationInputOauthConfigurationPropertyToHclTerraform(struct!.oauthConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "ProviderConfigurationInputOauthConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCredentialProviderTagsPropertyToTerraform(struct?: CcCredentialProvider.TagsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccCredentialProviderTagsPropertyToHclTerraform(struct?: CcCredentialProvider.TagsProperty | cdktn.IResolvable): any {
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


export namespace CcCredentialProvider {
export interface ApiKeySecretOutputProperty {
}
export class ApiKeySecretOutputPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ApiKeySecretOutputProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ApiKeySecretOutputProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // api_key_secret_arn - computed: true, optional: false, required: false
    public get apiKeySecretArn() {
        return this.getStringAttribute('api_key_secret_arn');
    }

    // api_key_secret_json_key - computed: true, optional: false, required: false
    public get apiKeySecretJsonKey() {
        return this.getStringAttribute('api_key_secret_json_key');
    }

    // api_key_secret_source - computed: true, optional: false, required: false
    public get apiKeySecretSource() {
        return this.getStringAttribute('api_key_secret_source');
    }
}
export interface ProviderConfigurationApiKeyConfigurationProperty {
}
export class ProviderConfigurationApiKeyConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationApiKeyConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationApiKeyConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // api_key_secret_output - computed: true, optional: false, required: false
    private _apiKeySecretOutput = new ApiKeySecretOutputPropertyOutputReference(this, "api_key_secret_output");
    public get apiKeySecretOutput() {
        return this._apiKeySecretOutput;
    }
}
export interface ProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManagedProperty {
}
export class ProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManagedPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManagedProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManagedProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // kms_key_identifier - computed: true, optional: false, required: false
    public get kmsKeyIdentifier() {
        return this.getStringAttribute('kms_key_identifier');
    }
}
export interface EncryptionConfigurationProperty {
}
export class EncryptionConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): EncryptionConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: EncryptionConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // customer_managed - computed: true, optional: false, required: false
    private _customerManaged = new ProviderConfigurationOauthConfigurationEncryptionConfigurationCustomerManagedPropertyOutputReference(this, "customer_managed");
    public get customerManaged() {
        return this._customerManaged;
    }

    // service_managed - computed: true, optional: false, required: false
    public get serviceManaged() {
        return this.getStringAttribute('service_managed');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_method - computed: true, optional: false, required: false
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }

    // client_id - computed: true, optional: false, required: false
    public get clientId() {
        return this.getStringAttribute('client_id');
    }

    // client_secret_arn - computed: true, optional: false, required: false
    public get clientSecretArn() {
        return this.getStringAttribute('client_secret_arn');
    }

    // client_secret_json_key - computed: true, optional: false, required: false
    public get clientSecretJsonKey() {
        return this.getStringAttribute('client_secret_json_key');
    }

    // client_secret_source - computed: true, optional: false, required: false
    public get clientSecretSource() {
        return this.getStringAttribute('client_secret_source');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadataProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_endpoint - computed: true, optional: false, required: false
    public get authorizationEndpoint() {
        return this.getStringAttribute('authorization_endpoint');
    }

    // issuer - computed: true, optional: false, required: false
    public get issuer() {
        return this.getStringAttribute('issuer');
    }

    // token_endpoint - computed: true, optional: false, required: false
    public get tokenEndpoint() {
        return this.getStringAttribute('token_endpoint');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_server_metadata - computed: true, optional: false, required: false
    private _authorizationServerMetadata = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference(this, "authorization_server_metadata");
    public get authorizationServerMetadata() {
        return this._authorizationServerMetadata;
    }

    // discovery_url - computed: true, optional: false, required: false
    public get discoveryUrl() {
        return this.getStringAttribute('discovery_url');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_configuration - computed: true, optional: false, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }

    // oauth_discovery - computed: true, optional: false, required: false
    private _oauthDiscovery = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationOauthDiscoveryPropertyOutputReference(this, "oauth_discovery");
    public get oauthDiscovery() {
        return this._oauthDiscovery;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_method - computed: true, optional: false, required: false
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }

    // client_id - computed: true, optional: false, required: false
    public get clientId() {
        return this.getStringAttribute('client_id');
    }

    // client_secret_arn - computed: true, optional: false, required: false
    public get clientSecretArn() {
        return this.getStringAttribute('client_secret_arn');
    }

    // client_secret_json_key - computed: true, optional: false, required: false
    public get clientSecretJsonKey() {
        return this.getStringAttribute('client_secret_json_key');
    }

    // client_secret_source - computed: true, optional: false, required: false
    public get clientSecretSource() {
        return this.getStringAttribute('client_secret_source');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadataProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_endpoint - computed: true, optional: false, required: false
    public get authorizationEndpoint() {
        return this.getStringAttribute('authorization_endpoint');
    }

    // issuer - computed: true, optional: false, required: false
    public get issuer() {
        return this.getStringAttribute('issuer');
    }

    // token_endpoint - computed: true, optional: false, required: false
    public get tokenEndpoint() {
        return this.getStringAttribute('token_endpoint');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_server_metadata - computed: true, optional: false, required: false
    private _authorizationServerMetadata = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference(this, "authorization_server_metadata");
    public get authorizationServerMetadata() {
        return this._authorizationServerMetadata;
    }

    // discovery_url - computed: true, optional: false, required: false
    public get discoveryUrl() {
        return this.getStringAttribute('discovery_url');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // credential_provider - computed: true, optional: false, required: false
    public get credentialProvider() {
        return this.getStringAttribute('credential_provider');
    }

    // credential_provider_self - computed: true, optional: false, required: false
    public get credentialProviderSelf() {
        return this.getStringAttribute('credential_provider_self');
    }

    // iam_identity_center - computed: true, optional: false, required: false
    public get iamIdentityCenter() {
        return this.getStringAttribute('iam_identity_center');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // actor_token_content - computed: true, optional: false, required: false
    public get actorTokenContent() {
        return this.getStringAttribute('actor_token_content');
    }

    // actor_token_scopes - computed: true, optional: false, required: false
    public get actorTokenScopes() {
        return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_method - computed: true, optional: false, required: false
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }

    // client_id - computed: true, optional: false, required: false
    public get clientId() {
        return this.getStringAttribute('client_id');
    }

    // client_secret_arn - computed: true, optional: false, required: false
    public get clientSecretArn() {
        return this.getStringAttribute('client_secret_arn');
    }

    // client_secret_json_key - computed: true, optional: false, required: false
    public get clientSecretJsonKey() {
        return this.getStringAttribute('client_secret_json_key');
    }

    // client_secret_source - computed: true, optional: false, required: false
    public get clientSecretSource() {
        return this.getStringAttribute('client_secret_source');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // no_client - computed: true, optional: false, required: false
    public get noClient() {
        return this.getStringAttribute('no_client');
    }

    // requester_client_authentication_configuration - computed: true, optional: false, required: false
    private _requesterClientAuthenticationConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference(this, "requester_client_authentication_configuration");
    public get requesterClientAuthenticationConfiguration() {
        return this._requesterClientAuthenticationConfiguration;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // subject_token_source - computed: true, optional: false, required: false
    private _subjectTokenSource = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference(this, "subject_token_source");
    public get subjectTokenSource() {
        return this._subjectTokenSource;
    }

    // token_exchange_actor_configuration - computed: true, optional: false, required: false
    private _tokenExchangeActorConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference(this, "token_exchange_actor_configuration");
    public get tokenExchangeActorConfiguration() {
        return this._tokenExchangeActorConfiguration;
    }

    // token_exchange_requester_configuration - computed: true, optional: false, required: false
    private _tokenExchangeRequesterConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference(this, "token_exchange_requester_configuration");
    public get tokenExchangeRequesterConfiguration() {
        return this._tokenExchangeRequesterConfiguration;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_configuration - computed: true, optional: false, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }

    // oauth_discovery - computed: true, optional: false, required: false
    private _oauthDiscovery = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOauthDiscoveryPropertyOutputReference(this, "oauth_discovery");
    public get oauthDiscovery() {
        return this._oauthDiscovery;
    }

    // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
    private _onBehalfOfTokenExchangeConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference(this, "on_behalf_of_token_exchange_configuration");
    public get onBehalfOfTokenExchangeConfiguration() {
        return this._onBehalfOfTokenExchangeConfiguration;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_method - computed: true, optional: false, required: false
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }

    // client_id - computed: true, optional: false, required: false
    public get clientId() {
        return this.getStringAttribute('client_id');
    }

    // client_secret_arn - computed: true, optional: false, required: false
    public get clientSecretArn() {
        return this.getStringAttribute('client_secret_arn');
    }

    // client_secret_json_key - computed: true, optional: false, required: false
    public get clientSecretJsonKey() {
        return this.getStringAttribute('client_secret_json_key');
    }

    // client_secret_source - computed: true, optional: false, required: false
    public get clientSecretSource() {
        return this.getStringAttribute('client_secret_source');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_endpoint - computed: true, optional: false, required: false
    public get authorizationEndpoint() {
        return this.getStringAttribute('authorization_endpoint');
    }

    // issuer - computed: true, optional: false, required: false
    public get issuer() {
        return this.getStringAttribute('issuer');
    }

    // token_endpoint - computed: true, optional: false, required: false
    public get tokenEndpoint() {
        return this.getStringAttribute('token_endpoint');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_server_metadata - computed: true, optional: false, required: false
    private _authorizationServerMetadata = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference(this, "authorization_server_metadata");
    public get authorizationServerMetadata() {
        return this._authorizationServerMetadata;
    }

    // discovery_url - computed: true, optional: false, required: false
    public get discoveryUrl() {
        return this.getStringAttribute('discovery_url');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // credential_provider - computed: true, optional: false, required: false
    public get credentialProvider() {
        return this.getStringAttribute('credential_provider');
    }

    // credential_provider_self - computed: true, optional: false, required: false
    public get credentialProviderSelf() {
        return this.getStringAttribute('credential_provider_self');
    }

    // iam_identity_center - computed: true, optional: false, required: false
    public get iamIdentityCenter() {
        return this.getStringAttribute('iam_identity_center');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // actor_token_content - computed: true, optional: false, required: false
    public get actorTokenContent() {
        return this.getStringAttribute('actor_token_content');
    }

    // actor_token_scopes - computed: true, optional: false, required: false
    public get actorTokenScopes() {
        return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_method - computed: true, optional: false, required: false
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }

    // client_id - computed: true, optional: false, required: false
    public get clientId() {
        return this.getStringAttribute('client_id');
    }

    // client_secret_arn - computed: true, optional: false, required: false
    public get clientSecretArn() {
        return this.getStringAttribute('client_secret_arn');
    }

    // client_secret_json_key - computed: true, optional: false, required: false
    public get clientSecretJsonKey() {
        return this.getStringAttribute('client_secret_json_key');
    }

    // client_secret_source - computed: true, optional: false, required: false
    public get clientSecretSource() {
        return this.getStringAttribute('client_secret_source');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // no_client - computed: true, optional: false, required: false
    public get noClient() {
        return this.getStringAttribute('no_client');
    }

    // requester_client_authentication_configuration - computed: true, optional: false, required: false
    private _requesterClientAuthenticationConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference(this, "requester_client_authentication_configuration");
    public get requesterClientAuthenticationConfiguration() {
        return this._requesterClientAuthenticationConfiguration;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // subject_token_source - computed: true, optional: false, required: false
    private _subjectTokenSource = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference(this, "subject_token_source");
    public get subjectTokenSource() {
        return this._subjectTokenSource;
    }

    // token_exchange_actor_configuration - computed: true, optional: false, required: false
    private _tokenExchangeActorConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference(this, "token_exchange_actor_configuration");
    public get tokenExchangeActorConfiguration() {
        return this._tokenExchangeActorConfiguration;
    }

    // token_exchange_requester_configuration - computed: true, optional: false, required: false
    private _tokenExchangeRequesterConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference(this, "token_exchange_requester_configuration");
    public get tokenExchangeRequesterConfiguration() {
        return this._tokenExchangeRequesterConfiguration;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_configuration - computed: true, optional: false, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }

    // oauth_discovery - computed: true, optional: false, required: false
    private _oauthDiscovery = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOauthDiscoveryPropertyOutputReference(this, "oauth_discovery");
    public get oauthDiscovery() {
        return this._oauthDiscovery;
    }

    // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
    private _onBehalfOfTokenExchangeConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference(this, "on_behalf_of_token_exchange_configuration");
    public get onBehalfOfTokenExchangeConfiguration() {
        return this._onBehalfOfTokenExchangeConfiguration;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_method - computed: true, optional: false, required: false
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }

    // client_id - computed: true, optional: false, required: false
    public get clientId() {
        return this.getStringAttribute('client_id');
    }

    // client_secret_arn - computed: true, optional: false, required: false
    public get clientSecretArn() {
        return this.getStringAttribute('client_secret_arn');
    }

    // client_secret_json_key - computed: true, optional: false, required: false
    public get clientSecretJsonKey() {
        return this.getStringAttribute('client_secret_json_key');
    }

    // client_secret_source - computed: true, optional: false, required: false
    public get clientSecretSource() {
        return this.getStringAttribute('client_secret_source');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadataProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_endpoint - computed: true, optional: false, required: false
    public get authorizationEndpoint() {
        return this.getStringAttribute('authorization_endpoint');
    }

    // issuer - computed: true, optional: false, required: false
    public get issuer() {
        return this.getStringAttribute('issuer');
    }

    // token_endpoint - computed: true, optional: false, required: false
    public get tokenEndpoint() {
        return this.getStringAttribute('token_endpoint');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_server_metadata - computed: true, optional: false, required: false
    private _authorizationServerMetadata = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference(this, "authorization_server_metadata");
    public get authorizationServerMetadata() {
        return this._authorizationServerMetadata;
    }

    // discovery_url - computed: true, optional: false, required: false
    public get discoveryUrl() {
        return this.getStringAttribute('discovery_url');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_configuration - computed: true, optional: false, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }

    // oauth_discovery - computed: true, optional: false, required: false
    private _oauthDiscovery = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationOauthDiscoveryPropertyOutputReference(this, "oauth_discovery");
    public get oauthDiscovery() {
        return this._oauthDiscovery;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_method - computed: true, optional: false, required: false
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }

    // client_id - computed: true, optional: false, required: false
    public get clientId() {
        return this.getStringAttribute('client_id');
    }

    // client_secret_arn - computed: true, optional: false, required: false
    public get clientSecretArn() {
        return this.getStringAttribute('client_secret_arn');
    }

    // client_secret_json_key - computed: true, optional: false, required: false
    public get clientSecretJsonKey() {
        return this.getStringAttribute('client_secret_json_key');
    }

    // client_secret_source - computed: true, optional: false, required: false
    public get clientSecretSource() {
        return this.getStringAttribute('client_secret_source');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadataProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_endpoint - computed: true, optional: false, required: false
    public get authorizationEndpoint() {
        return this.getStringAttribute('authorization_endpoint');
    }

    // issuer - computed: true, optional: false, required: false
    public get issuer() {
        return this.getStringAttribute('issuer');
    }

    // token_endpoint - computed: true, optional: false, required: false
    public get tokenEndpoint() {
        return this.getStringAttribute('token_endpoint');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_server_metadata - computed: true, optional: false, required: false
    private _authorizationServerMetadata = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference(this, "authorization_server_metadata");
    public get authorizationServerMetadata() {
        return this._authorizationServerMetadata;
    }

    // discovery_url - computed: true, optional: false, required: false
    public get discoveryUrl() {
        return this.getStringAttribute('discovery_url');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_configuration - computed: true, optional: false, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }

    // oauth_discovery - computed: true, optional: false, required: false
    private _oauthDiscovery = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationOauthDiscoveryPropertyOutputReference(this, "oauth_discovery");
    public get oauthDiscovery() {
        return this._oauthDiscovery;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_method - computed: true, optional: false, required: false
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }

    // client_id - computed: true, optional: false, required: false
    public get clientId() {
        return this.getStringAttribute('client_id');
    }

    // client_secret_arn - computed: true, optional: false, required: false
    public get clientSecretArn() {
        return this.getStringAttribute('client_secret_arn');
    }

    // client_secret_json_key - computed: true, optional: false, required: false
    public get clientSecretJsonKey() {
        return this.getStringAttribute('client_secret_json_key');
    }

    // client_secret_source - computed: true, optional: false, required: false
    public get clientSecretSource() {
        return this.getStringAttribute('client_secret_source');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadataProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_endpoint - computed: true, optional: false, required: false
    public get authorizationEndpoint() {
        return this.getStringAttribute('authorization_endpoint');
    }

    // issuer - computed: true, optional: false, required: false
    public get issuer() {
        return this.getStringAttribute('issuer');
    }

    // token_endpoint - computed: true, optional: false, required: false
    public get tokenEndpoint() {
        return this.getStringAttribute('token_endpoint');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_server_metadata - computed: true, optional: false, required: false
    private _authorizationServerMetadata = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference(this, "authorization_server_metadata");
    public get authorizationServerMetadata() {
        return this._authorizationServerMetadata;
    }

    // discovery_url - computed: true, optional: false, required: false
    public get discoveryUrl() {
        return this.getStringAttribute('discovery_url');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_configuration - computed: true, optional: false, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }

    // oauth_discovery - computed: true, optional: false, required: false
    private _oauthDiscovery = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationOauthDiscoveryPropertyOutputReference(this, "oauth_discovery");
    public get oauthDiscovery() {
        return this._oauthDiscovery;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_method - computed: true, optional: false, required: false
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }

    // client_id - computed: true, optional: false, required: false
    public get clientId() {
        return this.getStringAttribute('client_id');
    }

    // client_secret_arn - computed: true, optional: false, required: false
    public get clientSecretArn() {
        return this.getStringAttribute('client_secret_arn');
    }

    // client_secret_json_key - computed: true, optional: false, required: false
    public get clientSecretJsonKey() {
        return this.getStringAttribute('client_secret_json_key');
    }

    // client_secret_source - computed: true, optional: false, required: false
    public get clientSecretSource() {
        return this.getStringAttribute('client_secret_source');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadataProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_endpoint - computed: true, optional: false, required: false
    public get authorizationEndpoint() {
        return this.getStringAttribute('authorization_endpoint');
    }

    // issuer - computed: true, optional: false, required: false
    public get issuer() {
        return this.getStringAttribute('issuer');
    }

    // token_endpoint - computed: true, optional: false, required: false
    public get tokenEndpoint() {
        return this.getStringAttribute('token_endpoint');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_server_metadata - computed: true, optional: false, required: false
    private _authorizationServerMetadata = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference(this, "authorization_server_metadata");
    public get authorizationServerMetadata() {
        return this._authorizationServerMetadata;
    }

    // discovery_url - computed: true, optional: false, required: false
    public get discoveryUrl() {
        return this.getStringAttribute('discovery_url');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // credential_provider - computed: true, optional: false, required: false
    public get credentialProvider() {
        return this.getStringAttribute('credential_provider');
    }

    // credential_provider_self - computed: true, optional: false, required: false
    public get credentialProviderSelf() {
        return this.getStringAttribute('credential_provider_self');
    }

    // iam_identity_center - computed: true, optional: false, required: false
    public get iamIdentityCenter() {
        return this.getStringAttribute('iam_identity_center');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // actor_token_content - computed: true, optional: false, required: false
    public get actorTokenContent() {
        return this.getStringAttribute('actor_token_content');
    }

    // actor_token_scopes - computed: true, optional: false, required: false
    public get actorTokenScopes() {
        return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_method - computed: true, optional: false, required: false
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }

    // client_id - computed: true, optional: false, required: false
    public get clientId() {
        return this.getStringAttribute('client_id');
    }

    // client_secret_arn - computed: true, optional: false, required: false
    public get clientSecretArn() {
        return this.getStringAttribute('client_secret_arn');
    }

    // client_secret_json_key - computed: true, optional: false, required: false
    public get clientSecretJsonKey() {
        return this.getStringAttribute('client_secret_json_key');
    }

    // client_secret_source - computed: true, optional: false, required: false
    public get clientSecretSource() {
        return this.getStringAttribute('client_secret_source');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // no_client - computed: true, optional: false, required: false
    public get noClient() {
        return this.getStringAttribute('no_client');
    }

    // requester_client_authentication_configuration - computed: true, optional: false, required: false
    private _requesterClientAuthenticationConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference(this, "requester_client_authentication_configuration");
    public get requesterClientAuthenticationConfiguration() {
        return this._requesterClientAuthenticationConfiguration;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // subject_token_source - computed: true, optional: false, required: false
    private _subjectTokenSource = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference(this, "subject_token_source");
    public get subjectTokenSource() {
        return this._subjectTokenSource;
    }

    // token_exchange_actor_configuration - computed: true, optional: false, required: false
    private _tokenExchangeActorConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference(this, "token_exchange_actor_configuration");
    public get tokenExchangeActorConfiguration() {
        return this._tokenExchangeActorConfiguration;
    }

    // token_exchange_requester_configuration - computed: true, optional: false, required: false
    private _tokenExchangeRequesterConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference(this, "token_exchange_requester_configuration");
    public get tokenExchangeRequesterConfiguration() {
        return this._tokenExchangeRequesterConfiguration;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_configuration - computed: true, optional: false, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }

    // oauth_discovery - computed: true, optional: false, required: false
    private _oauthDiscovery = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOauthDiscoveryPropertyOutputReference(this, "oauth_discovery");
    public get oauthDiscovery() {
        return this._oauthDiscovery;
    }

    // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
    private _onBehalfOfTokenExchangeConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference(this, "on_behalf_of_token_exchange_configuration");
    public get onBehalfOfTokenExchangeConfiguration() {
        return this._onBehalfOfTokenExchangeConfiguration;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_method - computed: true, optional: false, required: false
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }

    // client_id - computed: true, optional: false, required: false
    public get clientId() {
        return this.getStringAttribute('client_id');
    }

    // client_secret_arn - computed: true, optional: false, required: false
    public get clientSecretArn() {
        return this.getStringAttribute('client_secret_arn');
    }

    // client_secret_json_key - computed: true, optional: false, required: false
    public get clientSecretJsonKey() {
        return this.getStringAttribute('client_secret_json_key');
    }

    // client_secret_source - computed: true, optional: false, required: false
    public get clientSecretSource() {
        return this.getStringAttribute('client_secret_source');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadataProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_endpoint - computed: true, optional: false, required: false
    public get authorizationEndpoint() {
        return this.getStringAttribute('authorization_endpoint');
    }

    // issuer - computed: true, optional: false, required: false
    public get issuer() {
        return this.getStringAttribute('issuer');
    }

    // token_endpoint - computed: true, optional: false, required: false
    public get tokenEndpoint() {
        return this.getStringAttribute('token_endpoint');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_server_metadata - computed: true, optional: false, required: false
    private _authorizationServerMetadata = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference(this, "authorization_server_metadata");
    public get authorizationServerMetadata() {
        return this._authorizationServerMetadata;
    }

    // discovery_url - computed: true, optional: false, required: false
    public get discoveryUrl() {
        return this.getStringAttribute('discovery_url');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // credential_provider - computed: true, optional: false, required: false
    public get credentialProvider() {
        return this.getStringAttribute('credential_provider');
    }

    // credential_provider_self - computed: true, optional: false, required: false
    public get credentialProviderSelf() {
        return this.getStringAttribute('credential_provider_self');
    }

    // iam_identity_center - computed: true, optional: false, required: false
    public get iamIdentityCenter() {
        return this.getStringAttribute('iam_identity_center');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // actor_token_content - computed: true, optional: false, required: false
    public get actorTokenContent() {
        return this.getStringAttribute('actor_token_content');
    }

    // actor_token_scopes - computed: true, optional: false, required: false
    public get actorTokenScopes() {
        return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_method - computed: true, optional: false, required: false
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }

    // client_id - computed: true, optional: false, required: false
    public get clientId() {
        return this.getStringAttribute('client_id');
    }

    // client_secret_arn - computed: true, optional: false, required: false
    public get clientSecretArn() {
        return this.getStringAttribute('client_secret_arn');
    }

    // client_secret_json_key - computed: true, optional: false, required: false
    public get clientSecretJsonKey() {
        return this.getStringAttribute('client_secret_json_key');
    }

    // client_secret_source - computed: true, optional: false, required: false
    public get clientSecretSource() {
        return this.getStringAttribute('client_secret_source');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // no_client - computed: true, optional: false, required: false
    public get noClient() {
        return this.getStringAttribute('no_client');
    }

    // requester_client_authentication_configuration - computed: true, optional: false, required: false
    private _requesterClientAuthenticationConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference(this, "requester_client_authentication_configuration");
    public get requesterClientAuthenticationConfiguration() {
        return this._requesterClientAuthenticationConfiguration;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // subject_token_source - computed: true, optional: false, required: false
    private _subjectTokenSource = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference(this, "subject_token_source");
    public get subjectTokenSource() {
        return this._subjectTokenSource;
    }

    // token_exchange_actor_configuration - computed: true, optional: false, required: false
    private _tokenExchangeActorConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference(this, "token_exchange_actor_configuration");
    public get tokenExchangeActorConfiguration() {
        return this._tokenExchangeActorConfiguration;
    }

    // token_exchange_requester_configuration - computed: true, optional: false, required: false
    private _tokenExchangeRequesterConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference(this, "token_exchange_requester_configuration");
    public get tokenExchangeRequesterConfiguration() {
        return this._tokenExchangeRequesterConfiguration;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_configuration - computed: true, optional: false, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }

    // oauth_discovery - computed: true, optional: false, required: false
    private _oauthDiscovery = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOauthDiscoveryPropertyOutputReference(this, "oauth_discovery");
    public get oauthDiscovery() {
        return this._oauthDiscovery;
    }

    // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
    private _onBehalfOfTokenExchangeConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference(this, "on_behalf_of_token_exchange_configuration");
    public get onBehalfOfTokenExchangeConfiguration() {
        return this._onBehalfOfTokenExchangeConfiguration;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_method - computed: true, optional: false, required: false
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }

    // client_id - computed: true, optional: false, required: false
    public get clientId() {
        return this.getStringAttribute('client_id');
    }

    // client_secret_arn - computed: true, optional: false, required: false
    public get clientSecretArn() {
        return this.getStringAttribute('client_secret_arn');
    }

    // client_secret_json_key - computed: true, optional: false, required: false
    public get clientSecretJsonKey() {
        return this.getStringAttribute('client_secret_json_key');
    }

    // client_secret_source - computed: true, optional: false, required: false
    public get clientSecretSource() {
        return this.getStringAttribute('client_secret_source');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadataProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_endpoint - computed: true, optional: false, required: false
    public get authorizationEndpoint() {
        return this.getStringAttribute('authorization_endpoint');
    }

    // issuer - computed: true, optional: false, required: false
    public get issuer() {
        return this.getStringAttribute('issuer');
    }

    // token_endpoint - computed: true, optional: false, required: false
    public get tokenEndpoint() {
        return this.getStringAttribute('token_endpoint');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_server_metadata - computed: true, optional: false, required: false
    private _authorizationServerMetadata = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference(this, "authorization_server_metadata");
    public get authorizationServerMetadata() {
        return this._authorizationServerMetadata;
    }

    // discovery_url - computed: true, optional: false, required: false
    public get discoveryUrl() {
        return this.getStringAttribute('discovery_url');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // credential_provider - computed: true, optional: false, required: false
    public get credentialProvider() {
        return this.getStringAttribute('credential_provider');
    }

    // credential_provider_self - computed: true, optional: false, required: false
    public get credentialProviderSelf() {
        return this.getStringAttribute('credential_provider_self');
    }

    // iam_identity_center - computed: true, optional: false, required: false
    public get iamIdentityCenter() {
        return this.getStringAttribute('iam_identity_center');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // actor_token_content - computed: true, optional: false, required: false
    public get actorTokenContent() {
        return this.getStringAttribute('actor_token_content');
    }

    // actor_token_scopes - computed: true, optional: false, required: false
    public get actorTokenScopes() {
        return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_method - computed: true, optional: false, required: false
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }

    // client_id - computed: true, optional: false, required: false
    public get clientId() {
        return this.getStringAttribute('client_id');
    }

    // client_secret_arn - computed: true, optional: false, required: false
    public get clientSecretArn() {
        return this.getStringAttribute('client_secret_arn');
    }

    // client_secret_json_key - computed: true, optional: false, required: false
    public get clientSecretJsonKey() {
        return this.getStringAttribute('client_secret_json_key');
    }

    // client_secret_source - computed: true, optional: false, required: false
    public get clientSecretSource() {
        return this.getStringAttribute('client_secret_source');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // no_client - computed: true, optional: false, required: false
    public get noClient() {
        return this.getStringAttribute('no_client');
    }

    // requester_client_authentication_configuration - computed: true, optional: false, required: false
    private _requesterClientAuthenticationConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference(this, "requester_client_authentication_configuration");
    public get requesterClientAuthenticationConfiguration() {
        return this._requesterClientAuthenticationConfiguration;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // subject_token_source - computed: true, optional: false, required: false
    private _subjectTokenSource = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference(this, "subject_token_source");
    public get subjectTokenSource() {
        return this._subjectTokenSource;
    }

    // token_exchange_actor_configuration - computed: true, optional: false, required: false
    private _tokenExchangeActorConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference(this, "token_exchange_actor_configuration");
    public get tokenExchangeActorConfiguration() {
        return this._tokenExchangeActorConfiguration;
    }

    // token_exchange_requester_configuration - computed: true, optional: false, required: false
    private _tokenExchangeRequesterConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference(this, "token_exchange_requester_configuration");
    public get tokenExchangeRequesterConfiguration() {
        return this._tokenExchangeRequesterConfiguration;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_configuration - computed: true, optional: false, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }

    // oauth_discovery - computed: true, optional: false, required: false
    private _oauthDiscovery = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOauthDiscoveryPropertyOutputReference(this, "oauth_discovery");
    public get oauthDiscovery() {
        return this._oauthDiscovery;
    }

    // on_behalf_of_token_exchange_configuration - computed: true, optional: false, required: false
    private _onBehalfOfTokenExchangeConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference(this, "on_behalf_of_token_exchange_configuration");
    public get onBehalfOfTokenExchangeConfiguration() {
        return this._onBehalfOfTokenExchangeConfiguration;
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_method - computed: true, optional: false, required: false
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }

    // client_id - computed: true, optional: false, required: false
    public get clientId() {
        return this.getStringAttribute('client_id');
    }

    // client_secret_arn - computed: true, optional: false, required: false
    public get clientSecretArn() {
        return this.getStringAttribute('client_secret_arn');
    }

    // client_secret_json_key - computed: true, optional: false, required: false
    public get clientSecretJsonKey() {
        return this.getStringAttribute('client_secret_json_key');
    }

    // client_secret_source - computed: true, optional: false, required: false
    public get clientSecretSource() {
        return this.getStringAttribute('client_secret_source');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadataProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_endpoint - computed: true, optional: false, required: false
    public get authorizationEndpoint() {
        return this.getStringAttribute('authorization_endpoint');
    }

    // issuer - computed: true, optional: false, required: false
    public get issuer() {
        return this.getStringAttribute('issuer');
    }

    // token_endpoint - computed: true, optional: false, required: false
    public get tokenEndpoint() {
        return this.getStringAttribute('token_endpoint');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authorization_server_metadata - computed: true, optional: false, required: false
    private _authorizationServerMetadata = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference(this, "authorization_server_metadata");
    public get authorizationServerMetadata() {
        return this._authorizationServerMetadata;
    }

    // discovery_url - computed: true, optional: false, required: false
    public get discoveryUrl() {
        return this.getStringAttribute('discovery_url');
    }
}
export interface ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // client_authentication_configuration - computed: true, optional: false, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }

    // oauth_discovery - computed: true, optional: false, required: false
    private _oauthDiscovery = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationOauthDiscoveryPropertyOutputReference(this, "oauth_discovery");
    public get oauthDiscovery() {
        return this._oauthDiscovery;
    }
}
export interface VendorConfigurationOutputProperty {
}
export class VendorConfigurationOutputPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): VendorConfigurationOutputProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: VendorConfigurationOutputProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // atlassian_configuration - computed: true, optional: false, required: false
    private _atlassianConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputAtlassianConfigurationPropertyOutputReference(this, "atlassian_configuration");
    public get atlassianConfiguration() {
        return this._atlassianConfiguration;
    }

    // cognito_configuration - computed: true, optional: false, required: false
    private _cognitoConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCognitoConfigurationPropertyOutputReference(this, "cognito_configuration");
    public get cognitoConfiguration() {
        return this._cognitoConfiguration;
    }

    // custom_configuration - computed: true, optional: false, required: false
    private _customConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputCustomConfigurationPropertyOutputReference(this, "custom_configuration");
    public get customConfiguration() {
        return this._customConfiguration;
    }

    // github_configuration - computed: true, optional: false, required: false
    private _githubConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputGithubConfigurationPropertyOutputReference(this, "github_configuration");
    public get githubConfiguration() {
        return this._githubConfiguration;
    }

    // google_configuration - computed: true, optional: false, required: false
    private _googleConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputGoogleConfigurationPropertyOutputReference(this, "google_configuration");
    public get googleConfiguration() {
        return this._googleConfiguration;
    }

    // linkedin_configuration - computed: true, optional: false, required: false
    private _linkedinConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputLinkedinConfigurationPropertyOutputReference(this, "linkedin_configuration");
    public get linkedinConfiguration() {
        return this._linkedinConfiguration;
    }

    // microsoft_configuration - computed: true, optional: false, required: false
    private _microsoftConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputMicrosoftConfigurationPropertyOutputReference(this, "microsoft_configuration");
    public get microsoftConfiguration() {
        return this._microsoftConfiguration;
    }

    // okta_configuration - computed: true, optional: false, required: false
    private _oktaConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputOktaConfigurationPropertyOutputReference(this, "okta_configuration");
    public get oktaConfiguration() {
        return this._oktaConfiguration;
    }

    // salesforce_configuration - computed: true, optional: false, required: false
    private _salesforceConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputSalesforceConfigurationPropertyOutputReference(this, "salesforce_configuration");
    public get salesforceConfiguration() {
        return this._salesforceConfiguration;
    }

    // slack_configuration - computed: true, optional: false, required: false
    private _slackConfiguration = new ProviderConfigurationOauthConfigurationVendorConfigurationOutputSlackConfigurationPropertyOutputReference(this, "slack_configuration");
    public get slackConfiguration() {
        return this._slackConfiguration;
    }
}
export interface ProviderConfigurationOauthConfigurationProperty {
}
export class ProviderConfigurationOauthConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationOauthConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationOauthConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // allowed_grant_types - computed: true, optional: false, required: false
    public get allowedGrantTypes() {
        return cdktn.Fn.tolist(this.getListAttribute('allowed_grant_types'));
    }

    // allowed_session_binding_urls - computed: true, optional: false, required: false
    public get allowedSessionBindingUrls() {
        return cdktn.Fn.tolist(this.getListAttribute('allowed_session_binding_urls'));
    }

    // callback_urls - computed: true, optional: false, required: false
    public get callbackUrls() {
        return cdktn.Fn.tolist(this.getListAttribute('callback_urls'));
    }

    // encryption_configuration - computed: true, optional: false, required: false
    private _encryptionConfiguration = new EncryptionConfigurationPropertyOutputReference(this, "encryption_configuration");
    public get encryptionConfiguration() {
        return this._encryptionConfiguration;
    }

    // encryption_source - computed: true, optional: false, required: false
    public get encryptionSource() {
        return this.getStringAttribute('encryption_source');
    }

    // idc_instance_arn - computed: true, optional: false, required: false
    public get idcInstanceArn() {
        return this.getStringAttribute('idc_instance_arn');
    }

    // identity_center_application_arn - computed: true, optional: false, required: false
    public get identityCenterApplicationArn() {
        return this.getStringAttribute('identity_center_application_arn');
    }

    // vendor_configuration_output - computed: true, optional: false, required: false
    private _vendorConfigurationOutput = new VendorConfigurationOutputPropertyOutputReference(this, "vendor_configuration_output");
    public get vendorConfigurationOutput() {
        return this._vendorConfigurationOutput;
    }
}
export interface ProviderConfigurationProperty {
}
export class ProviderConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // api_key_configuration - computed: true, optional: false, required: false
    private _apiKeyConfiguration = new ProviderConfigurationApiKeyConfigurationPropertyOutputReference(this, "api_key_configuration");
    public get apiKeyConfiguration() {
        return this._apiKeyConfiguration;
    }

    // oauth_configuration - computed: true, optional: false, required: false
    private _oauthConfiguration = new ProviderConfigurationOauthConfigurationPropertyOutputReference(this, "oauth_configuration");
    public get oauthConfiguration() {
        return this._oauthConfiguration;
    }
}
export interface ApiKeySecretReferenceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CcCredentialProvider#json_key}
    */
    readonly jsonKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CcCredentialProvider#secret_id}
    */
    readonly secretId?: string;
}
export class ApiKeySecretReferencePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ApiKeySecretReferenceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._jsonKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.jsonKey = this._jsonKey;
        }
        if (this._secretId !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretId = this._secretId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ApiKeySecretReferenceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._jsonKey = undefined;
            this._secretId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._jsonKey = value.jsonKey;
            this._secretId = value.secretId;
        }
    }

    // json_key - computed: true, optional: true, required: false
    private _jsonKey?: string; 
    public get jsonKey() {
        return this.getStringAttribute('json_key');
    }
    public set jsonKey(value: string) {
        this._jsonKey = value;
    }
    public resetJsonKey() {
        this._jsonKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get jsonKeyInput() {
        return this._jsonKey;
    }

    // secret_id - computed: true, optional: true, required: false
    private _secretId?: string; 
    public get secretId() {
        return this.getStringAttribute('secret_id');
    }
    public set secretId(value: string) {
        this._secretId = value;
    }
    public resetSecretId() {
        this._secretId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretIdInput() {
        return this._secretId;
    }
}
export interface ApiKeySecretInputProperty {
    /**
    * An API key a credential provider presents to a third party. Write-only on the control plane:
    * supply it when creating or updating a provider and the service stores it in AWS Secrets
    * Manager, where reads return only the ARN of the secret holding it.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#api_key CcCredentialProvider#api_key}
    */
    readonly apiKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#api_key_secret_reference CcCredentialProvider#api_key_secret_reference}
    */
    readonly apiKeySecretReference?: ApiKeySecretReferenceProperty;
}
export class ApiKeySecretInputPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ApiKeySecretInputProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._apiKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.apiKey = this._apiKey;
        }
        if (this._apiKeySecretReference?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.apiKeySecretReference = this._apiKeySecretReference?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ApiKeySecretInputProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._apiKey = undefined;
            this._apiKeySecretReference.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._apiKey = value.apiKey;
            this._apiKeySecretReference.internalValue = value.apiKeySecretReference;
        }
    }

    // api_key - computed: true, optional: true, required: false
    private _apiKey?: string; 
    public get apiKey() {
        return this.getStringAttribute('api_key');
    }
    public set apiKey(value: string) {
        this._apiKey = value;
    }
    public resetApiKey() {
        this._apiKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get apiKeyInput() {
        return this._apiKey;
    }

    // api_key_secret_reference - computed: true, optional: true, required: false
    private _apiKeySecretReference = new ApiKeySecretReferencePropertyOutputReference(this, "api_key_secret_reference");
    public get apiKeySecretReference() {
        return this._apiKeySecretReference;
    }
    public putApiKeySecretReference(value: ApiKeySecretReferenceProperty) {
        this._apiKeySecretReference.internalValue = value;
    }
    public resetApiKeySecretReference() {
        this._apiKeySecretReference.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get apiKeySecretReferenceInput() {
        return this._apiKeySecretReference.internalValue;
    }
}
export interface ProviderConfigurationInputApiKeyConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#api_key_secret_input CcCredentialProvider#api_key_secret_input}
    */
    readonly apiKeySecretInput?: ApiKeySecretInputProperty;
}
export class ProviderConfigurationInputApiKeyConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputApiKeyConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._apiKeySecretInput?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.apiKeySecretInput = this._apiKeySecretInput?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputApiKeyConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._apiKeySecretInput.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._apiKeySecretInput.internalValue = value.apiKeySecretInput;
        }
    }

    // api_key_secret_input - computed: true, optional: true, required: false
    private _apiKeySecretInput = new ApiKeySecretInputPropertyOutputReference(this, "api_key_secret_input");
    public get apiKeySecretInput() {
        return this._apiKeySecretInput;
    }
    public putApiKeySecretInput(value: ApiKeySecretInputProperty) {
        this._apiKeySecretInput.internalValue = value;
    }
    public resetApiKeySecretInput() {
        this._apiKeySecretInput.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get apiKeySecretInputInput() {
        return this._apiKeySecretInput.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#kms_key_identifier CcCredentialProvider#kms_key_identifier}
    */
    readonly kmsKeyIdentifier?: string;
}
export class ProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedProperty | cdktn.IResolvable | undefined) {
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
export interface ProviderEncryptionConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#customer_managed CcCredentialProvider#customer_managed}
    */
    readonly customerManaged?: ProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#inherit_from_pool CcCredentialProvider#inherit_from_pool}
    */
    readonly inheritFromPool?: string;
}
export class ProviderEncryptionConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderEncryptionConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._customerManaged?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.customerManaged = this._customerManaged?.internalValue;
        }
        if (this._inheritFromPool !== undefined) {
            hasAnyValues = true;
            internalValueResult.inheritFromPool = this._inheritFromPool;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderEncryptionConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._customerManaged.internalValue = undefined;
            this._inheritFromPool = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._customerManaged.internalValue = value.customerManaged;
            this._inheritFromPool = value.inheritFromPool;
        }
    }

    // customer_managed - computed: true, optional: true, required: false
    private _customerManaged = new ProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedPropertyOutputReference(this, "customer_managed");
    public get customerManaged() {
        return this._customerManaged;
    }
    public putCustomerManaged(value: ProviderConfigurationInputOauthConfigurationProviderEncryptionConfigurationCustomerManagedProperty) {
        this._customerManaged.internalValue = value;
    }
    public resetCustomerManaged() {
        this._customerManaged.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get customerManagedInput() {
        return this._customerManaged.internalValue;
    }

    // inherit_from_pool - computed: true, optional: true, required: false
    private _inheritFromPool?: string; 
    public get inheritFromPool() {
        return this.getStringAttribute('inherit_from_pool');
    }
    public set inheritFromPool(value: string) {
        this._inheritFromPool = value;
    }
    public resetInheritFromPool() {
        this._inheritFromPool = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get inheritFromPoolInput() {
        return this._inheritFromPool;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CcCredentialProvider#json_key}
    */
    readonly jsonKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CcCredentialProvider#secret_id}
    */
    readonly secretId?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._jsonKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.jsonKey = this._jsonKey;
        }
        if (this._secretId !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretId = this._secretId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._jsonKey = undefined;
            this._secretId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._jsonKey = value.jsonKey;
            this._secretId = value.secretId;
        }
    }

    // json_key - computed: true, optional: true, required: false
    private _jsonKey?: string; 
    public get jsonKey() {
        return this.getStringAttribute('json_key');
    }
    public set jsonKey(value: string) {
        this._jsonKey = value;
    }
    public resetJsonKey() {
        this._jsonKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get jsonKeyInput() {
        return this._jsonKey;
    }

    // secret_id - computed: true, optional: true, required: false
    private _secretId?: string; 
    public get secretId() {
        return this.getStringAttribute('secret_id');
    }
    public set secretId(value: string) {
        this._secretId = value;
    }
    public resetSecretId() {
        this._secretId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretIdInput() {
        return this._secretId;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CcCredentialProvider#client_secret_reference}
    */
    readonly clientSecretReference?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientSecret !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret;
        }
        if (this._clientSecretReference?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientSecret = undefined;
            this._clientSecretReference.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientSecret = value.clientSecret;
            this._clientSecretReference.internalValue = value.clientSecretReference;
        }
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret?: string; 
    public get clientSecret() {
        return this.getStringAttribute('client_secret');
    }
    public set clientSecret(value: string) {
        this._clientSecret = value;
    }
    public resetClientSecret() {
        this._clientSecret = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret;
    }

    // client_secret_reference - computed: true, optional: true, required: false
    private _clientSecretReference = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference(this, "client_secret_reference");
    public get clientSecretReference() {
        return this._clientSecretReference;
    }
    public putClientSecretReference(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty) {
        this._clientSecretReference.internalValue = value;
    }
    public resetClientSecretReference() {
        this._clientSecretReference.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretReferenceInput() {
        return this._clientSecretReference.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CcCredentialProvider#client_authentication_method}
    */
    readonly clientAuthenticationMethod?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CcCredentialProvider#client_id}
    */
    readonly clientId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationMethod !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
        }
        if (this._clientId !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientId = this._clientId;
        }
        if (this._clientSecret?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = undefined;
            this._clientId = undefined;
            this._clientSecret.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = value.clientAuthenticationMethod;
            this._clientId = value.clientId;
            this._clientSecret.internalValue = value.clientSecret;
        }
    }

    // client_authentication_method - computed: true, optional: true, required: false
    private _clientAuthenticationMethod?: string; 
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }
    public set clientAuthenticationMethod(value: string) {
        this._clientAuthenticationMethod = value;
    }
    public resetClientAuthenticationMethod() {
        this._clientAuthenticationMethod = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationMethodInput() {
        return this._clientAuthenticationMethod;
    }

    // client_id - computed: true, optional: true, required: false
    private _clientId?: string; 
    public get clientId() {
        return this.getStringAttribute('client_id');
    }
    public set clientId(value: string) {
        this._clientId = value;
    }
    public resetClientId() {
        this._clientId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientIdInput() {
        return this._clientId;
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference(this, "client_secret");
    public get clientSecret() {
        return this._clientSecret;
    }
    public putClientSecret(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationClientSecretProperty) {
        this._clientSecret.internalValue = value;
    }
    public resetClientSecret() {
        this._clientSecret.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CcCredentialProvider#client_authentication_configuration}
    */
    readonly clientAuthenticationConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
        }
    }

    // client_authentication_configuration - computed: true, optional: true, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }
    public putClientAuthenticationConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationClientAuthenticationConfigurationProperty) {
        this._clientAuthenticationConfiguration.internalValue = value;
    }
    public resetClientAuthenticationConfiguration() {
        this._clientAuthenticationConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationConfigurationInput() {
        return this._clientAuthenticationConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CcCredentialProvider#json_key}
    */
    readonly jsonKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CcCredentialProvider#secret_id}
    */
    readonly secretId?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._jsonKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.jsonKey = this._jsonKey;
        }
        if (this._secretId !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretId = this._secretId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._jsonKey = undefined;
            this._secretId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._jsonKey = value.jsonKey;
            this._secretId = value.secretId;
        }
    }

    // json_key - computed: true, optional: true, required: false
    private _jsonKey?: string; 
    public get jsonKey() {
        return this.getStringAttribute('json_key');
    }
    public set jsonKey(value: string) {
        this._jsonKey = value;
    }
    public resetJsonKey() {
        this._jsonKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get jsonKeyInput() {
        return this._jsonKey;
    }

    // secret_id - computed: true, optional: true, required: false
    private _secretId?: string; 
    public get secretId() {
        return this.getStringAttribute('secret_id');
    }
    public set secretId(value: string) {
        this._secretId = value;
    }
    public resetSecretId() {
        this._secretId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretIdInput() {
        return this._secretId;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CcCredentialProvider#client_secret_reference}
    */
    readonly clientSecretReference?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientSecret !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret;
        }
        if (this._clientSecretReference?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientSecret = undefined;
            this._clientSecretReference.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientSecret = value.clientSecret;
            this._clientSecretReference.internalValue = value.clientSecretReference;
        }
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret?: string; 
    public get clientSecret() {
        return this.getStringAttribute('client_secret');
    }
    public set clientSecret(value: string) {
        this._clientSecret = value;
    }
    public resetClientSecret() {
        this._clientSecret = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret;
    }

    // client_secret_reference - computed: true, optional: true, required: false
    private _clientSecretReference = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference(this, "client_secret_reference");
    public get clientSecretReference() {
        return this._clientSecretReference;
    }
    public putClientSecretReference(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty) {
        this._clientSecretReference.internalValue = value;
    }
    public resetClientSecretReference() {
        this._clientSecretReference.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretReferenceInput() {
        return this._clientSecretReference.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CcCredentialProvider#client_authentication_method}
    */
    readonly clientAuthenticationMethod?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CcCredentialProvider#client_id}
    */
    readonly clientId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationMethod !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
        }
        if (this._clientId !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientId = this._clientId;
        }
        if (this._clientSecret?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = undefined;
            this._clientId = undefined;
            this._clientSecret.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = value.clientAuthenticationMethod;
            this._clientId = value.clientId;
            this._clientSecret.internalValue = value.clientSecret;
        }
    }

    // client_authentication_method - computed: true, optional: true, required: false
    private _clientAuthenticationMethod?: string; 
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }
    public set clientAuthenticationMethod(value: string) {
        this._clientAuthenticationMethod = value;
    }
    public resetClientAuthenticationMethod() {
        this._clientAuthenticationMethod = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationMethodInput() {
        return this._clientAuthenticationMethod;
    }

    // client_id - computed: true, optional: true, required: false
    private _clientId?: string; 
    public get clientId() {
        return this.getStringAttribute('client_id');
    }
    public set clientId(value: string) {
        this._clientId = value;
    }
    public resetClientId() {
        this._clientId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientIdInput() {
        return this._clientId;
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference(this, "client_secret");
    public get clientSecret() {
        return this._clientSecret;
    }
    public putClientSecret(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationClientSecretProperty) {
        this._clientSecret.internalValue = value;
    }
    public resetClientSecret() {
        this._clientSecret.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty {
    /**
    * Amazon Resource Name of a credential provider. Service-generated and stable for the life of
    * the provider. The ARN embeds the parent pool, so it identifies the provider on its own without
    * a separate pool identifier. Use it in IAM policies and anywhere an operation accepts a
    * credential provider identifier.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider CcCredentialProvider#credential_provider}
    */
    readonly credentialProvider?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider_self CcCredentialProvider#credential_provider_self}
    */
    readonly credentialProviderSelf?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#iam_identity_center CcCredentialProvider#iam_identity_center}
    */
    readonly iamIdentityCenter?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._credentialProvider !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialProvider = this._credentialProvider;
        }
        if (this._credentialProviderSelf !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialProviderSelf = this._credentialProviderSelf;
        }
        if (this._iamIdentityCenter !== undefined) {
            hasAnyValues = true;
            internalValueResult.iamIdentityCenter = this._iamIdentityCenter;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._credentialProvider = undefined;
            this._credentialProviderSelf = undefined;
            this._iamIdentityCenter = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._credentialProvider = value.credentialProvider;
            this._credentialProviderSelf = value.credentialProviderSelf;
            this._iamIdentityCenter = value.iamIdentityCenter;
        }
    }

    // credential_provider - computed: true, optional: true, required: false
    private _credentialProvider?: string; 
    public get credentialProvider() {
        return this.getStringAttribute('credential_provider');
    }
    public set credentialProvider(value: string) {
        this._credentialProvider = value;
    }
    public resetCredentialProvider() {
        this._credentialProvider = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderInput() {
        return this._credentialProvider;
    }

    // credential_provider_self - computed: true, optional: true, required: false
    private _credentialProviderSelf?: string; 
    public get credentialProviderSelf() {
        return this.getStringAttribute('credential_provider_self');
    }
    public set credentialProviderSelf(value: string) {
        this._credentialProviderSelf = value;
    }
    public resetCredentialProviderSelf() {
        this._credentialProviderSelf = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderSelfInput() {
        return this._credentialProviderSelf;
    }

    // iam_identity_center - computed: true, optional: true, required: false
    private _iamIdentityCenter?: string; 
    public get iamIdentityCenter() {
        return this.getStringAttribute('iam_identity_center');
    }
    public set iamIdentityCenter(value: string) {
        this._iamIdentityCenter = value;
    }
    public resetIamIdentityCenter() {
        this._iamIdentityCenter = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get iamIdentityCenterInput() {
        return this._iamIdentityCenter;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_content CcCredentialProvider#actor_token_content}
    */
    readonly actorTokenContent?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_scopes CcCredentialProvider#actor_token_scopes}
    */
    readonly actorTokenScopes?: string[];
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._actorTokenContent !== undefined) {
            hasAnyValues = true;
            internalValueResult.actorTokenContent = this._actorTokenContent;
        }
        if (this._actorTokenScopes !== undefined) {
            hasAnyValues = true;
            internalValueResult.actorTokenScopes = this._actorTokenScopes;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._actorTokenContent = undefined;
            this._actorTokenScopes = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._actorTokenContent = value.actorTokenContent;
            this._actorTokenScopes = value.actorTokenScopes;
        }
    }

    // actor_token_content - computed: true, optional: true, required: false
    private _actorTokenContent?: string; 
    public get actorTokenContent() {
        return this.getStringAttribute('actor_token_content');
    }
    public set actorTokenContent(value: string) {
        this._actorTokenContent = value;
    }
    public resetActorTokenContent() {
        this._actorTokenContent = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get actorTokenContentInput() {
        return this._actorTokenContent;
    }

    // actor_token_scopes - computed: true, optional: true, required: false
    private _actorTokenScopes?: string[]; 
    public get actorTokenScopes() {
        return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
    }
    public set actorTokenScopes(value: string[]) {
        this._actorTokenScopes = value;
    }
    public resetActorTokenScopes() {
        this._actorTokenScopes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get actorTokenScopesInput() {
        return this._actorTokenScopes;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CcCredentialProvider#json_key}
    */
    readonly jsonKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CcCredentialProvider#secret_id}
    */
    readonly secretId?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._jsonKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.jsonKey = this._jsonKey;
        }
        if (this._secretId !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretId = this._secretId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._jsonKey = undefined;
            this._secretId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._jsonKey = value.jsonKey;
            this._secretId = value.secretId;
        }
    }

    // json_key - computed: true, optional: true, required: false
    private _jsonKey?: string; 
    public get jsonKey() {
        return this.getStringAttribute('json_key');
    }
    public set jsonKey(value: string) {
        this._jsonKey = value;
    }
    public resetJsonKey() {
        this._jsonKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get jsonKeyInput() {
        return this._jsonKey;
    }

    // secret_id - computed: true, optional: true, required: false
    private _secretId?: string; 
    public get secretId() {
        return this.getStringAttribute('secret_id');
    }
    public set secretId(value: string) {
        this._secretId = value;
    }
    public resetSecretId() {
        this._secretId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretIdInput() {
        return this._secretId;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CcCredentialProvider#client_secret_reference}
    */
    readonly clientSecretReference?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientSecret !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret;
        }
        if (this._clientSecretReference?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientSecret = undefined;
            this._clientSecretReference.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientSecret = value.clientSecret;
            this._clientSecretReference.internalValue = value.clientSecretReference;
        }
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret?: string; 
    public get clientSecret() {
        return this.getStringAttribute('client_secret');
    }
    public set clientSecret(value: string) {
        this._clientSecret = value;
    }
    public resetClientSecret() {
        this._clientSecret = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret;
    }

    // client_secret_reference - computed: true, optional: true, required: false
    private _clientSecretReference = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference(this, "client_secret_reference");
    public get clientSecretReference() {
        return this._clientSecretReference;
    }
    public putClientSecretReference(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty) {
        this._clientSecretReference.internalValue = value;
    }
    public resetClientSecretReference() {
        this._clientSecretReference.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretReferenceInput() {
        return this._clientSecretReference.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CcCredentialProvider#client_authentication_method}
    */
    readonly clientAuthenticationMethod?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CcCredentialProvider#client_id}
    */
    readonly clientId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationMethod !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
        }
        if (this._clientId !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientId = this._clientId;
        }
        if (this._clientSecret?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = undefined;
            this._clientId = undefined;
            this._clientSecret.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = value.clientAuthenticationMethod;
            this._clientId = value.clientId;
            this._clientSecret.internalValue = value.clientSecret;
        }
    }

    // client_authentication_method - computed: true, optional: true, required: false
    private _clientAuthenticationMethod?: string; 
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }
    public set clientAuthenticationMethod(value: string) {
        this._clientAuthenticationMethod = value;
    }
    public resetClientAuthenticationMethod() {
        this._clientAuthenticationMethod = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationMethodInput() {
        return this._clientAuthenticationMethod;
    }

    // client_id - computed: true, optional: true, required: false
    private _clientId?: string; 
    public get clientId() {
        return this.getStringAttribute('client_id');
    }
    public set clientId(value: string) {
        this._clientId = value;
    }
    public resetClientId() {
        this._clientId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientIdInput() {
        return this._clientId;
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyOutputReference(this, "client_secret");
    public get clientSecret() {
        return this._clientSecret;
    }
    public putClientSecret(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty) {
        this._clientSecret.internalValue = value;
    }
    public resetClientSecret() {
        this._clientSecret.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#no_client CcCredentialProvider#no_client}
    */
    readonly noClient?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#requester_client_authentication_configuration CcCredentialProvider#requester_client_authentication_configuration}
    */
    readonly requesterClientAuthenticationConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._noClient !== undefined) {
            hasAnyValues = true;
            internalValueResult.noClient = this._noClient;
        }
        if (this._requesterClientAuthenticationConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.requesterClientAuthenticationConfiguration = this._requesterClientAuthenticationConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._noClient = undefined;
            this._requesterClientAuthenticationConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._noClient = value.noClient;
            this._requesterClientAuthenticationConfiguration.internalValue = value.requesterClientAuthenticationConfiguration;
        }
    }

    // no_client - computed: true, optional: true, required: false
    private _noClient?: string; 
    public get noClient() {
        return this.getStringAttribute('no_client');
    }
    public set noClient(value: string) {
        this._noClient = value;
    }
    public resetNoClient() {
        this._noClient = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get noClientInput() {
        return this._noClient;
    }

    // requester_client_authentication_configuration - computed: true, optional: true, required: false
    private _requesterClientAuthenticationConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference(this, "requester_client_authentication_configuration");
    public get requesterClientAuthenticationConfiguration() {
        return this._requesterClientAuthenticationConfiguration;
    }
    public putRequesterClientAuthenticationConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty) {
        this._requesterClientAuthenticationConfiguration.internalValue = value;
    }
    public resetRequesterClientAuthenticationConfiguration() {
        this._requesterClientAuthenticationConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get requesterClientAuthenticationConfigurationInput() {
        return this._requesterClientAuthenticationConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#subject_token_source CcCredentialProvider#subject_token_source}
    */
    readonly subjectTokenSource?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_actor_configuration CcCredentialProvider#token_exchange_actor_configuration}
    */
    readonly tokenExchangeActorConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_requester_configuration CcCredentialProvider#token_exchange_requester_configuration}
    */
    readonly tokenExchangeRequesterConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._subjectTokenSource?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.subjectTokenSource = this._subjectTokenSource?.internalValue;
        }
        if (this._tokenExchangeActorConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.tokenExchangeActorConfiguration = this._tokenExchangeActorConfiguration?.internalValue;
        }
        if (this._tokenExchangeRequesterConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.tokenExchangeRequesterConfiguration = this._tokenExchangeRequesterConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._subjectTokenSource.internalValue = undefined;
            this._tokenExchangeActorConfiguration.internalValue = undefined;
            this._tokenExchangeRequesterConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._subjectTokenSource.internalValue = value.subjectTokenSource;
            this._tokenExchangeActorConfiguration.internalValue = value.tokenExchangeActorConfiguration;
            this._tokenExchangeRequesterConfiguration.internalValue = value.tokenExchangeRequesterConfiguration;
        }
    }

    // subject_token_source - computed: true, optional: true, required: false
    private _subjectTokenSource = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference(this, "subject_token_source");
    public get subjectTokenSource() {
        return this._subjectTokenSource;
    }
    public putSubjectTokenSource(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty) {
        this._subjectTokenSource.internalValue = value;
    }
    public resetSubjectTokenSource() {
        this._subjectTokenSource.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get subjectTokenSourceInput() {
        return this._subjectTokenSource.internalValue;
    }

    // token_exchange_actor_configuration - computed: true, optional: true, required: false
    private _tokenExchangeActorConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference(this, "token_exchange_actor_configuration");
    public get tokenExchangeActorConfiguration() {
        return this._tokenExchangeActorConfiguration;
    }
    public putTokenExchangeActorConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty) {
        this._tokenExchangeActorConfiguration.internalValue = value;
    }
    public resetTokenExchangeActorConfiguration() {
        this._tokenExchangeActorConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tokenExchangeActorConfigurationInput() {
        return this._tokenExchangeActorConfiguration.internalValue;
    }

    // token_exchange_requester_configuration - computed: true, optional: true, required: false
    private _tokenExchangeRequesterConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference(this, "token_exchange_requester_configuration");
    public get tokenExchangeRequesterConfiguration() {
        return this._tokenExchangeRequesterConfiguration;
    }
    public putTokenExchangeRequesterConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty) {
        this._tokenExchangeRequesterConfiguration.internalValue = value;
    }
    public resetTokenExchangeRequesterConfiguration() {
        this._tokenExchangeRequesterConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tokenExchangeRequesterConfigurationInput() {
        return this._tokenExchangeRequesterConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CcCredentialProvider#client_authentication_configuration}
    */
    readonly clientAuthenticationConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#cognito_region CcCredentialProvider#cognito_region}
    */
    readonly cognitoRegion?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#on_behalf_of_token_exchange_configuration CcCredentialProvider#on_behalf_of_token_exchange_configuration}
    */
    readonly onBehalfOfTokenExchangeConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#user_pool_id CcCredentialProvider#user_pool_id}
    */
    readonly userPoolId?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
        }
        if (this._cognitoRegion !== undefined) {
            hasAnyValues = true;
            internalValueResult.cognitoRegion = this._cognitoRegion;
        }
        if (this._onBehalfOfTokenExchangeConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.onBehalfOfTokenExchangeConfiguration = this._onBehalfOfTokenExchangeConfiguration?.internalValue;
        }
        if (this._userPoolId !== undefined) {
            hasAnyValues = true;
            internalValueResult.userPoolId = this._userPoolId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = undefined;
            this._cognitoRegion = undefined;
            this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
            this._userPoolId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
            this._cognitoRegion = value.cognitoRegion;
            this._onBehalfOfTokenExchangeConfiguration.internalValue = value.onBehalfOfTokenExchangeConfiguration;
            this._userPoolId = value.userPoolId;
        }
    }

    // client_authentication_configuration - computed: true, optional: true, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }
    public putClientAuthenticationConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationClientAuthenticationConfigurationProperty) {
        this._clientAuthenticationConfiguration.internalValue = value;
    }
    public resetClientAuthenticationConfiguration() {
        this._clientAuthenticationConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationConfigurationInput() {
        return this._clientAuthenticationConfiguration.internalValue;
    }

    // cognito_region - computed: true, optional: true, required: false
    private _cognitoRegion?: string; 
    public get cognitoRegion() {
        return this.getStringAttribute('cognito_region');
    }
    public set cognitoRegion(value: string) {
        this._cognitoRegion = value;
    }
    public resetCognitoRegion() {
        this._cognitoRegion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cognitoRegionInput() {
        return this._cognitoRegion;
    }

    // on_behalf_of_token_exchange_configuration - computed: true, optional: true, required: false
    private _onBehalfOfTokenExchangeConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference(this, "on_behalf_of_token_exchange_configuration");
    public get onBehalfOfTokenExchangeConfiguration() {
        return this._onBehalfOfTokenExchangeConfiguration;
    }
    public putOnBehalfOfTokenExchangeConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationOnBehalfOfTokenExchangeConfigurationProperty) {
        this._onBehalfOfTokenExchangeConfiguration.internalValue = value;
    }
    public resetOnBehalfOfTokenExchangeConfiguration() {
        this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get onBehalfOfTokenExchangeConfigurationInput() {
        return this._onBehalfOfTokenExchangeConfiguration.internalValue;
    }

    // user_pool_id - computed: true, optional: true, required: false
    private _userPoolId?: string; 
    public get userPoolId() {
        return this.getStringAttribute('user_pool_id');
    }
    public set userPoolId(value: string) {
        this._userPoolId = value;
    }
    public resetUserPoolId() {
        this._userPoolId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get userPoolIdInput() {
        return this._userPoolId;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CcCredentialProvider#json_key}
    */
    readonly jsonKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CcCredentialProvider#secret_id}
    */
    readonly secretId?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._jsonKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.jsonKey = this._jsonKey;
        }
        if (this._secretId !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretId = this._secretId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._jsonKey = undefined;
            this._secretId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._jsonKey = value.jsonKey;
            this._secretId = value.secretId;
        }
    }

    // json_key - computed: true, optional: true, required: false
    private _jsonKey?: string; 
    public get jsonKey() {
        return this.getStringAttribute('json_key');
    }
    public set jsonKey(value: string) {
        this._jsonKey = value;
    }
    public resetJsonKey() {
        this._jsonKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get jsonKeyInput() {
        return this._jsonKey;
    }

    // secret_id - computed: true, optional: true, required: false
    private _secretId?: string; 
    public get secretId() {
        return this.getStringAttribute('secret_id');
    }
    public set secretId(value: string) {
        this._secretId = value;
    }
    public resetSecretId() {
        this._secretId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretIdInput() {
        return this._secretId;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CcCredentialProvider#client_secret_reference}
    */
    readonly clientSecretReference?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientSecret !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret;
        }
        if (this._clientSecretReference?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientSecret = undefined;
            this._clientSecretReference.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientSecret = value.clientSecret;
            this._clientSecretReference.internalValue = value.clientSecretReference;
        }
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret?: string; 
    public get clientSecret() {
        return this.getStringAttribute('client_secret');
    }
    public set clientSecret(value: string) {
        this._clientSecret = value;
    }
    public resetClientSecret() {
        this._clientSecret = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret;
    }

    // client_secret_reference - computed: true, optional: true, required: false
    private _clientSecretReference = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference(this, "client_secret_reference");
    public get clientSecretReference() {
        return this._clientSecretReference;
    }
    public putClientSecretReference(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty) {
        this._clientSecretReference.internalValue = value;
    }
    public resetClientSecretReference() {
        this._clientSecretReference.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretReferenceInput() {
        return this._clientSecretReference.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CcCredentialProvider#client_authentication_method}
    */
    readonly clientAuthenticationMethod?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CcCredentialProvider#client_id}
    */
    readonly clientId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationMethod !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
        }
        if (this._clientId !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientId = this._clientId;
        }
        if (this._clientSecret?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = undefined;
            this._clientId = undefined;
            this._clientSecret.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = value.clientAuthenticationMethod;
            this._clientId = value.clientId;
            this._clientSecret.internalValue = value.clientSecret;
        }
    }

    // client_authentication_method - computed: true, optional: true, required: false
    private _clientAuthenticationMethod?: string; 
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }
    public set clientAuthenticationMethod(value: string) {
        this._clientAuthenticationMethod = value;
    }
    public resetClientAuthenticationMethod() {
        this._clientAuthenticationMethod = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationMethodInput() {
        return this._clientAuthenticationMethod;
    }

    // client_id - computed: true, optional: true, required: false
    private _clientId?: string; 
    public get clientId() {
        return this.getStringAttribute('client_id');
    }
    public set clientId(value: string) {
        this._clientId = value;
    }
    public resetClientId() {
        this._clientId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientIdInput() {
        return this._clientId;
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference(this, "client_secret");
    public get clientSecret() {
        return this._clientSecret;
    }
    public putClientSecret(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationClientSecretProperty) {
        this._clientSecret.internalValue = value;
    }
    public resetClientSecret() {
        this._clientSecret.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#authorization_endpoint CcCredentialProvider#authorization_endpoint}
    */
    readonly authorizationEndpoint?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#issuer CcCredentialProvider#issuer}
    */
    readonly issuer?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_endpoint CcCredentialProvider#token_endpoint}
    */
    readonly tokenEndpoint?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._authorizationEndpoint !== undefined) {
            hasAnyValues = true;
            internalValueResult.authorizationEndpoint = this._authorizationEndpoint;
        }
        if (this._issuer !== undefined) {
            hasAnyValues = true;
            internalValueResult.issuer = this._issuer;
        }
        if (this._tokenEndpoint !== undefined) {
            hasAnyValues = true;
            internalValueResult.tokenEndpoint = this._tokenEndpoint;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._authorizationEndpoint = undefined;
            this._issuer = undefined;
            this._tokenEndpoint = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._authorizationEndpoint = value.authorizationEndpoint;
            this._issuer = value.issuer;
            this._tokenEndpoint = value.tokenEndpoint;
        }
    }

    // authorization_endpoint - computed: true, optional: true, required: false
    private _authorizationEndpoint?: string; 
    public get authorizationEndpoint() {
        return this.getStringAttribute('authorization_endpoint');
    }
    public set authorizationEndpoint(value: string) {
        this._authorizationEndpoint = value;
    }
    public resetAuthorizationEndpoint() {
        this._authorizationEndpoint = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get authorizationEndpointInput() {
        return this._authorizationEndpoint;
    }

    // issuer - computed: true, optional: true, required: false
    private _issuer?: string; 
    public get issuer() {
        return this.getStringAttribute('issuer');
    }
    public set issuer(value: string) {
        this._issuer = value;
    }
    public resetIssuer() {
        this._issuer = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get issuerInput() {
        return this._issuer;
    }

    // token_endpoint - computed: true, optional: true, required: false
    private _tokenEndpoint?: string; 
    public get tokenEndpoint() {
        return this.getStringAttribute('token_endpoint');
    }
    public set tokenEndpoint(value: string) {
        this._tokenEndpoint = value;
    }
    public resetTokenEndpoint() {
        this._tokenEndpoint = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tokenEndpointInput() {
        return this._tokenEndpoint;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#authorization_server_metadata CcCredentialProvider#authorization_server_metadata}
    */
    readonly authorizationServerMetadata?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#discovery_url CcCredentialProvider#discovery_url}
    */
    readonly discoveryUrl?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._authorizationServerMetadata?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.authorizationServerMetadata = this._authorizationServerMetadata?.internalValue;
        }
        if (this._discoveryUrl !== undefined) {
            hasAnyValues = true;
            internalValueResult.discoveryUrl = this._discoveryUrl;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._authorizationServerMetadata.internalValue = undefined;
            this._discoveryUrl = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._authorizationServerMetadata.internalValue = value.authorizationServerMetadata;
            this._discoveryUrl = value.discoveryUrl;
        }
    }

    // authorization_server_metadata - computed: true, optional: true, required: false
    private _authorizationServerMetadata = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataPropertyOutputReference(this, "authorization_server_metadata");
    public get authorizationServerMetadata() {
        return this._authorizationServerMetadata;
    }
    public putAuthorizationServerMetadata(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryAuthorizationServerMetadataProperty) {
        this._authorizationServerMetadata.internalValue = value;
    }
    public resetAuthorizationServerMetadata() {
        this._authorizationServerMetadata.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get authorizationServerMetadataInput() {
        return this._authorizationServerMetadata.internalValue;
    }

    // discovery_url - computed: true, optional: true, required: false
    private _discoveryUrl?: string; 
    public get discoveryUrl() {
        return this.getStringAttribute('discovery_url');
    }
    public set discoveryUrl(value: string) {
        this._discoveryUrl = value;
    }
    public resetDiscoveryUrl() {
        this._discoveryUrl = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get discoveryUrlInput() {
        return this._discoveryUrl;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty {
    /**
    * Amazon Resource Name of a credential provider. Service-generated and stable for the life of
    * the provider. The ARN embeds the parent pool, so it identifies the provider on its own without
    * a separate pool identifier. Use it in IAM policies and anywhere an operation accepts a
    * credential provider identifier.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider CcCredentialProvider#credential_provider}
    */
    readonly credentialProvider?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider_self CcCredentialProvider#credential_provider_self}
    */
    readonly credentialProviderSelf?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#iam_identity_center CcCredentialProvider#iam_identity_center}
    */
    readonly iamIdentityCenter?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._credentialProvider !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialProvider = this._credentialProvider;
        }
        if (this._credentialProviderSelf !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialProviderSelf = this._credentialProviderSelf;
        }
        if (this._iamIdentityCenter !== undefined) {
            hasAnyValues = true;
            internalValueResult.iamIdentityCenter = this._iamIdentityCenter;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._credentialProvider = undefined;
            this._credentialProviderSelf = undefined;
            this._iamIdentityCenter = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._credentialProvider = value.credentialProvider;
            this._credentialProviderSelf = value.credentialProviderSelf;
            this._iamIdentityCenter = value.iamIdentityCenter;
        }
    }

    // credential_provider - computed: true, optional: true, required: false
    private _credentialProvider?: string; 
    public get credentialProvider() {
        return this.getStringAttribute('credential_provider');
    }
    public set credentialProvider(value: string) {
        this._credentialProvider = value;
    }
    public resetCredentialProvider() {
        this._credentialProvider = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderInput() {
        return this._credentialProvider;
    }

    // credential_provider_self - computed: true, optional: true, required: false
    private _credentialProviderSelf?: string; 
    public get credentialProviderSelf() {
        return this.getStringAttribute('credential_provider_self');
    }
    public set credentialProviderSelf(value: string) {
        this._credentialProviderSelf = value;
    }
    public resetCredentialProviderSelf() {
        this._credentialProviderSelf = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderSelfInput() {
        return this._credentialProviderSelf;
    }

    // iam_identity_center - computed: true, optional: true, required: false
    private _iamIdentityCenter?: string; 
    public get iamIdentityCenter() {
        return this.getStringAttribute('iam_identity_center');
    }
    public set iamIdentityCenter(value: string) {
        this._iamIdentityCenter = value;
    }
    public resetIamIdentityCenter() {
        this._iamIdentityCenter = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get iamIdentityCenterInput() {
        return this._iamIdentityCenter;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_content CcCredentialProvider#actor_token_content}
    */
    readonly actorTokenContent?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_scopes CcCredentialProvider#actor_token_scopes}
    */
    readonly actorTokenScopes?: string[];
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._actorTokenContent !== undefined) {
            hasAnyValues = true;
            internalValueResult.actorTokenContent = this._actorTokenContent;
        }
        if (this._actorTokenScopes !== undefined) {
            hasAnyValues = true;
            internalValueResult.actorTokenScopes = this._actorTokenScopes;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._actorTokenContent = undefined;
            this._actorTokenScopes = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._actorTokenContent = value.actorTokenContent;
            this._actorTokenScopes = value.actorTokenScopes;
        }
    }

    // actor_token_content - computed: true, optional: true, required: false
    private _actorTokenContent?: string; 
    public get actorTokenContent() {
        return this.getStringAttribute('actor_token_content');
    }
    public set actorTokenContent(value: string) {
        this._actorTokenContent = value;
    }
    public resetActorTokenContent() {
        this._actorTokenContent = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get actorTokenContentInput() {
        return this._actorTokenContent;
    }

    // actor_token_scopes - computed: true, optional: true, required: false
    private _actorTokenScopes?: string[]; 
    public get actorTokenScopes() {
        return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
    }
    public set actorTokenScopes(value: string[]) {
        this._actorTokenScopes = value;
    }
    public resetActorTokenScopes() {
        this._actorTokenScopes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get actorTokenScopesInput() {
        return this._actorTokenScopes;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CcCredentialProvider#json_key}
    */
    readonly jsonKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CcCredentialProvider#secret_id}
    */
    readonly secretId?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._jsonKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.jsonKey = this._jsonKey;
        }
        if (this._secretId !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretId = this._secretId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._jsonKey = undefined;
            this._secretId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._jsonKey = value.jsonKey;
            this._secretId = value.secretId;
        }
    }

    // json_key - computed: true, optional: true, required: false
    private _jsonKey?: string; 
    public get jsonKey() {
        return this.getStringAttribute('json_key');
    }
    public set jsonKey(value: string) {
        this._jsonKey = value;
    }
    public resetJsonKey() {
        this._jsonKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get jsonKeyInput() {
        return this._jsonKey;
    }

    // secret_id - computed: true, optional: true, required: false
    private _secretId?: string; 
    public get secretId() {
        return this.getStringAttribute('secret_id');
    }
    public set secretId(value: string) {
        this._secretId = value;
    }
    public resetSecretId() {
        this._secretId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretIdInput() {
        return this._secretId;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CcCredentialProvider#client_secret_reference}
    */
    readonly clientSecretReference?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientSecret !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret;
        }
        if (this._clientSecretReference?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientSecret = undefined;
            this._clientSecretReference.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientSecret = value.clientSecret;
            this._clientSecretReference.internalValue = value.clientSecretReference;
        }
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret?: string; 
    public get clientSecret() {
        return this.getStringAttribute('client_secret');
    }
    public set clientSecret(value: string) {
        this._clientSecret = value;
    }
    public resetClientSecret() {
        this._clientSecret = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret;
    }

    // client_secret_reference - computed: true, optional: true, required: false
    private _clientSecretReference = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference(this, "client_secret_reference");
    public get clientSecretReference() {
        return this._clientSecretReference;
    }
    public putClientSecretReference(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty) {
        this._clientSecretReference.internalValue = value;
    }
    public resetClientSecretReference() {
        this._clientSecretReference.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretReferenceInput() {
        return this._clientSecretReference.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CcCredentialProvider#client_authentication_method}
    */
    readonly clientAuthenticationMethod?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CcCredentialProvider#client_id}
    */
    readonly clientId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationMethod !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
        }
        if (this._clientId !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientId = this._clientId;
        }
        if (this._clientSecret?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = undefined;
            this._clientId = undefined;
            this._clientSecret.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = value.clientAuthenticationMethod;
            this._clientId = value.clientId;
            this._clientSecret.internalValue = value.clientSecret;
        }
    }

    // client_authentication_method - computed: true, optional: true, required: false
    private _clientAuthenticationMethod?: string; 
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }
    public set clientAuthenticationMethod(value: string) {
        this._clientAuthenticationMethod = value;
    }
    public resetClientAuthenticationMethod() {
        this._clientAuthenticationMethod = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationMethodInput() {
        return this._clientAuthenticationMethod;
    }

    // client_id - computed: true, optional: true, required: false
    private _clientId?: string; 
    public get clientId() {
        return this.getStringAttribute('client_id');
    }
    public set clientId(value: string) {
        this._clientId = value;
    }
    public resetClientId() {
        this._clientId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientIdInput() {
        return this._clientId;
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyOutputReference(this, "client_secret");
    public get clientSecret() {
        return this._clientSecret;
    }
    public putClientSecret(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty) {
        this._clientSecret.internalValue = value;
    }
    public resetClientSecret() {
        this._clientSecret.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#no_client CcCredentialProvider#no_client}
    */
    readonly noClient?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#requester_client_authentication_configuration CcCredentialProvider#requester_client_authentication_configuration}
    */
    readonly requesterClientAuthenticationConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._noClient !== undefined) {
            hasAnyValues = true;
            internalValueResult.noClient = this._noClient;
        }
        if (this._requesterClientAuthenticationConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.requesterClientAuthenticationConfiguration = this._requesterClientAuthenticationConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._noClient = undefined;
            this._requesterClientAuthenticationConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._noClient = value.noClient;
            this._requesterClientAuthenticationConfiguration.internalValue = value.requesterClientAuthenticationConfiguration;
        }
    }

    // no_client - computed: true, optional: true, required: false
    private _noClient?: string; 
    public get noClient() {
        return this.getStringAttribute('no_client');
    }
    public set noClient(value: string) {
        this._noClient = value;
    }
    public resetNoClient() {
        this._noClient = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get noClientInput() {
        return this._noClient;
    }

    // requester_client_authentication_configuration - computed: true, optional: true, required: false
    private _requesterClientAuthenticationConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference(this, "requester_client_authentication_configuration");
    public get requesterClientAuthenticationConfiguration() {
        return this._requesterClientAuthenticationConfiguration;
    }
    public putRequesterClientAuthenticationConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty) {
        this._requesterClientAuthenticationConfiguration.internalValue = value;
    }
    public resetRequesterClientAuthenticationConfiguration() {
        this._requesterClientAuthenticationConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get requesterClientAuthenticationConfigurationInput() {
        return this._requesterClientAuthenticationConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#subject_token_source CcCredentialProvider#subject_token_source}
    */
    readonly subjectTokenSource?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_actor_configuration CcCredentialProvider#token_exchange_actor_configuration}
    */
    readonly tokenExchangeActorConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_requester_configuration CcCredentialProvider#token_exchange_requester_configuration}
    */
    readonly tokenExchangeRequesterConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._subjectTokenSource?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.subjectTokenSource = this._subjectTokenSource?.internalValue;
        }
        if (this._tokenExchangeActorConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.tokenExchangeActorConfiguration = this._tokenExchangeActorConfiguration?.internalValue;
        }
        if (this._tokenExchangeRequesterConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.tokenExchangeRequesterConfiguration = this._tokenExchangeRequesterConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._subjectTokenSource.internalValue = undefined;
            this._tokenExchangeActorConfiguration.internalValue = undefined;
            this._tokenExchangeRequesterConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._subjectTokenSource.internalValue = value.subjectTokenSource;
            this._tokenExchangeActorConfiguration.internalValue = value.tokenExchangeActorConfiguration;
            this._tokenExchangeRequesterConfiguration.internalValue = value.tokenExchangeRequesterConfiguration;
        }
    }

    // subject_token_source - computed: true, optional: true, required: false
    private _subjectTokenSource = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference(this, "subject_token_source");
    public get subjectTokenSource() {
        return this._subjectTokenSource;
    }
    public putSubjectTokenSource(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty) {
        this._subjectTokenSource.internalValue = value;
    }
    public resetSubjectTokenSource() {
        this._subjectTokenSource.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get subjectTokenSourceInput() {
        return this._subjectTokenSource.internalValue;
    }

    // token_exchange_actor_configuration - computed: true, optional: true, required: false
    private _tokenExchangeActorConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference(this, "token_exchange_actor_configuration");
    public get tokenExchangeActorConfiguration() {
        return this._tokenExchangeActorConfiguration;
    }
    public putTokenExchangeActorConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty) {
        this._tokenExchangeActorConfiguration.internalValue = value;
    }
    public resetTokenExchangeActorConfiguration() {
        this._tokenExchangeActorConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tokenExchangeActorConfigurationInput() {
        return this._tokenExchangeActorConfiguration.internalValue;
    }

    // token_exchange_requester_configuration - computed: true, optional: true, required: false
    private _tokenExchangeRequesterConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference(this, "token_exchange_requester_configuration");
    public get tokenExchangeRequesterConfiguration() {
        return this._tokenExchangeRequesterConfiguration;
    }
    public putTokenExchangeRequesterConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty) {
        this._tokenExchangeRequesterConfiguration.internalValue = value;
    }
    public resetTokenExchangeRequesterConfiguration() {
        this._tokenExchangeRequesterConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tokenExchangeRequesterConfigurationInput() {
        return this._tokenExchangeRequesterConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CcCredentialProvider#client_authentication_configuration}
    */
    readonly clientAuthenticationConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#oauth_discovery CcCredentialProvider#oauth_discovery}
    */
    readonly oauthDiscovery?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#on_behalf_of_token_exchange_configuration CcCredentialProvider#on_behalf_of_token_exchange_configuration}
    */
    readonly onBehalfOfTokenExchangeConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
        }
        if (this._oauthDiscovery?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.oauthDiscovery = this._oauthDiscovery?.internalValue;
        }
        if (this._onBehalfOfTokenExchangeConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.onBehalfOfTokenExchangeConfiguration = this._onBehalfOfTokenExchangeConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = undefined;
            this._oauthDiscovery.internalValue = undefined;
            this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
            this._oauthDiscovery.internalValue = value.oauthDiscovery;
            this._onBehalfOfTokenExchangeConfiguration.internalValue = value.onBehalfOfTokenExchangeConfiguration;
        }
    }

    // client_authentication_configuration - computed: true, optional: true, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }
    public putClientAuthenticationConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationClientAuthenticationConfigurationProperty) {
        this._clientAuthenticationConfiguration.internalValue = value;
    }
    public resetClientAuthenticationConfiguration() {
        this._clientAuthenticationConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationConfigurationInput() {
        return this._clientAuthenticationConfiguration.internalValue;
    }

    // oauth_discovery - computed: true, optional: true, required: false
    private _oauthDiscovery = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryPropertyOutputReference(this, "oauth_discovery");
    public get oauthDiscovery() {
        return this._oauthDiscovery;
    }
    public putOauthDiscovery(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOauthDiscoveryProperty) {
        this._oauthDiscovery.internalValue = value;
    }
    public resetOauthDiscovery() {
        this._oauthDiscovery.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get oauthDiscoveryInput() {
        return this._oauthDiscovery.internalValue;
    }

    // on_behalf_of_token_exchange_configuration - computed: true, optional: true, required: false
    private _onBehalfOfTokenExchangeConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference(this, "on_behalf_of_token_exchange_configuration");
    public get onBehalfOfTokenExchangeConfiguration() {
        return this._onBehalfOfTokenExchangeConfiguration;
    }
    public putOnBehalfOfTokenExchangeConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationOnBehalfOfTokenExchangeConfigurationProperty) {
        this._onBehalfOfTokenExchangeConfiguration.internalValue = value;
    }
    public resetOnBehalfOfTokenExchangeConfiguration() {
        this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get onBehalfOfTokenExchangeConfigurationInput() {
        return this._onBehalfOfTokenExchangeConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CcCredentialProvider#json_key}
    */
    readonly jsonKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CcCredentialProvider#secret_id}
    */
    readonly secretId?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._jsonKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.jsonKey = this._jsonKey;
        }
        if (this._secretId !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretId = this._secretId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._jsonKey = undefined;
            this._secretId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._jsonKey = value.jsonKey;
            this._secretId = value.secretId;
        }
    }

    // json_key - computed: true, optional: true, required: false
    private _jsonKey?: string; 
    public get jsonKey() {
        return this.getStringAttribute('json_key');
    }
    public set jsonKey(value: string) {
        this._jsonKey = value;
    }
    public resetJsonKey() {
        this._jsonKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get jsonKeyInput() {
        return this._jsonKey;
    }

    // secret_id - computed: true, optional: true, required: false
    private _secretId?: string; 
    public get secretId() {
        return this.getStringAttribute('secret_id');
    }
    public set secretId(value: string) {
        this._secretId = value;
    }
    public resetSecretId() {
        this._secretId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretIdInput() {
        return this._secretId;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CcCredentialProvider#client_secret_reference}
    */
    readonly clientSecretReference?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientSecret !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret;
        }
        if (this._clientSecretReference?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientSecret = undefined;
            this._clientSecretReference.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientSecret = value.clientSecret;
            this._clientSecretReference.internalValue = value.clientSecretReference;
        }
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret?: string; 
    public get clientSecret() {
        return this.getStringAttribute('client_secret');
    }
    public set clientSecret(value: string) {
        this._clientSecret = value;
    }
    public resetClientSecret() {
        this._clientSecret = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret;
    }

    // client_secret_reference - computed: true, optional: true, required: false
    private _clientSecretReference = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference(this, "client_secret_reference");
    public get clientSecretReference() {
        return this._clientSecretReference;
    }
    public putClientSecretReference(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty) {
        this._clientSecretReference.internalValue = value;
    }
    public resetClientSecretReference() {
        this._clientSecretReference.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretReferenceInput() {
        return this._clientSecretReference.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CcCredentialProvider#client_authentication_method}
    */
    readonly clientAuthenticationMethod?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CcCredentialProvider#client_id}
    */
    readonly clientId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationMethod !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
        }
        if (this._clientId !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientId = this._clientId;
        }
        if (this._clientSecret?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = undefined;
            this._clientId = undefined;
            this._clientSecret.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = value.clientAuthenticationMethod;
            this._clientId = value.clientId;
            this._clientSecret.internalValue = value.clientSecret;
        }
    }

    // client_authentication_method - computed: true, optional: true, required: false
    private _clientAuthenticationMethod?: string; 
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }
    public set clientAuthenticationMethod(value: string) {
        this._clientAuthenticationMethod = value;
    }
    public resetClientAuthenticationMethod() {
        this._clientAuthenticationMethod = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationMethodInput() {
        return this._clientAuthenticationMethod;
    }

    // client_id - computed: true, optional: true, required: false
    private _clientId?: string; 
    public get clientId() {
        return this.getStringAttribute('client_id');
    }
    public set clientId(value: string) {
        this._clientId = value;
    }
    public resetClientId() {
        this._clientId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientIdInput() {
        return this._clientId;
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference(this, "client_secret");
    public get clientSecret() {
        return this._clientSecret;
    }
    public putClientSecret(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationClientSecretProperty) {
        this._clientSecret.internalValue = value;
    }
    public resetClientSecret() {
        this._clientSecret.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CcCredentialProvider#client_authentication_configuration}
    */
    readonly clientAuthenticationConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
        }
    }

    // client_authentication_configuration - computed: true, optional: true, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }
    public putClientAuthenticationConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationClientAuthenticationConfigurationProperty) {
        this._clientAuthenticationConfiguration.internalValue = value;
    }
    public resetClientAuthenticationConfiguration() {
        this._clientAuthenticationConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationConfigurationInput() {
        return this._clientAuthenticationConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CcCredentialProvider#json_key}
    */
    readonly jsonKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CcCredentialProvider#secret_id}
    */
    readonly secretId?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._jsonKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.jsonKey = this._jsonKey;
        }
        if (this._secretId !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretId = this._secretId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._jsonKey = undefined;
            this._secretId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._jsonKey = value.jsonKey;
            this._secretId = value.secretId;
        }
    }

    // json_key - computed: true, optional: true, required: false
    private _jsonKey?: string; 
    public get jsonKey() {
        return this.getStringAttribute('json_key');
    }
    public set jsonKey(value: string) {
        this._jsonKey = value;
    }
    public resetJsonKey() {
        this._jsonKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get jsonKeyInput() {
        return this._jsonKey;
    }

    // secret_id - computed: true, optional: true, required: false
    private _secretId?: string; 
    public get secretId() {
        return this.getStringAttribute('secret_id');
    }
    public set secretId(value: string) {
        this._secretId = value;
    }
    public resetSecretId() {
        this._secretId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretIdInput() {
        return this._secretId;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CcCredentialProvider#client_secret_reference}
    */
    readonly clientSecretReference?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientSecret !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret;
        }
        if (this._clientSecretReference?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientSecret = undefined;
            this._clientSecretReference.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientSecret = value.clientSecret;
            this._clientSecretReference.internalValue = value.clientSecretReference;
        }
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret?: string; 
    public get clientSecret() {
        return this.getStringAttribute('client_secret');
    }
    public set clientSecret(value: string) {
        this._clientSecret = value;
    }
    public resetClientSecret() {
        this._clientSecret = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret;
    }

    // client_secret_reference - computed: true, optional: true, required: false
    private _clientSecretReference = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference(this, "client_secret_reference");
    public get clientSecretReference() {
        return this._clientSecretReference;
    }
    public putClientSecretReference(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty) {
        this._clientSecretReference.internalValue = value;
    }
    public resetClientSecretReference() {
        this._clientSecretReference.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretReferenceInput() {
        return this._clientSecretReference.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CcCredentialProvider#client_authentication_method}
    */
    readonly clientAuthenticationMethod?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CcCredentialProvider#client_id}
    */
    readonly clientId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationMethod !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
        }
        if (this._clientId !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientId = this._clientId;
        }
        if (this._clientSecret?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = undefined;
            this._clientId = undefined;
            this._clientSecret.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = value.clientAuthenticationMethod;
            this._clientId = value.clientId;
            this._clientSecret.internalValue = value.clientSecret;
        }
    }

    // client_authentication_method - computed: true, optional: true, required: false
    private _clientAuthenticationMethod?: string; 
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }
    public set clientAuthenticationMethod(value: string) {
        this._clientAuthenticationMethod = value;
    }
    public resetClientAuthenticationMethod() {
        this._clientAuthenticationMethod = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationMethodInput() {
        return this._clientAuthenticationMethod;
    }

    // client_id - computed: true, optional: true, required: false
    private _clientId?: string; 
    public get clientId() {
        return this.getStringAttribute('client_id');
    }
    public set clientId(value: string) {
        this._clientId = value;
    }
    public resetClientId() {
        this._clientId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientIdInput() {
        return this._clientId;
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference(this, "client_secret");
    public get clientSecret() {
        return this._clientSecret;
    }
    public putClientSecret(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationClientSecretProperty) {
        this._clientSecret.internalValue = value;
    }
    public resetClientSecret() {
        this._clientSecret.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CcCredentialProvider#client_authentication_configuration}
    */
    readonly clientAuthenticationConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
        }
    }

    // client_authentication_configuration - computed: true, optional: true, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }
    public putClientAuthenticationConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationClientAuthenticationConfigurationProperty) {
        this._clientAuthenticationConfiguration.internalValue = value;
    }
    public resetClientAuthenticationConfiguration() {
        this._clientAuthenticationConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationConfigurationInput() {
        return this._clientAuthenticationConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CcCredentialProvider#json_key}
    */
    readonly jsonKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CcCredentialProvider#secret_id}
    */
    readonly secretId?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._jsonKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.jsonKey = this._jsonKey;
        }
        if (this._secretId !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretId = this._secretId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._jsonKey = undefined;
            this._secretId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._jsonKey = value.jsonKey;
            this._secretId = value.secretId;
        }
    }

    // json_key - computed: true, optional: true, required: false
    private _jsonKey?: string; 
    public get jsonKey() {
        return this.getStringAttribute('json_key');
    }
    public set jsonKey(value: string) {
        this._jsonKey = value;
    }
    public resetJsonKey() {
        this._jsonKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get jsonKeyInput() {
        return this._jsonKey;
    }

    // secret_id - computed: true, optional: true, required: false
    private _secretId?: string; 
    public get secretId() {
        return this.getStringAttribute('secret_id');
    }
    public set secretId(value: string) {
        this._secretId = value;
    }
    public resetSecretId() {
        this._secretId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretIdInput() {
        return this._secretId;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CcCredentialProvider#client_secret_reference}
    */
    readonly clientSecretReference?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientSecret !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret;
        }
        if (this._clientSecretReference?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientSecret = undefined;
            this._clientSecretReference.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientSecret = value.clientSecret;
            this._clientSecretReference.internalValue = value.clientSecretReference;
        }
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret?: string; 
    public get clientSecret() {
        return this.getStringAttribute('client_secret');
    }
    public set clientSecret(value: string) {
        this._clientSecret = value;
    }
    public resetClientSecret() {
        this._clientSecret = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret;
    }

    // client_secret_reference - computed: true, optional: true, required: false
    private _clientSecretReference = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference(this, "client_secret_reference");
    public get clientSecretReference() {
        return this._clientSecretReference;
    }
    public putClientSecretReference(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty) {
        this._clientSecretReference.internalValue = value;
    }
    public resetClientSecretReference() {
        this._clientSecretReference.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretReferenceInput() {
        return this._clientSecretReference.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CcCredentialProvider#client_authentication_method}
    */
    readonly clientAuthenticationMethod?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CcCredentialProvider#client_id}
    */
    readonly clientId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationMethod !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
        }
        if (this._clientId !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientId = this._clientId;
        }
        if (this._clientSecret?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = undefined;
            this._clientId = undefined;
            this._clientSecret.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = value.clientAuthenticationMethod;
            this._clientId = value.clientId;
            this._clientSecret.internalValue = value.clientSecret;
        }
    }

    // client_authentication_method - computed: true, optional: true, required: false
    private _clientAuthenticationMethod?: string; 
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }
    public set clientAuthenticationMethod(value: string) {
        this._clientAuthenticationMethod = value;
    }
    public resetClientAuthenticationMethod() {
        this._clientAuthenticationMethod = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationMethodInput() {
        return this._clientAuthenticationMethod;
    }

    // client_id - computed: true, optional: true, required: false
    private _clientId?: string; 
    public get clientId() {
        return this.getStringAttribute('client_id');
    }
    public set clientId(value: string) {
        this._clientId = value;
    }
    public resetClientId() {
        this._clientId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientIdInput() {
        return this._clientId;
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference(this, "client_secret");
    public get clientSecret() {
        return this._clientSecret;
    }
    public putClientSecret(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationClientSecretProperty) {
        this._clientSecret.internalValue = value;
    }
    public resetClientSecret() {
        this._clientSecret.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CcCredentialProvider#client_authentication_configuration}
    */
    readonly clientAuthenticationConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
        }
    }

    // client_authentication_configuration - computed: true, optional: true, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }
    public putClientAuthenticationConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationClientAuthenticationConfigurationProperty) {
        this._clientAuthenticationConfiguration.internalValue = value;
    }
    public resetClientAuthenticationConfiguration() {
        this._clientAuthenticationConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationConfigurationInput() {
        return this._clientAuthenticationConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CcCredentialProvider#json_key}
    */
    readonly jsonKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CcCredentialProvider#secret_id}
    */
    readonly secretId?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._jsonKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.jsonKey = this._jsonKey;
        }
        if (this._secretId !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretId = this._secretId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._jsonKey = undefined;
            this._secretId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._jsonKey = value.jsonKey;
            this._secretId = value.secretId;
        }
    }

    // json_key - computed: true, optional: true, required: false
    private _jsonKey?: string; 
    public get jsonKey() {
        return this.getStringAttribute('json_key');
    }
    public set jsonKey(value: string) {
        this._jsonKey = value;
    }
    public resetJsonKey() {
        this._jsonKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get jsonKeyInput() {
        return this._jsonKey;
    }

    // secret_id - computed: true, optional: true, required: false
    private _secretId?: string; 
    public get secretId() {
        return this.getStringAttribute('secret_id');
    }
    public set secretId(value: string) {
        this._secretId = value;
    }
    public resetSecretId() {
        this._secretId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretIdInput() {
        return this._secretId;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CcCredentialProvider#client_secret_reference}
    */
    readonly clientSecretReference?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientSecret !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret;
        }
        if (this._clientSecretReference?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientSecret = undefined;
            this._clientSecretReference.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientSecret = value.clientSecret;
            this._clientSecretReference.internalValue = value.clientSecretReference;
        }
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret?: string; 
    public get clientSecret() {
        return this.getStringAttribute('client_secret');
    }
    public set clientSecret(value: string) {
        this._clientSecret = value;
    }
    public resetClientSecret() {
        this._clientSecret = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret;
    }

    // client_secret_reference - computed: true, optional: true, required: false
    private _clientSecretReference = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference(this, "client_secret_reference");
    public get clientSecretReference() {
        return this._clientSecretReference;
    }
    public putClientSecretReference(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty) {
        this._clientSecretReference.internalValue = value;
    }
    public resetClientSecretReference() {
        this._clientSecretReference.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretReferenceInput() {
        return this._clientSecretReference.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CcCredentialProvider#client_authentication_method}
    */
    readonly clientAuthenticationMethod?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CcCredentialProvider#client_id}
    */
    readonly clientId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationMethod !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
        }
        if (this._clientId !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientId = this._clientId;
        }
        if (this._clientSecret?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = undefined;
            this._clientId = undefined;
            this._clientSecret.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = value.clientAuthenticationMethod;
            this._clientId = value.clientId;
            this._clientSecret.internalValue = value.clientSecret;
        }
    }

    // client_authentication_method - computed: true, optional: true, required: false
    private _clientAuthenticationMethod?: string; 
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }
    public set clientAuthenticationMethod(value: string) {
        this._clientAuthenticationMethod = value;
    }
    public resetClientAuthenticationMethod() {
        this._clientAuthenticationMethod = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationMethodInput() {
        return this._clientAuthenticationMethod;
    }

    // client_id - computed: true, optional: true, required: false
    private _clientId?: string; 
    public get clientId() {
        return this.getStringAttribute('client_id');
    }
    public set clientId(value: string) {
        this._clientId = value;
    }
    public resetClientId() {
        this._clientId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientIdInput() {
        return this._clientId;
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference(this, "client_secret");
    public get clientSecret() {
        return this._clientSecret;
    }
    public putClientSecret(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationClientSecretProperty) {
        this._clientSecret.internalValue = value;
    }
    public resetClientSecret() {
        this._clientSecret.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty {
    /**
    * Amazon Resource Name of a credential provider. Service-generated and stable for the life of
    * the provider. The ARN embeds the parent pool, so it identifies the provider on its own without
    * a separate pool identifier. Use it in IAM policies and anywhere an operation accepts a
    * credential provider identifier.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider CcCredentialProvider#credential_provider}
    */
    readonly credentialProvider?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider_self CcCredentialProvider#credential_provider_self}
    */
    readonly credentialProviderSelf?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#iam_identity_center CcCredentialProvider#iam_identity_center}
    */
    readonly iamIdentityCenter?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._credentialProvider !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialProvider = this._credentialProvider;
        }
        if (this._credentialProviderSelf !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialProviderSelf = this._credentialProviderSelf;
        }
        if (this._iamIdentityCenter !== undefined) {
            hasAnyValues = true;
            internalValueResult.iamIdentityCenter = this._iamIdentityCenter;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._credentialProvider = undefined;
            this._credentialProviderSelf = undefined;
            this._iamIdentityCenter = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._credentialProvider = value.credentialProvider;
            this._credentialProviderSelf = value.credentialProviderSelf;
            this._iamIdentityCenter = value.iamIdentityCenter;
        }
    }

    // credential_provider - computed: true, optional: true, required: false
    private _credentialProvider?: string; 
    public get credentialProvider() {
        return this.getStringAttribute('credential_provider');
    }
    public set credentialProvider(value: string) {
        this._credentialProvider = value;
    }
    public resetCredentialProvider() {
        this._credentialProvider = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderInput() {
        return this._credentialProvider;
    }

    // credential_provider_self - computed: true, optional: true, required: false
    private _credentialProviderSelf?: string; 
    public get credentialProviderSelf() {
        return this.getStringAttribute('credential_provider_self');
    }
    public set credentialProviderSelf(value: string) {
        this._credentialProviderSelf = value;
    }
    public resetCredentialProviderSelf() {
        this._credentialProviderSelf = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderSelfInput() {
        return this._credentialProviderSelf;
    }

    // iam_identity_center - computed: true, optional: true, required: false
    private _iamIdentityCenter?: string; 
    public get iamIdentityCenter() {
        return this.getStringAttribute('iam_identity_center');
    }
    public set iamIdentityCenter(value: string) {
        this._iamIdentityCenter = value;
    }
    public resetIamIdentityCenter() {
        this._iamIdentityCenter = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get iamIdentityCenterInput() {
        return this._iamIdentityCenter;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_content CcCredentialProvider#actor_token_content}
    */
    readonly actorTokenContent?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_scopes CcCredentialProvider#actor_token_scopes}
    */
    readonly actorTokenScopes?: string[];
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._actorTokenContent !== undefined) {
            hasAnyValues = true;
            internalValueResult.actorTokenContent = this._actorTokenContent;
        }
        if (this._actorTokenScopes !== undefined) {
            hasAnyValues = true;
            internalValueResult.actorTokenScopes = this._actorTokenScopes;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._actorTokenContent = undefined;
            this._actorTokenScopes = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._actorTokenContent = value.actorTokenContent;
            this._actorTokenScopes = value.actorTokenScopes;
        }
    }

    // actor_token_content - computed: true, optional: true, required: false
    private _actorTokenContent?: string; 
    public get actorTokenContent() {
        return this.getStringAttribute('actor_token_content');
    }
    public set actorTokenContent(value: string) {
        this._actorTokenContent = value;
    }
    public resetActorTokenContent() {
        this._actorTokenContent = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get actorTokenContentInput() {
        return this._actorTokenContent;
    }

    // actor_token_scopes - computed: true, optional: true, required: false
    private _actorTokenScopes?: string[]; 
    public get actorTokenScopes() {
        return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
    }
    public set actorTokenScopes(value: string[]) {
        this._actorTokenScopes = value;
    }
    public resetActorTokenScopes() {
        this._actorTokenScopes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get actorTokenScopesInput() {
        return this._actorTokenScopes;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CcCredentialProvider#json_key}
    */
    readonly jsonKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CcCredentialProvider#secret_id}
    */
    readonly secretId?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._jsonKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.jsonKey = this._jsonKey;
        }
        if (this._secretId !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretId = this._secretId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._jsonKey = undefined;
            this._secretId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._jsonKey = value.jsonKey;
            this._secretId = value.secretId;
        }
    }

    // json_key - computed: true, optional: true, required: false
    private _jsonKey?: string; 
    public get jsonKey() {
        return this.getStringAttribute('json_key');
    }
    public set jsonKey(value: string) {
        this._jsonKey = value;
    }
    public resetJsonKey() {
        this._jsonKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get jsonKeyInput() {
        return this._jsonKey;
    }

    // secret_id - computed: true, optional: true, required: false
    private _secretId?: string; 
    public get secretId() {
        return this.getStringAttribute('secret_id');
    }
    public set secretId(value: string) {
        this._secretId = value;
    }
    public resetSecretId() {
        this._secretId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretIdInput() {
        return this._secretId;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CcCredentialProvider#client_secret_reference}
    */
    readonly clientSecretReference?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientSecret !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret;
        }
        if (this._clientSecretReference?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientSecret = undefined;
            this._clientSecretReference.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientSecret = value.clientSecret;
            this._clientSecretReference.internalValue = value.clientSecretReference;
        }
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret?: string; 
    public get clientSecret() {
        return this.getStringAttribute('client_secret');
    }
    public set clientSecret(value: string) {
        this._clientSecret = value;
    }
    public resetClientSecret() {
        this._clientSecret = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret;
    }

    // client_secret_reference - computed: true, optional: true, required: false
    private _clientSecretReference = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference(this, "client_secret_reference");
    public get clientSecretReference() {
        return this._clientSecretReference;
    }
    public putClientSecretReference(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty) {
        this._clientSecretReference.internalValue = value;
    }
    public resetClientSecretReference() {
        this._clientSecretReference.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretReferenceInput() {
        return this._clientSecretReference.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CcCredentialProvider#client_authentication_method}
    */
    readonly clientAuthenticationMethod?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CcCredentialProvider#client_id}
    */
    readonly clientId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationMethod !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
        }
        if (this._clientId !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientId = this._clientId;
        }
        if (this._clientSecret?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = undefined;
            this._clientId = undefined;
            this._clientSecret.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = value.clientAuthenticationMethod;
            this._clientId = value.clientId;
            this._clientSecret.internalValue = value.clientSecret;
        }
    }

    // client_authentication_method - computed: true, optional: true, required: false
    private _clientAuthenticationMethod?: string; 
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }
    public set clientAuthenticationMethod(value: string) {
        this._clientAuthenticationMethod = value;
    }
    public resetClientAuthenticationMethod() {
        this._clientAuthenticationMethod = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationMethodInput() {
        return this._clientAuthenticationMethod;
    }

    // client_id - computed: true, optional: true, required: false
    private _clientId?: string; 
    public get clientId() {
        return this.getStringAttribute('client_id');
    }
    public set clientId(value: string) {
        this._clientId = value;
    }
    public resetClientId() {
        this._clientId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientIdInput() {
        return this._clientId;
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyOutputReference(this, "client_secret");
    public get clientSecret() {
        return this._clientSecret;
    }
    public putClientSecret(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty) {
        this._clientSecret.internalValue = value;
    }
    public resetClientSecret() {
        this._clientSecret.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#no_client CcCredentialProvider#no_client}
    */
    readonly noClient?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#requester_client_authentication_configuration CcCredentialProvider#requester_client_authentication_configuration}
    */
    readonly requesterClientAuthenticationConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._noClient !== undefined) {
            hasAnyValues = true;
            internalValueResult.noClient = this._noClient;
        }
        if (this._requesterClientAuthenticationConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.requesterClientAuthenticationConfiguration = this._requesterClientAuthenticationConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._noClient = undefined;
            this._requesterClientAuthenticationConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._noClient = value.noClient;
            this._requesterClientAuthenticationConfiguration.internalValue = value.requesterClientAuthenticationConfiguration;
        }
    }

    // no_client - computed: true, optional: true, required: false
    private _noClient?: string; 
    public get noClient() {
        return this.getStringAttribute('no_client');
    }
    public set noClient(value: string) {
        this._noClient = value;
    }
    public resetNoClient() {
        this._noClient = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get noClientInput() {
        return this._noClient;
    }

    // requester_client_authentication_configuration - computed: true, optional: true, required: false
    private _requesterClientAuthenticationConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference(this, "requester_client_authentication_configuration");
    public get requesterClientAuthenticationConfiguration() {
        return this._requesterClientAuthenticationConfiguration;
    }
    public putRequesterClientAuthenticationConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty) {
        this._requesterClientAuthenticationConfiguration.internalValue = value;
    }
    public resetRequesterClientAuthenticationConfiguration() {
        this._requesterClientAuthenticationConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get requesterClientAuthenticationConfigurationInput() {
        return this._requesterClientAuthenticationConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#subject_token_source CcCredentialProvider#subject_token_source}
    */
    readonly subjectTokenSource?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_actor_configuration CcCredentialProvider#token_exchange_actor_configuration}
    */
    readonly tokenExchangeActorConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_requester_configuration CcCredentialProvider#token_exchange_requester_configuration}
    */
    readonly tokenExchangeRequesterConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._subjectTokenSource?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.subjectTokenSource = this._subjectTokenSource?.internalValue;
        }
        if (this._tokenExchangeActorConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.tokenExchangeActorConfiguration = this._tokenExchangeActorConfiguration?.internalValue;
        }
        if (this._tokenExchangeRequesterConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.tokenExchangeRequesterConfiguration = this._tokenExchangeRequesterConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._subjectTokenSource.internalValue = undefined;
            this._tokenExchangeActorConfiguration.internalValue = undefined;
            this._tokenExchangeRequesterConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._subjectTokenSource.internalValue = value.subjectTokenSource;
            this._tokenExchangeActorConfiguration.internalValue = value.tokenExchangeActorConfiguration;
            this._tokenExchangeRequesterConfiguration.internalValue = value.tokenExchangeRequesterConfiguration;
        }
    }

    // subject_token_source - computed: true, optional: true, required: false
    private _subjectTokenSource = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference(this, "subject_token_source");
    public get subjectTokenSource() {
        return this._subjectTokenSource;
    }
    public putSubjectTokenSource(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty) {
        this._subjectTokenSource.internalValue = value;
    }
    public resetSubjectTokenSource() {
        this._subjectTokenSource.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get subjectTokenSourceInput() {
        return this._subjectTokenSource.internalValue;
    }

    // token_exchange_actor_configuration - computed: true, optional: true, required: false
    private _tokenExchangeActorConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference(this, "token_exchange_actor_configuration");
    public get tokenExchangeActorConfiguration() {
        return this._tokenExchangeActorConfiguration;
    }
    public putTokenExchangeActorConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty) {
        this._tokenExchangeActorConfiguration.internalValue = value;
    }
    public resetTokenExchangeActorConfiguration() {
        this._tokenExchangeActorConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tokenExchangeActorConfigurationInput() {
        return this._tokenExchangeActorConfiguration.internalValue;
    }

    // token_exchange_requester_configuration - computed: true, optional: true, required: false
    private _tokenExchangeRequesterConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference(this, "token_exchange_requester_configuration");
    public get tokenExchangeRequesterConfiguration() {
        return this._tokenExchangeRequesterConfiguration;
    }
    public putTokenExchangeRequesterConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty) {
        this._tokenExchangeRequesterConfiguration.internalValue = value;
    }
    public resetTokenExchangeRequesterConfiguration() {
        this._tokenExchangeRequesterConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tokenExchangeRequesterConfigurationInput() {
        return this._tokenExchangeRequesterConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CcCredentialProvider#client_authentication_configuration}
    */
    readonly clientAuthenticationConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#on_behalf_of_token_exchange_configuration CcCredentialProvider#on_behalf_of_token_exchange_configuration}
    */
    readonly onBehalfOfTokenExchangeConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#tenant_id CcCredentialProvider#tenant_id}
    */
    readonly tenantId?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
        }
        if (this._onBehalfOfTokenExchangeConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.onBehalfOfTokenExchangeConfiguration = this._onBehalfOfTokenExchangeConfiguration?.internalValue;
        }
        if (this._tenantId !== undefined) {
            hasAnyValues = true;
            internalValueResult.tenantId = this._tenantId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = undefined;
            this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
            this._tenantId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
            this._onBehalfOfTokenExchangeConfiguration.internalValue = value.onBehalfOfTokenExchangeConfiguration;
            this._tenantId = value.tenantId;
        }
    }

    // client_authentication_configuration - computed: true, optional: true, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }
    public putClientAuthenticationConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationClientAuthenticationConfigurationProperty) {
        this._clientAuthenticationConfiguration.internalValue = value;
    }
    public resetClientAuthenticationConfiguration() {
        this._clientAuthenticationConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationConfigurationInput() {
        return this._clientAuthenticationConfiguration.internalValue;
    }

    // on_behalf_of_token_exchange_configuration - computed: true, optional: true, required: false
    private _onBehalfOfTokenExchangeConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference(this, "on_behalf_of_token_exchange_configuration");
    public get onBehalfOfTokenExchangeConfiguration() {
        return this._onBehalfOfTokenExchangeConfiguration;
    }
    public putOnBehalfOfTokenExchangeConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationOnBehalfOfTokenExchangeConfigurationProperty) {
        this._onBehalfOfTokenExchangeConfiguration.internalValue = value;
    }
    public resetOnBehalfOfTokenExchangeConfiguration() {
        this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get onBehalfOfTokenExchangeConfigurationInput() {
        return this._onBehalfOfTokenExchangeConfiguration.internalValue;
    }

    // tenant_id - computed: true, optional: true, required: false
    private _tenantId?: string; 
    public get tenantId() {
        return this.getStringAttribute('tenant_id');
    }
    public set tenantId(value: string) {
        this._tenantId = value;
    }
    public resetTenantId() {
        this._tenantId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tenantIdInput() {
        return this._tenantId;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CcCredentialProvider#json_key}
    */
    readonly jsonKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CcCredentialProvider#secret_id}
    */
    readonly secretId?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._jsonKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.jsonKey = this._jsonKey;
        }
        if (this._secretId !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretId = this._secretId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._jsonKey = undefined;
            this._secretId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._jsonKey = value.jsonKey;
            this._secretId = value.secretId;
        }
    }

    // json_key - computed: true, optional: true, required: false
    private _jsonKey?: string; 
    public get jsonKey() {
        return this.getStringAttribute('json_key');
    }
    public set jsonKey(value: string) {
        this._jsonKey = value;
    }
    public resetJsonKey() {
        this._jsonKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get jsonKeyInput() {
        return this._jsonKey;
    }

    // secret_id - computed: true, optional: true, required: false
    private _secretId?: string; 
    public get secretId() {
        return this.getStringAttribute('secret_id');
    }
    public set secretId(value: string) {
        this._secretId = value;
    }
    public resetSecretId() {
        this._secretId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretIdInput() {
        return this._secretId;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CcCredentialProvider#client_secret_reference}
    */
    readonly clientSecretReference?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientSecret !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret;
        }
        if (this._clientSecretReference?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientSecret = undefined;
            this._clientSecretReference.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientSecret = value.clientSecret;
            this._clientSecretReference.internalValue = value.clientSecretReference;
        }
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret?: string; 
    public get clientSecret() {
        return this.getStringAttribute('client_secret');
    }
    public set clientSecret(value: string) {
        this._clientSecret = value;
    }
    public resetClientSecret() {
        this._clientSecret = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret;
    }

    // client_secret_reference - computed: true, optional: true, required: false
    private _clientSecretReference = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference(this, "client_secret_reference");
    public get clientSecretReference() {
        return this._clientSecretReference;
    }
    public putClientSecretReference(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty) {
        this._clientSecretReference.internalValue = value;
    }
    public resetClientSecretReference() {
        this._clientSecretReference.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretReferenceInput() {
        return this._clientSecretReference.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CcCredentialProvider#client_authentication_method}
    */
    readonly clientAuthenticationMethod?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CcCredentialProvider#client_id}
    */
    readonly clientId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationMethod !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
        }
        if (this._clientId !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientId = this._clientId;
        }
        if (this._clientSecret?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = undefined;
            this._clientId = undefined;
            this._clientSecret.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = value.clientAuthenticationMethod;
            this._clientId = value.clientId;
            this._clientSecret.internalValue = value.clientSecret;
        }
    }

    // client_authentication_method - computed: true, optional: true, required: false
    private _clientAuthenticationMethod?: string; 
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }
    public set clientAuthenticationMethod(value: string) {
        this._clientAuthenticationMethod = value;
    }
    public resetClientAuthenticationMethod() {
        this._clientAuthenticationMethod = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationMethodInput() {
        return this._clientAuthenticationMethod;
    }

    // client_id - computed: true, optional: true, required: false
    private _clientId?: string; 
    public get clientId() {
        return this.getStringAttribute('client_id');
    }
    public set clientId(value: string) {
        this._clientId = value;
    }
    public resetClientId() {
        this._clientId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientIdInput() {
        return this._clientId;
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference(this, "client_secret");
    public get clientSecret() {
        return this._clientSecret;
    }
    public putClientSecret(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationClientSecretProperty) {
        this._clientSecret.internalValue = value;
    }
    public resetClientSecret() {
        this._clientSecret.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty {
    /**
    * Amazon Resource Name of a credential provider. Service-generated and stable for the life of
    * the provider. The ARN embeds the parent pool, so it identifies the provider on its own without
    * a separate pool identifier. Use it in IAM policies and anywhere an operation accepts a
    * credential provider identifier.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider CcCredentialProvider#credential_provider}
    */
    readonly credentialProvider?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider_self CcCredentialProvider#credential_provider_self}
    */
    readonly credentialProviderSelf?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#iam_identity_center CcCredentialProvider#iam_identity_center}
    */
    readonly iamIdentityCenter?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._credentialProvider !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialProvider = this._credentialProvider;
        }
        if (this._credentialProviderSelf !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialProviderSelf = this._credentialProviderSelf;
        }
        if (this._iamIdentityCenter !== undefined) {
            hasAnyValues = true;
            internalValueResult.iamIdentityCenter = this._iamIdentityCenter;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._credentialProvider = undefined;
            this._credentialProviderSelf = undefined;
            this._iamIdentityCenter = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._credentialProvider = value.credentialProvider;
            this._credentialProviderSelf = value.credentialProviderSelf;
            this._iamIdentityCenter = value.iamIdentityCenter;
        }
    }

    // credential_provider - computed: true, optional: true, required: false
    private _credentialProvider?: string; 
    public get credentialProvider() {
        return this.getStringAttribute('credential_provider');
    }
    public set credentialProvider(value: string) {
        this._credentialProvider = value;
    }
    public resetCredentialProvider() {
        this._credentialProvider = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderInput() {
        return this._credentialProvider;
    }

    // credential_provider_self - computed: true, optional: true, required: false
    private _credentialProviderSelf?: string; 
    public get credentialProviderSelf() {
        return this.getStringAttribute('credential_provider_self');
    }
    public set credentialProviderSelf(value: string) {
        this._credentialProviderSelf = value;
    }
    public resetCredentialProviderSelf() {
        this._credentialProviderSelf = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderSelfInput() {
        return this._credentialProviderSelf;
    }

    // iam_identity_center - computed: true, optional: true, required: false
    private _iamIdentityCenter?: string; 
    public get iamIdentityCenter() {
        return this.getStringAttribute('iam_identity_center');
    }
    public set iamIdentityCenter(value: string) {
        this._iamIdentityCenter = value;
    }
    public resetIamIdentityCenter() {
        this._iamIdentityCenter = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get iamIdentityCenterInput() {
        return this._iamIdentityCenter;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_content CcCredentialProvider#actor_token_content}
    */
    readonly actorTokenContent?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_scopes CcCredentialProvider#actor_token_scopes}
    */
    readonly actorTokenScopes?: string[];
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._actorTokenContent !== undefined) {
            hasAnyValues = true;
            internalValueResult.actorTokenContent = this._actorTokenContent;
        }
        if (this._actorTokenScopes !== undefined) {
            hasAnyValues = true;
            internalValueResult.actorTokenScopes = this._actorTokenScopes;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._actorTokenContent = undefined;
            this._actorTokenScopes = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._actorTokenContent = value.actorTokenContent;
            this._actorTokenScopes = value.actorTokenScopes;
        }
    }

    // actor_token_content - computed: true, optional: true, required: false
    private _actorTokenContent?: string; 
    public get actorTokenContent() {
        return this.getStringAttribute('actor_token_content');
    }
    public set actorTokenContent(value: string) {
        this._actorTokenContent = value;
    }
    public resetActorTokenContent() {
        this._actorTokenContent = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get actorTokenContentInput() {
        return this._actorTokenContent;
    }

    // actor_token_scopes - computed: true, optional: true, required: false
    private _actorTokenScopes?: string[]; 
    public get actorTokenScopes() {
        return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
    }
    public set actorTokenScopes(value: string[]) {
        this._actorTokenScopes = value;
    }
    public resetActorTokenScopes() {
        this._actorTokenScopes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get actorTokenScopesInput() {
        return this._actorTokenScopes;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CcCredentialProvider#json_key}
    */
    readonly jsonKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CcCredentialProvider#secret_id}
    */
    readonly secretId?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._jsonKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.jsonKey = this._jsonKey;
        }
        if (this._secretId !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretId = this._secretId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._jsonKey = undefined;
            this._secretId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._jsonKey = value.jsonKey;
            this._secretId = value.secretId;
        }
    }

    // json_key - computed: true, optional: true, required: false
    private _jsonKey?: string; 
    public get jsonKey() {
        return this.getStringAttribute('json_key');
    }
    public set jsonKey(value: string) {
        this._jsonKey = value;
    }
    public resetJsonKey() {
        this._jsonKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get jsonKeyInput() {
        return this._jsonKey;
    }

    // secret_id - computed: true, optional: true, required: false
    private _secretId?: string; 
    public get secretId() {
        return this.getStringAttribute('secret_id');
    }
    public set secretId(value: string) {
        this._secretId = value;
    }
    public resetSecretId() {
        this._secretId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretIdInput() {
        return this._secretId;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CcCredentialProvider#client_secret_reference}
    */
    readonly clientSecretReference?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientSecret !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret;
        }
        if (this._clientSecretReference?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientSecret = undefined;
            this._clientSecretReference.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientSecret = value.clientSecret;
            this._clientSecretReference.internalValue = value.clientSecretReference;
        }
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret?: string; 
    public get clientSecret() {
        return this.getStringAttribute('client_secret');
    }
    public set clientSecret(value: string) {
        this._clientSecret = value;
    }
    public resetClientSecret() {
        this._clientSecret = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret;
    }

    // client_secret_reference - computed: true, optional: true, required: false
    private _clientSecretReference = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference(this, "client_secret_reference");
    public get clientSecretReference() {
        return this._clientSecretReference;
    }
    public putClientSecretReference(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty) {
        this._clientSecretReference.internalValue = value;
    }
    public resetClientSecretReference() {
        this._clientSecretReference.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretReferenceInput() {
        return this._clientSecretReference.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CcCredentialProvider#client_authentication_method}
    */
    readonly clientAuthenticationMethod?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CcCredentialProvider#client_id}
    */
    readonly clientId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationMethod !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
        }
        if (this._clientId !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientId = this._clientId;
        }
        if (this._clientSecret?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = undefined;
            this._clientId = undefined;
            this._clientSecret.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = value.clientAuthenticationMethod;
            this._clientId = value.clientId;
            this._clientSecret.internalValue = value.clientSecret;
        }
    }

    // client_authentication_method - computed: true, optional: true, required: false
    private _clientAuthenticationMethod?: string; 
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }
    public set clientAuthenticationMethod(value: string) {
        this._clientAuthenticationMethod = value;
    }
    public resetClientAuthenticationMethod() {
        this._clientAuthenticationMethod = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationMethodInput() {
        return this._clientAuthenticationMethod;
    }

    // client_id - computed: true, optional: true, required: false
    private _clientId?: string; 
    public get clientId() {
        return this.getStringAttribute('client_id');
    }
    public set clientId(value: string) {
        this._clientId = value;
    }
    public resetClientId() {
        this._clientId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientIdInput() {
        return this._clientId;
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyOutputReference(this, "client_secret");
    public get clientSecret() {
        return this._clientSecret;
    }
    public putClientSecret(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty) {
        this._clientSecret.internalValue = value;
    }
    public resetClientSecret() {
        this._clientSecret.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#no_client CcCredentialProvider#no_client}
    */
    readonly noClient?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#requester_client_authentication_configuration CcCredentialProvider#requester_client_authentication_configuration}
    */
    readonly requesterClientAuthenticationConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._noClient !== undefined) {
            hasAnyValues = true;
            internalValueResult.noClient = this._noClient;
        }
        if (this._requesterClientAuthenticationConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.requesterClientAuthenticationConfiguration = this._requesterClientAuthenticationConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._noClient = undefined;
            this._requesterClientAuthenticationConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._noClient = value.noClient;
            this._requesterClientAuthenticationConfiguration.internalValue = value.requesterClientAuthenticationConfiguration;
        }
    }

    // no_client - computed: true, optional: true, required: false
    private _noClient?: string; 
    public get noClient() {
        return this.getStringAttribute('no_client');
    }
    public set noClient(value: string) {
        this._noClient = value;
    }
    public resetNoClient() {
        this._noClient = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get noClientInput() {
        return this._noClient;
    }

    // requester_client_authentication_configuration - computed: true, optional: true, required: false
    private _requesterClientAuthenticationConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference(this, "requester_client_authentication_configuration");
    public get requesterClientAuthenticationConfiguration() {
        return this._requesterClientAuthenticationConfiguration;
    }
    public putRequesterClientAuthenticationConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty) {
        this._requesterClientAuthenticationConfiguration.internalValue = value;
    }
    public resetRequesterClientAuthenticationConfiguration() {
        this._requesterClientAuthenticationConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get requesterClientAuthenticationConfigurationInput() {
        return this._requesterClientAuthenticationConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#subject_token_source CcCredentialProvider#subject_token_source}
    */
    readonly subjectTokenSource?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_actor_configuration CcCredentialProvider#token_exchange_actor_configuration}
    */
    readonly tokenExchangeActorConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_requester_configuration CcCredentialProvider#token_exchange_requester_configuration}
    */
    readonly tokenExchangeRequesterConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._subjectTokenSource?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.subjectTokenSource = this._subjectTokenSource?.internalValue;
        }
        if (this._tokenExchangeActorConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.tokenExchangeActorConfiguration = this._tokenExchangeActorConfiguration?.internalValue;
        }
        if (this._tokenExchangeRequesterConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.tokenExchangeRequesterConfiguration = this._tokenExchangeRequesterConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._subjectTokenSource.internalValue = undefined;
            this._tokenExchangeActorConfiguration.internalValue = undefined;
            this._tokenExchangeRequesterConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._subjectTokenSource.internalValue = value.subjectTokenSource;
            this._tokenExchangeActorConfiguration.internalValue = value.tokenExchangeActorConfiguration;
            this._tokenExchangeRequesterConfiguration.internalValue = value.tokenExchangeRequesterConfiguration;
        }
    }

    // subject_token_source - computed: true, optional: true, required: false
    private _subjectTokenSource = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference(this, "subject_token_source");
    public get subjectTokenSource() {
        return this._subjectTokenSource;
    }
    public putSubjectTokenSource(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty) {
        this._subjectTokenSource.internalValue = value;
    }
    public resetSubjectTokenSource() {
        this._subjectTokenSource.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get subjectTokenSourceInput() {
        return this._subjectTokenSource.internalValue;
    }

    // token_exchange_actor_configuration - computed: true, optional: true, required: false
    private _tokenExchangeActorConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference(this, "token_exchange_actor_configuration");
    public get tokenExchangeActorConfiguration() {
        return this._tokenExchangeActorConfiguration;
    }
    public putTokenExchangeActorConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty) {
        this._tokenExchangeActorConfiguration.internalValue = value;
    }
    public resetTokenExchangeActorConfiguration() {
        this._tokenExchangeActorConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tokenExchangeActorConfigurationInput() {
        return this._tokenExchangeActorConfiguration.internalValue;
    }

    // token_exchange_requester_configuration - computed: true, optional: true, required: false
    private _tokenExchangeRequesterConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference(this, "token_exchange_requester_configuration");
    public get tokenExchangeRequesterConfiguration() {
        return this._tokenExchangeRequesterConfiguration;
    }
    public putTokenExchangeRequesterConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty) {
        this._tokenExchangeRequesterConfiguration.internalValue = value;
    }
    public resetTokenExchangeRequesterConfiguration() {
        this._tokenExchangeRequesterConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tokenExchangeRequesterConfigurationInput() {
        return this._tokenExchangeRequesterConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CcCredentialProvider#client_authentication_configuration}
    */
    readonly clientAuthenticationConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#okta_domain CcCredentialProvider#okta_domain}
    */
    readonly oktaDomain?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#on_behalf_of_token_exchange_configuration CcCredentialProvider#on_behalf_of_token_exchange_configuration}
    */
    readonly onBehalfOfTokenExchangeConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
        }
        if (this._oktaDomain !== undefined) {
            hasAnyValues = true;
            internalValueResult.oktaDomain = this._oktaDomain;
        }
        if (this._onBehalfOfTokenExchangeConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.onBehalfOfTokenExchangeConfiguration = this._onBehalfOfTokenExchangeConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = undefined;
            this._oktaDomain = undefined;
            this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
            this._oktaDomain = value.oktaDomain;
            this._onBehalfOfTokenExchangeConfiguration.internalValue = value.onBehalfOfTokenExchangeConfiguration;
        }
    }

    // client_authentication_configuration - computed: true, optional: true, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }
    public putClientAuthenticationConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationClientAuthenticationConfigurationProperty) {
        this._clientAuthenticationConfiguration.internalValue = value;
    }
    public resetClientAuthenticationConfiguration() {
        this._clientAuthenticationConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationConfigurationInput() {
        return this._clientAuthenticationConfiguration.internalValue;
    }

    // okta_domain - computed: true, optional: true, required: false
    private _oktaDomain?: string; 
    public get oktaDomain() {
        return this.getStringAttribute('okta_domain');
    }
    public set oktaDomain(value: string) {
        this._oktaDomain = value;
    }
    public resetOktaDomain() {
        this._oktaDomain = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get oktaDomainInput() {
        return this._oktaDomain;
    }

    // on_behalf_of_token_exchange_configuration - computed: true, optional: true, required: false
    private _onBehalfOfTokenExchangeConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference(this, "on_behalf_of_token_exchange_configuration");
    public get onBehalfOfTokenExchangeConfiguration() {
        return this._onBehalfOfTokenExchangeConfiguration;
    }
    public putOnBehalfOfTokenExchangeConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationOnBehalfOfTokenExchangeConfigurationProperty) {
        this._onBehalfOfTokenExchangeConfiguration.internalValue = value;
    }
    public resetOnBehalfOfTokenExchangeConfiguration() {
        this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get onBehalfOfTokenExchangeConfigurationInput() {
        return this._onBehalfOfTokenExchangeConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CcCredentialProvider#json_key}
    */
    readonly jsonKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CcCredentialProvider#secret_id}
    */
    readonly secretId?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._jsonKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.jsonKey = this._jsonKey;
        }
        if (this._secretId !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretId = this._secretId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._jsonKey = undefined;
            this._secretId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._jsonKey = value.jsonKey;
            this._secretId = value.secretId;
        }
    }

    // json_key - computed: true, optional: true, required: false
    private _jsonKey?: string; 
    public get jsonKey() {
        return this.getStringAttribute('json_key');
    }
    public set jsonKey(value: string) {
        this._jsonKey = value;
    }
    public resetJsonKey() {
        this._jsonKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get jsonKeyInput() {
        return this._jsonKey;
    }

    // secret_id - computed: true, optional: true, required: false
    private _secretId?: string; 
    public get secretId() {
        return this.getStringAttribute('secret_id');
    }
    public set secretId(value: string) {
        this._secretId = value;
    }
    public resetSecretId() {
        this._secretId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretIdInput() {
        return this._secretId;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CcCredentialProvider#client_secret_reference}
    */
    readonly clientSecretReference?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientSecret !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret;
        }
        if (this._clientSecretReference?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientSecret = undefined;
            this._clientSecretReference.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientSecret = value.clientSecret;
            this._clientSecretReference.internalValue = value.clientSecretReference;
        }
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret?: string; 
    public get clientSecret() {
        return this.getStringAttribute('client_secret');
    }
    public set clientSecret(value: string) {
        this._clientSecret = value;
    }
    public resetClientSecret() {
        this._clientSecret = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret;
    }

    // client_secret_reference - computed: true, optional: true, required: false
    private _clientSecretReference = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference(this, "client_secret_reference");
    public get clientSecretReference() {
        return this._clientSecretReference;
    }
    public putClientSecretReference(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty) {
        this._clientSecretReference.internalValue = value;
    }
    public resetClientSecretReference() {
        this._clientSecretReference.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretReferenceInput() {
        return this._clientSecretReference.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CcCredentialProvider#client_authentication_method}
    */
    readonly clientAuthenticationMethod?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CcCredentialProvider#client_id}
    */
    readonly clientId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationMethod !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
        }
        if (this._clientId !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientId = this._clientId;
        }
        if (this._clientSecret?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = undefined;
            this._clientId = undefined;
            this._clientSecret.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = value.clientAuthenticationMethod;
            this._clientId = value.clientId;
            this._clientSecret.internalValue = value.clientSecret;
        }
    }

    // client_authentication_method - computed: true, optional: true, required: false
    private _clientAuthenticationMethod?: string; 
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }
    public set clientAuthenticationMethod(value: string) {
        this._clientAuthenticationMethod = value;
    }
    public resetClientAuthenticationMethod() {
        this._clientAuthenticationMethod = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationMethodInput() {
        return this._clientAuthenticationMethod;
    }

    // client_id - computed: true, optional: true, required: false
    private _clientId?: string; 
    public get clientId() {
        return this.getStringAttribute('client_id');
    }
    public set clientId(value: string) {
        this._clientId = value;
    }
    public resetClientId() {
        this._clientId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientIdInput() {
        return this._clientId;
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference(this, "client_secret");
    public get clientSecret() {
        return this._clientSecret;
    }
    public putClientSecret(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationClientSecretProperty) {
        this._clientSecret.internalValue = value;
    }
    public resetClientSecret() {
        this._clientSecret.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty {
    /**
    * Amazon Resource Name of a credential provider. Service-generated and stable for the life of
    * the provider. The ARN embeds the parent pool, so it identifies the provider on its own without
    * a separate pool identifier. Use it in IAM policies and anywhere an operation accepts a
    * credential provider identifier.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider CcCredentialProvider#credential_provider}
    */
    readonly credentialProvider?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#credential_provider_self CcCredentialProvider#credential_provider_self}
    */
    readonly credentialProviderSelf?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#iam_identity_center CcCredentialProvider#iam_identity_center}
    */
    readonly iamIdentityCenter?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._credentialProvider !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialProvider = this._credentialProvider;
        }
        if (this._credentialProviderSelf !== undefined) {
            hasAnyValues = true;
            internalValueResult.credentialProviderSelf = this._credentialProviderSelf;
        }
        if (this._iamIdentityCenter !== undefined) {
            hasAnyValues = true;
            internalValueResult.iamIdentityCenter = this._iamIdentityCenter;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._credentialProvider = undefined;
            this._credentialProviderSelf = undefined;
            this._iamIdentityCenter = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._credentialProvider = value.credentialProvider;
            this._credentialProviderSelf = value.credentialProviderSelf;
            this._iamIdentityCenter = value.iamIdentityCenter;
        }
    }

    // credential_provider - computed: true, optional: true, required: false
    private _credentialProvider?: string; 
    public get credentialProvider() {
        return this.getStringAttribute('credential_provider');
    }
    public set credentialProvider(value: string) {
        this._credentialProvider = value;
    }
    public resetCredentialProvider() {
        this._credentialProvider = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderInput() {
        return this._credentialProvider;
    }

    // credential_provider_self - computed: true, optional: true, required: false
    private _credentialProviderSelf?: string; 
    public get credentialProviderSelf() {
        return this.getStringAttribute('credential_provider_self');
    }
    public set credentialProviderSelf(value: string) {
        this._credentialProviderSelf = value;
    }
    public resetCredentialProviderSelf() {
        this._credentialProviderSelf = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get credentialProviderSelfInput() {
        return this._credentialProviderSelf;
    }

    // iam_identity_center - computed: true, optional: true, required: false
    private _iamIdentityCenter?: string; 
    public get iamIdentityCenter() {
        return this.getStringAttribute('iam_identity_center');
    }
    public set iamIdentityCenter(value: string) {
        this._iamIdentityCenter = value;
    }
    public resetIamIdentityCenter() {
        this._iamIdentityCenter = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get iamIdentityCenterInput() {
        return this._iamIdentityCenter;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_content CcCredentialProvider#actor_token_content}
    */
    readonly actorTokenContent?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#actor_token_scopes CcCredentialProvider#actor_token_scopes}
    */
    readonly actorTokenScopes?: string[];
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._actorTokenContent !== undefined) {
            hasAnyValues = true;
            internalValueResult.actorTokenContent = this._actorTokenContent;
        }
        if (this._actorTokenScopes !== undefined) {
            hasAnyValues = true;
            internalValueResult.actorTokenScopes = this._actorTokenScopes;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._actorTokenContent = undefined;
            this._actorTokenScopes = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._actorTokenContent = value.actorTokenContent;
            this._actorTokenScopes = value.actorTokenScopes;
        }
    }

    // actor_token_content - computed: true, optional: true, required: false
    private _actorTokenContent?: string; 
    public get actorTokenContent() {
        return this.getStringAttribute('actor_token_content');
    }
    public set actorTokenContent(value: string) {
        this._actorTokenContent = value;
    }
    public resetActorTokenContent() {
        this._actorTokenContent = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get actorTokenContentInput() {
        return this._actorTokenContent;
    }

    // actor_token_scopes - computed: true, optional: true, required: false
    private _actorTokenScopes?: string[]; 
    public get actorTokenScopes() {
        return cdktn.Fn.tolist(this.getListAttribute('actor_token_scopes'));
    }
    public set actorTokenScopes(value: string[]) {
        this._actorTokenScopes = value;
    }
    public resetActorTokenScopes() {
        this._actorTokenScopes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get actorTokenScopesInput() {
        return this._actorTokenScopes;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CcCredentialProvider#json_key}
    */
    readonly jsonKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CcCredentialProvider#secret_id}
    */
    readonly secretId?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._jsonKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.jsonKey = this._jsonKey;
        }
        if (this._secretId !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretId = this._secretId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._jsonKey = undefined;
            this._secretId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._jsonKey = value.jsonKey;
            this._secretId = value.secretId;
        }
    }

    // json_key - computed: true, optional: true, required: false
    private _jsonKey?: string; 
    public get jsonKey() {
        return this.getStringAttribute('json_key');
    }
    public set jsonKey(value: string) {
        this._jsonKey = value;
    }
    public resetJsonKey() {
        this._jsonKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get jsonKeyInput() {
        return this._jsonKey;
    }

    // secret_id - computed: true, optional: true, required: false
    private _secretId?: string; 
    public get secretId() {
        return this.getStringAttribute('secret_id');
    }
    public set secretId(value: string) {
        this._secretId = value;
    }
    public resetSecretId() {
        this._secretId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretIdInput() {
        return this._secretId;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CcCredentialProvider#client_secret_reference}
    */
    readonly clientSecretReference?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientSecret !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret;
        }
        if (this._clientSecretReference?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientSecret = undefined;
            this._clientSecretReference.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientSecret = value.clientSecret;
            this._clientSecretReference.internalValue = value.clientSecretReference;
        }
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret?: string; 
    public get clientSecret() {
        return this.getStringAttribute('client_secret');
    }
    public set clientSecret(value: string) {
        this._clientSecret = value;
    }
    public resetClientSecret() {
        this._clientSecret = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret;
    }

    // client_secret_reference - computed: true, optional: true, required: false
    private _clientSecretReference = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference(this, "client_secret_reference");
    public get clientSecretReference() {
        return this._clientSecretReference;
    }
    public putClientSecretReference(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty) {
        this._clientSecretReference.internalValue = value;
    }
    public resetClientSecretReference() {
        this._clientSecretReference.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretReferenceInput() {
        return this._clientSecretReference.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CcCredentialProvider#client_authentication_method}
    */
    readonly clientAuthenticationMethod?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CcCredentialProvider#client_id}
    */
    readonly clientId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationMethod !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
        }
        if (this._clientId !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientId = this._clientId;
        }
        if (this._clientSecret?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = undefined;
            this._clientId = undefined;
            this._clientSecret.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = value.clientAuthenticationMethod;
            this._clientId = value.clientId;
            this._clientSecret.internalValue = value.clientSecret;
        }
    }

    // client_authentication_method - computed: true, optional: true, required: false
    private _clientAuthenticationMethod?: string; 
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }
    public set clientAuthenticationMethod(value: string) {
        this._clientAuthenticationMethod = value;
    }
    public resetClientAuthenticationMethod() {
        this._clientAuthenticationMethod = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationMethodInput() {
        return this._clientAuthenticationMethod;
    }

    // client_id - computed: true, optional: true, required: false
    private _clientId?: string; 
    public get clientId() {
        return this.getStringAttribute('client_id');
    }
    public set clientId(value: string) {
        this._clientId = value;
    }
    public resetClientId() {
        this._clientId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientIdInput() {
        return this._clientId;
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretPropertyOutputReference(this, "client_secret");
    public get clientSecret() {
        return this._clientSecret;
    }
    public putClientSecret(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationClientSecretProperty) {
        this._clientSecret.internalValue = value;
    }
    public resetClientSecret() {
        this._clientSecret.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#no_client CcCredentialProvider#no_client}
    */
    readonly noClient?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#requester_client_authentication_configuration CcCredentialProvider#requester_client_authentication_configuration}
    */
    readonly requesterClientAuthenticationConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._noClient !== undefined) {
            hasAnyValues = true;
            internalValueResult.noClient = this._noClient;
        }
        if (this._requesterClientAuthenticationConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.requesterClientAuthenticationConfiguration = this._requesterClientAuthenticationConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._noClient = undefined;
            this._requesterClientAuthenticationConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._noClient = value.noClient;
            this._requesterClientAuthenticationConfiguration.internalValue = value.requesterClientAuthenticationConfiguration;
        }
    }

    // no_client - computed: true, optional: true, required: false
    private _noClient?: string; 
    public get noClient() {
        return this.getStringAttribute('no_client');
    }
    public set noClient(value: string) {
        this._noClient = value;
    }
    public resetNoClient() {
        this._noClient = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get noClientInput() {
        return this._noClient;
    }

    // requester_client_authentication_configuration - computed: true, optional: true, required: false
    private _requesterClientAuthenticationConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationPropertyOutputReference(this, "requester_client_authentication_configuration");
    public get requesterClientAuthenticationConfiguration() {
        return this._requesterClientAuthenticationConfiguration;
    }
    public putRequesterClientAuthenticationConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationRequesterClientAuthenticationConfigurationProperty) {
        this._requesterClientAuthenticationConfiguration.internalValue = value;
    }
    public resetRequesterClientAuthenticationConfiguration() {
        this._requesterClientAuthenticationConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get requesterClientAuthenticationConfigurationInput() {
        return this._requesterClientAuthenticationConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#subject_token_source CcCredentialProvider#subject_token_source}
    */
    readonly subjectTokenSource?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_actor_configuration CcCredentialProvider#token_exchange_actor_configuration}
    */
    readonly tokenExchangeActorConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#token_exchange_requester_configuration CcCredentialProvider#token_exchange_requester_configuration}
    */
    readonly tokenExchangeRequesterConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._subjectTokenSource?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.subjectTokenSource = this._subjectTokenSource?.internalValue;
        }
        if (this._tokenExchangeActorConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.tokenExchangeActorConfiguration = this._tokenExchangeActorConfiguration?.internalValue;
        }
        if (this._tokenExchangeRequesterConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.tokenExchangeRequesterConfiguration = this._tokenExchangeRequesterConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._subjectTokenSource.internalValue = undefined;
            this._tokenExchangeActorConfiguration.internalValue = undefined;
            this._tokenExchangeRequesterConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._subjectTokenSource.internalValue = value.subjectTokenSource;
            this._tokenExchangeActorConfiguration.internalValue = value.tokenExchangeActorConfiguration;
            this._tokenExchangeRequesterConfiguration.internalValue = value.tokenExchangeRequesterConfiguration;
        }
    }

    // subject_token_source - computed: true, optional: true, required: false
    private _subjectTokenSource = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourcePropertyOutputReference(this, "subject_token_source");
    public get subjectTokenSource() {
        return this._subjectTokenSource;
    }
    public putSubjectTokenSource(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationSubjectTokenSourceProperty) {
        this._subjectTokenSource.internalValue = value;
    }
    public resetSubjectTokenSource() {
        this._subjectTokenSource.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get subjectTokenSourceInput() {
        return this._subjectTokenSource.internalValue;
    }

    // token_exchange_actor_configuration - computed: true, optional: true, required: false
    private _tokenExchangeActorConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationPropertyOutputReference(this, "token_exchange_actor_configuration");
    public get tokenExchangeActorConfiguration() {
        return this._tokenExchangeActorConfiguration;
    }
    public putTokenExchangeActorConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeActorConfigurationProperty) {
        this._tokenExchangeActorConfiguration.internalValue = value;
    }
    public resetTokenExchangeActorConfiguration() {
        this._tokenExchangeActorConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tokenExchangeActorConfigurationInput() {
        return this._tokenExchangeActorConfiguration.internalValue;
    }

    // token_exchange_requester_configuration - computed: true, optional: true, required: false
    private _tokenExchangeRequesterConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationPropertyOutputReference(this, "token_exchange_requester_configuration");
    public get tokenExchangeRequesterConfiguration() {
        return this._tokenExchangeRequesterConfiguration;
    }
    public putTokenExchangeRequesterConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationTokenExchangeRequesterConfigurationProperty) {
        this._tokenExchangeRequesterConfiguration.internalValue = value;
    }
    public resetTokenExchangeRequesterConfiguration() {
        this._tokenExchangeRequesterConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tokenExchangeRequesterConfigurationInput() {
        return this._tokenExchangeRequesterConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CcCredentialProvider#client_authentication_configuration}
    */
    readonly clientAuthenticationConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#instance_url CcCredentialProvider#instance_url}
    */
    readonly instanceUrl?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#on_behalf_of_token_exchange_configuration CcCredentialProvider#on_behalf_of_token_exchange_configuration}
    */
    readonly onBehalfOfTokenExchangeConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
        }
        if (this._instanceUrl !== undefined) {
            hasAnyValues = true;
            internalValueResult.instanceUrl = this._instanceUrl;
        }
        if (this._onBehalfOfTokenExchangeConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.onBehalfOfTokenExchangeConfiguration = this._onBehalfOfTokenExchangeConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = undefined;
            this._instanceUrl = undefined;
            this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
            this._instanceUrl = value.instanceUrl;
            this._onBehalfOfTokenExchangeConfiguration.internalValue = value.onBehalfOfTokenExchangeConfiguration;
        }
    }

    // client_authentication_configuration - computed: true, optional: true, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }
    public putClientAuthenticationConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationClientAuthenticationConfigurationProperty) {
        this._clientAuthenticationConfiguration.internalValue = value;
    }
    public resetClientAuthenticationConfiguration() {
        this._clientAuthenticationConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationConfigurationInput() {
        return this._clientAuthenticationConfiguration.internalValue;
    }

    // instance_url - computed: true, optional: true, required: false
    private _instanceUrl?: string; 
    public get instanceUrl() {
        return this.getStringAttribute('instance_url');
    }
    public set instanceUrl(value: string) {
        this._instanceUrl = value;
    }
    public resetInstanceUrl() {
        this._instanceUrl = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get instanceUrlInput() {
        return this._instanceUrl;
    }

    // on_behalf_of_token_exchange_configuration - computed: true, optional: true, required: false
    private _onBehalfOfTokenExchangeConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationPropertyOutputReference(this, "on_behalf_of_token_exchange_configuration");
    public get onBehalfOfTokenExchangeConfiguration() {
        return this._onBehalfOfTokenExchangeConfiguration;
    }
    public putOnBehalfOfTokenExchangeConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationOnBehalfOfTokenExchangeConfigurationProperty) {
        this._onBehalfOfTokenExchangeConfiguration.internalValue = value;
    }
    public resetOnBehalfOfTokenExchangeConfiguration() {
        this._onBehalfOfTokenExchangeConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get onBehalfOfTokenExchangeConfigurationInput() {
        return this._onBehalfOfTokenExchangeConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#json_key CcCredentialProvider#json_key}
    */
    readonly jsonKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#secret_id CcCredentialProvider#secret_id}
    */
    readonly secretId?: string;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._jsonKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.jsonKey = this._jsonKey;
        }
        if (this._secretId !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretId = this._secretId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._jsonKey = undefined;
            this._secretId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._jsonKey = value.jsonKey;
            this._secretId = value.secretId;
        }
    }

    // json_key - computed: true, optional: true, required: false
    private _jsonKey?: string; 
    public get jsonKey() {
        return this.getStringAttribute('json_key');
    }
    public set jsonKey(value: string) {
        this._jsonKey = value;
    }
    public resetJsonKey() {
        this._jsonKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get jsonKeyInput() {
        return this._jsonKey;
    }

    // secret_id - computed: true, optional: true, required: false
    private _secretId?: string; 
    public get secretId() {
        return this.getStringAttribute('secret_id');
    }
    public set secretId(value: string) {
        this._secretId = value;
    }
    public resetSecretId() {
        this._secretId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretIdInput() {
        return this._secretId;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret_reference CcCredentialProvider#client_secret_reference}
    */
    readonly clientSecretReference?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientSecret !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret;
        }
        if (this._clientSecretReference?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecretReference = this._clientSecretReference?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientSecret = undefined;
            this._clientSecretReference.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientSecret = value.clientSecret;
            this._clientSecretReference.internalValue = value.clientSecretReference;
        }
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret?: string; 
    public get clientSecret() {
        return this.getStringAttribute('client_secret');
    }
    public set clientSecret(value: string) {
        this._clientSecret = value;
    }
    public resetClientSecret() {
        this._clientSecret = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret;
    }

    // client_secret_reference - computed: true, optional: true, required: false
    private _clientSecretReference = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferencePropertyOutputReference(this, "client_secret_reference");
    public get clientSecretReference() {
        return this._clientSecretReference;
    }
    public putClientSecretReference(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretClientSecretReferenceProperty) {
        this._clientSecretReference.internalValue = value;
    }
    public resetClientSecretReference() {
        this._clientSecretReference.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretReferenceInput() {
        return this._clientSecretReference.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_method CcCredentialProvider#client_authentication_method}
    */
    readonly clientAuthenticationMethod?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_id CcCredentialProvider#client_id}
    */
    readonly clientId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_secret CcCredentialProvider#client_secret}
    */
    readonly clientSecret?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationMethod !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationMethod = this._clientAuthenticationMethod;
        }
        if (this._clientId !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientId = this._clientId;
        }
        if (this._clientSecret?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientSecret = this._clientSecret?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = undefined;
            this._clientId = undefined;
            this._clientSecret.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationMethod = value.clientAuthenticationMethod;
            this._clientId = value.clientId;
            this._clientSecret.internalValue = value.clientSecret;
        }
    }

    // client_authentication_method - computed: true, optional: true, required: false
    private _clientAuthenticationMethod?: string; 
    public get clientAuthenticationMethod() {
        return this.getStringAttribute('client_authentication_method');
    }
    public set clientAuthenticationMethod(value: string) {
        this._clientAuthenticationMethod = value;
    }
    public resetClientAuthenticationMethod() {
        this._clientAuthenticationMethod = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationMethodInput() {
        return this._clientAuthenticationMethod;
    }

    // client_id - computed: true, optional: true, required: false
    private _clientId?: string; 
    public get clientId() {
        return this.getStringAttribute('client_id');
    }
    public set clientId(value: string) {
        this._clientId = value;
    }
    public resetClientId() {
        this._clientId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientIdInput() {
        return this._clientId;
    }

    // client_secret - computed: true, optional: true, required: false
    private _clientSecret = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretPropertyOutputReference(this, "client_secret");
    public get clientSecret() {
        return this._clientSecret;
    }
    public putClientSecret(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationClientSecretProperty) {
        this._clientSecret.internalValue = value;
    }
    public resetClientSecret() {
        this._clientSecret.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientSecretInput() {
        return this._clientSecret.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#client_authentication_configuration CcCredentialProvider#client_authentication_configuration}
    */
    readonly clientAuthenticationConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationProperty;
}
export class ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientAuthenticationConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientAuthenticationConfiguration = this._clientAuthenticationConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientAuthenticationConfiguration.internalValue = value.clientAuthenticationConfiguration;
        }
    }

    // client_authentication_configuration - computed: true, optional: true, required: false
    private _clientAuthenticationConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationPropertyOutputReference(this, "client_authentication_configuration");
    public get clientAuthenticationConfiguration() {
        return this._clientAuthenticationConfiguration;
    }
    public putClientAuthenticationConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationClientAuthenticationConfigurationProperty) {
        this._clientAuthenticationConfiguration.internalValue = value;
    }
    public resetClientAuthenticationConfiguration() {
        this._clientAuthenticationConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientAuthenticationConfigurationInput() {
        return this._clientAuthenticationConfiguration.internalValue;
    }
}
export interface VendorConfigurationInputProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#atlassian_configuration CcCredentialProvider#atlassian_configuration}
    */
    readonly atlassianConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#cognito_configuration CcCredentialProvider#cognito_configuration}
    */
    readonly cognitoConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#custom_configuration CcCredentialProvider#custom_configuration}
    */
    readonly customConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#github_configuration CcCredentialProvider#github_configuration}
    */
    readonly githubConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#google_configuration CcCredentialProvider#google_configuration}
    */
    readonly googleConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#linkedin_configuration CcCredentialProvider#linkedin_configuration}
    */
    readonly linkedinConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#microsoft_configuration CcCredentialProvider#microsoft_configuration}
    */
    readonly microsoftConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#okta_configuration CcCredentialProvider#okta_configuration}
    */
    readonly oktaConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#salesforce_configuration CcCredentialProvider#salesforce_configuration}
    */
    readonly salesforceConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#slack_configuration CcCredentialProvider#slack_configuration}
    */
    readonly slackConfiguration?: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationProperty;
}
export class VendorConfigurationInputPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): VendorConfigurationInputProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._atlassianConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.atlassianConfiguration = this._atlassianConfiguration?.internalValue;
        }
        if (this._cognitoConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.cognitoConfiguration = this._cognitoConfiguration?.internalValue;
        }
        if (this._customConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.customConfiguration = this._customConfiguration?.internalValue;
        }
        if (this._githubConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.githubConfiguration = this._githubConfiguration?.internalValue;
        }
        if (this._googleConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.googleConfiguration = this._googleConfiguration?.internalValue;
        }
        if (this._linkedinConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.linkedinConfiguration = this._linkedinConfiguration?.internalValue;
        }
        if (this._microsoftConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.microsoftConfiguration = this._microsoftConfiguration?.internalValue;
        }
        if (this._oktaConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.oktaConfiguration = this._oktaConfiguration?.internalValue;
        }
        if (this._salesforceConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.salesforceConfiguration = this._salesforceConfiguration?.internalValue;
        }
        if (this._slackConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.slackConfiguration = this._slackConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: VendorConfigurationInputProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._atlassianConfiguration.internalValue = undefined;
            this._cognitoConfiguration.internalValue = undefined;
            this._customConfiguration.internalValue = undefined;
            this._githubConfiguration.internalValue = undefined;
            this._googleConfiguration.internalValue = undefined;
            this._linkedinConfiguration.internalValue = undefined;
            this._microsoftConfiguration.internalValue = undefined;
            this._oktaConfiguration.internalValue = undefined;
            this._salesforceConfiguration.internalValue = undefined;
            this._slackConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._atlassianConfiguration.internalValue = value.atlassianConfiguration;
            this._cognitoConfiguration.internalValue = value.cognitoConfiguration;
            this._customConfiguration.internalValue = value.customConfiguration;
            this._githubConfiguration.internalValue = value.githubConfiguration;
            this._googleConfiguration.internalValue = value.googleConfiguration;
            this._linkedinConfiguration.internalValue = value.linkedinConfiguration;
            this._microsoftConfiguration.internalValue = value.microsoftConfiguration;
            this._oktaConfiguration.internalValue = value.oktaConfiguration;
            this._salesforceConfiguration.internalValue = value.salesforceConfiguration;
            this._slackConfiguration.internalValue = value.slackConfiguration;
        }
    }

    // atlassian_configuration - computed: true, optional: true, required: false
    private _atlassianConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationPropertyOutputReference(this, "atlassian_configuration");
    public get atlassianConfiguration() {
        return this._atlassianConfiguration;
    }
    public putAtlassianConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputAtlassianConfigurationProperty) {
        this._atlassianConfiguration.internalValue = value;
    }
    public resetAtlassianConfiguration() {
        this._atlassianConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get atlassianConfigurationInput() {
        return this._atlassianConfiguration.internalValue;
    }

    // cognito_configuration - computed: true, optional: true, required: false
    private _cognitoConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationPropertyOutputReference(this, "cognito_configuration");
    public get cognitoConfiguration() {
        return this._cognitoConfiguration;
    }
    public putCognitoConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCognitoConfigurationProperty) {
        this._cognitoConfiguration.internalValue = value;
    }
    public resetCognitoConfiguration() {
        this._cognitoConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cognitoConfigurationInput() {
        return this._cognitoConfiguration.internalValue;
    }

    // custom_configuration - computed: true, optional: true, required: false
    private _customConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationPropertyOutputReference(this, "custom_configuration");
    public get customConfiguration() {
        return this._customConfiguration;
    }
    public putCustomConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputCustomConfigurationProperty) {
        this._customConfiguration.internalValue = value;
    }
    public resetCustomConfiguration() {
        this._customConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get customConfigurationInput() {
        return this._customConfiguration.internalValue;
    }

    // github_configuration - computed: true, optional: true, required: false
    private _githubConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationPropertyOutputReference(this, "github_configuration");
    public get githubConfiguration() {
        return this._githubConfiguration;
    }
    public putGithubConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGithubConfigurationProperty) {
        this._githubConfiguration.internalValue = value;
    }
    public resetGithubConfiguration() {
        this._githubConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get githubConfigurationInput() {
        return this._githubConfiguration.internalValue;
    }

    // google_configuration - computed: true, optional: true, required: false
    private _googleConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationPropertyOutputReference(this, "google_configuration");
    public get googleConfiguration() {
        return this._googleConfiguration;
    }
    public putGoogleConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputGoogleConfigurationProperty) {
        this._googleConfiguration.internalValue = value;
    }
    public resetGoogleConfiguration() {
        this._googleConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get googleConfigurationInput() {
        return this._googleConfiguration.internalValue;
    }

    // linkedin_configuration - computed: true, optional: true, required: false
    private _linkedinConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationPropertyOutputReference(this, "linkedin_configuration");
    public get linkedinConfiguration() {
        return this._linkedinConfiguration;
    }
    public putLinkedinConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputLinkedinConfigurationProperty) {
        this._linkedinConfiguration.internalValue = value;
    }
    public resetLinkedinConfiguration() {
        this._linkedinConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get linkedinConfigurationInput() {
        return this._linkedinConfiguration.internalValue;
    }

    // microsoft_configuration - computed: true, optional: true, required: false
    private _microsoftConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationPropertyOutputReference(this, "microsoft_configuration");
    public get microsoftConfiguration() {
        return this._microsoftConfiguration;
    }
    public putMicrosoftConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputMicrosoftConfigurationProperty) {
        this._microsoftConfiguration.internalValue = value;
    }
    public resetMicrosoftConfiguration() {
        this._microsoftConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get microsoftConfigurationInput() {
        return this._microsoftConfiguration.internalValue;
    }

    // okta_configuration - computed: true, optional: true, required: false
    private _oktaConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationPropertyOutputReference(this, "okta_configuration");
    public get oktaConfiguration() {
        return this._oktaConfiguration;
    }
    public putOktaConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputOktaConfigurationProperty) {
        this._oktaConfiguration.internalValue = value;
    }
    public resetOktaConfiguration() {
        this._oktaConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get oktaConfigurationInput() {
        return this._oktaConfiguration.internalValue;
    }

    // salesforce_configuration - computed: true, optional: true, required: false
    private _salesforceConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationPropertyOutputReference(this, "salesforce_configuration");
    public get salesforceConfiguration() {
        return this._salesforceConfiguration;
    }
    public putSalesforceConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSalesforceConfigurationProperty) {
        this._salesforceConfiguration.internalValue = value;
    }
    public resetSalesforceConfiguration() {
        this._salesforceConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get salesforceConfigurationInput() {
        return this._salesforceConfiguration.internalValue;
    }

    // slack_configuration - computed: true, optional: true, required: false
    private _slackConfiguration = new ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationPropertyOutputReference(this, "slack_configuration");
    public get slackConfiguration() {
        return this._slackConfiguration;
    }
    public putSlackConfiguration(value: ProviderConfigurationInputOauthConfigurationVendorConfigurationInputSlackConfigurationProperty) {
        this._slackConfiguration.internalValue = value;
    }
    public resetSlackConfiguration() {
        this._slackConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get slackConfigurationInput() {
        return this._slackConfiguration.internalValue;
    }
}
export interface ProviderConfigurationInputOauthConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#allowed_grant_types CcCredentialProvider#allowed_grant_types}
    */
    readonly allowedGrantTypes?: string[];
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#allowed_session_binding_urls CcCredentialProvider#allowed_session_binding_urls}
    */
    readonly allowedSessionBindingUrls?: string[];
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#provider_encryption_configuration CcCredentialProvider#provider_encryption_configuration}
    */
    readonly providerEncryptionConfiguration?: ProviderEncryptionConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#vendor_configuration_input CcCredentialProvider#vendor_configuration_input}
    */
    readonly vendorConfigurationInput?: VendorConfigurationInputProperty;
}
export class ProviderConfigurationInputOauthConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputOauthConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._allowedGrantTypes !== undefined) {
            hasAnyValues = true;
            internalValueResult.allowedGrantTypes = this._allowedGrantTypes;
        }
        if (this._allowedSessionBindingUrls !== undefined) {
            hasAnyValues = true;
            internalValueResult.allowedSessionBindingUrls = this._allowedSessionBindingUrls;
        }
        if (this._providerEncryptionConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.providerEncryptionConfiguration = this._providerEncryptionConfiguration?.internalValue;
        }
        if (this._vendorConfigurationInput?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.vendorConfigurationInput = this._vendorConfigurationInput?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputOauthConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._allowedGrantTypes = undefined;
            this._allowedSessionBindingUrls = undefined;
            this._providerEncryptionConfiguration.internalValue = undefined;
            this._vendorConfigurationInput.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._allowedGrantTypes = value.allowedGrantTypes;
            this._allowedSessionBindingUrls = value.allowedSessionBindingUrls;
            this._providerEncryptionConfiguration.internalValue = value.providerEncryptionConfiguration;
            this._vendorConfigurationInput.internalValue = value.vendorConfigurationInput;
        }
    }

    // allowed_grant_types - computed: true, optional: true, required: false
    private _allowedGrantTypes?: string[]; 
    public get allowedGrantTypes() {
        return cdktn.Fn.tolist(this.getListAttribute('allowed_grant_types'));
    }
    public set allowedGrantTypes(value: string[]) {
        this._allowedGrantTypes = value;
    }
    public resetAllowedGrantTypes() {
        this._allowedGrantTypes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get allowedGrantTypesInput() {
        return this._allowedGrantTypes;
    }

    // allowed_session_binding_urls - computed: true, optional: true, required: false
    private _allowedSessionBindingUrls?: string[]; 
    public get allowedSessionBindingUrls() {
        return cdktn.Fn.tolist(this.getListAttribute('allowed_session_binding_urls'));
    }
    public set allowedSessionBindingUrls(value: string[]) {
        this._allowedSessionBindingUrls = value;
    }
    public resetAllowedSessionBindingUrls() {
        this._allowedSessionBindingUrls = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get allowedSessionBindingUrlsInput() {
        return this._allowedSessionBindingUrls;
    }

    // provider_encryption_configuration - computed: true, optional: true, required: false
    private _providerEncryptionConfiguration = new ProviderEncryptionConfigurationPropertyOutputReference(this, "provider_encryption_configuration");
    public get providerEncryptionConfiguration() {
        return this._providerEncryptionConfiguration;
    }
    public putProviderEncryptionConfiguration(value: ProviderEncryptionConfigurationProperty) {
        this._providerEncryptionConfiguration.internalValue = value;
    }
    public resetProviderEncryptionConfiguration() {
        this._providerEncryptionConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get providerEncryptionConfigurationInput() {
        return this._providerEncryptionConfiguration.internalValue;
    }

    // vendor_configuration_input - computed: true, optional: true, required: false
    private _vendorConfigurationInput = new VendorConfigurationInputPropertyOutputReference(this, "vendor_configuration_input");
    public get vendorConfigurationInput() {
        return this._vendorConfigurationInput;
    }
    public putVendorConfigurationInput(value: VendorConfigurationInputProperty) {
        this._vendorConfigurationInput.internalValue = value;
    }
    public resetVendorConfigurationInput() {
        this._vendorConfigurationInput.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get vendorConfigurationInputInput() {
        return this._vendorConfigurationInput.internalValue;
    }
}
export interface ProviderConfigurationInputProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#api_key_configuration CcCredentialProvider#api_key_configuration}
    */
    readonly apiKeyConfiguration?: ProviderConfigurationInputApiKeyConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#oauth_configuration CcCredentialProvider#oauth_configuration}
    */
    readonly oauthConfiguration?: ProviderConfigurationInputOauthConfigurationProperty;
}
export class ProviderConfigurationInputPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProviderConfigurationInputProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._apiKeyConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.apiKeyConfiguration = this._apiKeyConfiguration?.internalValue;
        }
        if (this._oauthConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.oauthConfiguration = this._oauthConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProviderConfigurationInputProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._apiKeyConfiguration.internalValue = undefined;
            this._oauthConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._apiKeyConfiguration.internalValue = value.apiKeyConfiguration;
            this._oauthConfiguration.internalValue = value.oauthConfiguration;
        }
    }

    // api_key_configuration - computed: true, optional: true, required: false
    private _apiKeyConfiguration = new ProviderConfigurationInputApiKeyConfigurationPropertyOutputReference(this, "api_key_configuration");
    public get apiKeyConfiguration() {
        return this._apiKeyConfiguration;
    }
    public putApiKeyConfiguration(value: ProviderConfigurationInputApiKeyConfigurationProperty) {
        this._apiKeyConfiguration.internalValue = value;
    }
    public resetApiKeyConfiguration() {
        this._apiKeyConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get apiKeyConfigurationInput() {
        return this._apiKeyConfiguration.internalValue;
    }

    // oauth_configuration - computed: true, optional: true, required: false
    private _oauthConfiguration = new ProviderConfigurationInputOauthConfigurationPropertyOutputReference(this, "oauth_configuration");
    public get oauthConfiguration() {
        return this._oauthConfiguration;
    }
    public putOauthConfiguration(value: ProviderConfigurationInputOauthConfigurationProperty) {
        this._oauthConfiguration.internalValue = value;
    }
    public resetOauthConfiguration() {
        this._oauthConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get oauthConfigurationInput() {
        return this._oauthConfiguration.internalValue;
    }
}
export interface TagsProperty {
    /**
    * The key name of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#key CcCredentialProvider#key}
    */
    readonly key?: string;
    /**
    * The value for the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/credentialbroker_credential_provider#value CcCredentialProvider#value}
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

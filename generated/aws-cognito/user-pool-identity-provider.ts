// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool_identity_provider

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcUserPoolIdentityProviderProps extends cdktn.TerraformMetaArguments {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool_identity_provider#attribute_mapping CcUserPoolIdentityProvider#attribute_mapping}
    */
    readonly attributeMapping?: { [key: string]: string };
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool_identity_provider#idp_identifiers CcUserPoolIdentityProvider#idp_identifiers}
    */
    readonly idpIdentifiers?: string[];
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool_identity_provider#provider_details CcUserPoolIdentityProvider#provider_details}
    */
    readonly providerDetails: { [key: string]: string };
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool_identity_provider#provider_name CcUserPoolIdentityProvider#provider_name}
    */
    readonly providerName: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool_identity_provider#provider_type CcUserPoolIdentityProvider#provider_type}
    */
    readonly providerType: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool_identity_provider#user_pool_id CcUserPoolIdentityProvider#user_pool_id}
    */
    readonly userPoolId: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool_identity_provider awscc_cognito_user_pool_identity_provider}
*/
export class CcUserPoolIdentityProvider extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_cognito_user_pool_identity_provider";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcUserPoolIdentityProvider resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcUserPoolIdentityProvider to import
    * @param importFromId The id of the existing CcUserPoolIdentityProvider that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool_identity_provider#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcUserPoolIdentityProvider to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_cognito_user_pool_identity_provider", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::Cognito::UserPoolIdentityProvider",l:[
        {AttributeMapping:"<s>",IdpIdentifiers:"[s]",ProviderDetails:"<s>",ProviderName:1,ProviderType:1,UserPoolId:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcUserPoolIdentityProvider { return cfnRuntime.fromCfn(CcUserPoolIdentityProvider, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool_identity_provider awscc_cognito_user_pool_identity_provider} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcUserPoolIdentityProviderProps
    */
    public constructor(scope: Construct, id: string, config: CcUserPoolIdentityProviderProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_cognito_user_pool_identity_provider',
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
    public _hydrate(config: CcUserPoolIdentityProviderProps) {
        if (config.attributeMapping !== undefined) { this._attributeMapping = config.attributeMapping; }
        if (config.idpIdentifiers !== undefined) { this._idpIdentifiers = config.idpIdentifiers; }
        if (config.providerDetails !== undefined) { this._providerDetails = config.providerDetails; }
        if (config.providerName !== undefined) { this._providerName = config.providerName; }
        if (config.providerType !== undefined) { this._providerType = config.providerType; }
        if (config.userPoolId !== undefined) { this._userPoolId = config.userPoolId; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // attribute_mapping - computed: true, optional: true, required: false
    private _attributeMapping?: { [key: string]: string }; 
    public get attributeMapping() {
        return this.getStringMapAttribute('attribute_mapping');
    }
    public set attributeMapping(value: { [key: string]: string }) {
        this._attributeMapping = value;
    }
    public resetAttributeMapping() {
        this._attributeMapping = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get attributeMappingInput() {
        return this._attributeMapping;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // idp_identifiers - computed: true, optional: true, required: false
    private _idpIdentifiers?: string[]; 
    public get idpIdentifiers() {
        return this.getListAttribute('idp_identifiers');
    }
    public set idpIdentifiers(value: string[]) {
        this._idpIdentifiers = value;
    }
    public resetIdpIdentifiers() {
        this._idpIdentifiers = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get idpIdentifiersInput() {
        return this._idpIdentifiers;
    }

    // provider_details - computed: false, optional: false, required: true
    private _providerDetails?: { [key: string]: string }; 
    public get providerDetails() {
        return this.getStringMapAttribute('provider_details');
    }
    public set providerDetails(value: { [key: string]: string }) {
        this._providerDetails = value;
    }
    // Temporarily expose input value. Use with caution.
    public get providerDetailsInput() {
        return this._providerDetails;
    }

    // provider_name - computed: false, optional: false, required: true
    private _providerName?: string; 
    public get providerName() {
        return this.getStringAttribute('provider_name');
    }
    public set providerName(value: string) {
        this._providerName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get providerNameInput() {
        return this._providerName;
    }

    // provider_type - computed: false, optional: false, required: true
    private _providerType?: string; 
    public get providerType() {
        return this.getStringAttribute('provider_type');
    }
    public set providerType(value: string) {
        this._providerType = value;
    }
    // Temporarily expose input value. Use with caution.
    public get providerTypeInput() {
        return this._providerType;
    }

    // user_pool_id - computed: false, optional: false, required: true
    private _userPoolId?: string; 
    public get userPoolId() {
        return this.getStringAttribute('user_pool_id');
    }
    public set userPoolId(value: string) {
        this._userPoolId = value;
    }
    // Temporarily expose input value. Use with caution.
    public get userPoolIdInput() {
        return this._userPoolId;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            attribute_mapping: cdktn.hashMapper(cdktn.stringToTerraform)(this._attributeMapping),
            idp_identifiers: cdktn.listMapper(cdktn.stringToTerraform, false)(this._idpIdentifiers),
            provider_details: cdktn.hashMapper(cdktn.stringToTerraform)(this._providerDetails),
            provider_name: cdktn.stringToTerraform(this._providerName),
            provider_type: cdktn.stringToTerraform(this._providerType),
            user_pool_id: cdktn.stringToTerraform(this._userPoolId),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            attribute_mapping: {
                value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._attributeMapping),
                isBlock: false,
                type: "map",
                storageClassType: "stringMap",
            },
            idp_identifiers: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._idpIdentifiers),
                isBlock: false,
                type: "list",
                storageClassType: "stringList",
            },
            provider_details: {
                value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._providerDetails),
                isBlock: false,
                type: "map",
                storageClassType: "stringMap",
            },
            provider_name: {
                value: cdktn.stringToHclTerraform(this._providerName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            provider_type: {
                value: cdktn.stringToHclTerraform(this._providerType),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            user_pool_id: {
                value: cdktn.stringToHclTerraform(this._userPoolId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export namespace CcUserPoolIdentityProvider {
}

// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/apiportal_portal_publication

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcPortalPublicationProps extends cdktn.TerraformMetaArguments {
    /**
    * Customer-supplied change-trigger string. Any change forces a republish on UpdateHandler. Customers may set this to a literal token, a CFN parameter, or a Fn::Sub-composed string (for example, a concatenation of dependent resources' UpdatedAt attributes) to chain republish through CFN's dependency graph.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/apiportal_portal_publication#change_token CcPortalPublication#change_token}
    */
    readonly changeToken: string;
    /**
    * A description of the changes made in this published version. Forwarded to PublishPortal.description.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/apiportal_portal_publication#description CcPortalPublication#description}
    */
    readonly description?: string;
    /**
    * The ARN of the parent portal that this PortalPublication targets.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/apiportal_portal_publication#portal_arn CcPortalPublication#portal_arn}
    */
    readonly portalArn: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/apiportal_portal_publication awscc_apiportal_portal_publication}
*/
export class CcPortalPublication extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_apiportal_portal_publication";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcPortalPublication resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcPortalPublication to import
    * @param importFromId The id of the existing CcPortalPublication that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/apiportal_portal_publication#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcPortalPublication to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_apiportal_portal_publication", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcPortalPublication { return cfnRuntime.fromCfn(CcPortalPublication, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/apiportal_portal_publication awscc_apiportal_portal_publication} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcPortalPublicationProps
    */
    public constructor(scope: Construct, id: string, config: CcPortalPublicationProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_apiportal_portal_publication',
            terraformGeneratorMetadata: {
                providerName: 'awscc',
                providerVersion: '1.111.0'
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
    public _hydrate(config: CcPortalPublicationProps) {
        if (config.changeToken !== undefined) { this._changeToken = config.changeToken; }
        if (config.description !== undefined) { this._description = config.description; }
        if (config.portalArn !== undefined) { this._portalArn = config.portalArn; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // change_token - computed: false, optional: false, required: true
    private _changeToken?: string; 
    public get changeToken() {
        return this.getStringAttribute('change_token');
    }
    public set changeToken(value: string) {
        this._changeToken = value;
    }
    // Temporarily expose input value. Use with caution.
    public get changeTokenInput() {
        return this._changeToken;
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

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // portal_arn - computed: false, optional: false, required: true
    private _portalArn?: string; 
    public get portalArn() {
        return this.getStringAttribute('portal_arn');
    }
    public set portalArn(value: string) {
        this._portalArn = value;
    }
    // Temporarily expose input value. Use with caution.
    public get portalArnInput() {
        return this._portalArn;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            change_token: cdktn.stringToTerraform(this._changeToken),
            description: cdktn.stringToTerraform(this._description),
            portal_arn: cdktn.stringToTerraform(this._portalArn),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            change_token: {
                value: cdktn.stringToHclTerraform(this._changeToken),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            description: {
                value: cdktn.stringToHclTerraform(this._description),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            portal_arn: {
                value: cdktn.stringToHclTerraform(this._portalArn),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export namespace CcPortalPublication {
}

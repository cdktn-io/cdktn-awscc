// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/apiportal_discovery_enablement

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcDiscoveryEnablementProps extends cdktn.TerraformMetaArguments {
    /**
    * The ARN of the account discovery configuration or organization discovery configuration to run discovery for.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/apiportal_discovery_enablement#discovery_enablement_id CcDiscoveryEnablement#discovery_enablement_id}
    */
    readonly discoveryEnablementId: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/apiportal_discovery_enablement awscc_apiportal_discovery_enablement}
*/
export class CcDiscoveryEnablement extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_apiportal_discovery_enablement";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcDiscoveryEnablement resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcDiscoveryEnablement to import
    * @param importFromId The id of the existing CcDiscoveryEnablement that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/apiportal_discovery_enablement#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcDiscoveryEnablement to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_apiportal_discovery_enablement", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcDiscoveryEnablement { return cfnRuntime.fromCfn(CcDiscoveryEnablement, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/apiportal_discovery_enablement awscc_apiportal_discovery_enablement} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcDiscoveryEnablementProps
    */
    public constructor(scope: Construct, id: string, config: CcDiscoveryEnablementProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_apiportal_discovery_enablement',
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
    public _hydrate(config: CcDiscoveryEnablementProps) {
        if (config.discoveryEnablementId !== undefined) { this._discoveryEnablementId = config.discoveryEnablementId; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // discovery_enablement_id - computed: false, optional: false, required: true
    private _discoveryEnablementId?: string; 
    public get discoveryEnablementId() {
        return this.getStringAttribute('discovery_enablement_id');
    }
    public set discoveryEnablementId(value: string) {
        this._discoveryEnablementId = value;
    }
    // Temporarily expose input value. Use with caution.
    public get discoveryEnablementIdInput() {
        return this._discoveryEnablementId;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            discovery_enablement_id: cdktn.stringToTerraform(this._discoveryEnablementId),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            discovery_enablement_id: {
                value: cdktn.stringToHclTerraform(this._discoveryEnablementId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export namespace CcDiscoveryEnablement {
}

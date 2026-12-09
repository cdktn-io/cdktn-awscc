// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_connection

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcIntegrationConnectionProps extends cdktn.TerraformMetaArguments {
    /**
    * The ARN of the environment to connect the integration configuration to.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_connection#environment_arn CcIntegrationConnection#environment_arn}
    */
    readonly environmentArn: string;
    /**
    * The ARN of the integration configuration to connect.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_connection#integration_arn CcIntegrationConnection#integration_arn}
    */
    readonly integrationArn: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_connection awscc_amplifygen3_integration_connection}
*/
export class CcIntegrationConnection extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_amplifygen3_integration_connection";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcIntegrationConnection resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcIntegrationConnection to import
    * @param importFromId The id of the existing CcIntegrationConnection that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_connection#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcIntegrationConnection to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_amplifygen3_integration_connection", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcIntegrationConnection { return cfnRuntime.fromCfn(CcIntegrationConnection, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/amplifygen3_integration_connection awscc_amplifygen3_integration_connection} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcIntegrationConnectionProps
    */
    public constructor(scope: Construct, id: string, config: CcIntegrationConnectionProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_amplifygen3_integration_connection',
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
    public _hydrate(config: CcIntegrationConnectionProps) {
        if (config.environmentArn !== undefined) { this._environmentArn = config.environmentArn; }
        if (config.integrationArn !== undefined) { this._integrationArn = config.integrationArn; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // connection_id - computed: true, optional: false, required: false
    public get connectionId() {
        return this.getStringAttribute('connection_id');
    }

    // created_at - computed: true, optional: false, required: false
    public get createdAt() {
        return this.getStringAttribute('created_at');
    }

    // environment_arn - computed: false, optional: false, required: true
    private _environmentArn?: string; 
    public get environmentArn() {
        return this.getStringAttribute('environment_arn');
    }
    public set environmentArn(value: string) {
        this._environmentArn = value;
    }
    // Temporarily expose input value. Use with caution.
    public get environmentArnInput() {
        return this._environmentArn;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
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

    // integration_name - computed: true, optional: false, required: false
    public get integrationName() {
        return this.getStringAttribute('integration_name');
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            environment_arn: cdktn.stringToTerraform(this._environmentArn),
            integration_arn: cdktn.stringToTerraform(this._integrationArn),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            environment_arn: {
                value: cdktn.stringToHclTerraform(this._environmentArn),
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
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export namespace CcIntegrationConnection {
}

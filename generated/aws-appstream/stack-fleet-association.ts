// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/appstream_stack_fleet_association

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcStackFleetAssociationProps extends cdktn.TerraformMetaArguments {
    /**
    * The name of the fleet. To associate a fleet with a stack, you must specify a dependency on the fleet resource.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/appstream_stack_fleet_association#fleet_name CcStackFleetAssociation#fleet_name}
    */
    readonly fleetName: string;
    /**
    * The name of the stack. To associate a fleet with a stack, you must specify a dependency on the stack resource.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/appstream_stack_fleet_association#stack_name CcStackFleetAssociation#stack_name}
    */
    readonly stackName: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/appstream_stack_fleet_association awscc_appstream_stack_fleet_association}
*/
export class CcStackFleetAssociation extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_appstream_stack_fleet_association";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcStackFleetAssociation resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcStackFleetAssociation to import
    * @param importFromId The id of the existing CcStackFleetAssociation that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/appstream_stack_fleet_association#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcStackFleetAssociation to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_appstream_stack_fleet_association", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::AppStream::StackFleetAssociation",l:[
        {FleetName:1,StackName:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcStackFleetAssociation { return cfnRuntime.fromCfn(CcStackFleetAssociation, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/appstream_stack_fleet_association awscc_appstream_stack_fleet_association} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcStackFleetAssociationProps
    */
    public constructor(scope: Construct, id: string, config: CcStackFleetAssociationProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_appstream_stack_fleet_association',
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
    public _hydrate(config: CcStackFleetAssociationProps) {
        if (config.fleetName !== undefined) { this._fleetName = config.fleetName; }
        if (config.stackName !== undefined) { this._stackName = config.stackName; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // fleet_name - computed: false, optional: false, required: true
    private _fleetName?: string; 
    public get fleetName() {
        return this.getStringAttribute('fleet_name');
    }
    public set fleetName(value: string) {
        this._fleetName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get fleetNameInput() {
        return this._fleetName;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // stack_name - computed: false, optional: false, required: true
    private _stackName?: string; 
    public get stackName() {
        return this.getStringAttribute('stack_name');
    }
    public set stackName(value: string) {
        this._stackName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get stackNameInput() {
        return this._stackName;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            fleet_name: cdktn.stringToTerraform(this._fleetName),
            stack_name: cdktn.stringToTerraform(this._stackName),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            fleet_name: {
                value: cdktn.stringToHclTerraform(this._fleetName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            stack_name: {
                value: cdktn.stringToHclTerraform(this._stackName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export namespace CcStackFleetAssociation {
}

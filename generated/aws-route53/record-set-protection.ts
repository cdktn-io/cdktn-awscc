// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/route53_record_set_protection

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcRecordSetProtectionProps extends cdktn.TerraformMetaArguments {
    /**
    * A comment that describes the protection.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/route53_record_set_protection#comment CcRecordSetProtection#comment}
    */
    readonly comment?: string;
    /**
    * The ID of the hosted zone that contains the record set to protect.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/route53_record_set_protection#hosted_zone_id CcRecordSetProtection#hosted_zone_id}
    */
    readonly hostedZoneId: string;
    /**
    * The name of the record set to protect.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/route53_record_set_protection#record_name CcRecordSetProtection#record_name}
    */
    readonly recordName: string;
    /**
    * The DNS record type of the record set to protect.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/route53_record_set_protection#record_type CcRecordSetProtection#record_type}
    */
    readonly recordType: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/route53_record_set_protection awscc_route53_record_set_protection}
*/
export class CcRecordSetProtection extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_route53_record_set_protection";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcRecordSetProtection resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcRecordSetProtection to import
    * @param importFromId The id of the existing CcRecordSetProtection that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/route53_record_set_protection#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcRecordSetProtection to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_route53_record_set_protection", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::Route53::RecordSetProtection",l:[
        {Comment:1,HostedZoneId:1,RecordName:1,RecordType:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcRecordSetProtection { return cfnRuntime.fromCfn(CcRecordSetProtection, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/route53_record_set_protection awscc_route53_record_set_protection} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcRecordSetProtectionProps
    */
    public constructor(scope: Construct, id: string, config: CcRecordSetProtectionProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_route53_record_set_protection',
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
    public _hydrate(config: CcRecordSetProtectionProps) {
        if (config.comment !== undefined) { this._comment = config.comment; }
        if (config.hostedZoneId !== undefined) { this._hostedZoneId = config.hostedZoneId; }
        if (config.recordName !== undefined) { this._recordName = config.recordName; }
        if (config.recordType !== undefined) { this._recordType = config.recordType; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // comment - computed: true, optional: true, required: false
    private _comment?: string; 
    public get comment() {
        return this.getStringAttribute('comment');
    }
    public set comment(value: string) {
        this._comment = value;
    }
    public resetComment() {
        this._comment = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get commentInput() {
        return this._comment;
    }

    // hosted_zone_id - computed: false, optional: false, required: true
    private _hostedZoneId?: string; 
    public get hostedZoneId() {
        return this.getStringAttribute('hosted_zone_id');
    }
    public set hostedZoneId(value: string) {
        this._hostedZoneId = value;
    }
    // Temporarily expose input value. Use with caution.
    public get hostedZoneIdInput() {
        return this._hostedZoneId;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // record_name - computed: false, optional: false, required: true
    private _recordName?: string; 
    public get recordName() {
        return this.getStringAttribute('record_name');
    }
    public set recordName(value: string) {
        this._recordName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get recordNameInput() {
        return this._recordName;
    }

    // record_type - computed: false, optional: false, required: true
    private _recordType?: string; 
    public get recordType() {
        return this.getStringAttribute('record_type');
    }
    public set recordType(value: string) {
        this._recordType = value;
    }
    // Temporarily expose input value. Use with caution.
    public get recordTypeInput() {
        return this._recordType;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            comment: cdktn.stringToTerraform(this._comment),
            hosted_zone_id: cdktn.stringToTerraform(this._hostedZoneId),
            record_name: cdktn.stringToTerraform(this._recordName),
            record_type: cdktn.stringToTerraform(this._recordType),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            comment: {
                value: cdktn.stringToHclTerraform(this._comment),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            hosted_zone_id: {
                value: cdktn.stringToHclTerraform(this._hostedZoneId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            record_name: {
                value: cdktn.stringToHclTerraform(this._recordName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            record_type: {
                value: cdktn.stringToHclTerraform(this._recordType),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export namespace CcRecordSetProtection {
}

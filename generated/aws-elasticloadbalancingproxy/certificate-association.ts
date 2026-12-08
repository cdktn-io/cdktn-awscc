// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_certificate_association

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcCertificateAssociationProps extends cdktn.TerraformMetaArguments {
    /**
    * The ARN of the ACM certificate to associate with the proxy. The certificate must be in the same account and Region as the proxy. A certificate from another account fails as not found.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_certificate_association#certificate_arn CcCertificateAssociation#certificate_arn}
    */
    readonly certificateArn: string;
    /**
    * The ARN of the proxy to associate the certificate with.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_certificate_association#proxy_arn CcCertificateAssociation#proxy_arn}
    */
    readonly proxyArn: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_certificate_association awscc_elasticloadbalancingproxy_certificate_association}
*/
export class CcCertificateAssociation extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_elasticloadbalancingproxy_certificate_association";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcCertificateAssociation resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcCertificateAssociation to import
    * @param importFromId The id of the existing CcCertificateAssociation that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_certificate_association#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcCertificateAssociation to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_elasticloadbalancingproxy_certificate_association", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcCertificateAssociation { return cfnRuntime.fromCfn(CcCertificateAssociation, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_certificate_association awscc_elasticloadbalancingproxy_certificate_association} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcCertificateAssociationProps
    */
    public constructor(scope: Construct, id: string, config: CcCertificateAssociationProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_elasticloadbalancingproxy_certificate_association',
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
    public _hydrate(config: CcCertificateAssociationProps) {
        if (config.certificateArn !== undefined) { this._certificateArn = config.certificateArn; }
        if (config.proxyArn !== undefined) { this._proxyArn = config.proxyArn; }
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

    // certificate_arn - computed: false, optional: false, required: true
    private _certificateArn?: string; 
    public get certificateArn() {
        return this.getStringAttribute('certificate_arn');
    }
    public set certificateArn(value: string) {
        this._certificateArn = value;
    }
    // Temporarily expose input value. Use with caution.
    public get certificateArnInput() {
        return this._certificateArn;
    }

    // certificate_id - computed: true, optional: false, required: false
    public get certificateId() {
        return this.getStringAttribute('certificate_id');
    }

    // created_at - computed: true, optional: false, required: false
    public get createdAt() {
        return this.getStringAttribute('created_at');
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // proxy_arn - computed: false, optional: false, required: true
    private _proxyArn?: string; 
    public get proxyArn() {
        return this.getStringAttribute('proxy_arn');
    }
    public set proxyArn(value: string) {
        this._proxyArn = value;
    }
    // Temporarily expose input value. Use with caution.
    public get proxyArnInput() {
        return this._proxyArn;
    }

    // proxy_id - computed: true, optional: false, required: false
    public get proxyId() {
        return this.getStringAttribute('proxy_id');
    }

    // proxy_name - computed: true, optional: false, required: false
    public get proxyName() {
        return this.getStringAttribute('proxy_name');
    }

    // status - computed: true, optional: false, required: false
    public get status() {
        return this.getStringAttribute('status');
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            certificate_arn: cdktn.stringToTerraform(this._certificateArn),
            proxy_arn: cdktn.stringToTerraform(this._proxyArn),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            certificate_arn: {
                value: cdktn.stringToHclTerraform(this._certificateArn),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            proxy_arn: {
                value: cdktn.stringToHclTerraform(this._proxyArn),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export namespace CcCertificateAssociation {
}

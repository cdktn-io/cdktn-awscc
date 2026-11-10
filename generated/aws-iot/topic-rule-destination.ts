// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcTopicRuleDestinationProps extends cdktn.TerraformMetaArguments {
    /**
    * HTTP URL destination properties.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination#http_url_properties CcTopicRuleDestination#http_url_properties}
    */
    readonly httpUrlProperties?: CcTopicRuleDestination.HttpUrlDestinationSummaryProperty;
    /**
    * InfluxDB destination properties.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination#influx_db_properties CcTopicRuleDestination#influx_db_properties}
    */
    readonly influxDbProperties?: CcTopicRuleDestination.InfluxDBDestinationPropertiesProperty;
    /**
    * The status of the TopicRuleDestination.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination#status CcTopicRuleDestination#status}
    */
    readonly status?: string;
    /**
    * VPC destination properties.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination#vpc_properties CcTopicRuleDestination#vpc_properties}
    */
    readonly vpcProperties?: CcTopicRuleDestination.VpcDestinationPropertiesProperty;
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination awscc_iot_topic_rule_destination}
*/
export class CcTopicRuleDestination extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_iot_topic_rule_destination";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcTopicRuleDestination resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcTopicRuleDestination to import
    * @param importFromId The id of the existing CcTopicRuleDestination that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcTopicRuleDestination to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_iot_topic_rule_destination", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::IoT::TopicRuleDestination",l:[
        {HttpUrlProperties:"@1",InfluxDBProperties:"@2",Status:1,VpcProperties:"@3"},
        {ConfirmationUrl:1},
        {Endpoint:1,InfluxDBVersion:1,SecretId:1,SecretKey:1,SecretType:1},
        {RoleArn:1,SecurityGroups:"[s]",SubnetIds:"[s]",VpcId:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcTopicRuleDestination { return cfnRuntime.fromCfn(CcTopicRuleDestination, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination awscc_iot_topic_rule_destination} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcTopicRuleDestinationProps = {}
    */
    public constructor(scope: Construct, id: string, config: CcTopicRuleDestinationProps = {}) {
        super(scope, id, {
            terraformResourceType: 'awscc_iot_topic_rule_destination',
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
    public _hydrate(config: CcTopicRuleDestinationProps = {}) {
        if (config.httpUrlProperties !== undefined) { this._httpUrlProperties.internalValue = config.httpUrlProperties; }
        if (config.influxDbProperties !== undefined) { this._influxDbProperties.internalValue = config.influxDbProperties; }
        if (config.status !== undefined) { this._status = config.status; }
        if (config.vpcProperties !== undefined) { this._vpcProperties.internalValue = config.vpcProperties; }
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

    // http_url_properties - computed: true, optional: true, required: false
    private _httpUrlProperties = new CcTopicRuleDestination.HttpUrlDestinationSummaryPropertyOutputReference(this, "http_url_properties");
    public get httpUrlProperties() {
        return this._httpUrlProperties;
    }
    public putHttpUrlProperties(value: CcTopicRuleDestination.HttpUrlDestinationSummaryProperty) {
        this._httpUrlProperties.internalValue = value;
    }
    public resetHttpUrlProperties() {
        this._httpUrlProperties.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get httpUrlPropertiesInput() {
        return this._httpUrlProperties.internalValue;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // influx_db_properties - computed: true, optional: true, required: false
    private _influxDbProperties = new CcTopicRuleDestination.InfluxDBDestinationPropertiesPropertyOutputReference(this, "influx_db_properties");
    public get influxDbProperties() {
        return this._influxDbProperties;
    }
    public putInfluxDbProperties(value: CcTopicRuleDestination.InfluxDBDestinationPropertiesProperty) {
        this._influxDbProperties.internalValue = value;
    }
    public resetInfluxDbProperties() {
        this._influxDbProperties.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get influxDbPropertiesInput() {
        return this._influxDbProperties.internalValue;
    }

    // status - computed: true, optional: true, required: false
    private _status?: string; 
    public get status() {
        return this.getStringAttribute('status');
    }
    public set status(value: string) {
        this._status = value;
    }
    public resetStatus() {
        this._status = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusInput() {
        return this._status;
    }

    // status_reason - computed: true, optional: false, required: false
    public get statusReason() {
        return this.getStringAttribute('status_reason');
    }

    // vpc_properties - computed: true, optional: true, required: false
    private _vpcProperties = new CcTopicRuleDestination.VpcDestinationPropertiesPropertyOutputReference(this, "vpc_properties");
    public get vpcProperties() {
        return this._vpcProperties;
    }
    public putVpcProperties(value: CcTopicRuleDestination.VpcDestinationPropertiesProperty) {
        this._vpcProperties.internalValue = value;
    }
    public resetVpcProperties() {
        this._vpcProperties.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get vpcPropertiesInput() {
        return this._vpcProperties.internalValue;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            http_url_properties: ccTopicRuleDestinationHttpUrlDestinationSummaryPropertyToTerraform(this._httpUrlProperties.internalValue),
            influx_db_properties: ccTopicRuleDestinationInfluxDBDestinationPropertiesPropertyToTerraform(this._influxDbProperties.internalValue),
            status: cdktn.stringToTerraform(this._status),
            vpc_properties: ccTopicRuleDestinationVpcDestinationPropertiesPropertyToTerraform(this._vpcProperties.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            http_url_properties: {
                value: ccTopicRuleDestinationHttpUrlDestinationSummaryPropertyToHclTerraform(this._httpUrlProperties.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcTopicRuleDestination.HttpUrlDestinationSummaryProperty",
            },
            influx_db_properties: {
                value: ccTopicRuleDestinationInfluxDBDestinationPropertiesPropertyToHclTerraform(this._influxDbProperties.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcTopicRuleDestination.InfluxDBDestinationPropertiesProperty",
            },
            status: {
                value: cdktn.stringToHclTerraform(this._status),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            vpc_properties: {
                value: ccTopicRuleDestinationVpcDestinationPropertiesPropertyToHclTerraform(this._vpcProperties.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcTopicRuleDestination.VpcDestinationPropertiesProperty",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccTopicRuleDestinationHttpUrlDestinationSummaryPropertyToTerraform(struct?: CcTopicRuleDestination.HttpUrlDestinationSummaryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        confirmation_url: cdktn.stringToTerraform(struct!.confirmationUrl),
    }
}


export function ccTopicRuleDestinationHttpUrlDestinationSummaryPropertyToHclTerraform(struct?: CcTopicRuleDestination.HttpUrlDestinationSummaryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        confirmation_url: {
            value: cdktn.stringToHclTerraform(struct!.confirmationUrl),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTopicRuleDestinationInfluxDBDestinationPropertiesPropertyToTerraform(struct?: CcTopicRuleDestination.InfluxDBDestinationPropertiesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        endpoint: cdktn.stringToTerraform(struct!.endpoint),
        influx_db_version: cdktn.stringToTerraform(struct!.influxDbVersion),
        secret_id: cdktn.stringToTerraform(struct!.secretId),
        secret_key: cdktn.stringToTerraform(struct!.secretKey),
        secret_type: cdktn.stringToTerraform(struct!.secretType),
    }
}


export function ccTopicRuleDestinationInfluxDBDestinationPropertiesPropertyToHclTerraform(struct?: CcTopicRuleDestination.InfluxDBDestinationPropertiesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        endpoint: {
            value: cdktn.stringToHclTerraform(struct!.endpoint),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        influx_db_version: {
            value: cdktn.stringToHclTerraform(struct!.influxDbVersion),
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
        secret_key: {
            value: cdktn.stringToHclTerraform(struct!.secretKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_type: {
            value: cdktn.stringToHclTerraform(struct!.secretType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTopicRuleDestinationVpcDestinationPropertiesPropertyToTerraform(struct?: CcTopicRuleDestination.VpcDestinationPropertiesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        role_arn: cdktn.stringToTerraform(struct!.roleArn),
        security_groups: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.securityGroups),
        subnet_ids: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.subnetIds),
        vpc_id: cdktn.stringToTerraform(struct!.vpcId),
    }
}


export function ccTopicRuleDestinationVpcDestinationPropertiesPropertyToHclTerraform(struct?: CcTopicRuleDestination.VpcDestinationPropertiesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        role_arn: {
            value: cdktn.stringToHclTerraform(struct!.roleArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        security_groups: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.securityGroups),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        subnet_ids: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.subnetIds),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        vpc_id: {
            value: cdktn.stringToHclTerraform(struct!.vpcId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export namespace CcTopicRuleDestination {
export interface HttpUrlDestinationSummaryProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination#confirmation_url CcTopicRuleDestination#confirmation_url}
    */
    readonly confirmationUrl?: string;
}
export class HttpUrlDestinationSummaryPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): HttpUrlDestinationSummaryProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._confirmationUrl !== undefined) {
            hasAnyValues = true;
            internalValueResult.confirmationUrl = this._confirmationUrl;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: HttpUrlDestinationSummaryProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._confirmationUrl = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._confirmationUrl = value.confirmationUrl;
        }
    }

    // confirmation_url - computed: true, optional: true, required: false
    private _confirmationUrl?: string; 
    public get confirmationUrl() {
        return this.getStringAttribute('confirmation_url');
    }
    public set confirmationUrl(value: string) {
        this._confirmationUrl = value;
    }
    public resetConfirmationUrl() {
        this._confirmationUrl = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get confirmationUrlInput() {
        return this._confirmationUrl;
    }
}
export interface InfluxDBDestinationPropertiesProperty {
    /**
    * The endpoint URL of the InfluxDB database.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination#endpoint CcTopicRuleDestination#endpoint}
    */
    readonly endpoint?: string;
    /**
    * The version of the InfluxDB database (for example, V2 or V3).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination#influx_db_version CcTopicRuleDestination#influx_db_version}
    */
    readonly influxDbVersion?: string;
    /**
    * The ARN or name of the Secrets Manager secret containing the InfluxDB API token.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination#secret_id CcTopicRuleDestination#secret_id}
    */
    readonly secretId?: string;
    /**
    * The key name within the secret that contains the InfluxDB token.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination#secret_key CcTopicRuleDestination#secret_key}
    */
    readonly secretKey?: string;
    /**
    * The type of the secret value (SecretString or SecretBinary).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination#secret_type CcTopicRuleDestination#secret_type}
    */
    readonly secretType?: string;
}
export class InfluxDBDestinationPropertiesPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InfluxDBDestinationPropertiesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._endpoint !== undefined) {
            hasAnyValues = true;
            internalValueResult.endpoint = this._endpoint;
        }
        if (this._influxDbVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.influxDbVersion = this._influxDbVersion;
        }
        if (this._secretId !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretId = this._secretId;
        }
        if (this._secretKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretKey = this._secretKey;
        }
        if (this._secretType !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretType = this._secretType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InfluxDBDestinationPropertiesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._endpoint = undefined;
            this._influxDbVersion = undefined;
            this._secretId = undefined;
            this._secretKey = undefined;
            this._secretType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._endpoint = value.endpoint;
            this._influxDbVersion = value.influxDbVersion;
            this._secretId = value.secretId;
            this._secretKey = value.secretKey;
            this._secretType = value.secretType;
        }
    }

    // endpoint - computed: true, optional: true, required: false
    private _endpoint?: string; 
    public get endpoint() {
        return this.getStringAttribute('endpoint');
    }
    public set endpoint(value: string) {
        this._endpoint = value;
    }
    public resetEndpoint() {
        this._endpoint = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get endpointInput() {
        return this._endpoint;
    }

    // influx_db_version - computed: true, optional: true, required: false
    private _influxDbVersion?: string; 
    public get influxDbVersion() {
        return this.getStringAttribute('influx_db_version');
    }
    public set influxDbVersion(value: string) {
        this._influxDbVersion = value;
    }
    public resetInfluxDbVersion() {
        this._influxDbVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get influxDbVersionInput() {
        return this._influxDbVersion;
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

    // secret_key - computed: true, optional: true, required: false
    private _secretKey?: string; 
    public get secretKey() {
        return this.getStringAttribute('secret_key');
    }
    public set secretKey(value: string) {
        this._secretKey = value;
    }
    public resetSecretKey() {
        this._secretKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretKeyInput() {
        return this._secretKey;
    }

    // secret_type - computed: true, optional: true, required: false
    private _secretType?: string; 
    public get secretType() {
        return this.getStringAttribute('secret_type');
    }
    public set secretType(value: string) {
        this._secretType = value;
    }
    public resetSecretType() {
        this._secretType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretTypeInput() {
        return this._secretType;
    }
}
export interface VpcDestinationPropertiesProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination#role_arn CcTopicRuleDestination#role_arn}
    */
    readonly roleArn?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination#security_groups CcTopicRuleDestination#security_groups}
    */
    readonly securityGroups?: string[];
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination#subnet_ids CcTopicRuleDestination#subnet_ids}
    */
    readonly subnetIds?: string[];
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/iot_topic_rule_destination#vpc_id CcTopicRuleDestination#vpc_id}
    */
    readonly vpcId?: string;
}
export class VpcDestinationPropertiesPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): VpcDestinationPropertiesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._roleArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.roleArn = this._roleArn;
        }
        if (this._securityGroups !== undefined) {
            hasAnyValues = true;
            internalValueResult.securityGroups = this._securityGroups;
        }
        if (this._subnetIds !== undefined) {
            hasAnyValues = true;
            internalValueResult.subnetIds = this._subnetIds;
        }
        if (this._vpcId !== undefined) {
            hasAnyValues = true;
            internalValueResult.vpcId = this._vpcId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: VpcDestinationPropertiesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._roleArn = undefined;
            this._securityGroups = undefined;
            this._subnetIds = undefined;
            this._vpcId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._roleArn = value.roleArn;
            this._securityGroups = value.securityGroups;
            this._subnetIds = value.subnetIds;
            this._vpcId = value.vpcId;
        }
    }

    // role_arn - computed: true, optional: true, required: false
    private _roleArn?: string; 
    public get roleArn() {
        return this.getStringAttribute('role_arn');
    }
    public set roleArn(value: string) {
        this._roleArn = value;
    }
    public resetRoleArn() {
        this._roleArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get roleArnInput() {
        return this._roleArn;
    }

    // security_groups - computed: true, optional: true, required: false
    private _securityGroups?: string[]; 
    public get securityGroups() {
        return this.getListAttribute('security_groups');
    }
    public set securityGroups(value: string[]) {
        this._securityGroups = value;
    }
    public resetSecurityGroups() {
        this._securityGroups = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get securityGroupsInput() {
        return this._securityGroups;
    }

    // subnet_ids - computed: true, optional: true, required: false
    private _subnetIds?: string[]; 
    public get subnetIds() {
        return this.getListAttribute('subnet_ids');
    }
    public set subnetIds(value: string[]) {
        this._subnetIds = value;
    }
    public resetSubnetIds() {
        this._subnetIds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get subnetIdsInput() {
        return this._subnetIds;
    }

    // vpc_id - computed: true, optional: true, required: false
    private _vpcId?: string; 
    public get vpcId() {
        return this.getStringAttribute('vpc_id');
    }
    public set vpcId(value: string) {
        this._vpcId = value;
    }
    public resetVpcId() {
        this._vpcId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get vpcIdInput() {
        return this._vpcId;
    }
}
}

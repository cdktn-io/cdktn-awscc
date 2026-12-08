// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcProxyProps extends cdktn.TerraformMetaArguments {
    /**
    * The configurable attributes of the proxy, as a list of key-value pairs. Attributes you omit are set to their service-assigned defaults, and removing one from your template resets it to its default. Some attributes can be set only at creation; changing one afterward fails and leaves the proxy unchanged. The AWS WAF setup is one such create-time choice: no web ACL is attached unless you set waf.web_acl_arn at creation to a web ACL you own.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#attributes CcProxy#attributes}
    */
    readonly attributes?: CcProxy.AttributesProperty[] | cdktn.IResolvable;
    /**
    * The configuration archive for the proxy. This is a bundle of the files referenced by the configuration file.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_archive CcProxy#configuration_archive}
    */
    readonly configurationArchive?: CcProxy.ConfigurationArchiveProperty;
    /**
    * The configuration file for the proxy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_file CcProxy#configuration_file}
    */
    readonly configurationFile?: CcProxy.ConfigurationFileProperty;
    /**
    * The ARN of a customer managed AWS KMS key used to encrypt the proxy's configuration. Omit it to use a key owned by the service.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#customer_kms_key_arn CcProxy#customer_kms_key_arn}
    */
    readonly customerKmsKeyArn?: string;
    /**
    * The IP addressing configuration of the proxy. This configuration cannot be changed after the proxy is created.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#ip_addressing_configuration CcProxy#ip_addressing_configuration}
    */
    readonly ipAddressingConfiguration: CcProxy.IpAddressingConfigurationProperty;
    /**
    * The name of the proxy. The name must be unique within your account for the Region.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#name CcProxy#name}
    */
    readonly name: string;
    /**
    * The version of the proxy software to run.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#proxy_version CcProxy#proxy_version}
    */
    readonly proxyVersion: string;
    /**
    * The Amazon Resource Name (ARN) of the IAM role whose permissions the proxy uses when it calls AWS services. The role's trust policy must allow the ELB for Envoy service to assume the role.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#role_arn CcProxy#role_arn}
    */
    readonly roleArn: string;
    /**
    * The IDs of the security groups associated with the proxy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#security_groups CcProxy#security_groups}
    */
    readonly securityGroups: string[];
    /**
    * The IDs of the subnets the proxy is deployed into. All subnets must belong to the same VPC and must be in distinct Availability Zones.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#subnets CcProxy#subnets}
    */
    readonly subnets: string[];
    /**
    * The tags assigned to the proxy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#tags CcProxy#tags}
    */
    readonly tags?: CcProxy.TagsProperty[] | cdktn.IResolvable;
    /**
    * The type of the proxy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#type CcProxy#type}
    */
    readonly type: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy awscc_elasticloadbalancingproxy_proxy}
*/
export class CcProxy extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_elasticloadbalancingproxy_proxy";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcProxy resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcProxy to import
    * @param importFromId The id of the existing CcProxy that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcProxy to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_elasticloadbalancingproxy_proxy", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcProxy { return cfnRuntime.fromCfn(CcProxy, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy awscc_elasticloadbalancingproxy_proxy} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcProxyProps
    */
    public constructor(scope: Construct, id: string, config: CcProxyProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_elasticloadbalancingproxy_proxy',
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
    public _hydrate(config: CcProxyProps) {
        if (config.attributes !== undefined) { this._attributes.internalValue = config.attributes; }
        if (config.configurationArchive !== undefined) { this._configurationArchive.internalValue = config.configurationArchive; }
        if (config.configurationFile !== undefined) { this._configurationFile.internalValue = config.configurationFile; }
        if (config.customerKmsKeyArn !== undefined) { this._customerKmsKeyArn = config.customerKmsKeyArn; }
        if (config.ipAddressingConfiguration !== undefined) { this._ipAddressingConfiguration.internalValue = config.ipAddressingConfiguration; }
        if (config.name !== undefined) { this._name = config.name; }
        if (config.proxyVersion !== undefined) { this._proxyVersion = config.proxyVersion; }
        if (config.roleArn !== undefined) { this._roleArn = config.roleArn; }
        if (config.securityGroups !== undefined) { this._securityGroups = config.securityGroups; }
        if (config.subnets !== undefined) { this._subnets = config.subnets; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
        if (config.type !== undefined) { this._type = config.type; }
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

    // attributes - computed: true, optional: true, required: false
    private _attributes = new CcProxy.AttributesPropertyList(this, "attributes", false);
    public get attributes() {
        return this._attributes;
    }
    public putAttributes(value: CcProxy.AttributesProperty[] | cdktn.IResolvable) {
        this._attributes.internalValue = value;
    }
    public resetAttributes() {
        this._attributes.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get attributesInput() {
        return this._attributes.internalValue;
    }

    // availability_zones - computed: true, optional: false, required: false
    private _availabilityZones = new CcProxy.AvailabilityZonesPropertyList(this, "availability_zones", false);
    public get availabilityZones() {
        return this._availabilityZones;
    }

    // configuration_archive - computed: true, optional: true, required: false
    private _configurationArchive = new CcProxy.ConfigurationArchivePropertyOutputReference(this, "configuration_archive");
    public get configurationArchive() {
        return this._configurationArchive;
    }
    public putConfigurationArchive(value: CcProxy.ConfigurationArchiveProperty) {
        this._configurationArchive.internalValue = value;
    }
    public resetConfigurationArchive() {
        this._configurationArchive.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get configurationArchiveInput() {
        return this._configurationArchive.internalValue;
    }

    // configuration_file - computed: true, optional: true, required: false
    private _configurationFile = new CcProxy.ConfigurationFilePropertyOutputReference(this, "configuration_file");
    public get configurationFile() {
        return this._configurationFile;
    }
    public putConfigurationFile(value: CcProxy.ConfigurationFileProperty) {
        this._configurationFile.internalValue = value;
    }
    public resetConfigurationFile() {
        this._configurationFile.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get configurationFileInput() {
        return this._configurationFile.internalValue;
    }

    // configuration_metadata - computed: true, optional: false, required: false
    private _configurationMetadata = new CcProxy.ConfigurationMetadataPropertyOutputReference(this, "configuration_metadata");
    public get configurationMetadata() {
        return this._configurationMetadata;
    }

    // created_at - computed: true, optional: false, required: false
    public get createdAt() {
        return this.getStringAttribute('created_at');
    }

    // customer_kms_key_arn - computed: true, optional: true, required: false
    private _customerKmsKeyArn?: string; 
    public get customerKmsKeyArn() {
        return this.getStringAttribute('customer_kms_key_arn');
    }
    public set customerKmsKeyArn(value: string) {
        this._customerKmsKeyArn = value;
    }
    public resetCustomerKmsKeyArn() {
        this._customerKmsKeyArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get customerKmsKeyArnInput() {
        return this._customerKmsKeyArn;
    }

    // dns_name - computed: true, optional: false, required: false
    public get dnsName() {
        return this.getStringAttribute('dns_name');
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // ip_addressing_configuration - computed: false, optional: false, required: true
    private _ipAddressingConfiguration = new CcProxy.IpAddressingConfigurationPropertyOutputReference(this, "ip_addressing_configuration");
    public get ipAddressingConfiguration() {
        return this._ipAddressingConfiguration;
    }
    public putIpAddressingConfiguration(value: CcProxy.IpAddressingConfigurationProperty) {
        this._ipAddressingConfiguration.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get ipAddressingConfigurationInput() {
        return this._ipAddressingConfiguration.internalValue;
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

    // proxy_version - computed: false, optional: false, required: true
    private _proxyVersion?: string; 
    public get proxyVersion() {
        return this.getStringAttribute('proxy_version');
    }
    public set proxyVersion(value: string) {
        this._proxyVersion = value;
    }
    // Temporarily expose input value. Use with caution.
    public get proxyVersionInput() {
        return this._proxyVersion;
    }

    // role_arn - computed: false, optional: false, required: true
    private _roleArn?: string; 
    public get roleArn() {
        return this.getStringAttribute('role_arn');
    }
    public set roleArn(value: string) {
        this._roleArn = value;
    }
    // Temporarily expose input value. Use with caution.
    public get roleArnInput() {
        return this._roleArn;
    }

    // security_groups - computed: false, optional: false, required: true
    private _securityGroups?: string[]; 
    public get securityGroups() {
        return this.getListAttribute('security_groups');
    }
    public set securityGroups(value: string[]) {
        this._securityGroups = value;
    }
    // Temporarily expose input value. Use with caution.
    public get securityGroupsInput() {
        return this._securityGroups;
    }

    // status - computed: true, optional: false, required: false
    public get status() {
        return this.getStringAttribute('status');
    }

    // subnets - computed: false, optional: false, required: true
    private _subnets?: string[]; 
    public get subnets() {
        return this.getListAttribute('subnets');
    }
    public set subnets(value: string[]) {
        this._subnets = value;
    }
    // Temporarily expose input value. Use with caution.
    public get subnetsInput() {
        return this._subnets;
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcProxy.TagsPropertyList(this, "tags", false);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcProxy.TagsProperty[] | cdktn.IResolvable) {
        this._tags.internalValue = value;
    }
    public resetTags() {
        this._tags.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags.internalValue;
    }

    // type - computed: false, optional: false, required: true
    private _type?: string; 
    public get type() {
        return this.getStringAttribute('type');
    }
    public set type(value: string) {
        this._type = value;
    }
    // Temporarily expose input value. Use with caution.
    public get typeInput() {
        return this._type;
    }

    // vpc_id - computed: true, optional: false, required: false
    public get vpcId() {
        return this.getStringAttribute('vpc_id');
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            attributes: cdktn.listMapper(ccProxyAttributesPropertyToTerraform, false)(this._attributes.internalValue),
            configuration_archive: ccProxyConfigurationArchivePropertyToTerraform(this._configurationArchive.internalValue),
            configuration_file: ccProxyConfigurationFilePropertyToTerraform(this._configurationFile.internalValue),
            customer_kms_key_arn: cdktn.stringToTerraform(this._customerKmsKeyArn),
            ip_addressing_configuration: ccProxyIpAddressingConfigurationPropertyToTerraform(this._ipAddressingConfiguration.internalValue),
            name: cdktn.stringToTerraform(this._name),
            proxy_version: cdktn.stringToTerraform(this._proxyVersion),
            role_arn: cdktn.stringToTerraform(this._roleArn),
            security_groups: cdktn.listMapper(cdktn.stringToTerraform, false)(this._securityGroups),
            subnets: cdktn.listMapper(cdktn.stringToTerraform, false)(this._subnets),
            tags: cdktn.listMapper(ccProxyTagsPropertyToTerraform, false)(this._tags.internalValue),
            type: cdktn.stringToTerraform(this._type),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            attributes: {
                value: cdktn.listMapperHcl(ccProxyAttributesPropertyToHclTerraform, false)(this._attributes.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcProxy.AttributesPropertyList",
            },
            configuration_archive: {
                value: ccProxyConfigurationArchivePropertyToHclTerraform(this._configurationArchive.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcProxy.ConfigurationArchiveProperty",
            },
            configuration_file: {
                value: ccProxyConfigurationFilePropertyToHclTerraform(this._configurationFile.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcProxy.ConfigurationFileProperty",
            },
            customer_kms_key_arn: {
                value: cdktn.stringToHclTerraform(this._customerKmsKeyArn),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            ip_addressing_configuration: {
                value: ccProxyIpAddressingConfigurationPropertyToHclTerraform(this._ipAddressingConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcProxy.IpAddressingConfigurationProperty",
            },
            name: {
                value: cdktn.stringToHclTerraform(this._name),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            proxy_version: {
                value: cdktn.stringToHclTerraform(this._proxyVersion),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            role_arn: {
                value: cdktn.stringToHclTerraform(this._roleArn),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            security_groups: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._securityGroups),
                isBlock: false,
                type: "list",
                storageClassType: "stringList",
            },
            subnets: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._subnets),
                isBlock: false,
                type: "list",
                storageClassType: "stringList",
            },
            tags: {
                value: cdktn.listMapperHcl(ccProxyTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcProxy.TagsPropertyList",
            },
            type: {
                value: cdktn.stringToHclTerraform(this._type),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccProxyAttributesPropertyToTerraform(struct?: CcProxy.AttributesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccProxyAttributesPropertyToHclTerraform(struct?: CcProxy.AttributesProperty | cdktn.IResolvable): any {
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


export function ccProxyAvailabilityZonesPropertyToTerraform(struct?: CcProxy.AvailabilityZonesProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccProxyAvailabilityZonesPropertyToHclTerraform(struct?: CcProxy.AvailabilityZonesProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccProxyConfigurationArchivePropertyToTerraform(struct?: CcProxy.ConfigurationArchiveProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        configuration_bytes: cdktn.stringToTerraform(struct!.configurationBytes),
    }
}


export function ccProxyConfigurationArchivePropertyToHclTerraform(struct?: CcProxy.ConfigurationArchiveProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        configuration_bytes: {
            value: cdktn.stringToHclTerraform(struct!.configurationBytes),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccProxyConfigurationFilePropertyToTerraform(struct?: CcProxy.ConfigurationFileProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        configuration_bytes: cdktn.stringToTerraform(struct!.configurationBytes),
    }
}


export function ccProxyConfigurationFilePropertyToHclTerraform(struct?: CcProxy.ConfigurationFileProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        configuration_bytes: {
            value: cdktn.stringToHclTerraform(struct!.configurationBytes),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccProxyConfigurationMetadataPropertyToTerraform(struct?: CcProxy.ConfigurationMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccProxyConfigurationMetadataPropertyToHclTerraform(struct?: CcProxy.ConfigurationMetadataProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccProxyIpAddressingConfigurationPropertyToTerraform(struct?: CcProxy.IpAddressingConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        ipv_4_addressability: cdktn.stringToTerraform(struct!.ipv4Addressability),
        ipv_6_addressability: cdktn.stringToTerraform(struct!.ipv6Addressability),
    }
}


export function ccProxyIpAddressingConfigurationPropertyToHclTerraform(struct?: CcProxy.IpAddressingConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        ipv_4_addressability: {
            value: cdktn.stringToHclTerraform(struct!.ipv4Addressability),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        ipv_6_addressability: {
            value: cdktn.stringToHclTerraform(struct!.ipv6Addressability),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccProxyTagsPropertyToTerraform(struct?: CcProxy.TagsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccProxyTagsPropertyToHclTerraform(struct?: CcProxy.TagsProperty | cdktn.IResolvable): any {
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


export namespace CcProxy {
export interface AttributesProperty {
    /**
    * The name of the attribute.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#key CcProxy#key}
    */
    readonly key?: string;
    /**
    * The value of the attribute.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#value CcProxy#value}
    */
    readonly value?: string;
}
export class AttributesPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): AttributesProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: AttributesProperty | cdktn.IResolvable | undefined) {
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

export class AttributesPropertyList extends cdktn.ComplexList {
    public internalValue? : AttributesProperty[] | cdktn.IResolvable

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
    public get(index: number): AttributesPropertyOutputReference {
        return new AttributesPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface AvailabilityZonesProperty {
}
export class AvailabilityZonesPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    * @param complexObjectIndex the index of this item in the list
    * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
        super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
    }

    public get internalValue(): AvailabilityZonesProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AvailabilityZonesProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // subnet_id - computed: true, optional: false, required: false
    public get subnetId() {
        return this.getStringAttribute('subnet_id');
    }

    // zone_id - computed: true, optional: false, required: false
    public get zoneId() {
        return this.getStringAttribute('zone_id');
    }

    // zone_name - computed: true, optional: false, required: false
    public get zoneName() {
        return this.getStringAttribute('zone_name');
    }
}

export class AvailabilityZonesPropertyList extends cdktn.ComplexList {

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
    public get(index: number): AvailabilityZonesPropertyOutputReference {
        return new AvailabilityZonesPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface ConfigurationArchiveProperty {
    /**
    * The base64-encoded contents of the proxy configuration archive. The decoded contents must be a valid ZIP archive with at least one entry. The archive can be at most 10 MB (10,485,760 bytes), with at most 50 entries and at most 50 MB (52,428,800 bytes) of uncompressed content.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_bytes CcProxy#configuration_bytes}
    */
    readonly configurationBytes?: string;
}
export class ConfigurationArchivePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ConfigurationArchiveProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._configurationBytes !== undefined) {
            hasAnyValues = true;
            internalValueResult.configurationBytes = this._configurationBytes;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ConfigurationArchiveProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._configurationBytes = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._configurationBytes = value.configurationBytes;
        }
    }

    // configuration_bytes - computed: true, optional: true, required: false
    private _configurationBytes?: string; 
    public get configurationBytes() {
        return this.getStringAttribute('configuration_bytes');
    }
    public set configurationBytes(value: string) {
        this._configurationBytes = value;
    }
    public resetConfigurationBytes() {
        this._configurationBytes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get configurationBytesInput() {
        return this._configurationBytes;
    }
}
export interface ConfigurationFileProperty {
    /**
    * The base64-encoded contents of the proxy configuration file. The decoded contents must be a valid Envoy bootstrap configuration for the requested proxy version, and can be at most 128 KB (131,072 bytes).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#configuration_bytes CcProxy#configuration_bytes}
    */
    readonly configurationBytes?: string;
}
export class ConfigurationFilePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ConfigurationFileProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._configurationBytes !== undefined) {
            hasAnyValues = true;
            internalValueResult.configurationBytes = this._configurationBytes;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ConfigurationFileProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._configurationBytes = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._configurationBytes = value.configurationBytes;
        }
    }

    // configuration_bytes - computed: true, optional: true, required: false
    private _configurationBytes?: string; 
    public get configurationBytes() {
        return this.getStringAttribute('configuration_bytes');
    }
    public set configurationBytes(value: string) {
        this._configurationBytes = value;
    }
    public resetConfigurationBytes() {
        this._configurationBytes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get configurationBytesInput() {
        return this._configurationBytes;
    }
}
export interface ConfigurationMetadataProperty {
}
export class ConfigurationMetadataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ConfigurationMetadataProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ConfigurationMetadataProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // config_archive_hash - computed: true, optional: false, required: false
    public get configArchiveHash() {
        return this.getStringAttribute('config_archive_hash');
    }

    // config_archive_last_updated_at - computed: true, optional: false, required: false
    public get configArchiveLastUpdatedAt() {
        return this.getStringAttribute('config_archive_last_updated_at');
    }

    // config_file_hash - computed: true, optional: false, required: false
    public get configFileHash() {
        return this.getStringAttribute('config_file_hash');
    }

    // config_file_last_updated_at - computed: true, optional: false, required: false
    public get configFileLastUpdatedAt() {
        return this.getStringAttribute('config_file_last_updated_at');
    }
}
export interface IpAddressingConfigurationProperty {
    /**
    * The IPv4 addressability of the proxy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#ipv_4_addressability CcProxy#ipv_4_addressability}
    */
    readonly ipv4Addressability: string;
    /**
    * The IPv6 addressability of the proxy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#ipv_6_addressability CcProxy#ipv_6_addressability}
    */
    readonly ipv6Addressability: string;
}
export class IpAddressingConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): IpAddressingConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._ipv4Addressability !== undefined) {
            hasAnyValues = true;
            internalValueResult.ipv4Addressability = this._ipv4Addressability;
        }
        if (this._ipv6Addressability !== undefined) {
            hasAnyValues = true;
            internalValueResult.ipv6Addressability = this._ipv6Addressability;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: IpAddressingConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._ipv4Addressability = undefined;
            this._ipv6Addressability = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._ipv4Addressability = value.ipv4Addressability;
            this._ipv6Addressability = value.ipv6Addressability;
        }
    }

    // ipv_4_addressability - computed: false, optional: false, required: true
    private _ipv4Addressability?: string; 
    public get ipv4Addressability() {
        return this.getStringAttribute('ipv_4_addressability');
    }
    public set ipv4Addressability(value: string) {
        this._ipv4Addressability = value;
    }
    // Temporarily expose input value. Use with caution.
    public get ipv4AddressabilityInput() {
        return this._ipv4Addressability;
    }

    // ipv_6_addressability - computed: false, optional: false, required: true
    private _ipv6Addressability?: string; 
    public get ipv6Addressability() {
        return this.getStringAttribute('ipv_6_addressability');
    }
    public set ipv6Addressability(value: string) {
        this._ipv6Addressability = value;
    }
    // Temporarily expose input value. Use with caution.
    public get ipv6AddressabilityInput() {
        return this._ipv6Addressability;
    }
}
export interface TagsProperty {
    /**
    * The key of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#key CcProxy#key}
    */
    readonly key?: string;
    /**
    * The value of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/elasticloadbalancingproxy_proxy#value CcProxy#value}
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

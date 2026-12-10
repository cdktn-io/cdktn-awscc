// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcFirewallProps extends cdktn.TerraformMetaArguments {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#availability_zone_change_protection CcFirewall#availability_zone_change_protection}
    */
    readonly availabilityZoneChangeProtection?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#availability_zone_mappings CcFirewall#availability_zone_mappings}
    */
    readonly availabilityZoneMappings?: CcFirewall.AvailabilityZoneMappingProperty[] | cdktn.IResolvable;
    /**
    * Whether deleting a proxy-mode firewall also deletes the NAT gateways that Network Firewall created for it from NatGatewayCreateMappings. Defaults to true. Set to false to keep the NAT gateways; they are released from the firewall and keep working as regular NAT gateways. Elastic IP addresses are never released. NAT gateways that Network Firewall did not create are never deleted. Ignored for a firewall that preserves source IP addresses. This property is write-only.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#delete_associated_nat_gateways CcFirewall#delete_associated_nat_gateways}
    */
    readonly deleteAssociatedNatGateways?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#delete_protection CcFirewall#delete_protection}
    */
    readonly deleteProtection?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#description CcFirewall#description}
    */
    readonly description?: string;
    /**
    * The types of analysis to enable for the firewall. Can be TLS_SNI, HTTP_HOST, or both.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#enabled_analysis_types CcFirewall#enabled_analysis_types}
    */
    readonly enabledAnalysisTypes?: string[];
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#firewall_name CcFirewall#firewall_name}
    */
    readonly firewallName: string;
    /**
    * A resource ARN.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#firewall_policy_arn CcFirewall#firewall_policy_arn}
    */
    readonly firewallPolicyArn: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#firewall_policy_change_protection CcFirewall#firewall_policy_change_protection}
    */
    readonly firewallPolicyChangeProtection?: boolean | cdktn.IResolvable;
    /**
    * NAT gateways for Network Firewall to create and manage for a proxy-mode firewall, one per Availability Zone the firewall serves. Network Firewall creates each NAT gateway in the given subnet with the given Elastic IPs. To expand the firewall into a new Availability Zone, add an endpoint subnet in that zone to VpcEndpoint.SubnetMappings and a matching entry here. This property is write-only: Network Firewall does not return it.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#nat_gateway_create_mappings CcFirewall#nat_gateway_create_mappings}
    */
    readonly natGatewayCreateMappings?: CcFirewall.NatGatewayCreateMappingsProperty[] | cdktn.IResolvable;
    /**
    * Deprecated. Attaching an existing NAT gateway to a proxy-mode firewall is no longer supported; use NatGatewayCreateMappings so that Network Firewall creates the NAT gateway. A template that sets this property fails.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#nat_gateway_mappings CcFirewall#nat_gateway_mappings}
    */
    readonly natGatewayMappings?: CcFirewall.NatGatewayMappingProperty[] | cdktn.IResolvable;
    /**
    * Deprecated. You don't need to specify this property: a firewall that you create with VpcEndpoint and NatGatewayCreateMappings is a proxy-mode firewall. Network Firewall still accepts true, and returns true for a proxy-mode firewall. You can't change this setting after you create the firewall.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#no_source_preservation CcFirewall#no_source_preservation}
    */
    readonly noSourcePreservation?: boolean | cdktn.IResolvable;
    /**
    * The proxy listener configuration for a proxy-mode (no source preservation) firewall.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#proxy_settings CcFirewall#proxy_settings}
    */
    readonly proxySettings?: CcFirewall.ProxySettingsProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#subnet_change_protection CcFirewall#subnet_change_protection}
    */
    readonly subnetChangeProtection?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#subnet_mappings CcFirewall#subnet_mappings}
    */
    readonly subnetMappings?: CcFirewall.SubnetMappingProperty[] | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#tags CcFirewall#tags}
    */
    readonly tags?: CcFirewall.TagProperty[] | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#transit_gateway_id CcFirewall#transit_gateway_id}
    */
    readonly transitGatewayId?: string;
    /**
    * For a proxy-mode firewall, how Network Firewall handles traffic that isn't sent to the proxy (transparent traffic) after inspecting it. NAT_ALL sends it out through the firewall's NAT gateway, translating its source address. NAT_NONE returns it to the network without translation. If you don't specify it for a proxy-mode firewall, Network Firewall uses NAT_ALL. You can't change this setting after you create the firewall.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#transparent_filtering_nat_scope CcFirewall#transparent_filtering_nat_scope}
    */
    readonly transparentFilteringNatScope?: string;
    /**
    * The VPC and endpoint subnets for a proxy-mode firewall. To create a proxy-mode firewall, provide this and NatGatewayCreateMappings instead of the top-level VpcId and SubnetMappings. VpcId can't be changed after creation. To add an Availability Zone, add an endpoint subnet in that zone here together with a matching NatGatewayCreateMappings entry; to remove an Availability Zone, remove its endpoint subnet.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#vpc_endpoint CcFirewall#vpc_endpoint}
    */
    readonly vpcEndpoint?: CcFirewall.VpcEndpointProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#vpc_id CcFirewall#vpc_id}
    */
    readonly vpcId?: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall awscc_networkfirewall_firewall}
*/
export class CcFirewall extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_networkfirewall_firewall";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcFirewall resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcFirewall to import
    * @param importFromId The id of the existing CcFirewall that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcFirewall to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_networkfirewall_firewall", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::NetworkFirewall::Firewall",l:[
        {AvailabilityZoneChangeProtection:"b",AvailabilityZoneMappings:"(@1)",DeleteProtection:"b",Description:1,EnabledAnalysisTypes:"[s]",FirewallName:1,FirewallPolicyArn:1,FirewallPolicyChangeProtection:"b",NatGatewayMappings:"(@2)",NoSourcePreservation:"b",ProxySettings:"@3",SubnetChangeProtection:"b",SubnetMappings:"(@5)",Tags:"(@6)",TransitGatewayId:1,VpcEndpoint:"@7",VpcId:1},
        {AvailabilityZone:1},
        {NatGatewayId:1},
        {ListenerProperties:"[@4]"},
        {Port:"n",Type:1},
        {IPAddressType:1,SubnetId:1},
        {Key:1,Value:1},
        {SubnetMappings:"(@5)",VpcId:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcFirewall { return cfnRuntime.fromCfn(CcFirewall, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall awscc_networkfirewall_firewall} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcFirewallProps
    */
    public constructor(scope: Construct, id: string, config: CcFirewallProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_networkfirewall_firewall',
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
    public _hydrate(config: CcFirewallProps) {
        if (config.availabilityZoneChangeProtection !== undefined) { this._availabilityZoneChangeProtection = config.availabilityZoneChangeProtection; }
        if (config.availabilityZoneMappings !== undefined) { this._availabilityZoneMappings.internalValue = config.availabilityZoneMappings; }
        if (config.deleteAssociatedNatGateways !== undefined) { this._deleteAssociatedNatGateways = config.deleteAssociatedNatGateways; }
        if (config.deleteProtection !== undefined) { this._deleteProtection = config.deleteProtection; }
        if (config.description !== undefined) { this._description = config.description; }
        if (config.enabledAnalysisTypes !== undefined) { this._enabledAnalysisTypes = config.enabledAnalysisTypes; }
        if (config.firewallName !== undefined) { this._firewallName = config.firewallName; }
        if (config.firewallPolicyArn !== undefined) { this._firewallPolicyArn = config.firewallPolicyArn; }
        if (config.firewallPolicyChangeProtection !== undefined) { this._firewallPolicyChangeProtection = config.firewallPolicyChangeProtection; }
        if (config.natGatewayCreateMappings !== undefined) { this._natGatewayCreateMappings.internalValue = config.natGatewayCreateMappings; }
        if (config.natGatewayMappings !== undefined) { this._natGatewayMappings.internalValue = config.natGatewayMappings; }
        if (config.noSourcePreservation !== undefined) { this._noSourcePreservation = config.noSourcePreservation; }
        if (config.proxySettings !== undefined) { this._proxySettings.internalValue = config.proxySettings; }
        if (config.subnetChangeProtection !== undefined) { this._subnetChangeProtection = config.subnetChangeProtection; }
        if (config.subnetMappings !== undefined) { this._subnetMappings.internalValue = config.subnetMappings; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
        if (config.transitGatewayId !== undefined) { this._transitGatewayId = config.transitGatewayId; }
        if (config.transparentFilteringNatScope !== undefined) { this._transparentFilteringNatScope = config.transparentFilteringNatScope; }
        if (config.vpcEndpoint !== undefined) { this._vpcEndpoint.internalValue = config.vpcEndpoint; }
        if (config.vpcId !== undefined) { this._vpcId = config.vpcId; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // availability_zone_change_protection - computed: true, optional: true, required: false
    private _availabilityZoneChangeProtection?: boolean | cdktn.IResolvable; 
    public get availabilityZoneChangeProtection() {
        return this.getBooleanAttribute('availability_zone_change_protection');
    }
    public set availabilityZoneChangeProtection(value: boolean | cdktn.IResolvable) {
        this._availabilityZoneChangeProtection = value;
    }
    public resetAvailabilityZoneChangeProtection() {
        this._availabilityZoneChangeProtection = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get availabilityZoneChangeProtectionInput() {
        return this._availabilityZoneChangeProtection;
    }

    // availability_zone_mappings - computed: true, optional: true, required: false
    private _availabilityZoneMappings = new CcFirewall.AvailabilityZoneMappingPropertyList(this, "availability_zone_mappings", true);
    public get availabilityZoneMappings() {
        return this._availabilityZoneMappings;
    }
    public putAvailabilityZoneMappings(value: CcFirewall.AvailabilityZoneMappingProperty[] | cdktn.IResolvable) {
        this._availabilityZoneMappings.internalValue = value;
    }
    public resetAvailabilityZoneMappings() {
        this._availabilityZoneMappings.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get availabilityZoneMappingsInput() {
        return this._availabilityZoneMappings.internalValue;
    }

    // delete_associated_nat_gateways - computed: true, optional: true, required: false
    private _deleteAssociatedNatGateways?: boolean | cdktn.IResolvable; 
    public get deleteAssociatedNatGateways() {
        return this.getBooleanAttribute('delete_associated_nat_gateways');
    }
    public set deleteAssociatedNatGateways(value: boolean | cdktn.IResolvable) {
        this._deleteAssociatedNatGateways = value;
    }
    public resetDeleteAssociatedNatGateways() {
        this._deleteAssociatedNatGateways = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get deleteAssociatedNatGatewaysInput() {
        return this._deleteAssociatedNatGateways;
    }

    // delete_protection - computed: true, optional: true, required: false
    private _deleteProtection?: boolean | cdktn.IResolvable; 
    public get deleteProtection() {
        return this.getBooleanAttribute('delete_protection');
    }
    public set deleteProtection(value: boolean | cdktn.IResolvable) {
        this._deleteProtection = value;
    }
    public resetDeleteProtection() {
        this._deleteProtection = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get deleteProtectionInput() {
        return this._deleteProtection;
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

    // enabled_analysis_types - computed: true, optional: true, required: false
    private _enabledAnalysisTypes?: string[]; 
    public get enabledAnalysisTypes() {
        return this.getListAttribute('enabled_analysis_types');
    }
    public set enabledAnalysisTypes(value: string[]) {
        this._enabledAnalysisTypes = value;
    }
    public resetEnabledAnalysisTypes() {
        this._enabledAnalysisTypes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get enabledAnalysisTypesInput() {
        return this._enabledAnalysisTypes;
    }

    // endpoint_ids - computed: true, optional: false, required: false
    public get endpointIds() {
        return this.getListAttribute('endpoint_ids');
    }

    // firewall_arn - computed: true, optional: false, required: false
    public get firewallArn() {
        return this.getStringAttribute('firewall_arn');
    }

    // firewall_id - computed: true, optional: false, required: false
    public get firewallId() {
        return this.getStringAttribute('firewall_id');
    }

    // firewall_name - computed: false, optional: false, required: true
    private _firewallName?: string; 
    public get firewallName() {
        return this.getStringAttribute('firewall_name');
    }
    public set firewallName(value: string) {
        this._firewallName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get firewallNameInput() {
        return this._firewallName;
    }

    // firewall_policy_arn - computed: false, optional: false, required: true
    private _firewallPolicyArn?: string; 
    public get firewallPolicyArn() {
        return this.getStringAttribute('firewall_policy_arn');
    }
    public set firewallPolicyArn(value: string) {
        this._firewallPolicyArn = value;
    }
    // Temporarily expose input value. Use with caution.
    public get firewallPolicyArnInput() {
        return this._firewallPolicyArn;
    }

    // firewall_policy_change_protection - computed: true, optional: true, required: false
    private _firewallPolicyChangeProtection?: boolean | cdktn.IResolvable; 
    public get firewallPolicyChangeProtection() {
        return this.getBooleanAttribute('firewall_policy_change_protection');
    }
    public set firewallPolicyChangeProtection(value: boolean | cdktn.IResolvable) {
        this._firewallPolicyChangeProtection = value;
    }
    public resetFirewallPolicyChangeProtection() {
        this._firewallPolicyChangeProtection = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get firewallPolicyChangeProtectionInput() {
        return this._firewallPolicyChangeProtection;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // nat_gateway_create_mappings - computed: true, optional: true, required: false
    private _natGatewayCreateMappings = new CcFirewall.NatGatewayCreateMappingsPropertyList(this, "nat_gateway_create_mappings", true);
    public get natGatewayCreateMappings() {
        return this._natGatewayCreateMappings;
    }
    public putNatGatewayCreateMappings(value: CcFirewall.NatGatewayCreateMappingsProperty[] | cdktn.IResolvable) {
        this._natGatewayCreateMappings.internalValue = value;
    }
    public resetNatGatewayCreateMappings() {
        this._natGatewayCreateMappings.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get natGatewayCreateMappingsInput() {
        return this._natGatewayCreateMappings.internalValue;
    }

    // nat_gateway_mappings - computed: true, optional: true, required: false
    private _natGatewayMappings = new CcFirewall.NatGatewayMappingPropertyList(this, "nat_gateway_mappings", true);
    public get natGatewayMappings() {
        return this._natGatewayMappings;
    }
    public putNatGatewayMappings(value: CcFirewall.NatGatewayMappingProperty[] | cdktn.IResolvable) {
        this._natGatewayMappings.internalValue = value;
    }
    public resetNatGatewayMappings() {
        this._natGatewayMappings.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get natGatewayMappingsInput() {
        return this._natGatewayMappings.internalValue;
    }

    // no_source_preservation - computed: true, optional: true, required: false
    private _noSourcePreservation?: boolean | cdktn.IResolvable; 
    public get noSourcePreservation() {
        return this.getBooleanAttribute('no_source_preservation');
    }
    public set noSourcePreservation(value: boolean | cdktn.IResolvable) {
        this._noSourcePreservation = value;
    }
    public resetNoSourcePreservation() {
        this._noSourcePreservation = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get noSourcePreservationInput() {
        return this._noSourcePreservation;
    }

    // number_of_associations - computed: true, optional: false, required: false
    public get numberOfAssociations() {
        return this.getNumberAttribute('number_of_associations');
    }

    // proxy_settings - computed: true, optional: true, required: false
    private _proxySettings = new CcFirewall.ProxySettingsPropertyOutputReference(this, "proxy_settings");
    public get proxySettings() {
        return this._proxySettings;
    }
    public putProxySettings(value: CcFirewall.ProxySettingsProperty) {
        this._proxySettings.internalValue = value;
    }
    public resetProxySettings() {
        this._proxySettings.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get proxySettingsInput() {
        return this._proxySettings.internalValue;
    }

    // subnet_change_protection - computed: true, optional: true, required: false
    private _subnetChangeProtection?: boolean | cdktn.IResolvable; 
    public get subnetChangeProtection() {
        return this.getBooleanAttribute('subnet_change_protection');
    }
    public set subnetChangeProtection(value: boolean | cdktn.IResolvable) {
        this._subnetChangeProtection = value;
    }
    public resetSubnetChangeProtection() {
        this._subnetChangeProtection = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get subnetChangeProtectionInput() {
        return this._subnetChangeProtection;
    }

    // subnet_mappings - computed: true, optional: true, required: false
    private _subnetMappings = new CcFirewall.SubnetMappingPropertyList(this, "subnet_mappings", true);
    public get subnetMappings() {
        return this._subnetMappings;
    }
    public putSubnetMappings(value: CcFirewall.SubnetMappingProperty[] | cdktn.IResolvable) {
        this._subnetMappings.internalValue = value;
    }
    public resetSubnetMappings() {
        this._subnetMappings.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get subnetMappingsInput() {
        return this._subnetMappings.internalValue;
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcFirewall.TagPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcFirewall.TagProperty[] | cdktn.IResolvable) {
        this._tags.internalValue = value;
    }
    public resetTags() {
        this._tags.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags.internalValue;
    }

    // transit_gateway_attachment_id - computed: true, optional: false, required: false
    public get transitGatewayAttachmentId() {
        return this.getStringAttribute('transit_gateway_attachment_id');
    }

    // transit_gateway_id - computed: true, optional: true, required: false
    private _transitGatewayId?: string; 
    public get transitGatewayId() {
        return this.getStringAttribute('transit_gateway_id');
    }
    public set transitGatewayId(value: string) {
        this._transitGatewayId = value;
    }
    public resetTransitGatewayId() {
        this._transitGatewayId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get transitGatewayIdInput() {
        return this._transitGatewayId;
    }

    // transparent_filtering_nat_scope - computed: true, optional: true, required: false
    private _transparentFilteringNatScope?: string; 
    public get transparentFilteringNatScope() {
        return this.getStringAttribute('transparent_filtering_nat_scope');
    }
    public set transparentFilteringNatScope(value: string) {
        this._transparentFilteringNatScope = value;
    }
    public resetTransparentFilteringNatScope() {
        this._transparentFilteringNatScope = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get transparentFilteringNatScopeInput() {
        return this._transparentFilteringNatScope;
    }

    // vpc_endpoint - computed: true, optional: true, required: false
    private _vpcEndpoint = new CcFirewall.VpcEndpointPropertyOutputReference(this, "vpc_endpoint");
    public get vpcEndpoint() {
        return this._vpcEndpoint;
    }
    public putVpcEndpoint(value: CcFirewall.VpcEndpointProperty) {
        this._vpcEndpoint.internalValue = value;
    }
    public resetVpcEndpoint() {
        this._vpcEndpoint.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get vpcEndpointInput() {
        return this._vpcEndpoint.internalValue;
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

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            availability_zone_change_protection: cdktn.booleanToTerraform(this._availabilityZoneChangeProtection),
            availability_zone_mappings: cdktn.listMapper(ccFirewallAvailabilityZoneMappingPropertyToTerraform, false)(this._availabilityZoneMappings.internalValue),
            delete_associated_nat_gateways: cdktn.booleanToTerraform(this._deleteAssociatedNatGateways),
            delete_protection: cdktn.booleanToTerraform(this._deleteProtection),
            description: cdktn.stringToTerraform(this._description),
            enabled_analysis_types: cdktn.listMapper(cdktn.stringToTerraform, false)(this._enabledAnalysisTypes),
            firewall_name: cdktn.stringToTerraform(this._firewallName),
            firewall_policy_arn: cdktn.stringToTerraform(this._firewallPolicyArn),
            firewall_policy_change_protection: cdktn.booleanToTerraform(this._firewallPolicyChangeProtection),
            nat_gateway_create_mappings: cdktn.listMapper(ccFirewallNatGatewayCreateMappingsPropertyToTerraform, false)(this._natGatewayCreateMappings.internalValue),
            nat_gateway_mappings: cdktn.listMapper(ccFirewallNatGatewayMappingPropertyToTerraform, false)(this._natGatewayMappings.internalValue),
            no_source_preservation: cdktn.booleanToTerraform(this._noSourcePreservation),
            proxy_settings: ccFirewallProxySettingsPropertyToTerraform(this._proxySettings.internalValue),
            subnet_change_protection: cdktn.booleanToTerraform(this._subnetChangeProtection),
            subnet_mappings: cdktn.listMapper(ccFirewallSubnetMappingPropertyToTerraform, false)(this._subnetMappings.internalValue),
            tags: cdktn.listMapper(ccFirewallTagPropertyToTerraform, false)(this._tags.internalValue),
            transit_gateway_id: cdktn.stringToTerraform(this._transitGatewayId),
            transparent_filtering_nat_scope: cdktn.stringToTerraform(this._transparentFilteringNatScope),
            vpc_endpoint: ccFirewallVpcEndpointPropertyToTerraform(this._vpcEndpoint.internalValue),
            vpc_id: cdktn.stringToTerraform(this._vpcId),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            availability_zone_change_protection: {
                value: cdktn.booleanToHclTerraform(this._availabilityZoneChangeProtection),
                isBlock: false,
                type: "simple",
                storageClassType: "boolean",
            },
            availability_zone_mappings: {
                value: cdktn.listMapperHcl(ccFirewallAvailabilityZoneMappingPropertyToHclTerraform, false)(this._availabilityZoneMappings.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcFirewall.AvailabilityZoneMappingPropertyList",
            },
            delete_associated_nat_gateways: {
                value: cdktn.booleanToHclTerraform(this._deleteAssociatedNatGateways),
                isBlock: false,
                type: "simple",
                storageClassType: "boolean",
            },
            delete_protection: {
                value: cdktn.booleanToHclTerraform(this._deleteProtection),
                isBlock: false,
                type: "simple",
                storageClassType: "boolean",
            },
            description: {
                value: cdktn.stringToHclTerraform(this._description),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            enabled_analysis_types: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._enabledAnalysisTypes),
                isBlock: false,
                type: "list",
                storageClassType: "stringList",
            },
            firewall_name: {
                value: cdktn.stringToHclTerraform(this._firewallName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            firewall_policy_arn: {
                value: cdktn.stringToHclTerraform(this._firewallPolicyArn),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            firewall_policy_change_protection: {
                value: cdktn.booleanToHclTerraform(this._firewallPolicyChangeProtection),
                isBlock: false,
                type: "simple",
                storageClassType: "boolean",
            },
            nat_gateway_create_mappings: {
                value: cdktn.listMapperHcl(ccFirewallNatGatewayCreateMappingsPropertyToHclTerraform, false)(this._natGatewayCreateMappings.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcFirewall.NatGatewayCreateMappingsPropertyList",
            },
            nat_gateway_mappings: {
                value: cdktn.listMapperHcl(ccFirewallNatGatewayMappingPropertyToHclTerraform, false)(this._natGatewayMappings.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcFirewall.NatGatewayMappingPropertyList",
            },
            no_source_preservation: {
                value: cdktn.booleanToHclTerraform(this._noSourcePreservation),
                isBlock: false,
                type: "simple",
                storageClassType: "boolean",
            },
            proxy_settings: {
                value: ccFirewallProxySettingsPropertyToHclTerraform(this._proxySettings.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcFirewall.ProxySettingsProperty",
            },
            subnet_change_protection: {
                value: cdktn.booleanToHclTerraform(this._subnetChangeProtection),
                isBlock: false,
                type: "simple",
                storageClassType: "boolean",
            },
            subnet_mappings: {
                value: cdktn.listMapperHcl(ccFirewallSubnetMappingPropertyToHclTerraform, false)(this._subnetMappings.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcFirewall.SubnetMappingPropertyList",
            },
            tags: {
                value: cdktn.listMapperHcl(ccFirewallTagPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcFirewall.TagPropertyList",
            },
            transit_gateway_id: {
                value: cdktn.stringToHclTerraform(this._transitGatewayId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            transparent_filtering_nat_scope: {
                value: cdktn.stringToHclTerraform(this._transparentFilteringNatScope),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            vpc_endpoint: {
                value: ccFirewallVpcEndpointPropertyToHclTerraform(this._vpcEndpoint.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcFirewall.VpcEndpointProperty",
            },
            vpc_id: {
                value: cdktn.stringToHclTerraform(this._vpcId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccFirewallAvailabilityZoneMappingPropertyToTerraform(struct?: CcFirewall.AvailabilityZoneMappingProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        availability_zone: cdktn.stringToTerraform(struct!.availabilityZone),
    }
}


export function ccFirewallAvailabilityZoneMappingPropertyToHclTerraform(struct?: CcFirewall.AvailabilityZoneMappingProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        availability_zone: {
            value: cdktn.stringToHclTerraform(struct!.availabilityZone),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccFirewallNatGatewayCreateMappingsPropertyToTerraform(struct?: CcFirewall.NatGatewayCreateMappingsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        allocation_ids: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.allocationIds),
        private_ips: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.privateIps),
        subnet_id: cdktn.stringToTerraform(struct!.subnetId),
    }
}


export function ccFirewallNatGatewayCreateMappingsPropertyToHclTerraform(struct?: CcFirewall.NatGatewayCreateMappingsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        allocation_ids: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.allocationIds),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
        private_ips: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.privateIps),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
        subnet_id: {
            value: cdktn.stringToHclTerraform(struct!.subnetId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccFirewallNatGatewayMappingPropertyToTerraform(struct?: CcFirewall.NatGatewayMappingProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        nat_gateway_id: cdktn.stringToTerraform(struct!.natGatewayId),
    }
}


export function ccFirewallNatGatewayMappingPropertyToHclTerraform(struct?: CcFirewall.NatGatewayMappingProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        nat_gateway_id: {
            value: cdktn.stringToHclTerraform(struct!.natGatewayId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccFirewallListenerPropertyPropertyToTerraform(struct?: CcFirewall.ListenerPropertyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        port: cdktn.numberToTerraform(struct!.port),
        type: cdktn.stringToTerraform(struct!.type),
    }
}


export function ccFirewallListenerPropertyPropertyToHclTerraform(struct?: CcFirewall.ListenerPropertyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        port: {
            value: cdktn.numberToHclTerraform(struct!.port),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        type: {
            value: cdktn.stringToHclTerraform(struct!.type),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccFirewallProxySettingsPropertyToTerraform(struct?: CcFirewall.ProxySettingsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        listener_properties: cdktn.listMapper(ccFirewallListenerPropertyPropertyToTerraform, false)(struct!.listenerProperties),
    }
}


export function ccFirewallProxySettingsPropertyToHclTerraform(struct?: CcFirewall.ProxySettingsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        listener_properties: {
            value: cdktn.listMapperHcl(ccFirewallListenerPropertyPropertyToHclTerraform, false)(struct!.listenerProperties),
            isBlock: true,
            type: "list",
            storageClassType: "ListenerPropertyPropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccFirewallSubnetMappingPropertyToTerraform(struct?: CcFirewall.SubnetMappingProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        ip_address_type: cdktn.stringToTerraform(struct!.ipAddressType),
        subnet_id: cdktn.stringToTerraform(struct!.subnetId),
    }
}


export function ccFirewallSubnetMappingPropertyToHclTerraform(struct?: CcFirewall.SubnetMappingProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        ip_address_type: {
            value: cdktn.stringToHclTerraform(struct!.ipAddressType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        subnet_id: {
            value: cdktn.stringToHclTerraform(struct!.subnetId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccFirewallTagPropertyToTerraform(struct?: CcFirewall.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccFirewallTagPropertyToHclTerraform(struct?: CcFirewall.TagProperty | cdktn.IResolvable): any {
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


export function ccFirewallSubnetMappingsPropertyToTerraform(struct?: CcFirewall.SubnetMappingsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        ip_address_type: cdktn.stringToTerraform(struct!.ipAddressType),
        subnet_id: cdktn.stringToTerraform(struct!.subnetId),
    }
}


export function ccFirewallSubnetMappingsPropertyToHclTerraform(struct?: CcFirewall.SubnetMappingsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        ip_address_type: {
            value: cdktn.stringToHclTerraform(struct!.ipAddressType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        subnet_id: {
            value: cdktn.stringToHclTerraform(struct!.subnetId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccFirewallVpcEndpointPropertyToTerraform(struct?: CcFirewall.VpcEndpointProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        subnet_mappings: cdktn.listMapper(ccFirewallSubnetMappingsPropertyToTerraform, false)(struct!.subnetMappings),
        vpc_id: cdktn.stringToTerraform(struct!.vpcId),
    }
}


export function ccFirewallVpcEndpointPropertyToHclTerraform(struct?: CcFirewall.VpcEndpointProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        subnet_mappings: {
            value: cdktn.listMapperHcl(ccFirewallSubnetMappingsPropertyToHclTerraform, false)(struct!.subnetMappings),
            isBlock: true,
            type: "set",
            storageClassType: "SubnetMappingsPropertyList",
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


export namespace CcFirewall {
export interface AvailabilityZoneMappingProperty {
    /**
    * A AvailabilityZone
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#availability_zone CcFirewall#availability_zone}
    */
    readonly availabilityZone?: string;
}
export class AvailabilityZoneMappingPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): AvailabilityZoneMappingProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._availabilityZone !== undefined) {
            hasAnyValues = true;
            internalValueResult.availabilityZone = this._availabilityZone;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AvailabilityZoneMappingProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._availabilityZone = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._availabilityZone = value.availabilityZone;
        }
    }

    // availability_zone - computed: true, optional: true, required: false
    private _availabilityZone?: string; 
    public get availabilityZone() {
        return this.getStringAttribute('availability_zone');
    }
    public set availabilityZone(value: string) {
        this._availabilityZone = value;
    }
    public resetAvailabilityZone() {
        this._availabilityZone = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get availabilityZoneInput() {
        return this._availabilityZone;
    }
}

export class AvailabilityZoneMappingPropertyList extends cdktn.ComplexList {
    public internalValue? : AvailabilityZoneMappingProperty[] | cdktn.IResolvable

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
    public get(index: number): AvailabilityZoneMappingPropertyOutputReference {
        return new AvailabilityZoneMappingPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface NatGatewayCreateMappingsProperty {
    /**
    * The allocation IDs of the Elastic IP addresses to assign to the NAT gateway. At least one is required.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#allocation_ids CcFirewall#allocation_ids}
    */
    readonly allocationIds?: string[];
    /**
    * The private IPv4 addresses for the NAT gateway, from the NAT subnet's range. Specify one for each Elastic IP in AllocationIds.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#private_ips CcFirewall#private_ips}
    */
    readonly privateIps?: string[];
    /**
    * The unique identifier of the subnet that Network Firewall creates the NAT gateway in. This must be a public subnet with a route to an internet gateway.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#subnet_id CcFirewall#subnet_id}
    */
    readonly subnetId?: string;
}
export class NatGatewayCreateMappingsPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): NatGatewayCreateMappingsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._allocationIds !== undefined) {
            hasAnyValues = true;
            internalValueResult.allocationIds = this._allocationIds;
        }
        if (this._privateIps !== undefined) {
            hasAnyValues = true;
            internalValueResult.privateIps = this._privateIps;
        }
        if (this._subnetId !== undefined) {
            hasAnyValues = true;
            internalValueResult.subnetId = this._subnetId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: NatGatewayCreateMappingsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._allocationIds = undefined;
            this._privateIps = undefined;
            this._subnetId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._allocationIds = value.allocationIds;
            this._privateIps = value.privateIps;
            this._subnetId = value.subnetId;
        }
    }

    // allocation_ids - computed: true, optional: true, required: false
    private _allocationIds?: string[]; 
    public get allocationIds() {
        return cdktn.Fn.tolist(this.getListAttribute('allocation_ids'));
    }
    public set allocationIds(value: string[]) {
        this._allocationIds = value;
    }
    public resetAllocationIds() {
        this._allocationIds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get allocationIdsInput() {
        return this._allocationIds;
    }

    // private_ips - computed: true, optional: true, required: false
    private _privateIps?: string[]; 
    public get privateIps() {
        return cdktn.Fn.tolist(this.getListAttribute('private_ips'));
    }
    public set privateIps(value: string[]) {
        this._privateIps = value;
    }
    public resetPrivateIps() {
        this._privateIps = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get privateIpsInput() {
        return this._privateIps;
    }

    // subnet_id - computed: true, optional: true, required: false
    private _subnetId?: string; 
    public get subnetId() {
        return this.getStringAttribute('subnet_id');
    }
    public set subnetId(value: string) {
        this._subnetId = value;
    }
    public resetSubnetId() {
        this._subnetId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get subnetIdInput() {
        return this._subnetId;
    }
}

export class NatGatewayCreateMappingsPropertyList extends cdktn.ComplexList {
    public internalValue? : NatGatewayCreateMappingsProperty[] | cdktn.IResolvable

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
    public get(index: number): NatGatewayCreateMappingsPropertyOutputReference {
        return new NatGatewayCreateMappingsPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface NatGatewayMappingProperty {
    /**
    * The unique identifier of a NAT gateway.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#nat_gateway_id CcFirewall#nat_gateway_id}
    */
    readonly natGatewayId?: string;
}
export class NatGatewayMappingPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): NatGatewayMappingProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._natGatewayId !== undefined) {
            hasAnyValues = true;
            internalValueResult.natGatewayId = this._natGatewayId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: NatGatewayMappingProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._natGatewayId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._natGatewayId = value.natGatewayId;
        }
    }

    // nat_gateway_id - computed: true, optional: true, required: false
    private _natGatewayId?: string; 
    public get natGatewayId() {
        return this.getStringAttribute('nat_gateway_id');
    }
    public set natGatewayId(value: string) {
        this._natGatewayId = value;
    }
    public resetNatGatewayId() {
        this._natGatewayId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get natGatewayIdInput() {
        return this._natGatewayId;
    }
}

export class NatGatewayMappingPropertyList extends cdktn.ComplexList {
    public internalValue? : NatGatewayMappingProperty[] | cdktn.IResolvable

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
    public get(index: number): NatGatewayMappingPropertyOutputReference {
        return new NatGatewayMappingPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface ListenerPropertyProperty {
    /**
    * The port the proxy listener accepts traffic on.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#port CcFirewall#port}
    */
    readonly port?: number;
    /**
    * The protocol the proxy listener uses.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#type CcFirewall#type}
    */
    readonly type?: string;
}
export class ListenerPropertyPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): ListenerPropertyProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._port !== undefined) {
            hasAnyValues = true;
            internalValueResult.port = this._port;
        }
        if (this._type !== undefined) {
            hasAnyValues = true;
            internalValueResult.type = this._type;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ListenerPropertyProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._port = undefined;
            this._type = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._port = value.port;
            this._type = value.type;
        }
    }

    // port - computed: true, optional: true, required: false
    private _port?: number; 
    public get port() {
        return this.getNumberAttribute('port');
    }
    public set port(value: number) {
        this._port = value;
    }
    public resetPort() {
        this._port = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get portInput() {
        return this._port;
    }

    // type - computed: true, optional: true, required: false
    private _type?: string; 
    public get type() {
        return this.getStringAttribute('type');
    }
    public set type(value: string) {
        this._type = value;
    }
    public resetType() {
        this._type = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get typeInput() {
        return this._type;
    }
}

export class ListenerPropertyPropertyList extends cdktn.ComplexList {
    public internalValue? : ListenerPropertyProperty[] | cdktn.IResolvable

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
    public get(index: number): ListenerPropertyPropertyOutputReference {
        return new ListenerPropertyPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface ProxySettingsProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#listener_properties CcFirewall#listener_properties}
    */
    readonly listenerProperties?: ListenerPropertyProperty[] | cdktn.IResolvable;
}
export class ProxySettingsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProxySettingsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._listenerProperties?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.listenerProperties = this._listenerProperties?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProxySettingsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._listenerProperties.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._listenerProperties.internalValue = value.listenerProperties;
        }
    }

    // listener_properties - computed: true, optional: true, required: false
    private _listenerProperties = new ListenerPropertyPropertyList(this, "listener_properties", false);
    public get listenerProperties() {
        return this._listenerProperties;
    }
    public putListenerProperties(value: ListenerPropertyProperty[] | cdktn.IResolvable) {
        this._listenerProperties.internalValue = value;
    }
    public resetListenerProperties() {
        this._listenerProperties.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get listenerPropertiesInput() {
        return this._listenerProperties.internalValue;
    }
}
export interface SubnetMappingProperty {
    /**
    * A IPAddressType
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#ip_address_type CcFirewall#ip_address_type}
    */
    readonly ipAddressType?: string;
    /**
    * A SubnetId.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#subnet_id CcFirewall#subnet_id}
    */
    readonly subnetId?: string;
}
export class SubnetMappingPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): SubnetMappingProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._ipAddressType !== undefined) {
            hasAnyValues = true;
            internalValueResult.ipAddressType = this._ipAddressType;
        }
        if (this._subnetId !== undefined) {
            hasAnyValues = true;
            internalValueResult.subnetId = this._subnetId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SubnetMappingProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._ipAddressType = undefined;
            this._subnetId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._ipAddressType = value.ipAddressType;
            this._subnetId = value.subnetId;
        }
    }

    // ip_address_type - computed: true, optional: true, required: false
    private _ipAddressType?: string; 
    public get ipAddressType() {
        return this.getStringAttribute('ip_address_type');
    }
    public set ipAddressType(value: string) {
        this._ipAddressType = value;
    }
    public resetIpAddressType() {
        this._ipAddressType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get ipAddressTypeInput() {
        return this._ipAddressType;
    }

    // subnet_id - computed: true, optional: true, required: false
    private _subnetId?: string; 
    public get subnetId() {
        return this.getStringAttribute('subnet_id');
    }
    public set subnetId(value: string) {
        this._subnetId = value;
    }
    public resetSubnetId() {
        this._subnetId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get subnetIdInput() {
        return this._subnetId;
    }
}

export class SubnetMappingPropertyList extends cdktn.ComplexList {
    public internalValue? : SubnetMappingProperty[] | cdktn.IResolvable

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
    public get(index: number): SubnetMappingPropertyOutputReference {
        return new SubnetMappingPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface TagProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#key CcFirewall#key}
    */
    readonly key?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#value CcFirewall#value}
    */
    readonly value?: string;
}
export class TagPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): TagProperty | cdktn.IResolvable | undefined {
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

    public set internalValue(value: TagProperty | cdktn.IResolvable | undefined) {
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

export class TagPropertyList extends cdktn.ComplexList {
    public internalValue? : TagProperty[] | cdktn.IResolvable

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
    public get(index: number): TagPropertyOutputReference {
        return new TagPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface SubnetMappingsProperty {
    /**
    * A IPAddressType
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#ip_address_type CcFirewall#ip_address_type}
    */
    readonly ipAddressType?: string;
    /**
    * A SubnetId.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#subnet_id CcFirewall#subnet_id}
    */
    readonly subnetId?: string;
}
export class SubnetMappingsPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): SubnetMappingsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._ipAddressType !== undefined) {
            hasAnyValues = true;
            internalValueResult.ipAddressType = this._ipAddressType;
        }
        if (this._subnetId !== undefined) {
            hasAnyValues = true;
            internalValueResult.subnetId = this._subnetId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SubnetMappingsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._ipAddressType = undefined;
            this._subnetId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._ipAddressType = value.ipAddressType;
            this._subnetId = value.subnetId;
        }
    }

    // ip_address_type - computed: true, optional: true, required: false
    private _ipAddressType?: string; 
    public get ipAddressType() {
        return this.getStringAttribute('ip_address_type');
    }
    public set ipAddressType(value: string) {
        this._ipAddressType = value;
    }
    public resetIpAddressType() {
        this._ipAddressType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get ipAddressTypeInput() {
        return this._ipAddressType;
    }

    // subnet_id - computed: true, optional: true, required: false
    private _subnetId?: string; 
    public get subnetId() {
        return this.getStringAttribute('subnet_id');
    }
    public set subnetId(value: string) {
        this._subnetId = value;
    }
    public resetSubnetId() {
        this._subnetId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get subnetIdInput() {
        return this._subnetId;
    }
}

export class SubnetMappingsPropertyList extends cdktn.ComplexList {
    public internalValue? : SubnetMappingsProperty[] | cdktn.IResolvable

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
    public get(index: number): SubnetMappingsPropertyOutputReference {
        return new SubnetMappingsPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface VpcEndpointProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#subnet_mappings CcFirewall#subnet_mappings}
    */
    readonly subnetMappings?: SubnetMappingsProperty[] | cdktn.IResolvable;
    /**
    * The unique identifier of the VPC for the firewall endpoint.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networkfirewall_firewall#vpc_id CcFirewall#vpc_id}
    */
    readonly vpcId?: string;
}
export class VpcEndpointPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): VpcEndpointProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._subnetMappings?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.subnetMappings = this._subnetMappings?.internalValue;
        }
        if (this._vpcId !== undefined) {
            hasAnyValues = true;
            internalValueResult.vpcId = this._vpcId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: VpcEndpointProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._subnetMappings.internalValue = undefined;
            this._vpcId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._subnetMappings.internalValue = value.subnetMappings;
            this._vpcId = value.vpcId;
        }
    }

    // subnet_mappings - computed: true, optional: true, required: false
    private _subnetMappings = new SubnetMappingsPropertyList(this, "subnet_mappings", true);
    public get subnetMappings() {
        return this._subnetMappings;
    }
    public putSubnetMappings(value: SubnetMappingsProperty[] | cdktn.IResolvable) {
        this._subnetMappings.internalValue = value;
    }
    public resetSubnetMappings() {
        this._subnetMappings.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get subnetMappingsInput() {
        return this._subnetMappings.internalValue;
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

// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcVpcAttachmentProps extends cdktn.TerraformMetaArguments {
    /**
    * The ID of a core network for the VPC attachment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#core_network_id CcVpcAttachment#core_network_id}
    */
    readonly coreNetworkId: string;
    /**
    * The complete set of NAT gateway rules on the attachment. Updating this property replaces the entire rule set, and rules left out of the new value are removed. To remove all rules, specify an empty list or remove this property. NAT gateway support can't be enabled without rules, so it is then disabled unless NatGatewaySupport is specified. Only the core network owner can configure NAT gateway rules. The rules aren't returned when the attachment is read, so drift detection doesn't check them. Not available in AWS GovCloud (US).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#nat_gateway_rules CcVpcAttachment#nat_gateway_rules}
    */
    readonly natGatewayRules?: CcVpcAttachment.NatGatewayRulesProperty[] | cdktn.IResolvable;
    /**
    * Whether NAT gateway support is enabled on the attachment. Required when NatGatewayRules lists rules. Set to DISABLE with NatGatewayRules to keep the rules on the attachment without translating traffic, and set it to ENABLE to activate them again. An attachment that is pending acceptance applies this setting once it is accepted. Only the core network owner can configure or read NAT gateway settings. Not available in AWS GovCloud (US).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#nat_gateway_support CcVpcAttachment#nat_gateway_support}
    */
    readonly natGatewaySupport?: string;
    /**
    * Vpc options of the attachment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#options CcVpcAttachment#options}
    */
    readonly options?: CcVpcAttachment.VpcOptionsProperty;
    /**
    * Routing policy label
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#routing_policy_label CcVpcAttachment#routing_policy_label}
    */
    readonly routingPolicyLabel?: string;
    /**
    * Subnet Arn list
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#subnet_arns CcVpcAttachment#subnet_arns}
    */
    readonly subnetArns: string[];
    /**
    * Tags for the attachment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#tags CcVpcAttachment#tags}
    */
    readonly tags?: CcVpcAttachment.TagsProperty[] | cdktn.IResolvable;
    /**
    * The ARN of the VPC.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#vpc_arn CcVpcAttachment#vpc_arn}
    */
    readonly vpcArn: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment awscc_networkmanager_vpc_attachment}
*/
export class CcVpcAttachment extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_networkmanager_vpc_attachment";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcVpcAttachment resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcVpcAttachment to import
    * @param importFromId The id of the existing CcVpcAttachment that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcVpcAttachment to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_networkmanager_vpc_attachment", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::NetworkManager::VpcAttachment",l:[
        {CoreNetworkId:1,Options:"@1",ProposedSegmentChange:0,RoutingPolicyLabel:1,SubnetArns:"[s]",Tags:"(@2)",VpcArn:1},
        {ApplianceModeSupport:"b",DnsSupport:"b",Ipv6Support:["b","ipv_6_support"],SecurityGroupReferencingSupport:"b"},
        {Key:1,Value:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcVpcAttachment { return cfnRuntime.fromCfn(CcVpcAttachment, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment awscc_networkmanager_vpc_attachment} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcVpcAttachmentProps
    */
    public constructor(scope: Construct, id: string, config: CcVpcAttachmentProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_networkmanager_vpc_attachment',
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
    public _hydrate(config: CcVpcAttachmentProps) {
        if (config.coreNetworkId !== undefined) { this._coreNetworkId = config.coreNetworkId; }
        if (config.natGatewayRules !== undefined) { this._natGatewayRules.internalValue = config.natGatewayRules; }
        if (config.natGatewaySupport !== undefined) { this._natGatewaySupport = config.natGatewaySupport; }
        if (config.options !== undefined) { this._options.internalValue = config.options; }
        if (config.routingPolicyLabel !== undefined) { this._routingPolicyLabel = config.routingPolicyLabel; }
        if (config.subnetArns !== undefined) { this._subnetArns = config.subnetArns; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
        if (config.vpcArn !== undefined) { this._vpcArn = config.vpcArn; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // attachment_id - computed: true, optional: false, required: false
    public get attachmentId() {
        return this.getStringAttribute('attachment_id');
    }

    // attachment_policy_rule_number - computed: true, optional: false, required: false
    public get attachmentPolicyRuleNumber() {
        return this.getNumberAttribute('attachment_policy_rule_number');
    }

    // attachment_type - computed: true, optional: false, required: false
    public get attachmentType() {
        return this.getStringAttribute('attachment_type');
    }

    // core_network_arn - computed: true, optional: false, required: false
    public get coreNetworkArn() {
        return this.getStringAttribute('core_network_arn');
    }

    // core_network_id - computed: false, optional: false, required: true
    private _coreNetworkId?: string; 
    public get coreNetworkId() {
        return this.getStringAttribute('core_network_id');
    }
    public set coreNetworkId(value: string) {
        this._coreNetworkId = value;
    }
    // Temporarily expose input value. Use with caution.
    public get coreNetworkIdInput() {
        return this._coreNetworkId;
    }

    // created_at - computed: true, optional: false, required: false
    public get createdAt() {
        return this.getStringAttribute('created_at');
    }

    // edge_location - computed: true, optional: false, required: false
    public get edgeLocation() {
        return this.getStringAttribute('edge_location');
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // last_modification_errors - computed: true, optional: false, required: false
    public get lastModificationErrors() {
        return this.getListAttribute('last_modification_errors');
    }

    // nat_gateway_rules - computed: true, optional: true, required: false
    private _natGatewayRules = new CcVpcAttachment.NatGatewayRulesPropertyList(this, "nat_gateway_rules", true);
    public get natGatewayRules() {
        return this._natGatewayRules;
    }
    public putNatGatewayRules(value: CcVpcAttachment.NatGatewayRulesProperty[] | cdktn.IResolvable) {
        this._natGatewayRules.internalValue = value;
    }
    public resetNatGatewayRules() {
        this._natGatewayRules.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get natGatewayRulesInput() {
        return this._natGatewayRules.internalValue;
    }

    // nat_gateway_support - computed: true, optional: true, required: false
    private _natGatewaySupport?: string; 
    public get natGatewaySupport() {
        return this.getStringAttribute('nat_gateway_support');
    }
    public set natGatewaySupport(value: string) {
        this._natGatewaySupport = value;
    }
    public resetNatGatewaySupport() {
        this._natGatewaySupport = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get natGatewaySupportInput() {
        return this._natGatewaySupport;
    }

    // nat_system_route_support - computed: true, optional: false, required: false
    public get natSystemRouteSupport() {
        return this.getBooleanAttribute('nat_system_route_support');
    }

    // network_function_group_name - computed: true, optional: false, required: false
    public get networkFunctionGroupName() {
        return this.getStringAttribute('network_function_group_name');
    }

    // options - computed: true, optional: true, required: false
    private _options = new CcVpcAttachment.VpcOptionsPropertyOutputReference(this, "options");
    public get options() {
        return this._options;
    }
    public putOptions(value: CcVpcAttachment.VpcOptionsProperty) {
        this._options.internalValue = value;
    }
    public resetOptions() {
        this._options.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get optionsInput() {
        return this._options.internalValue;
    }

    // owner_account_id - computed: true, optional: false, required: false
    public get ownerAccountId() {
        return this.getStringAttribute('owner_account_id');
    }

    // proposed_network_function_group_change - computed: true, optional: false, required: false
    private _proposedNetworkFunctionGroupChange = new CcVpcAttachment.ProposedNetworkFunctionGroupChangePropertyOutputReference(this, "proposed_network_function_group_change");
    public get proposedNetworkFunctionGroupChange() {
        return this._proposedNetworkFunctionGroupChange;
    }

    // proposed_segment_change - computed: true, optional: false, required: false
    private _proposedSegmentChange = new CcVpcAttachment.ProposedSegmentChangePropertyOutputReference(this, "proposed_segment_change");
    public get proposedSegmentChange() {
        return this._proposedSegmentChange;
    }

    // resource_arn - computed: true, optional: false, required: false
    public get resourceArn() {
        return this.getStringAttribute('resource_arn');
    }

    // routing_policy_label - computed: true, optional: true, required: false
    private _routingPolicyLabel?: string; 
    public get routingPolicyLabel() {
        return this.getStringAttribute('routing_policy_label');
    }
    public set routingPolicyLabel(value: string) {
        this._routingPolicyLabel = value;
    }
    public resetRoutingPolicyLabel() {
        this._routingPolicyLabel = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get routingPolicyLabelInput() {
        return this._routingPolicyLabel;
    }

    // segment_name - computed: true, optional: false, required: false
    public get segmentName() {
        return this.getStringAttribute('segment_name');
    }

    // state - computed: true, optional: false, required: false
    public get state() {
        return this.getStringAttribute('state');
    }

    // subnet_arns - computed: false, optional: false, required: true
    private _subnetArns?: string[]; 
    public get subnetArns() {
        return this.getListAttribute('subnet_arns');
    }
    public set subnetArns(value: string[]) {
        this._subnetArns = value;
    }
    // Temporarily expose input value. Use with caution.
    public get subnetArnsInput() {
        return this._subnetArns;
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcVpcAttachment.TagsPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcVpcAttachment.TagsProperty[] | cdktn.IResolvable) {
        this._tags.internalValue = value;
    }
    public resetTags() {
        this._tags.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags.internalValue;
    }

    // updated_at - computed: true, optional: false, required: false
    public get updatedAt() {
        return this.getStringAttribute('updated_at');
    }

    // vpc_arn - computed: false, optional: false, required: true
    private _vpcArn?: string; 
    public get vpcArn() {
        return this.getStringAttribute('vpc_arn');
    }
    public set vpcArn(value: string) {
        this._vpcArn = value;
    }
    // Temporarily expose input value. Use with caution.
    public get vpcArnInput() {
        return this._vpcArn;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            core_network_id: cdktn.stringToTerraform(this._coreNetworkId),
            nat_gateway_rules: cdktn.listMapper(ccVpcAttachmentNatGatewayRulesPropertyToTerraform, false)(this._natGatewayRules.internalValue),
            nat_gateway_support: cdktn.stringToTerraform(this._natGatewaySupport),
            options: ccVpcAttachmentVpcOptionsPropertyToTerraform(this._options.internalValue),
            routing_policy_label: cdktn.stringToTerraform(this._routingPolicyLabel),
            subnet_arns: cdktn.listMapper(cdktn.stringToTerraform, false)(this._subnetArns),
            tags: cdktn.listMapper(ccVpcAttachmentTagsPropertyToTerraform, false)(this._tags.internalValue),
            vpc_arn: cdktn.stringToTerraform(this._vpcArn),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            core_network_id: {
                value: cdktn.stringToHclTerraform(this._coreNetworkId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            nat_gateway_rules: {
                value: cdktn.listMapperHcl(ccVpcAttachmentNatGatewayRulesPropertyToHclTerraform, false)(this._natGatewayRules.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcVpcAttachment.NatGatewayRulesPropertyList",
            },
            nat_gateway_support: {
                value: cdktn.stringToHclTerraform(this._natGatewaySupport),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            options: {
                value: ccVpcAttachmentVpcOptionsPropertyToHclTerraform(this._options.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcVpcAttachment.VpcOptionsProperty",
            },
            routing_policy_label: {
                value: cdktn.stringToHclTerraform(this._routingPolicyLabel),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            subnet_arns: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._subnetArns),
                isBlock: false,
                type: "list",
                storageClassType: "stringList",
            },
            tags: {
                value: cdktn.listMapperHcl(ccVpcAttachmentTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcVpcAttachment.TagsPropertyList",
            },
            vpc_arn: {
                value: cdktn.stringToHclTerraform(this._vpcArn),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccVpcAttachmentNatGatewayRulesPropertyToTerraform(struct?: CcVpcAttachment.NatGatewayRulesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        match_source_cidr: cdktn.stringToTerraform(struct!.matchSourceCidr),
        nat_cidr: cdktn.stringToTerraform(struct!.natCidr),
        rule_number: cdktn.numberToTerraform(struct!.ruleNumber),
    }
}


export function ccVpcAttachmentNatGatewayRulesPropertyToHclTerraform(struct?: CcVpcAttachment.NatGatewayRulesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        match_source_cidr: {
            value: cdktn.stringToHclTerraform(struct!.matchSourceCidr),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        nat_cidr: {
            value: cdktn.stringToHclTerraform(struct!.natCidr),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        rule_number: {
            value: cdktn.numberToHclTerraform(struct!.ruleNumber),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccVpcAttachmentVpcOptionsPropertyToTerraform(struct?: CcVpcAttachment.VpcOptionsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        appliance_mode_support: cdktn.booleanToTerraform(struct!.applianceModeSupport),
        dns_support: cdktn.booleanToTerraform(struct!.dnsSupport),
        ipv_6_support: cdktn.booleanToTerraform(struct!.ipv6Support),
        security_group_referencing_support: cdktn.booleanToTerraform(struct!.securityGroupReferencingSupport),
    }
}


export function ccVpcAttachmentVpcOptionsPropertyToHclTerraform(struct?: CcVpcAttachment.VpcOptionsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        appliance_mode_support: {
            value: cdktn.booleanToHclTerraform(struct!.applianceModeSupport),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        dns_support: {
            value: cdktn.booleanToHclTerraform(struct!.dnsSupport),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        ipv_6_support: {
            value: cdktn.booleanToHclTerraform(struct!.ipv6Support),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        security_group_referencing_support: {
            value: cdktn.booleanToHclTerraform(struct!.securityGroupReferencingSupport),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccVpcAttachmentProposedNetworkFunctionGroupChangeTagsPropertyToTerraform(struct?: CcVpcAttachment.ProposedNetworkFunctionGroupChangeTagsProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccVpcAttachmentProposedNetworkFunctionGroupChangeTagsPropertyToHclTerraform(struct?: CcVpcAttachment.ProposedNetworkFunctionGroupChangeTagsProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccVpcAttachmentProposedNetworkFunctionGroupChangePropertyToTerraform(struct?: CcVpcAttachment.ProposedNetworkFunctionGroupChangeProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccVpcAttachmentProposedNetworkFunctionGroupChangePropertyToHclTerraform(struct?: CcVpcAttachment.ProposedNetworkFunctionGroupChangeProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccVpcAttachmentTagPropertyToTerraform(struct?: CcVpcAttachment.TagProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccVpcAttachmentTagPropertyToHclTerraform(struct?: CcVpcAttachment.TagProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccVpcAttachmentProposedSegmentChangePropertyToTerraform(struct?: CcVpcAttachment.ProposedSegmentChangeProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccVpcAttachmentProposedSegmentChangePropertyToHclTerraform(struct?: CcVpcAttachment.ProposedSegmentChangeProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccVpcAttachmentTagsPropertyToTerraform(struct?: CcVpcAttachment.TagsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccVpcAttachmentTagsPropertyToHclTerraform(struct?: CcVpcAttachment.TagsProperty | cdktn.IResolvable): any {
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


export namespace CcVpcAttachment {
export interface NatGatewayRulesProperty {
    /**
    * The IPv4 CIDR that source traffic is matched against for translation.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#match_source_cidr CcVpcAttachment#match_source_cidr}
    */
    readonly matchSourceCidr?: string;
    /**
    * The IPv4 CIDR that matched source traffic is translated into. Must have the same prefix length as MatchSourceCidr.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#nat_cidr CcVpcAttachment#nat_cidr}
    */
    readonly natCidr?: string;
    /**
    * The rule number that uniquely identifies the NAT rule on the attachment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#rule_number CcVpcAttachment#rule_number}
    */
    readonly ruleNumber?: number;
}
export class NatGatewayRulesPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): NatGatewayRulesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._matchSourceCidr !== undefined) {
            hasAnyValues = true;
            internalValueResult.matchSourceCidr = this._matchSourceCidr;
        }
        if (this._natCidr !== undefined) {
            hasAnyValues = true;
            internalValueResult.natCidr = this._natCidr;
        }
        if (this._ruleNumber !== undefined) {
            hasAnyValues = true;
            internalValueResult.ruleNumber = this._ruleNumber;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: NatGatewayRulesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._matchSourceCidr = undefined;
            this._natCidr = undefined;
            this._ruleNumber = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._matchSourceCidr = value.matchSourceCidr;
            this._natCidr = value.natCidr;
            this._ruleNumber = value.ruleNumber;
        }
    }

    // match_source_cidr - computed: true, optional: true, required: false
    private _matchSourceCidr?: string; 
    public get matchSourceCidr() {
        return this.getStringAttribute('match_source_cidr');
    }
    public set matchSourceCidr(value: string) {
        this._matchSourceCidr = value;
    }
    public resetMatchSourceCidr() {
        this._matchSourceCidr = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get matchSourceCidrInput() {
        return this._matchSourceCidr;
    }

    // nat_cidr - computed: true, optional: true, required: false
    private _natCidr?: string; 
    public get natCidr() {
        return this.getStringAttribute('nat_cidr');
    }
    public set natCidr(value: string) {
        this._natCidr = value;
    }
    public resetNatCidr() {
        this._natCidr = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get natCidrInput() {
        return this._natCidr;
    }

    // rule_number - computed: true, optional: true, required: false
    private _ruleNumber?: number; 
    public get ruleNumber() {
        return this.getNumberAttribute('rule_number');
    }
    public set ruleNumber(value: number) {
        this._ruleNumber = value;
    }
    public resetRuleNumber() {
        this._ruleNumber = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get ruleNumberInput() {
        return this._ruleNumber;
    }
}

export class NatGatewayRulesPropertyList extends cdktn.ComplexList {
    public internalValue? : NatGatewayRulesProperty[] | cdktn.IResolvable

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
    public get(index: number): NatGatewayRulesPropertyOutputReference {
        return new NatGatewayRulesPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface VpcOptionsProperty {
    /**
    * Indicates whether to enable ApplianceModeSupport Support for Vpc Attachment. Valid Values: true | false
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#appliance_mode_support CcVpcAttachment#appliance_mode_support}
    */
    readonly applianceModeSupport?: boolean | cdktn.IResolvable;
    /**
    * Indicates whether to enable private DNS Support for Vpc Attachment. Valid Values: true | false
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#dns_support CcVpcAttachment#dns_support}
    */
    readonly dnsSupport?: boolean | cdktn.IResolvable;
    /**
    * Indicates whether to enable Ipv6 Support for Vpc Attachment. Valid Values: enable | disable
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#ipv_6_support CcVpcAttachment#ipv_6_support}
    */
    readonly ipv6Support?: boolean | cdktn.IResolvable;
    /**
    * Indicates whether to enable Security Group Referencing Support for Vpc Attachment. Valid Values: true | false
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#security_group_referencing_support CcVpcAttachment#security_group_referencing_support}
    */
    readonly securityGroupReferencingSupport?: boolean | cdktn.IResolvable;
}
export class VpcOptionsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): VpcOptionsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._applianceModeSupport !== undefined) {
            hasAnyValues = true;
            internalValueResult.applianceModeSupport = this._applianceModeSupport;
        }
        if (this._dnsSupport !== undefined) {
            hasAnyValues = true;
            internalValueResult.dnsSupport = this._dnsSupport;
        }
        if (this._ipv6Support !== undefined) {
            hasAnyValues = true;
            internalValueResult.ipv6Support = this._ipv6Support;
        }
        if (this._securityGroupReferencingSupport !== undefined) {
            hasAnyValues = true;
            internalValueResult.securityGroupReferencingSupport = this._securityGroupReferencingSupport;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: VpcOptionsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._applianceModeSupport = undefined;
            this._dnsSupport = undefined;
            this._ipv6Support = undefined;
            this._securityGroupReferencingSupport = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._applianceModeSupport = value.applianceModeSupport;
            this._dnsSupport = value.dnsSupport;
            this._ipv6Support = value.ipv6Support;
            this._securityGroupReferencingSupport = value.securityGroupReferencingSupport;
        }
    }

    // appliance_mode_support - computed: true, optional: true, required: false
    private _applianceModeSupport?: boolean | cdktn.IResolvable; 
    public get applianceModeSupport() {
        return this.getBooleanAttribute('appliance_mode_support');
    }
    public set applianceModeSupport(value: boolean | cdktn.IResolvable) {
        this._applianceModeSupport = value;
    }
    public resetApplianceModeSupport() {
        this._applianceModeSupport = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get applianceModeSupportInput() {
        return this._applianceModeSupport;
    }

    // dns_support - computed: true, optional: true, required: false
    private _dnsSupport?: boolean | cdktn.IResolvable; 
    public get dnsSupport() {
        return this.getBooleanAttribute('dns_support');
    }
    public set dnsSupport(value: boolean | cdktn.IResolvable) {
        this._dnsSupport = value;
    }
    public resetDnsSupport() {
        this._dnsSupport = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dnsSupportInput() {
        return this._dnsSupport;
    }

    // ipv_6_support - computed: true, optional: true, required: false
    private _ipv6Support?: boolean | cdktn.IResolvable; 
    public get ipv6Support() {
        return this.getBooleanAttribute('ipv_6_support');
    }
    public set ipv6Support(value: boolean | cdktn.IResolvable) {
        this._ipv6Support = value;
    }
    public resetIpv6Support() {
        this._ipv6Support = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get ipv6SupportInput() {
        return this._ipv6Support;
    }

    // security_group_referencing_support - computed: true, optional: true, required: false
    private _securityGroupReferencingSupport?: boolean | cdktn.IResolvable; 
    public get securityGroupReferencingSupport() {
        return this.getBooleanAttribute('security_group_referencing_support');
    }
    public set securityGroupReferencingSupport(value: boolean | cdktn.IResolvable) {
        this._securityGroupReferencingSupport = value;
    }
    public resetSecurityGroupReferencingSupport() {
        this._securityGroupReferencingSupport = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get securityGroupReferencingSupportInput() {
        return this._securityGroupReferencingSupport;
    }
}
export interface ProposedNetworkFunctionGroupChangeTagsProperty {
}
export class ProposedNetworkFunctionGroupChangeTagsPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): ProposedNetworkFunctionGroupChangeTagsProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProposedNetworkFunctionGroupChangeTagsProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // key - computed: true, optional: false, required: false
    public get key() {
        return this.getStringAttribute('key');
    }

    // value - computed: true, optional: false, required: false
    public get value() {
        return this.getStringAttribute('value');
    }
}

export class ProposedNetworkFunctionGroupChangeTagsPropertyList extends cdktn.ComplexList {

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
    public get(index: number): ProposedNetworkFunctionGroupChangeTagsPropertyOutputReference {
        return new ProposedNetworkFunctionGroupChangeTagsPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface ProposedNetworkFunctionGroupChangeProperty {
}
export class ProposedNetworkFunctionGroupChangePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProposedNetworkFunctionGroupChangeProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProposedNetworkFunctionGroupChangeProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // attachment_policy_rule_number - computed: true, optional: false, required: false
    public get attachmentPolicyRuleNumber() {
        return this.getNumberAttribute('attachment_policy_rule_number');
    }

    // network_function_group_name - computed: true, optional: false, required: false
    public get networkFunctionGroupName() {
        return this.getStringAttribute('network_function_group_name');
    }

    // tags - computed: true, optional: false, required: false
    private _tags = new ProposedNetworkFunctionGroupChangeTagsPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
}
export interface TagProperty {
}
export class TagPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): TagProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TagProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // key - computed: true, optional: false, required: false
    public get key() {
        return this.getStringAttribute('key');
    }

    // value - computed: true, optional: false, required: false
    public get value() {
        return this.getStringAttribute('value');
    }
}

export class TagPropertyList extends cdktn.ComplexList {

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
export interface ProposedSegmentChangeProperty {
}
export class ProposedSegmentChangePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ProposedSegmentChangeProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProposedSegmentChangeProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // attachment_policy_rule_number - computed: true, optional: false, required: false
    public get attachmentPolicyRuleNumber() {
        return this.getNumberAttribute('attachment_policy_rule_number');
    }

    // segment_name - computed: true, optional: false, required: false
    public get segmentName() {
        return this.getStringAttribute('segment_name');
    }

    // tags - computed: true, optional: false, required: false
    private _tags = new TagPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
}
export interface TagsProperty {
    /**
    * The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#key CcVpcAttachment#key}
    */
    readonly key?: string;
    /**
    * The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.111.0/docs/resources/networkmanager_vpc_attachment#value CcVpcAttachment#value}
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

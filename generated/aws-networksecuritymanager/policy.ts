// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcPolicyProps extends cdktn.TerraformMetaArguments {
    /**
    * List of templates and rules associated with this policy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#associated_template_and_rule_list CcPolicy#associated_template_and_rule_list}
    */
    readonly associatedTemplateAndRuleList?: CcPolicy.AssociatedTemplateAndRuleProperty[] | cdktn.IResolvable;
    /**
    * The type of firewall.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#firewall_type CcPolicy#firewall_type}
    */
    readonly firewallType: string;
    /**
    * Configuration settings for policy behavior.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#policy_configuration CcPolicy#policy_configuration}
    */
    readonly policyConfiguration: CcPolicy.PolicyConfigurationProperty;
    /**
    * A description of the policy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#policy_description CcPolicy#policy_description}
    */
    readonly policyDescription?: string;
    /**
    * The name of the policy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#policy_name CcPolicy#policy_name}
    */
    readonly policyName: string;
    /**
    * The priority of the policy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#priority CcPolicy#priority}
    */
    readonly priority: number;
    /**
    * The tags associated with the policy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#tags CcPolicy#tags}
    */
    readonly tags?: CcPolicy.TagProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy awscc_networksecuritymanager_policy}
*/
export class CcPolicy extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_networksecuritymanager_policy";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcPolicy resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcPolicy to import
    * @param importFromId The id of the existing CcPolicy that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcPolicy to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_networksecuritymanager_policy", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::NetworkSecurityManager::Policy",l:[
        {AssociatedTemplateAndRuleList:"[@1]",FirewallType:1,PolicyConfiguration:"@2",PolicyDescription:1,PolicyName:1,Priority:"n",Tags:"(@4)"},
        {RuleArn:1,TemplateArn:1},
        {RemediationEnabled:"b",ResourcesCleanUp:"b",WafConfig:"@3"},
        {ConflictResolution:1,ExistingCustomerWebACLResolution:1},
        {Key:1,Value:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcPolicy { return cfnRuntime.fromCfn(CcPolicy, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy awscc_networksecuritymanager_policy} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcPolicyProps
    */
    public constructor(scope: Construct, id: string, config: CcPolicyProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_networksecuritymanager_policy',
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
    public _hydrate(config: CcPolicyProps) {
        if (config.associatedTemplateAndRuleList !== undefined) { this._associatedTemplateAndRuleList.internalValue = config.associatedTemplateAndRuleList; }
        if (config.firewallType !== undefined) { this._firewallType = config.firewallType; }
        if (config.policyConfiguration !== undefined) { this._policyConfiguration.internalValue = config.policyConfiguration; }
        if (config.policyDescription !== undefined) { this._policyDescription = config.policyDescription; }
        if (config.policyName !== undefined) { this._policyName = config.policyName; }
        if (config.priority !== undefined) { this._priority = config.priority; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // associated_template_and_rule_list - computed: true, optional: true, required: false
    private _associatedTemplateAndRuleList = new CcPolicy.AssociatedTemplateAndRulePropertyList(this, "associated_template_and_rule_list", false);
    public get associatedTemplateAndRuleList() {
        return this._associatedTemplateAndRuleList;
    }
    public putAssociatedTemplateAndRuleList(value: CcPolicy.AssociatedTemplateAndRuleProperty[] | cdktn.IResolvable) {
        this._associatedTemplateAndRuleList.internalValue = value;
    }
    public resetAssociatedTemplateAndRuleList() {
        this._associatedTemplateAndRuleList.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get associatedTemplateAndRuleListInput() {
        return this._associatedTemplateAndRuleList.internalValue;
    }

    // firewall_type - computed: false, optional: false, required: true
    private _firewallType?: string; 
    public get firewallType() {
        return this.getStringAttribute('firewall_type');
    }
    public set firewallType(value: string) {
        this._firewallType = value;
    }
    // Temporarily expose input value. Use with caution.
    public get firewallTypeInput() {
        return this._firewallType;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // policy_arn - computed: true, optional: false, required: false
    public get policyArn() {
        return this.getStringAttribute('policy_arn');
    }

    // policy_configuration - computed: false, optional: false, required: true
    private _policyConfiguration = new CcPolicy.PolicyConfigurationPropertyOutputReference(this, "policy_configuration");
    public get policyConfiguration() {
        return this._policyConfiguration;
    }
    public putPolicyConfiguration(value: CcPolicy.PolicyConfigurationProperty) {
        this._policyConfiguration.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get policyConfigurationInput() {
        return this._policyConfiguration.internalValue;
    }

    // policy_description - computed: true, optional: true, required: false
    private _policyDescription?: string; 
    public get policyDescription() {
        return this.getStringAttribute('policy_description');
    }
    public set policyDescription(value: string) {
        this._policyDescription = value;
    }
    public resetPolicyDescription() {
        this._policyDescription = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get policyDescriptionInput() {
        return this._policyDescription;
    }

    // policy_id - computed: true, optional: false, required: false
    public get policyId() {
        return this.getStringAttribute('policy_id');
    }

    // policy_name - computed: false, optional: false, required: true
    private _policyName?: string; 
    public get policyName() {
        return this.getStringAttribute('policy_name');
    }
    public set policyName(value: string) {
        this._policyName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get policyNameInput() {
        return this._policyName;
    }

    // priority - computed: false, optional: false, required: true
    private _priority?: number; 
    public get priority() {
        return this.getNumberAttribute('priority');
    }
    public set priority(value: number) {
        this._priority = value;
    }
    // Temporarily expose input value. Use with caution.
    public get priorityInput() {
        return this._priority;
    }

    // status - computed: true, optional: false, required: false
    public get status() {
        return this.getStringAttribute('status');
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcPolicy.TagPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcPolicy.TagProperty[] | cdktn.IResolvable) {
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

    // version - computed: true, optional: false, required: false
    public get version() {
        return this.getStringAttribute('version');
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            associated_template_and_rule_list: cdktn.listMapper(ccPolicyAssociatedTemplateAndRulePropertyToTerraform, false)(this._associatedTemplateAndRuleList.internalValue),
            firewall_type: cdktn.stringToTerraform(this._firewallType),
            policy_configuration: ccPolicyPolicyConfigurationPropertyToTerraform(this._policyConfiguration.internalValue),
            policy_description: cdktn.stringToTerraform(this._policyDescription),
            policy_name: cdktn.stringToTerraform(this._policyName),
            priority: cdktn.numberToTerraform(this._priority),
            tags: cdktn.listMapper(ccPolicyTagPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            associated_template_and_rule_list: {
                value: cdktn.listMapperHcl(ccPolicyAssociatedTemplateAndRulePropertyToHclTerraform, false)(this._associatedTemplateAndRuleList.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcPolicy.AssociatedTemplateAndRulePropertyList",
            },
            firewall_type: {
                value: cdktn.stringToHclTerraform(this._firewallType),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            policy_configuration: {
                value: ccPolicyPolicyConfigurationPropertyToHclTerraform(this._policyConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcPolicy.PolicyConfigurationProperty",
            },
            policy_description: {
                value: cdktn.stringToHclTerraform(this._policyDescription),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            policy_name: {
                value: cdktn.stringToHclTerraform(this._policyName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            priority: {
                value: cdktn.numberToHclTerraform(this._priority),
                isBlock: false,
                type: "simple",
                storageClassType: "number",
            },
            tags: {
                value: cdktn.listMapperHcl(ccPolicyTagPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcPolicy.TagPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccPolicyAssociatedTemplateAndRulePropertyToTerraform(struct?: CcPolicy.AssociatedTemplateAndRuleProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        rule_arn: cdktn.stringToTerraform(struct!.ruleArn),
        template_arn: cdktn.stringToTerraform(struct!.templateArn),
    }
}


export function ccPolicyAssociatedTemplateAndRulePropertyToHclTerraform(struct?: CcPolicy.AssociatedTemplateAndRuleProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        rule_arn: {
            value: cdktn.stringToHclTerraform(struct!.ruleArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        template_arn: {
            value: cdktn.stringToHclTerraform(struct!.templateArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccPolicySubnetConnectivityOverridesPropertyToTerraform(struct?: CcPolicy.SubnetConnectivityOverridesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        connectivity_type: cdktn.stringToTerraform(struct!.connectivityType),
        scopes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.scopes),
    }
}


export function ccPolicySubnetConnectivityOverridesPropertyToHclTerraform(struct?: CcPolicy.SubnetConnectivityOverridesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        connectivity_type: {
            value: cdktn.stringToHclTerraform(struct!.connectivityType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        scopes: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.scopes),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccPolicyIgwFirewallConfigPropertyToTerraform(struct?: CcPolicy.IgwFirewallConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        default_subnet_connectivity: cdktn.stringToTerraform(struct!.defaultSubnetConnectivity),
        subnet_connectivity_overrides: cdktn.listMapper(ccPolicySubnetConnectivityOverridesPropertyToTerraform, false)(struct!.subnetConnectivityOverrides),
    }
}


export function ccPolicyIgwFirewallConfigPropertyToHclTerraform(struct?: CcPolicy.IgwFirewallConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        default_subnet_connectivity: {
            value: cdktn.stringToHclTerraform(struct!.defaultSubnetConnectivity),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        subnet_connectivity_overrides: {
            value: cdktn.listMapperHcl(ccPolicySubnetConnectivityOverridesPropertyToHclTerraform, false)(struct!.subnetConnectivityOverrides),
            isBlock: true,
            type: "list",
            storageClassType: "SubnetConnectivityOverridesPropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccPolicyWafConfigPropertyToTerraform(struct?: CcPolicy.WafConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        conflict_resolution: cdktn.stringToTerraform(struct!.conflictResolution),
        existing_customer_web_acl_resolution: cdktn.stringToTerraform(struct!.existingCustomerWebAclResolution),
    }
}


export function ccPolicyWafConfigPropertyToHclTerraform(struct?: CcPolicy.WafConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        conflict_resolution: {
            value: cdktn.stringToHclTerraform(struct!.conflictResolution),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        existing_customer_web_acl_resolution: {
            value: cdktn.stringToHclTerraform(struct!.existingCustomerWebAclResolution),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccPolicyPolicyConfigurationPropertyToTerraform(struct?: CcPolicy.PolicyConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        igw_firewall_config: ccPolicyIgwFirewallConfigPropertyToTerraform(struct!.igwFirewallConfig),
        remediation_enabled: cdktn.booleanToTerraform(struct!.remediationEnabled),
        resources_clean_up: cdktn.booleanToTerraform(struct!.resourcesCleanUp),
        waf_config: ccPolicyWafConfigPropertyToTerraform(struct!.wafConfig),
    }
}


export function ccPolicyPolicyConfigurationPropertyToHclTerraform(struct?: CcPolicy.PolicyConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        igw_firewall_config: {
            value: ccPolicyIgwFirewallConfigPropertyToHclTerraform(struct!.igwFirewallConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "IgwFirewallConfigProperty",
        },
        remediation_enabled: {
            value: cdktn.booleanToHclTerraform(struct!.remediationEnabled),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        resources_clean_up: {
            value: cdktn.booleanToHclTerraform(struct!.resourcesCleanUp),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        waf_config: {
            value: ccPolicyWafConfigPropertyToHclTerraform(struct!.wafConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "WafConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccPolicyTagPropertyToTerraform(struct?: CcPolicy.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccPolicyTagPropertyToHclTerraform(struct?: CcPolicy.TagProperty | cdktn.IResolvable): any {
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


export namespace CcPolicy {
export interface AssociatedTemplateAndRuleProperty {
    /**
    * ARN of the associated rule.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#rule_arn CcPolicy#rule_arn}
    */
    readonly ruleArn?: string;
    /**
    * ARN of the associated template.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#template_arn CcPolicy#template_arn}
    */
    readonly templateArn?: string;
}
export class AssociatedTemplateAndRulePropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): AssociatedTemplateAndRuleProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._ruleArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.ruleArn = this._ruleArn;
        }
        if (this._templateArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.templateArn = this._templateArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AssociatedTemplateAndRuleProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._ruleArn = undefined;
            this._templateArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._ruleArn = value.ruleArn;
            this._templateArn = value.templateArn;
        }
    }

    // rule_arn - computed: true, optional: true, required: false
    private _ruleArn?: string; 
    public get ruleArn() {
        return this.getStringAttribute('rule_arn');
    }
    public set ruleArn(value: string) {
        this._ruleArn = value;
    }
    public resetRuleArn() {
        this._ruleArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get ruleArnInput() {
        return this._ruleArn;
    }

    // template_arn - computed: true, optional: true, required: false
    private _templateArn?: string; 
    public get templateArn() {
        return this.getStringAttribute('template_arn');
    }
    public set templateArn(value: string) {
        this._templateArn = value;
    }
    public resetTemplateArn() {
        this._templateArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get templateArnInput() {
        return this._templateArn;
    }
}

export class AssociatedTemplateAndRulePropertyList extends cdktn.ComplexList {
    public internalValue? : AssociatedTemplateAndRuleProperty[] | cdktn.IResolvable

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
    public get(index: number): AssociatedTemplateAndRulePropertyOutputReference {
        return new AssociatedTemplateAndRulePropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface SubnetConnectivityOverridesProperty {
    /**
    * The connectivity treatment applied to the subnets that the referenced scope selects.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#connectivity_type CcPolicy#connectivity_type}
    */
    readonly connectivityType?: string;
    /**
    * The ARN of the IGW_FIREWALL_SUBNET_CONNECTIVITY_OVERRIDE scope whose selected subnets receive ConnectivityType.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#scopes CcPolicy#scopes}
    */
    readonly scopes?: string[];
}
export class SubnetConnectivityOverridesPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): SubnetConnectivityOverridesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._connectivityType !== undefined) {
            hasAnyValues = true;
            internalValueResult.connectivityType = this._connectivityType;
        }
        if (this._scopes !== undefined) {
            hasAnyValues = true;
            internalValueResult.scopes = this._scopes;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SubnetConnectivityOverridesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._connectivityType = undefined;
            this._scopes = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._connectivityType = value.connectivityType;
            this._scopes = value.scopes;
        }
    }

    // connectivity_type - computed: true, optional: true, required: false
    private _connectivityType?: string; 
    public get connectivityType() {
        return this.getStringAttribute('connectivity_type');
    }
    public set connectivityType(value: string) {
        this._connectivityType = value;
    }
    public resetConnectivityType() {
        this._connectivityType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get connectivityTypeInput() {
        return this._connectivityType;
    }

    // scopes - computed: true, optional: true, required: false
    private _scopes?: string[]; 
    public get scopes() {
        return this.getListAttribute('scopes');
    }
    public set scopes(value: string[]) {
        this._scopes = value;
    }
    public resetScopes() {
        this._scopes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get scopesInput() {
        return this._scopes;
    }
}

export class SubnetConnectivityOverridesPropertyList extends cdktn.ComplexList {
    public internalValue? : SubnetConnectivityOverridesProperty[] | cdktn.IResolvable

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
    public get(index: number): SubnetConnectivityOverridesPropertyOutputReference {
        return new SubnetConnectivityOverridesPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface IgwFirewallConfigProperty {
    /**
    * The default internet connectivity treatment applied to subnets in scope unless a subnet connectivity override applies. Required for IGW_FIREWALL policies.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#default_subnet_connectivity CcPolicy#default_subnet_connectivity}
    */
    readonly defaultSubnetConnectivity?: string;
    /**
    * An ordered list of subnet connectivity overrides. When a subnet matches more than one override, the first match applies. At most one override per connectivity type.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#subnet_connectivity_overrides CcPolicy#subnet_connectivity_overrides}
    */
    readonly subnetConnectivityOverrides?: SubnetConnectivityOverridesProperty[] | cdktn.IResolvable;
}
export class IgwFirewallConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): IgwFirewallConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._defaultSubnetConnectivity !== undefined) {
            hasAnyValues = true;
            internalValueResult.defaultSubnetConnectivity = this._defaultSubnetConnectivity;
        }
        if (this._subnetConnectivityOverrides?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.subnetConnectivityOverrides = this._subnetConnectivityOverrides?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: IgwFirewallConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._defaultSubnetConnectivity = undefined;
            this._subnetConnectivityOverrides.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._defaultSubnetConnectivity = value.defaultSubnetConnectivity;
            this._subnetConnectivityOverrides.internalValue = value.subnetConnectivityOverrides;
        }
    }

    // default_subnet_connectivity - computed: true, optional: true, required: false
    private _defaultSubnetConnectivity?: string; 
    public get defaultSubnetConnectivity() {
        return this.getStringAttribute('default_subnet_connectivity');
    }
    public set defaultSubnetConnectivity(value: string) {
        this._defaultSubnetConnectivity = value;
    }
    public resetDefaultSubnetConnectivity() {
        this._defaultSubnetConnectivity = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get defaultSubnetConnectivityInput() {
        return this._defaultSubnetConnectivity;
    }

    // subnet_connectivity_overrides - computed: true, optional: true, required: false
    private _subnetConnectivityOverrides = new SubnetConnectivityOverridesPropertyList(this, "subnet_connectivity_overrides", false);
    public get subnetConnectivityOverrides() {
        return this._subnetConnectivityOverrides;
    }
    public putSubnetConnectivityOverrides(value: SubnetConnectivityOverridesProperty[] | cdktn.IResolvable) {
        this._subnetConnectivityOverrides.internalValue = value;
    }
    public resetSubnetConnectivityOverrides() {
        this._subnetConnectivityOverrides.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get subnetConnectivityOverridesInput() {
        return this._subnetConnectivityOverrides.internalValue;
    }
}
export interface WafConfigProperty {
    /**
    * Conflict-resolution strategy applied to AWS WAF policies.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#conflict_resolution CcPolicy#conflict_resolution}
    */
    readonly conflictResolution?: string;
    /**
    * Controls how Network Security Manager handles remediation when a resource already has a customer-created WebACL.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#existing_customer_web_acl_resolution CcPolicy#existing_customer_web_acl_resolution}
    */
    readonly existingCustomerWebAclResolution?: string;
}
export class WafConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): WafConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._conflictResolution !== undefined) {
            hasAnyValues = true;
            internalValueResult.conflictResolution = this._conflictResolution;
        }
        if (this._existingCustomerWebAclResolution !== undefined) {
            hasAnyValues = true;
            internalValueResult.existingCustomerWebAclResolution = this._existingCustomerWebAclResolution;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: WafConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._conflictResolution = undefined;
            this._existingCustomerWebAclResolution = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._conflictResolution = value.conflictResolution;
            this._existingCustomerWebAclResolution = value.existingCustomerWebAclResolution;
        }
    }

    // conflict_resolution - computed: true, optional: true, required: false
    private _conflictResolution?: string; 
    public get conflictResolution() {
        return this.getStringAttribute('conflict_resolution');
    }
    public set conflictResolution(value: string) {
        this._conflictResolution = value;
    }
    public resetConflictResolution() {
        this._conflictResolution = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get conflictResolutionInput() {
        return this._conflictResolution;
    }

    // existing_customer_web_acl_resolution - computed: true, optional: true, required: false
    private _existingCustomerWebAclResolution?: string; 
    public get existingCustomerWebAclResolution() {
        return this.getStringAttribute('existing_customer_web_acl_resolution');
    }
    public set existingCustomerWebAclResolution(value: string) {
        this._existingCustomerWebAclResolution = value;
    }
    public resetExistingCustomerWebAclResolution() {
        this._existingCustomerWebAclResolution = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get existingCustomerWebAclResolutionInput() {
        return this._existingCustomerWebAclResolution;
    }
}
export interface PolicyConfigurationProperty {
    /**
    * Internet gateway firewall policy settings. Populated only for IGW_FIREWALL firewall type policies.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#igw_firewall_config CcPolicy#igw_firewall_config}
    */
    readonly igwFirewallConfig?: IgwFirewallConfigProperty;
    /**
    * Controls automatic remediation of non-compliant resources.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#remediation_enabled CcPolicy#remediation_enabled}
    */
    readonly remediationEnabled?: boolean | cdktn.IResolvable;
    /**
    * Controls automatic cleanup of unused resources.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#resources_clean_up CcPolicy#resources_clean_up}
    */
    readonly resourcesCleanUp?: boolean | cdktn.IResolvable;
    /**
    * WAF-specific policy settings. Populated only for WAF firewall type policies.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#waf_config CcPolicy#waf_config}
    */
    readonly wafConfig?: WafConfigProperty;
}
export class PolicyConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PolicyConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._igwFirewallConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.igwFirewallConfig = this._igwFirewallConfig?.internalValue;
        }
        if (this._remediationEnabled !== undefined) {
            hasAnyValues = true;
            internalValueResult.remediationEnabled = this._remediationEnabled;
        }
        if (this._resourcesCleanUp !== undefined) {
            hasAnyValues = true;
            internalValueResult.resourcesCleanUp = this._resourcesCleanUp;
        }
        if (this._wafConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.wafConfig = this._wafConfig?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PolicyConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._igwFirewallConfig.internalValue = undefined;
            this._remediationEnabled = undefined;
            this._resourcesCleanUp = undefined;
            this._wafConfig.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._igwFirewallConfig.internalValue = value.igwFirewallConfig;
            this._remediationEnabled = value.remediationEnabled;
            this._resourcesCleanUp = value.resourcesCleanUp;
            this._wafConfig.internalValue = value.wafConfig;
        }
    }

    // igw_firewall_config - computed: true, optional: true, required: false
    private _igwFirewallConfig = new IgwFirewallConfigPropertyOutputReference(this, "igw_firewall_config");
    public get igwFirewallConfig() {
        return this._igwFirewallConfig;
    }
    public putIgwFirewallConfig(value: IgwFirewallConfigProperty) {
        this._igwFirewallConfig.internalValue = value;
    }
    public resetIgwFirewallConfig() {
        this._igwFirewallConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get igwFirewallConfigInput() {
        return this._igwFirewallConfig.internalValue;
    }

    // remediation_enabled - computed: true, optional: true, required: false
    private _remediationEnabled?: boolean | cdktn.IResolvable; 
    public get remediationEnabled() {
        return this.getBooleanAttribute('remediation_enabled');
    }
    public set remediationEnabled(value: boolean | cdktn.IResolvable) {
        this._remediationEnabled = value;
    }
    public resetRemediationEnabled() {
        this._remediationEnabled = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get remediationEnabledInput() {
        return this._remediationEnabled;
    }

    // resources_clean_up - computed: true, optional: true, required: false
    private _resourcesCleanUp?: boolean | cdktn.IResolvable; 
    public get resourcesCleanUp() {
        return this.getBooleanAttribute('resources_clean_up');
    }
    public set resourcesCleanUp(value: boolean | cdktn.IResolvable) {
        this._resourcesCleanUp = value;
    }
    public resetResourcesCleanUp() {
        this._resourcesCleanUp = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get resourcesCleanUpInput() {
        return this._resourcesCleanUp;
    }

    // waf_config - computed: true, optional: true, required: false
    private _wafConfig = new WafConfigPropertyOutputReference(this, "waf_config");
    public get wafConfig() {
        return this._wafConfig;
    }
    public putWafConfig(value: WafConfigProperty) {
        this._wafConfig.internalValue = value;
    }
    public resetWafConfig() {
        this._wafConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get wafConfigInput() {
        return this._wafConfig.internalValue;
    }
}
export interface TagProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#key CcPolicy#key}
    */
    readonly key?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/networksecuritymanager_policy#value CcPolicy#value}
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
}

// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcAlertProps extends cdktn.TerraformMetaArguments {
    /**
    * A description of the alert.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#description CcAlert#description}
    */
    readonly description?: string;
    /**
    * The display name of the alert. Names don't need to be unique within a space; the alert is identified by AlertId.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#name CcAlert#name}
    */
    readonly name: string;
    /**
    * The notification rules that determine when and where notifications are sent.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#notification_rules CcAlert#notification_rules}
    */
    readonly notificationRules?: CcAlert.NotificationRulesProperty[] | cdktn.IResolvable;
    /**
    * Whether the alert sends notifications. When false, the alert is still evaluated and records its state, but sends nothing. Defaults to true.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#notifications_enabled CcAlert#notifications_enabled}
    */
    readonly notificationsEnabled?: boolean | cdktn.IResolvable;
    /**
    * The ID of the access profile the alert uses to run its query and send notifications.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#profile_id CcAlert#profile_id}
    */
    readonly profileId: string;
    /**
    * The rule that defines how the alert is evaluated. Specify exactly one of TelemetryRule and SloRule. An alert cannot change from one to the other: an update that does so fails. To change the kind, give the alert a new logical ID, so that CloudFormation creates a new alert and deletes the old one.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#rule CcAlert#rule}
    */
    readonly rule: CcAlert.RuleProperty;
    /**
    * The ID of the space to create the alert in. Changing this value replaces the alert.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#space_id CcAlert#space_id}
    */
    readonly spaceId: string;
    /**
    * An array of key-value pairs to apply to this resource.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#tags CcAlert#tags}
    */
    readonly tags?: CcAlert.TagsProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert awscc_cloudwatch_alert}
*/
export class CcAlert extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_cloudwatch_alert";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcAlert resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcAlert to import
    * @param importFromId The id of the existing CcAlert that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcAlert to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_cloudwatch_alert", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcAlert { return cfnRuntime.fromCfn(CcAlert, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert awscc_cloudwatch_alert} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcAlertProps
    */
    public constructor(scope: Construct, id: string, config: CcAlertProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_cloudwatch_alert',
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
    public _hydrate(config: CcAlertProps) {
        if (config.description !== undefined) { this._description = config.description; }
        if (config.name !== undefined) { this._name = config.name; }
        if (config.notificationRules !== undefined) { this._notificationRules.internalValue = config.notificationRules; }
        if (config.notificationsEnabled !== undefined) { this._notificationsEnabled = config.notificationsEnabled; }
        if (config.profileId !== undefined) { this._profileId = config.profileId; }
        if (config.rule !== undefined) { this._rule.internalValue = config.rule; }
        if (config.spaceId !== undefined) { this._spaceId = config.spaceId; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // account_id - computed: true, optional: false, required: false
    public get accountId() {
        return this.getStringAttribute('account_id');
    }

    // alert_id - computed: true, optional: false, required: false
    public get alertId() {
        return this.getStringAttribute('alert_id');
    }

    // arn - computed: true, optional: false, required: false
    public get arn() {
        return this.getStringAttribute('arn');
    }

    // created_at - computed: true, optional: false, required: false
    public get createdAt() {
        return this.getStringAttribute('created_at');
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

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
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

    // notification_rules - computed: true, optional: true, required: false
    private _notificationRules = new CcAlert.NotificationRulesPropertyList(this, "notification_rules", false);
    public get notificationRules() {
        return this._notificationRules;
    }
    public putNotificationRules(value: CcAlert.NotificationRulesProperty[] | cdktn.IResolvable) {
        this._notificationRules.internalValue = value;
    }
    public resetNotificationRules() {
        this._notificationRules.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get notificationRulesInput() {
        return this._notificationRules.internalValue;
    }

    // notifications_enabled - computed: true, optional: true, required: false
    private _notificationsEnabled?: boolean | cdktn.IResolvable; 
    public get notificationsEnabled() {
        return this.getBooleanAttribute('notifications_enabled');
    }
    public set notificationsEnabled(value: boolean | cdktn.IResolvable) {
        this._notificationsEnabled = value;
    }
    public resetNotificationsEnabled() {
        this._notificationsEnabled = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get notificationsEnabledInput() {
        return this._notificationsEnabled;
    }

    // profile_id - computed: false, optional: false, required: true
    private _profileId?: string; 
    public get profileId() {
        return this.getStringAttribute('profile_id');
    }
    public set profileId(value: string) {
        this._profileId = value;
    }
    // Temporarily expose input value. Use with caution.
    public get profileIdInput() {
        return this._profileId;
    }

    // rule - computed: false, optional: false, required: true
    private _rule = new CcAlert.RulePropertyOutputReference(this, "rule");
    public get rule() {
        return this._rule;
    }
    public putRule(value: CcAlert.RuleProperty) {
        this._rule.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get ruleInput() {
        return this._rule.internalValue;
    }

    // space_id - computed: false, optional: false, required: true
    private _spaceId?: string; 
    public get spaceId() {
        return this.getStringAttribute('space_id');
    }
    public set spaceId(value: string) {
        this._spaceId = value;
    }
    // Temporarily expose input value. Use with caution.
    public get spaceIdInput() {
        return this._spaceId;
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcAlert.TagsPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcAlert.TagsProperty[] | cdktn.IResolvable) {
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

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            description: cdktn.stringToTerraform(this._description),
            name: cdktn.stringToTerraform(this._name),
            notification_rules: cdktn.listMapper(ccAlertNotificationRulesPropertyToTerraform, false)(this._notificationRules.internalValue),
            notifications_enabled: cdktn.booleanToTerraform(this._notificationsEnabled),
            profile_id: cdktn.stringToTerraform(this._profileId),
            rule: ccAlertRulePropertyToTerraform(this._rule.internalValue),
            space_id: cdktn.stringToTerraform(this._spaceId),
            tags: cdktn.listMapper(ccAlertTagsPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            description: {
                value: cdktn.stringToHclTerraform(this._description),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            name: {
                value: cdktn.stringToHclTerraform(this._name),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            notification_rules: {
                value: cdktn.listMapperHcl(ccAlertNotificationRulesPropertyToHclTerraform, false)(this._notificationRules.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcAlert.NotificationRulesPropertyList",
            },
            notifications_enabled: {
                value: cdktn.booleanToHclTerraform(this._notificationsEnabled),
                isBlock: false,
                type: "simple",
                storageClassType: "boolean",
            },
            profile_id: {
                value: cdktn.stringToHclTerraform(this._profileId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            rule: {
                value: ccAlertRulePropertyToHclTerraform(this._rule.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcAlert.RuleProperty",
            },
            space_id: {
                value: cdktn.stringToHclTerraform(this._spaceId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            tags: {
                value: cdktn.listMapperHcl(ccAlertTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcAlert.TagsPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccAlertTargetPropertyToTerraform(struct?: CcAlert.TargetProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        arn: cdktn.stringToTerraform(struct!.arn),
        metadata: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.metadata),
        type: cdktn.stringToTerraform(struct!.type),
    }
}


export function ccAlertTargetPropertyToHclTerraform(struct?: CcAlert.TargetProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        arn: {
            value: cdktn.stringToHclTerraform(struct!.arn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        metadata: {
            value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.metadata),
            isBlock: false,
            type: "map",
            storageClassType: "stringMap",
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


export function ccAlertTriggerPropertyToTerraform(struct?: CcAlert.TriggerProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        state_values: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.stateValues),
    }
}


export function ccAlertTriggerPropertyToHclTerraform(struct?: CcAlert.TriggerProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        state_values: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.stateValues),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAlertNotificationRulesPropertyToTerraform(struct?: CcAlert.NotificationRulesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        target: ccAlertTargetPropertyToTerraform(struct!.target),
        trigger: ccAlertTriggerPropertyToTerraform(struct!.trigger),
    }
}


export function ccAlertNotificationRulesPropertyToHclTerraform(struct?: CcAlert.NotificationRulesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        target: {
            value: ccAlertTargetPropertyToHclTerraform(struct!.target),
            isBlock: true,
            type: "struct",
            storageClassType: "TargetProperty",
        },
        trigger: {
            value: ccAlertTriggerPropertyToHclTerraform(struct!.trigger),
            isBlock: true,
            type: "struct",
            storageClassType: "TriggerProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAlertBurnRatePropertyToTerraform(struct?: CcAlert.BurnRateProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        critical_threshold: cdktn.numberToTerraform(struct!.criticalThreshold),
        short_window_minutes: cdktn.numberToTerraform(struct!.shortWindowMinutes),
        warning_threshold: cdktn.numberToTerraform(struct!.warningThreshold),
        window_minutes: cdktn.numberToTerraform(struct!.windowMinutes),
    }
}


export function ccAlertBurnRatePropertyToHclTerraform(struct?: CcAlert.BurnRateProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        critical_threshold: {
            value: cdktn.numberToHclTerraform(struct!.criticalThreshold),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        short_window_minutes: {
            value: cdktn.numberToHclTerraform(struct!.shortWindowMinutes),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        warning_threshold: {
            value: cdktn.numberToHclTerraform(struct!.warningThreshold),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        window_minutes: {
            value: cdktn.numberToHclTerraform(struct!.windowMinutes),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAlertErrorBudgetPropertyToTerraform(struct?: CcAlert.ErrorBudgetProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        critical_threshold: cdktn.numberToTerraform(struct!.criticalThreshold),
        warning_threshold: cdktn.numberToTerraform(struct!.warningThreshold),
    }
}


export function ccAlertErrorBudgetPropertyToHclTerraform(struct?: CcAlert.ErrorBudgetProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        critical_threshold: {
            value: cdktn.numberToHclTerraform(struct!.criticalThreshold),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        warning_threshold: {
            value: cdktn.numberToHclTerraform(struct!.warningThreshold),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAlertRuleSloRuleConditionPropertyToTerraform(struct?: CcAlert.RuleSloRuleConditionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        burn_rate: ccAlertBurnRatePropertyToTerraform(struct!.burnRate),
        error_budget: ccAlertErrorBudgetPropertyToTerraform(struct!.errorBudget),
    }
}


export function ccAlertRuleSloRuleConditionPropertyToHclTerraform(struct?: CcAlert.RuleSloRuleConditionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        burn_rate: {
            value: ccAlertBurnRatePropertyToHclTerraform(struct!.burnRate),
            isBlock: true,
            type: "struct",
            storageClassType: "BurnRateProperty",
        },
        error_budget: {
            value: ccAlertErrorBudgetPropertyToHclTerraform(struct!.errorBudget),
            isBlock: true,
            type: "struct",
            storageClassType: "ErrorBudgetProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAlertRuleSloRuleEvaluationPropertyToTerraform(struct?: CcAlert.RuleSloRuleEvaluationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        interval_seconds: cdktn.numberToTerraform(struct!.intervalSeconds),
        pending_duration_seconds: cdktn.numberToTerraform(struct!.pendingDurationSeconds),
        recovery_duration_seconds: cdktn.numberToTerraform(struct!.recoveryDurationSeconds),
    }
}


export function ccAlertRuleSloRuleEvaluationPropertyToHclTerraform(struct?: CcAlert.RuleSloRuleEvaluationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        interval_seconds: {
            value: cdktn.numberToHclTerraform(struct!.intervalSeconds),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        pending_duration_seconds: {
            value: cdktn.numberToHclTerraform(struct!.pendingDurationSeconds),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        recovery_duration_seconds: {
            value: cdktn.numberToHclTerraform(struct!.recoveryDurationSeconds),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAlertRuleSloRuleNoDataPropertyToTerraform(struct?: CcAlert.RuleSloRuleNoDataProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        treat_as: cdktn.stringToTerraform(struct!.treatAs),
    }
}


export function ccAlertRuleSloRuleNoDataPropertyToHclTerraform(struct?: CcAlert.RuleSloRuleNoDataProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        treat_as: {
            value: cdktn.stringToHclTerraform(struct!.treatAs),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAlertSloRulePropertyToTerraform(struct?: CcAlert.SloRuleProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        condition: ccAlertRuleSloRuleConditionPropertyToTerraform(struct!.condition),
        evaluation: ccAlertRuleSloRuleEvaluationPropertyToTerraform(struct!.evaluation),
        no_data: ccAlertRuleSloRuleNoDataPropertyToTerraform(struct!.noData),
        slo_id: cdktn.stringToTerraform(struct!.sloId),
    }
}


export function ccAlertSloRulePropertyToHclTerraform(struct?: CcAlert.SloRuleProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        condition: {
            value: ccAlertRuleSloRuleConditionPropertyToHclTerraform(struct!.condition),
            isBlock: true,
            type: "struct",
            storageClassType: "RuleSloRuleConditionProperty",
        },
        evaluation: {
            value: ccAlertRuleSloRuleEvaluationPropertyToHclTerraform(struct!.evaluation),
            isBlock: true,
            type: "struct",
            storageClassType: "RuleSloRuleEvaluationProperty",
        },
        no_data: {
            value: ccAlertRuleSloRuleNoDataPropertyToHclTerraform(struct!.noData),
            isBlock: true,
            type: "struct",
            storageClassType: "RuleSloRuleNoDataProperty",
        },
        slo_id: {
            value: cdktn.stringToHclTerraform(struct!.sloId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAlertRuleTelemetryRuleConditionPropertyToTerraform(struct?: CcAlert.RuleTelemetryRuleConditionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        comparator: cdktn.stringToTerraform(struct!.comparator),
        critical_threshold: cdktn.numberToTerraform(struct!.criticalThreshold),
        threshold_field: cdktn.stringToTerraform(struct!.thresholdField),
        threshold_mode: cdktn.stringToTerraform(struct!.thresholdMode),
        warning_threshold: cdktn.numberToTerraform(struct!.warningThreshold),
    }
}


export function ccAlertRuleTelemetryRuleConditionPropertyToHclTerraform(struct?: CcAlert.RuleTelemetryRuleConditionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        comparator: {
            value: cdktn.stringToHclTerraform(struct!.comparator),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        critical_threshold: {
            value: cdktn.numberToHclTerraform(struct!.criticalThreshold),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        threshold_field: {
            value: cdktn.stringToHclTerraform(struct!.thresholdField),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        threshold_mode: {
            value: cdktn.stringToHclTerraform(struct!.thresholdMode),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        warning_threshold: {
            value: cdktn.numberToHclTerraform(struct!.warningThreshold),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAlertRuleTelemetryRuleEvaluationPropertyToTerraform(struct?: CcAlert.RuleTelemetryRuleEvaluationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        interval_seconds: cdktn.numberToTerraform(struct!.intervalSeconds),
        pending_duration_seconds: cdktn.numberToTerraform(struct!.pendingDurationSeconds),
        recovery_duration_seconds: cdktn.numberToTerraform(struct!.recoveryDurationSeconds),
    }
}


export function ccAlertRuleTelemetryRuleEvaluationPropertyToHclTerraform(struct?: CcAlert.RuleTelemetryRuleEvaluationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        interval_seconds: {
            value: cdktn.numberToHclTerraform(struct!.intervalSeconds),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        pending_duration_seconds: {
            value: cdktn.numberToHclTerraform(struct!.pendingDurationSeconds),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        recovery_duration_seconds: {
            value: cdktn.numberToHclTerraform(struct!.recoveryDurationSeconds),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAlertRuleTelemetryRuleNoDataPropertyToTerraform(struct?: CcAlert.RuleTelemetryRuleNoDataProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        treat_as: cdktn.stringToTerraform(struct!.treatAs),
    }
}


export function ccAlertRuleTelemetryRuleNoDataPropertyToHclTerraform(struct?: CcAlert.RuleTelemetryRuleNoDataProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        treat_as: {
            value: cdktn.stringToHclTerraform(struct!.treatAs),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAlertQueryPropertyToTerraform(struct?: CcAlert.QueryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        expression: cdktn.stringToTerraform(struct!.expression),
        language: cdktn.stringToTerraform(struct!.language),
    }
}


export function ccAlertQueryPropertyToHclTerraform(struct?: CcAlert.QueryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        expression: {
            value: cdktn.stringToHclTerraform(struct!.expression),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        language: {
            value: cdktn.stringToHclTerraform(struct!.language),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAlertTelemetryRulePropertyToTerraform(struct?: CcAlert.TelemetryRuleProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        condition: ccAlertRuleTelemetryRuleConditionPropertyToTerraform(struct!.condition),
        evaluation: ccAlertRuleTelemetryRuleEvaluationPropertyToTerraform(struct!.evaluation),
        no_data: ccAlertRuleTelemetryRuleNoDataPropertyToTerraform(struct!.noData),
        query: ccAlertQueryPropertyToTerraform(struct!.query),
    }
}


export function ccAlertTelemetryRulePropertyToHclTerraform(struct?: CcAlert.TelemetryRuleProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        condition: {
            value: ccAlertRuleTelemetryRuleConditionPropertyToHclTerraform(struct!.condition),
            isBlock: true,
            type: "struct",
            storageClassType: "RuleTelemetryRuleConditionProperty",
        },
        evaluation: {
            value: ccAlertRuleTelemetryRuleEvaluationPropertyToHclTerraform(struct!.evaluation),
            isBlock: true,
            type: "struct",
            storageClassType: "RuleTelemetryRuleEvaluationProperty",
        },
        no_data: {
            value: ccAlertRuleTelemetryRuleNoDataPropertyToHclTerraform(struct!.noData),
            isBlock: true,
            type: "struct",
            storageClassType: "RuleTelemetryRuleNoDataProperty",
        },
        query: {
            value: ccAlertQueryPropertyToHclTerraform(struct!.query),
            isBlock: true,
            type: "struct",
            storageClassType: "QueryProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAlertRulePropertyToTerraform(struct?: CcAlert.RuleProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        slo_rule: ccAlertSloRulePropertyToTerraform(struct!.sloRule),
        telemetry_rule: ccAlertTelemetryRulePropertyToTerraform(struct!.telemetryRule),
    }
}


export function ccAlertRulePropertyToHclTerraform(struct?: CcAlert.RuleProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        slo_rule: {
            value: ccAlertSloRulePropertyToHclTerraform(struct!.sloRule),
            isBlock: true,
            type: "struct",
            storageClassType: "SloRuleProperty",
        },
        telemetry_rule: {
            value: ccAlertTelemetryRulePropertyToHclTerraform(struct!.telemetryRule),
            isBlock: true,
            type: "struct",
            storageClassType: "TelemetryRuleProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccAlertTagsPropertyToTerraform(struct?: CcAlert.TagsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccAlertTagsPropertyToHclTerraform(struct?: CcAlert.TagsProperty | cdktn.IResolvable): any {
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


export namespace CcAlert {
export interface TargetProperty {
    /**
    * The ARN of the target. For sns, the ARN of the Amazon SNS topic. For slack and pagerduty, the ARN of a CloudWatch Omni integration. For investigation, the ARN of an external agent integration in the same account and Region; the rule's StateValues must list one or more of WARNING, CRITICAL and NODATA.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#arn CcAlert#arn}
    */
    readonly arn?: string;
    /**
    * Settings specific to the target, as key-value pairs (up to 20). The keys depend on the integration type. Not used for sns and investigation targets.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#metadata CcAlert#metadata}
    */
    readonly metadata?: { [key: string]: string };
    /**
    * The target type. Valid values: sns, slack, pagerduty, investigation.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#type CcAlert#type}
    */
    readonly type?: string;
}
export class TargetPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TargetProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._arn !== undefined) {
            hasAnyValues = true;
            internalValueResult.arn = this._arn;
        }
        if (this._metadata !== undefined) {
            hasAnyValues = true;
            internalValueResult.metadata = this._metadata;
        }
        if (this._type !== undefined) {
            hasAnyValues = true;
            internalValueResult.type = this._type;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TargetProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._arn = undefined;
            this._metadata = undefined;
            this._type = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._arn = value.arn;
            this._metadata = value.metadata;
            this._type = value.type;
        }
    }

    // arn - computed: true, optional: true, required: false
    private _arn?: string; 
    public get arn() {
        return this.getStringAttribute('arn');
    }
    public set arn(value: string) {
        this._arn = value;
    }
    public resetArn() {
        this._arn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get arnInput() {
        return this._arn;
    }

    // metadata - computed: true, optional: true, required: false
    private _metadata?: { [key: string]: string }; 
    public get metadata() {
        return this.getStringMapAttribute('metadata');
    }
    public set metadata(value: { [key: string]: string }) {
        this._metadata = value;
    }
    public resetMetadata() {
        this._metadata = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get metadataInput() {
        return this._metadata;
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
export interface TriggerProperty {
    /**
    * The alert states that trigger this rule. A notification is sent when the alert enters any listed state. If omitted or empty, every state triggers the rule.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#state_values CcAlert#state_values}
    */
    readonly stateValues?: string[];
}
export class TriggerPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TriggerProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._stateValues !== undefined) {
            hasAnyValues = true;
            internalValueResult.stateValues = this._stateValues;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TriggerProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._stateValues = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._stateValues = value.stateValues;
        }
    }

    // state_values - computed: true, optional: true, required: false
    private _stateValues?: string[]; 
    public get stateValues() {
        return this.getListAttribute('state_values');
    }
    public set stateValues(value: string[]) {
        this._stateValues = value;
    }
    public resetStateValues() {
        this._stateValues = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get stateValuesInput() {
        return this._stateValues;
    }
}
export interface NotificationRulesProperty {
    /**
    * Where the notification is sent.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#target CcAlert#target}
    */
    readonly target?: TargetProperty;
    /**
    * The alert states that trigger the notification rule.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#trigger CcAlert#trigger}
    */
    readonly trigger?: TriggerProperty;
}
export class NotificationRulesPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): NotificationRulesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._target?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.target = this._target?.internalValue;
        }
        if (this._trigger?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.trigger = this._trigger?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: NotificationRulesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._target.internalValue = undefined;
            this._trigger.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._target.internalValue = value.target;
            this._trigger.internalValue = value.trigger;
        }
    }

    // target - computed: true, optional: true, required: false
    private _target = new TargetPropertyOutputReference(this, "target");
    public get target() {
        return this._target;
    }
    public putTarget(value: TargetProperty) {
        this._target.internalValue = value;
    }
    public resetTarget() {
        this._target.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get targetInput() {
        return this._target.internalValue;
    }

    // trigger - computed: true, optional: true, required: false
    private _trigger = new TriggerPropertyOutputReference(this, "trigger");
    public get trigger() {
        return this._trigger;
    }
    public putTrigger(value: TriggerProperty) {
        this._trigger.internalValue = value;
    }
    public resetTrigger() {
        this._trigger.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get triggerInput() {
        return this._trigger.internalValue;
    }
}

export class NotificationRulesPropertyList extends cdktn.ComplexList {
    public internalValue? : NotificationRulesProperty[] | cdktn.IResolvable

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
    public get(index: number): NotificationRulesPropertyOutputReference {
        return new NotificationRulesPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface BurnRateProperty {
    /**
    * The alert is CRITICAL when the burn rate reaches this multiple of the sustainable rate. Greater than 0, and greater than WarningThreshold when both are set.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#critical_threshold CcAlert#critical_threshold}
    */
    readonly criticalThreshold?: number;
    /**
    * The short window of a pair, in minutes. A multiple of 5, from 5 through 10080, and shorter than WindowMinutes. Omit for a single window. Recommended pairs: 60/5, 360/30, 1440/60 and 4320/360.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#short_window_minutes CcAlert#short_window_minutes}
    */
    readonly shortWindowMinutes?: number;
    /**
    * The alert is WARNING when the burn rate reaches this multiple of the sustainable rate. Greater than 0.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#warning_threshold CcAlert#warning_threshold}
    */
    readonly warningThreshold?: number;
    /**
    * The burn-rate window, in minutes. A multiple of 5, from 5 through 10080 (7 days). WindowMinutes x 60 must be at least Evaluation IntervalSeconds.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#window_minutes CcAlert#window_minutes}
    */
    readonly windowMinutes?: number;
}
export class BurnRatePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): BurnRateProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._criticalThreshold !== undefined) {
            hasAnyValues = true;
            internalValueResult.criticalThreshold = this._criticalThreshold;
        }
        if (this._shortWindowMinutes !== undefined) {
            hasAnyValues = true;
            internalValueResult.shortWindowMinutes = this._shortWindowMinutes;
        }
        if (this._warningThreshold !== undefined) {
            hasAnyValues = true;
            internalValueResult.warningThreshold = this._warningThreshold;
        }
        if (this._windowMinutes !== undefined) {
            hasAnyValues = true;
            internalValueResult.windowMinutes = this._windowMinutes;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: BurnRateProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._criticalThreshold = undefined;
            this._shortWindowMinutes = undefined;
            this._warningThreshold = undefined;
            this._windowMinutes = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._criticalThreshold = value.criticalThreshold;
            this._shortWindowMinutes = value.shortWindowMinutes;
            this._warningThreshold = value.warningThreshold;
            this._windowMinutes = value.windowMinutes;
        }
    }

    // critical_threshold - computed: true, optional: true, required: false
    private _criticalThreshold?: number; 
    public get criticalThreshold() {
        return this.getNumberAttribute('critical_threshold');
    }
    public set criticalThreshold(value: number) {
        this._criticalThreshold = value;
    }
    public resetCriticalThreshold() {
        this._criticalThreshold = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get criticalThresholdInput() {
        return this._criticalThreshold;
    }

    // short_window_minutes - computed: true, optional: true, required: false
    private _shortWindowMinutes?: number; 
    public get shortWindowMinutes() {
        return this.getNumberAttribute('short_window_minutes');
    }
    public set shortWindowMinutes(value: number) {
        this._shortWindowMinutes = value;
    }
    public resetShortWindowMinutes() {
        this._shortWindowMinutes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get shortWindowMinutesInput() {
        return this._shortWindowMinutes;
    }

    // warning_threshold - computed: true, optional: true, required: false
    private _warningThreshold?: number; 
    public get warningThreshold() {
        return this.getNumberAttribute('warning_threshold');
    }
    public set warningThreshold(value: number) {
        this._warningThreshold = value;
    }
    public resetWarningThreshold() {
        this._warningThreshold = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get warningThresholdInput() {
        return this._warningThreshold;
    }

    // window_minutes - computed: true, optional: true, required: false
    private _windowMinutes?: number; 
    public get windowMinutes() {
        return this.getNumberAttribute('window_minutes');
    }
    public set windowMinutes(value: number) {
        this._windowMinutes = value;
    }
    public resetWindowMinutes() {
        this._windowMinutes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get windowMinutesInput() {
        return this._windowMinutes;
    }
}
export interface ErrorBudgetProperty {
    /**
    * The alert is CRITICAL when the used share reaches this value. Greater than 0, at most 1, and greater than WarningThreshold when both are set.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#critical_threshold CcAlert#critical_threshold}
    */
    readonly criticalThreshold?: number;
    /**
    * The alert is WARNING when the used share reaches this value. Greater than 0, at most 1.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#warning_threshold CcAlert#warning_threshold}
    */
    readonly warningThreshold?: number;
}
export class ErrorBudgetPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ErrorBudgetProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._criticalThreshold !== undefined) {
            hasAnyValues = true;
            internalValueResult.criticalThreshold = this._criticalThreshold;
        }
        if (this._warningThreshold !== undefined) {
            hasAnyValues = true;
            internalValueResult.warningThreshold = this._warningThreshold;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ErrorBudgetProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._criticalThreshold = undefined;
            this._warningThreshold = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._criticalThreshold = value.criticalThreshold;
            this._warningThreshold = value.warningThreshold;
        }
    }

    // critical_threshold - computed: true, optional: true, required: false
    private _criticalThreshold?: number; 
    public get criticalThreshold() {
        return this.getNumberAttribute('critical_threshold');
    }
    public set criticalThreshold(value: number) {
        this._criticalThreshold = value;
    }
    public resetCriticalThreshold() {
        this._criticalThreshold = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get criticalThresholdInput() {
        return this._criticalThreshold;
    }

    // warning_threshold - computed: true, optional: true, required: false
    private _warningThreshold?: number; 
    public get warningThreshold() {
        return this.getNumberAttribute('warning_threshold');
    }
    public set warningThreshold(value: number) {
        this._warningThreshold = value;
    }
    public resetWarningThreshold() {
        this._warningThreshold = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get warningThresholdInput() {
        return this._warningThreshold;
    }
}
export interface RuleSloRuleConditionProperty {
    /**
    * A burn-rate condition. With one window, the burn rate over WindowMinutes is compared with the thresholds. With ShortWindowMinutes as well, the lower of the two burn rates is compared, so the alert changes state only when both windows breach. Specify at least one of WarningThreshold and CriticalThreshold. Each is breached at or above its value.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#burn_rate CcAlert#burn_rate}
    */
    readonly burnRate?: BurnRateProperty;
    /**
    * An error-budget condition on the share of the error budget used over the SLO's window, from 0 to 1. Specify at least one of WarningThreshold and CriticalThreshold. Each is breached at or above its value. A CriticalThreshold of 1 is breached when the SLO misses its target.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#error_budget CcAlert#error_budget}
    */
    readonly errorBudget?: ErrorBudgetProperty;
}
export class RuleSloRuleConditionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RuleSloRuleConditionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._burnRate?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.burnRate = this._burnRate?.internalValue;
        }
        if (this._errorBudget?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.errorBudget = this._errorBudget?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RuleSloRuleConditionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._burnRate.internalValue = undefined;
            this._errorBudget.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._burnRate.internalValue = value.burnRate;
            this._errorBudget.internalValue = value.errorBudget;
        }
    }

    // burn_rate - computed: true, optional: true, required: false
    private _burnRate = new BurnRatePropertyOutputReference(this, "burn_rate");
    public get burnRate() {
        return this._burnRate;
    }
    public putBurnRate(value: BurnRateProperty) {
        this._burnRate.internalValue = value;
    }
    public resetBurnRate() {
        this._burnRate.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get burnRateInput() {
        return this._burnRate.internalValue;
    }

    // error_budget - computed: true, optional: true, required: false
    private _errorBudget = new ErrorBudgetPropertyOutputReference(this, "error_budget");
    public get errorBudget() {
        return this._errorBudget;
    }
    public putErrorBudget(value: ErrorBudgetProperty) {
        this._errorBudget.internalValue = value;
    }
    public resetErrorBudget() {
        this._errorBudget.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get errorBudgetInput() {
        return this._errorBudget.internalValue;
    }
}
export interface RuleSloRuleEvaluationProperty {
    /**
    * The time between evaluations, in seconds. Valid values: 60, 120, 300, 600, 900, 1800, 3600.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#interval_seconds CcAlert#interval_seconds}
    */
    readonly intervalSeconds?: number;
    /**
    * How long a threshold breach must last before the alert changes state, in seconds. Must be a multiple of IntervalSeconds. 0 changes state immediately.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#pending_duration_seconds CcAlert#pending_duration_seconds}
    */
    readonly pendingDurationSeconds?: number;
    /**
    * How long the result must stay within its thresholds before the alert returns to OK, in seconds. Must be a multiple of IntervalSeconds. 0 returns to OK immediately.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#recovery_duration_seconds CcAlert#recovery_duration_seconds}
    */
    readonly recoveryDurationSeconds?: number;
}
export class RuleSloRuleEvaluationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RuleSloRuleEvaluationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._intervalSeconds !== undefined) {
            hasAnyValues = true;
            internalValueResult.intervalSeconds = this._intervalSeconds;
        }
        if (this._pendingDurationSeconds !== undefined) {
            hasAnyValues = true;
            internalValueResult.pendingDurationSeconds = this._pendingDurationSeconds;
        }
        if (this._recoveryDurationSeconds !== undefined) {
            hasAnyValues = true;
            internalValueResult.recoveryDurationSeconds = this._recoveryDurationSeconds;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RuleSloRuleEvaluationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._intervalSeconds = undefined;
            this._pendingDurationSeconds = undefined;
            this._recoveryDurationSeconds = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._intervalSeconds = value.intervalSeconds;
            this._pendingDurationSeconds = value.pendingDurationSeconds;
            this._recoveryDurationSeconds = value.recoveryDurationSeconds;
        }
    }

    // interval_seconds - computed: true, optional: true, required: false
    private _intervalSeconds?: number; 
    public get intervalSeconds() {
        return this.getNumberAttribute('interval_seconds');
    }
    public set intervalSeconds(value: number) {
        this._intervalSeconds = value;
    }
    public resetIntervalSeconds() {
        this._intervalSeconds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get intervalSecondsInput() {
        return this._intervalSeconds;
    }

    // pending_duration_seconds - computed: true, optional: true, required: false
    private _pendingDurationSeconds?: number; 
    public get pendingDurationSeconds() {
        return this.getNumberAttribute('pending_duration_seconds');
    }
    public set pendingDurationSeconds(value: number) {
        this._pendingDurationSeconds = value;
    }
    public resetPendingDurationSeconds() {
        this._pendingDurationSeconds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get pendingDurationSecondsInput() {
        return this._pendingDurationSeconds;
    }

    // recovery_duration_seconds - computed: true, optional: true, required: false
    private _recoveryDurationSeconds?: number; 
    public get recoveryDurationSeconds() {
        return this.getNumberAttribute('recovery_duration_seconds');
    }
    public set recoveryDurationSeconds(value: number) {
        this._recoveryDurationSeconds = value;
    }
    public resetRecoveryDurationSeconds() {
        this._recoveryDurationSeconds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get recoveryDurationSecondsInput() {
        return this._recoveryDurationSeconds;
    }
}
export interface RuleSloRuleNoDataProperty {
    /**
    * The state to report when an evaluation returns no data. Valid values: OK, WARNING, CRITICAL, NODATA.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#treat_as CcAlert#treat_as}
    */
    readonly treatAs?: string;
}
export class RuleSloRuleNoDataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RuleSloRuleNoDataProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._treatAs !== undefined) {
            hasAnyValues = true;
            internalValueResult.treatAs = this._treatAs;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RuleSloRuleNoDataProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._treatAs = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._treatAs = value.treatAs;
        }
    }

    // treat_as - computed: true, optional: true, required: false
    private _treatAs?: string; 
    public get treatAs() {
        return this.getStringAttribute('treat_as');
    }
    public set treatAs(value: string) {
        this._treatAs = value;
    }
    public resetTreatAs() {
        this._treatAs = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get treatAsInput() {
        return this._treatAs;
    }
}
export interface SloRuleProperty {
    /**
    * What changes the alert's state. Specify exactly one of BurnRate and ErrorBudget.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#condition CcAlert#condition}
    */
    readonly condition?: RuleSloRuleConditionProperty;
    /**
    * How often the alert is evaluated, and how long a change must last before the state changes.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#evaluation CcAlert#evaluation}
    */
    readonly evaluation?: RuleSloRuleEvaluationProperty;
    /**
    * How the alert behaves when an evaluation returns no data. If omitted, the alert reports NODATA.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#no_data CcAlert#no_data}
    */
    readonly noData?: RuleSloRuleNoDataProperty;
    /**
    * The ID of the SLO. It must be in the same space as the alert.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#slo_id CcAlert#slo_id}
    */
    readonly sloId?: string;
}
export class SloRulePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SloRuleProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._condition?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.condition = this._condition?.internalValue;
        }
        if (this._evaluation?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.evaluation = this._evaluation?.internalValue;
        }
        if (this._noData?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.noData = this._noData?.internalValue;
        }
        if (this._sloId !== undefined) {
            hasAnyValues = true;
            internalValueResult.sloId = this._sloId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SloRuleProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._condition.internalValue = undefined;
            this._evaluation.internalValue = undefined;
            this._noData.internalValue = undefined;
            this._sloId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._condition.internalValue = value.condition;
            this._evaluation.internalValue = value.evaluation;
            this._noData.internalValue = value.noData;
            this._sloId = value.sloId;
        }
    }

    // condition - computed: true, optional: true, required: false
    private _condition = new RuleSloRuleConditionPropertyOutputReference(this, "condition");
    public get condition() {
        return this._condition;
    }
    public putCondition(value: RuleSloRuleConditionProperty) {
        this._condition.internalValue = value;
    }
    public resetCondition() {
        this._condition.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get conditionInput() {
        return this._condition.internalValue;
    }

    // evaluation - computed: true, optional: true, required: false
    private _evaluation = new RuleSloRuleEvaluationPropertyOutputReference(this, "evaluation");
    public get evaluation() {
        return this._evaluation;
    }
    public putEvaluation(value: RuleSloRuleEvaluationProperty) {
        this._evaluation.internalValue = value;
    }
    public resetEvaluation() {
        this._evaluation.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get evaluationInput() {
        return this._evaluation.internalValue;
    }

    // no_data - computed: true, optional: true, required: false
    private _noData = new RuleSloRuleNoDataPropertyOutputReference(this, "no_data");
    public get noData() {
        return this._noData;
    }
    public putNoData(value: RuleSloRuleNoDataProperty) {
        this._noData.internalValue = value;
    }
    public resetNoData() {
        this._noData.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get noDataInput() {
        return this._noData.internalValue;
    }

    // slo_id - computed: true, optional: true, required: false
    private _sloId?: string; 
    public get sloId() {
        return this.getStringAttribute('slo_id');
    }
    public set sloId(value: string) {
        this._sloId = value;
    }
    public resetSloId() {
        this._sloId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sloIdInput() {
        return this._sloId;
    }
}
export interface RuleTelemetryRuleConditionProperty {
    /**
    * The comparison operator. Valid values: GT, GTE, LT, LTE (greater than, greater than or equal to, less than, less than or equal to).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#comparator CcAlert#comparator}
    */
    readonly comparator?: string;
    /**
    * The value at which the alert enters the CRITICAL state.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#critical_threshold CcAlert#critical_threshold}
    */
    readonly criticalThreshold?: number;
    /**
    * The result field to compare against the threshold. Required when ThresholdMode is FIELD_VALUE.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#threshold_field CcAlert#threshold_field}
    */
    readonly thresholdField?: string;
    /**
    * How the threshold is applied. COUNT_OF_RESULTS compares the number of rows the query returns. FIELD_VALUE compares the value of ThresholdField in each result row; each row is tracked separately.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#threshold_mode CcAlert#threshold_mode}
    */
    readonly thresholdMode?: string;
    /**
    * The value at which the alert enters the WARNING state.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#warning_threshold CcAlert#warning_threshold}
    */
    readonly warningThreshold?: number;
}
export class RuleTelemetryRuleConditionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RuleTelemetryRuleConditionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._comparator !== undefined) {
            hasAnyValues = true;
            internalValueResult.comparator = this._comparator;
        }
        if (this._criticalThreshold !== undefined) {
            hasAnyValues = true;
            internalValueResult.criticalThreshold = this._criticalThreshold;
        }
        if (this._thresholdField !== undefined) {
            hasAnyValues = true;
            internalValueResult.thresholdField = this._thresholdField;
        }
        if (this._thresholdMode !== undefined) {
            hasAnyValues = true;
            internalValueResult.thresholdMode = this._thresholdMode;
        }
        if (this._warningThreshold !== undefined) {
            hasAnyValues = true;
            internalValueResult.warningThreshold = this._warningThreshold;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RuleTelemetryRuleConditionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._comparator = undefined;
            this._criticalThreshold = undefined;
            this._thresholdField = undefined;
            this._thresholdMode = undefined;
            this._warningThreshold = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._comparator = value.comparator;
            this._criticalThreshold = value.criticalThreshold;
            this._thresholdField = value.thresholdField;
            this._thresholdMode = value.thresholdMode;
            this._warningThreshold = value.warningThreshold;
        }
    }

    // comparator - computed: true, optional: true, required: false
    private _comparator?: string; 
    public get comparator() {
        return this.getStringAttribute('comparator');
    }
    public set comparator(value: string) {
        this._comparator = value;
    }
    public resetComparator() {
        this._comparator = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get comparatorInput() {
        return this._comparator;
    }

    // critical_threshold - computed: true, optional: true, required: false
    private _criticalThreshold?: number; 
    public get criticalThreshold() {
        return this.getNumberAttribute('critical_threshold');
    }
    public set criticalThreshold(value: number) {
        this._criticalThreshold = value;
    }
    public resetCriticalThreshold() {
        this._criticalThreshold = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get criticalThresholdInput() {
        return this._criticalThreshold;
    }

    // threshold_field - computed: true, optional: true, required: false
    private _thresholdField?: string; 
    public get thresholdField() {
        return this.getStringAttribute('threshold_field');
    }
    public set thresholdField(value: string) {
        this._thresholdField = value;
    }
    public resetThresholdField() {
        this._thresholdField = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get thresholdFieldInput() {
        return this._thresholdField;
    }

    // threshold_mode - computed: true, optional: true, required: false
    private _thresholdMode?: string; 
    public get thresholdMode() {
        return this.getStringAttribute('threshold_mode');
    }
    public set thresholdMode(value: string) {
        this._thresholdMode = value;
    }
    public resetThresholdMode() {
        this._thresholdMode = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get thresholdModeInput() {
        return this._thresholdMode;
    }

    // warning_threshold - computed: true, optional: true, required: false
    private _warningThreshold?: number; 
    public get warningThreshold() {
        return this.getNumberAttribute('warning_threshold');
    }
    public set warningThreshold(value: number) {
        this._warningThreshold = value;
    }
    public resetWarningThreshold() {
        this._warningThreshold = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get warningThresholdInput() {
        return this._warningThreshold;
    }
}
export interface RuleTelemetryRuleEvaluationProperty {
    /**
    * The time between evaluations, in seconds. Valid values: 30, 60, 120, 300, 600, 900, 1800, 3600.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#interval_seconds CcAlert#interval_seconds}
    */
    readonly intervalSeconds?: number;
    /**
    * How long a threshold breach must last before the alert changes state, in seconds. Must be a multiple of IntervalSeconds. 0 changes state immediately.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#pending_duration_seconds CcAlert#pending_duration_seconds}
    */
    readonly pendingDurationSeconds?: number;
    /**
    * How long the result must stay within its thresholds before the alert returns to OK, in seconds. Must be a multiple of IntervalSeconds. 0 returns to OK immediately.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#recovery_duration_seconds CcAlert#recovery_duration_seconds}
    */
    readonly recoveryDurationSeconds?: number;
}
export class RuleTelemetryRuleEvaluationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RuleTelemetryRuleEvaluationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._intervalSeconds !== undefined) {
            hasAnyValues = true;
            internalValueResult.intervalSeconds = this._intervalSeconds;
        }
        if (this._pendingDurationSeconds !== undefined) {
            hasAnyValues = true;
            internalValueResult.pendingDurationSeconds = this._pendingDurationSeconds;
        }
        if (this._recoveryDurationSeconds !== undefined) {
            hasAnyValues = true;
            internalValueResult.recoveryDurationSeconds = this._recoveryDurationSeconds;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RuleTelemetryRuleEvaluationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._intervalSeconds = undefined;
            this._pendingDurationSeconds = undefined;
            this._recoveryDurationSeconds = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._intervalSeconds = value.intervalSeconds;
            this._pendingDurationSeconds = value.pendingDurationSeconds;
            this._recoveryDurationSeconds = value.recoveryDurationSeconds;
        }
    }

    // interval_seconds - computed: true, optional: true, required: false
    private _intervalSeconds?: number; 
    public get intervalSeconds() {
        return this.getNumberAttribute('interval_seconds');
    }
    public set intervalSeconds(value: number) {
        this._intervalSeconds = value;
    }
    public resetIntervalSeconds() {
        this._intervalSeconds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get intervalSecondsInput() {
        return this._intervalSeconds;
    }

    // pending_duration_seconds - computed: true, optional: true, required: false
    private _pendingDurationSeconds?: number; 
    public get pendingDurationSeconds() {
        return this.getNumberAttribute('pending_duration_seconds');
    }
    public set pendingDurationSeconds(value: number) {
        this._pendingDurationSeconds = value;
    }
    public resetPendingDurationSeconds() {
        this._pendingDurationSeconds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get pendingDurationSecondsInput() {
        return this._pendingDurationSeconds;
    }

    // recovery_duration_seconds - computed: true, optional: true, required: false
    private _recoveryDurationSeconds?: number; 
    public get recoveryDurationSeconds() {
        return this.getNumberAttribute('recovery_duration_seconds');
    }
    public set recoveryDurationSeconds(value: number) {
        this._recoveryDurationSeconds = value;
    }
    public resetRecoveryDurationSeconds() {
        this._recoveryDurationSeconds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get recoveryDurationSecondsInput() {
        return this._recoveryDurationSeconds;
    }
}
export interface RuleTelemetryRuleNoDataProperty {
    /**
    * The state to report when an evaluation returns no data. Valid values: OK, WARNING, CRITICAL, NODATA.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#treat_as CcAlert#treat_as}
    */
    readonly treatAs?: string;
}
export class RuleTelemetryRuleNoDataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RuleTelemetryRuleNoDataProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._treatAs !== undefined) {
            hasAnyValues = true;
            internalValueResult.treatAs = this._treatAs;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RuleTelemetryRuleNoDataProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._treatAs = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._treatAs = value.treatAs;
        }
    }

    // treat_as - computed: true, optional: true, required: false
    private _treatAs?: string; 
    public get treatAs() {
        return this.getStringAttribute('treat_as');
    }
    public set treatAs(value: string) {
        this._treatAs = value;
    }
    public resetTreatAs() {
        this._treatAs = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get treatAsInput() {
        return this._treatAs;
    }
}
export interface QueryProperty {
    /**
    * The query expression. For PromQL, the series value is returned in a field named value.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#expression CcAlert#expression}
    */
    readonly expression?: string;
    /**
    * The query language. Valid values: SQL, PROMQL.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#language CcAlert#language}
    */
    readonly language?: string;
}
export class QueryPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): QueryProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._expression !== undefined) {
            hasAnyValues = true;
            internalValueResult.expression = this._expression;
        }
        if (this._language !== undefined) {
            hasAnyValues = true;
            internalValueResult.language = this._language;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: QueryProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._expression = undefined;
            this._language = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._expression = value.expression;
            this._language = value.language;
        }
    }

    // expression - computed: true, optional: true, required: false
    private _expression?: string; 
    public get expression() {
        return this.getStringAttribute('expression');
    }
    public set expression(value: string) {
        this._expression = value;
    }
    public resetExpression() {
        this._expression = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get expressionInput() {
        return this._expression;
    }

    // language - computed: true, optional: true, required: false
    private _language?: string; 
    public get language() {
        return this.getStringAttribute('language');
    }
    public set language(value: string) {
        this._language = value;
    }
    public resetLanguage() {
        this._language = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get languageInput() {
        return this._language;
    }
}
export interface TelemetryRuleProperty {
    /**
    * The thresholds that set the alert's state. Specify at least one of WarningThreshold and CriticalThreshold.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#condition CcAlert#condition}
    */
    readonly condition?: RuleTelemetryRuleConditionProperty;
    /**
    * How often the alert is evaluated, and how long a change must last before the state changes.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#evaluation CcAlert#evaluation}
    */
    readonly evaluation?: RuleTelemetryRuleEvaluationProperty;
    /**
    * How the alert behaves when an evaluation returns no data. If omitted, the alert reports NODATA.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#no_data CcAlert#no_data}
    */
    readonly noData?: RuleTelemetryRuleNoDataProperty;
    /**
    * The query the alert runs, and the language it is written in.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#query CcAlert#query}
    */
    readonly query?: QueryProperty;
}
export class TelemetryRulePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TelemetryRuleProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._condition?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.condition = this._condition?.internalValue;
        }
        if (this._evaluation?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.evaluation = this._evaluation?.internalValue;
        }
        if (this._noData?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.noData = this._noData?.internalValue;
        }
        if (this._query?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.query = this._query?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TelemetryRuleProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._condition.internalValue = undefined;
            this._evaluation.internalValue = undefined;
            this._noData.internalValue = undefined;
            this._query.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._condition.internalValue = value.condition;
            this._evaluation.internalValue = value.evaluation;
            this._noData.internalValue = value.noData;
            this._query.internalValue = value.query;
        }
    }

    // condition - computed: true, optional: true, required: false
    private _condition = new RuleTelemetryRuleConditionPropertyOutputReference(this, "condition");
    public get condition() {
        return this._condition;
    }
    public putCondition(value: RuleTelemetryRuleConditionProperty) {
        this._condition.internalValue = value;
    }
    public resetCondition() {
        this._condition.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get conditionInput() {
        return this._condition.internalValue;
    }

    // evaluation - computed: true, optional: true, required: false
    private _evaluation = new RuleTelemetryRuleEvaluationPropertyOutputReference(this, "evaluation");
    public get evaluation() {
        return this._evaluation;
    }
    public putEvaluation(value: RuleTelemetryRuleEvaluationProperty) {
        this._evaluation.internalValue = value;
    }
    public resetEvaluation() {
        this._evaluation.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get evaluationInput() {
        return this._evaluation.internalValue;
    }

    // no_data - computed: true, optional: true, required: false
    private _noData = new RuleTelemetryRuleNoDataPropertyOutputReference(this, "no_data");
    public get noData() {
        return this._noData;
    }
    public putNoData(value: RuleTelemetryRuleNoDataProperty) {
        this._noData.internalValue = value;
    }
    public resetNoData() {
        this._noData.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get noDataInput() {
        return this._noData.internalValue;
    }

    // query - computed: true, optional: true, required: false
    private _query = new QueryPropertyOutputReference(this, "query");
    public get query() {
        return this._query;
    }
    public putQuery(value: QueryProperty) {
        this._query.internalValue = value;
    }
    public resetQuery() {
        this._query.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get queryInput() {
        return this._query.internalValue;
    }
}
export interface RuleProperty {
    /**
    * A rule on the burn rate or the error budget of a service level objective (SLO) in the same space as the alert.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#slo_rule CcAlert#slo_rule}
    */
    readonly sloRule?: SloRuleProperty;
    /**
    * A rule that queries telemetry, evaluates the result against a condition, and sets how missing data is handled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#telemetry_rule CcAlert#telemetry_rule}
    */
    readonly telemetryRule?: TelemetryRuleProperty;
}
export class RulePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RuleProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._sloRule?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.sloRule = this._sloRule?.internalValue;
        }
        if (this._telemetryRule?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.telemetryRule = this._telemetryRule?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RuleProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._sloRule.internalValue = undefined;
            this._telemetryRule.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._sloRule.internalValue = value.sloRule;
            this._telemetryRule.internalValue = value.telemetryRule;
        }
    }

    // slo_rule - computed: true, optional: true, required: false
    private _sloRule = new SloRulePropertyOutputReference(this, "slo_rule");
    public get sloRule() {
        return this._sloRule;
    }
    public putSloRule(value: SloRuleProperty) {
        this._sloRule.internalValue = value;
    }
    public resetSloRule() {
        this._sloRule.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sloRuleInput() {
        return this._sloRule.internalValue;
    }

    // telemetry_rule - computed: true, optional: true, required: false
    private _telemetryRule = new TelemetryRulePropertyOutputReference(this, "telemetry_rule");
    public get telemetryRule() {
        return this._telemetryRule;
    }
    public putTelemetryRule(value: TelemetryRuleProperty) {
        this._telemetryRule.internalValue = value;
    }
    public resetTelemetryRule() {
        this._telemetryRule.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get telemetryRuleInput() {
        return this._telemetryRule.internalValue;
    }
}
export interface TagsProperty {
    /**
    * The key name of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#key CcAlert#key}
    */
    readonly key?: string;
    /**
    * The value for the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudwatch_alert#value CcAlert#value}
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

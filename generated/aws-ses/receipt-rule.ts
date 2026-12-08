// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcReceiptRuleProps extends cdktn.TerraformMetaArguments {
    /**
    * The name of an existing rule after which the new rule is placed. If this parameter is null, the new rule is inserted at the beginning of the rule list.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#after CcReceiptRule#after}
    */
    readonly after?: string;
    /**
    * A data structure that contains the specified rule's name, actions, recipients, domains, enabled status, scan status, and TLS policy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#rule CcReceiptRule#rule}
    */
    readonly rule: CcReceiptRule.RuleProperty;
    /**
    * The name of the rule set where the receipt rule is added.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#rule_set_name CcReceiptRule#rule_set_name}
    */
    readonly ruleSetName: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule awscc_ses_receipt_rule}
*/
export class CcReceiptRule extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_ses_receipt_rule";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcReceiptRule resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcReceiptRule to import
    * @param importFromId The id of the existing CcReceiptRule that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcReceiptRule to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_ses_receipt_rule", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::SES::ReceiptRule",l:[
        {After:1,Rule:"@1",RuleSetName:1},
        {Actions:"[@2]",Enabled:"b",Name:1,Recipients:"[s]",ScanEnabled:"b",TlsPolicy:1},
        {AddHeaderAction:"@3",BounceAction:"@4",ConnectAction:"@5",LambdaAction:"@6",S3Action:"@7",SNSAction:"@8",StopAction:"@9",WorkmailAction:"@10"},
        {HeaderName:1,HeaderValue:1},
        {Message:1,Sender:1,SmtpReplyCode:1,StatusCode:1,TopicArn:1},
        {IAMRoleARN:1,InstanceARN:1},
        {FunctionArn:1,InvocationType:1,TopicArn:1},
        {BucketName:1,IamRoleArn:1,KmsKeyArn:1,ObjectKeyPrefix:1,TopicArn:1},
        {Encoding:1,TopicArn:1},
        {Scope:1,TopicArn:1},
        {OrganizationArn:1,TopicArn:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcReceiptRule { return cfnRuntime.fromCfn(CcReceiptRule, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule awscc_ses_receipt_rule} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcReceiptRuleProps
    */
    public constructor(scope: Construct, id: string, config: CcReceiptRuleProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_ses_receipt_rule',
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
    public _hydrate(config: CcReceiptRuleProps) {
        if (config.after !== undefined) { this._after = config.after; }
        if (config.rule !== undefined) { this._rule.internalValue = config.rule; }
        if (config.ruleSetName !== undefined) { this._ruleSetName = config.ruleSetName; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // after - computed: true, optional: true, required: false
    private _after?: string; 
    public get after() {
        return this.getStringAttribute('after');
    }
    public set after(value: string) {
        this._after = value;
    }
    public resetAfter() {
        this._after = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get afterInput() {
        return this._after;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // rule - computed: false, optional: false, required: true
    private _rule = new CcReceiptRule.RulePropertyOutputReference(this, "rule");
    public get rule() {
        return this._rule;
    }
    public putRule(value: CcReceiptRule.RuleProperty) {
        this._rule.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get ruleInput() {
        return this._rule.internalValue;
    }

    // rule_name - computed: true, optional: false, required: false
    public get ruleName() {
        return this.getStringAttribute('rule_name');
    }

    // rule_set_name - computed: false, optional: false, required: true
    private _ruleSetName?: string; 
    public get ruleSetName() {
        return this.getStringAttribute('rule_set_name');
    }
    public set ruleSetName(value: string) {
        this._ruleSetName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get ruleSetNameInput() {
        return this._ruleSetName;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            after: cdktn.stringToTerraform(this._after),
            rule: ccReceiptRuleRulePropertyToTerraform(this._rule.internalValue),
            rule_set_name: cdktn.stringToTerraform(this._ruleSetName),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            after: {
                value: cdktn.stringToHclTerraform(this._after),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            rule: {
                value: ccReceiptRuleRulePropertyToHclTerraform(this._rule.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcReceiptRule.RuleProperty",
            },
            rule_set_name: {
                value: cdktn.stringToHclTerraform(this._ruleSetName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccReceiptRuleAddHeaderActionPropertyToTerraform(struct?: CcReceiptRule.AddHeaderActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        header_name: cdktn.stringToTerraform(struct!.headerName),
        header_value: cdktn.stringToTerraform(struct!.headerValue),
    }
}


export function ccReceiptRuleAddHeaderActionPropertyToHclTerraform(struct?: CcReceiptRule.AddHeaderActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        header_name: {
            value: cdktn.stringToHclTerraform(struct!.headerName),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        header_value: {
            value: cdktn.stringToHclTerraform(struct!.headerValue),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccReceiptRuleBounceActionPropertyToTerraform(struct?: CcReceiptRule.BounceActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        message: cdktn.stringToTerraform(struct!.message),
        sender: cdktn.stringToTerraform(struct!.sender),
        smtp_reply_code: cdktn.stringToTerraform(struct!.smtpReplyCode),
        status_code: cdktn.stringToTerraform(struct!.statusCode),
        topic_arn: cdktn.stringToTerraform(struct!.topicArn),
    }
}


export function ccReceiptRuleBounceActionPropertyToHclTerraform(struct?: CcReceiptRule.BounceActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        message: {
            value: cdktn.stringToHclTerraform(struct!.message),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        sender: {
            value: cdktn.stringToHclTerraform(struct!.sender),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        smtp_reply_code: {
            value: cdktn.stringToHclTerraform(struct!.smtpReplyCode),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        status_code: {
            value: cdktn.stringToHclTerraform(struct!.statusCode),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        topic_arn: {
            value: cdktn.stringToHclTerraform(struct!.topicArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccReceiptRuleConnectActionPropertyToTerraform(struct?: CcReceiptRule.ConnectActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        iam_role_arn: cdktn.stringToTerraform(struct!.iamRoleArn),
        instance_arn: cdktn.stringToTerraform(struct!.instanceArn),
    }
}


export function ccReceiptRuleConnectActionPropertyToHclTerraform(struct?: CcReceiptRule.ConnectActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        iam_role_arn: {
            value: cdktn.stringToHclTerraform(struct!.iamRoleArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        instance_arn: {
            value: cdktn.stringToHclTerraform(struct!.instanceArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccReceiptRuleLambdaActionPropertyToTerraform(struct?: CcReceiptRule.LambdaActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        function_arn: cdktn.stringToTerraform(struct!.functionArn),
        invocation_type: cdktn.stringToTerraform(struct!.invocationType),
        topic_arn: cdktn.stringToTerraform(struct!.topicArn),
    }
}


export function ccReceiptRuleLambdaActionPropertyToHclTerraform(struct?: CcReceiptRule.LambdaActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        function_arn: {
            value: cdktn.stringToHclTerraform(struct!.functionArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        invocation_type: {
            value: cdktn.stringToHclTerraform(struct!.invocationType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        topic_arn: {
            value: cdktn.stringToHclTerraform(struct!.topicArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccReceiptRuleS3ActionPropertyToTerraform(struct?: CcReceiptRule.S3ActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_name: cdktn.stringToTerraform(struct!.bucketName),
        iam_role_arn: cdktn.stringToTerraform(struct!.iamRoleArn),
        kms_key_arn: cdktn.stringToTerraform(struct!.kmsKeyArn),
        object_key_prefix: cdktn.stringToTerraform(struct!.objectKeyPrefix),
        topic_arn: cdktn.stringToTerraform(struct!.topicArn),
    }
}


export function ccReceiptRuleS3ActionPropertyToHclTerraform(struct?: CcReceiptRule.S3ActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        bucket_name: {
            value: cdktn.stringToHclTerraform(struct!.bucketName),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        iam_role_arn: {
            value: cdktn.stringToHclTerraform(struct!.iamRoleArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        kms_key_arn: {
            value: cdktn.stringToHclTerraform(struct!.kmsKeyArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        object_key_prefix: {
            value: cdktn.stringToHclTerraform(struct!.objectKeyPrefix),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        topic_arn: {
            value: cdktn.stringToHclTerraform(struct!.topicArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccReceiptRuleSNSActionPropertyToTerraform(struct?: CcReceiptRule.SNSActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        encoding: cdktn.stringToTerraform(struct!.encoding),
        topic_arn: cdktn.stringToTerraform(struct!.topicArn),
    }
}


export function ccReceiptRuleSNSActionPropertyToHclTerraform(struct?: CcReceiptRule.SNSActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        encoding: {
            value: cdktn.stringToHclTerraform(struct!.encoding),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        topic_arn: {
            value: cdktn.stringToHclTerraform(struct!.topicArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccReceiptRuleStopActionPropertyToTerraform(struct?: CcReceiptRule.StopActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        scope: cdktn.stringToTerraform(struct!.scope),
        topic_arn: cdktn.stringToTerraform(struct!.topicArn),
    }
}


export function ccReceiptRuleStopActionPropertyToHclTerraform(struct?: CcReceiptRule.StopActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        scope: {
            value: cdktn.stringToHclTerraform(struct!.scope),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        topic_arn: {
            value: cdktn.stringToHclTerraform(struct!.topicArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccReceiptRuleWorkmailActionPropertyToTerraform(struct?: CcReceiptRule.WorkmailActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        organization_arn: cdktn.stringToTerraform(struct!.organizationArn),
        topic_arn: cdktn.stringToTerraform(struct!.topicArn),
    }
}


export function ccReceiptRuleWorkmailActionPropertyToHclTerraform(struct?: CcReceiptRule.WorkmailActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        organization_arn: {
            value: cdktn.stringToHclTerraform(struct!.organizationArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        topic_arn: {
            value: cdktn.stringToHclTerraform(struct!.topicArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccReceiptRuleActionPropertyToTerraform(struct?: CcReceiptRule.ActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        add_header_action: ccReceiptRuleAddHeaderActionPropertyToTerraform(struct!.addHeaderAction),
        bounce_action: ccReceiptRuleBounceActionPropertyToTerraform(struct!.bounceAction),
        connect_action: ccReceiptRuleConnectActionPropertyToTerraform(struct!.connectAction),
        lambda_action: ccReceiptRuleLambdaActionPropertyToTerraform(struct!.lambdaAction),
        s3_action: ccReceiptRuleS3ActionPropertyToTerraform(struct!.s3Action),
        sns_action: ccReceiptRuleSNSActionPropertyToTerraform(struct!.snsAction),
        stop_action: ccReceiptRuleStopActionPropertyToTerraform(struct!.stopAction),
        workmail_action: ccReceiptRuleWorkmailActionPropertyToTerraform(struct!.workmailAction),
    }
}


export function ccReceiptRuleActionPropertyToHclTerraform(struct?: CcReceiptRule.ActionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        add_header_action: {
            value: ccReceiptRuleAddHeaderActionPropertyToHclTerraform(struct!.addHeaderAction),
            isBlock: true,
            type: "struct",
            storageClassType: "AddHeaderActionProperty",
        },
        bounce_action: {
            value: ccReceiptRuleBounceActionPropertyToHclTerraform(struct!.bounceAction),
            isBlock: true,
            type: "struct",
            storageClassType: "BounceActionProperty",
        },
        connect_action: {
            value: ccReceiptRuleConnectActionPropertyToHclTerraform(struct!.connectAction),
            isBlock: true,
            type: "struct",
            storageClassType: "ConnectActionProperty",
        },
        lambda_action: {
            value: ccReceiptRuleLambdaActionPropertyToHclTerraform(struct!.lambdaAction),
            isBlock: true,
            type: "struct",
            storageClassType: "LambdaActionProperty",
        },
        s3_action: {
            value: ccReceiptRuleS3ActionPropertyToHclTerraform(struct!.s3Action),
            isBlock: true,
            type: "struct",
            storageClassType: "S3ActionProperty",
        },
        sns_action: {
            value: ccReceiptRuleSNSActionPropertyToHclTerraform(struct!.snsAction),
            isBlock: true,
            type: "struct",
            storageClassType: "SNSActionProperty",
        },
        stop_action: {
            value: ccReceiptRuleStopActionPropertyToHclTerraform(struct!.stopAction),
            isBlock: true,
            type: "struct",
            storageClassType: "StopActionProperty",
        },
        workmail_action: {
            value: ccReceiptRuleWorkmailActionPropertyToHclTerraform(struct!.workmailAction),
            isBlock: true,
            type: "struct",
            storageClassType: "WorkmailActionProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccReceiptRuleRulePropertyToTerraform(struct?: CcReceiptRule.RuleProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        actions: cdktn.listMapper(ccReceiptRuleActionPropertyToTerraform, false)(struct!.actions),
        enabled: cdktn.booleanToTerraform(struct!.enabled),
        name: cdktn.stringToTerraform(struct!.name),
        recipients: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.recipients),
        scan_enabled: cdktn.booleanToTerraform(struct!.scanEnabled),
        tls_policy: cdktn.stringToTerraform(struct!.tlsPolicy),
    }
}


export function ccReceiptRuleRulePropertyToHclTerraform(struct?: CcReceiptRule.RuleProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        actions: {
            value: cdktn.listMapperHcl(ccReceiptRuleActionPropertyToHclTerraform, false)(struct!.actions),
            isBlock: true,
            type: "list",
            storageClassType: "ActionPropertyList",
        },
        enabled: {
            value: cdktn.booleanToHclTerraform(struct!.enabled),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        name: {
            value: cdktn.stringToHclTerraform(struct!.name),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        recipients: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.recipients),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        scan_enabled: {
            value: cdktn.booleanToHclTerraform(struct!.scanEnabled),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        tls_policy: {
            value: cdktn.stringToHclTerraform(struct!.tlsPolicy),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export namespace CcReceiptRule {
export interface AddHeaderActionProperty {
    /**
    * The name of the header to add to the incoming message. The name must contain at least one character, and can contain up to 50 characters. It consists of alphanumeric (a-z, A-Z, 0-9) characters and dashes.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#header_name CcReceiptRule#header_name}
    */
    readonly headerName?: string;
    /**
    * The content to include in the header. This value can contain up to 2048 characters. It can't contain newline (\n) or carriage return (\r) characters.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#header_value CcReceiptRule#header_value}
    */
    readonly headerValue?: string;
}
export class AddHeaderActionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AddHeaderActionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._headerName !== undefined) {
            hasAnyValues = true;
            internalValueResult.headerName = this._headerName;
        }
        if (this._headerValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.headerValue = this._headerValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AddHeaderActionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._headerName = undefined;
            this._headerValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._headerName = value.headerName;
            this._headerValue = value.headerValue;
        }
    }

    // header_name - computed: true, optional: true, required: false
    private _headerName?: string; 
    public get headerName() {
        return this.getStringAttribute('header_name');
    }
    public set headerName(value: string) {
        this._headerName = value;
    }
    public resetHeaderName() {
        this._headerName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get headerNameInput() {
        return this._headerName;
    }

    // header_value - computed: true, optional: true, required: false
    private _headerValue?: string; 
    public get headerValue() {
        return this.getStringAttribute('header_value');
    }
    public set headerValue(value: string) {
        this._headerValue = value;
    }
    public resetHeaderValue() {
        this._headerValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get headerValueInput() {
        return this._headerValue;
    }
}
export interface BounceActionProperty {
    /**
    * Human-readable text to include in the bounce message.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#message CcReceiptRule#message}
    */
    readonly message?: string;
    /**
    * The email address of the sender of the bounced email. This is the address from which the bounce message is sent.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#sender CcReceiptRule#sender}
    */
    readonly sender?: string;
    /**
    * The SMTP reply code, as defined by RFC 5321.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#smtp_reply_code CcReceiptRule#smtp_reply_code}
    */
    readonly smtpReplyCode?: string;
    /**
    * The SMTP enhanced status code, as defined by RFC 3463.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#status_code CcReceiptRule#status_code}
    */
    readonly statusCode?: string;
    /**
    * The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the bounce action is taken. You can find the ARN of a topic by using the ListTopics operation in Amazon SNS.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#topic_arn CcReceiptRule#topic_arn}
    */
    readonly topicArn?: string;
}
export class BounceActionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): BounceActionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._message !== undefined) {
            hasAnyValues = true;
            internalValueResult.message = this._message;
        }
        if (this._sender !== undefined) {
            hasAnyValues = true;
            internalValueResult.sender = this._sender;
        }
        if (this._smtpReplyCode !== undefined) {
            hasAnyValues = true;
            internalValueResult.smtpReplyCode = this._smtpReplyCode;
        }
        if (this._statusCode !== undefined) {
            hasAnyValues = true;
            internalValueResult.statusCode = this._statusCode;
        }
        if (this._topicArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.topicArn = this._topicArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: BounceActionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._message = undefined;
            this._sender = undefined;
            this._smtpReplyCode = undefined;
            this._statusCode = undefined;
            this._topicArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._message = value.message;
            this._sender = value.sender;
            this._smtpReplyCode = value.smtpReplyCode;
            this._statusCode = value.statusCode;
            this._topicArn = value.topicArn;
        }
    }

    // message - computed: true, optional: true, required: false
    private _message?: string; 
    public get message() {
        return this.getStringAttribute('message');
    }
    public set message(value: string) {
        this._message = value;
    }
    public resetMessage() {
        this._message = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get messageInput() {
        return this._message;
    }

    // sender - computed: true, optional: true, required: false
    private _sender?: string; 
    public get sender() {
        return this.getStringAttribute('sender');
    }
    public set sender(value: string) {
        this._sender = value;
    }
    public resetSender() {
        this._sender = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get senderInput() {
        return this._sender;
    }

    // smtp_reply_code - computed: true, optional: true, required: false
    private _smtpReplyCode?: string; 
    public get smtpReplyCode() {
        return this.getStringAttribute('smtp_reply_code');
    }
    public set smtpReplyCode(value: string) {
        this._smtpReplyCode = value;
    }
    public resetSmtpReplyCode() {
        this._smtpReplyCode = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get smtpReplyCodeInput() {
        return this._smtpReplyCode;
    }

    // status_code - computed: true, optional: true, required: false
    private _statusCode?: string; 
    public get statusCode() {
        return this.getStringAttribute('status_code');
    }
    public set statusCode(value: string) {
        this._statusCode = value;
    }
    public resetStatusCode() {
        this._statusCode = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusCodeInput() {
        return this._statusCode;
    }

    // topic_arn - computed: true, optional: true, required: false
    private _topicArn?: string; 
    public get topicArn() {
        return this.getStringAttribute('topic_arn');
    }
    public set topicArn(value: string) {
        this._topicArn = value;
    }
    public resetTopicArn() {
        this._topicArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get topicArnInput() {
        return this._topicArn;
    }
}
export interface ConnectActionProperty {
    /**
    * The Amazon Resource Name (ARN) of the IAM role to be used by Amazon Simple Email Service while starting email contacts to the Amazon Connect instance. This role should have permission to invoke connect:StartEmailContact for the given Amazon Connect instance.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#iam_role_arn CcReceiptRule#iam_role_arn}
    */
    readonly iamRoleArn?: string;
    /**
    * The Amazon Resource Name (ARN) for the Amazon Connect instance that Amazon SES integrates with for starting email contacts.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#instance_arn CcReceiptRule#instance_arn}
    */
    readonly instanceArn?: string;
}
export class ConnectActionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ConnectActionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._iamRoleArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.iamRoleArn = this._iamRoleArn;
        }
        if (this._instanceArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.instanceArn = this._instanceArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ConnectActionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._iamRoleArn = undefined;
            this._instanceArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._iamRoleArn = value.iamRoleArn;
            this._instanceArn = value.instanceArn;
        }
    }

    // iam_role_arn - computed: true, optional: true, required: false
    private _iamRoleArn?: string; 
    public get iamRoleArn() {
        return this.getStringAttribute('iam_role_arn');
    }
    public set iamRoleArn(value: string) {
        this._iamRoleArn = value;
    }
    public resetIamRoleArn() {
        this._iamRoleArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get iamRoleArnInput() {
        return this._iamRoleArn;
    }

    // instance_arn - computed: true, optional: true, required: false
    private _instanceArn?: string; 
    public get instanceArn() {
        return this.getStringAttribute('instance_arn');
    }
    public set instanceArn(value: string) {
        this._instanceArn = value;
    }
    public resetInstanceArn() {
        this._instanceArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get instanceArnInput() {
        return this._instanceArn;
    }
}
export interface LambdaActionProperty {
    /**
    * The Amazon Resource Name (ARN) of the AWS Lambda function. An example of an AWS Lambda function ARN is arn:aws:lambda:us-west-2:account-id:function:MyFunction. For more information about AWS Lambda, see the AWS Lambda Developer Guide.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#function_arn CcReceiptRule#function_arn}
    */
    readonly functionArn?: string;
    /**
    * The invocation type of the AWS Lambda function. An invocation type of RequestResponse means that the execution of the function immediately results in a response, and a value of Event means that the function is invoked asynchronously. The default value is Event. For information about AWS Lambda invocation types, see the AWS Lambda Developer Guide. There is a 30-second timeout on RequestResponse invocations. You should use Event invocation in most cases. Use RequestResponse only to make a mail flow decision, such as whether to stop the receipt rule or the receipt rule set.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#invocation_type CcReceiptRule#invocation_type}
    */
    readonly invocationType?: string;
    /**
    * The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the Lambda action is executed. You can find the ARN of a topic by using the ListTopics operation in Amazon SNS.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#topic_arn CcReceiptRule#topic_arn}
    */
    readonly topicArn?: string;
}
export class LambdaActionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): LambdaActionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._functionArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.functionArn = this._functionArn;
        }
        if (this._invocationType !== undefined) {
            hasAnyValues = true;
            internalValueResult.invocationType = this._invocationType;
        }
        if (this._topicArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.topicArn = this._topicArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: LambdaActionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._functionArn = undefined;
            this._invocationType = undefined;
            this._topicArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._functionArn = value.functionArn;
            this._invocationType = value.invocationType;
            this._topicArn = value.topicArn;
        }
    }

    // function_arn - computed: true, optional: true, required: false
    private _functionArn?: string; 
    public get functionArn() {
        return this.getStringAttribute('function_arn');
    }
    public set functionArn(value: string) {
        this._functionArn = value;
    }
    public resetFunctionArn() {
        this._functionArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get functionArnInput() {
        return this._functionArn;
    }

    // invocation_type - computed: true, optional: true, required: false
    private _invocationType?: string; 
    public get invocationType() {
        return this.getStringAttribute('invocation_type');
    }
    public set invocationType(value: string) {
        this._invocationType = value;
    }
    public resetInvocationType() {
        this._invocationType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get invocationTypeInput() {
        return this._invocationType;
    }

    // topic_arn - computed: true, optional: true, required: false
    private _topicArn?: string; 
    public get topicArn() {
        return this.getStringAttribute('topic_arn');
    }
    public set topicArn(value: string) {
        this._topicArn = value;
    }
    public resetTopicArn() {
        this._topicArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get topicArnInput() {
        return this._topicArn;
    }
}
export interface S3ActionProperty {
    /**
    * The name of the Amazon S3 bucket for incoming email.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#bucket_name CcReceiptRule#bucket_name}
    */
    readonly bucketName?: string;
    /**
    * The ARN of the IAM role to be used by Amazon SES while writing to the Amazon S3 bucket.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#iam_role_arn CcReceiptRule#iam_role_arn}
    */
    readonly iamRoleArn?: string;
    /**
    * The customer managed key that Amazon SES should use to encrypt your emails before saving them to the Amazon S3 bucket. You can use the AWS managed key or a customer managed key that you created in AWS KMS as follows: To use the AWS managed key, provide an ARN in the form of arn:aws:kms:REGION:ACCOUNT-ID-WITHOUT-HYPHENS:alias/aws/ses. For example, if your AWS account ID is 123456789012 and you want to use the AWS managed key in the US West (Oregon) Region, the ARN of the AWS managed key would be arn:aws:kms:us-west-2:123456789012:alias/aws/ses. If you use the AWS managed key, you don't need to perform any extra steps to give Amazon SES permission to use the key. To use a customer managed key that you created in AWS KMS, provide the ARN of the customer managed key and ensure that you add a statement to your key's policy to give Amazon SES permission to use it. For more information about giving permissions, see the Amazon SES Developer Guide. For more information about key policies, see the AWS KMS Developer Guide. If you do not specify an AWS KMS key, Amazon SES does not encrypt your emails. Your mail is encrypted by Amazon SES using the Amazon S3 encryption client before the mail is submitted to Amazon S3 for storage. It is not encrypted using Amazon S3 server-side encryption. This means that you must use the Amazon S3 encryption client to decrypt the email after retrieving it from Amazon S3, as the service has no access to use your AWS KMS keys for decryption. This encryption client is currently available with the AWS SDK for Java and AWS SDK for Ruby only. For more information about client-side encryption using AWS KMS managed keys, see the Amazon S3 Developer Guide.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#kms_key_arn CcReceiptRule#kms_key_arn}
    */
    readonly kmsKeyArn?: string;
    /**
    * The key prefix of the Amazon S3 bucket. The key prefix is similar to a directory name that enables you to store similar data under the same directory in a bucket.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#object_key_prefix CcReceiptRule#object_key_prefix}
    */
    readonly objectKeyPrefix?: string;
    /**
    * The ARN of the Amazon SNS topic to notify when the message is saved to the Amazon S3 bucket. You can find the ARN of a topic by using the ListTopics operation in Amazon SNS.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#topic_arn CcReceiptRule#topic_arn}
    */
    readonly topicArn?: string;
}
export class S3ActionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): S3ActionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketName !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketName = this._bucketName;
        }
        if (this._iamRoleArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.iamRoleArn = this._iamRoleArn;
        }
        if (this._kmsKeyArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.kmsKeyArn = this._kmsKeyArn;
        }
        if (this._objectKeyPrefix !== undefined) {
            hasAnyValues = true;
            internalValueResult.objectKeyPrefix = this._objectKeyPrefix;
        }
        if (this._topicArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.topicArn = this._topicArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: S3ActionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketName = undefined;
            this._iamRoleArn = undefined;
            this._kmsKeyArn = undefined;
            this._objectKeyPrefix = undefined;
            this._topicArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketName = value.bucketName;
            this._iamRoleArn = value.iamRoleArn;
            this._kmsKeyArn = value.kmsKeyArn;
            this._objectKeyPrefix = value.objectKeyPrefix;
            this._topicArn = value.topicArn;
        }
    }

    // bucket_name - computed: true, optional: true, required: false
    private _bucketName?: string; 
    public get bucketName() {
        return this.getStringAttribute('bucket_name');
    }
    public set bucketName(value: string) {
        this._bucketName = value;
    }
    public resetBucketName() {
        this._bucketName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get bucketNameInput() {
        return this._bucketName;
    }

    // iam_role_arn - computed: true, optional: true, required: false
    private _iamRoleArn?: string; 
    public get iamRoleArn() {
        return this.getStringAttribute('iam_role_arn');
    }
    public set iamRoleArn(value: string) {
        this._iamRoleArn = value;
    }
    public resetIamRoleArn() {
        this._iamRoleArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get iamRoleArnInput() {
        return this._iamRoleArn;
    }

    // kms_key_arn - computed: true, optional: true, required: false
    private _kmsKeyArn?: string; 
    public get kmsKeyArn() {
        return this.getStringAttribute('kms_key_arn');
    }
    public set kmsKeyArn(value: string) {
        this._kmsKeyArn = value;
    }
    public resetKmsKeyArn() {
        this._kmsKeyArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get kmsKeyArnInput() {
        return this._kmsKeyArn;
    }

    // object_key_prefix - computed: true, optional: true, required: false
    private _objectKeyPrefix?: string; 
    public get objectKeyPrefix() {
        return this.getStringAttribute('object_key_prefix');
    }
    public set objectKeyPrefix(value: string) {
        this._objectKeyPrefix = value;
    }
    public resetObjectKeyPrefix() {
        this._objectKeyPrefix = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get objectKeyPrefixInput() {
        return this._objectKeyPrefix;
    }

    // topic_arn - computed: true, optional: true, required: false
    private _topicArn?: string; 
    public get topicArn() {
        return this.getStringAttribute('topic_arn');
    }
    public set topicArn(value: string) {
        this._topicArn = value;
    }
    public resetTopicArn() {
        this._topicArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get topicArnInput() {
        return this._topicArn;
    }
}
export interface SNSActionProperty {
    /**
    * The encoding to use for the email within the Amazon SNS notification. The default value is UTF-8. Use BASE64 if you need to preserve all special characters, especially when the original message uses a different encoding format.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#encoding CcReceiptRule#encoding}
    */
    readonly encoding?: string;
    /**
    * The Amazon Resource Name (ARN) of the Amazon SNS Topic to which notification for the email received will be published.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#topic_arn CcReceiptRule#topic_arn}
    */
    readonly topicArn?: string;
}
export class SNSActionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SNSActionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._encoding !== undefined) {
            hasAnyValues = true;
            internalValueResult.encoding = this._encoding;
        }
        if (this._topicArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.topicArn = this._topicArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SNSActionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._encoding = undefined;
            this._topicArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._encoding = value.encoding;
            this._topicArn = value.topicArn;
        }
    }

    // encoding - computed: true, optional: true, required: false
    private _encoding?: string; 
    public get encoding() {
        return this.getStringAttribute('encoding');
    }
    public set encoding(value: string) {
        this._encoding = value;
    }
    public resetEncoding() {
        this._encoding = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get encodingInput() {
        return this._encoding;
    }

    // topic_arn - computed: true, optional: true, required: false
    private _topicArn?: string; 
    public get topicArn() {
        return this.getStringAttribute('topic_arn');
    }
    public set topicArn(value: string) {
        this._topicArn = value;
    }
    public resetTopicArn() {
        this._topicArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get topicArnInput() {
        return this._topicArn;
    }
}
export interface StopActionProperty {
    /**
    * The scope of the StopAction. The only acceptable value is RuleSet.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#scope CcReceiptRule#scope}
    */
    readonly scope?: string;
    /**
    * The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the stop action is taken. You can find the ARN of a topic by using the ListTopics Amazon SNS operation.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#topic_arn CcReceiptRule#topic_arn}
    */
    readonly topicArn?: string;
}
export class StopActionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): StopActionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._scope !== undefined) {
            hasAnyValues = true;
            internalValueResult.scope = this._scope;
        }
        if (this._topicArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.topicArn = this._topicArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: StopActionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._scope = undefined;
            this._topicArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._scope = value.scope;
            this._topicArn = value.topicArn;
        }
    }

    // scope - computed: true, optional: true, required: false
    private _scope?: string; 
    public get scope() {
        return this.getStringAttribute('scope');
    }
    public set scope(value: string) {
        this._scope = value;
    }
    public resetScope() {
        this._scope = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get scopeInput() {
        return this._scope;
    }

    // topic_arn - computed: true, optional: true, required: false
    private _topicArn?: string; 
    public get topicArn() {
        return this.getStringAttribute('topic_arn');
    }
    public set topicArn(value: string) {
        this._topicArn = value;
    }
    public resetTopicArn() {
        this._topicArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get topicArnInput() {
        return this._topicArn;
    }
}
export interface WorkmailActionProperty {
    /**
    * The Amazon Resource Name (ARN) of the Amazon WorkMail organization. Amazon WorkMail ARNs use the following format: arn:aws:workmail:<region>:<awsAccountId>:organization/<workmailOrganizationId>. You can find the ID of your organization by using the ListOrganizations operation in Amazon WorkMail. Amazon WorkMail organization IDs begin with "m-", followed by a string of alphanumeric characters.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#organization_arn CcReceiptRule#organization_arn}
    */
    readonly organizationArn?: string;
    /**
    * The Amazon Resource Name (ARN) of the Amazon SNS topic to notify when the WorkMail action is called. You can find the ARN of a topic by using the ListTopics operation in Amazon SNS.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#topic_arn CcReceiptRule#topic_arn}
    */
    readonly topicArn?: string;
}
export class WorkmailActionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): WorkmailActionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._organizationArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.organizationArn = this._organizationArn;
        }
        if (this._topicArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.topicArn = this._topicArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: WorkmailActionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._organizationArn = undefined;
            this._topicArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._organizationArn = value.organizationArn;
            this._topicArn = value.topicArn;
        }
    }

    // organization_arn - computed: true, optional: true, required: false
    private _organizationArn?: string; 
    public get organizationArn() {
        return this.getStringAttribute('organization_arn');
    }
    public set organizationArn(value: string) {
        this._organizationArn = value;
    }
    public resetOrganizationArn() {
        this._organizationArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get organizationArnInput() {
        return this._organizationArn;
    }

    // topic_arn - computed: true, optional: true, required: false
    private _topicArn?: string; 
    public get topicArn() {
        return this.getStringAttribute('topic_arn');
    }
    public set topicArn(value: string) {
        this._topicArn = value;
    }
    public resetTopicArn() {
        this._topicArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get topicArnInput() {
        return this._topicArn;
    }
}
export interface ActionProperty {
    /**
    * When included in a receipt rule, this action adds a header to the received email.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#add_header_action CcReceiptRule#add_header_action}
    */
    readonly addHeaderAction?: AddHeaderActionProperty;
    /**
    * When included in a receipt rule, this action rejects the received email by returning a bounce response to the sender and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#bounce_action CcReceiptRule#bounce_action}
    */
    readonly bounceAction?: BounceActionProperty;
    /**
    * When included in a receipt rule, this action parses the received message and starts an email contact in Amazon Connect on your behalf.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#connect_action CcReceiptRule#connect_action}
    */
    readonly connectAction?: ConnectActionProperty;
    /**
    * When included in a receipt rule, this action calls an AWS Lambda function and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#lambda_action CcReceiptRule#lambda_action}
    */
    readonly lambdaAction?: LambdaActionProperty;
    /**
    * When included in a receipt rule, this action saves the received message to an Amazon Simple Storage Service (Amazon S3) bucket and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#s3_action CcReceiptRule#s3_action}
    */
    readonly s3Action?: S3ActionProperty;
    /**
    * The action to publish the email content to an Amazon SNS topic. When executed, this action will send the email as a notification to the specified SNS topic.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#sns_action CcReceiptRule#sns_action}
    */
    readonly snsAction?: SNSActionProperty;
    /**
    * When included in a receipt rule, this action terminates the evaluation of the receipt rule set and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#stop_action CcReceiptRule#stop_action}
    */
    readonly stopAction?: StopActionProperty;
    /**
    * When included in a receipt rule, this action calls Amazon WorkMail and, optionally, publishes a notification to Amazon Simple Notification Service (Amazon SNS). It usually isn't necessary to set this up manually, because Amazon WorkMail adds the rule automatically during its setup procedure.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#workmail_action CcReceiptRule#workmail_action}
    */
    readonly workmailAction?: WorkmailActionProperty;
}
export class ActionPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): ActionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._addHeaderAction?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.addHeaderAction = this._addHeaderAction?.internalValue;
        }
        if (this._bounceAction?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.bounceAction = this._bounceAction?.internalValue;
        }
        if (this._connectAction?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.connectAction = this._connectAction?.internalValue;
        }
        if (this._lambdaAction?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.lambdaAction = this._lambdaAction?.internalValue;
        }
        if (this._s3Action?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3Action = this._s3Action?.internalValue;
        }
        if (this._snsAction?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.snsAction = this._snsAction?.internalValue;
        }
        if (this._stopAction?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.stopAction = this._stopAction?.internalValue;
        }
        if (this._workmailAction?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.workmailAction = this._workmailAction?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ActionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._addHeaderAction.internalValue = undefined;
            this._bounceAction.internalValue = undefined;
            this._connectAction.internalValue = undefined;
            this._lambdaAction.internalValue = undefined;
            this._s3Action.internalValue = undefined;
            this._snsAction.internalValue = undefined;
            this._stopAction.internalValue = undefined;
            this._workmailAction.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._addHeaderAction.internalValue = value.addHeaderAction;
            this._bounceAction.internalValue = value.bounceAction;
            this._connectAction.internalValue = value.connectAction;
            this._lambdaAction.internalValue = value.lambdaAction;
            this._s3Action.internalValue = value.s3Action;
            this._snsAction.internalValue = value.snsAction;
            this._stopAction.internalValue = value.stopAction;
            this._workmailAction.internalValue = value.workmailAction;
        }
    }

    // add_header_action - computed: true, optional: true, required: false
    private _addHeaderAction = new AddHeaderActionPropertyOutputReference(this, "add_header_action");
    public get addHeaderAction() {
        return this._addHeaderAction;
    }
    public putAddHeaderAction(value: AddHeaderActionProperty) {
        this._addHeaderAction.internalValue = value;
    }
    public resetAddHeaderAction() {
        this._addHeaderAction.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get addHeaderActionInput() {
        return this._addHeaderAction.internalValue;
    }

    // bounce_action - computed: true, optional: true, required: false
    private _bounceAction = new BounceActionPropertyOutputReference(this, "bounce_action");
    public get bounceAction() {
        return this._bounceAction;
    }
    public putBounceAction(value: BounceActionProperty) {
        this._bounceAction.internalValue = value;
    }
    public resetBounceAction() {
        this._bounceAction.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get bounceActionInput() {
        return this._bounceAction.internalValue;
    }

    // connect_action - computed: true, optional: true, required: false
    private _connectAction = new ConnectActionPropertyOutputReference(this, "connect_action");
    public get connectAction() {
        return this._connectAction;
    }
    public putConnectAction(value: ConnectActionProperty) {
        this._connectAction.internalValue = value;
    }
    public resetConnectAction() {
        this._connectAction.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get connectActionInput() {
        return this._connectAction.internalValue;
    }

    // lambda_action - computed: true, optional: true, required: false
    private _lambdaAction = new LambdaActionPropertyOutputReference(this, "lambda_action");
    public get lambdaAction() {
        return this._lambdaAction;
    }
    public putLambdaAction(value: LambdaActionProperty) {
        this._lambdaAction.internalValue = value;
    }
    public resetLambdaAction() {
        this._lambdaAction.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lambdaActionInput() {
        return this._lambdaAction.internalValue;
    }

    // s3_action - computed: true, optional: true, required: false
    private _s3Action = new S3ActionPropertyOutputReference(this, "s3_action");
    public get s3Action() {
        return this._s3Action;
    }
    public putS3Action(value: S3ActionProperty) {
        this._s3Action.internalValue = value;
    }
    public resetS3Action() {
        this._s3Action.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3ActionInput() {
        return this._s3Action.internalValue;
    }

    // sns_action - computed: true, optional: true, required: false
    private _snsAction = new SNSActionPropertyOutputReference(this, "sns_action");
    public get snsAction() {
        return this._snsAction;
    }
    public putSnsAction(value: SNSActionProperty) {
        this._snsAction.internalValue = value;
    }
    public resetSnsAction() {
        this._snsAction.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get snsActionInput() {
        return this._snsAction.internalValue;
    }

    // stop_action - computed: true, optional: true, required: false
    private _stopAction = new StopActionPropertyOutputReference(this, "stop_action");
    public get stopAction() {
        return this._stopAction;
    }
    public putStopAction(value: StopActionProperty) {
        this._stopAction.internalValue = value;
    }
    public resetStopAction() {
        this._stopAction.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get stopActionInput() {
        return this._stopAction.internalValue;
    }

    // workmail_action - computed: true, optional: true, required: false
    private _workmailAction = new WorkmailActionPropertyOutputReference(this, "workmail_action");
    public get workmailAction() {
        return this._workmailAction;
    }
    public putWorkmailAction(value: WorkmailActionProperty) {
        this._workmailAction.internalValue = value;
    }
    public resetWorkmailAction() {
        this._workmailAction.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get workmailActionInput() {
        return this._workmailAction.internalValue;
    }
}

export class ActionPropertyList extends cdktn.ComplexList {
    public internalValue? : ActionProperty[] | cdktn.IResolvable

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
    public get(index: number): ActionPropertyOutputReference {
        return new ActionPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface RuleProperty {
    /**
    * An ordered list of actions to perform on messages that match at least one of the recipient email addresses or domains specified in the receipt rule.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#actions CcReceiptRule#actions}
    */
    readonly actions?: ActionProperty[] | cdktn.IResolvable;
    /**
    * If true, the receipt rule is active. The default value is false.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#enabled CcReceiptRule#enabled}
    */
    readonly enabled?: boolean | cdktn.IResolvable;
    /**
    * The name of the receipt rule. The name must meet the following requirements: Contain only ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), dashes (-), or periods (.). Start and end with a letter or number. Contain 64 characters or fewer.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#name CcReceiptRule#name}
    */
    readonly name?: string;
    /**
    * The recipient domains and email addresses that the receipt rule applies to. If this field is not specified, this rule matches all recipients on all verified domains.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#recipients CcReceiptRule#recipients}
    */
    readonly recipients?: string[];
    /**
    * If true, then messages that this receipt rule applies to are scanned for spam and viruses. The default value is false.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#scan_enabled CcReceiptRule#scan_enabled}
    */
    readonly scanEnabled?: boolean | cdktn.IResolvable;
    /**
    * Specifies whether Amazon SES should require that incoming email is delivered over a connection encrypted with Transport Layer Security (TLS). If this parameter is set to Require, Amazon SES bounces emails that are not received over TLS. The default is Optional.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ses_receipt_rule#tls_policy CcReceiptRule#tls_policy}
    */
    readonly tlsPolicy?: string;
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
        if (this._actions?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.actions = this._actions?.internalValue;
        }
        if (this._enabled !== undefined) {
            hasAnyValues = true;
            internalValueResult.enabled = this._enabled;
        }
        if (this._name !== undefined) {
            hasAnyValues = true;
            internalValueResult.name = this._name;
        }
        if (this._recipients !== undefined) {
            hasAnyValues = true;
            internalValueResult.recipients = this._recipients;
        }
        if (this._scanEnabled !== undefined) {
            hasAnyValues = true;
            internalValueResult.scanEnabled = this._scanEnabled;
        }
        if (this._tlsPolicy !== undefined) {
            hasAnyValues = true;
            internalValueResult.tlsPolicy = this._tlsPolicy;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RuleProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._actions.internalValue = undefined;
            this._enabled = undefined;
            this._name = undefined;
            this._recipients = undefined;
            this._scanEnabled = undefined;
            this._tlsPolicy = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._actions.internalValue = value.actions;
            this._enabled = value.enabled;
            this._name = value.name;
            this._recipients = value.recipients;
            this._scanEnabled = value.scanEnabled;
            this._tlsPolicy = value.tlsPolicy;
        }
    }

    // actions - computed: true, optional: true, required: false
    private _actions = new ActionPropertyList(this, "actions", false);
    public get actions() {
        return this._actions;
    }
    public putActions(value: ActionProperty[] | cdktn.IResolvable) {
        this._actions.internalValue = value;
    }
    public resetActions() {
        this._actions.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get actionsInput() {
        return this._actions.internalValue;
    }

    // enabled - computed: true, optional: true, required: false
    private _enabled?: boolean | cdktn.IResolvable; 
    public get enabled() {
        return this.getBooleanAttribute('enabled');
    }
    public set enabled(value: boolean | cdktn.IResolvable) {
        this._enabled = value;
    }
    public resetEnabled() {
        this._enabled = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get enabledInput() {
        return this._enabled;
    }

    // name - computed: true, optional: true, required: false
    private _name?: string; 
    public get name() {
        return this.getStringAttribute('name');
    }
    public set name(value: string) {
        this._name = value;
    }
    public resetName() {
        this._name = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get nameInput() {
        return this._name;
    }

    // recipients - computed: true, optional: true, required: false
    private _recipients?: string[]; 
    public get recipients() {
        return this.getListAttribute('recipients');
    }
    public set recipients(value: string[]) {
        this._recipients = value;
    }
    public resetRecipients() {
        this._recipients = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get recipientsInput() {
        return this._recipients;
    }

    // scan_enabled - computed: true, optional: true, required: false
    private _scanEnabled?: boolean | cdktn.IResolvable; 
    public get scanEnabled() {
        return this.getBooleanAttribute('scan_enabled');
    }
    public set scanEnabled(value: boolean | cdktn.IResolvable) {
        this._scanEnabled = value;
    }
    public resetScanEnabled() {
        this._scanEnabled = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get scanEnabledInput() {
        return this._scanEnabled;
    }

    // tls_policy - computed: true, optional: true, required: false
    private _tlsPolicy?: string; 
    public get tlsPolicy() {
        return this.getStringAttribute('tls_policy');
    }
    public set tlsPolicy(value: string) {
        this._tlsPolicy = value;
    }
    public resetTlsPolicy() {
        this._tlsPolicy = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tlsPolicyInput() {
        return this._tlsPolicy;
    }
}
}

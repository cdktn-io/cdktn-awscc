// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcUserPoolProps extends cdktn.TerraformMetaArguments {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#account_recovery_setting CcUserPool#account_recovery_setting}
    */
    readonly accountRecoverySetting?: CcUserPool.AccountRecoverySettingProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#admin_create_user_config CcUserPool#admin_create_user_config}
    */
    readonly adminCreateUserConfig?: CcUserPool.AdminCreateUserConfigProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#alias_attributes CcUserPool#alias_attributes}
    */
    readonly aliasAttributes?: string[];
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#auto_verified_attributes CcUserPool#auto_verified_attributes}
    */
    readonly autoVerifiedAttributes?: string[];
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#deletion_protection CcUserPool#deletion_protection}
    */
    readonly deletionProtection?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#device_configuration CcUserPool#device_configuration}
    */
    readonly deviceConfiguration?: CcUserPool.DeviceConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#email_authentication_message CcUserPool#email_authentication_message}
    */
    readonly emailAuthenticationMessage?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#email_authentication_subject CcUserPool#email_authentication_subject}
    */
    readonly emailAuthenticationSubject?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#email_configuration CcUserPool#email_configuration}
    */
    readonly emailConfiguration?: CcUserPool.EmailConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#email_verification_message CcUserPool#email_verification_message}
    */
    readonly emailVerificationMessage?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#email_verification_subject CcUserPool#email_verification_subject}
    */
    readonly emailVerificationSubject?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#enabled_mfas CcUserPool#enabled_mfas}
    */
    readonly enabledMfas?: string[];
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#issuer_configuration CcUserPool#issuer_configuration}
    */
    readonly issuerConfiguration?: CcUserPool.IssuerConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#key_configuration CcUserPool#key_configuration}
    */
    readonly keyConfiguration?: CcUserPool.KeyConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#lambda_config CcUserPool#lambda_config}
    */
    readonly lambdaConfig?: CcUserPool.LambdaConfigProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#mfa_configuration CcUserPool#mfa_configuration}
    */
    readonly mfaConfiguration?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#policies CcUserPool#policies}
    */
    readonly policies?: CcUserPool.PoliciesProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#schema CcUserPool#schema}
    */
    readonly schema?: CcUserPool.SchemaAttributeProperty[] | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#sms_authentication_message CcUserPool#sms_authentication_message}
    */
    readonly smsAuthenticationMessage?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#sms_configuration CcUserPool#sms_configuration}
    */
    readonly smsConfiguration?: CcUserPool.SmsConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#sms_verification_message CcUserPool#sms_verification_message}
    */
    readonly smsVerificationMessage?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#user_attribute_update_settings CcUserPool#user_attribute_update_settings}
    */
    readonly userAttributeUpdateSettings?: CcUserPool.UserAttributeUpdateSettingsProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#user_pool_add_ons CcUserPool#user_pool_add_ons}
    */
    readonly userPoolAddOns?: CcUserPool.UserPoolAddOnsProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#user_pool_name CcUserPool#user_pool_name}
    */
    readonly userPoolName?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#user_pool_tags CcUserPool#user_pool_tags}
    */
    readonly userPoolTags?: { [key: string]: string };
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#user_pool_tier CcUserPool#user_pool_tier}
    */
    readonly userPoolTier?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#username_attributes CcUserPool#username_attributes}
    */
    readonly usernameAttributes?: string[];
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#username_configuration CcUserPool#username_configuration}
    */
    readonly usernameConfiguration?: CcUserPool.UsernameConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#verification_message_template CcUserPool#verification_message_template}
    */
    readonly verificationMessageTemplate?: CcUserPool.VerificationMessageTemplateProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#web_authn_factor_configuration CcUserPool#web_authn_factor_configuration}
    */
    readonly webAuthnFactorConfiguration?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#web_authn_relying_party_id CcUserPool#web_authn_relying_party_id}
    */
    readonly webAuthnRelyingPartyId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#web_authn_user_verification CcUserPool#web_authn_user_verification}
    */
    readonly webAuthnUserVerification?: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool awscc_cognito_user_pool}
*/
export class CcUserPool extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_cognito_user_pool";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcUserPool resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcUserPool to import
    * @param importFromId The id of the existing CcUserPool that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcUserPool to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_cognito_user_pool", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::Cognito::UserPool",l:[
        {AccountRecoverySetting:"@1",AdminCreateUserConfig:"@3",AliasAttributes:"[s]",AutoVerifiedAttributes:"[s]",DeletionProtection:1,DeviceConfiguration:"@5",EmailAuthenticationMessage:1,EmailAuthenticationSubject:1,EmailConfiguration:"@6",EmailVerificationMessage:1,EmailVerificationSubject:1,EnabledMfas:"[s]",IssuerConfiguration:"@7",KeyConfiguration:"@8",LambdaConfig:"@9",MfaConfiguration:1,Policies:"@11",Schema:"[@14]",SmsAuthenticationMessage:1,SmsConfiguration:"@17",SmsVerificationMessage:1,UserAttributeUpdateSettings:"@19",UserPoolAddOns:"@20",UserPoolName:1,UserPoolTags:"<s>",UserPoolTier:1,UsernameAttributes:"[s]",UsernameConfiguration:"@22",VerificationMessageTemplate:"@23",WebAuthnFactorConfiguration:1,WebAuthnRelyingPartyID:1,WebAuthnUserVerification:1},
        {RecoveryMechanisms:"[@2]"},
        {Name:1,Priority:"n"},
        {AllowAdminCreateUserOnly:"b",InviteMessageTemplate:"@4",UnusedAccountValidityDays:"n"},
        {EmailMessage:1,EmailSubject:1,SMSMessage:1},
        {ChallengeRequiredOnNewDevice:"b",DeviceOnlyRememberedOnUserPrompt:"b"},
        {ConfigurationSet:1,EmailSendingAccount:1,From:1,ReplyToEmailAddress:1,SourceArn:1},
        {Type:1},
        {KeyType:1,KmsKeyArn:1},
        {CreateAuthChallenge:1,CustomEmailSender:"@10",CustomMessage:1,CustomSMSSender:"@10",DefineAuthChallenge:1,InboundFederation:"@10",KMSKeyID:1,PostAuthentication:1,PostConfirmation:1,PreAuthentication:1,PreSignUp:1,PreTokenGeneration:1,PreTokenGenerationConfig:"@10",UserMigration:1,VerifyAuthChallengeResponse:1},
        {LambdaArn:1,LambdaVersion:1},
        {PasswordPolicy:"@12",SignInPolicy:"@13"},
        {MinimumLength:"n",PasswordHistorySize:"n",RequireLowercase:"b",RequireNumbers:"b",RequireSymbols:"b",RequireUppercase:"b",TemporaryPasswordValidityDays:"n"},
        {AllowedFirstAuthFactors:"[s]"},
        {AttributeDataType:1,DeveloperOnlyAttribute:"b",Mutable:"b",Name:1,NumberAttributeConstraints:"@15",Required:"b",StringAttributeConstraints:"@16"},
        {MaxValue:1,MinValue:1},
        {MaxLength:1,MinLength:1},
        {EumsSms:"@18",ExternalId:1,SnsCallerArn:1,SnsRegion:1},
        {CallerArn:1,ConfigurationSetName:1,ExternalId:1,InEntityId:1,InTemplateId:1,OriginationIdentity:1,Region:1},
        {AttributesRequireVerificationBeforeUpdate:"[s]"},
        {AdvancedSecurityAdditionalFlows:"@21",AdvancedSecurityMode:1},
        {CustomAuthMode:1},
        {CaseSensitive:"b"},
        {DefaultEmailOption:1,EmailMessage:1,EmailMessageByLink:1,EmailSubject:1,EmailSubjectByLink:1,SmsMessage:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcUserPool { return cfnRuntime.fromCfn(CcUserPool, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool awscc_cognito_user_pool} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcUserPoolProps = {}
    */
    public constructor(scope: Construct, id: string, config: CcUserPoolProps = {}) {
        super(scope, id, {
            terraformResourceType: 'awscc_cognito_user_pool',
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
    public _hydrate(config: CcUserPoolProps = {}) {
        if (config.accountRecoverySetting !== undefined) { this._accountRecoverySetting.internalValue = config.accountRecoverySetting; }
        if (config.adminCreateUserConfig !== undefined) { this._adminCreateUserConfig.internalValue = config.adminCreateUserConfig; }
        if (config.aliasAttributes !== undefined) { this._aliasAttributes = config.aliasAttributes; }
        if (config.autoVerifiedAttributes !== undefined) { this._autoVerifiedAttributes = config.autoVerifiedAttributes; }
        if (config.deletionProtection !== undefined) { this._deletionProtection = config.deletionProtection; }
        if (config.deviceConfiguration !== undefined) { this._deviceConfiguration.internalValue = config.deviceConfiguration; }
        if (config.emailAuthenticationMessage !== undefined) { this._emailAuthenticationMessage = config.emailAuthenticationMessage; }
        if (config.emailAuthenticationSubject !== undefined) { this._emailAuthenticationSubject = config.emailAuthenticationSubject; }
        if (config.emailConfiguration !== undefined) { this._emailConfiguration.internalValue = config.emailConfiguration; }
        if (config.emailVerificationMessage !== undefined) { this._emailVerificationMessage = config.emailVerificationMessage; }
        if (config.emailVerificationSubject !== undefined) { this._emailVerificationSubject = config.emailVerificationSubject; }
        if (config.enabledMfas !== undefined) { this._enabledMfas = config.enabledMfas; }
        if (config.issuerConfiguration !== undefined) { this._issuerConfiguration.internalValue = config.issuerConfiguration; }
        if (config.keyConfiguration !== undefined) { this._keyConfiguration.internalValue = config.keyConfiguration; }
        if (config.lambdaConfig !== undefined) { this._lambdaConfig.internalValue = config.lambdaConfig; }
        if (config.mfaConfiguration !== undefined) { this._mfaConfiguration = config.mfaConfiguration; }
        if (config.policies !== undefined) { this._policies.internalValue = config.policies; }
        if (config.schema !== undefined) { this._schema.internalValue = config.schema; }
        if (config.smsAuthenticationMessage !== undefined) { this._smsAuthenticationMessage = config.smsAuthenticationMessage; }
        if (config.smsConfiguration !== undefined) { this._smsConfiguration.internalValue = config.smsConfiguration; }
        if (config.smsVerificationMessage !== undefined) { this._smsVerificationMessage = config.smsVerificationMessage; }
        if (config.userAttributeUpdateSettings !== undefined) { this._userAttributeUpdateSettings.internalValue = config.userAttributeUpdateSettings; }
        if (config.userPoolAddOns !== undefined) { this._userPoolAddOns.internalValue = config.userPoolAddOns; }
        if (config.userPoolName !== undefined) { this._userPoolName = config.userPoolName; }
        if (config.userPoolTags !== undefined) { this._userPoolTags = config.userPoolTags; }
        if (config.userPoolTier !== undefined) { this._userPoolTier = config.userPoolTier; }
        if (config.usernameAttributes !== undefined) { this._usernameAttributes = config.usernameAttributes; }
        if (config.usernameConfiguration !== undefined) { this._usernameConfiguration.internalValue = config.usernameConfiguration; }
        if (config.verificationMessageTemplate !== undefined) { this._verificationMessageTemplate.internalValue = config.verificationMessageTemplate; }
        if (config.webAuthnFactorConfiguration !== undefined) { this._webAuthnFactorConfiguration = config.webAuthnFactorConfiguration; }
        if (config.webAuthnRelyingPartyId !== undefined) { this._webAuthnRelyingPartyId = config.webAuthnRelyingPartyId; }
        if (config.webAuthnUserVerification !== undefined) { this._webAuthnUserVerification = config.webAuthnUserVerification; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // account_recovery_setting - computed: true, optional: true, required: false
    private _accountRecoverySetting = new CcUserPool.AccountRecoverySettingPropertyOutputReference(this, "account_recovery_setting");
    public get accountRecoverySetting() {
        return this._accountRecoverySetting;
    }
    public putAccountRecoverySetting(value: CcUserPool.AccountRecoverySettingProperty) {
        this._accountRecoverySetting.internalValue = value;
    }
    public resetAccountRecoverySetting() {
        this._accountRecoverySetting.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get accountRecoverySettingInput() {
        return this._accountRecoverySetting.internalValue;
    }

    // admin_create_user_config - computed: true, optional: true, required: false
    private _adminCreateUserConfig = new CcUserPool.AdminCreateUserConfigPropertyOutputReference(this, "admin_create_user_config");
    public get adminCreateUserConfig() {
        return this._adminCreateUserConfig;
    }
    public putAdminCreateUserConfig(value: CcUserPool.AdminCreateUserConfigProperty) {
        this._adminCreateUserConfig.internalValue = value;
    }
    public resetAdminCreateUserConfig() {
        this._adminCreateUserConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get adminCreateUserConfigInput() {
        return this._adminCreateUserConfig.internalValue;
    }

    // alias_attributes - computed: true, optional: true, required: false
    private _aliasAttributes?: string[]; 
    public get aliasAttributes() {
        return this.getListAttribute('alias_attributes');
    }
    public set aliasAttributes(value: string[]) {
        this._aliasAttributes = value;
    }
    public resetAliasAttributes() {
        this._aliasAttributes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get aliasAttributesInput() {
        return this._aliasAttributes;
    }

    // arn - computed: true, optional: false, required: false
    public get arn() {
        return this.getStringAttribute('arn');
    }

    // auto_verified_attributes - computed: true, optional: true, required: false
    private _autoVerifiedAttributes?: string[]; 
    public get autoVerifiedAttributes() {
        return this.getListAttribute('auto_verified_attributes');
    }
    public set autoVerifiedAttributes(value: string[]) {
        this._autoVerifiedAttributes = value;
    }
    public resetAutoVerifiedAttributes() {
        this._autoVerifiedAttributes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get autoVerifiedAttributesInput() {
        return this._autoVerifiedAttributes;
    }

    // deletion_protection - computed: true, optional: true, required: false
    private _deletionProtection?: string; 
    public get deletionProtection() {
        return this.getStringAttribute('deletion_protection');
    }
    public set deletionProtection(value: string) {
        this._deletionProtection = value;
    }
    public resetDeletionProtection() {
        this._deletionProtection = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get deletionProtectionInput() {
        return this._deletionProtection;
    }

    // device_configuration - computed: true, optional: true, required: false
    private _deviceConfiguration = new CcUserPool.DeviceConfigurationPropertyOutputReference(this, "device_configuration");
    public get deviceConfiguration() {
        return this._deviceConfiguration;
    }
    public putDeviceConfiguration(value: CcUserPool.DeviceConfigurationProperty) {
        this._deviceConfiguration.internalValue = value;
    }
    public resetDeviceConfiguration() {
        this._deviceConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get deviceConfigurationInput() {
        return this._deviceConfiguration.internalValue;
    }

    // email_authentication_message - computed: true, optional: true, required: false
    private _emailAuthenticationMessage?: string; 
    public get emailAuthenticationMessage() {
        return this.getStringAttribute('email_authentication_message');
    }
    public set emailAuthenticationMessage(value: string) {
        this._emailAuthenticationMessage = value;
    }
    public resetEmailAuthenticationMessage() {
        this._emailAuthenticationMessage = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get emailAuthenticationMessageInput() {
        return this._emailAuthenticationMessage;
    }

    // email_authentication_subject - computed: true, optional: true, required: false
    private _emailAuthenticationSubject?: string; 
    public get emailAuthenticationSubject() {
        return this.getStringAttribute('email_authentication_subject');
    }
    public set emailAuthenticationSubject(value: string) {
        this._emailAuthenticationSubject = value;
    }
    public resetEmailAuthenticationSubject() {
        this._emailAuthenticationSubject = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get emailAuthenticationSubjectInput() {
        return this._emailAuthenticationSubject;
    }

    // email_configuration - computed: true, optional: true, required: false
    private _emailConfiguration = new CcUserPool.EmailConfigurationPropertyOutputReference(this, "email_configuration");
    public get emailConfiguration() {
        return this._emailConfiguration;
    }
    public putEmailConfiguration(value: CcUserPool.EmailConfigurationProperty) {
        this._emailConfiguration.internalValue = value;
    }
    public resetEmailConfiguration() {
        this._emailConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get emailConfigurationInput() {
        return this._emailConfiguration.internalValue;
    }

    // email_verification_message - computed: true, optional: true, required: false
    private _emailVerificationMessage?: string; 
    public get emailVerificationMessage() {
        return this.getStringAttribute('email_verification_message');
    }
    public set emailVerificationMessage(value: string) {
        this._emailVerificationMessage = value;
    }
    public resetEmailVerificationMessage() {
        this._emailVerificationMessage = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get emailVerificationMessageInput() {
        return this._emailVerificationMessage;
    }

    // email_verification_subject - computed: true, optional: true, required: false
    private _emailVerificationSubject?: string; 
    public get emailVerificationSubject() {
        return this.getStringAttribute('email_verification_subject');
    }
    public set emailVerificationSubject(value: string) {
        this._emailVerificationSubject = value;
    }
    public resetEmailVerificationSubject() {
        this._emailVerificationSubject = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get emailVerificationSubjectInput() {
        return this._emailVerificationSubject;
    }

    // enabled_mfas - computed: true, optional: true, required: false
    private _enabledMfas?: string[]; 
    public get enabledMfas() {
        return this.getListAttribute('enabled_mfas');
    }
    public set enabledMfas(value: string[]) {
        this._enabledMfas = value;
    }
    public resetEnabledMfas() {
        this._enabledMfas = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get enabledMfasInput() {
        return this._enabledMfas;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // issuer_configuration - computed: true, optional: true, required: false
    private _issuerConfiguration = new CcUserPool.IssuerConfigurationPropertyOutputReference(this, "issuer_configuration");
    public get issuerConfiguration() {
        return this._issuerConfiguration;
    }
    public putIssuerConfiguration(value: CcUserPool.IssuerConfigurationProperty) {
        this._issuerConfiguration.internalValue = value;
    }
    public resetIssuerConfiguration() {
        this._issuerConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get issuerConfigurationInput() {
        return this._issuerConfiguration.internalValue;
    }

    // key_configuration - computed: true, optional: true, required: false
    private _keyConfiguration = new CcUserPool.KeyConfigurationPropertyOutputReference(this, "key_configuration");
    public get keyConfiguration() {
        return this._keyConfiguration;
    }
    public putKeyConfiguration(value: CcUserPool.KeyConfigurationProperty) {
        this._keyConfiguration.internalValue = value;
    }
    public resetKeyConfiguration() {
        this._keyConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get keyConfigurationInput() {
        return this._keyConfiguration.internalValue;
    }

    // lambda_config - computed: true, optional: true, required: false
    private _lambdaConfig = new CcUserPool.LambdaConfigPropertyOutputReference(this, "lambda_config");
    public get lambdaConfig() {
        return this._lambdaConfig;
    }
    public putLambdaConfig(value: CcUserPool.LambdaConfigProperty) {
        this._lambdaConfig.internalValue = value;
    }
    public resetLambdaConfig() {
        this._lambdaConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lambdaConfigInput() {
        return this._lambdaConfig.internalValue;
    }

    // mfa_configuration - computed: true, optional: true, required: false
    private _mfaConfiguration?: string; 
    public get mfaConfiguration() {
        return this.getStringAttribute('mfa_configuration');
    }
    public set mfaConfiguration(value: string) {
        this._mfaConfiguration = value;
    }
    public resetMfaConfiguration() {
        this._mfaConfiguration = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get mfaConfigurationInput() {
        return this._mfaConfiguration;
    }

    // policies - computed: true, optional: true, required: false
    private _policies = new CcUserPool.PoliciesPropertyOutputReference(this, "policies");
    public get policies() {
        return this._policies;
    }
    public putPolicies(value: CcUserPool.PoliciesProperty) {
        this._policies.internalValue = value;
    }
    public resetPolicies() {
        this._policies.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get policiesInput() {
        return this._policies.internalValue;
    }

    // provider_name - computed: true, optional: false, required: false
    public get providerName() {
        return this.getStringAttribute('provider_name');
    }

    // provider_url - computed: true, optional: false, required: false
    public get providerUrl() {
        return this.getStringAttribute('provider_url');
    }

    // schema - computed: true, optional: true, required: false
    private _schema = new CcUserPool.SchemaAttributePropertyList(this, "schema", false);
    public get schema() {
        return this._schema;
    }
    public putSchema(value: CcUserPool.SchemaAttributeProperty[] | cdktn.IResolvable) {
        this._schema.internalValue = value;
    }
    public resetSchema() {
        this._schema.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get schemaInput() {
        return this._schema.internalValue;
    }

    // sms_authentication_message - computed: true, optional: true, required: false
    private _smsAuthenticationMessage?: string; 
    public get smsAuthenticationMessage() {
        return this.getStringAttribute('sms_authentication_message');
    }
    public set smsAuthenticationMessage(value: string) {
        this._smsAuthenticationMessage = value;
    }
    public resetSmsAuthenticationMessage() {
        this._smsAuthenticationMessage = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get smsAuthenticationMessageInput() {
        return this._smsAuthenticationMessage;
    }

    // sms_configuration - computed: true, optional: true, required: false
    private _smsConfiguration = new CcUserPool.SmsConfigurationPropertyOutputReference(this, "sms_configuration");
    public get smsConfiguration() {
        return this._smsConfiguration;
    }
    public putSmsConfiguration(value: CcUserPool.SmsConfigurationProperty) {
        this._smsConfiguration.internalValue = value;
    }
    public resetSmsConfiguration() {
        this._smsConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get smsConfigurationInput() {
        return this._smsConfiguration.internalValue;
    }

    // sms_verification_message - computed: true, optional: true, required: false
    private _smsVerificationMessage?: string; 
    public get smsVerificationMessage() {
        return this.getStringAttribute('sms_verification_message');
    }
    public set smsVerificationMessage(value: string) {
        this._smsVerificationMessage = value;
    }
    public resetSmsVerificationMessage() {
        this._smsVerificationMessage = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get smsVerificationMessageInput() {
        return this._smsVerificationMessage;
    }

    // user_attribute_update_settings - computed: true, optional: true, required: false
    private _userAttributeUpdateSettings = new CcUserPool.UserAttributeUpdateSettingsPropertyOutputReference(this, "user_attribute_update_settings");
    public get userAttributeUpdateSettings() {
        return this._userAttributeUpdateSettings;
    }
    public putUserAttributeUpdateSettings(value: CcUserPool.UserAttributeUpdateSettingsProperty) {
        this._userAttributeUpdateSettings.internalValue = value;
    }
    public resetUserAttributeUpdateSettings() {
        this._userAttributeUpdateSettings.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get userAttributeUpdateSettingsInput() {
        return this._userAttributeUpdateSettings.internalValue;
    }

    // user_pool_add_ons - computed: true, optional: true, required: false
    private _userPoolAddOns = new CcUserPool.UserPoolAddOnsPropertyOutputReference(this, "user_pool_add_ons");
    public get userPoolAddOns() {
        return this._userPoolAddOns;
    }
    public putUserPoolAddOns(value: CcUserPool.UserPoolAddOnsProperty) {
        this._userPoolAddOns.internalValue = value;
    }
    public resetUserPoolAddOns() {
        this._userPoolAddOns.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get userPoolAddOnsInput() {
        return this._userPoolAddOns.internalValue;
    }

    // user_pool_id - computed: true, optional: false, required: false
    public get userPoolId() {
        return this.getStringAttribute('user_pool_id');
    }

    // user_pool_name - computed: true, optional: true, required: false
    private _userPoolName?: string; 
    public get userPoolName() {
        return this.getStringAttribute('user_pool_name');
    }
    public set userPoolName(value: string) {
        this._userPoolName = value;
    }
    public resetUserPoolName() {
        this._userPoolName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get userPoolNameInput() {
        return this._userPoolName;
    }

    // user_pool_tags - computed: true, optional: true, required: false
    private _userPoolTags?: { [key: string]: string }; 
    public get userPoolTags() {
        return this.getStringMapAttribute('user_pool_tags');
    }
    public set userPoolTags(value: { [key: string]: string }) {
        this._userPoolTags = value;
    }
    public resetUserPoolTags() {
        this._userPoolTags = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get userPoolTagsInput() {
        return this._userPoolTags;
    }

    // user_pool_tier - computed: true, optional: true, required: false
    private _userPoolTier?: string; 
    public get userPoolTier() {
        return this.getStringAttribute('user_pool_tier');
    }
    public set userPoolTier(value: string) {
        this._userPoolTier = value;
    }
    public resetUserPoolTier() {
        this._userPoolTier = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get userPoolTierInput() {
        return this._userPoolTier;
    }

    // username_attributes - computed: true, optional: true, required: false
    private _usernameAttributes?: string[]; 
    public get usernameAttributes() {
        return this.getListAttribute('username_attributes');
    }
    public set usernameAttributes(value: string[]) {
        this._usernameAttributes = value;
    }
    public resetUsernameAttributes() {
        this._usernameAttributes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get usernameAttributesInput() {
        return this._usernameAttributes;
    }

    // username_configuration - computed: true, optional: true, required: false
    private _usernameConfiguration = new CcUserPool.UsernameConfigurationPropertyOutputReference(this, "username_configuration");
    public get usernameConfiguration() {
        return this._usernameConfiguration;
    }
    public putUsernameConfiguration(value: CcUserPool.UsernameConfigurationProperty) {
        this._usernameConfiguration.internalValue = value;
    }
    public resetUsernameConfiguration() {
        this._usernameConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get usernameConfigurationInput() {
        return this._usernameConfiguration.internalValue;
    }

    // verification_message_template - computed: true, optional: true, required: false
    private _verificationMessageTemplate = new CcUserPool.VerificationMessageTemplatePropertyOutputReference(this, "verification_message_template");
    public get verificationMessageTemplate() {
        return this._verificationMessageTemplate;
    }
    public putVerificationMessageTemplate(value: CcUserPool.VerificationMessageTemplateProperty) {
        this._verificationMessageTemplate.internalValue = value;
    }
    public resetVerificationMessageTemplate() {
        this._verificationMessageTemplate.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get verificationMessageTemplateInput() {
        return this._verificationMessageTemplate.internalValue;
    }

    // web_authn_factor_configuration - computed: true, optional: true, required: false
    private _webAuthnFactorConfiguration?: string; 
    public get webAuthnFactorConfiguration() {
        return this.getStringAttribute('web_authn_factor_configuration');
    }
    public set webAuthnFactorConfiguration(value: string) {
        this._webAuthnFactorConfiguration = value;
    }
    public resetWebAuthnFactorConfiguration() {
        this._webAuthnFactorConfiguration = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get webAuthnFactorConfigurationInput() {
        return this._webAuthnFactorConfiguration;
    }

    // web_authn_relying_party_id - computed: true, optional: true, required: false
    private _webAuthnRelyingPartyId?: string; 
    public get webAuthnRelyingPartyId() {
        return this.getStringAttribute('web_authn_relying_party_id');
    }
    public set webAuthnRelyingPartyId(value: string) {
        this._webAuthnRelyingPartyId = value;
    }
    public resetWebAuthnRelyingPartyId() {
        this._webAuthnRelyingPartyId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get webAuthnRelyingPartyIdInput() {
        return this._webAuthnRelyingPartyId;
    }

    // web_authn_user_verification - computed: true, optional: true, required: false
    private _webAuthnUserVerification?: string; 
    public get webAuthnUserVerification() {
        return this.getStringAttribute('web_authn_user_verification');
    }
    public set webAuthnUserVerification(value: string) {
        this._webAuthnUserVerification = value;
    }
    public resetWebAuthnUserVerification() {
        this._webAuthnUserVerification = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get webAuthnUserVerificationInput() {
        return this._webAuthnUserVerification;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            account_recovery_setting: ccUserPoolAccountRecoverySettingPropertyToTerraform(this._accountRecoverySetting.internalValue),
            admin_create_user_config: ccUserPoolAdminCreateUserConfigPropertyToTerraform(this._adminCreateUserConfig.internalValue),
            alias_attributes: cdktn.listMapper(cdktn.stringToTerraform, false)(this._aliasAttributes),
            auto_verified_attributes: cdktn.listMapper(cdktn.stringToTerraform, false)(this._autoVerifiedAttributes),
            deletion_protection: cdktn.stringToTerraform(this._deletionProtection),
            device_configuration: ccUserPoolDeviceConfigurationPropertyToTerraform(this._deviceConfiguration.internalValue),
            email_authentication_message: cdktn.stringToTerraform(this._emailAuthenticationMessage),
            email_authentication_subject: cdktn.stringToTerraform(this._emailAuthenticationSubject),
            email_configuration: ccUserPoolEmailConfigurationPropertyToTerraform(this._emailConfiguration.internalValue),
            email_verification_message: cdktn.stringToTerraform(this._emailVerificationMessage),
            email_verification_subject: cdktn.stringToTerraform(this._emailVerificationSubject),
            enabled_mfas: cdktn.listMapper(cdktn.stringToTerraform, false)(this._enabledMfas),
            issuer_configuration: ccUserPoolIssuerConfigurationPropertyToTerraform(this._issuerConfiguration.internalValue),
            key_configuration: ccUserPoolKeyConfigurationPropertyToTerraform(this._keyConfiguration.internalValue),
            lambda_config: ccUserPoolLambdaConfigPropertyToTerraform(this._lambdaConfig.internalValue),
            mfa_configuration: cdktn.stringToTerraform(this._mfaConfiguration),
            policies: ccUserPoolPoliciesPropertyToTerraform(this._policies.internalValue),
            schema: cdktn.listMapper(ccUserPoolSchemaAttributePropertyToTerraform, false)(this._schema.internalValue),
            sms_authentication_message: cdktn.stringToTerraform(this._smsAuthenticationMessage),
            sms_configuration: ccUserPoolSmsConfigurationPropertyToTerraform(this._smsConfiguration.internalValue),
            sms_verification_message: cdktn.stringToTerraform(this._smsVerificationMessage),
            user_attribute_update_settings: ccUserPoolUserAttributeUpdateSettingsPropertyToTerraform(this._userAttributeUpdateSettings.internalValue),
            user_pool_add_ons: ccUserPoolUserPoolAddOnsPropertyToTerraform(this._userPoolAddOns.internalValue),
            user_pool_name: cdktn.stringToTerraform(this._userPoolName),
            user_pool_tags: cdktn.hashMapper(cdktn.stringToTerraform)(this._userPoolTags),
            user_pool_tier: cdktn.stringToTerraform(this._userPoolTier),
            username_attributes: cdktn.listMapper(cdktn.stringToTerraform, false)(this._usernameAttributes),
            username_configuration: ccUserPoolUsernameConfigurationPropertyToTerraform(this._usernameConfiguration.internalValue),
            verification_message_template: ccUserPoolVerificationMessageTemplatePropertyToTerraform(this._verificationMessageTemplate.internalValue),
            web_authn_factor_configuration: cdktn.stringToTerraform(this._webAuthnFactorConfiguration),
            web_authn_relying_party_id: cdktn.stringToTerraform(this._webAuthnRelyingPartyId),
            web_authn_user_verification: cdktn.stringToTerraform(this._webAuthnUserVerification),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            account_recovery_setting: {
                value: ccUserPoolAccountRecoverySettingPropertyToHclTerraform(this._accountRecoverySetting.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcUserPool.AccountRecoverySettingProperty",
            },
            admin_create_user_config: {
                value: ccUserPoolAdminCreateUserConfigPropertyToHclTerraform(this._adminCreateUserConfig.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcUserPool.AdminCreateUserConfigProperty",
            },
            alias_attributes: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._aliasAttributes),
                isBlock: false,
                type: "list",
                storageClassType: "stringList",
            },
            auto_verified_attributes: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._autoVerifiedAttributes),
                isBlock: false,
                type: "list",
                storageClassType: "stringList",
            },
            deletion_protection: {
                value: cdktn.stringToHclTerraform(this._deletionProtection),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            device_configuration: {
                value: ccUserPoolDeviceConfigurationPropertyToHclTerraform(this._deviceConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcUserPool.DeviceConfigurationProperty",
            },
            email_authentication_message: {
                value: cdktn.stringToHclTerraform(this._emailAuthenticationMessage),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            email_authentication_subject: {
                value: cdktn.stringToHclTerraform(this._emailAuthenticationSubject),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            email_configuration: {
                value: ccUserPoolEmailConfigurationPropertyToHclTerraform(this._emailConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcUserPool.EmailConfigurationProperty",
            },
            email_verification_message: {
                value: cdktn.stringToHclTerraform(this._emailVerificationMessage),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            email_verification_subject: {
                value: cdktn.stringToHclTerraform(this._emailVerificationSubject),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            enabled_mfas: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._enabledMfas),
                isBlock: false,
                type: "list",
                storageClassType: "stringList",
            },
            issuer_configuration: {
                value: ccUserPoolIssuerConfigurationPropertyToHclTerraform(this._issuerConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcUserPool.IssuerConfigurationProperty",
            },
            key_configuration: {
                value: ccUserPoolKeyConfigurationPropertyToHclTerraform(this._keyConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcUserPool.KeyConfigurationProperty",
            },
            lambda_config: {
                value: ccUserPoolLambdaConfigPropertyToHclTerraform(this._lambdaConfig.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcUserPool.LambdaConfigProperty",
            },
            mfa_configuration: {
                value: cdktn.stringToHclTerraform(this._mfaConfiguration),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            policies: {
                value: ccUserPoolPoliciesPropertyToHclTerraform(this._policies.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcUserPool.PoliciesProperty",
            },
            schema: {
                value: cdktn.listMapperHcl(ccUserPoolSchemaAttributePropertyToHclTerraform, false)(this._schema.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcUserPool.SchemaAttributePropertyList",
            },
            sms_authentication_message: {
                value: cdktn.stringToHclTerraform(this._smsAuthenticationMessage),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            sms_configuration: {
                value: ccUserPoolSmsConfigurationPropertyToHclTerraform(this._smsConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcUserPool.SmsConfigurationProperty",
            },
            sms_verification_message: {
                value: cdktn.stringToHclTerraform(this._smsVerificationMessage),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            user_attribute_update_settings: {
                value: ccUserPoolUserAttributeUpdateSettingsPropertyToHclTerraform(this._userAttributeUpdateSettings.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcUserPool.UserAttributeUpdateSettingsProperty",
            },
            user_pool_add_ons: {
                value: ccUserPoolUserPoolAddOnsPropertyToHclTerraform(this._userPoolAddOns.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcUserPool.UserPoolAddOnsProperty",
            },
            user_pool_name: {
                value: cdktn.stringToHclTerraform(this._userPoolName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            user_pool_tags: {
                value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._userPoolTags),
                isBlock: false,
                type: "map",
                storageClassType: "stringMap",
            },
            user_pool_tier: {
                value: cdktn.stringToHclTerraform(this._userPoolTier),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            username_attributes: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._usernameAttributes),
                isBlock: false,
                type: "list",
                storageClassType: "stringList",
            },
            username_configuration: {
                value: ccUserPoolUsernameConfigurationPropertyToHclTerraform(this._usernameConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcUserPool.UsernameConfigurationProperty",
            },
            verification_message_template: {
                value: ccUserPoolVerificationMessageTemplatePropertyToHclTerraform(this._verificationMessageTemplate.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcUserPool.VerificationMessageTemplateProperty",
            },
            web_authn_factor_configuration: {
                value: cdktn.stringToHclTerraform(this._webAuthnFactorConfiguration),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            web_authn_relying_party_id: {
                value: cdktn.stringToHclTerraform(this._webAuthnRelyingPartyId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            web_authn_user_verification: {
                value: cdktn.stringToHclTerraform(this._webAuthnUserVerification),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccUserPoolRecoveryOptionPropertyToTerraform(struct?: CcUserPool.RecoveryOptionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        name: cdktn.stringToTerraform(struct!.name),
        priority: cdktn.numberToTerraform(struct!.priority),
    }
}


export function ccUserPoolRecoveryOptionPropertyToHclTerraform(struct?: CcUserPool.RecoveryOptionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        name: {
            value: cdktn.stringToHclTerraform(struct!.name),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        priority: {
            value: cdktn.numberToHclTerraform(struct!.priority),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolAccountRecoverySettingPropertyToTerraform(struct?: CcUserPool.AccountRecoverySettingProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        recovery_mechanisms: cdktn.listMapper(ccUserPoolRecoveryOptionPropertyToTerraform, false)(struct!.recoveryMechanisms),
    }
}


export function ccUserPoolAccountRecoverySettingPropertyToHclTerraform(struct?: CcUserPool.AccountRecoverySettingProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        recovery_mechanisms: {
            value: cdktn.listMapperHcl(ccUserPoolRecoveryOptionPropertyToHclTerraform, false)(struct!.recoveryMechanisms),
            isBlock: true,
            type: "list",
            storageClassType: "RecoveryOptionPropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolInviteMessageTemplatePropertyToTerraform(struct?: CcUserPool.InviteMessageTemplateProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        email_message: cdktn.stringToTerraform(struct!.emailMessage),
        email_subject: cdktn.stringToTerraform(struct!.emailSubject),
        sms_message: cdktn.stringToTerraform(struct!.smsMessage),
    }
}


export function ccUserPoolInviteMessageTemplatePropertyToHclTerraform(struct?: CcUserPool.InviteMessageTemplateProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        email_message: {
            value: cdktn.stringToHclTerraform(struct!.emailMessage),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        email_subject: {
            value: cdktn.stringToHclTerraform(struct!.emailSubject),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        sms_message: {
            value: cdktn.stringToHclTerraform(struct!.smsMessage),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolAdminCreateUserConfigPropertyToTerraform(struct?: CcUserPool.AdminCreateUserConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        allow_admin_create_user_only: cdktn.booleanToTerraform(struct!.allowAdminCreateUserOnly),
        invite_message_template: ccUserPoolInviteMessageTemplatePropertyToTerraform(struct!.inviteMessageTemplate),
        unused_account_validity_days: cdktn.numberToTerraform(struct!.unusedAccountValidityDays),
    }
}


export function ccUserPoolAdminCreateUserConfigPropertyToHclTerraform(struct?: CcUserPool.AdminCreateUserConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        allow_admin_create_user_only: {
            value: cdktn.booleanToHclTerraform(struct!.allowAdminCreateUserOnly),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        invite_message_template: {
            value: ccUserPoolInviteMessageTemplatePropertyToHclTerraform(struct!.inviteMessageTemplate),
            isBlock: true,
            type: "struct",
            storageClassType: "InviteMessageTemplateProperty",
        },
        unused_account_validity_days: {
            value: cdktn.numberToHclTerraform(struct!.unusedAccountValidityDays),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolDeviceConfigurationPropertyToTerraform(struct?: CcUserPool.DeviceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        challenge_required_on_new_device: cdktn.booleanToTerraform(struct!.challengeRequiredOnNewDevice),
        device_only_remembered_on_user_prompt: cdktn.booleanToTerraform(struct!.deviceOnlyRememberedOnUserPrompt),
    }
}


export function ccUserPoolDeviceConfigurationPropertyToHclTerraform(struct?: CcUserPool.DeviceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        challenge_required_on_new_device: {
            value: cdktn.booleanToHclTerraform(struct!.challengeRequiredOnNewDevice),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        device_only_remembered_on_user_prompt: {
            value: cdktn.booleanToHclTerraform(struct!.deviceOnlyRememberedOnUserPrompt),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolEmailConfigurationPropertyToTerraform(struct?: CcUserPool.EmailConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        configuration_set: cdktn.stringToTerraform(struct!.configurationSet),
        email_sending_account: cdktn.stringToTerraform(struct!.emailSendingAccount),
        from: cdktn.stringToTerraform(struct!.from),
        reply_to_email_address: cdktn.stringToTerraform(struct!.replyToEmailAddress),
        source_arn: cdktn.stringToTerraform(struct!.sourceArn),
    }
}


export function ccUserPoolEmailConfigurationPropertyToHclTerraform(struct?: CcUserPool.EmailConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        configuration_set: {
            value: cdktn.stringToHclTerraform(struct!.configurationSet),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        email_sending_account: {
            value: cdktn.stringToHclTerraform(struct!.emailSendingAccount),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        from: {
            value: cdktn.stringToHclTerraform(struct!.from),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        reply_to_email_address: {
            value: cdktn.stringToHclTerraform(struct!.replyToEmailAddress),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        source_arn: {
            value: cdktn.stringToHclTerraform(struct!.sourceArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolIssuerConfigurationPropertyToTerraform(struct?: CcUserPool.IssuerConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        type: cdktn.stringToTerraform(struct!.type),
    }
}


export function ccUserPoolIssuerConfigurationPropertyToHclTerraform(struct?: CcUserPool.IssuerConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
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


export function ccUserPoolKeyConfigurationPropertyToTerraform(struct?: CcUserPool.KeyConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key_type: cdktn.stringToTerraform(struct!.keyType),
        kms_key_arn: cdktn.stringToTerraform(struct!.kmsKeyArn),
    }
}


export function ccUserPoolKeyConfigurationPropertyToHclTerraform(struct?: CcUserPool.KeyConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        key_type: {
            value: cdktn.stringToHclTerraform(struct!.keyType),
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
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolCustomEmailSenderPropertyToTerraform(struct?: CcUserPool.CustomEmailSenderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        lambda_arn: cdktn.stringToTerraform(struct!.lambdaArn),
        lambda_version: cdktn.stringToTerraform(struct!.lambdaVersion),
    }
}


export function ccUserPoolCustomEmailSenderPropertyToHclTerraform(struct?: CcUserPool.CustomEmailSenderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        lambda_arn: {
            value: cdktn.stringToHclTerraform(struct!.lambdaArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        lambda_version: {
            value: cdktn.stringToHclTerraform(struct!.lambdaVersion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolCustomSMSSenderPropertyToTerraform(struct?: CcUserPool.CustomSMSSenderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        lambda_arn: cdktn.stringToTerraform(struct!.lambdaArn),
        lambda_version: cdktn.stringToTerraform(struct!.lambdaVersion),
    }
}


export function ccUserPoolCustomSMSSenderPropertyToHclTerraform(struct?: CcUserPool.CustomSMSSenderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        lambda_arn: {
            value: cdktn.stringToHclTerraform(struct!.lambdaArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        lambda_version: {
            value: cdktn.stringToHclTerraform(struct!.lambdaVersion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolInboundFederationPropertyToTerraform(struct?: CcUserPool.InboundFederationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        lambda_arn: cdktn.stringToTerraform(struct!.lambdaArn),
        lambda_version: cdktn.stringToTerraform(struct!.lambdaVersion),
    }
}


export function ccUserPoolInboundFederationPropertyToHclTerraform(struct?: CcUserPool.InboundFederationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        lambda_arn: {
            value: cdktn.stringToHclTerraform(struct!.lambdaArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        lambda_version: {
            value: cdktn.stringToHclTerraform(struct!.lambdaVersion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolPreTokenGenerationConfigPropertyToTerraform(struct?: CcUserPool.PreTokenGenerationConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        lambda_arn: cdktn.stringToTerraform(struct!.lambdaArn),
        lambda_version: cdktn.stringToTerraform(struct!.lambdaVersion),
    }
}


export function ccUserPoolPreTokenGenerationConfigPropertyToHclTerraform(struct?: CcUserPool.PreTokenGenerationConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        lambda_arn: {
            value: cdktn.stringToHclTerraform(struct!.lambdaArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        lambda_version: {
            value: cdktn.stringToHclTerraform(struct!.lambdaVersion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolLambdaConfigPropertyToTerraform(struct?: CcUserPool.LambdaConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        create_auth_challenge: cdktn.stringToTerraform(struct!.createAuthChallenge),
        custom_email_sender: ccUserPoolCustomEmailSenderPropertyToTerraform(struct!.customEmailSender),
        custom_message: cdktn.stringToTerraform(struct!.customMessage),
        custom_sms_sender: ccUserPoolCustomSMSSenderPropertyToTerraform(struct!.customSmsSender),
        define_auth_challenge: cdktn.stringToTerraform(struct!.defineAuthChallenge),
        inbound_federation: ccUserPoolInboundFederationPropertyToTerraform(struct!.inboundFederation),
        kms_key_id: cdktn.stringToTerraform(struct!.kmsKeyId),
        post_authentication: cdktn.stringToTerraform(struct!.postAuthentication),
        post_confirmation: cdktn.stringToTerraform(struct!.postConfirmation),
        pre_authentication: cdktn.stringToTerraform(struct!.preAuthentication),
        pre_sign_up: cdktn.stringToTerraform(struct!.preSignUp),
        pre_token_generation: cdktn.stringToTerraform(struct!.preTokenGeneration),
        pre_token_generation_config: ccUserPoolPreTokenGenerationConfigPropertyToTerraform(struct!.preTokenGenerationConfig),
        user_migration: cdktn.stringToTerraform(struct!.userMigration),
        verify_auth_challenge_response: cdktn.stringToTerraform(struct!.verifyAuthChallengeResponse),
    }
}


export function ccUserPoolLambdaConfigPropertyToHclTerraform(struct?: CcUserPool.LambdaConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        create_auth_challenge: {
            value: cdktn.stringToHclTerraform(struct!.createAuthChallenge),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        custom_email_sender: {
            value: ccUserPoolCustomEmailSenderPropertyToHclTerraform(struct!.customEmailSender),
            isBlock: true,
            type: "struct",
            storageClassType: "CustomEmailSenderProperty",
        },
        custom_message: {
            value: cdktn.stringToHclTerraform(struct!.customMessage),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        custom_sms_sender: {
            value: ccUserPoolCustomSMSSenderPropertyToHclTerraform(struct!.customSmsSender),
            isBlock: true,
            type: "struct",
            storageClassType: "CustomSMSSenderProperty",
        },
        define_auth_challenge: {
            value: cdktn.stringToHclTerraform(struct!.defineAuthChallenge),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        inbound_federation: {
            value: ccUserPoolInboundFederationPropertyToHclTerraform(struct!.inboundFederation),
            isBlock: true,
            type: "struct",
            storageClassType: "InboundFederationProperty",
        },
        kms_key_id: {
            value: cdktn.stringToHclTerraform(struct!.kmsKeyId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        post_authentication: {
            value: cdktn.stringToHclTerraform(struct!.postAuthentication),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        post_confirmation: {
            value: cdktn.stringToHclTerraform(struct!.postConfirmation),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        pre_authentication: {
            value: cdktn.stringToHclTerraform(struct!.preAuthentication),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        pre_sign_up: {
            value: cdktn.stringToHclTerraform(struct!.preSignUp),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        pre_token_generation: {
            value: cdktn.stringToHclTerraform(struct!.preTokenGeneration),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        pre_token_generation_config: {
            value: ccUserPoolPreTokenGenerationConfigPropertyToHclTerraform(struct!.preTokenGenerationConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "PreTokenGenerationConfigProperty",
        },
        user_migration: {
            value: cdktn.stringToHclTerraform(struct!.userMigration),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        verify_auth_challenge_response: {
            value: cdktn.stringToHclTerraform(struct!.verifyAuthChallengeResponse),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolPasswordPolicyPropertyToTerraform(struct?: CcUserPool.PasswordPolicyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        minimum_length: cdktn.numberToTerraform(struct!.minimumLength),
        password_history_size: cdktn.numberToTerraform(struct!.passwordHistorySize),
        require_lowercase: cdktn.booleanToTerraform(struct!.requireLowercase),
        require_numbers: cdktn.booleanToTerraform(struct!.requireNumbers),
        require_symbols: cdktn.booleanToTerraform(struct!.requireSymbols),
        require_uppercase: cdktn.booleanToTerraform(struct!.requireUppercase),
        temporary_password_validity_days: cdktn.numberToTerraform(struct!.temporaryPasswordValidityDays),
    }
}


export function ccUserPoolPasswordPolicyPropertyToHclTerraform(struct?: CcUserPool.PasswordPolicyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        minimum_length: {
            value: cdktn.numberToHclTerraform(struct!.minimumLength),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        password_history_size: {
            value: cdktn.numberToHclTerraform(struct!.passwordHistorySize),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        require_lowercase: {
            value: cdktn.booleanToHclTerraform(struct!.requireLowercase),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        require_numbers: {
            value: cdktn.booleanToHclTerraform(struct!.requireNumbers),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        require_symbols: {
            value: cdktn.booleanToHclTerraform(struct!.requireSymbols),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        require_uppercase: {
            value: cdktn.booleanToHclTerraform(struct!.requireUppercase),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        temporary_password_validity_days: {
            value: cdktn.numberToHclTerraform(struct!.temporaryPasswordValidityDays),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolSignInPolicyPropertyToTerraform(struct?: CcUserPool.SignInPolicyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        allowed_first_auth_factors: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.allowedFirstAuthFactors),
    }
}


export function ccUserPoolSignInPolicyPropertyToHclTerraform(struct?: CcUserPool.SignInPolicyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        allowed_first_auth_factors: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.allowedFirstAuthFactors),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolPoliciesPropertyToTerraform(struct?: CcUserPool.PoliciesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        password_policy: ccUserPoolPasswordPolicyPropertyToTerraform(struct!.passwordPolicy),
        sign_in_policy: ccUserPoolSignInPolicyPropertyToTerraform(struct!.signInPolicy),
    }
}


export function ccUserPoolPoliciesPropertyToHclTerraform(struct?: CcUserPool.PoliciesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        password_policy: {
            value: ccUserPoolPasswordPolicyPropertyToHclTerraform(struct!.passwordPolicy),
            isBlock: true,
            type: "struct",
            storageClassType: "PasswordPolicyProperty",
        },
        sign_in_policy: {
            value: ccUserPoolSignInPolicyPropertyToHclTerraform(struct!.signInPolicy),
            isBlock: true,
            type: "struct",
            storageClassType: "SignInPolicyProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolNumberAttributeConstraintsPropertyToTerraform(struct?: CcUserPool.NumberAttributeConstraintsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        max_value: cdktn.stringToTerraform(struct!.maxValue),
        min_value: cdktn.stringToTerraform(struct!.minValue),
    }
}


export function ccUserPoolNumberAttributeConstraintsPropertyToHclTerraform(struct?: CcUserPool.NumberAttributeConstraintsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        max_value: {
            value: cdktn.stringToHclTerraform(struct!.maxValue),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        min_value: {
            value: cdktn.stringToHclTerraform(struct!.minValue),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolStringAttributeConstraintsPropertyToTerraform(struct?: CcUserPool.StringAttributeConstraintsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        max_length: cdktn.stringToTerraform(struct!.maxLength),
        min_length: cdktn.stringToTerraform(struct!.minLength),
    }
}


export function ccUserPoolStringAttributeConstraintsPropertyToHclTerraform(struct?: CcUserPool.StringAttributeConstraintsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        max_length: {
            value: cdktn.stringToHclTerraform(struct!.maxLength),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        min_length: {
            value: cdktn.stringToHclTerraform(struct!.minLength),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolSchemaAttributePropertyToTerraform(struct?: CcUserPool.SchemaAttributeProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        attribute_data_type: cdktn.stringToTerraform(struct!.attributeDataType),
        developer_only_attribute: cdktn.booleanToTerraform(struct!.developerOnlyAttribute),
        mutable: cdktn.booleanToTerraform(struct!.mutable),
        name: cdktn.stringToTerraform(struct!.name),
        number_attribute_constraints: ccUserPoolNumberAttributeConstraintsPropertyToTerraform(struct!.numberAttributeConstraints),
        required: cdktn.booleanToTerraform(struct!.required),
        string_attribute_constraints: ccUserPoolStringAttributeConstraintsPropertyToTerraform(struct!.stringAttributeConstraints),
    }
}


export function ccUserPoolSchemaAttributePropertyToHclTerraform(struct?: CcUserPool.SchemaAttributeProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        attribute_data_type: {
            value: cdktn.stringToHclTerraform(struct!.attributeDataType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        developer_only_attribute: {
            value: cdktn.booleanToHclTerraform(struct!.developerOnlyAttribute),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        mutable: {
            value: cdktn.booleanToHclTerraform(struct!.mutable),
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
        number_attribute_constraints: {
            value: ccUserPoolNumberAttributeConstraintsPropertyToHclTerraform(struct!.numberAttributeConstraints),
            isBlock: true,
            type: "struct",
            storageClassType: "NumberAttributeConstraintsProperty",
        },
        required: {
            value: cdktn.booleanToHclTerraform(struct!.required),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        string_attribute_constraints: {
            value: ccUserPoolStringAttributeConstraintsPropertyToHclTerraform(struct!.stringAttributeConstraints),
            isBlock: true,
            type: "struct",
            storageClassType: "StringAttributeConstraintsProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolEumsSmsConfigurationPropertyToTerraform(struct?: CcUserPool.EumsSmsConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        caller_arn: cdktn.stringToTerraform(struct!.callerArn),
        configuration_set_name: cdktn.stringToTerraform(struct!.configurationSetName),
        external_id: cdktn.stringToTerraform(struct!.externalId),
        in_entity_id: cdktn.stringToTerraform(struct!.inEntityId),
        in_template_id: cdktn.stringToTerraform(struct!.inTemplateId),
        origination_identity: cdktn.stringToTerraform(struct!.originationIdentity),
        region: cdktn.stringToTerraform(struct!.region),
    }
}


export function ccUserPoolEumsSmsConfigurationPropertyToHclTerraform(struct?: CcUserPool.EumsSmsConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        caller_arn: {
            value: cdktn.stringToHclTerraform(struct!.callerArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        configuration_set_name: {
            value: cdktn.stringToHclTerraform(struct!.configurationSetName),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        external_id: {
            value: cdktn.stringToHclTerraform(struct!.externalId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        in_entity_id: {
            value: cdktn.stringToHclTerraform(struct!.inEntityId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        in_template_id: {
            value: cdktn.stringToHclTerraform(struct!.inTemplateId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        origination_identity: {
            value: cdktn.stringToHclTerraform(struct!.originationIdentity),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        region: {
            value: cdktn.stringToHclTerraform(struct!.region),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolSmsConfigurationPropertyToTerraform(struct?: CcUserPool.SmsConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        eums_sms: ccUserPoolEumsSmsConfigurationPropertyToTerraform(struct!.eumsSms),
        external_id: cdktn.stringToTerraform(struct!.externalId),
        sns_caller_arn: cdktn.stringToTerraform(struct!.snsCallerArn),
        sns_region: cdktn.stringToTerraform(struct!.snsRegion),
    }
}


export function ccUserPoolSmsConfigurationPropertyToHclTerraform(struct?: CcUserPool.SmsConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        eums_sms: {
            value: ccUserPoolEumsSmsConfigurationPropertyToHclTerraform(struct!.eumsSms),
            isBlock: true,
            type: "struct",
            storageClassType: "EumsSmsConfigurationProperty",
        },
        external_id: {
            value: cdktn.stringToHclTerraform(struct!.externalId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        sns_caller_arn: {
            value: cdktn.stringToHclTerraform(struct!.snsCallerArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        sns_region: {
            value: cdktn.stringToHclTerraform(struct!.snsRegion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolUserAttributeUpdateSettingsPropertyToTerraform(struct?: CcUserPool.UserAttributeUpdateSettingsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        attributes_require_verification_before_update: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.attributesRequireVerificationBeforeUpdate),
    }
}


export function ccUserPoolUserAttributeUpdateSettingsPropertyToHclTerraform(struct?: CcUserPool.UserAttributeUpdateSettingsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        attributes_require_verification_before_update: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.attributesRequireVerificationBeforeUpdate),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolAdvancedSecurityAdditionalFlowsPropertyToTerraform(struct?: CcUserPool.AdvancedSecurityAdditionalFlowsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        custom_auth_mode: cdktn.stringToTerraform(struct!.customAuthMode),
    }
}


export function ccUserPoolAdvancedSecurityAdditionalFlowsPropertyToHclTerraform(struct?: CcUserPool.AdvancedSecurityAdditionalFlowsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        custom_auth_mode: {
            value: cdktn.stringToHclTerraform(struct!.customAuthMode),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolUserPoolAddOnsPropertyToTerraform(struct?: CcUserPool.UserPoolAddOnsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        advanced_security_additional_flows: ccUserPoolAdvancedSecurityAdditionalFlowsPropertyToTerraform(struct!.advancedSecurityAdditionalFlows),
        advanced_security_mode: cdktn.stringToTerraform(struct!.advancedSecurityMode),
    }
}


export function ccUserPoolUserPoolAddOnsPropertyToHclTerraform(struct?: CcUserPool.UserPoolAddOnsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        advanced_security_additional_flows: {
            value: ccUserPoolAdvancedSecurityAdditionalFlowsPropertyToHclTerraform(struct!.advancedSecurityAdditionalFlows),
            isBlock: true,
            type: "struct",
            storageClassType: "AdvancedSecurityAdditionalFlowsProperty",
        },
        advanced_security_mode: {
            value: cdktn.stringToHclTerraform(struct!.advancedSecurityMode),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolUsernameConfigurationPropertyToTerraform(struct?: CcUserPool.UsernameConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        case_sensitive: cdktn.booleanToTerraform(struct!.caseSensitive),
    }
}


export function ccUserPoolUsernameConfigurationPropertyToHclTerraform(struct?: CcUserPool.UsernameConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        case_sensitive: {
            value: cdktn.booleanToHclTerraform(struct!.caseSensitive),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccUserPoolVerificationMessageTemplatePropertyToTerraform(struct?: CcUserPool.VerificationMessageTemplateProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        default_email_option: cdktn.stringToTerraform(struct!.defaultEmailOption),
        email_message: cdktn.stringToTerraform(struct!.emailMessage),
        email_message_by_link: cdktn.stringToTerraform(struct!.emailMessageByLink),
        email_subject: cdktn.stringToTerraform(struct!.emailSubject),
        email_subject_by_link: cdktn.stringToTerraform(struct!.emailSubjectByLink),
        sms_message: cdktn.stringToTerraform(struct!.smsMessage),
    }
}


export function ccUserPoolVerificationMessageTemplatePropertyToHclTerraform(struct?: CcUserPool.VerificationMessageTemplateProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        default_email_option: {
            value: cdktn.stringToHclTerraform(struct!.defaultEmailOption),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        email_message: {
            value: cdktn.stringToHclTerraform(struct!.emailMessage),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        email_message_by_link: {
            value: cdktn.stringToHclTerraform(struct!.emailMessageByLink),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        email_subject: {
            value: cdktn.stringToHclTerraform(struct!.emailSubject),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        email_subject_by_link: {
            value: cdktn.stringToHclTerraform(struct!.emailSubjectByLink),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        sms_message: {
            value: cdktn.stringToHclTerraform(struct!.smsMessage),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export namespace CcUserPool {
export interface RecoveryOptionProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#name CcUserPool#name}
    */
    readonly name?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#priority CcUserPool#priority}
    */
    readonly priority?: number;
}
export class RecoveryOptionPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): RecoveryOptionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._name !== undefined) {
            hasAnyValues = true;
            internalValueResult.name = this._name;
        }
        if (this._priority !== undefined) {
            hasAnyValues = true;
            internalValueResult.priority = this._priority;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RecoveryOptionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._name = undefined;
            this._priority = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._name = value.name;
            this._priority = value.priority;
        }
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

    // priority - computed: true, optional: true, required: false
    private _priority?: number; 
    public get priority() {
        return this.getNumberAttribute('priority');
    }
    public set priority(value: number) {
        this._priority = value;
    }
    public resetPriority() {
        this._priority = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get priorityInput() {
        return this._priority;
    }
}

export class RecoveryOptionPropertyList extends cdktn.ComplexList {
    public internalValue? : RecoveryOptionProperty[] | cdktn.IResolvable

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
    public get(index: number): RecoveryOptionPropertyOutputReference {
        return new RecoveryOptionPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface AccountRecoverySettingProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#recovery_mechanisms CcUserPool#recovery_mechanisms}
    */
    readonly recoveryMechanisms?: RecoveryOptionProperty[] | cdktn.IResolvable;
}
export class AccountRecoverySettingPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AccountRecoverySettingProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._recoveryMechanisms?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.recoveryMechanisms = this._recoveryMechanisms?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AccountRecoverySettingProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._recoveryMechanisms.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._recoveryMechanisms.internalValue = value.recoveryMechanisms;
        }
    }

    // recovery_mechanisms - computed: true, optional: true, required: false
    private _recoveryMechanisms = new RecoveryOptionPropertyList(this, "recovery_mechanisms", false);
    public get recoveryMechanisms() {
        return this._recoveryMechanisms;
    }
    public putRecoveryMechanisms(value: RecoveryOptionProperty[] | cdktn.IResolvable) {
        this._recoveryMechanisms.internalValue = value;
    }
    public resetRecoveryMechanisms() {
        this._recoveryMechanisms.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get recoveryMechanismsInput() {
        return this._recoveryMechanisms.internalValue;
    }
}
export interface InviteMessageTemplateProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#email_message CcUserPool#email_message}
    */
    readonly emailMessage?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#email_subject CcUserPool#email_subject}
    */
    readonly emailSubject?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#sms_message CcUserPool#sms_message}
    */
    readonly smsMessage?: string;
}
export class InviteMessageTemplatePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InviteMessageTemplateProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._emailMessage !== undefined) {
            hasAnyValues = true;
            internalValueResult.emailMessage = this._emailMessage;
        }
        if (this._emailSubject !== undefined) {
            hasAnyValues = true;
            internalValueResult.emailSubject = this._emailSubject;
        }
        if (this._smsMessage !== undefined) {
            hasAnyValues = true;
            internalValueResult.smsMessage = this._smsMessage;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InviteMessageTemplateProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._emailMessage = undefined;
            this._emailSubject = undefined;
            this._smsMessage = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._emailMessage = value.emailMessage;
            this._emailSubject = value.emailSubject;
            this._smsMessage = value.smsMessage;
        }
    }

    // email_message - computed: true, optional: true, required: false
    private _emailMessage?: string; 
    public get emailMessage() {
        return this.getStringAttribute('email_message');
    }
    public set emailMessage(value: string) {
        this._emailMessage = value;
    }
    public resetEmailMessage() {
        this._emailMessage = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get emailMessageInput() {
        return this._emailMessage;
    }

    // email_subject - computed: true, optional: true, required: false
    private _emailSubject?: string; 
    public get emailSubject() {
        return this.getStringAttribute('email_subject');
    }
    public set emailSubject(value: string) {
        this._emailSubject = value;
    }
    public resetEmailSubject() {
        this._emailSubject = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get emailSubjectInput() {
        return this._emailSubject;
    }

    // sms_message - computed: true, optional: true, required: false
    private _smsMessage?: string; 
    public get smsMessage() {
        return this.getStringAttribute('sms_message');
    }
    public set smsMessage(value: string) {
        this._smsMessage = value;
    }
    public resetSmsMessage() {
        this._smsMessage = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get smsMessageInput() {
        return this._smsMessage;
    }
}
export interface AdminCreateUserConfigProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#allow_admin_create_user_only CcUserPool#allow_admin_create_user_only}
    */
    readonly allowAdminCreateUserOnly?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#invite_message_template CcUserPool#invite_message_template}
    */
    readonly inviteMessageTemplate?: InviteMessageTemplateProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#unused_account_validity_days CcUserPool#unused_account_validity_days}
    */
    readonly unusedAccountValidityDays?: number;
}
export class AdminCreateUserConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AdminCreateUserConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._allowAdminCreateUserOnly !== undefined) {
            hasAnyValues = true;
            internalValueResult.allowAdminCreateUserOnly = this._allowAdminCreateUserOnly;
        }
        if (this._inviteMessageTemplate?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.inviteMessageTemplate = this._inviteMessageTemplate?.internalValue;
        }
        if (this._unusedAccountValidityDays !== undefined) {
            hasAnyValues = true;
            internalValueResult.unusedAccountValidityDays = this._unusedAccountValidityDays;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AdminCreateUserConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._allowAdminCreateUserOnly = undefined;
            this._inviteMessageTemplate.internalValue = undefined;
            this._unusedAccountValidityDays = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._allowAdminCreateUserOnly = value.allowAdminCreateUserOnly;
            this._inviteMessageTemplate.internalValue = value.inviteMessageTemplate;
            this._unusedAccountValidityDays = value.unusedAccountValidityDays;
        }
    }

    // allow_admin_create_user_only - computed: true, optional: true, required: false
    private _allowAdminCreateUserOnly?: boolean | cdktn.IResolvable; 
    public get allowAdminCreateUserOnly() {
        return this.getBooleanAttribute('allow_admin_create_user_only');
    }
    public set allowAdminCreateUserOnly(value: boolean | cdktn.IResolvable) {
        this._allowAdminCreateUserOnly = value;
    }
    public resetAllowAdminCreateUserOnly() {
        this._allowAdminCreateUserOnly = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get allowAdminCreateUserOnlyInput() {
        return this._allowAdminCreateUserOnly;
    }

    // invite_message_template - computed: true, optional: true, required: false
    private _inviteMessageTemplate = new InviteMessageTemplatePropertyOutputReference(this, "invite_message_template");
    public get inviteMessageTemplate() {
        return this._inviteMessageTemplate;
    }
    public putInviteMessageTemplate(value: InviteMessageTemplateProperty) {
        this._inviteMessageTemplate.internalValue = value;
    }
    public resetInviteMessageTemplate() {
        this._inviteMessageTemplate.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get inviteMessageTemplateInput() {
        return this._inviteMessageTemplate.internalValue;
    }

    // unused_account_validity_days - computed: true, optional: true, required: false
    private _unusedAccountValidityDays?: number; 
    public get unusedAccountValidityDays() {
        return this.getNumberAttribute('unused_account_validity_days');
    }
    public set unusedAccountValidityDays(value: number) {
        this._unusedAccountValidityDays = value;
    }
    public resetUnusedAccountValidityDays() {
        this._unusedAccountValidityDays = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get unusedAccountValidityDaysInput() {
        return this._unusedAccountValidityDays;
    }
}
export interface DeviceConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#challenge_required_on_new_device CcUserPool#challenge_required_on_new_device}
    */
    readonly challengeRequiredOnNewDevice?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#device_only_remembered_on_user_prompt CcUserPool#device_only_remembered_on_user_prompt}
    */
    readonly deviceOnlyRememberedOnUserPrompt?: boolean | cdktn.IResolvable;
}
export class DeviceConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DeviceConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._challengeRequiredOnNewDevice !== undefined) {
            hasAnyValues = true;
            internalValueResult.challengeRequiredOnNewDevice = this._challengeRequiredOnNewDevice;
        }
        if (this._deviceOnlyRememberedOnUserPrompt !== undefined) {
            hasAnyValues = true;
            internalValueResult.deviceOnlyRememberedOnUserPrompt = this._deviceOnlyRememberedOnUserPrompt;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DeviceConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._challengeRequiredOnNewDevice = undefined;
            this._deviceOnlyRememberedOnUserPrompt = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._challengeRequiredOnNewDevice = value.challengeRequiredOnNewDevice;
            this._deviceOnlyRememberedOnUserPrompt = value.deviceOnlyRememberedOnUserPrompt;
        }
    }

    // challenge_required_on_new_device - computed: true, optional: true, required: false
    private _challengeRequiredOnNewDevice?: boolean | cdktn.IResolvable; 
    public get challengeRequiredOnNewDevice() {
        return this.getBooleanAttribute('challenge_required_on_new_device');
    }
    public set challengeRequiredOnNewDevice(value: boolean | cdktn.IResolvable) {
        this._challengeRequiredOnNewDevice = value;
    }
    public resetChallengeRequiredOnNewDevice() {
        this._challengeRequiredOnNewDevice = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get challengeRequiredOnNewDeviceInput() {
        return this._challengeRequiredOnNewDevice;
    }

    // device_only_remembered_on_user_prompt - computed: true, optional: true, required: false
    private _deviceOnlyRememberedOnUserPrompt?: boolean | cdktn.IResolvable; 
    public get deviceOnlyRememberedOnUserPrompt() {
        return this.getBooleanAttribute('device_only_remembered_on_user_prompt');
    }
    public set deviceOnlyRememberedOnUserPrompt(value: boolean | cdktn.IResolvable) {
        this._deviceOnlyRememberedOnUserPrompt = value;
    }
    public resetDeviceOnlyRememberedOnUserPrompt() {
        this._deviceOnlyRememberedOnUserPrompt = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get deviceOnlyRememberedOnUserPromptInput() {
        return this._deviceOnlyRememberedOnUserPrompt;
    }
}
export interface EmailConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#configuration_set CcUserPool#configuration_set}
    */
    readonly configurationSet?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#email_sending_account CcUserPool#email_sending_account}
    */
    readonly emailSendingAccount?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#from CcUserPool#from}
    */
    readonly from?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#reply_to_email_address CcUserPool#reply_to_email_address}
    */
    readonly replyToEmailAddress?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#source_arn CcUserPool#source_arn}
    */
    readonly sourceArn?: string;
}
export class EmailConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): EmailConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._configurationSet !== undefined) {
            hasAnyValues = true;
            internalValueResult.configurationSet = this._configurationSet;
        }
        if (this._emailSendingAccount !== undefined) {
            hasAnyValues = true;
            internalValueResult.emailSendingAccount = this._emailSendingAccount;
        }
        if (this._from !== undefined) {
            hasAnyValues = true;
            internalValueResult.from = this._from;
        }
        if (this._replyToEmailAddress !== undefined) {
            hasAnyValues = true;
            internalValueResult.replyToEmailAddress = this._replyToEmailAddress;
        }
        if (this._sourceArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.sourceArn = this._sourceArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: EmailConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._configurationSet = undefined;
            this._emailSendingAccount = undefined;
            this._from = undefined;
            this._replyToEmailAddress = undefined;
            this._sourceArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._configurationSet = value.configurationSet;
            this._emailSendingAccount = value.emailSendingAccount;
            this._from = value.from;
            this._replyToEmailAddress = value.replyToEmailAddress;
            this._sourceArn = value.sourceArn;
        }
    }

    // configuration_set - computed: true, optional: true, required: false
    private _configurationSet?: string; 
    public get configurationSet() {
        return this.getStringAttribute('configuration_set');
    }
    public set configurationSet(value: string) {
        this._configurationSet = value;
    }
    public resetConfigurationSet() {
        this._configurationSet = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get configurationSetInput() {
        return this._configurationSet;
    }

    // email_sending_account - computed: true, optional: true, required: false
    private _emailSendingAccount?: string; 
    public get emailSendingAccount() {
        return this.getStringAttribute('email_sending_account');
    }
    public set emailSendingAccount(value: string) {
        this._emailSendingAccount = value;
    }
    public resetEmailSendingAccount() {
        this._emailSendingAccount = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get emailSendingAccountInput() {
        return this._emailSendingAccount;
    }

    // from - computed: true, optional: true, required: false
    private _from?: string; 
    public get from() {
        return this.getStringAttribute('from');
    }
    public set from(value: string) {
        this._from = value;
    }
    public resetFrom() {
        this._from = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get fromInput() {
        return this._from;
    }

    // reply_to_email_address - computed: true, optional: true, required: false
    private _replyToEmailAddress?: string; 
    public get replyToEmailAddress() {
        return this.getStringAttribute('reply_to_email_address');
    }
    public set replyToEmailAddress(value: string) {
        this._replyToEmailAddress = value;
    }
    public resetReplyToEmailAddress() {
        this._replyToEmailAddress = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get replyToEmailAddressInput() {
        return this._replyToEmailAddress;
    }

    // source_arn - computed: true, optional: true, required: false
    private _sourceArn?: string; 
    public get sourceArn() {
        return this.getStringAttribute('source_arn');
    }
    public set sourceArn(value: string) {
        this._sourceArn = value;
    }
    public resetSourceArn() {
        this._sourceArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceArnInput() {
        return this._sourceArn;
    }
}
export interface IssuerConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#type CcUserPool#type}
    */
    readonly type?: string;
}
export class IssuerConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): IssuerConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._type !== undefined) {
            hasAnyValues = true;
            internalValueResult.type = this._type;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: IssuerConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._type = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._type = value.type;
        }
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
export interface KeyConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#key_type CcUserPool#key_type}
    */
    readonly keyType?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#kms_key_arn CcUserPool#kms_key_arn}
    */
    readonly kmsKeyArn?: string;
}
export class KeyConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): KeyConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._keyType !== undefined) {
            hasAnyValues = true;
            internalValueResult.keyType = this._keyType;
        }
        if (this._kmsKeyArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.kmsKeyArn = this._kmsKeyArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: KeyConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._keyType = undefined;
            this._kmsKeyArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._keyType = value.keyType;
            this._kmsKeyArn = value.kmsKeyArn;
        }
    }

    // key_type - computed: true, optional: true, required: false
    private _keyType?: string; 
    public get keyType() {
        return this.getStringAttribute('key_type');
    }
    public set keyType(value: string) {
        this._keyType = value;
    }
    public resetKeyType() {
        this._keyType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get keyTypeInput() {
        return this._keyType;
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
}
export interface CustomEmailSenderProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#lambda_arn CcUserPool#lambda_arn}
    */
    readonly lambdaArn?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#lambda_version CcUserPool#lambda_version}
    */
    readonly lambdaVersion?: string;
}
export class CustomEmailSenderPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): CustomEmailSenderProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._lambdaArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.lambdaArn = this._lambdaArn;
        }
        if (this._lambdaVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.lambdaVersion = this._lambdaVersion;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CustomEmailSenderProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._lambdaArn = undefined;
            this._lambdaVersion = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._lambdaArn = value.lambdaArn;
            this._lambdaVersion = value.lambdaVersion;
        }
    }

    // lambda_arn - computed: true, optional: true, required: false
    private _lambdaArn?: string; 
    public get lambdaArn() {
        return this.getStringAttribute('lambda_arn');
    }
    public set lambdaArn(value: string) {
        this._lambdaArn = value;
    }
    public resetLambdaArn() {
        this._lambdaArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lambdaArnInput() {
        return this._lambdaArn;
    }

    // lambda_version - computed: true, optional: true, required: false
    private _lambdaVersion?: string; 
    public get lambdaVersion() {
        return this.getStringAttribute('lambda_version');
    }
    public set lambdaVersion(value: string) {
        this._lambdaVersion = value;
    }
    public resetLambdaVersion() {
        this._lambdaVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lambdaVersionInput() {
        return this._lambdaVersion;
    }
}
export interface CustomSMSSenderProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#lambda_arn CcUserPool#lambda_arn}
    */
    readonly lambdaArn?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#lambda_version CcUserPool#lambda_version}
    */
    readonly lambdaVersion?: string;
}
export class CustomSMSSenderPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): CustomSMSSenderProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._lambdaArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.lambdaArn = this._lambdaArn;
        }
        if (this._lambdaVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.lambdaVersion = this._lambdaVersion;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CustomSMSSenderProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._lambdaArn = undefined;
            this._lambdaVersion = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._lambdaArn = value.lambdaArn;
            this._lambdaVersion = value.lambdaVersion;
        }
    }

    // lambda_arn - computed: true, optional: true, required: false
    private _lambdaArn?: string; 
    public get lambdaArn() {
        return this.getStringAttribute('lambda_arn');
    }
    public set lambdaArn(value: string) {
        this._lambdaArn = value;
    }
    public resetLambdaArn() {
        this._lambdaArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lambdaArnInput() {
        return this._lambdaArn;
    }

    // lambda_version - computed: true, optional: true, required: false
    private _lambdaVersion?: string; 
    public get lambdaVersion() {
        return this.getStringAttribute('lambda_version');
    }
    public set lambdaVersion(value: string) {
        this._lambdaVersion = value;
    }
    public resetLambdaVersion() {
        this._lambdaVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lambdaVersionInput() {
        return this._lambdaVersion;
    }
}
export interface InboundFederationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#lambda_arn CcUserPool#lambda_arn}
    */
    readonly lambdaArn?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#lambda_version CcUserPool#lambda_version}
    */
    readonly lambdaVersion?: string;
}
export class InboundFederationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InboundFederationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._lambdaArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.lambdaArn = this._lambdaArn;
        }
        if (this._lambdaVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.lambdaVersion = this._lambdaVersion;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InboundFederationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._lambdaArn = undefined;
            this._lambdaVersion = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._lambdaArn = value.lambdaArn;
            this._lambdaVersion = value.lambdaVersion;
        }
    }

    // lambda_arn - computed: true, optional: true, required: false
    private _lambdaArn?: string; 
    public get lambdaArn() {
        return this.getStringAttribute('lambda_arn');
    }
    public set lambdaArn(value: string) {
        this._lambdaArn = value;
    }
    public resetLambdaArn() {
        this._lambdaArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lambdaArnInput() {
        return this._lambdaArn;
    }

    // lambda_version - computed: true, optional: true, required: false
    private _lambdaVersion?: string; 
    public get lambdaVersion() {
        return this.getStringAttribute('lambda_version');
    }
    public set lambdaVersion(value: string) {
        this._lambdaVersion = value;
    }
    public resetLambdaVersion() {
        this._lambdaVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lambdaVersionInput() {
        return this._lambdaVersion;
    }
}
export interface PreTokenGenerationConfigProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#lambda_arn CcUserPool#lambda_arn}
    */
    readonly lambdaArn?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#lambda_version CcUserPool#lambda_version}
    */
    readonly lambdaVersion?: string;
}
export class PreTokenGenerationConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PreTokenGenerationConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._lambdaArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.lambdaArn = this._lambdaArn;
        }
        if (this._lambdaVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.lambdaVersion = this._lambdaVersion;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PreTokenGenerationConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._lambdaArn = undefined;
            this._lambdaVersion = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._lambdaArn = value.lambdaArn;
            this._lambdaVersion = value.lambdaVersion;
        }
    }

    // lambda_arn - computed: true, optional: true, required: false
    private _lambdaArn?: string; 
    public get lambdaArn() {
        return this.getStringAttribute('lambda_arn');
    }
    public set lambdaArn(value: string) {
        this._lambdaArn = value;
    }
    public resetLambdaArn() {
        this._lambdaArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lambdaArnInput() {
        return this._lambdaArn;
    }

    // lambda_version - computed: true, optional: true, required: false
    private _lambdaVersion?: string; 
    public get lambdaVersion() {
        return this.getStringAttribute('lambda_version');
    }
    public set lambdaVersion(value: string) {
        this._lambdaVersion = value;
    }
    public resetLambdaVersion() {
        this._lambdaVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lambdaVersionInput() {
        return this._lambdaVersion;
    }
}
export interface LambdaConfigProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#create_auth_challenge CcUserPool#create_auth_challenge}
    */
    readonly createAuthChallenge?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#custom_email_sender CcUserPool#custom_email_sender}
    */
    readonly customEmailSender?: CustomEmailSenderProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#custom_message CcUserPool#custom_message}
    */
    readonly customMessage?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#custom_sms_sender CcUserPool#custom_sms_sender}
    */
    readonly customSmsSender?: CustomSMSSenderProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#define_auth_challenge CcUserPool#define_auth_challenge}
    */
    readonly defineAuthChallenge?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#inbound_federation CcUserPool#inbound_federation}
    */
    readonly inboundFederation?: InboundFederationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#kms_key_id CcUserPool#kms_key_id}
    */
    readonly kmsKeyId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#post_authentication CcUserPool#post_authentication}
    */
    readonly postAuthentication?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#post_confirmation CcUserPool#post_confirmation}
    */
    readonly postConfirmation?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#pre_authentication CcUserPool#pre_authentication}
    */
    readonly preAuthentication?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#pre_sign_up CcUserPool#pre_sign_up}
    */
    readonly preSignUp?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#pre_token_generation CcUserPool#pre_token_generation}
    */
    readonly preTokenGeneration?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#pre_token_generation_config CcUserPool#pre_token_generation_config}
    */
    readonly preTokenGenerationConfig?: PreTokenGenerationConfigProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#user_migration CcUserPool#user_migration}
    */
    readonly userMigration?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#verify_auth_challenge_response CcUserPool#verify_auth_challenge_response}
    */
    readonly verifyAuthChallengeResponse?: string;
}
export class LambdaConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): LambdaConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._createAuthChallenge !== undefined) {
            hasAnyValues = true;
            internalValueResult.createAuthChallenge = this._createAuthChallenge;
        }
        if (this._customEmailSender?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.customEmailSender = this._customEmailSender?.internalValue;
        }
        if (this._customMessage !== undefined) {
            hasAnyValues = true;
            internalValueResult.customMessage = this._customMessage;
        }
        if (this._customSmsSender?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.customSmsSender = this._customSmsSender?.internalValue;
        }
        if (this._defineAuthChallenge !== undefined) {
            hasAnyValues = true;
            internalValueResult.defineAuthChallenge = this._defineAuthChallenge;
        }
        if (this._inboundFederation?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.inboundFederation = this._inboundFederation?.internalValue;
        }
        if (this._kmsKeyId !== undefined) {
            hasAnyValues = true;
            internalValueResult.kmsKeyId = this._kmsKeyId;
        }
        if (this._postAuthentication !== undefined) {
            hasAnyValues = true;
            internalValueResult.postAuthentication = this._postAuthentication;
        }
        if (this._postConfirmation !== undefined) {
            hasAnyValues = true;
            internalValueResult.postConfirmation = this._postConfirmation;
        }
        if (this._preAuthentication !== undefined) {
            hasAnyValues = true;
            internalValueResult.preAuthentication = this._preAuthentication;
        }
        if (this._preSignUp !== undefined) {
            hasAnyValues = true;
            internalValueResult.preSignUp = this._preSignUp;
        }
        if (this._preTokenGeneration !== undefined) {
            hasAnyValues = true;
            internalValueResult.preTokenGeneration = this._preTokenGeneration;
        }
        if (this._preTokenGenerationConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.preTokenGenerationConfig = this._preTokenGenerationConfig?.internalValue;
        }
        if (this._userMigration !== undefined) {
            hasAnyValues = true;
            internalValueResult.userMigration = this._userMigration;
        }
        if (this._verifyAuthChallengeResponse !== undefined) {
            hasAnyValues = true;
            internalValueResult.verifyAuthChallengeResponse = this._verifyAuthChallengeResponse;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: LambdaConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._createAuthChallenge = undefined;
            this._customEmailSender.internalValue = undefined;
            this._customMessage = undefined;
            this._customSmsSender.internalValue = undefined;
            this._defineAuthChallenge = undefined;
            this._inboundFederation.internalValue = undefined;
            this._kmsKeyId = undefined;
            this._postAuthentication = undefined;
            this._postConfirmation = undefined;
            this._preAuthentication = undefined;
            this._preSignUp = undefined;
            this._preTokenGeneration = undefined;
            this._preTokenGenerationConfig.internalValue = undefined;
            this._userMigration = undefined;
            this._verifyAuthChallengeResponse = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._createAuthChallenge = value.createAuthChallenge;
            this._customEmailSender.internalValue = value.customEmailSender;
            this._customMessage = value.customMessage;
            this._customSmsSender.internalValue = value.customSmsSender;
            this._defineAuthChallenge = value.defineAuthChallenge;
            this._inboundFederation.internalValue = value.inboundFederation;
            this._kmsKeyId = value.kmsKeyId;
            this._postAuthentication = value.postAuthentication;
            this._postConfirmation = value.postConfirmation;
            this._preAuthentication = value.preAuthentication;
            this._preSignUp = value.preSignUp;
            this._preTokenGeneration = value.preTokenGeneration;
            this._preTokenGenerationConfig.internalValue = value.preTokenGenerationConfig;
            this._userMigration = value.userMigration;
            this._verifyAuthChallengeResponse = value.verifyAuthChallengeResponse;
        }
    }

    // create_auth_challenge - computed: true, optional: true, required: false
    private _createAuthChallenge?: string; 
    public get createAuthChallenge() {
        return this.getStringAttribute('create_auth_challenge');
    }
    public set createAuthChallenge(value: string) {
        this._createAuthChallenge = value;
    }
    public resetCreateAuthChallenge() {
        this._createAuthChallenge = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get createAuthChallengeInput() {
        return this._createAuthChallenge;
    }

    // custom_email_sender - computed: true, optional: true, required: false
    private _customEmailSender = new CustomEmailSenderPropertyOutputReference(this, "custom_email_sender");
    public get customEmailSender() {
        return this._customEmailSender;
    }
    public putCustomEmailSender(value: CustomEmailSenderProperty) {
        this._customEmailSender.internalValue = value;
    }
    public resetCustomEmailSender() {
        this._customEmailSender.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get customEmailSenderInput() {
        return this._customEmailSender.internalValue;
    }

    // custom_message - computed: true, optional: true, required: false
    private _customMessage?: string; 
    public get customMessage() {
        return this.getStringAttribute('custom_message');
    }
    public set customMessage(value: string) {
        this._customMessage = value;
    }
    public resetCustomMessage() {
        this._customMessage = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get customMessageInput() {
        return this._customMessage;
    }

    // custom_sms_sender - computed: true, optional: true, required: false
    private _customSmsSender = new CustomSMSSenderPropertyOutputReference(this, "custom_sms_sender");
    public get customSmsSender() {
        return this._customSmsSender;
    }
    public putCustomSmsSender(value: CustomSMSSenderProperty) {
        this._customSmsSender.internalValue = value;
    }
    public resetCustomSmsSender() {
        this._customSmsSender.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get customSmsSenderInput() {
        return this._customSmsSender.internalValue;
    }

    // define_auth_challenge - computed: true, optional: true, required: false
    private _defineAuthChallenge?: string; 
    public get defineAuthChallenge() {
        return this.getStringAttribute('define_auth_challenge');
    }
    public set defineAuthChallenge(value: string) {
        this._defineAuthChallenge = value;
    }
    public resetDefineAuthChallenge() {
        this._defineAuthChallenge = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get defineAuthChallengeInput() {
        return this._defineAuthChallenge;
    }

    // inbound_federation - computed: true, optional: true, required: false
    private _inboundFederation = new InboundFederationPropertyOutputReference(this, "inbound_federation");
    public get inboundFederation() {
        return this._inboundFederation;
    }
    public putInboundFederation(value: InboundFederationProperty) {
        this._inboundFederation.internalValue = value;
    }
    public resetInboundFederation() {
        this._inboundFederation.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get inboundFederationInput() {
        return this._inboundFederation.internalValue;
    }

    // kms_key_id - computed: true, optional: true, required: false
    private _kmsKeyId?: string; 
    public get kmsKeyId() {
        return this.getStringAttribute('kms_key_id');
    }
    public set kmsKeyId(value: string) {
        this._kmsKeyId = value;
    }
    public resetKmsKeyId() {
        this._kmsKeyId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get kmsKeyIdInput() {
        return this._kmsKeyId;
    }

    // post_authentication - computed: true, optional: true, required: false
    private _postAuthentication?: string; 
    public get postAuthentication() {
        return this.getStringAttribute('post_authentication');
    }
    public set postAuthentication(value: string) {
        this._postAuthentication = value;
    }
    public resetPostAuthentication() {
        this._postAuthentication = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get postAuthenticationInput() {
        return this._postAuthentication;
    }

    // post_confirmation - computed: true, optional: true, required: false
    private _postConfirmation?: string; 
    public get postConfirmation() {
        return this.getStringAttribute('post_confirmation');
    }
    public set postConfirmation(value: string) {
        this._postConfirmation = value;
    }
    public resetPostConfirmation() {
        this._postConfirmation = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get postConfirmationInput() {
        return this._postConfirmation;
    }

    // pre_authentication - computed: true, optional: true, required: false
    private _preAuthentication?: string; 
    public get preAuthentication() {
        return this.getStringAttribute('pre_authentication');
    }
    public set preAuthentication(value: string) {
        this._preAuthentication = value;
    }
    public resetPreAuthentication() {
        this._preAuthentication = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get preAuthenticationInput() {
        return this._preAuthentication;
    }

    // pre_sign_up - computed: true, optional: true, required: false
    private _preSignUp?: string; 
    public get preSignUp() {
        return this.getStringAttribute('pre_sign_up');
    }
    public set preSignUp(value: string) {
        this._preSignUp = value;
    }
    public resetPreSignUp() {
        this._preSignUp = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get preSignUpInput() {
        return this._preSignUp;
    }

    // pre_token_generation - computed: true, optional: true, required: false
    private _preTokenGeneration?: string; 
    public get preTokenGeneration() {
        return this.getStringAttribute('pre_token_generation');
    }
    public set preTokenGeneration(value: string) {
        this._preTokenGeneration = value;
    }
    public resetPreTokenGeneration() {
        this._preTokenGeneration = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get preTokenGenerationInput() {
        return this._preTokenGeneration;
    }

    // pre_token_generation_config - computed: true, optional: true, required: false
    private _preTokenGenerationConfig = new PreTokenGenerationConfigPropertyOutputReference(this, "pre_token_generation_config");
    public get preTokenGenerationConfig() {
        return this._preTokenGenerationConfig;
    }
    public putPreTokenGenerationConfig(value: PreTokenGenerationConfigProperty) {
        this._preTokenGenerationConfig.internalValue = value;
    }
    public resetPreTokenGenerationConfig() {
        this._preTokenGenerationConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get preTokenGenerationConfigInput() {
        return this._preTokenGenerationConfig.internalValue;
    }

    // user_migration - computed: true, optional: true, required: false
    private _userMigration?: string; 
    public get userMigration() {
        return this.getStringAttribute('user_migration');
    }
    public set userMigration(value: string) {
        this._userMigration = value;
    }
    public resetUserMigration() {
        this._userMigration = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get userMigrationInput() {
        return this._userMigration;
    }

    // verify_auth_challenge_response - computed: true, optional: true, required: false
    private _verifyAuthChallengeResponse?: string; 
    public get verifyAuthChallengeResponse() {
        return this.getStringAttribute('verify_auth_challenge_response');
    }
    public set verifyAuthChallengeResponse(value: string) {
        this._verifyAuthChallengeResponse = value;
    }
    public resetVerifyAuthChallengeResponse() {
        this._verifyAuthChallengeResponse = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get verifyAuthChallengeResponseInput() {
        return this._verifyAuthChallengeResponse;
    }
}
export interface PasswordPolicyProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#minimum_length CcUserPool#minimum_length}
    */
    readonly minimumLength?: number;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#password_history_size CcUserPool#password_history_size}
    */
    readonly passwordHistorySize?: number;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#require_lowercase CcUserPool#require_lowercase}
    */
    readonly requireLowercase?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#require_numbers CcUserPool#require_numbers}
    */
    readonly requireNumbers?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#require_symbols CcUserPool#require_symbols}
    */
    readonly requireSymbols?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#require_uppercase CcUserPool#require_uppercase}
    */
    readonly requireUppercase?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#temporary_password_validity_days CcUserPool#temporary_password_validity_days}
    */
    readonly temporaryPasswordValidityDays?: number;
}
export class PasswordPolicyPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PasswordPolicyProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._minimumLength !== undefined) {
            hasAnyValues = true;
            internalValueResult.minimumLength = this._minimumLength;
        }
        if (this._passwordHistorySize !== undefined) {
            hasAnyValues = true;
            internalValueResult.passwordHistorySize = this._passwordHistorySize;
        }
        if (this._requireLowercase !== undefined) {
            hasAnyValues = true;
            internalValueResult.requireLowercase = this._requireLowercase;
        }
        if (this._requireNumbers !== undefined) {
            hasAnyValues = true;
            internalValueResult.requireNumbers = this._requireNumbers;
        }
        if (this._requireSymbols !== undefined) {
            hasAnyValues = true;
            internalValueResult.requireSymbols = this._requireSymbols;
        }
        if (this._requireUppercase !== undefined) {
            hasAnyValues = true;
            internalValueResult.requireUppercase = this._requireUppercase;
        }
        if (this._temporaryPasswordValidityDays !== undefined) {
            hasAnyValues = true;
            internalValueResult.temporaryPasswordValidityDays = this._temporaryPasswordValidityDays;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PasswordPolicyProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._minimumLength = undefined;
            this._passwordHistorySize = undefined;
            this._requireLowercase = undefined;
            this._requireNumbers = undefined;
            this._requireSymbols = undefined;
            this._requireUppercase = undefined;
            this._temporaryPasswordValidityDays = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._minimumLength = value.minimumLength;
            this._passwordHistorySize = value.passwordHistorySize;
            this._requireLowercase = value.requireLowercase;
            this._requireNumbers = value.requireNumbers;
            this._requireSymbols = value.requireSymbols;
            this._requireUppercase = value.requireUppercase;
            this._temporaryPasswordValidityDays = value.temporaryPasswordValidityDays;
        }
    }

    // minimum_length - computed: true, optional: true, required: false
    private _minimumLength?: number; 
    public get minimumLength() {
        return this.getNumberAttribute('minimum_length');
    }
    public set minimumLength(value: number) {
        this._minimumLength = value;
    }
    public resetMinimumLength() {
        this._minimumLength = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get minimumLengthInput() {
        return this._minimumLength;
    }

    // password_history_size - computed: true, optional: true, required: false
    private _passwordHistorySize?: number; 
    public get passwordHistorySize() {
        return this.getNumberAttribute('password_history_size');
    }
    public set passwordHistorySize(value: number) {
        this._passwordHistorySize = value;
    }
    public resetPasswordHistorySize() {
        this._passwordHistorySize = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get passwordHistorySizeInput() {
        return this._passwordHistorySize;
    }

    // require_lowercase - computed: true, optional: true, required: false
    private _requireLowercase?: boolean | cdktn.IResolvable; 
    public get requireLowercase() {
        return this.getBooleanAttribute('require_lowercase');
    }
    public set requireLowercase(value: boolean | cdktn.IResolvable) {
        this._requireLowercase = value;
    }
    public resetRequireLowercase() {
        this._requireLowercase = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get requireLowercaseInput() {
        return this._requireLowercase;
    }

    // require_numbers - computed: true, optional: true, required: false
    private _requireNumbers?: boolean | cdktn.IResolvable; 
    public get requireNumbers() {
        return this.getBooleanAttribute('require_numbers');
    }
    public set requireNumbers(value: boolean | cdktn.IResolvable) {
        this._requireNumbers = value;
    }
    public resetRequireNumbers() {
        this._requireNumbers = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get requireNumbersInput() {
        return this._requireNumbers;
    }

    // require_symbols - computed: true, optional: true, required: false
    private _requireSymbols?: boolean | cdktn.IResolvable; 
    public get requireSymbols() {
        return this.getBooleanAttribute('require_symbols');
    }
    public set requireSymbols(value: boolean | cdktn.IResolvable) {
        this._requireSymbols = value;
    }
    public resetRequireSymbols() {
        this._requireSymbols = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get requireSymbolsInput() {
        return this._requireSymbols;
    }

    // require_uppercase - computed: true, optional: true, required: false
    private _requireUppercase?: boolean | cdktn.IResolvable; 
    public get requireUppercase() {
        return this.getBooleanAttribute('require_uppercase');
    }
    public set requireUppercase(value: boolean | cdktn.IResolvable) {
        this._requireUppercase = value;
    }
    public resetRequireUppercase() {
        this._requireUppercase = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get requireUppercaseInput() {
        return this._requireUppercase;
    }

    // temporary_password_validity_days - computed: true, optional: true, required: false
    private _temporaryPasswordValidityDays?: number; 
    public get temporaryPasswordValidityDays() {
        return this.getNumberAttribute('temporary_password_validity_days');
    }
    public set temporaryPasswordValidityDays(value: number) {
        this._temporaryPasswordValidityDays = value;
    }
    public resetTemporaryPasswordValidityDays() {
        this._temporaryPasswordValidityDays = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get temporaryPasswordValidityDaysInput() {
        return this._temporaryPasswordValidityDays;
    }
}
export interface SignInPolicyProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#allowed_first_auth_factors CcUserPool#allowed_first_auth_factors}
    */
    readonly allowedFirstAuthFactors?: string[];
}
export class SignInPolicyPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SignInPolicyProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._allowedFirstAuthFactors !== undefined) {
            hasAnyValues = true;
            internalValueResult.allowedFirstAuthFactors = this._allowedFirstAuthFactors;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SignInPolicyProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._allowedFirstAuthFactors = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._allowedFirstAuthFactors = value.allowedFirstAuthFactors;
        }
    }

    // allowed_first_auth_factors - computed: true, optional: true, required: false
    private _allowedFirstAuthFactors?: string[]; 
    public get allowedFirstAuthFactors() {
        return this.getListAttribute('allowed_first_auth_factors');
    }
    public set allowedFirstAuthFactors(value: string[]) {
        this._allowedFirstAuthFactors = value;
    }
    public resetAllowedFirstAuthFactors() {
        this._allowedFirstAuthFactors = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get allowedFirstAuthFactorsInput() {
        return this._allowedFirstAuthFactors;
    }
}
export interface PoliciesProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#password_policy CcUserPool#password_policy}
    */
    readonly passwordPolicy?: PasswordPolicyProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#sign_in_policy CcUserPool#sign_in_policy}
    */
    readonly signInPolicy?: SignInPolicyProperty;
}
export class PoliciesPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PoliciesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._passwordPolicy?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.passwordPolicy = this._passwordPolicy?.internalValue;
        }
        if (this._signInPolicy?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.signInPolicy = this._signInPolicy?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PoliciesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._passwordPolicy.internalValue = undefined;
            this._signInPolicy.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._passwordPolicy.internalValue = value.passwordPolicy;
            this._signInPolicy.internalValue = value.signInPolicy;
        }
    }

    // password_policy - computed: true, optional: true, required: false
    private _passwordPolicy = new PasswordPolicyPropertyOutputReference(this, "password_policy");
    public get passwordPolicy() {
        return this._passwordPolicy;
    }
    public putPasswordPolicy(value: PasswordPolicyProperty) {
        this._passwordPolicy.internalValue = value;
    }
    public resetPasswordPolicy() {
        this._passwordPolicy.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get passwordPolicyInput() {
        return this._passwordPolicy.internalValue;
    }

    // sign_in_policy - computed: true, optional: true, required: false
    private _signInPolicy = new SignInPolicyPropertyOutputReference(this, "sign_in_policy");
    public get signInPolicy() {
        return this._signInPolicy;
    }
    public putSignInPolicy(value: SignInPolicyProperty) {
        this._signInPolicy.internalValue = value;
    }
    public resetSignInPolicy() {
        this._signInPolicy.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get signInPolicyInput() {
        return this._signInPolicy.internalValue;
    }
}
export interface NumberAttributeConstraintsProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#max_value CcUserPool#max_value}
    */
    readonly maxValue?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#min_value CcUserPool#min_value}
    */
    readonly minValue?: string;
}
export class NumberAttributeConstraintsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): NumberAttributeConstraintsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._maxValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.maxValue = this._maxValue;
        }
        if (this._minValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.minValue = this._minValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: NumberAttributeConstraintsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._maxValue = undefined;
            this._minValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._maxValue = value.maxValue;
            this._minValue = value.minValue;
        }
    }

    // max_value - computed: true, optional: true, required: false
    private _maxValue?: string; 
    public get maxValue() {
        return this.getStringAttribute('max_value');
    }
    public set maxValue(value: string) {
        this._maxValue = value;
    }
    public resetMaxValue() {
        this._maxValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get maxValueInput() {
        return this._maxValue;
    }

    // min_value - computed: true, optional: true, required: false
    private _minValue?: string; 
    public get minValue() {
        return this.getStringAttribute('min_value');
    }
    public set minValue(value: string) {
        this._minValue = value;
    }
    public resetMinValue() {
        this._minValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get minValueInput() {
        return this._minValue;
    }
}
export interface StringAttributeConstraintsProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#max_length CcUserPool#max_length}
    */
    readonly maxLength?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#min_length CcUserPool#min_length}
    */
    readonly minLength?: string;
}
export class StringAttributeConstraintsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): StringAttributeConstraintsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._maxLength !== undefined) {
            hasAnyValues = true;
            internalValueResult.maxLength = this._maxLength;
        }
        if (this._minLength !== undefined) {
            hasAnyValues = true;
            internalValueResult.minLength = this._minLength;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: StringAttributeConstraintsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._maxLength = undefined;
            this._minLength = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._maxLength = value.maxLength;
            this._minLength = value.minLength;
        }
    }

    // max_length - computed: true, optional: true, required: false
    private _maxLength?: string; 
    public get maxLength() {
        return this.getStringAttribute('max_length');
    }
    public set maxLength(value: string) {
        this._maxLength = value;
    }
    public resetMaxLength() {
        this._maxLength = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get maxLengthInput() {
        return this._maxLength;
    }

    // min_length - computed: true, optional: true, required: false
    private _minLength?: string; 
    public get minLength() {
        return this.getStringAttribute('min_length');
    }
    public set minLength(value: string) {
        this._minLength = value;
    }
    public resetMinLength() {
        this._minLength = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get minLengthInput() {
        return this._minLength;
    }
}
export interface SchemaAttributeProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#attribute_data_type CcUserPool#attribute_data_type}
    */
    readonly attributeDataType?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#developer_only_attribute CcUserPool#developer_only_attribute}
    */
    readonly developerOnlyAttribute?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#mutable CcUserPool#mutable}
    */
    readonly mutable?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#name CcUserPool#name}
    */
    readonly name?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#number_attribute_constraints CcUserPool#number_attribute_constraints}
    */
    readonly numberAttributeConstraints?: NumberAttributeConstraintsProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#required CcUserPool#required}
    */
    readonly required?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#string_attribute_constraints CcUserPool#string_attribute_constraints}
    */
    readonly stringAttributeConstraints?: StringAttributeConstraintsProperty;
}
export class SchemaAttributePropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): SchemaAttributeProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._attributeDataType !== undefined) {
            hasAnyValues = true;
            internalValueResult.attributeDataType = this._attributeDataType;
        }
        if (this._developerOnlyAttribute !== undefined) {
            hasAnyValues = true;
            internalValueResult.developerOnlyAttribute = this._developerOnlyAttribute;
        }
        if (this._mutable !== undefined) {
            hasAnyValues = true;
            internalValueResult.mutable = this._mutable;
        }
        if (this._name !== undefined) {
            hasAnyValues = true;
            internalValueResult.name = this._name;
        }
        if (this._numberAttributeConstraints?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.numberAttributeConstraints = this._numberAttributeConstraints?.internalValue;
        }
        if (this._required !== undefined) {
            hasAnyValues = true;
            internalValueResult.required = this._required;
        }
        if (this._stringAttributeConstraints?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.stringAttributeConstraints = this._stringAttributeConstraints?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SchemaAttributeProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._attributeDataType = undefined;
            this._developerOnlyAttribute = undefined;
            this._mutable = undefined;
            this._name = undefined;
            this._numberAttributeConstraints.internalValue = undefined;
            this._required = undefined;
            this._stringAttributeConstraints.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._attributeDataType = value.attributeDataType;
            this._developerOnlyAttribute = value.developerOnlyAttribute;
            this._mutable = value.mutable;
            this._name = value.name;
            this._numberAttributeConstraints.internalValue = value.numberAttributeConstraints;
            this._required = value.required;
            this._stringAttributeConstraints.internalValue = value.stringAttributeConstraints;
        }
    }

    // attribute_data_type - computed: true, optional: true, required: false
    private _attributeDataType?: string; 
    public get attributeDataType() {
        return this.getStringAttribute('attribute_data_type');
    }
    public set attributeDataType(value: string) {
        this._attributeDataType = value;
    }
    public resetAttributeDataType() {
        this._attributeDataType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get attributeDataTypeInput() {
        return this._attributeDataType;
    }

    // developer_only_attribute - computed: true, optional: true, required: false
    private _developerOnlyAttribute?: boolean | cdktn.IResolvable; 
    public get developerOnlyAttribute() {
        return this.getBooleanAttribute('developer_only_attribute');
    }
    public set developerOnlyAttribute(value: boolean | cdktn.IResolvable) {
        this._developerOnlyAttribute = value;
    }
    public resetDeveloperOnlyAttribute() {
        this._developerOnlyAttribute = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get developerOnlyAttributeInput() {
        return this._developerOnlyAttribute;
    }

    // mutable - computed: true, optional: true, required: false
    private _mutable?: boolean | cdktn.IResolvable; 
    public get mutable() {
        return this.getBooleanAttribute('mutable');
    }
    public set mutable(value: boolean | cdktn.IResolvable) {
        this._mutable = value;
    }
    public resetMutable() {
        this._mutable = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get mutableInput() {
        return this._mutable;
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

    // number_attribute_constraints - computed: true, optional: true, required: false
    private _numberAttributeConstraints = new NumberAttributeConstraintsPropertyOutputReference(this, "number_attribute_constraints");
    public get numberAttributeConstraints() {
        return this._numberAttributeConstraints;
    }
    public putNumberAttributeConstraints(value: NumberAttributeConstraintsProperty) {
        this._numberAttributeConstraints.internalValue = value;
    }
    public resetNumberAttributeConstraints() {
        this._numberAttributeConstraints.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get numberAttributeConstraintsInput() {
        return this._numberAttributeConstraints.internalValue;
    }

    // required - computed: true, optional: true, required: false
    private _required?: boolean | cdktn.IResolvable; 
    public get required() {
        return this.getBooleanAttribute('required');
    }
    public set required(value: boolean | cdktn.IResolvable) {
        this._required = value;
    }
    public resetRequired() {
        this._required = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get requiredInput() {
        return this._required;
    }

    // string_attribute_constraints - computed: true, optional: true, required: false
    private _stringAttributeConstraints = new StringAttributeConstraintsPropertyOutputReference(this, "string_attribute_constraints");
    public get stringAttributeConstraints() {
        return this._stringAttributeConstraints;
    }
    public putStringAttributeConstraints(value: StringAttributeConstraintsProperty) {
        this._stringAttributeConstraints.internalValue = value;
    }
    public resetStringAttributeConstraints() {
        this._stringAttributeConstraints.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get stringAttributeConstraintsInput() {
        return this._stringAttributeConstraints.internalValue;
    }
}

export class SchemaAttributePropertyList extends cdktn.ComplexList {
    public internalValue? : SchemaAttributeProperty[] | cdktn.IResolvable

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
    public get(index: number): SchemaAttributePropertyOutputReference {
        return new SchemaAttributePropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface EumsSmsConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#caller_arn CcUserPool#caller_arn}
    */
    readonly callerArn?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#configuration_set_name CcUserPool#configuration_set_name}
    */
    readonly configurationSetName?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#external_id CcUserPool#external_id}
    */
    readonly externalId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#in_entity_id CcUserPool#in_entity_id}
    */
    readonly inEntityId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#in_template_id CcUserPool#in_template_id}
    */
    readonly inTemplateId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#origination_identity CcUserPool#origination_identity}
    */
    readonly originationIdentity?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#region CcUserPool#region}
    */
    readonly region?: string;
}
export class EumsSmsConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): EumsSmsConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._callerArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.callerArn = this._callerArn;
        }
        if (this._configurationSetName !== undefined) {
            hasAnyValues = true;
            internalValueResult.configurationSetName = this._configurationSetName;
        }
        if (this._externalId !== undefined) {
            hasAnyValues = true;
            internalValueResult.externalId = this._externalId;
        }
        if (this._inEntityId !== undefined) {
            hasAnyValues = true;
            internalValueResult.inEntityId = this._inEntityId;
        }
        if (this._inTemplateId !== undefined) {
            hasAnyValues = true;
            internalValueResult.inTemplateId = this._inTemplateId;
        }
        if (this._originationIdentity !== undefined) {
            hasAnyValues = true;
            internalValueResult.originationIdentity = this._originationIdentity;
        }
        if (this._region !== undefined) {
            hasAnyValues = true;
            internalValueResult.region = this._region;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: EumsSmsConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._callerArn = undefined;
            this._configurationSetName = undefined;
            this._externalId = undefined;
            this._inEntityId = undefined;
            this._inTemplateId = undefined;
            this._originationIdentity = undefined;
            this._region = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._callerArn = value.callerArn;
            this._configurationSetName = value.configurationSetName;
            this._externalId = value.externalId;
            this._inEntityId = value.inEntityId;
            this._inTemplateId = value.inTemplateId;
            this._originationIdentity = value.originationIdentity;
            this._region = value.region;
        }
    }

    // caller_arn - computed: true, optional: true, required: false
    private _callerArn?: string; 
    public get callerArn() {
        return this.getStringAttribute('caller_arn');
    }
    public set callerArn(value: string) {
        this._callerArn = value;
    }
    public resetCallerArn() {
        this._callerArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get callerArnInput() {
        return this._callerArn;
    }

    // configuration_set_name - computed: true, optional: true, required: false
    private _configurationSetName?: string; 
    public get configurationSetName() {
        return this.getStringAttribute('configuration_set_name');
    }
    public set configurationSetName(value: string) {
        this._configurationSetName = value;
    }
    public resetConfigurationSetName() {
        this._configurationSetName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get configurationSetNameInput() {
        return this._configurationSetName;
    }

    // external_id - computed: true, optional: true, required: false
    private _externalId?: string; 
    public get externalId() {
        return this.getStringAttribute('external_id');
    }
    public set externalId(value: string) {
        this._externalId = value;
    }
    public resetExternalId() {
        this._externalId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get externalIdInput() {
        return this._externalId;
    }

    // in_entity_id - computed: true, optional: true, required: false
    private _inEntityId?: string; 
    public get inEntityId() {
        return this.getStringAttribute('in_entity_id');
    }
    public set inEntityId(value: string) {
        this._inEntityId = value;
    }
    public resetInEntityId() {
        this._inEntityId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get inEntityIdInput() {
        return this._inEntityId;
    }

    // in_template_id - computed: true, optional: true, required: false
    private _inTemplateId?: string; 
    public get inTemplateId() {
        return this.getStringAttribute('in_template_id');
    }
    public set inTemplateId(value: string) {
        this._inTemplateId = value;
    }
    public resetInTemplateId() {
        this._inTemplateId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get inTemplateIdInput() {
        return this._inTemplateId;
    }

    // origination_identity - computed: true, optional: true, required: false
    private _originationIdentity?: string; 
    public get originationIdentity() {
        return this.getStringAttribute('origination_identity');
    }
    public set originationIdentity(value: string) {
        this._originationIdentity = value;
    }
    public resetOriginationIdentity() {
        this._originationIdentity = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originationIdentityInput() {
        return this._originationIdentity;
    }

    // region - computed: true, optional: true, required: false
    private _region?: string; 
    public get region() {
        return this.getStringAttribute('region');
    }
    public set region(value: string) {
        this._region = value;
    }
    public resetRegion() {
        this._region = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get regionInput() {
        return this._region;
    }
}
export interface SmsConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#eums_sms CcUserPool#eums_sms}
    */
    readonly eumsSms?: EumsSmsConfigurationProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#external_id CcUserPool#external_id}
    */
    readonly externalId?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#sns_caller_arn CcUserPool#sns_caller_arn}
    */
    readonly snsCallerArn?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#sns_region CcUserPool#sns_region}
    */
    readonly snsRegion?: string;
}
export class SmsConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SmsConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._eumsSms?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.eumsSms = this._eumsSms?.internalValue;
        }
        if (this._externalId !== undefined) {
            hasAnyValues = true;
            internalValueResult.externalId = this._externalId;
        }
        if (this._snsCallerArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.snsCallerArn = this._snsCallerArn;
        }
        if (this._snsRegion !== undefined) {
            hasAnyValues = true;
            internalValueResult.snsRegion = this._snsRegion;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SmsConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._eumsSms.internalValue = undefined;
            this._externalId = undefined;
            this._snsCallerArn = undefined;
            this._snsRegion = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._eumsSms.internalValue = value.eumsSms;
            this._externalId = value.externalId;
            this._snsCallerArn = value.snsCallerArn;
            this._snsRegion = value.snsRegion;
        }
    }

    // eums_sms - computed: true, optional: true, required: false
    private _eumsSms = new EumsSmsConfigurationPropertyOutputReference(this, "eums_sms");
    public get eumsSms() {
        return this._eumsSms;
    }
    public putEumsSms(value: EumsSmsConfigurationProperty) {
        this._eumsSms.internalValue = value;
    }
    public resetEumsSms() {
        this._eumsSms.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get eumsSmsInput() {
        return this._eumsSms.internalValue;
    }

    // external_id - computed: true, optional: true, required: false
    private _externalId?: string; 
    public get externalId() {
        return this.getStringAttribute('external_id');
    }
    public set externalId(value: string) {
        this._externalId = value;
    }
    public resetExternalId() {
        this._externalId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get externalIdInput() {
        return this._externalId;
    }

    // sns_caller_arn - computed: true, optional: true, required: false
    private _snsCallerArn?: string; 
    public get snsCallerArn() {
        return this.getStringAttribute('sns_caller_arn');
    }
    public set snsCallerArn(value: string) {
        this._snsCallerArn = value;
    }
    public resetSnsCallerArn() {
        this._snsCallerArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get snsCallerArnInput() {
        return this._snsCallerArn;
    }

    // sns_region - computed: true, optional: true, required: false
    private _snsRegion?: string; 
    public get snsRegion() {
        return this.getStringAttribute('sns_region');
    }
    public set snsRegion(value: string) {
        this._snsRegion = value;
    }
    public resetSnsRegion() {
        this._snsRegion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get snsRegionInput() {
        return this._snsRegion;
    }
}
export interface UserAttributeUpdateSettingsProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#attributes_require_verification_before_update CcUserPool#attributes_require_verification_before_update}
    */
    readonly attributesRequireVerificationBeforeUpdate?: string[];
}
export class UserAttributeUpdateSettingsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): UserAttributeUpdateSettingsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._attributesRequireVerificationBeforeUpdate !== undefined) {
            hasAnyValues = true;
            internalValueResult.attributesRequireVerificationBeforeUpdate = this._attributesRequireVerificationBeforeUpdate;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: UserAttributeUpdateSettingsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._attributesRequireVerificationBeforeUpdate = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._attributesRequireVerificationBeforeUpdate = value.attributesRequireVerificationBeforeUpdate;
        }
    }

    // attributes_require_verification_before_update - computed: true, optional: true, required: false
    private _attributesRequireVerificationBeforeUpdate?: string[]; 
    public get attributesRequireVerificationBeforeUpdate() {
        return this.getListAttribute('attributes_require_verification_before_update');
    }
    public set attributesRequireVerificationBeforeUpdate(value: string[]) {
        this._attributesRequireVerificationBeforeUpdate = value;
    }
    public resetAttributesRequireVerificationBeforeUpdate() {
        this._attributesRequireVerificationBeforeUpdate = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get attributesRequireVerificationBeforeUpdateInput() {
        return this._attributesRequireVerificationBeforeUpdate;
    }
}
export interface AdvancedSecurityAdditionalFlowsProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#custom_auth_mode CcUserPool#custom_auth_mode}
    */
    readonly customAuthMode?: string;
}
export class AdvancedSecurityAdditionalFlowsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AdvancedSecurityAdditionalFlowsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._customAuthMode !== undefined) {
            hasAnyValues = true;
            internalValueResult.customAuthMode = this._customAuthMode;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AdvancedSecurityAdditionalFlowsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._customAuthMode = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._customAuthMode = value.customAuthMode;
        }
    }

    // custom_auth_mode - computed: true, optional: true, required: false
    private _customAuthMode?: string; 
    public get customAuthMode() {
        return this.getStringAttribute('custom_auth_mode');
    }
    public set customAuthMode(value: string) {
        this._customAuthMode = value;
    }
    public resetCustomAuthMode() {
        this._customAuthMode = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get customAuthModeInput() {
        return this._customAuthMode;
    }
}
export interface UserPoolAddOnsProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#advanced_security_additional_flows CcUserPool#advanced_security_additional_flows}
    */
    readonly advancedSecurityAdditionalFlows?: AdvancedSecurityAdditionalFlowsProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#advanced_security_mode CcUserPool#advanced_security_mode}
    */
    readonly advancedSecurityMode?: string;
}
export class UserPoolAddOnsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): UserPoolAddOnsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._advancedSecurityAdditionalFlows?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.advancedSecurityAdditionalFlows = this._advancedSecurityAdditionalFlows?.internalValue;
        }
        if (this._advancedSecurityMode !== undefined) {
            hasAnyValues = true;
            internalValueResult.advancedSecurityMode = this._advancedSecurityMode;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: UserPoolAddOnsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._advancedSecurityAdditionalFlows.internalValue = undefined;
            this._advancedSecurityMode = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._advancedSecurityAdditionalFlows.internalValue = value.advancedSecurityAdditionalFlows;
            this._advancedSecurityMode = value.advancedSecurityMode;
        }
    }

    // advanced_security_additional_flows - computed: true, optional: true, required: false
    private _advancedSecurityAdditionalFlows = new AdvancedSecurityAdditionalFlowsPropertyOutputReference(this, "advanced_security_additional_flows");
    public get advancedSecurityAdditionalFlows() {
        return this._advancedSecurityAdditionalFlows;
    }
    public putAdvancedSecurityAdditionalFlows(value: AdvancedSecurityAdditionalFlowsProperty) {
        this._advancedSecurityAdditionalFlows.internalValue = value;
    }
    public resetAdvancedSecurityAdditionalFlows() {
        this._advancedSecurityAdditionalFlows.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get advancedSecurityAdditionalFlowsInput() {
        return this._advancedSecurityAdditionalFlows.internalValue;
    }

    // advanced_security_mode - computed: true, optional: true, required: false
    private _advancedSecurityMode?: string; 
    public get advancedSecurityMode() {
        return this.getStringAttribute('advanced_security_mode');
    }
    public set advancedSecurityMode(value: string) {
        this._advancedSecurityMode = value;
    }
    public resetAdvancedSecurityMode() {
        this._advancedSecurityMode = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get advancedSecurityModeInput() {
        return this._advancedSecurityMode;
    }
}
export interface UsernameConfigurationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#case_sensitive CcUserPool#case_sensitive}
    */
    readonly caseSensitive?: boolean | cdktn.IResolvable;
}
export class UsernameConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): UsernameConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._caseSensitive !== undefined) {
            hasAnyValues = true;
            internalValueResult.caseSensitive = this._caseSensitive;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: UsernameConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._caseSensitive = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._caseSensitive = value.caseSensitive;
        }
    }

    // case_sensitive - computed: true, optional: true, required: false
    private _caseSensitive?: boolean | cdktn.IResolvable; 
    public get caseSensitive() {
        return this.getBooleanAttribute('case_sensitive');
    }
    public set caseSensitive(value: boolean | cdktn.IResolvable) {
        this._caseSensitive = value;
    }
    public resetCaseSensitive() {
        this._caseSensitive = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get caseSensitiveInput() {
        return this._caseSensitive;
    }
}
export interface VerificationMessageTemplateProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#default_email_option CcUserPool#default_email_option}
    */
    readonly defaultEmailOption?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#email_message CcUserPool#email_message}
    */
    readonly emailMessage?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#email_message_by_link CcUserPool#email_message_by_link}
    */
    readonly emailMessageByLink?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#email_subject CcUserPool#email_subject}
    */
    readonly emailSubject?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#email_subject_by_link CcUserPool#email_subject_by_link}
    */
    readonly emailSubjectByLink?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/cognito_user_pool#sms_message CcUserPool#sms_message}
    */
    readonly smsMessage?: string;
}
export class VerificationMessageTemplatePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): VerificationMessageTemplateProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._defaultEmailOption !== undefined) {
            hasAnyValues = true;
            internalValueResult.defaultEmailOption = this._defaultEmailOption;
        }
        if (this._emailMessage !== undefined) {
            hasAnyValues = true;
            internalValueResult.emailMessage = this._emailMessage;
        }
        if (this._emailMessageByLink !== undefined) {
            hasAnyValues = true;
            internalValueResult.emailMessageByLink = this._emailMessageByLink;
        }
        if (this._emailSubject !== undefined) {
            hasAnyValues = true;
            internalValueResult.emailSubject = this._emailSubject;
        }
        if (this._emailSubjectByLink !== undefined) {
            hasAnyValues = true;
            internalValueResult.emailSubjectByLink = this._emailSubjectByLink;
        }
        if (this._smsMessage !== undefined) {
            hasAnyValues = true;
            internalValueResult.smsMessage = this._smsMessage;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: VerificationMessageTemplateProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._defaultEmailOption = undefined;
            this._emailMessage = undefined;
            this._emailMessageByLink = undefined;
            this._emailSubject = undefined;
            this._emailSubjectByLink = undefined;
            this._smsMessage = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._defaultEmailOption = value.defaultEmailOption;
            this._emailMessage = value.emailMessage;
            this._emailMessageByLink = value.emailMessageByLink;
            this._emailSubject = value.emailSubject;
            this._emailSubjectByLink = value.emailSubjectByLink;
            this._smsMessage = value.smsMessage;
        }
    }

    // default_email_option - computed: true, optional: true, required: false
    private _defaultEmailOption?: string; 
    public get defaultEmailOption() {
        return this.getStringAttribute('default_email_option');
    }
    public set defaultEmailOption(value: string) {
        this._defaultEmailOption = value;
    }
    public resetDefaultEmailOption() {
        this._defaultEmailOption = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get defaultEmailOptionInput() {
        return this._defaultEmailOption;
    }

    // email_message - computed: true, optional: true, required: false
    private _emailMessage?: string; 
    public get emailMessage() {
        return this.getStringAttribute('email_message');
    }
    public set emailMessage(value: string) {
        this._emailMessage = value;
    }
    public resetEmailMessage() {
        this._emailMessage = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get emailMessageInput() {
        return this._emailMessage;
    }

    // email_message_by_link - computed: true, optional: true, required: false
    private _emailMessageByLink?: string; 
    public get emailMessageByLink() {
        return this.getStringAttribute('email_message_by_link');
    }
    public set emailMessageByLink(value: string) {
        this._emailMessageByLink = value;
    }
    public resetEmailMessageByLink() {
        this._emailMessageByLink = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get emailMessageByLinkInput() {
        return this._emailMessageByLink;
    }

    // email_subject - computed: true, optional: true, required: false
    private _emailSubject?: string; 
    public get emailSubject() {
        return this.getStringAttribute('email_subject');
    }
    public set emailSubject(value: string) {
        this._emailSubject = value;
    }
    public resetEmailSubject() {
        this._emailSubject = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get emailSubjectInput() {
        return this._emailSubject;
    }

    // email_subject_by_link - computed: true, optional: true, required: false
    private _emailSubjectByLink?: string; 
    public get emailSubjectByLink() {
        return this.getStringAttribute('email_subject_by_link');
    }
    public set emailSubjectByLink(value: string) {
        this._emailSubjectByLink = value;
    }
    public resetEmailSubjectByLink() {
        this._emailSubjectByLink = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get emailSubjectByLinkInput() {
        return this._emailSubjectByLink;
    }

    // sms_message - computed: true, optional: true, required: false
    private _smsMessage?: string; 
    public get smsMessage() {
        return this.getStringAttribute('sms_message');
    }
    public set smsMessage(value: string) {
        this._smsMessage = value;
    }
    public resetSmsMessage() {
        this._smsMessage = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get smsMessageInput() {
        return this._smsMessage;
    }
}
}

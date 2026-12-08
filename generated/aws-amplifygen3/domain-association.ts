// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_domain_association

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcDomainAssociationProps extends cdktn.TerraformMetaArguments {
    /**
    * The name of the app.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_domain_association#app_name CcDomainAssociation#app_name}
    */
    readonly appName: string;
    /**
    * Who manages the domain's DNS records. ROUTE_53: the service creates them in a Route 53 hosted zone of the account. MANUAL: the customer creates the records. NS_DELEGATION: the service creates a hosted zone and the customer delegates the domain to its name servers.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_domain_association#dns_management_type CcDomainAssociation#dns_management_type}
    */
    readonly dnsManagementType: string;
    /**
    * The custom domain name.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_domain_association#domain_name CcDomainAssociation#domain_name}
    */
    readonly domainName: string;
    /**
    * Where requests for the domain go. Specify exactly one of Alias and Redirect.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_domain_association#routing CcDomainAssociation#routing}
    */
    readonly routing: CcDomainAssociation.RoutingProperty;
    /**
    * Tags to apply to the resource.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_domain_association#tags CcDomainAssociation#tags}
    */
    readonly tags?: CcDomainAssociation.TagsProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_domain_association awscc_amplifygen3_domain_association}
*/
export class CcDomainAssociation extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_amplifygen3_domain_association";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcDomainAssociation resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcDomainAssociation to import
    * @param importFromId The id of the existing CcDomainAssociation that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_domain_association#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcDomainAssociation to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_amplifygen3_domain_association", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcDomainAssociation { return cfnRuntime.fromCfn(CcDomainAssociation, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_domain_association awscc_amplifygen3_domain_association} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcDomainAssociationProps
    */
    public constructor(scope: Construct, id: string, config: CcDomainAssociationProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_amplifygen3_domain_association',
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
    public _hydrate(config: CcDomainAssociationProps) {
        if (config.appName !== undefined) { this._appName = config.appName; }
        if (config.dnsManagementType !== undefined) { this._dnsManagementType = config.dnsManagementType; }
        if (config.domainName !== undefined) { this._domainName = config.domainName; }
        if (config.routing !== undefined) { this._routing.internalValue = config.routing; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // app_name - computed: false, optional: false, required: true
    private _appName?: string; 
    public get appName() {
        return this.getStringAttribute('app_name');
    }
    public set appName(value: string) {
        this._appName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get appNameInput() {
        return this._appName;
    }

    // created_at - computed: true, optional: false, required: false
    public get createdAt() {
        return this.getStringAttribute('created_at');
    }

    // dns_management_type - computed: false, optional: false, required: true
    private _dnsManagementType?: string; 
    public get dnsManagementType() {
        return this.getStringAttribute('dns_management_type');
    }
    public set dnsManagementType(value: string) {
        this._dnsManagementType = value;
    }
    // Temporarily expose input value. Use with caution.
    public get dnsManagementTypeInput() {
        return this._dnsManagementType;
    }

    // domain_association_arn - computed: true, optional: false, required: false
    public get domainAssociationArn() {
        return this.getStringAttribute('domain_association_arn');
    }

    // domain_name - computed: false, optional: false, required: true
    private _domainName?: string; 
    public get domainName() {
        return this.getStringAttribute('domain_name');
    }
    public set domainName(value: string) {
        this._domainName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get domainNameInput() {
        return this._domainName;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // routing - computed: false, optional: false, required: true
    private _routing = new CcDomainAssociation.RoutingPropertyOutputReference(this, "routing");
    public get routing() {
        return this._routing;
    }
    public putRouting(value: CcDomainAssociation.RoutingProperty) {
        this._routing.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get routingInput() {
        return this._routing.internalValue;
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcDomainAssociation.TagsPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcDomainAssociation.TagsProperty[] | cdktn.IResolvable) {
        this._tags.internalValue = value;
    }
    public resetTags() {
        this._tags.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags.internalValue;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            app_name: cdktn.stringToTerraform(this._appName),
            dns_management_type: cdktn.stringToTerraform(this._dnsManagementType),
            domain_name: cdktn.stringToTerraform(this._domainName),
            routing: ccDomainAssociationRoutingPropertyToTerraform(this._routing.internalValue),
            tags: cdktn.listMapper(ccDomainAssociationTagsPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            app_name: {
                value: cdktn.stringToHclTerraform(this._appName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            dns_management_type: {
                value: cdktn.stringToHclTerraform(this._dnsManagementType),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            domain_name: {
                value: cdktn.stringToHclTerraform(this._domainName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            routing: {
                value: ccDomainAssociationRoutingPropertyToHclTerraform(this._routing.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcDomainAssociation.RoutingProperty",
            },
            tags: {
                value: cdktn.listMapperHcl(ccDomainAssociationTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcDomainAssociation.TagsPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccDomainAssociationAliasPropertyToTerraform(struct?: CcDomainAssociation.AliasProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        alias_arn: cdktn.stringToTerraform(struct!.aliasArn),
    }
}


export function ccDomainAssociationAliasPropertyToHclTerraform(struct?: CcDomainAssociation.AliasProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        alias_arn: {
            value: cdktn.stringToHclTerraform(struct!.aliasArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDomainAssociationRedirectPropertyToTerraform(struct?: CcDomainAssociation.RedirectProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        status_code: cdktn.stringToTerraform(struct!.statusCode),
        target_url: cdktn.stringToTerraform(struct!.targetUrl),
    }
}


export function ccDomainAssociationRedirectPropertyToHclTerraform(struct?: CcDomainAssociation.RedirectProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        status_code: {
            value: cdktn.stringToHclTerraform(struct!.statusCode),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        target_url: {
            value: cdktn.stringToHclTerraform(struct!.targetUrl),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDomainAssociationRoutingPropertyToTerraform(struct?: CcDomainAssociation.RoutingProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        alias: ccDomainAssociationAliasPropertyToTerraform(struct!.alias),
        redirect: ccDomainAssociationRedirectPropertyToTerraform(struct!.redirect),
    }
}


export function ccDomainAssociationRoutingPropertyToHclTerraform(struct?: CcDomainAssociation.RoutingProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        alias: {
            value: ccDomainAssociationAliasPropertyToHclTerraform(struct!.alias),
            isBlock: true,
            type: "struct",
            storageClassType: "AliasProperty",
        },
        redirect: {
            value: ccDomainAssociationRedirectPropertyToHclTerraform(struct!.redirect),
            isBlock: true,
            type: "struct",
            storageClassType: "RedirectProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDomainAssociationTagsPropertyToTerraform(struct?: CcDomainAssociation.TagsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccDomainAssociationTagsPropertyToHclTerraform(struct?: CcDomainAssociation.TagsProperty | cdktn.IResolvable): any {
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


export namespace CcDomainAssociation {
export interface AliasProperty {
    /**
    * The ARN of the alias.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_domain_association#alias_arn CcDomainAssociation#alias_arn}
    */
    readonly aliasArn?: string;
}
export class AliasPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AliasProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._aliasArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.aliasArn = this._aliasArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AliasProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._aliasArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._aliasArn = value.aliasArn;
        }
    }

    // alias_arn - computed: true, optional: true, required: false
    private _aliasArn?: string; 
    public get aliasArn() {
        return this.getStringAttribute('alias_arn');
    }
    public set aliasArn(value: string) {
        this._aliasArn = value;
    }
    public resetAliasArn() {
        this._aliasArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get aliasArnInput() {
        return this._aliasArn;
    }
}
export interface RedirectProperty {
    /**
    * The HTTP status code of the redirect.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_domain_association#status_code CcDomainAssociation#status_code}
    */
    readonly statusCode?: string;
    /**
    * The URL to redirect to.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_domain_association#target_url CcDomainAssociation#target_url}
    */
    readonly targetUrl?: string;
}
export class RedirectPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RedirectProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._statusCode !== undefined) {
            hasAnyValues = true;
            internalValueResult.statusCode = this._statusCode;
        }
        if (this._targetUrl !== undefined) {
            hasAnyValues = true;
            internalValueResult.targetUrl = this._targetUrl;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RedirectProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._statusCode = undefined;
            this._targetUrl = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._statusCode = value.statusCode;
            this._targetUrl = value.targetUrl;
        }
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

    // target_url - computed: true, optional: true, required: false
    private _targetUrl?: string; 
    public get targetUrl() {
        return this.getStringAttribute('target_url');
    }
    public set targetUrl(value: string) {
        this._targetUrl = value;
    }
    public resetTargetUrl() {
        this._targetUrl = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get targetUrlInput() {
        return this._targetUrl;
    }
}
export interface RoutingProperty {
    /**
    * Routes the domain to an alias of an environment.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_domain_association#alias CcDomainAssociation#alias}
    */
    readonly alias?: AliasProperty;
    /**
    * Redirects requests for the domain to a URL.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_domain_association#redirect CcDomainAssociation#redirect}
    */
    readonly redirect?: RedirectProperty;
}
export class RoutingPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RoutingProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._alias?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.alias = this._alias?.internalValue;
        }
        if (this._redirect?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.redirect = this._redirect?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RoutingProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._alias.internalValue = undefined;
            this._redirect.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._alias.internalValue = value.alias;
            this._redirect.internalValue = value.redirect;
        }
    }

    // alias - computed: true, optional: true, required: false
    private _alias = new AliasPropertyOutputReference(this, "alias");
    public get alias() {
        return this._alias;
    }
    public putAlias(value: AliasProperty) {
        this._alias.internalValue = value;
    }
    public resetAlias() {
        this._alias.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get aliasInput() {
        return this._alias.internalValue;
    }

    // redirect - computed: true, optional: true, required: false
    private _redirect = new RedirectPropertyOutputReference(this, "redirect");
    public get redirect() {
        return this._redirect;
    }
    public putRedirect(value: RedirectProperty) {
        this._redirect.internalValue = value;
    }
    public resetRedirect() {
        this._redirect.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get redirectInput() {
        return this._redirect.internalValue;
    }
}
export interface TagsProperty {
    /**
    * The tag key.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_domain_association#key CcDomainAssociation#key}
    */
    readonly key?: string;
    /**
    * The tag value.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/amplifygen3_domain_association#value CcDomainAssociation#value}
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

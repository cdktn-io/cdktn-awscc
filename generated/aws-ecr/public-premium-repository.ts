// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcPublicPremiumRepositoryProps extends cdktn.TerraformMetaArguments {
    /**
    * The IDs of the AWS Marketplace products that grant access to the premium repository. Buyers entitled to any of these products can pull from the repository. You must own each product as an AWS Marketplace seller.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository#marketplace_products CcPublicPremiumRepository#marketplace_products}
    */
    readonly marketplaceProducts: string[];
    /**
    * The details about the premium repository that are displayed in the Amazon ECR Public Gallery.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_catalog_data CcPublicPremiumRepository#repository_catalog_data}
    */
    readonly repositoryCatalogData?: CcPublicPremiumRepository.RepositoryCatalogDataProperty;
    /**
    * The name to use for the premium repository. The repository name may be specified on its own (such as nginx-web-app) or it can be prepended with a namespace to group the repository into a category (such as project-a/nginx-web-app). You can't change the name after the repository is created.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_name CcPublicPremiumRepository#repository_name}
    */
    readonly repositoryName: string;
    /**
    * The JSON repository policy text to apply to the premium repository. The policy controls access for the publisher's principals. It doesn't control which buyers can pull images; their AWS Marketplace entitlements do. For more information, see https://docs.aws.amazon.com/AmazonECR/latest/public/public-repository-policy-examples.html in the Amazon ECR Public User Guide.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_policy_text CcPublicPremiumRepository#repository_policy_text}
    */
    readonly repositoryPolicyText?: string;
    /**
    * The state of the premium repository. In DRAFT, only the publisher can access the repository. In AVAILABLE, entitled buyers can pull from the repository and it can appear in the Amazon ECR Public Gallery. In HIDDEN, entitled buyers can still pull but the repository doesn't appear in the Gallery. You can create a repository in DRAFT or AVAILABLE, but not HIDDEN. If you don't specify a state, the repository is created in DRAFT. You can change DRAFT to AVAILABLE, and AVAILABLE to or from HIDDEN. You can't change the state back to DRAFT.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository#state CcPublicPremiumRepository#state}
    */
    readonly state?: string;
    /**
    * An array of key-value pairs to apply to this resource.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository#tags CcPublicPremiumRepository#tags}
    */
    readonly tags?: CcPublicPremiumRepository.TagsProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository awscc_ecr_public_premium_repository}
*/
export class CcPublicPremiumRepository extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_ecr_public_premium_repository";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcPublicPremiumRepository resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcPublicPremiumRepository to import
    * @param importFromId The id of the existing CcPublicPremiumRepository that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcPublicPremiumRepository to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_ecr_public_premium_repository", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcPublicPremiumRepository { return cfnRuntime.fromCfn(CcPublicPremiumRepository, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository awscc_ecr_public_premium_repository} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcPublicPremiumRepositoryProps
    */
    public constructor(scope: Construct, id: string, config: CcPublicPremiumRepositoryProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_ecr_public_premium_repository',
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
    public _hydrate(config: CcPublicPremiumRepositoryProps) {
        if (config.marketplaceProducts !== undefined) { this._marketplaceProducts = config.marketplaceProducts; }
        if (config.repositoryCatalogData !== undefined) { this._repositoryCatalogData.internalValue = config.repositoryCatalogData; }
        if (config.repositoryName !== undefined) { this._repositoryName = config.repositoryName; }
        if (config.repositoryPolicyText !== undefined) { this._repositoryPolicyText = config.repositoryPolicyText; }
        if (config.state !== undefined) { this._state = config.state; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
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

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // marketplace_products - computed: false, optional: false, required: true
    private _marketplaceProducts?: string[]; 
    public get marketplaceProducts() {
        return cdktn.Fn.tolist(this.getListAttribute('marketplace_products'));
    }
    public set marketplaceProducts(value: string[]) {
        this._marketplaceProducts = value;
    }
    // Temporarily expose input value. Use with caution.
    public get marketplaceProductsInput() {
        return this._marketplaceProducts;
    }

    // repository_catalog_data - computed: true, optional: true, required: false
    private _repositoryCatalogData = new CcPublicPremiumRepository.RepositoryCatalogDataPropertyOutputReference(this, "repository_catalog_data");
    public get repositoryCatalogData() {
        return this._repositoryCatalogData;
    }
    public putRepositoryCatalogData(value: CcPublicPremiumRepository.RepositoryCatalogDataProperty) {
        this._repositoryCatalogData.internalValue = value;
    }
    public resetRepositoryCatalogData() {
        this._repositoryCatalogData.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get repositoryCatalogDataInput() {
        return this._repositoryCatalogData.internalValue;
    }

    // repository_name - computed: false, optional: false, required: true
    private _repositoryName?: string; 
    public get repositoryName() {
        return this.getStringAttribute('repository_name');
    }
    public set repositoryName(value: string) {
        this._repositoryName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get repositoryNameInput() {
        return this._repositoryName;
    }

    // repository_policy_text - computed: true, optional: true, required: false
    private _repositoryPolicyText?: string; 
    public get repositoryPolicyText() {
        return this.getStringAttribute('repository_policy_text');
    }
    public set repositoryPolicyText(value: string) {
        this._repositoryPolicyText = value;
    }
    public resetRepositoryPolicyText() {
        this._repositoryPolicyText = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get repositoryPolicyTextInput() {
        return this._repositoryPolicyText;
    }

    // repository_uri - computed: true, optional: false, required: false
    public get repositoryUri() {
        return this.getStringAttribute('repository_uri');
    }

    // state - computed: true, optional: true, required: false
    private _state?: string; 
    public get state() {
        return this.getStringAttribute('state');
    }
    public set state(value: string) {
        this._state = value;
    }
    public resetState() {
        this._state = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get stateInput() {
        return this._state;
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcPublicPremiumRepository.TagsPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcPublicPremiumRepository.TagsProperty[] | cdktn.IResolvable) {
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
            marketplace_products: cdktn.listMapper(cdktn.stringToTerraform, false)(this._marketplaceProducts),
            repository_catalog_data: ccPublicPremiumRepositoryRepositoryCatalogDataPropertyToTerraform(this._repositoryCatalogData.internalValue),
            repository_name: cdktn.stringToTerraform(this._repositoryName),
            repository_policy_text: cdktn.stringToTerraform(this._repositoryPolicyText),
            state: cdktn.stringToTerraform(this._state),
            tags: cdktn.listMapper(ccPublicPremiumRepositoryTagsPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            marketplace_products: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._marketplaceProducts),
                isBlock: false,
                type: "set",
                storageClassType: "stringList",
            },
            repository_catalog_data: {
                value: ccPublicPremiumRepositoryRepositoryCatalogDataPropertyToHclTerraform(this._repositoryCatalogData.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcPublicPremiumRepository.RepositoryCatalogDataProperty",
            },
            repository_name: {
                value: cdktn.stringToHclTerraform(this._repositoryName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            repository_policy_text: {
                value: cdktn.stringToHclTerraform(this._repositoryPolicyText),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            state: {
                value: cdktn.stringToHclTerraform(this._state),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            tags: {
                value: cdktn.listMapperHcl(ccPublicPremiumRepositoryTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcPublicPremiumRepository.TagsPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccPublicPremiumRepositoryRepositoryCatalogDataPropertyToTerraform(struct?: CcPublicPremiumRepository.RepositoryCatalogDataProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        about_text: cdktn.stringToTerraform(struct!.aboutText),
        architectures: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.architectures),
        categories: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.categories),
        operating_systems: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.operatingSystems),
        repository_description: cdktn.stringToTerraform(struct!.repositoryDescription),
        usage_text: cdktn.stringToTerraform(struct!.usageText),
    }
}


export function ccPublicPremiumRepositoryRepositoryCatalogDataPropertyToHclTerraform(struct?: CcPublicPremiumRepository.RepositoryCatalogDataProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        about_text: {
            value: cdktn.stringToHclTerraform(struct!.aboutText),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        architectures: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.architectures),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
        categories: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.categories),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
        operating_systems: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.operatingSystems),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
        repository_description: {
            value: cdktn.stringToHclTerraform(struct!.repositoryDescription),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        usage_text: {
            value: cdktn.stringToHclTerraform(struct!.usageText),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccPublicPremiumRepositoryTagsPropertyToTerraform(struct?: CcPublicPremiumRepository.TagsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccPublicPremiumRepositoryTagsPropertyToHclTerraform(struct?: CcPublicPremiumRepository.TagsProperty | cdktn.IResolvable): any {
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


export namespace CcPublicPremiumRepository {
export interface RepositoryCatalogDataProperty {
    /**
    * Provide a detailed description of the repository. Identify what is included in the repository, any licensing details, or other relevant information.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository#about_text CcPublicPremiumRepository#about_text}
    */
    readonly aboutText?: string;
    /**
    * Select the system architectures that the images in your repository are compatible with.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository#architectures CcPublicPremiumRepository#architectures}
    */
    readonly architectures?: string[];
    /**
    * Select up to three categories that describe the images in your repository. Categories help buyers find the repository in the Amazon ECR Public Gallery.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository#categories CcPublicPremiumRepository#categories}
    */
    readonly categories?: string[];
    /**
    * Select the operating systems that the images in your repository are compatible with.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository#operating_systems CcPublicPremiumRepository#operating_systems}
    */
    readonly operatingSystems?: string[];
    /**
    * The description of the premium repository.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository#repository_description CcPublicPremiumRepository#repository_description}
    */
    readonly repositoryDescription?: string;
    /**
    * Provide detailed information about how to use the images in the repository. This provides context, support information, and additional usage details for users of the repository.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository#usage_text CcPublicPremiumRepository#usage_text}
    */
    readonly usageText?: string;
}
export class RepositoryCatalogDataPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RepositoryCatalogDataProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._aboutText !== undefined) {
            hasAnyValues = true;
            internalValueResult.aboutText = this._aboutText;
        }
        if (this._architectures !== undefined) {
            hasAnyValues = true;
            internalValueResult.architectures = this._architectures;
        }
        if (this._categories !== undefined) {
            hasAnyValues = true;
            internalValueResult.categories = this._categories;
        }
        if (this._operatingSystems !== undefined) {
            hasAnyValues = true;
            internalValueResult.operatingSystems = this._operatingSystems;
        }
        if (this._repositoryDescription !== undefined) {
            hasAnyValues = true;
            internalValueResult.repositoryDescription = this._repositoryDescription;
        }
        if (this._usageText !== undefined) {
            hasAnyValues = true;
            internalValueResult.usageText = this._usageText;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RepositoryCatalogDataProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._aboutText = undefined;
            this._architectures = undefined;
            this._categories = undefined;
            this._operatingSystems = undefined;
            this._repositoryDescription = undefined;
            this._usageText = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._aboutText = value.aboutText;
            this._architectures = value.architectures;
            this._categories = value.categories;
            this._operatingSystems = value.operatingSystems;
            this._repositoryDescription = value.repositoryDescription;
            this._usageText = value.usageText;
        }
    }

    // about_text - computed: true, optional: true, required: false
    private _aboutText?: string; 
    public get aboutText() {
        return this.getStringAttribute('about_text');
    }
    public set aboutText(value: string) {
        this._aboutText = value;
    }
    public resetAboutText() {
        this._aboutText = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get aboutTextInput() {
        return this._aboutText;
    }

    // architectures - computed: true, optional: true, required: false
    private _architectures?: string[]; 
    public get architectures() {
        return cdktn.Fn.tolist(this.getListAttribute('architectures'));
    }
    public set architectures(value: string[]) {
        this._architectures = value;
    }
    public resetArchitectures() {
        this._architectures = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get architecturesInput() {
        return this._architectures;
    }

    // categories - computed: true, optional: true, required: false
    private _categories?: string[]; 
    public get categories() {
        return cdktn.Fn.tolist(this.getListAttribute('categories'));
    }
    public set categories(value: string[]) {
        this._categories = value;
    }
    public resetCategories() {
        this._categories = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get categoriesInput() {
        return this._categories;
    }

    // operating_systems - computed: true, optional: true, required: false
    private _operatingSystems?: string[]; 
    public get operatingSystems() {
        return cdktn.Fn.tolist(this.getListAttribute('operating_systems'));
    }
    public set operatingSystems(value: string[]) {
        this._operatingSystems = value;
    }
    public resetOperatingSystems() {
        this._operatingSystems = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get operatingSystemsInput() {
        return this._operatingSystems;
    }

    // repository_description - computed: true, optional: true, required: false
    private _repositoryDescription?: string; 
    public get repositoryDescription() {
        return this.getStringAttribute('repository_description');
    }
    public set repositoryDescription(value: string) {
        this._repositoryDescription = value;
    }
    public resetRepositoryDescription() {
        this._repositoryDescription = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get repositoryDescriptionInput() {
        return this._repositoryDescription;
    }

    // usage_text - computed: true, optional: true, required: false
    private _usageText?: string; 
    public get usageText() {
        return this.getStringAttribute('usage_text');
    }
    public set usageText(value: string) {
        this._usageText = value;
    }
    public resetUsageText() {
        this._usageText = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get usageTextInput() {
        return this._usageText;
    }
}
export interface TagsProperty {
    /**
    * The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. 
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository#key CcPublicPremiumRepository#key}
    */
    readonly key?: string;
    /**
    * The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. 
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/ecr_public_premium_repository#value CcPublicPremiumRepository#value}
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

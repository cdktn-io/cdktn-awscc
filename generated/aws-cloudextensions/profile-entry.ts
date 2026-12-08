// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcProfileEntryProps extends cdktn.TerraformMetaArguments {
    /**
    * The capability paths to approve. Each must name a capability the extension declares, and every required capability must be approved. The list replaces any earlier approvals.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#approve CcProfileEntry#approve}
    */
    readonly approve?: string[];
    /**
    * A description of the entry.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#description CcProfileEntry#description}
    */
    readonly description?: string;
    /**
    * The IAM role the extension assumes when calling AWS services. When omitted, the entry uses the profile default.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#execution_role CcProfileEntry#execution_role}
    */
    readonly executionRole?: string;
    /**
    * The identifier of the extension this entry references, in the form namespace:name, such as aws:parameterstore.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#extension_id CcProfileEntry#extension_id}
    */
    readonly extensionId: string;
    /**
    * Options for the interfaces the extension declares, one item per interface id.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#interfaces CcProfileEntry#interfaces}
    */
    readonly interfaces?: CcProfileEntry.InterfacesProperty[] | cdktn.IResolvable;
    /**
    * The name of the entry, unique within its profile. Defaults to the name of the extension.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#name CcProfileEntry#name}
    */
    readonly name?: string;
    /**
    * The identifier of the profile this entry belongs to.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#profile_id CcProfileEntry#profile_id}
    */
    readonly profileId: string;
    /**
    * The setting values to use for this extension, as free-form JSON. Keys are the extension's setting ids and the values are validated against the extension's settings definitions. Not returned by the service; see EffectiveSettings.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#settings CcProfileEntry#settings}
    */
    readonly settings?: string;
    /**
    * Tags to assign to the profile entry.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#tags CcProfileEntry#tags}
    */
    readonly tags?: CcProfileEntry.TagsProperty[] | cdktn.IResolvable;
    /**
    * Controls which extension version this entry tracks and how it adopts new releases.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#version_policy CcProfileEntry#version_policy}
    */
    readonly versionPolicy?: CcProfileEntry.VersionPolicyProperty;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry awscc_cloudextensions_profile_entry}
*/
export class CcProfileEntry extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_cloudextensions_profile_entry";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcProfileEntry resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcProfileEntry to import
    * @param importFromId The id of the existing CcProfileEntry that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcProfileEntry to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_cloudextensions_profile_entry", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"",l:[
        {}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcProfileEntry { return cfnRuntime.fromCfn(CcProfileEntry, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry awscc_cloudextensions_profile_entry} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcProfileEntryProps
    */
    public constructor(scope: Construct, id: string, config: CcProfileEntryProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_cloudextensions_profile_entry',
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
    public _hydrate(config: CcProfileEntryProps) {
        if (config.approve !== undefined) { this._approve = config.approve; }
        if (config.description !== undefined) { this._description = config.description; }
        if (config.executionRole !== undefined) { this._executionRole = config.executionRole; }
        if (config.extensionId !== undefined) { this._extensionId = config.extensionId; }
        if (config.interfaces !== undefined) { this._interfaces.internalValue = config.interfaces; }
        if (config.name !== undefined) { this._name = config.name; }
        if (config.profileId !== undefined) { this._profileId = config.profileId; }
        if (config.settings !== undefined) { this._settings = config.settings; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
        if (config.versionPolicy !== undefined) { this._versionPolicy.internalValue = config.versionPolicy; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // approve - computed: true, optional: true, required: false
    private _approve?: string[]; 
    public get approve() {
        return this.getListAttribute('approve');
    }
    public set approve(value: string[]) {
        this._approve = value;
    }
    public resetApprove() {
        this._approve = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get approveInput() {
        return this._approve;
    }

    // approved - computed: true, optional: false, required: false
    private _approved = new CcProfileEntry.ApprovedPropertyMap(this, "approved");
    public get approved() {
        return this._approved;
    }

    // arn - computed: true, optional: false, required: false
    public get arn() {
        return this.getStringAttribute('arn');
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

    // effective_settings - computed: true, optional: false, required: false
    public get effectiveSettings() {
        return this.getStringAttribute('effective_settings');
    }

    // execution_role - computed: true, optional: true, required: false
    private _executionRole?: string; 
    public get executionRole() {
        return this.getStringAttribute('execution_role');
    }
    public set executionRole(value: string) {
        this._executionRole = value;
    }
    public resetExecutionRole() {
        this._executionRole = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get executionRoleInput() {
        return this._executionRole;
    }

    // extension_display_name - computed: true, optional: false, required: false
    public get extensionDisplayName() {
        return this.getStringAttribute('extension_display_name');
    }

    // extension_id - computed: false, optional: false, required: true
    private _extensionId?: string; 
    public get extensionId() {
        return this.getStringAttribute('extension_id');
    }
    public set extensionId(value: string) {
        this._extensionId = value;
    }
    // Temporarily expose input value. Use with caution.
    public get extensionIdInput() {
        return this._extensionId;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // inherited - computed: true, optional: false, required: false
    private _inherited = new CcProfileEntry.InheritedPropertyOutputReference(this, "inherited");
    public get inherited() {
        return this._inherited;
    }

    // interfaces - computed: true, optional: true, required: false
    private _interfaces = new CcProfileEntry.InterfacesPropertyList(this, "interfaces", false);
    public get interfaces() {
        return this._interfaces;
    }
    public putInterfaces(value: CcProfileEntry.InterfacesProperty[] | cdktn.IResolvable) {
        this._interfaces.internalValue = value;
    }
    public resetInterfaces() {
        this._interfaces.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get interfacesInput() {
        return this._interfaces.internalValue;
    }

    // latest_version - computed: true, optional: false, required: false
    public get latestVersion() {
        return this.getStringAttribute('latest_version');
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

    // profile_entry_id - computed: true, optional: false, required: false
    public get profileEntryId() {
        return this.getStringAttribute('profile_entry_id');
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

    // profile_name - computed: true, optional: false, required: false
    public get profileName() {
        return this.getStringAttribute('profile_name');
    }

    // resolved_version - computed: true, optional: false, required: false
    public get resolvedVersion() {
        return this.getStringAttribute('resolved_version');
    }

    // settings - computed: true, optional: true, required: false
    private _settings?: string; 
    public get settings() {
        return this.getStringAttribute('settings');
    }
    public set settings(value: string) {
        this._settings = value;
    }
    public resetSettings() {
        this._settings = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get settingsInput() {
        return this._settings;
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcProfileEntry.TagsPropertyList(this, "tags", false);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcProfileEntry.TagsProperty[] | cdktn.IResolvable) {
        this._tags.internalValue = value;
    }
    public resetTags() {
        this._tags.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags.internalValue;
    }

    // version_policy - computed: true, optional: true, required: false
    private _versionPolicy = new CcProfileEntry.VersionPolicyPropertyOutputReference(this, "version_policy");
    public get versionPolicy() {
        return this._versionPolicy;
    }
    public putVersionPolicy(value: CcProfileEntry.VersionPolicyProperty) {
        this._versionPolicy.internalValue = value;
    }
    public resetVersionPolicy() {
        this._versionPolicy.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get versionPolicyInput() {
        return this._versionPolicy.internalValue;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            approve: cdktn.listMapper(cdktn.stringToTerraform, false)(this._approve),
            description: cdktn.stringToTerraform(this._description),
            execution_role: cdktn.stringToTerraform(this._executionRole),
            extension_id: cdktn.stringToTerraform(this._extensionId),
            interfaces: cdktn.listMapper(ccProfileEntryInterfacesPropertyToTerraform, false)(this._interfaces.internalValue),
            name: cdktn.stringToTerraform(this._name),
            profile_id: cdktn.stringToTerraform(this._profileId),
            settings: cdktn.stringToTerraform(this._settings),
            tags: cdktn.listMapper(ccProfileEntryTagsPropertyToTerraform, false)(this._tags.internalValue),
            version_policy: ccProfileEntryVersionPolicyPropertyToTerraform(this._versionPolicy.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            approve: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._approve),
                isBlock: false,
                type: "list",
                storageClassType: "stringList",
            },
            description: {
                value: cdktn.stringToHclTerraform(this._description),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            execution_role: {
                value: cdktn.stringToHclTerraform(this._executionRole),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            extension_id: {
                value: cdktn.stringToHclTerraform(this._extensionId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            interfaces: {
                value: cdktn.listMapperHcl(ccProfileEntryInterfacesPropertyToHclTerraform, false)(this._interfaces.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcProfileEntry.InterfacesPropertyList",
            },
            name: {
                value: cdktn.stringToHclTerraform(this._name),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            profile_id: {
                value: cdktn.stringToHclTerraform(this._profileId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            settings: {
                value: cdktn.stringToHclTerraform(this._settings),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            tags: {
                value: cdktn.listMapperHcl(ccProfileEntryTagsPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcProfileEntry.TagsPropertyList",
            },
            version_policy: {
                value: ccProfileEntryVersionPolicyPropertyToHclTerraform(this._versionPolicy.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcProfileEntry.VersionPolicyProperty",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccProfileEntryAwsPropertyToTerraform(struct?: CcProfileEntry.AwsProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccProfileEntryAwsPropertyToHclTerraform(struct?: CcProfileEntry.AwsProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccProfileEntryExecPropertyToTerraform(struct?: CcProfileEntry.ExecProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccProfileEntryExecPropertyToHclTerraform(struct?: CcProfileEntry.ExecProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccProfileEntryFilesystemPropertyToTerraform(struct?: CcProfileEntry.FilesystemProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccProfileEntryFilesystemPropertyToHclTerraform(struct?: CcProfileEntry.FilesystemProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccProfileEntryApprovedPropertyToTerraform(struct?: CcProfileEntry.ApprovedProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccProfileEntryApprovedPropertyToHclTerraform(struct?: CcProfileEntry.ApprovedProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyPropertyToTerraform(struct?: CcProfileEntry.InheritedInterfaceDefaultsHttpAuthenticationExtensionKeyProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccProfileEntryInheritedInterfaceDefaultsHttpAuthenticationExtensionKeyPropertyToHclTerraform(struct?: CcProfileEntry.InheritedInterfaceDefaultsHttpAuthenticationExtensionKeyProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccProfileEntryInheritedInterfaceDefaultsHttpAuthenticationPropertyToTerraform(struct?: CcProfileEntry.InheritedInterfaceDefaultsHttpAuthenticationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccProfileEntryInheritedInterfaceDefaultsHttpAuthenticationPropertyToHclTerraform(struct?: CcProfileEntry.InheritedInterfaceDefaultsHttpAuthenticationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccProfileEntryInheritedInterfaceDefaultsHttpPropertyToTerraform(struct?: CcProfileEntry.InheritedInterfaceDefaultsHttpProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccProfileEntryInheritedInterfaceDefaultsHttpPropertyToHclTerraform(struct?: CcProfileEntry.InheritedInterfaceDefaultsHttpProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccProfileEntryInterfaceDefaultsPropertyToTerraform(struct?: CcProfileEntry.InterfaceDefaultsProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccProfileEntryInterfaceDefaultsPropertyToHclTerraform(struct?: CcProfileEntry.InterfaceDefaultsProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccProfileEntryInheritedPropertyToTerraform(struct?: CcProfileEntry.InheritedProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccProfileEntryInheritedPropertyToHclTerraform(struct?: CcProfileEntry.InheritedProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccProfileEntrySecretKeyPropertyToTerraform(struct?: CcProfileEntry.SecretKeyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        literal: cdktn.stringToTerraform(struct!.literal),
        reference: cdktn.stringToTerraform(struct!.reference),
    }
}


export function ccProfileEntrySecretKeyPropertyToHclTerraform(struct?: CcProfileEntry.SecretKeyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        literal: {
            value: cdktn.stringToHclTerraform(struct!.literal),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        reference: {
            value: cdktn.stringToHclTerraform(struct!.reference),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccProfileEntryInterfacesHttpAuthenticationExtensionKeyPropertyToTerraform(struct?: CcProfileEntry.InterfacesHttpAuthenticationExtensionKeyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        access_key_id: cdktn.stringToTerraform(struct!.accessKeyId),
        secret_key: ccProfileEntrySecretKeyPropertyToTerraform(struct!.secretKey),
    }
}


export function ccProfileEntryInterfacesHttpAuthenticationExtensionKeyPropertyToHclTerraform(struct?: CcProfileEntry.InterfacesHttpAuthenticationExtensionKeyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        access_key_id: {
            value: cdktn.stringToHclTerraform(struct!.accessKeyId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        secret_key: {
            value: ccProfileEntrySecretKeyPropertyToHclTerraform(struct!.secretKey),
            isBlock: true,
            type: "struct",
            storageClassType: "SecretKeyProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccProfileEntryInterfacesHttpAuthenticationPropertyToTerraform(struct?: CcProfileEntry.InterfacesHttpAuthenticationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        extension_key: ccProfileEntryInterfacesHttpAuthenticationExtensionKeyPropertyToTerraform(struct!.extensionKey),
        none: cdktn.booleanToTerraform(struct!.none),
        runtime_credentials: cdktn.stringToTerraform(struct!.runtimeCredentials),
    }
}


export function ccProfileEntryInterfacesHttpAuthenticationPropertyToHclTerraform(struct?: CcProfileEntry.InterfacesHttpAuthenticationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        extension_key: {
            value: ccProfileEntryInterfacesHttpAuthenticationExtensionKeyPropertyToHclTerraform(struct!.extensionKey),
            isBlock: true,
            type: "struct",
            storageClassType: "InterfacesHttpAuthenticationExtensionKeyProperty",
        },
        none: {
            value: cdktn.booleanToHclTerraform(struct!.none),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        runtime_credentials: {
            value: cdktn.stringToHclTerraform(struct!.runtimeCredentials),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccProfileEntryInterfacesHttpPropertyToTerraform(struct?: CcProfileEntry.InterfacesHttpProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        authentication: ccProfileEntryInterfacesHttpAuthenticationPropertyToTerraform(struct!.authentication),
        base_path: cdktn.stringToTerraform(struct!.basePath),
    }
}


export function ccProfileEntryInterfacesHttpPropertyToHclTerraform(struct?: CcProfileEntry.InterfacesHttpProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        authentication: {
            value: ccProfileEntryInterfacesHttpAuthenticationPropertyToHclTerraform(struct!.authentication),
            isBlock: true,
            type: "struct",
            storageClassType: "InterfacesHttpAuthenticationProperty",
        },
        base_path: {
            value: cdktn.stringToHclTerraform(struct!.basePath),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccProfileEntryInterfacesPropertyToTerraform(struct?: CcProfileEntry.InterfacesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        http: ccProfileEntryInterfacesHttpPropertyToTerraform(struct!.http),
        interface_id: cdktn.stringToTerraform(struct!.interfaceId),
    }
}


export function ccProfileEntryInterfacesPropertyToHclTerraform(struct?: CcProfileEntry.InterfacesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        http: {
            value: ccProfileEntryInterfacesHttpPropertyToHclTerraform(struct!.http),
            isBlock: true,
            type: "struct",
            storageClassType: "InterfacesHttpProperty",
        },
        interface_id: {
            value: cdktn.stringToHclTerraform(struct!.interfaceId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccProfileEntryTagsPropertyToTerraform(struct?: CcProfileEntry.TagsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccProfileEntryTagsPropertyToHclTerraform(struct?: CcProfileEntry.TagsProperty | cdktn.IResolvable): any {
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


export function ccProfileEntryVersionPolicyPropertyToTerraform(struct?: CcProfileEntry.VersionPolicyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        update_strategy: cdktn.stringToTerraform(struct!.updateStrategy),
        version_selector: cdktn.stringToTerraform(struct!.versionSelector),
    }
}


export function ccProfileEntryVersionPolicyPropertyToHclTerraform(struct?: CcProfileEntry.VersionPolicyProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        update_strategy: {
            value: cdktn.stringToHclTerraform(struct!.updateStrategy),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        version_selector: {
            value: cdktn.stringToHclTerraform(struct!.versionSelector),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export namespace CcProfileEntry {
export interface AwsProperty {
}
export class AwsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AwsProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AwsProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // services - computed: true, optional: false, required: false
    private _services = new cdktn.StringListMap(this, "services");
    public get services() {
        return this._services;
    }
}
export interface ExecProperty {
}
export class ExecPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ExecProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ExecProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // args - computed: true, optional: false, required: false
    public get args() {
        return this.getListAttribute('args');
    }

    // command - computed: true, optional: false, required: false
    public get command() {
        return this.getStringAttribute('command');
    }

    // timeout_in_seconds - computed: true, optional: false, required: false
    public get timeoutInSeconds() {
        return this.getNumberAttribute('timeout_in_seconds');
    }
}
export interface FilesystemProperty {
}
export class FilesystemPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): FilesystemProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: FilesystemProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // access_mode - computed: true, optional: false, required: false
    public get accessMode() {
        return this.getStringAttribute('access_mode');
    }

    // create_mode - computed: true, optional: false, required: false
    public get createMode() {
        return this.getStringAttribute('create_mode');
    }

    // directory - computed: true, optional: false, required: false
    public get directory() {
        return this.getStringAttribute('directory');
    }

    // paths - computed: true, optional: false, required: false
    public get paths() {
        return this.getListAttribute('paths');
    }
}
export interface ApprovedProperty {
}
export class ApprovedPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    * @param complexObjectKey the key of this item in the map
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectKey: string) {
        super(terraformResource, terraformAttribute, false, complexObjectKey);
    }

    public get internalValue(): ApprovedProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ApprovedProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // aws - computed: true, optional: false, required: false
    private _aws = new AwsPropertyOutputReference(this, "aws");
    public get aws() {
        return this._aws;
    }

    // exec - computed: true, optional: false, required: false
    private _exec = new ExecPropertyOutputReference(this, "exec");
    public get exec() {
        return this._exec;
    }

    // filesystem - computed: true, optional: false, required: false
    private _filesystem = new FilesystemPropertyOutputReference(this, "filesystem");
    public get filesystem() {
        return this._filesystem;
    }
}

export class ApprovedPropertyMap extends cdktn.ComplexMap {

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute);
    }

    /**
    * @param key the key of the item to return
    */
    public get(key: string): ApprovedPropertyOutputReference {
        return new ApprovedPropertyOutputReference(this.terraformResource, this.terraformAttribute, key);
    }
}
export interface InheritedInterfaceDefaultsHttpAuthenticationExtensionKeyProperty {
}
export class InheritedInterfaceDefaultsHttpAuthenticationExtensionKeyPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InheritedInterfaceDefaultsHttpAuthenticationExtensionKeyProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InheritedInterfaceDefaultsHttpAuthenticationExtensionKeyProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // access_key_id - computed: true, optional: false, required: false
    public get accessKeyId() {
        return this.getStringAttribute('access_key_id');
    }
}
export interface InheritedInterfaceDefaultsHttpAuthenticationProperty {
}
export class InheritedInterfaceDefaultsHttpAuthenticationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InheritedInterfaceDefaultsHttpAuthenticationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InheritedInterfaceDefaultsHttpAuthenticationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // extension_key - computed: true, optional: false, required: false
    private _extensionKey = new InheritedInterfaceDefaultsHttpAuthenticationExtensionKeyPropertyOutputReference(this, "extension_key");
    public get extensionKey() {
        return this._extensionKey;
    }

    // none - computed: true, optional: false, required: false
    public get none() {
        return this.getBooleanAttribute('none');
    }

    // runtime_credentials - computed: true, optional: false, required: false
    public get runtimeCredentials() {
        return this.getStringAttribute('runtime_credentials');
    }
}
export interface InheritedInterfaceDefaultsHttpProperty {
}
export class InheritedInterfaceDefaultsHttpPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InheritedInterfaceDefaultsHttpProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InheritedInterfaceDefaultsHttpProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // authentication - computed: true, optional: false, required: false
    private _authentication = new InheritedInterfaceDefaultsHttpAuthenticationPropertyOutputReference(this, "authentication");
    public get authentication() {
        return this._authentication;
    }
}
export interface InterfaceDefaultsProperty {
}
export class InterfaceDefaultsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InterfaceDefaultsProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InterfaceDefaultsProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // http - computed: true, optional: false, required: false
    private _http = new InheritedInterfaceDefaultsHttpPropertyOutputReference(this, "http");
    public get http() {
        return this._http;
    }
}
export interface InheritedProperty {
}
export class InheritedPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InheritedProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InheritedProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // execution_role - computed: true, optional: false, required: false
    public get executionRole() {
        return this.getStringAttribute('execution_role');
    }

    // interface_defaults - computed: true, optional: false, required: false
    private _interfaceDefaults = new InterfaceDefaultsPropertyOutputReference(this, "interface_defaults");
    public get interfaceDefaults() {
        return this._interfaceDefaults;
    }
}
export interface SecretKeyProperty {
    /**
    * The secret key value supplied inline.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#literal CcProfileEntry#literal}
    */
    readonly literal?: string;
    /**
    * The ARN of a Secrets Manager secret holding the secret key.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#reference CcProfileEntry#reference}
    */
    readonly reference?: string;
}
export class SecretKeyPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SecretKeyProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._literal !== undefined) {
            hasAnyValues = true;
            internalValueResult.literal = this._literal;
        }
        if (this._reference !== undefined) {
            hasAnyValues = true;
            internalValueResult.reference = this._reference;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SecretKeyProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._literal = undefined;
            this._reference = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._literal = value.literal;
            this._reference = value.reference;
        }
    }

    // literal - computed: true, optional: true, required: false
    private _literal?: string; 
    public get literal() {
        return this.getStringAttribute('literal');
    }
    public set literal(value: string) {
        this._literal = value;
    }
    public resetLiteral() {
        this._literal = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get literalInput() {
        return this._literal;
    }

    // reference - computed: true, optional: true, required: false
    private _reference?: string; 
    public get reference() {
        return this.getStringAttribute('reference');
    }
    public set reference(value: string) {
        this._reference = value;
    }
    public resetReference() {
        this._reference = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get referenceInput() {
        return this._reference;
    }
}
export interface InterfacesHttpAuthenticationExtensionKeyProperty {
    /**
    * The service-generated access key id.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#access_key_id CcProfileEntry#access_key_id}
    */
    readonly accessKeyId?: string;
    /**
    * The secret key, supplied inline or by reference to a Secrets Manager secret. Omit it to have the service generate one.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#secret_key CcProfileEntry#secret_key}
    */
    readonly secretKey?: SecretKeyProperty;
}
export class InterfacesHttpAuthenticationExtensionKeyPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InterfacesHttpAuthenticationExtensionKeyProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._accessKeyId !== undefined) {
            hasAnyValues = true;
            internalValueResult.accessKeyId = this._accessKeyId;
        }
        if (this._secretKey?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.secretKey = this._secretKey?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InterfacesHttpAuthenticationExtensionKeyProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._accessKeyId = undefined;
            this._secretKey.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._accessKeyId = value.accessKeyId;
            this._secretKey.internalValue = value.secretKey;
        }
    }

    // access_key_id - computed: true, optional: true, required: false
    private _accessKeyId?: string; 
    public get accessKeyId() {
        return this.getStringAttribute('access_key_id');
    }
    public set accessKeyId(value: string) {
        this._accessKeyId = value;
    }
    public resetAccessKeyId() {
        this._accessKeyId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get accessKeyIdInput() {
        return this._accessKeyId;
    }

    // secret_key - computed: true, optional: true, required: false
    private _secretKey = new SecretKeyPropertyOutputReference(this, "secret_key");
    public get secretKey() {
        return this._secretKey;
    }
    public putSecretKey(value: SecretKeyProperty) {
        this._secretKey.internalValue = value;
    }
    public resetSecretKey() {
        this._secretKey.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get secretKeyInput() {
        return this._secretKey.internalValue;
    }
}
export interface InterfacesHttpAuthenticationProperty {
    /**
    * Clients sign their requests with SigV4 using a key the service issues for the interface.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#extension_key CcProfileEntry#extension_key}
    */
    readonly extensionKey?: InterfacesHttpAuthenticationExtensionKeyProperty;
    /**
    * Whether clients may interact with the extension interface without authenticating.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#none CcProfileEntry#none}
    */
    readonly none?: boolean | cdktn.IResolvable;
    /**
    * Clients sign their requests with SigV4 using the AWS credentials the runtime holds.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#runtime_credentials CcProfileEntry#runtime_credentials}
    */
    readonly runtimeCredentials?: string;
}
export class InterfacesHttpAuthenticationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InterfacesHttpAuthenticationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._extensionKey?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.extensionKey = this._extensionKey?.internalValue;
        }
        if (this._none !== undefined) {
            hasAnyValues = true;
            internalValueResult.none = this._none;
        }
        if (this._runtimeCredentials !== undefined) {
            hasAnyValues = true;
            internalValueResult.runtimeCredentials = this._runtimeCredentials;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InterfacesHttpAuthenticationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._extensionKey.internalValue = undefined;
            this._none = undefined;
            this._runtimeCredentials = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._extensionKey.internalValue = value.extensionKey;
            this._none = value.none;
            this._runtimeCredentials = value.runtimeCredentials;
        }
    }

    // extension_key - computed: true, optional: true, required: false
    private _extensionKey = new InterfacesHttpAuthenticationExtensionKeyPropertyOutputReference(this, "extension_key");
    public get extensionKey() {
        return this._extensionKey;
    }
    public putExtensionKey(value: InterfacesHttpAuthenticationExtensionKeyProperty) {
        this._extensionKey.internalValue = value;
    }
    public resetExtensionKey() {
        this._extensionKey.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get extensionKeyInput() {
        return this._extensionKey.internalValue;
    }

    // none - computed: true, optional: true, required: false
    private _none?: boolean | cdktn.IResolvable; 
    public get none() {
        return this.getBooleanAttribute('none');
    }
    public set none(value: boolean | cdktn.IResolvable) {
        this._none = value;
    }
    public resetNone() {
        this._none = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get noneInput() {
        return this._none;
    }

    // runtime_credentials - computed: true, optional: true, required: false
    private _runtimeCredentials?: string; 
    public get runtimeCredentials() {
        return this.getStringAttribute('runtime_credentials');
    }
    public set runtimeCredentials(value: string) {
        this._runtimeCredentials = value;
    }
    public resetRuntimeCredentials() {
        this._runtimeCredentials = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get runtimeCredentialsInput() {
        return this._runtimeCredentials;
    }
}
export interface InterfacesHttpProperty {
    /**
    * How clients authenticate to the interface. When omitted, the interface uses the profile default.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#authentication CcProfileEntry#authentication}
    */
    readonly authentication?: InterfacesHttpAuthenticationProperty;
    /**
    * The base path the service serves the interface under, one path segment without a slash.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#base_path CcProfileEntry#base_path}
    */
    readonly basePath?: string;
}
export class InterfacesHttpPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): InterfacesHttpProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._authentication?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.authentication = this._authentication?.internalValue;
        }
        if (this._basePath !== undefined) {
            hasAnyValues = true;
            internalValueResult.basePath = this._basePath;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InterfacesHttpProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._authentication.internalValue = undefined;
            this._basePath = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._authentication.internalValue = value.authentication;
            this._basePath = value.basePath;
        }
    }

    // authentication - computed: true, optional: true, required: false
    private _authentication = new InterfacesHttpAuthenticationPropertyOutputReference(this, "authentication");
    public get authentication() {
        return this._authentication;
    }
    public putAuthentication(value: InterfacesHttpAuthenticationProperty) {
        this._authentication.internalValue = value;
    }
    public resetAuthentication() {
        this._authentication.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get authenticationInput() {
        return this._authentication.internalValue;
    }

    // base_path - computed: true, optional: true, required: false
    private _basePath?: string; 
    public get basePath() {
        return this.getStringAttribute('base_path');
    }
    public set basePath(value: string) {
        this._basePath = value;
    }
    public resetBasePath() {
        this._basePath = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get basePathInput() {
        return this._basePath;
    }
}
export interface InterfacesProperty {
    /**
    * Options for an HTTP interface.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#http CcProfileEntry#http}
    */
    readonly http?: InterfacesHttpProperty;
    /**
    * The id of an interface the extension declares.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#interface_id CcProfileEntry#interface_id}
    */
    readonly interfaceId?: string;
}
export class InterfacesPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): InterfacesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._http?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.http = this._http?.internalValue;
        }
        if (this._interfaceId !== undefined) {
            hasAnyValues = true;
            internalValueResult.interfaceId = this._interfaceId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: InterfacesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._http.internalValue = undefined;
            this._interfaceId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._http.internalValue = value.http;
            this._interfaceId = value.interfaceId;
        }
    }

    // http - computed: true, optional: true, required: false
    private _http = new InterfacesHttpPropertyOutputReference(this, "http");
    public get http() {
        return this._http;
    }
    public putHttp(value: InterfacesHttpProperty) {
        this._http.internalValue = value;
    }
    public resetHttp() {
        this._http.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get httpInput() {
        return this._http.internalValue;
    }

    // interface_id - computed: true, optional: true, required: false
    private _interfaceId?: string; 
    public get interfaceId() {
        return this.getStringAttribute('interface_id');
    }
    public set interfaceId(value: string) {
        this._interfaceId = value;
    }
    public resetInterfaceId() {
        this._interfaceId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get interfaceIdInput() {
        return this._interfaceId;
    }
}

export class InterfacesPropertyList extends cdktn.ComplexList {
    public internalValue? : InterfacesProperty[] | cdktn.IResolvable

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
    public get(index: number): InterfacesPropertyOutputReference {
        return new InterfacesPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface TagsProperty {
    /**
    * The key of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#key CcProfileEntry#key}
    */
    readonly key?: string;
    /**
    * The value of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#value CcProfileEntry#value}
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
export interface VersionPolicyProperty {
    /**
    * The update strategy to use when a new extension version is available.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#update_strategy CcProfileEntry#update_strategy}
    */
    readonly updateStrategy?: string;
    /**
    * An optional version selector that constrains which extension versions are eligible.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudextensions_profile_entry#version_selector CcProfileEntry#version_selector}
    */
    readonly versionSelector?: string;
}
export class VersionPolicyPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): VersionPolicyProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._updateStrategy !== undefined) {
            hasAnyValues = true;
            internalValueResult.updateStrategy = this._updateStrategy;
        }
        if (this._versionSelector !== undefined) {
            hasAnyValues = true;
            internalValueResult.versionSelector = this._versionSelector;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: VersionPolicyProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._updateStrategy = undefined;
            this._versionSelector = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._updateStrategy = value.updateStrategy;
            this._versionSelector = value.versionSelector;
        }
    }

    // update_strategy - computed: true, optional: true, required: false
    private _updateStrategy?: string; 
    public get updateStrategy() {
        return this.getStringAttribute('update_strategy');
    }
    public set updateStrategy(value: string) {
        this._updateStrategy = value;
    }
    public resetUpdateStrategy() {
        this._updateStrategy = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get updateStrategyInput() {
        return this._updateStrategy;
    }

    // version_selector - computed: true, optional: true, required: false
    private _versionSelector?: string; 
    public get versionSelector() {
        return this.getStringAttribute('version_selector');
    }
    public set versionSelector(value: string) {
        this._versionSelector = value;
    }
    public resetVersionSelector() {
        this._versionSelector = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get versionSelectorInput() {
        return this._versionSelector;
    }
}
}

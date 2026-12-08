// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcCatalogProps extends cdktn.TerraformMetaArguments {
    /**
    * Allows third-party engines to access data in Amazon S3 locations that are registered with Lake Formation.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#allow_full_table_external_data_access CcCatalog#allow_full_table_external_data_access}
    */
    readonly allowFullTableExternalDataAccess?: string;
    /**
    * A structure that specifies data lake access properties and other custom properties.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#catalog_properties CcCatalog#catalog_properties}
    */
    readonly catalogProperties?: CcCatalog.CatalogPropertiesProperty;
    /**
    * An array of PrincipalPermissions objects for default database permissions.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#create_database_default_permissions CcCatalog#create_database_default_permissions}
    */
    readonly createDatabaseDefaultPermissions?: CcCatalog.PrincipalPermissionsProperty[] | cdktn.IResolvable;
    /**
    * An array of PrincipalPermissions objects for default table permissions.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#create_table_default_permissions CcCatalog#create_table_default_permissions}
    */
    readonly createTableDefaultPermissions?: CcCatalog.CreateTableDefaultPermissionsProperty[] | cdktn.IResolvable;
    /**
    * A description of the catalog.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#description CcCatalog#description}
    */
    readonly description?: string;
    /**
    * A FederatedCatalog structure that references an entity outside the Glue Data Catalog.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#federated_catalog CcCatalog#federated_catalog}
    */
    readonly federatedCatalog?: CcCatalog.FederatedCatalogProperty;
    /**
    * The name of the catalog to create.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#name CcCatalog#name}
    */
    readonly name: string;
    /**
    * Specifies whether to overwrite child resource permissions with the default permissions.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#overwrite_child_resource_permissions_with_default CcCatalog#overwrite_child_resource_permissions_with_default}
    */
    readonly overwriteChildResourcePermissionsWithDefault?: string;
    /**
    * A map of key-value pairs that define parameters and properties of the catalog.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#parameters CcCatalog#parameters}
    */
    readonly parameters?: { [key: string]: string };
    /**
    * An array of key-value pairs to apply to this resource.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#tags CcCatalog#tags}
    */
    readonly tags?: CcCatalog.TagProperty[] | cdktn.IResolvable;
    /**
    * A structure that describes a target catalog for resource linking.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#target_redshift_catalog CcCatalog#target_redshift_catalog}
    */
    readonly targetRedshiftCatalog?: CcCatalog.TargetRedshiftCatalogProperty;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog awscc_glue_catalog}
*/
export class CcCatalog extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_glue_catalog";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcCatalog resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcCatalog to import
    * @param importFromId The id of the existing CcCatalog that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcCatalog to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_glue_catalog", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::Glue::Catalog",l:[
        {AllowFullTableExternalDataAccess:1,CatalogProperties:"@1",CreateDatabaseDefaultPermissions:"[@3]",CreateTableDefaultPermissions:"[@3]",Description:1,FederatedCatalog:"@5",Name:1,OverwriteChildResourcePermissionsWithDefault:1,Parameters:"<s>",Tags:"(@6)",TargetRedshiftCatalog:"@7"},
        {CustomProperties:0,DataLakeAccessProperties:"@2"},
        {AllowFullTableExternalDataAccess:1,CatalogType:1,DataLakeAccess:"b",DataTransferRole:1,KmsKey:1,ManagedWorkgroupName:0,ManagedWorkgroupStatus:0,RedshiftDatabaseName:0},
        {Permissions:"[s]",Principal:"@4"},
        {DataLakePrincipalIdentifier:1},
        {ConnectionName:1,Identifier:1},
        {Key:1,Value:1},
        {CatalogArn:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcCatalog { return cfnRuntime.fromCfn(CcCatalog, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog awscc_glue_catalog} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcCatalogProps
    */
    public constructor(scope: Construct, id: string, config: CcCatalogProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_glue_catalog',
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
    public _hydrate(config: CcCatalogProps) {
        if (config.allowFullTableExternalDataAccess !== undefined) { this._allowFullTableExternalDataAccess = config.allowFullTableExternalDataAccess; }
        if (config.catalogProperties !== undefined) { this._catalogProperties.internalValue = config.catalogProperties; }
        if (config.createDatabaseDefaultPermissions !== undefined) { this._createDatabaseDefaultPermissions.internalValue = config.createDatabaseDefaultPermissions; }
        if (config.createTableDefaultPermissions !== undefined) { this._createTableDefaultPermissions.internalValue = config.createTableDefaultPermissions; }
        if (config.description !== undefined) { this._description = config.description; }
        if (config.federatedCatalog !== undefined) { this._federatedCatalog.internalValue = config.federatedCatalog; }
        if (config.name !== undefined) { this._name = config.name; }
        if (config.overwriteChildResourcePermissionsWithDefault !== undefined) { this._overwriteChildResourcePermissionsWithDefault = config.overwriteChildResourcePermissionsWithDefault; }
        if (config.parameters !== undefined) { this._parameters = config.parameters; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
        if (config.targetRedshiftCatalog !== undefined) { this._targetRedshiftCatalog.internalValue = config.targetRedshiftCatalog; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // allow_full_table_external_data_access - computed: true, optional: true, required: false
    private _allowFullTableExternalDataAccess?: string; 
    public get allowFullTableExternalDataAccess() {
        return this.getStringAttribute('allow_full_table_external_data_access');
    }
    public set allowFullTableExternalDataAccess(value: string) {
        this._allowFullTableExternalDataAccess = value;
    }
    public resetAllowFullTableExternalDataAccess() {
        this._allowFullTableExternalDataAccess = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get allowFullTableExternalDataAccessInput() {
        return this._allowFullTableExternalDataAccess;
    }

    // catalog_id - computed: true, optional: false, required: false
    public get catalogId() {
        return this.getStringAttribute('catalog_id');
    }

    // catalog_properties - computed: true, optional: true, required: false
    private _catalogProperties = new CcCatalog.CatalogPropertiesPropertyOutputReference(this, "catalog_properties");
    public get catalogProperties() {
        return this._catalogProperties;
    }
    public putCatalogProperties(value: CcCatalog.CatalogPropertiesProperty) {
        this._catalogProperties.internalValue = value;
    }
    public resetCatalogProperties() {
        this._catalogProperties.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get catalogPropertiesInput() {
        return this._catalogProperties.internalValue;
    }

    // create_database_default_permissions - computed: true, optional: true, required: false
    private _createDatabaseDefaultPermissions = new CcCatalog.PrincipalPermissionsPropertyList(this, "create_database_default_permissions", false);
    public get createDatabaseDefaultPermissions() {
        return this._createDatabaseDefaultPermissions;
    }
    public putCreateDatabaseDefaultPermissions(value: CcCatalog.PrincipalPermissionsProperty[] | cdktn.IResolvable) {
        this._createDatabaseDefaultPermissions.internalValue = value;
    }
    public resetCreateDatabaseDefaultPermissions() {
        this._createDatabaseDefaultPermissions.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get createDatabaseDefaultPermissionsInput() {
        return this._createDatabaseDefaultPermissions.internalValue;
    }

    // create_table_default_permissions - computed: true, optional: true, required: false
    private _createTableDefaultPermissions = new CcCatalog.CreateTableDefaultPermissionsPropertyList(this, "create_table_default_permissions", false);
    public get createTableDefaultPermissions() {
        return this._createTableDefaultPermissions;
    }
    public putCreateTableDefaultPermissions(value: CcCatalog.CreateTableDefaultPermissionsProperty[] | cdktn.IResolvable) {
        this._createTableDefaultPermissions.internalValue = value;
    }
    public resetCreateTableDefaultPermissions() {
        this._createTableDefaultPermissions.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get createTableDefaultPermissionsInput() {
        return this._createTableDefaultPermissions.internalValue;
    }

    // create_time - computed: true, optional: false, required: false
    public get createTime() {
        return this.getStringAttribute('create_time');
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

    // federated_catalog - computed: true, optional: true, required: false
    private _federatedCatalog = new CcCatalog.FederatedCatalogPropertyOutputReference(this, "federated_catalog");
    public get federatedCatalog() {
        return this._federatedCatalog;
    }
    public putFederatedCatalog(value: CcCatalog.FederatedCatalogProperty) {
        this._federatedCatalog.internalValue = value;
    }
    public resetFederatedCatalog() {
        this._federatedCatalog.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get federatedCatalogInput() {
        return this._federatedCatalog.internalValue;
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

    // overwrite_child_resource_permissions_with_default - computed: true, optional: true, required: false
    private _overwriteChildResourcePermissionsWithDefault?: string; 
    public get overwriteChildResourcePermissionsWithDefault() {
        return this.getStringAttribute('overwrite_child_resource_permissions_with_default');
    }
    public set overwriteChildResourcePermissionsWithDefault(value: string) {
        this._overwriteChildResourcePermissionsWithDefault = value;
    }
    public resetOverwriteChildResourcePermissionsWithDefault() {
        this._overwriteChildResourcePermissionsWithDefault = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get overwriteChildResourcePermissionsWithDefaultInput() {
        return this._overwriteChildResourcePermissionsWithDefault;
    }

    // parameters - computed: true, optional: true, required: false
    private _parameters?: { [key: string]: string }; 
    public get parameters() {
        return this.getStringMapAttribute('parameters');
    }
    public set parameters(value: { [key: string]: string }) {
        this._parameters = value;
    }
    public resetParameters() {
        this._parameters = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get parametersInput() {
        return this._parameters;
    }

    // resource_arn - computed: true, optional: false, required: false
    public get resourceArn() {
        return this.getStringAttribute('resource_arn');
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcCatalog.TagPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcCatalog.TagProperty[] | cdktn.IResolvable) {
        this._tags.internalValue = value;
    }
    public resetTags() {
        this._tags.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags.internalValue;
    }

    // target_redshift_catalog - computed: true, optional: true, required: false
    private _targetRedshiftCatalog = new CcCatalog.TargetRedshiftCatalogPropertyOutputReference(this, "target_redshift_catalog");
    public get targetRedshiftCatalog() {
        return this._targetRedshiftCatalog;
    }
    public putTargetRedshiftCatalog(value: CcCatalog.TargetRedshiftCatalogProperty) {
        this._targetRedshiftCatalog.internalValue = value;
    }
    public resetTargetRedshiftCatalog() {
        this._targetRedshiftCatalog.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get targetRedshiftCatalogInput() {
        return this._targetRedshiftCatalog.internalValue;
    }

    // update_time - computed: true, optional: false, required: false
    public get updateTime() {
        return this.getStringAttribute('update_time');
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            allow_full_table_external_data_access: cdktn.stringToTerraform(this._allowFullTableExternalDataAccess),
            catalog_properties: ccCatalogCatalogPropertiesPropertyToTerraform(this._catalogProperties.internalValue),
            create_database_default_permissions: cdktn.listMapper(ccCatalogPrincipalPermissionsPropertyToTerraform, false)(this._createDatabaseDefaultPermissions.internalValue),
            create_table_default_permissions: cdktn.listMapper(ccCatalogCreateTableDefaultPermissionsPropertyToTerraform, false)(this._createTableDefaultPermissions.internalValue),
            description: cdktn.stringToTerraform(this._description),
            federated_catalog: ccCatalogFederatedCatalogPropertyToTerraform(this._federatedCatalog.internalValue),
            name: cdktn.stringToTerraform(this._name),
            overwrite_child_resource_permissions_with_default: cdktn.stringToTerraform(this._overwriteChildResourcePermissionsWithDefault),
            parameters: cdktn.hashMapper(cdktn.stringToTerraform)(this._parameters),
            tags: cdktn.listMapper(ccCatalogTagPropertyToTerraform, false)(this._tags.internalValue),
            target_redshift_catalog: ccCatalogTargetRedshiftCatalogPropertyToTerraform(this._targetRedshiftCatalog.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            allow_full_table_external_data_access: {
                value: cdktn.stringToHclTerraform(this._allowFullTableExternalDataAccess),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            catalog_properties: {
                value: ccCatalogCatalogPropertiesPropertyToHclTerraform(this._catalogProperties.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcCatalog.CatalogPropertiesProperty",
            },
            create_database_default_permissions: {
                value: cdktn.listMapperHcl(ccCatalogPrincipalPermissionsPropertyToHclTerraform, false)(this._createDatabaseDefaultPermissions.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcCatalog.PrincipalPermissionsPropertyList",
            },
            create_table_default_permissions: {
                value: cdktn.listMapperHcl(ccCatalogCreateTableDefaultPermissionsPropertyToHclTerraform, false)(this._createTableDefaultPermissions.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcCatalog.CreateTableDefaultPermissionsPropertyList",
            },
            description: {
                value: cdktn.stringToHclTerraform(this._description),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            federated_catalog: {
                value: ccCatalogFederatedCatalogPropertyToHclTerraform(this._federatedCatalog.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcCatalog.FederatedCatalogProperty",
            },
            name: {
                value: cdktn.stringToHclTerraform(this._name),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            overwrite_child_resource_permissions_with_default: {
                value: cdktn.stringToHclTerraform(this._overwriteChildResourcePermissionsWithDefault),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            parameters: {
                value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._parameters),
                isBlock: false,
                type: "map",
                storageClassType: "stringMap",
            },
            tags: {
                value: cdktn.listMapperHcl(ccCatalogTagPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcCatalog.TagPropertyList",
            },
            target_redshift_catalog: {
                value: ccCatalogTargetRedshiftCatalogPropertyToHclTerraform(this._targetRedshiftCatalog.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcCatalog.TargetRedshiftCatalogProperty",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccCatalogDataLakeAccessPropertiesPropertyToTerraform(struct?: CcCatalog.DataLakeAccessPropertiesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        allow_full_table_external_data_access: cdktn.stringToTerraform(struct!.allowFullTableExternalDataAccess),
        catalog_type: cdktn.stringToTerraform(struct!.catalogType),
        data_lake_access: cdktn.booleanToTerraform(struct!.dataLakeAccess),
        data_transfer_role: cdktn.stringToTerraform(struct!.dataTransferRole),
        kms_key: cdktn.stringToTerraform(struct!.kmsKey),
    }
}


export function ccCatalogDataLakeAccessPropertiesPropertyToHclTerraform(struct?: CcCatalog.DataLakeAccessPropertiesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        allow_full_table_external_data_access: {
            value: cdktn.stringToHclTerraform(struct!.allowFullTableExternalDataAccess),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        catalog_type: {
            value: cdktn.stringToHclTerraform(struct!.catalogType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        data_lake_access: {
            value: cdktn.booleanToHclTerraform(struct!.dataLakeAccess),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        data_transfer_role: {
            value: cdktn.stringToHclTerraform(struct!.dataTransferRole),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        kms_key: {
            value: cdktn.stringToHclTerraform(struct!.kmsKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCatalogCatalogPropertiesPropertyToTerraform(struct?: CcCatalog.CatalogPropertiesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        data_lake_access_properties: ccCatalogDataLakeAccessPropertiesPropertyToTerraform(struct!.dataLakeAccessProperties),
    }
}


export function ccCatalogCatalogPropertiesPropertyToHclTerraform(struct?: CcCatalog.CatalogPropertiesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        data_lake_access_properties: {
            value: ccCatalogDataLakeAccessPropertiesPropertyToHclTerraform(struct!.dataLakeAccessProperties),
            isBlock: true,
            type: "struct",
            storageClassType: "DataLakeAccessPropertiesProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCatalogDataLakePrincipalPropertyToTerraform(struct?: CcCatalog.DataLakePrincipalProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        data_lake_principal_identifier: cdktn.stringToTerraform(struct!.dataLakePrincipalIdentifier),
    }
}


export function ccCatalogDataLakePrincipalPropertyToHclTerraform(struct?: CcCatalog.DataLakePrincipalProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        data_lake_principal_identifier: {
            value: cdktn.stringToHclTerraform(struct!.dataLakePrincipalIdentifier),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCatalogPrincipalPermissionsPropertyToTerraform(struct?: CcCatalog.PrincipalPermissionsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        permissions: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.permissions),
        principal: ccCatalogDataLakePrincipalPropertyToTerraform(struct!.principal),
    }
}


export function ccCatalogPrincipalPermissionsPropertyToHclTerraform(struct?: CcCatalog.PrincipalPermissionsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        permissions: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.permissions),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        principal: {
            value: ccCatalogDataLakePrincipalPropertyToHclTerraform(struct!.principal),
            isBlock: true,
            type: "struct",
            storageClassType: "DataLakePrincipalProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCatalogPrincipalPropertyToTerraform(struct?: CcCatalog.PrincipalProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        data_lake_principal_identifier: cdktn.stringToTerraform(struct!.dataLakePrincipalIdentifier),
    }
}


export function ccCatalogPrincipalPropertyToHclTerraform(struct?: CcCatalog.PrincipalProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        data_lake_principal_identifier: {
            value: cdktn.stringToHclTerraform(struct!.dataLakePrincipalIdentifier),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCatalogCreateTableDefaultPermissionsPropertyToTerraform(struct?: CcCatalog.CreateTableDefaultPermissionsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        permissions: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.permissions),
        principal: ccCatalogPrincipalPropertyToTerraform(struct!.principal),
    }
}


export function ccCatalogCreateTableDefaultPermissionsPropertyToHclTerraform(struct?: CcCatalog.CreateTableDefaultPermissionsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        permissions: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.permissions),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        principal: {
            value: ccCatalogPrincipalPropertyToHclTerraform(struct!.principal),
            isBlock: true,
            type: "struct",
            storageClassType: "PrincipalProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCatalogFederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsErrorPropertyToTerraform(struct?: CcCatalog.FederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsErrorProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCatalogFederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsErrorPropertyToHclTerraform(struct?: CcCatalog.FederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsErrorProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCatalogFederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsPropertyToTerraform(struct?: CcCatalog.FederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCatalogFederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsPropertyToHclTerraform(struct?: CcCatalog.FederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCatalogAssetsSyncConfigurationPropertyToTerraform(struct?: CcCatalog.AssetsSyncConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        refresh_interval_minutes: cdktn.numberToTerraform(struct!.refreshIntervalMinutes),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccCatalogAssetsSyncConfigurationPropertyToHclTerraform(struct?: CcCatalog.AssetsSyncConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        refresh_interval_minutes: {
            value: cdktn.numberToHclTerraform(struct!.refreshIntervalMinutes),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        status: {
            value: cdktn.stringToHclTerraform(struct!.status),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCatalogFederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsErrorPropertyToTerraform(struct?: CcCatalog.FederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsErrorProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCatalogFederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsErrorPropertyToHclTerraform(struct?: CcCatalog.FederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsErrorProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCatalogFederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsPropertyToTerraform(struct?: CcCatalog.FederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccCatalogFederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsPropertyToHclTerraform(struct?: CcCatalog.FederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccCatalogLineageSyncConfigurationPropertyToTerraform(struct?: CcCatalog.LineageSyncConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        refresh_interval_minutes: cdktn.numberToTerraform(struct!.refreshIntervalMinutes),
        status: cdktn.stringToTerraform(struct!.status),
    }
}


export function ccCatalogLineageSyncConfigurationPropertyToHclTerraform(struct?: CcCatalog.LineageSyncConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        refresh_interval_minutes: {
            value: cdktn.numberToHclTerraform(struct!.refreshIntervalMinutes),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        status: {
            value: cdktn.stringToHclTerraform(struct!.status),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCatalogSyncConfigurationPropertyToTerraform(struct?: CcCatalog.SyncConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        assets_sync_configuration: ccCatalogAssetsSyncConfigurationPropertyToTerraform(struct!.assetsSyncConfiguration),
        lineage_sync_configuration: ccCatalogLineageSyncConfigurationPropertyToTerraform(struct!.lineageSyncConfiguration),
        role_arn: cdktn.stringToTerraform(struct!.roleArn),
    }
}


export function ccCatalogSyncConfigurationPropertyToHclTerraform(struct?: CcCatalog.SyncConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        assets_sync_configuration: {
            value: ccCatalogAssetsSyncConfigurationPropertyToHclTerraform(struct!.assetsSyncConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "AssetsSyncConfigurationProperty",
        },
        lineage_sync_configuration: {
            value: ccCatalogLineageSyncConfigurationPropertyToHclTerraform(struct!.lineageSyncConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "LineageSyncConfigurationProperty",
        },
        role_arn: {
            value: cdktn.stringToHclTerraform(struct!.roleArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCatalogFederatedCatalogPropertyToTerraform(struct?: CcCatalog.FederatedCatalogProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        connection_name: cdktn.stringToTerraform(struct!.connectionName),
        connection_type: cdktn.stringToTerraform(struct!.connectionType),
        identifier: cdktn.stringToTerraform(struct!.identifier),
        sync_configuration: ccCatalogSyncConfigurationPropertyToTerraform(struct!.syncConfiguration),
    }
}


export function ccCatalogFederatedCatalogPropertyToHclTerraform(struct?: CcCatalog.FederatedCatalogProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        connection_name: {
            value: cdktn.stringToHclTerraform(struct!.connectionName),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        connection_type: {
            value: cdktn.stringToHclTerraform(struct!.connectionType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        identifier: {
            value: cdktn.stringToHclTerraform(struct!.identifier),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        sync_configuration: {
            value: ccCatalogSyncConfigurationPropertyToHclTerraform(struct!.syncConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "SyncConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccCatalogTagPropertyToTerraform(struct?: CcCatalog.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccCatalogTagPropertyToHclTerraform(struct?: CcCatalog.TagProperty | cdktn.IResolvable): any {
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


export function ccCatalogTargetRedshiftCatalogPropertyToTerraform(struct?: CcCatalog.TargetRedshiftCatalogProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        catalog_arn: cdktn.stringToTerraform(struct!.catalogArn),
    }
}


export function ccCatalogTargetRedshiftCatalogPropertyToHclTerraform(struct?: CcCatalog.TargetRedshiftCatalogProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        catalog_arn: {
            value: cdktn.stringToHclTerraform(struct!.catalogArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export namespace CcCatalog {
export interface DataLakeAccessPropertiesProperty {
    /**
    * Allows third-party engines to access data in Amazon S3 locations that are registered with Lake Formation.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#allow_full_table_external_data_access CcCatalog#allow_full_table_external_data_access}
    */
    readonly allowFullTableExternalDataAccess?: string;
    /**
    * Specifies a federated catalog type for the native catalog resource.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#catalog_type CcCatalog#catalog_type}
    */
    readonly catalogType?: string;
    /**
    * Turns on or off data lake access for Apache Spark applications that access Amazon Redshift databases in the Data Catalog from any non-Redshift engine.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#data_lake_access CcCatalog#data_lake_access}
    */
    readonly dataLakeAccess?: boolean | cdktn.IResolvable;
    /**
    * A role that will be assumed by Glue for transferring data into/out of the staging bucket during a query.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#data_transfer_role CcCatalog#data_transfer_role}
    */
    readonly dataTransferRole?: string;
    /**
    * An encryption key that will be used for the staging bucket that will be created along with the catalog.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#kms_key CcCatalog#kms_key}
    */
    readonly kmsKey?: string;
}
export class DataLakeAccessPropertiesPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DataLakeAccessPropertiesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._allowFullTableExternalDataAccess !== undefined) {
            hasAnyValues = true;
            internalValueResult.allowFullTableExternalDataAccess = this._allowFullTableExternalDataAccess;
        }
        if (this._catalogType !== undefined) {
            hasAnyValues = true;
            internalValueResult.catalogType = this._catalogType;
        }
        if (this._dataLakeAccess !== undefined) {
            hasAnyValues = true;
            internalValueResult.dataLakeAccess = this._dataLakeAccess;
        }
        if (this._dataTransferRole !== undefined) {
            hasAnyValues = true;
            internalValueResult.dataTransferRole = this._dataTransferRole;
        }
        if (this._kmsKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.kmsKey = this._kmsKey;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DataLakeAccessPropertiesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._allowFullTableExternalDataAccess = undefined;
            this._catalogType = undefined;
            this._dataLakeAccess = undefined;
            this._dataTransferRole = undefined;
            this._kmsKey = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._allowFullTableExternalDataAccess = value.allowFullTableExternalDataAccess;
            this._catalogType = value.catalogType;
            this._dataLakeAccess = value.dataLakeAccess;
            this._dataTransferRole = value.dataTransferRole;
            this._kmsKey = value.kmsKey;
        }
    }

    // allow_full_table_external_data_access - computed: true, optional: true, required: false
    private _allowFullTableExternalDataAccess?: string; 
    public get allowFullTableExternalDataAccess() {
        return this.getStringAttribute('allow_full_table_external_data_access');
    }
    public set allowFullTableExternalDataAccess(value: string) {
        this._allowFullTableExternalDataAccess = value;
    }
    public resetAllowFullTableExternalDataAccess() {
        this._allowFullTableExternalDataAccess = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get allowFullTableExternalDataAccessInput() {
        return this._allowFullTableExternalDataAccess;
    }

    // catalog_type - computed: true, optional: true, required: false
    private _catalogType?: string; 
    public get catalogType() {
        return this.getStringAttribute('catalog_type');
    }
    public set catalogType(value: string) {
        this._catalogType = value;
    }
    public resetCatalogType() {
        this._catalogType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get catalogTypeInput() {
        return this._catalogType;
    }

    // data_lake_access - computed: true, optional: true, required: false
    private _dataLakeAccess?: boolean | cdktn.IResolvable; 
    public get dataLakeAccess() {
        return this.getBooleanAttribute('data_lake_access');
    }
    public set dataLakeAccess(value: boolean | cdktn.IResolvable) {
        this._dataLakeAccess = value;
    }
    public resetDataLakeAccess() {
        this._dataLakeAccess = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataLakeAccessInput() {
        return this._dataLakeAccess;
    }

    // data_transfer_role - computed: true, optional: true, required: false
    private _dataTransferRole?: string; 
    public get dataTransferRole() {
        return this.getStringAttribute('data_transfer_role');
    }
    public set dataTransferRole(value: string) {
        this._dataTransferRole = value;
    }
    public resetDataTransferRole() {
        this._dataTransferRole = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataTransferRoleInput() {
        return this._dataTransferRole;
    }

    // kms_key - computed: true, optional: true, required: false
    private _kmsKey?: string; 
    public get kmsKey() {
        return this.getStringAttribute('kms_key');
    }
    public set kmsKey(value: string) {
        this._kmsKey = value;
    }
    public resetKmsKey() {
        this._kmsKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get kmsKeyInput() {
        return this._kmsKey;
    }

    // managed_workgroup_name - computed: true, optional: false, required: false
    public get managedWorkgroupName() {
        return this.getStringAttribute('managed_workgroup_name');
    }

    // managed_workgroup_status - computed: true, optional: false, required: false
    public get managedWorkgroupStatus() {
        return this.getStringAttribute('managed_workgroup_status');
    }

    // redshift_database_name - computed: true, optional: false, required: false
    public get redshiftDatabaseName() {
        return this.getStringAttribute('redshift_database_name');
    }
}
export interface CatalogPropertiesProperty {
    /**
    * Data lake access properties for the catalog.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#data_lake_access_properties CcCatalog#data_lake_access_properties}
    */
    readonly dataLakeAccessProperties?: DataLakeAccessPropertiesProperty;
}
export class CatalogPropertiesPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): CatalogPropertiesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._dataLakeAccessProperties?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.dataLakeAccessProperties = this._dataLakeAccessProperties?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CatalogPropertiesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._dataLakeAccessProperties.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._dataLakeAccessProperties.internalValue = value.dataLakeAccessProperties;
        }
    }

    // custom_properties - computed: true, optional: false, required: false
    private _customProperties = new cdktn.StringMap(this, "custom_properties");
    public get customProperties() {
        return this._customProperties;
    }

    // data_lake_access_properties - computed: true, optional: true, required: false
    private _dataLakeAccessProperties = new DataLakeAccessPropertiesPropertyOutputReference(this, "data_lake_access_properties");
    public get dataLakeAccessProperties() {
        return this._dataLakeAccessProperties;
    }
    public putDataLakeAccessProperties(value: DataLakeAccessPropertiesProperty) {
        this._dataLakeAccessProperties.internalValue = value;
    }
    public resetDataLakeAccessProperties() {
        this._dataLakeAccessProperties.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataLakeAccessPropertiesInput() {
        return this._dataLakeAccessProperties.internalValue;
    }
}
export interface DataLakePrincipalProperty {
    /**
    * An identifier for the Lake Formation principal.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#data_lake_principal_identifier CcCatalog#data_lake_principal_identifier}
    */
    readonly dataLakePrincipalIdentifier?: string;
}
export class DataLakePrincipalPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DataLakePrincipalProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._dataLakePrincipalIdentifier !== undefined) {
            hasAnyValues = true;
            internalValueResult.dataLakePrincipalIdentifier = this._dataLakePrincipalIdentifier;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DataLakePrincipalProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._dataLakePrincipalIdentifier = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._dataLakePrincipalIdentifier = value.dataLakePrincipalIdentifier;
        }
    }

    // data_lake_principal_identifier - computed: true, optional: true, required: false
    private _dataLakePrincipalIdentifier?: string; 
    public get dataLakePrincipalIdentifier() {
        return this.getStringAttribute('data_lake_principal_identifier');
    }
    public set dataLakePrincipalIdentifier(value: string) {
        this._dataLakePrincipalIdentifier = value;
    }
    public resetDataLakePrincipalIdentifier() {
        this._dataLakePrincipalIdentifier = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataLakePrincipalIdentifierInput() {
        return this._dataLakePrincipalIdentifier;
    }
}
export interface PrincipalPermissionsProperty {
    /**
    * The permissions that are granted to the principal.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#permissions CcCatalog#permissions}
    */
    readonly permissions?: string[];
    /**
    * The Lake Formation principal.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#principal CcCatalog#principal}
    */
    readonly principal?: DataLakePrincipalProperty;
}
export class PrincipalPermissionsPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): PrincipalPermissionsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._permissions !== undefined) {
            hasAnyValues = true;
            internalValueResult.permissions = this._permissions;
        }
        if (this._principal?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.principal = this._principal?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PrincipalPermissionsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._permissions = undefined;
            this._principal.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._permissions = value.permissions;
            this._principal.internalValue = value.principal;
        }
    }

    // permissions - computed: true, optional: true, required: false
    private _permissions?: string[]; 
    public get permissions() {
        return this.getListAttribute('permissions');
    }
    public set permissions(value: string[]) {
        this._permissions = value;
    }
    public resetPermissions() {
        this._permissions = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get permissionsInput() {
        return this._permissions;
    }

    // principal - computed: true, optional: true, required: false
    private _principal = new DataLakePrincipalPropertyOutputReference(this, "principal");
    public get principal() {
        return this._principal;
    }
    public putPrincipal(value: DataLakePrincipalProperty) {
        this._principal.internalValue = value;
    }
    public resetPrincipal() {
        this._principal.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get principalInput() {
        return this._principal.internalValue;
    }
}

export class PrincipalPermissionsPropertyList extends cdktn.ComplexList {
    public internalValue? : PrincipalPermissionsProperty[] | cdktn.IResolvable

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
    public get(index: number): PrincipalPermissionsPropertyOutputReference {
        return new PrincipalPermissionsPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface PrincipalProperty {
    /**
    * An identifier for the Lake Formation principal.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#data_lake_principal_identifier CcCatalog#data_lake_principal_identifier}
    */
    readonly dataLakePrincipalIdentifier?: string;
}
export class PrincipalPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): PrincipalProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._dataLakePrincipalIdentifier !== undefined) {
            hasAnyValues = true;
            internalValueResult.dataLakePrincipalIdentifier = this._dataLakePrincipalIdentifier;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: PrincipalProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._dataLakePrincipalIdentifier = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._dataLakePrincipalIdentifier = value.dataLakePrincipalIdentifier;
        }
    }

    // data_lake_principal_identifier - computed: true, optional: true, required: false
    private _dataLakePrincipalIdentifier?: string; 
    public get dataLakePrincipalIdentifier() {
        return this.getStringAttribute('data_lake_principal_identifier');
    }
    public set dataLakePrincipalIdentifier(value: string) {
        this._dataLakePrincipalIdentifier = value;
    }
    public resetDataLakePrincipalIdentifier() {
        this._dataLakePrincipalIdentifier = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dataLakePrincipalIdentifierInput() {
        return this._dataLakePrincipalIdentifier;
    }
}
export interface CreateTableDefaultPermissionsProperty {
    /**
    * The permissions that are granted to the principal.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#permissions CcCatalog#permissions}
    */
    readonly permissions?: string[];
    /**
    * The Lake Formation principal.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#principal CcCatalog#principal}
    */
    readonly principal?: PrincipalProperty;
}
export class CreateTableDefaultPermissionsPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): CreateTableDefaultPermissionsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._permissions !== undefined) {
            hasAnyValues = true;
            internalValueResult.permissions = this._permissions;
        }
        if (this._principal?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.principal = this._principal?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CreateTableDefaultPermissionsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._permissions = undefined;
            this._principal.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._permissions = value.permissions;
            this._principal.internalValue = value.principal;
        }
    }

    // permissions - computed: true, optional: true, required: false
    private _permissions?: string[]; 
    public get permissions() {
        return this.getListAttribute('permissions');
    }
    public set permissions(value: string[]) {
        this._permissions = value;
    }
    public resetPermissions() {
        this._permissions = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get permissionsInput() {
        return this._permissions;
    }

    // principal - computed: true, optional: true, required: false
    private _principal = new PrincipalPropertyOutputReference(this, "principal");
    public get principal() {
        return this._principal;
    }
    public putPrincipal(value: PrincipalProperty) {
        this._principal.internalValue = value;
    }
    public resetPrincipal() {
        this._principal.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get principalInput() {
        return this._principal.internalValue;
    }
}

export class CreateTableDefaultPermissionsPropertyList extends cdktn.ComplexList {
    public internalValue? : CreateTableDefaultPermissionsProperty[] | cdktn.IResolvable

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
    public get(index: number): CreateTableDefaultPermissionsPropertyOutputReference {
        return new CreateTableDefaultPermissionsPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface FederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsErrorProperty {
}
export class FederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsErrorPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): FederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsErrorProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: FederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsErrorProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // error_code - computed: true, optional: false, required: false
    public get errorCode() {
        return this.getStringAttribute('error_code');
    }

    // error_message - computed: true, optional: false, required: false
    public get errorMessage() {
        return this.getStringAttribute('error_message');
    }
}
export interface FederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsProperty {
}
export class FederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): FederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: FederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // crawler_arn - computed: true, optional: false, required: false
    public get crawlerArn() {
        return this.getStringAttribute('crawler_arn');
    }

    // error - computed: true, optional: false, required: false
    private _error = new FederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsErrorPropertyOutputReference(this, "error");
    public get error() {
        return this._error;
    }

    // status - computed: true, optional: false, required: false
    public get status() {
        return this.getStringAttribute('status');
    }
}
export interface AssetsSyncConfigurationProperty {
    /**
    * How often the crawler synchronizes assets, in minutes. Glue enforces a service-side minimum that may be higher than the minimum accepted here.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#refresh_interval_minutes CcCatalog#refresh_interval_minutes}
    */
    readonly refreshIntervalMinutes?: number;
    /**
    * Whether asset synchronization is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#status CcCatalog#status}
    */
    readonly status?: string;
}
export class AssetsSyncConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AssetsSyncConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._refreshIntervalMinutes !== undefined) {
            hasAnyValues = true;
            internalValueResult.refreshIntervalMinutes = this._refreshIntervalMinutes;
        }
        if (this._status !== undefined) {
            hasAnyValues = true;
            internalValueResult.status = this._status;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AssetsSyncConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._refreshIntervalMinutes = undefined;
            this._status = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._refreshIntervalMinutes = value.refreshIntervalMinutes;
            this._status = value.status;
        }
    }

    // managed_crawler_details - computed: true, optional: false, required: false
    private _managedCrawlerDetails = new FederatedCatalogSyncConfigurationAssetsSyncConfigurationManagedCrawlerDetailsPropertyOutputReference(this, "managed_crawler_details");
    public get managedCrawlerDetails() {
        return this._managedCrawlerDetails;
    }

    // refresh_interval_minutes - computed: true, optional: true, required: false
    private _refreshIntervalMinutes?: number; 
    public get refreshIntervalMinutes() {
        return this.getNumberAttribute('refresh_interval_minutes');
    }
    public set refreshIntervalMinutes(value: number) {
        this._refreshIntervalMinutes = value;
    }
    public resetRefreshIntervalMinutes() {
        this._refreshIntervalMinutes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get refreshIntervalMinutesInput() {
        return this._refreshIntervalMinutes;
    }

    // status - computed: true, optional: true, required: false
    private _status?: string; 
    public get status() {
        return this.getStringAttribute('status');
    }
    public set status(value: string) {
        this._status = value;
    }
    public resetStatus() {
        this._status = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusInput() {
        return this._status;
    }
}
export interface FederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsErrorProperty {
}
export class FederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsErrorPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): FederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsErrorProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: FederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsErrorProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // error_code - computed: true, optional: false, required: false
    public get errorCode() {
        return this.getStringAttribute('error_code');
    }

    // error_message - computed: true, optional: false, required: false
    public get errorMessage() {
        return this.getStringAttribute('error_message');
    }
}
export interface FederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsProperty {
}
export class FederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): FederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: FederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // crawler_arn - computed: true, optional: false, required: false
    public get crawlerArn() {
        return this.getStringAttribute('crawler_arn');
    }

    // error - computed: true, optional: false, required: false
    private _error = new FederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsErrorPropertyOutputReference(this, "error");
    public get error() {
        return this._error;
    }

    // status - computed: true, optional: false, required: false
    public get status() {
        return this.getStringAttribute('status');
    }
}
export interface LineageSyncConfigurationProperty {
    /**
    * How often the crawler synchronizes lineage, in minutes. Glue enforces a service-side minimum that may be higher than the minimum accepted here.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#refresh_interval_minutes CcCatalog#refresh_interval_minutes}
    */
    readonly refreshIntervalMinutes?: number;
    /**
    * Whether lineage synchronization is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#status CcCatalog#status}
    */
    readonly status?: string;
}
export class LineageSyncConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): LineageSyncConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._refreshIntervalMinutes !== undefined) {
            hasAnyValues = true;
            internalValueResult.refreshIntervalMinutes = this._refreshIntervalMinutes;
        }
        if (this._status !== undefined) {
            hasAnyValues = true;
            internalValueResult.status = this._status;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: LineageSyncConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._refreshIntervalMinutes = undefined;
            this._status = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._refreshIntervalMinutes = value.refreshIntervalMinutes;
            this._status = value.status;
        }
    }

    // managed_crawler_details - computed: true, optional: false, required: false
    private _managedCrawlerDetails = new FederatedCatalogSyncConfigurationLineageSyncConfigurationManagedCrawlerDetailsPropertyOutputReference(this, "managed_crawler_details");
    public get managedCrawlerDetails() {
        return this._managedCrawlerDetails;
    }

    // refresh_interval_minutes - computed: true, optional: true, required: false
    private _refreshIntervalMinutes?: number; 
    public get refreshIntervalMinutes() {
        return this.getNumberAttribute('refresh_interval_minutes');
    }
    public set refreshIntervalMinutes(value: number) {
        this._refreshIntervalMinutes = value;
    }
    public resetRefreshIntervalMinutes() {
        this._refreshIntervalMinutes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get refreshIntervalMinutesInput() {
        return this._refreshIntervalMinutes;
    }

    // status - computed: true, optional: true, required: false
    private _status?: string; 
    public get status() {
        return this.getStringAttribute('status');
    }
    public set status(value: string) {
        this._status = value;
    }
    public resetStatus() {
        this._status = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusInput() {
        return this._status;
    }
}
export interface SyncConfigurationProperty {
    /**
    * Configuration for synchronizing assets from the external data source. Omitting this property on an update leaves the stored configuration unchanged; set Status to DISABLED to stop synchronizing assets.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#assets_sync_configuration CcCatalog#assets_sync_configuration}
    */
    readonly assetsSyncConfiguration?: AssetsSyncConfigurationProperty;
    /**
    * Configuration for synchronizing lineage from the external data source. Omitting this property on an update leaves the stored configuration unchanged; set Status to DISABLED to stop synchronizing lineage.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#lineage_sync_configuration CcCatalog#lineage_sync_configuration}
    */
    readonly lineageSyncConfiguration?: LineageSyncConfigurationProperty;
    /**
    * The IAM role, in the catalog owner's account, that the crawlers Glue manages on your behalf assume.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#role_arn CcCatalog#role_arn}
    */
    readonly roleArn?: string;
}
export class SyncConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SyncConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._assetsSyncConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.assetsSyncConfiguration = this._assetsSyncConfiguration?.internalValue;
        }
        if (this._lineageSyncConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.lineageSyncConfiguration = this._lineageSyncConfiguration?.internalValue;
        }
        if (this._roleArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.roleArn = this._roleArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SyncConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._assetsSyncConfiguration.internalValue = undefined;
            this._lineageSyncConfiguration.internalValue = undefined;
            this._roleArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._assetsSyncConfiguration.internalValue = value.assetsSyncConfiguration;
            this._lineageSyncConfiguration.internalValue = value.lineageSyncConfiguration;
            this._roleArn = value.roleArn;
        }
    }

    // assets_sync_configuration - computed: true, optional: true, required: false
    private _assetsSyncConfiguration = new AssetsSyncConfigurationPropertyOutputReference(this, "assets_sync_configuration");
    public get assetsSyncConfiguration() {
        return this._assetsSyncConfiguration;
    }
    public putAssetsSyncConfiguration(value: AssetsSyncConfigurationProperty) {
        this._assetsSyncConfiguration.internalValue = value;
    }
    public resetAssetsSyncConfiguration() {
        this._assetsSyncConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get assetsSyncConfigurationInput() {
        return this._assetsSyncConfiguration.internalValue;
    }

    // lineage_sync_configuration - computed: true, optional: true, required: false
    private _lineageSyncConfiguration = new LineageSyncConfigurationPropertyOutputReference(this, "lineage_sync_configuration");
    public get lineageSyncConfiguration() {
        return this._lineageSyncConfiguration;
    }
    public putLineageSyncConfiguration(value: LineageSyncConfigurationProperty) {
        this._lineageSyncConfiguration.internalValue = value;
    }
    public resetLineageSyncConfiguration() {
        this._lineageSyncConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lineageSyncConfigurationInput() {
        return this._lineageSyncConfiguration.internalValue;
    }

    // role_arn - computed: true, optional: true, required: false
    private _roleArn?: string; 
    public get roleArn() {
        return this.getStringAttribute('role_arn');
    }
    public set roleArn(value: string) {
        this._roleArn = value;
    }
    public resetRoleArn() {
        this._roleArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get roleArnInput() {
        return this._roleArn;
    }
}
export interface FederatedCatalogProperty {
    /**
    * The name of the connection to an external data source.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#connection_name CcCatalog#connection_name}
    */
    readonly connectionName?: string;
    /**
    * The type of connection used to access the federated catalog. Synchronization is only supported for certain connection types.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#connection_type CcCatalog#connection_type}
    */
    readonly connectionType?: string;
    /**
    * A unique identifier for the federated catalog.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#identifier CcCatalog#identifier}
    */
    readonly identifier?: string;
    /**
    * Configuration for synchronizing a federated catalog with its external data source. Removing this property does not disable synchronization: Glue keeps the stored configuration for anything omitted from an update. To stop synchronizing, set the Status of each mode to DISABLED.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#sync_configuration CcCatalog#sync_configuration}
    */
    readonly syncConfiguration?: SyncConfigurationProperty;
}
export class FederatedCatalogPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): FederatedCatalogProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._connectionName !== undefined) {
            hasAnyValues = true;
            internalValueResult.connectionName = this._connectionName;
        }
        if (this._connectionType !== undefined) {
            hasAnyValues = true;
            internalValueResult.connectionType = this._connectionType;
        }
        if (this._identifier !== undefined) {
            hasAnyValues = true;
            internalValueResult.identifier = this._identifier;
        }
        if (this._syncConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.syncConfiguration = this._syncConfiguration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: FederatedCatalogProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._connectionName = undefined;
            this._connectionType = undefined;
            this._identifier = undefined;
            this._syncConfiguration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._connectionName = value.connectionName;
            this._connectionType = value.connectionType;
            this._identifier = value.identifier;
            this._syncConfiguration.internalValue = value.syncConfiguration;
        }
    }

    // connection_name - computed: true, optional: true, required: false
    private _connectionName?: string; 
    public get connectionName() {
        return this.getStringAttribute('connection_name');
    }
    public set connectionName(value: string) {
        this._connectionName = value;
    }
    public resetConnectionName() {
        this._connectionName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get connectionNameInput() {
        return this._connectionName;
    }

    // connection_type - computed: true, optional: true, required: false
    private _connectionType?: string; 
    public get connectionType() {
        return this.getStringAttribute('connection_type');
    }
    public set connectionType(value: string) {
        this._connectionType = value;
    }
    public resetConnectionType() {
        this._connectionType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get connectionTypeInput() {
        return this._connectionType;
    }

    // identifier - computed: true, optional: true, required: false
    private _identifier?: string; 
    public get identifier() {
        return this.getStringAttribute('identifier');
    }
    public set identifier(value: string) {
        this._identifier = value;
    }
    public resetIdentifier() {
        this._identifier = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get identifierInput() {
        return this._identifier;
    }

    // sync_configuration - computed: true, optional: true, required: false
    private _syncConfiguration = new SyncConfigurationPropertyOutputReference(this, "sync_configuration");
    public get syncConfiguration() {
        return this._syncConfiguration;
    }
    public putSyncConfiguration(value: SyncConfigurationProperty) {
        this._syncConfiguration.internalValue = value;
    }
    public resetSyncConfiguration() {
        this._syncConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get syncConfigurationInput() {
        return this._syncConfiguration.internalValue;
    }
}
export interface TagProperty {
    /**
    * The key name of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#key CcCatalog#key}
    */
    readonly key?: string;
    /**
    * The value for the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#value CcCatalog#value}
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
export interface TargetRedshiftCatalogProperty {
    /**
    * The Amazon Resource Name (ARN) of the catalog resource.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/glue_catalog#catalog_arn CcCatalog#catalog_arn}
    */
    readonly catalogArn?: string;
}
export class TargetRedshiftCatalogPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TargetRedshiftCatalogProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._catalogArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.catalogArn = this._catalogArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TargetRedshiftCatalogProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._catalogArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._catalogArn = value.catalogArn;
        }
    }

    // catalog_arn - computed: true, optional: true, required: false
    private _catalogArn?: string; 
    public get catalogArn() {
        return this.getStringAttribute('catalog_arn');
    }
    public set catalogArn(value: string) {
        this._catalogArn = value;
    }
    public resetCatalogArn() {
        this._catalogArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get catalogArnInput() {
        return this._catalogArn;
    }
}
}

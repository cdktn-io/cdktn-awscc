// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcSnapshotV2Props extends cdktn.TerraformMetaArguments {
    /**
    * The name of the Managed Service for Apache Flink application to snapshot. Used only at create time to select the source application; immutable after create. Specify either ApplicationName or ImportSourceConfiguration, not both.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#application_name CcSnapshotV2#application_name}
    */
    readonly applicationName?: string;
    /**
    * The Amazon S3 location and role to import the snapshot from, with ImportSnapshot. Used only at create time; immutable after create. Specify either ApplicationName or ImportSourceConfiguration, not both.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#import_source_configuration CcSnapshotV2#import_source_configuration}
    */
    readonly importSourceConfiguration?: CcSnapshotV2.ImportSourceConfigurationProperty;
    /**
    * Optional customer-supplied description of the snapshot. Immutable after create.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#snapshot_description CcSnapshotV2#snapshot_description}
    */
    readonly snapshotDescription?: string;
    /**
    * The encryption of the snapshot. Can be set only with ImportSourceConfiguration (sent as the ImportSnapshot DestinationEncryptionConfiguration; the AWS owned key when omitted). A snapshot taken from ApplicationName uses the application's encryption: DescribeSnapshot returns it for such snapshots, but it must not be set with ApplicationName. Immutable after create.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#snapshot_encryption_configuration_description CcSnapshotV2#snapshot_encryption_configuration_description}
    */
    readonly snapshotEncryptionConfigurationDescription?: CcSnapshotV2.SnapshotEncryptionConfigurationDescriptionProperty;
    /**
    * The format of the snapshot (CANONICAL). Sent to ImportSnapshot with ImportSourceConfiguration; with ApplicationName it may only be CANONICAL, the format CreateSnapshot produces. Returned by DescribeSnapshot. Immutable after create.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#snapshot_format CcSnapshotV2#snapshot_format}
    */
    readonly snapshotFormat?: string;
    /**
    * The customer-chosen name of the snapshot, unique within the account. Immutable after create.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#snapshot_name CcSnapshotV2#snapshot_name}
    */
    readonly snapshotName: string;
    /**
    * Tags to apply to the snapshot. Applied at create time (with CreateSnapshot, or with TagResource right after ImportSnapshot) and updated in place with TagResource and UntagResource. Tag keys must not start with aws:.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#tags CcSnapshotV2#tags}
    */
    readonly tags?: CcSnapshotV2.TagProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot awscc_kinesisanalyticsv2_snapshot}
*/
export class CcSnapshotV2 extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_kinesisanalyticsv2_snapshot";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcSnapshotV2 resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcSnapshotV2 to import
    * @param importFromId The id of the existing CcSnapshotV2 that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcSnapshotV2 to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_kinesisanalyticsv2_snapshot", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::KinesisAnalyticsV2::Snapshot",l:[
        {ApplicationName:1,ImportSourceConfiguration:"@1",SnapshotDescription:1,SnapshotEncryptionConfigurationDescription:"@2",SnapshotFormat:1,SnapshotName:1,Tags:"(@4)"},
        {ImportRoleArn:1,SourceEncryptionConfiguration:"@2",SourceS3PrefixLocation:"@3",SourceType:1},
        {KeyId:1,KeyType:1},
        {BucketARN:1,KeyPrefix:1},
        {Key:1,Value:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcSnapshotV2 { return cfnRuntime.fromCfn(CcSnapshotV2, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot awscc_kinesisanalyticsv2_snapshot} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcSnapshotV2Props
    */
    public constructor(scope: Construct, id: string, config: CcSnapshotV2Props) {
        super(scope, id, {
            terraformResourceType: 'awscc_kinesisanalyticsv2_snapshot',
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
    public _hydrate(config: CcSnapshotV2Props) {
        if (config.applicationName !== undefined) { this._applicationName = config.applicationName; }
        if (config.importSourceConfiguration !== undefined) { this._importSourceConfiguration.internalValue = config.importSourceConfiguration; }
        if (config.snapshotDescription !== undefined) { this._snapshotDescription = config.snapshotDescription; }
        if (config.snapshotEncryptionConfigurationDescription !== undefined) { this._snapshotEncryptionConfigurationDescription.internalValue = config.snapshotEncryptionConfigurationDescription; }
        if (config.snapshotFormat !== undefined) { this._snapshotFormat = config.snapshotFormat; }
        if (config.snapshotName !== undefined) { this._snapshotName = config.snapshotName; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // application_name - computed: true, optional: true, required: false
    private _applicationName?: string; 
    public get applicationName() {
        return this.getStringAttribute('application_name');
    }
    public set applicationName(value: string) {
        this._applicationName = value;
    }
    public resetApplicationName() {
        this._applicationName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get applicationNameInput() {
        return this._applicationName;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // import_source_configuration - computed: true, optional: true, required: false
    private _importSourceConfiguration = new CcSnapshotV2.ImportSourceConfigurationPropertyOutputReference(this, "import_source_configuration");
    public get importSourceConfiguration() {
        return this._importSourceConfiguration;
    }
    public putImportSourceConfiguration(value: CcSnapshotV2.ImportSourceConfigurationProperty) {
        this._importSourceConfiguration.internalValue = value;
    }
    public resetImportSourceConfiguration() {
        this._importSourceConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get importSourceConfigurationInput() {
        return this._importSourceConfiguration.internalValue;
    }

    // runtime_environment - computed: true, optional: false, required: false
    public get runtimeEnvironment() {
        return this.getStringAttribute('runtime_environment');
    }

    // snapshot_arn - computed: true, optional: false, required: false
    public get snapshotArn() {
        return this.getStringAttribute('snapshot_arn');
    }

    // snapshot_creation_timestamp - computed: true, optional: false, required: false
    public get snapshotCreationTimestamp() {
        return this.getStringAttribute('snapshot_creation_timestamp');
    }

    // snapshot_description - computed: true, optional: true, required: false
    private _snapshotDescription?: string; 
    public get snapshotDescription() {
        return this.getStringAttribute('snapshot_description');
    }
    public set snapshotDescription(value: string) {
        this._snapshotDescription = value;
    }
    public resetSnapshotDescription() {
        this._snapshotDescription = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get snapshotDescriptionInput() {
        return this._snapshotDescription;
    }

    // snapshot_encryption_configuration_description - computed: true, optional: true, required: false
    private _snapshotEncryptionConfigurationDescription = new CcSnapshotV2.SnapshotEncryptionConfigurationDescriptionPropertyOutputReference(this, "snapshot_encryption_configuration_description");
    public get snapshotEncryptionConfigurationDescription() {
        return this._snapshotEncryptionConfigurationDescription;
    }
    public putSnapshotEncryptionConfigurationDescription(value: CcSnapshotV2.SnapshotEncryptionConfigurationDescriptionProperty) {
        this._snapshotEncryptionConfigurationDescription.internalValue = value;
    }
    public resetSnapshotEncryptionConfigurationDescription() {
        this._snapshotEncryptionConfigurationDescription.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get snapshotEncryptionConfigurationDescriptionInput() {
        return this._snapshotEncryptionConfigurationDescription.internalValue;
    }

    // snapshot_format - computed: true, optional: true, required: false
    private _snapshotFormat?: string; 
    public get snapshotFormat() {
        return this.getStringAttribute('snapshot_format');
    }
    public set snapshotFormat(value: string) {
        this._snapshotFormat = value;
    }
    public resetSnapshotFormat() {
        this._snapshotFormat = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get snapshotFormatInput() {
        return this._snapshotFormat;
    }

    // snapshot_initiator - computed: true, optional: false, required: false
    public get snapshotInitiator() {
        return this.getStringAttribute('snapshot_initiator');
    }

    // snapshot_initiator_operation - computed: true, optional: false, required: false
    public get snapshotInitiatorOperation() {
        return this.getStringAttribute('snapshot_initiator_operation');
    }

    // snapshot_name - computed: false, optional: false, required: true
    private _snapshotName?: string; 
    public get snapshotName() {
        return this.getStringAttribute('snapshot_name');
    }
    public set snapshotName(value: string) {
        this._snapshotName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get snapshotNameInput() {
        return this._snapshotName;
    }

    // snapshot_size_in_bytes - computed: true, optional: false, required: false
    public get snapshotSizeInBytes() {
        return this.getNumberAttribute('snapshot_size_in_bytes');
    }

    // snapshot_source_description - computed: true, optional: false, required: false
    private _snapshotSourceDescription = new CcSnapshotV2.SnapshotSourceDescriptionPropertyOutputReference(this, "snapshot_source_description");
    public get snapshotSourceDescription() {
        return this._snapshotSourceDescription;
    }

    // snapshot_status - computed: true, optional: false, required: false
    public get snapshotStatus() {
        return this.getStringAttribute('snapshot_status');
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcSnapshotV2.TagPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcSnapshotV2.TagProperty[] | cdktn.IResolvable) {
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
            application_name: cdktn.stringToTerraform(this._applicationName),
            import_source_configuration: ccSnapshotV2ImportSourceConfigurationPropertyToTerraform(this._importSourceConfiguration.internalValue),
            snapshot_description: cdktn.stringToTerraform(this._snapshotDescription),
            snapshot_encryption_configuration_description: ccSnapshotV2SnapshotEncryptionConfigurationDescriptionPropertyToTerraform(this._snapshotEncryptionConfigurationDescription.internalValue),
            snapshot_format: cdktn.stringToTerraform(this._snapshotFormat),
            snapshot_name: cdktn.stringToTerraform(this._snapshotName),
            tags: cdktn.listMapper(ccSnapshotV2TagPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            application_name: {
                value: cdktn.stringToHclTerraform(this._applicationName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            import_source_configuration: {
                value: ccSnapshotV2ImportSourceConfigurationPropertyToHclTerraform(this._importSourceConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcSnapshotV2.ImportSourceConfigurationProperty",
            },
            snapshot_description: {
                value: cdktn.stringToHclTerraform(this._snapshotDescription),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            snapshot_encryption_configuration_description: {
                value: ccSnapshotV2SnapshotEncryptionConfigurationDescriptionPropertyToHclTerraform(this._snapshotEncryptionConfigurationDescription.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcSnapshotV2.SnapshotEncryptionConfigurationDescriptionProperty",
            },
            snapshot_format: {
                value: cdktn.stringToHclTerraform(this._snapshotFormat),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            snapshot_name: {
                value: cdktn.stringToHclTerraform(this._snapshotName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            tags: {
                value: cdktn.listMapperHcl(ccSnapshotV2TagPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcSnapshotV2.TagPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccSnapshotV2SourceEncryptionConfigurationPropertyToTerraform(struct?: CcSnapshotV2.SourceEncryptionConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key_id: cdktn.stringToTerraform(struct!.keyId),
        key_type: cdktn.stringToTerraform(struct!.keyType),
    }
}


export function ccSnapshotV2SourceEncryptionConfigurationPropertyToHclTerraform(struct?: CcSnapshotV2.SourceEncryptionConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        key_id: {
            value: cdktn.stringToHclTerraform(struct!.keyId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        key_type: {
            value: cdktn.stringToHclTerraform(struct!.keyType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccSnapshotV2S3PrefixLocationPropertyToTerraform(struct?: CcSnapshotV2.S3PrefixLocationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_arn: cdktn.stringToTerraform(struct!.bucketArn),
        key_prefix: cdktn.stringToTerraform(struct!.keyPrefix),
    }
}


export function ccSnapshotV2S3PrefixLocationPropertyToHclTerraform(struct?: CcSnapshotV2.S3PrefixLocationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        bucket_arn: {
            value: cdktn.stringToHclTerraform(struct!.bucketArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        key_prefix: {
            value: cdktn.stringToHclTerraform(struct!.keyPrefix),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccSnapshotV2ImportSourceConfigurationPropertyToTerraform(struct?: CcSnapshotV2.ImportSourceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        import_role_arn: cdktn.stringToTerraform(struct!.importRoleArn),
        source_encryption_configuration: ccSnapshotV2SourceEncryptionConfigurationPropertyToTerraform(struct!.sourceEncryptionConfiguration),
        source_s3_prefix_location: ccSnapshotV2S3PrefixLocationPropertyToTerraform(struct!.sourceS3PrefixLocation),
        source_type: cdktn.stringToTerraform(struct!.sourceType),
    }
}


export function ccSnapshotV2ImportSourceConfigurationPropertyToHclTerraform(struct?: CcSnapshotV2.ImportSourceConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        import_role_arn: {
            value: cdktn.stringToHclTerraform(struct!.importRoleArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        source_encryption_configuration: {
            value: ccSnapshotV2SourceEncryptionConfigurationPropertyToHclTerraform(struct!.sourceEncryptionConfiguration),
            isBlock: true,
            type: "struct",
            storageClassType: "SourceEncryptionConfigurationProperty",
        },
        source_s3_prefix_location: {
            value: ccSnapshotV2S3PrefixLocationPropertyToHclTerraform(struct!.sourceS3PrefixLocation),
            isBlock: true,
            type: "struct",
            storageClassType: "S3PrefixLocationProperty",
        },
        source_type: {
            value: cdktn.stringToHclTerraform(struct!.sourceType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccSnapshotV2SnapshotEncryptionConfigurationDescriptionPropertyToTerraform(struct?: CcSnapshotV2.SnapshotEncryptionConfigurationDescriptionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key_id: cdktn.stringToTerraform(struct!.keyId),
        key_type: cdktn.stringToTerraform(struct!.keyType),
    }
}


export function ccSnapshotV2SnapshotEncryptionConfigurationDescriptionPropertyToHclTerraform(struct?: CcSnapshotV2.SnapshotEncryptionConfigurationDescriptionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        key_id: {
            value: cdktn.stringToHclTerraform(struct!.keyId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        key_type: {
            value: cdktn.stringToHclTerraform(struct!.keyType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccSnapshotV2SnapshotSourceDescriptionS3PrefixLocationPropertyToTerraform(struct?: CcSnapshotV2.SnapshotSourceDescriptionS3PrefixLocationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccSnapshotV2SnapshotSourceDescriptionS3PrefixLocationPropertyToHclTerraform(struct?: CcSnapshotV2.SnapshotSourceDescriptionS3PrefixLocationProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccSnapshotV2SourceApplicationDescriptionPropertyToTerraform(struct?: CcSnapshotV2.SourceApplicationDescriptionProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccSnapshotV2SourceApplicationDescriptionPropertyToHclTerraform(struct?: CcSnapshotV2.SourceApplicationDescriptionProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccSnapshotV2SnapshotSourceDescriptionPropertyToTerraform(struct?: CcSnapshotV2.SnapshotSourceDescriptionProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccSnapshotV2SnapshotSourceDescriptionPropertyToHclTerraform(struct?: CcSnapshotV2.SnapshotSourceDescriptionProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccSnapshotV2TagPropertyToTerraform(struct?: CcSnapshotV2.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccSnapshotV2TagPropertyToHclTerraform(struct?: CcSnapshotV2.TagProperty | cdktn.IResolvable): any {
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


export namespace CcSnapshotV2 {
export interface SourceEncryptionConfigurationProperty {
    /**
    * The ARN of the customer managed KMS key. Required when KeyType is CUSTOMER_MANAGED_KEY; must be omitted for AWS_OWNED_KEY.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#key_id CcSnapshotV2#key_id}
    */
    readonly keyId?: string;
    /**
    * The type of KMS key: AWS_OWNED_KEY or CUSTOMER_MANAGED_KEY.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#key_type CcSnapshotV2#key_type}
    */
    readonly keyType?: string;
}
export class SourceEncryptionConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SourceEncryptionConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._keyId !== undefined) {
            hasAnyValues = true;
            internalValueResult.keyId = this._keyId;
        }
        if (this._keyType !== undefined) {
            hasAnyValues = true;
            internalValueResult.keyType = this._keyType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SourceEncryptionConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._keyId = undefined;
            this._keyType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._keyId = value.keyId;
            this._keyType = value.keyType;
        }
    }

    // key_id - computed: true, optional: true, required: false
    private _keyId?: string; 
    public get keyId() {
        return this.getStringAttribute('key_id');
    }
    public set keyId(value: string) {
        this._keyId = value;
    }
    public resetKeyId() {
        this._keyId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get keyIdInput() {
        return this._keyId;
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
}
export interface S3PrefixLocationProperty {
    /**
    * The ARN of the S3 bucket.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#bucket_arn CcSnapshotV2#bucket_arn}
    */
    readonly bucketArn?: string;
    /**
    * The S3 key prefix.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#key_prefix CcSnapshotV2#key_prefix}
    */
    readonly keyPrefix?: string;
}
export class S3PrefixLocationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): S3PrefixLocationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketArn = this._bucketArn;
        }
        if (this._keyPrefix !== undefined) {
            hasAnyValues = true;
            internalValueResult.keyPrefix = this._keyPrefix;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: S3PrefixLocationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketArn = undefined;
            this._keyPrefix = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketArn = value.bucketArn;
            this._keyPrefix = value.keyPrefix;
        }
    }

    // bucket_arn - computed: true, optional: true, required: false
    private _bucketArn?: string; 
    public get bucketArn() {
        return this.getStringAttribute('bucket_arn');
    }
    public set bucketArn(value: string) {
        this._bucketArn = value;
    }
    public resetBucketArn() {
        this._bucketArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get bucketArnInput() {
        return this._bucketArn;
    }

    // key_prefix - computed: true, optional: true, required: false
    private _keyPrefix?: string; 
    public get keyPrefix() {
        return this.getStringAttribute('key_prefix');
    }
    public set keyPrefix(value: string) {
        this._keyPrefix = value;
    }
    public resetKeyPrefix() {
        this._keyPrefix = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get keyPrefixInput() {
        return this._keyPrefix;
    }
}
export interface ImportSourceConfigurationProperty {
    /**
    * The ARN of the IAM role that the service assumes to read the snapshot files from Amazon S3 (and to decrypt them, if they are encrypted with a customer managed key).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#import_role_arn CcSnapshotV2#import_role_arn}
    */
    readonly importRoleArn?: string;
    /**
    * The encryption of the snapshot files in Amazon S3.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#source_encryption_configuration CcSnapshotV2#source_encryption_configuration}
    */
    readonly sourceEncryptionConfiguration?: SourceEncryptionConfigurationProperty;
    /**
    * The Amazon S3 bucket and key prefix that hold the snapshot files, for example the prefix an ExportSnapshot operation wrote them to.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#source_s3_prefix_location CcSnapshotV2#source_s3_prefix_location}
    */
    readonly sourceS3PrefixLocation?: S3PrefixLocationProperty;
    /**
    * The type of storage the snapshot is imported from.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#source_type CcSnapshotV2#source_type}
    */
    readonly sourceType?: string;
}
export class ImportSourceConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ImportSourceConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._importRoleArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.importRoleArn = this._importRoleArn;
        }
        if (this._sourceEncryptionConfiguration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.sourceEncryptionConfiguration = this._sourceEncryptionConfiguration?.internalValue;
        }
        if (this._sourceS3PrefixLocation?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.sourceS3PrefixLocation = this._sourceS3PrefixLocation?.internalValue;
        }
        if (this._sourceType !== undefined) {
            hasAnyValues = true;
            internalValueResult.sourceType = this._sourceType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ImportSourceConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._importRoleArn = undefined;
            this._sourceEncryptionConfiguration.internalValue = undefined;
            this._sourceS3PrefixLocation.internalValue = undefined;
            this._sourceType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._importRoleArn = value.importRoleArn;
            this._sourceEncryptionConfiguration.internalValue = value.sourceEncryptionConfiguration;
            this._sourceS3PrefixLocation.internalValue = value.sourceS3PrefixLocation;
            this._sourceType = value.sourceType;
        }
    }

    // import_role_arn - computed: true, optional: true, required: false
    private _importRoleArn?: string; 
    public get importRoleArn() {
        return this.getStringAttribute('import_role_arn');
    }
    public set importRoleArn(value: string) {
        this._importRoleArn = value;
    }
    public resetImportRoleArn() {
        this._importRoleArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get importRoleArnInput() {
        return this._importRoleArn;
    }

    // source_encryption_configuration - computed: true, optional: true, required: false
    private _sourceEncryptionConfiguration = new SourceEncryptionConfigurationPropertyOutputReference(this, "source_encryption_configuration");
    public get sourceEncryptionConfiguration() {
        return this._sourceEncryptionConfiguration;
    }
    public putSourceEncryptionConfiguration(value: SourceEncryptionConfigurationProperty) {
        this._sourceEncryptionConfiguration.internalValue = value;
    }
    public resetSourceEncryptionConfiguration() {
        this._sourceEncryptionConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceEncryptionConfigurationInput() {
        return this._sourceEncryptionConfiguration.internalValue;
    }

    // source_s3_prefix_location - computed: true, optional: true, required: false
    private _sourceS3PrefixLocation = new S3PrefixLocationPropertyOutputReference(this, "source_s3_prefix_location");
    public get sourceS3PrefixLocation() {
        return this._sourceS3PrefixLocation;
    }
    public putSourceS3PrefixLocation(value: S3PrefixLocationProperty) {
        this._sourceS3PrefixLocation.internalValue = value;
    }
    public resetSourceS3PrefixLocation() {
        this._sourceS3PrefixLocation.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceS3PrefixLocationInput() {
        return this._sourceS3PrefixLocation.internalValue;
    }

    // source_type - computed: true, optional: true, required: false
    private _sourceType?: string; 
    public get sourceType() {
        return this.getStringAttribute('source_type');
    }
    public set sourceType(value: string) {
        this._sourceType = value;
    }
    public resetSourceType() {
        this._sourceType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceTypeInput() {
        return this._sourceType;
    }
}
export interface SnapshotEncryptionConfigurationDescriptionProperty {
    /**
    * The ARN of the customer managed KMS key. Required when KeyType is CUSTOMER_MANAGED_KEY; must be omitted for AWS_OWNED_KEY.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#key_id CcSnapshotV2#key_id}
    */
    readonly keyId?: string;
    /**
    * The type of KMS key: AWS_OWNED_KEY or CUSTOMER_MANAGED_KEY.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#key_type CcSnapshotV2#key_type}
    */
    readonly keyType?: string;
}
export class SnapshotEncryptionConfigurationDescriptionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SnapshotEncryptionConfigurationDescriptionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._keyId !== undefined) {
            hasAnyValues = true;
            internalValueResult.keyId = this._keyId;
        }
        if (this._keyType !== undefined) {
            hasAnyValues = true;
            internalValueResult.keyType = this._keyType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SnapshotEncryptionConfigurationDescriptionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._keyId = undefined;
            this._keyType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._keyId = value.keyId;
            this._keyType = value.keyType;
        }
    }

    // key_id - computed: true, optional: true, required: false
    private _keyId?: string; 
    public get keyId() {
        return this.getStringAttribute('key_id');
    }
    public set keyId(value: string) {
        this._keyId = value;
    }
    public resetKeyId() {
        this._keyId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get keyIdInput() {
        return this._keyId;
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
}
export interface SnapshotSourceDescriptionS3PrefixLocationProperty {
}
export class SnapshotSourceDescriptionS3PrefixLocationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SnapshotSourceDescriptionS3PrefixLocationProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SnapshotSourceDescriptionS3PrefixLocationProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // bucket_arn - computed: true, optional: false, required: false
    public get bucketArn() {
        return this.getStringAttribute('bucket_arn');
    }

    // key_prefix - computed: true, optional: false, required: false
    public get keyPrefix() {
        return this.getStringAttribute('key_prefix');
    }
}
export interface SourceApplicationDescriptionProperty {
}
export class SourceApplicationDescriptionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SourceApplicationDescriptionProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SourceApplicationDescriptionProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // application_creation_timestamp - computed: true, optional: false, required: false
    public get applicationCreationTimestamp() {
        return this.getStringAttribute('application_creation_timestamp');
    }

    // application_name - computed: true, optional: false, required: false
    public get applicationName() {
        return this.getStringAttribute('application_name');
    }

    // application_version_id - computed: true, optional: false, required: false
    public get applicationVersionId() {
        return this.getNumberAttribute('application_version_id');
    }
}
export interface SnapshotSourceDescriptionProperty {
}
export class SnapshotSourceDescriptionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SnapshotSourceDescriptionProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SnapshotSourceDescriptionProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // s3_prefix_location - computed: true, optional: false, required: false
    private _s3PrefixLocation = new SnapshotSourceDescriptionS3PrefixLocationPropertyOutputReference(this, "s3_prefix_location");
    public get s3PrefixLocation() {
        return this._s3PrefixLocation;
    }

    // source_application_description - computed: true, optional: false, required: false
    private _sourceApplicationDescription = new SourceApplicationDescriptionPropertyOutputReference(this, "source_application_description");
    public get sourceApplicationDescription() {
        return this._sourceApplicationDescription;
    }
}
export interface TagProperty {
    /**
    * The key of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#key CcSnapshotV2#key}
    */
    readonly key?: string;
    /**
    * The value of the tag.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/kinesisanalyticsv2_snapshot#value CcSnapshotV2#value}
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

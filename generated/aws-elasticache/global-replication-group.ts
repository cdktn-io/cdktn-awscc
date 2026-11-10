// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcGlobalReplicationGroupProps extends cdktn.TerraformMetaArguments {
    /**
    * AutomaticFailoverEnabled
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#automatic_failover_enabled CcGlobalReplicationGroup#automatic_failover_enabled}
    */
    readonly automaticFailoverEnabled?: boolean | cdktn.IResolvable;
    /**
    * The cache node type of the Global Datastore
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#cache_node_type CcGlobalReplicationGroup#cache_node_type}
    */
    readonly cacheNodeType?: string;
    /**
    * Cache parameter group name to use for the new engine version. This parameter cannot be modified independently.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#cache_parameter_group_name CcGlobalReplicationGroup#cache_parameter_group_name}
    */
    readonly cacheParameterGroupName?: string;
    /**
    * The engine of the Global Datastore.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#engine CcGlobalReplicationGroup#engine}
    */
    readonly engine?: string;
    /**
    * The engine version of the Global Datastore.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#engine_version CcGlobalReplicationGroup#engine_version}
    */
    readonly engineVersion?: string;
    /**
    * Indicates the number of node groups in the Global Datastore.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#global_node_group_count CcGlobalReplicationGroup#global_node_group_count}
    */
    readonly globalNodeGroupCount?: number;
    /**
    * The optional description of the Global Datastore
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#global_replication_group_description CcGlobalReplicationGroup#global_replication_group_description}
    */
    readonly globalReplicationGroupDescription?: string;
    /**
    * The suffix name of a Global Datastore. Amazon ElastiCache automatically applies a prefix to the Global Datastore ID when it is created. Each AWS Region has its own prefix. 
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#global_replication_group_id_suffix CcGlobalReplicationGroup#global_replication_group_id_suffix}
    */
    readonly globalReplicationGroupIdSuffix?: string;
    /**
    * The replication groups that comprise the Global Datastore.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#members CcGlobalReplicationGroup#members}
    */
    readonly members: CcGlobalReplicationGroup.GlobalReplicationGroupMemberProperty[] | cdktn.IResolvable;
    /**
    * Describes the replication group IDs, the AWS regions where they are stored and the shard configuration for each that comprise the Global Datastore 
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#regional_configurations CcGlobalReplicationGroup#regional_configurations}
    */
    readonly regionalConfigurations?: CcGlobalReplicationGroup.RegionalConfigurationProperty[] | cdktn.IResolvable;
    /**
    * An array of key-value pairs to apply to this Global Datastore.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#tags CcGlobalReplicationGroup#tags}
    */
    readonly tags?: CcGlobalReplicationGroup.TagProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group awscc_elasticache_global_replication_group}
*/
export class CcGlobalReplicationGroup extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_elasticache_global_replication_group";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcGlobalReplicationGroup resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcGlobalReplicationGroup to import
    * @param importFromId The id of the existing CcGlobalReplicationGroup that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcGlobalReplicationGroup to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_elasticache_global_replication_group", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::ElastiCache::GlobalReplicationGroup",l:[
        {AutomaticFailoverEnabled:"b",CacheNodeType:1,CacheParameterGroupName:1,Engine:1,EngineVersion:1,GlobalNodeGroupCount:"n",GlobalReplicationGroupDescription:1,GlobalReplicationGroupIdSuffix:1,Members:"[@1]",RegionalConfigurations:"[@2]",Tags:"(@4)"},
        {ReplicationGroupId:1,ReplicationGroupRegion:1,Role:1},
        {ReplicationGroupId:1,ReplicationGroupRegion:1,ReshardingConfigurations:"[@3]"},
        {NodeGroupId:1,PreferredAvailabilityZones:"[s]"},
        {Key:1,Value:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcGlobalReplicationGroup { return cfnRuntime.fromCfn(CcGlobalReplicationGroup, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group awscc_elasticache_global_replication_group} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcGlobalReplicationGroupProps
    */
    public constructor(scope: Construct, id: string, config: CcGlobalReplicationGroupProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_elasticache_global_replication_group',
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
    public _hydrate(config: CcGlobalReplicationGroupProps) {
        if (config.automaticFailoverEnabled !== undefined) { this._automaticFailoverEnabled = config.automaticFailoverEnabled; }
        if (config.cacheNodeType !== undefined) { this._cacheNodeType = config.cacheNodeType; }
        if (config.cacheParameterGroupName !== undefined) { this._cacheParameterGroupName = config.cacheParameterGroupName; }
        if (config.engine !== undefined) { this._engine = config.engine; }
        if (config.engineVersion !== undefined) { this._engineVersion = config.engineVersion; }
        if (config.globalNodeGroupCount !== undefined) { this._globalNodeGroupCount = config.globalNodeGroupCount; }
        if (config.globalReplicationGroupDescription !== undefined) { this._globalReplicationGroupDescription = config.globalReplicationGroupDescription; }
        if (config.globalReplicationGroupIdSuffix !== undefined) { this._globalReplicationGroupIdSuffix = config.globalReplicationGroupIdSuffix; }
        if (config.members !== undefined) { this._members.internalValue = config.members; }
        if (config.regionalConfigurations !== undefined) { this._regionalConfigurations.internalValue = config.regionalConfigurations; }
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

    // automatic_failover_enabled - computed: true, optional: true, required: false
    private _automaticFailoverEnabled?: boolean | cdktn.IResolvable; 
    public get automaticFailoverEnabled() {
        return this.getBooleanAttribute('automatic_failover_enabled');
    }
    public set automaticFailoverEnabled(value: boolean | cdktn.IResolvable) {
        this._automaticFailoverEnabled = value;
    }
    public resetAutomaticFailoverEnabled() {
        this._automaticFailoverEnabled = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get automaticFailoverEnabledInput() {
        return this._automaticFailoverEnabled;
    }

    // cache_node_type - computed: true, optional: true, required: false
    private _cacheNodeType?: string; 
    public get cacheNodeType() {
        return this.getStringAttribute('cache_node_type');
    }
    public set cacheNodeType(value: string) {
        this._cacheNodeType = value;
    }
    public resetCacheNodeType() {
        this._cacheNodeType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cacheNodeTypeInput() {
        return this._cacheNodeType;
    }

    // cache_parameter_group_name - computed: true, optional: true, required: false
    private _cacheParameterGroupName?: string; 
    public get cacheParameterGroupName() {
        return this.getStringAttribute('cache_parameter_group_name');
    }
    public set cacheParameterGroupName(value: string) {
        this._cacheParameterGroupName = value;
    }
    public resetCacheParameterGroupName() {
        this._cacheParameterGroupName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cacheParameterGroupNameInput() {
        return this._cacheParameterGroupName;
    }

    // engine - computed: true, optional: true, required: false
    private _engine?: string; 
    public get engine() {
        return this.getStringAttribute('engine');
    }
    public set engine(value: string) {
        this._engine = value;
    }
    public resetEngine() {
        this._engine = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get engineInput() {
        return this._engine;
    }

    // engine_version - computed: true, optional: true, required: false
    private _engineVersion?: string; 
    public get engineVersion() {
        return this.getStringAttribute('engine_version');
    }
    public set engineVersion(value: string) {
        this._engineVersion = value;
    }
    public resetEngineVersion() {
        this._engineVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get engineVersionInput() {
        return this._engineVersion;
    }

    // global_node_group_count - computed: true, optional: true, required: false
    private _globalNodeGroupCount?: number; 
    public get globalNodeGroupCount() {
        return this.getNumberAttribute('global_node_group_count');
    }
    public set globalNodeGroupCount(value: number) {
        this._globalNodeGroupCount = value;
    }
    public resetGlobalNodeGroupCount() {
        this._globalNodeGroupCount = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get globalNodeGroupCountInput() {
        return this._globalNodeGroupCount;
    }

    // global_replication_group_description - computed: true, optional: true, required: false
    private _globalReplicationGroupDescription?: string; 
    public get globalReplicationGroupDescription() {
        return this.getStringAttribute('global_replication_group_description');
    }
    public set globalReplicationGroupDescription(value: string) {
        this._globalReplicationGroupDescription = value;
    }
    public resetGlobalReplicationGroupDescription() {
        this._globalReplicationGroupDescription = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get globalReplicationGroupDescriptionInput() {
        return this._globalReplicationGroupDescription;
    }

    // global_replication_group_id - computed: true, optional: false, required: false
    public get globalReplicationGroupId() {
        return this.getStringAttribute('global_replication_group_id');
    }

    // global_replication_group_id_suffix - computed: true, optional: true, required: false
    private _globalReplicationGroupIdSuffix?: string; 
    public get globalReplicationGroupIdSuffix() {
        return this.getStringAttribute('global_replication_group_id_suffix');
    }
    public set globalReplicationGroupIdSuffix(value: string) {
        this._globalReplicationGroupIdSuffix = value;
    }
    public resetGlobalReplicationGroupIdSuffix() {
        this._globalReplicationGroupIdSuffix = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get globalReplicationGroupIdSuffixInput() {
        return this._globalReplicationGroupIdSuffix;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // members - computed: false, optional: false, required: true
    private _members = new CcGlobalReplicationGroup.GlobalReplicationGroupMemberPropertyList(this, "members", false);
    public get members() {
        return this._members;
    }
    public putMembers(value: CcGlobalReplicationGroup.GlobalReplicationGroupMemberProperty[] | cdktn.IResolvable) {
        this._members.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get membersInput() {
        return this._members.internalValue;
    }

    // regional_configurations - computed: true, optional: true, required: false
    private _regionalConfigurations = new CcGlobalReplicationGroup.RegionalConfigurationPropertyList(this, "regional_configurations", false);
    public get regionalConfigurations() {
        return this._regionalConfigurations;
    }
    public putRegionalConfigurations(value: CcGlobalReplicationGroup.RegionalConfigurationProperty[] | cdktn.IResolvable) {
        this._regionalConfigurations.internalValue = value;
    }
    public resetRegionalConfigurations() {
        this._regionalConfigurations.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get regionalConfigurationsInput() {
        return this._regionalConfigurations.internalValue;
    }

    // status - computed: true, optional: false, required: false
    public get status() {
        return this.getStringAttribute('status');
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcGlobalReplicationGroup.TagPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcGlobalReplicationGroup.TagProperty[] | cdktn.IResolvable) {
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
            automatic_failover_enabled: cdktn.booleanToTerraform(this._automaticFailoverEnabled),
            cache_node_type: cdktn.stringToTerraform(this._cacheNodeType),
            cache_parameter_group_name: cdktn.stringToTerraform(this._cacheParameterGroupName),
            engine: cdktn.stringToTerraform(this._engine),
            engine_version: cdktn.stringToTerraform(this._engineVersion),
            global_node_group_count: cdktn.numberToTerraform(this._globalNodeGroupCount),
            global_replication_group_description: cdktn.stringToTerraform(this._globalReplicationGroupDescription),
            global_replication_group_id_suffix: cdktn.stringToTerraform(this._globalReplicationGroupIdSuffix),
            members: cdktn.listMapper(ccGlobalReplicationGroupGlobalReplicationGroupMemberPropertyToTerraform, false)(this._members.internalValue),
            regional_configurations: cdktn.listMapper(ccGlobalReplicationGroupRegionalConfigurationPropertyToTerraform, false)(this._regionalConfigurations.internalValue),
            tags: cdktn.listMapper(ccGlobalReplicationGroupTagPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            automatic_failover_enabled: {
                value: cdktn.booleanToHclTerraform(this._automaticFailoverEnabled),
                isBlock: false,
                type: "simple",
                storageClassType: "boolean",
            },
            cache_node_type: {
                value: cdktn.stringToHclTerraform(this._cacheNodeType),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            cache_parameter_group_name: {
                value: cdktn.stringToHclTerraform(this._cacheParameterGroupName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            engine: {
                value: cdktn.stringToHclTerraform(this._engine),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            engine_version: {
                value: cdktn.stringToHclTerraform(this._engineVersion),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            global_node_group_count: {
                value: cdktn.numberToHclTerraform(this._globalNodeGroupCount),
                isBlock: false,
                type: "simple",
                storageClassType: "number",
            },
            global_replication_group_description: {
                value: cdktn.stringToHclTerraform(this._globalReplicationGroupDescription),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            global_replication_group_id_suffix: {
                value: cdktn.stringToHclTerraform(this._globalReplicationGroupIdSuffix),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            members: {
                value: cdktn.listMapperHcl(ccGlobalReplicationGroupGlobalReplicationGroupMemberPropertyToHclTerraform, false)(this._members.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcGlobalReplicationGroup.GlobalReplicationGroupMemberPropertyList",
            },
            regional_configurations: {
                value: cdktn.listMapperHcl(ccGlobalReplicationGroupRegionalConfigurationPropertyToHclTerraform, false)(this._regionalConfigurations.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcGlobalReplicationGroup.RegionalConfigurationPropertyList",
            },
            tags: {
                value: cdktn.listMapperHcl(ccGlobalReplicationGroupTagPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcGlobalReplicationGroup.TagPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccGlobalReplicationGroupGlobalReplicationGroupMemberPropertyToTerraform(struct?: CcGlobalReplicationGroup.GlobalReplicationGroupMemberProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        replication_group_id: cdktn.stringToTerraform(struct!.replicationGroupId),
        replication_group_region: cdktn.stringToTerraform(struct!.replicationGroupRegion),
        role: cdktn.stringToTerraform(struct!.role),
    }
}


export function ccGlobalReplicationGroupGlobalReplicationGroupMemberPropertyToHclTerraform(struct?: CcGlobalReplicationGroup.GlobalReplicationGroupMemberProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        replication_group_id: {
            value: cdktn.stringToHclTerraform(struct!.replicationGroupId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        replication_group_region: {
            value: cdktn.stringToHclTerraform(struct!.replicationGroupRegion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        role: {
            value: cdktn.stringToHclTerraform(struct!.role),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGlobalReplicationGroupReshardingConfigurationPropertyToTerraform(struct?: CcGlobalReplicationGroup.ReshardingConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        node_group_id: cdktn.stringToTerraform(struct!.nodeGroupId),
        preferred_availability_zones: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.preferredAvailabilityZones),
    }
}


export function ccGlobalReplicationGroupReshardingConfigurationPropertyToHclTerraform(struct?: CcGlobalReplicationGroup.ReshardingConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        node_group_id: {
            value: cdktn.stringToHclTerraform(struct!.nodeGroupId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        preferred_availability_zones: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.preferredAvailabilityZones),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGlobalReplicationGroupRegionalConfigurationPropertyToTerraform(struct?: CcGlobalReplicationGroup.RegionalConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        replication_group_id: cdktn.stringToTerraform(struct!.replicationGroupId),
        replication_group_region: cdktn.stringToTerraform(struct!.replicationGroupRegion),
        resharding_configurations: cdktn.listMapper(ccGlobalReplicationGroupReshardingConfigurationPropertyToTerraform, false)(struct!.reshardingConfigurations),
    }
}


export function ccGlobalReplicationGroupRegionalConfigurationPropertyToHclTerraform(struct?: CcGlobalReplicationGroup.RegionalConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        replication_group_id: {
            value: cdktn.stringToHclTerraform(struct!.replicationGroupId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        replication_group_region: {
            value: cdktn.stringToHclTerraform(struct!.replicationGroupRegion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        resharding_configurations: {
            value: cdktn.listMapperHcl(ccGlobalReplicationGroupReshardingConfigurationPropertyToHclTerraform, false)(struct!.reshardingConfigurations),
            isBlock: true,
            type: "list",
            storageClassType: "ReshardingConfigurationPropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccGlobalReplicationGroupTagPropertyToTerraform(struct?: CcGlobalReplicationGroup.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccGlobalReplicationGroupTagPropertyToHclTerraform(struct?: CcGlobalReplicationGroup.TagProperty | cdktn.IResolvable): any {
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


export namespace CcGlobalReplicationGroup {
export interface GlobalReplicationGroupMemberProperty {
    /**
    * Regionally unique identifier for the member i.e. ReplicationGroupId.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#replication_group_id CcGlobalReplicationGroup#replication_group_id}
    */
    readonly replicationGroupId?: string;
    /**
    * The AWS region of the Global Datastore member.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#replication_group_region CcGlobalReplicationGroup#replication_group_region}
    */
    readonly replicationGroupRegion?: string;
    /**
    * Indicates the role of the member, primary or secondary.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#role CcGlobalReplicationGroup#role}
    */
    readonly role?: string;
}
export class GlobalReplicationGroupMemberPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): GlobalReplicationGroupMemberProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._replicationGroupId !== undefined) {
            hasAnyValues = true;
            internalValueResult.replicationGroupId = this._replicationGroupId;
        }
        if (this._replicationGroupRegion !== undefined) {
            hasAnyValues = true;
            internalValueResult.replicationGroupRegion = this._replicationGroupRegion;
        }
        if (this._role !== undefined) {
            hasAnyValues = true;
            internalValueResult.role = this._role;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: GlobalReplicationGroupMemberProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._replicationGroupId = undefined;
            this._replicationGroupRegion = undefined;
            this._role = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._replicationGroupId = value.replicationGroupId;
            this._replicationGroupRegion = value.replicationGroupRegion;
            this._role = value.role;
        }
    }

    // replication_group_id - computed: true, optional: true, required: false
    private _replicationGroupId?: string; 
    public get replicationGroupId() {
        return this.getStringAttribute('replication_group_id');
    }
    public set replicationGroupId(value: string) {
        this._replicationGroupId = value;
    }
    public resetReplicationGroupId() {
        this._replicationGroupId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get replicationGroupIdInput() {
        return this._replicationGroupId;
    }

    // replication_group_region - computed: true, optional: true, required: false
    private _replicationGroupRegion?: string; 
    public get replicationGroupRegion() {
        return this.getStringAttribute('replication_group_region');
    }
    public set replicationGroupRegion(value: string) {
        this._replicationGroupRegion = value;
    }
    public resetReplicationGroupRegion() {
        this._replicationGroupRegion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get replicationGroupRegionInput() {
        return this._replicationGroupRegion;
    }

    // role - computed: true, optional: true, required: false
    private _role?: string; 
    public get role() {
        return this.getStringAttribute('role');
    }
    public set role(value: string) {
        this._role = value;
    }
    public resetRole() {
        this._role = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get roleInput() {
        return this._role;
    }
}

export class GlobalReplicationGroupMemberPropertyList extends cdktn.ComplexList {
    public internalValue? : GlobalReplicationGroupMemberProperty[] | cdktn.IResolvable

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
    public get(index: number): GlobalReplicationGroupMemberPropertyOutputReference {
        return new GlobalReplicationGroupMemberPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface ReshardingConfigurationProperty {
    /**
    * Unique identifier for the Node Group. This is either auto-generated by ElastiCache (4-digit id) or a user supplied id.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#node_group_id CcGlobalReplicationGroup#node_group_id}
    */
    readonly nodeGroupId?: string;
    /**
    * A list of preferred availability zones for the nodes of new node groups.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#preferred_availability_zones CcGlobalReplicationGroup#preferred_availability_zones}
    */
    readonly preferredAvailabilityZones?: string[];
}
export class ReshardingConfigurationPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): ReshardingConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._nodeGroupId !== undefined) {
            hasAnyValues = true;
            internalValueResult.nodeGroupId = this._nodeGroupId;
        }
        if (this._preferredAvailabilityZones !== undefined) {
            hasAnyValues = true;
            internalValueResult.preferredAvailabilityZones = this._preferredAvailabilityZones;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ReshardingConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._nodeGroupId = undefined;
            this._preferredAvailabilityZones = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._nodeGroupId = value.nodeGroupId;
            this._preferredAvailabilityZones = value.preferredAvailabilityZones;
        }
    }

    // node_group_id - computed: true, optional: true, required: false
    private _nodeGroupId?: string; 
    public get nodeGroupId() {
        return this.getStringAttribute('node_group_id');
    }
    public set nodeGroupId(value: string) {
        this._nodeGroupId = value;
    }
    public resetNodeGroupId() {
        this._nodeGroupId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get nodeGroupIdInput() {
        return this._nodeGroupId;
    }

    // preferred_availability_zones - computed: true, optional: true, required: false
    private _preferredAvailabilityZones?: string[]; 
    public get preferredAvailabilityZones() {
        return this.getListAttribute('preferred_availability_zones');
    }
    public set preferredAvailabilityZones(value: string[]) {
        this._preferredAvailabilityZones = value;
    }
    public resetPreferredAvailabilityZones() {
        this._preferredAvailabilityZones = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get preferredAvailabilityZonesInput() {
        return this._preferredAvailabilityZones;
    }
}

export class ReshardingConfigurationPropertyList extends cdktn.ComplexList {
    public internalValue? : ReshardingConfigurationProperty[] | cdktn.IResolvable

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
    public get(index: number): ReshardingConfigurationPropertyOutputReference {
        return new ReshardingConfigurationPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface RegionalConfigurationProperty {
    /**
    * The replication group id of the Global Datastore member.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#replication_group_id CcGlobalReplicationGroup#replication_group_id}
    */
    readonly replicationGroupId?: string;
    /**
    * The AWS region of the Global Datastore member.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#replication_group_region CcGlobalReplicationGroup#replication_group_region}
    */
    readonly replicationGroupRegion?: string;
    /**
    * A list of PreferredAvailabilityZones objects that specifies the configuration of a node group in the resharded cluster. 
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#resharding_configurations CcGlobalReplicationGroup#resharding_configurations}
    */
    readonly reshardingConfigurations?: ReshardingConfigurationProperty[] | cdktn.IResolvable;
}
export class RegionalConfigurationPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): RegionalConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._replicationGroupId !== undefined) {
            hasAnyValues = true;
            internalValueResult.replicationGroupId = this._replicationGroupId;
        }
        if (this._replicationGroupRegion !== undefined) {
            hasAnyValues = true;
            internalValueResult.replicationGroupRegion = this._replicationGroupRegion;
        }
        if (this._reshardingConfigurations?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.reshardingConfigurations = this._reshardingConfigurations?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RegionalConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._replicationGroupId = undefined;
            this._replicationGroupRegion = undefined;
            this._reshardingConfigurations.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._replicationGroupId = value.replicationGroupId;
            this._replicationGroupRegion = value.replicationGroupRegion;
            this._reshardingConfigurations.internalValue = value.reshardingConfigurations;
        }
    }

    // replication_group_id - computed: true, optional: true, required: false
    private _replicationGroupId?: string; 
    public get replicationGroupId() {
        return this.getStringAttribute('replication_group_id');
    }
    public set replicationGroupId(value: string) {
        this._replicationGroupId = value;
    }
    public resetReplicationGroupId() {
        this._replicationGroupId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get replicationGroupIdInput() {
        return this._replicationGroupId;
    }

    // replication_group_region - computed: true, optional: true, required: false
    private _replicationGroupRegion?: string; 
    public get replicationGroupRegion() {
        return this.getStringAttribute('replication_group_region');
    }
    public set replicationGroupRegion(value: string) {
        this._replicationGroupRegion = value;
    }
    public resetReplicationGroupRegion() {
        this._replicationGroupRegion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get replicationGroupRegionInput() {
        return this._replicationGroupRegion;
    }

    // resharding_configurations - computed: true, optional: true, required: false
    private _reshardingConfigurations = new ReshardingConfigurationPropertyList(this, "resharding_configurations", false);
    public get reshardingConfigurations() {
        return this._reshardingConfigurations;
    }
    public putReshardingConfigurations(value: ReshardingConfigurationProperty[] | cdktn.IResolvable) {
        this._reshardingConfigurations.internalValue = value;
    }
    public resetReshardingConfigurations() {
        this._reshardingConfigurations.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get reshardingConfigurationsInput() {
        return this._reshardingConfigurations.internalValue;
    }
}

export class RegionalConfigurationPropertyList extends cdktn.ComplexList {
    public internalValue? : RegionalConfigurationProperty[] | cdktn.IResolvable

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
    public get(index: number): RegionalConfigurationPropertyOutputReference {
        return new RegionalConfigurationPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface TagProperty {
    /**
    * The key for the tag. May not be null.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#key CcGlobalReplicationGroup#key}
    */
    readonly key?: string;
    /**
    * The tag's value. May be null.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/elasticache_global_replication_group#value CcGlobalReplicationGroup#value}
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

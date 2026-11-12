// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcNodegroupProps extends cdktn.TerraformMetaArguments {
    /**
    * The AMI type for your node group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#ami_type CcNodegroup#ami_type}
    */
    readonly amiType?: string;
    /**
    * The capacity type of your managed node group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#capacity_type CcNodegroup#capacity_type}
    */
    readonly capacityType?: string;
    /**
    * Name of the cluster to create the node group in.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#cluster_name CcNodegroup#cluster_name}
    */
    readonly clusterName: string;
    /**
    * The root device disk size (in GiB) for your node group instances.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#disk_size CcNodegroup#disk_size}
    */
    readonly diskSize?: number;
    /**
    * Force the update if the existing node group's pods are unable to be drained due to a pod disruption budget issue.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#force_update_enabled CcNodegroup#force_update_enabled}
    */
    readonly forceUpdateEnabled?: boolean | cdktn.IResolvable;
    /**
    * Specify the instance types for a node group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#instance_types CcNodegroup#instance_types}
    */
    readonly instanceTypes?: string[];
    /**
    * The Kubernetes labels to be applied to the nodes in the node group when they are created.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#labels CcNodegroup#labels}
    */
    readonly labels?: { [key: string]: string };
    /**
    * An object representing a node group's launch template specification.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#launch_template CcNodegroup#launch_template}
    */
    readonly launchTemplate?: CcNodegroup.LaunchTemplateSpecificationProperty;
    /**
    * The node auto repair configuration for node group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#node_repair_config CcNodegroup#node_repair_config}
    */
    readonly nodeRepairConfig?: CcNodegroup.NodeRepairConfigProperty;
    /**
    * The Amazon Resource Name (ARN) of the IAM role to associate with your node group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#node_role CcNodegroup#node_role}
    */
    readonly nodeRole: string;
    /**
    * The unique name to give your node group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#nodegroup_name CcNodegroup#nodegroup_name}
    */
    readonly nodegroupName?: string;
    /**
    * The AMI version of the Amazon EKS-optimized AMI to use with your node group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#release_version CcNodegroup#release_version}
    */
    readonly releaseVersion?: string;
    /**
    * The remote access (SSH) configuration to use with your node group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#remote_access CcNodegroup#remote_access}
    */
    readonly remoteAccess?: CcNodegroup.RemoteAccessProperty;
    /**
    * The scaling configuration details for the Auto Scaling group that is created for your node group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#scaling_config CcNodegroup#scaling_config}
    */
    readonly scalingConfig?: CcNodegroup.ScalingConfigProperty;
    /**
    * The subnets to use for the Auto Scaling group that is created for your node group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#subnets CcNodegroup#subnets}
    */
    readonly subnets: string[];
    /**
    * The metadata, as key-value pairs, to apply to the node group to assist with categorization and organization. Follows same schema as Labels for consistency.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#tags CcNodegroup#tags}
    */
    readonly tags?: { [key: string]: string };
    /**
    * The Kubernetes taints to be applied to the nodes in the node group when they are created.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#taints CcNodegroup#taints}
    */
    readonly taints?: CcNodegroup.TaintProperty[] | cdktn.IResolvable;
    /**
    * The node group update configuration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#update_config CcNodegroup#update_config}
    */
    readonly updateConfig?: CcNodegroup.UpdateConfigProperty;
    /**
    * The Kubernetes version to use for your managed nodes.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#version CcNodegroup#version}
    */
    readonly version?: string;
    /**
    * The warm pool configuration details for the Auto Scaling group that is created for the node group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#warm_pool_config CcNodegroup#warm_pool_config}
    */
    readonly warmPoolConfig?: CcNodegroup.WarmPoolConfigProperty;
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup awscc_eks_nodegroup}
*/
export class CcNodegroup extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_eks_nodegroup";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcNodegroup resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcNodegroup to import
    * @param importFromId The id of the existing CcNodegroup that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcNodegroup to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_eks_nodegroup", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::EKS::Nodegroup",l:[
        {AmiType:1,CapacityType:1,ClusterName:1,DiskSize:"n",ForceUpdateEnabled:"b",InstanceTypes:"[s]",Labels:"<s>",LaunchTemplate:"@1",NodeRepairConfig:"@2",NodeRole:1,NodegroupName:1,ReleaseVersion:1,RemoteAccess:"@4",ScalingConfig:"@5",Subnets:"[s]",Tags:"<s>",Taints:"[@6]",UpdateConfig:"@7",Version:1,WarmPoolConfig:"@8"},
        {Id:1,Name:1,Version:1},
        {Enabled:"b",MaxParallelNodesRepairedCount:"n",MaxParallelNodesRepairedPercentage:"n",MaxUnhealthyNodeThresholdCount:"n",MaxUnhealthyNodeThresholdPercentage:"n",NodeRepairConfigOverrides:"[@3]"},
        {MinRepairWaitTimeMins:"n",NodeMonitoringCondition:1,NodeUnhealthyReason:1,RepairAction:1},
        {Ec2SshKey:["s","ec_2_ssh_key"],SourceSecurityGroups:"[s]"},
        {DesiredSize:"n",MaxSize:"n",MinSize:"n"},
        {Effect:1,Key:1,Value:1},
        {MaxUnavailable:"n",MaxUnavailablePercentage:"n",UpdateStrategy:1},
        {Enabled:"b",MaxGroupPreparedCapacity:"n",MinSize:"n",PoolState:1,ReuseOnScaleIn:"b"}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcNodegroup { return cfnRuntime.fromCfn(CcNodegroup, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup awscc_eks_nodegroup} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcNodegroupProps
    */
    public constructor(scope: Construct, id: string, config: CcNodegroupProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_eks_nodegroup',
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
    public _hydrate(config: CcNodegroupProps) {
        if (config.amiType !== undefined) { this._amiType = config.amiType; }
        if (config.capacityType !== undefined) { this._capacityType = config.capacityType; }
        if (config.clusterName !== undefined) { this._clusterName = config.clusterName; }
        if (config.diskSize !== undefined) { this._diskSize = config.diskSize; }
        if (config.forceUpdateEnabled !== undefined) { this._forceUpdateEnabled = config.forceUpdateEnabled; }
        if (config.instanceTypes !== undefined) { this._instanceTypes = config.instanceTypes; }
        if (config.labels !== undefined) { this._labels = config.labels; }
        if (config.launchTemplate !== undefined) { this._launchTemplate.internalValue = config.launchTemplate; }
        if (config.nodeRepairConfig !== undefined) { this._nodeRepairConfig.internalValue = config.nodeRepairConfig; }
        if (config.nodeRole !== undefined) { this._nodeRole = config.nodeRole; }
        if (config.nodegroupName !== undefined) { this._nodegroupName = config.nodegroupName; }
        if (config.releaseVersion !== undefined) { this._releaseVersion = config.releaseVersion; }
        if (config.remoteAccess !== undefined) { this._remoteAccess.internalValue = config.remoteAccess; }
        if (config.scalingConfig !== undefined) { this._scalingConfig.internalValue = config.scalingConfig; }
        if (config.subnets !== undefined) { this._subnets = config.subnets; }
        if (config.tags !== undefined) { this._tags = config.tags; }
        if (config.taints !== undefined) { this._taints.internalValue = config.taints; }
        if (config.updateConfig !== undefined) { this._updateConfig.internalValue = config.updateConfig; }
        if (config.version !== undefined) { this._version = config.version; }
        if (config.warmPoolConfig !== undefined) { this._warmPoolConfig.internalValue = config.warmPoolConfig; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // ami_type - computed: true, optional: true, required: false
    private _amiType?: string; 
    public get amiType() {
        return this.getStringAttribute('ami_type');
    }
    public set amiType(value: string) {
        this._amiType = value;
    }
    public resetAmiType() {
        this._amiType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get amiTypeInput() {
        return this._amiType;
    }

    // arn - computed: true, optional: false, required: false
    public get arn() {
        return this.getStringAttribute('arn');
    }

    // capacity_type - computed: true, optional: true, required: false
    private _capacityType?: string; 
    public get capacityType() {
        return this.getStringAttribute('capacity_type');
    }
    public set capacityType(value: string) {
        this._capacityType = value;
    }
    public resetCapacityType() {
        this._capacityType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get capacityTypeInput() {
        return this._capacityType;
    }

    // cluster_name - computed: false, optional: false, required: true
    private _clusterName?: string; 
    public get clusterName() {
        return this.getStringAttribute('cluster_name');
    }
    public set clusterName(value: string) {
        this._clusterName = value;
    }
    // Temporarily expose input value. Use with caution.
    public get clusterNameInput() {
        return this._clusterName;
    }

    // disk_size - computed: true, optional: true, required: false
    private _diskSize?: number; 
    public get diskSize() {
        return this.getNumberAttribute('disk_size');
    }
    public set diskSize(value: number) {
        this._diskSize = value;
    }
    public resetDiskSize() {
        this._diskSize = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get diskSizeInput() {
        return this._diskSize;
    }

    // force_update_enabled - computed: true, optional: true, required: false
    private _forceUpdateEnabled?: boolean | cdktn.IResolvable; 
    public get forceUpdateEnabled() {
        return this.getBooleanAttribute('force_update_enabled');
    }
    public set forceUpdateEnabled(value: boolean | cdktn.IResolvable) {
        this._forceUpdateEnabled = value;
    }
    public resetForceUpdateEnabled() {
        this._forceUpdateEnabled = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get forceUpdateEnabledInput() {
        return this._forceUpdateEnabled;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // instance_types - computed: true, optional: true, required: false
    private _instanceTypes?: string[]; 
    public get instanceTypes() {
        return this.getListAttribute('instance_types');
    }
    public set instanceTypes(value: string[]) {
        this._instanceTypes = value;
    }
    public resetInstanceTypes() {
        this._instanceTypes = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get instanceTypesInput() {
        return this._instanceTypes;
    }

    // labels - computed: true, optional: true, required: false
    private _labels?: { [key: string]: string }; 
    public get labels() {
        return this.getStringMapAttribute('labels');
    }
    public set labels(value: { [key: string]: string }) {
        this._labels = value;
    }
    public resetLabels() {
        this._labels = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get labelsInput() {
        return this._labels;
    }

    // launch_template - computed: true, optional: true, required: false
    private _launchTemplate = new CcNodegroup.LaunchTemplateSpecificationPropertyOutputReference(this, "launch_template");
    public get launchTemplate() {
        return this._launchTemplate;
    }
    public putLaunchTemplate(value: CcNodegroup.LaunchTemplateSpecificationProperty) {
        this._launchTemplate.internalValue = value;
    }
    public resetLaunchTemplate() {
        this._launchTemplate.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get launchTemplateInput() {
        return this._launchTemplate.internalValue;
    }

    // node_repair_config - computed: true, optional: true, required: false
    private _nodeRepairConfig = new CcNodegroup.NodeRepairConfigPropertyOutputReference(this, "node_repair_config");
    public get nodeRepairConfig() {
        return this._nodeRepairConfig;
    }
    public putNodeRepairConfig(value: CcNodegroup.NodeRepairConfigProperty) {
        this._nodeRepairConfig.internalValue = value;
    }
    public resetNodeRepairConfig() {
        this._nodeRepairConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get nodeRepairConfigInput() {
        return this._nodeRepairConfig.internalValue;
    }

    // node_role - computed: false, optional: false, required: true
    private _nodeRole?: string; 
    public get nodeRole() {
        return this.getStringAttribute('node_role');
    }
    public set nodeRole(value: string) {
        this._nodeRole = value;
    }
    // Temporarily expose input value. Use with caution.
    public get nodeRoleInput() {
        return this._nodeRole;
    }

    // nodegroup_id - computed: true, optional: false, required: false
    public get nodegroupId() {
        return this.getStringAttribute('nodegroup_id');
    }

    // nodegroup_name - computed: true, optional: true, required: false
    private _nodegroupName?: string; 
    public get nodegroupName() {
        return this.getStringAttribute('nodegroup_name');
    }
    public set nodegroupName(value: string) {
        this._nodegroupName = value;
    }
    public resetNodegroupName() {
        this._nodegroupName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get nodegroupNameInput() {
        return this._nodegroupName;
    }

    // release_version - computed: true, optional: true, required: false
    private _releaseVersion?: string; 
    public get releaseVersion() {
        return this.getStringAttribute('release_version');
    }
    public set releaseVersion(value: string) {
        this._releaseVersion = value;
    }
    public resetReleaseVersion() {
        this._releaseVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get releaseVersionInput() {
        return this._releaseVersion;
    }

    // remote_access - computed: true, optional: true, required: false
    private _remoteAccess = new CcNodegroup.RemoteAccessPropertyOutputReference(this, "remote_access");
    public get remoteAccess() {
        return this._remoteAccess;
    }
    public putRemoteAccess(value: CcNodegroup.RemoteAccessProperty) {
        this._remoteAccess.internalValue = value;
    }
    public resetRemoteAccess() {
        this._remoteAccess.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get remoteAccessInput() {
        return this._remoteAccess.internalValue;
    }

    // scaling_config - computed: true, optional: true, required: false
    private _scalingConfig = new CcNodegroup.ScalingConfigPropertyOutputReference(this, "scaling_config");
    public get scalingConfig() {
        return this._scalingConfig;
    }
    public putScalingConfig(value: CcNodegroup.ScalingConfigProperty) {
        this._scalingConfig.internalValue = value;
    }
    public resetScalingConfig() {
        this._scalingConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get scalingConfigInput() {
        return this._scalingConfig.internalValue;
    }

    // subnets - computed: false, optional: false, required: true
    private _subnets?: string[]; 
    public get subnets() {
        return this.getListAttribute('subnets');
    }
    public set subnets(value: string[]) {
        this._subnets = value;
    }
    // Temporarily expose input value. Use with caution.
    public get subnetsInput() {
        return this._subnets;
    }

    // tags - computed: true, optional: true, required: false
    private _tags?: { [key: string]: string }; 
    public get tags() {
        return this.getStringMapAttribute('tags');
    }
    public set tags(value: { [key: string]: string }) {
        this._tags = value;
    }
    public resetTags() {
        this._tags = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags;
    }

    // taints - computed: true, optional: true, required: false
    private _taints = new CcNodegroup.TaintPropertyList(this, "taints", false);
    public get taints() {
        return this._taints;
    }
    public putTaints(value: CcNodegroup.TaintProperty[] | cdktn.IResolvable) {
        this._taints.internalValue = value;
    }
    public resetTaints() {
        this._taints.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get taintsInput() {
        return this._taints.internalValue;
    }

    // update_config - computed: true, optional: true, required: false
    private _updateConfig = new CcNodegroup.UpdateConfigPropertyOutputReference(this, "update_config");
    public get updateConfig() {
        return this._updateConfig;
    }
    public putUpdateConfig(value: CcNodegroup.UpdateConfigProperty) {
        this._updateConfig.internalValue = value;
    }
    public resetUpdateConfig() {
        this._updateConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get updateConfigInput() {
        return this._updateConfig.internalValue;
    }

    // version - computed: true, optional: true, required: false
    private _version?: string; 
    public get version() {
        return this.getStringAttribute('version');
    }
    public set version(value: string) {
        this._version = value;
    }
    public resetVersion() {
        this._version = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get versionInput() {
        return this._version;
    }

    // warm_pool_config - computed: true, optional: true, required: false
    private _warmPoolConfig = new CcNodegroup.WarmPoolConfigPropertyOutputReference(this, "warm_pool_config");
    public get warmPoolConfig() {
        return this._warmPoolConfig;
    }
    public putWarmPoolConfig(value: CcNodegroup.WarmPoolConfigProperty) {
        this._warmPoolConfig.internalValue = value;
    }
    public resetWarmPoolConfig() {
        this._warmPoolConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get warmPoolConfigInput() {
        return this._warmPoolConfig.internalValue;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            ami_type: cdktn.stringToTerraform(this._amiType),
            capacity_type: cdktn.stringToTerraform(this._capacityType),
            cluster_name: cdktn.stringToTerraform(this._clusterName),
            disk_size: cdktn.numberToTerraform(this._diskSize),
            force_update_enabled: cdktn.booleanToTerraform(this._forceUpdateEnabled),
            instance_types: cdktn.listMapper(cdktn.stringToTerraform, false)(this._instanceTypes),
            labels: cdktn.hashMapper(cdktn.stringToTerraform)(this._labels),
            launch_template: ccNodegroupLaunchTemplateSpecificationPropertyToTerraform(this._launchTemplate.internalValue),
            node_repair_config: ccNodegroupNodeRepairConfigPropertyToTerraform(this._nodeRepairConfig.internalValue),
            node_role: cdktn.stringToTerraform(this._nodeRole),
            nodegroup_name: cdktn.stringToTerraform(this._nodegroupName),
            release_version: cdktn.stringToTerraform(this._releaseVersion),
            remote_access: ccNodegroupRemoteAccessPropertyToTerraform(this._remoteAccess.internalValue),
            scaling_config: ccNodegroupScalingConfigPropertyToTerraform(this._scalingConfig.internalValue),
            subnets: cdktn.listMapper(cdktn.stringToTerraform, false)(this._subnets),
            tags: cdktn.hashMapper(cdktn.stringToTerraform)(this._tags),
            taints: cdktn.listMapper(ccNodegroupTaintPropertyToTerraform, false)(this._taints.internalValue),
            update_config: ccNodegroupUpdateConfigPropertyToTerraform(this._updateConfig.internalValue),
            version: cdktn.stringToTerraform(this._version),
            warm_pool_config: ccNodegroupWarmPoolConfigPropertyToTerraform(this._warmPoolConfig.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            ami_type: {
                value: cdktn.stringToHclTerraform(this._amiType),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            capacity_type: {
                value: cdktn.stringToHclTerraform(this._capacityType),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            cluster_name: {
                value: cdktn.stringToHclTerraform(this._clusterName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            disk_size: {
                value: cdktn.numberToHclTerraform(this._diskSize),
                isBlock: false,
                type: "simple",
                storageClassType: "number",
            },
            force_update_enabled: {
                value: cdktn.booleanToHclTerraform(this._forceUpdateEnabled),
                isBlock: false,
                type: "simple",
                storageClassType: "boolean",
            },
            instance_types: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._instanceTypes),
                isBlock: false,
                type: "list",
                storageClassType: "stringList",
            },
            labels: {
                value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._labels),
                isBlock: false,
                type: "map",
                storageClassType: "stringMap",
            },
            launch_template: {
                value: ccNodegroupLaunchTemplateSpecificationPropertyToHclTerraform(this._launchTemplate.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcNodegroup.LaunchTemplateSpecificationProperty",
            },
            node_repair_config: {
                value: ccNodegroupNodeRepairConfigPropertyToHclTerraform(this._nodeRepairConfig.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcNodegroup.NodeRepairConfigProperty",
            },
            node_role: {
                value: cdktn.stringToHclTerraform(this._nodeRole),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            nodegroup_name: {
                value: cdktn.stringToHclTerraform(this._nodegroupName),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            release_version: {
                value: cdktn.stringToHclTerraform(this._releaseVersion),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            remote_access: {
                value: ccNodegroupRemoteAccessPropertyToHclTerraform(this._remoteAccess.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcNodegroup.RemoteAccessProperty",
            },
            scaling_config: {
                value: ccNodegroupScalingConfigPropertyToHclTerraform(this._scalingConfig.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcNodegroup.ScalingConfigProperty",
            },
            subnets: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._subnets),
                isBlock: false,
                type: "list",
                storageClassType: "stringList",
            },
            tags: {
                value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._tags),
                isBlock: false,
                type: "map",
                storageClassType: "stringMap",
            },
            taints: {
                value: cdktn.listMapperHcl(ccNodegroupTaintPropertyToHclTerraform, false)(this._taints.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcNodegroup.TaintPropertyList",
            },
            update_config: {
                value: ccNodegroupUpdateConfigPropertyToHclTerraform(this._updateConfig.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcNodegroup.UpdateConfigProperty",
            },
            version: {
                value: cdktn.stringToHclTerraform(this._version),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            warm_pool_config: {
                value: ccNodegroupWarmPoolConfigPropertyToHclTerraform(this._warmPoolConfig.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcNodegroup.WarmPoolConfigProperty",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccNodegroupLaunchTemplateSpecificationPropertyToTerraform(struct?: CcNodegroup.LaunchTemplateSpecificationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        id: cdktn.stringToTerraform(struct!.id),
        name: cdktn.stringToTerraform(struct!.name),
        version: cdktn.stringToTerraform(struct!.version),
    }
}


export function ccNodegroupLaunchTemplateSpecificationPropertyToHclTerraform(struct?: CcNodegroup.LaunchTemplateSpecificationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        id: {
            value: cdktn.stringToHclTerraform(struct!.id),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        name: {
            value: cdktn.stringToHclTerraform(struct!.name),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        version: {
            value: cdktn.stringToHclTerraform(struct!.version),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccNodegroupNodeRepairConfigOverridesPropertyToTerraform(struct?: CcNodegroup.NodeRepairConfigOverridesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        min_repair_wait_time_mins: cdktn.numberToTerraform(struct!.minRepairWaitTimeMins),
        node_monitoring_condition: cdktn.stringToTerraform(struct!.nodeMonitoringCondition),
        node_unhealthy_reason: cdktn.stringToTerraform(struct!.nodeUnhealthyReason),
        repair_action: cdktn.stringToTerraform(struct!.repairAction),
    }
}


export function ccNodegroupNodeRepairConfigOverridesPropertyToHclTerraform(struct?: CcNodegroup.NodeRepairConfigOverridesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        min_repair_wait_time_mins: {
            value: cdktn.numberToHclTerraform(struct!.minRepairWaitTimeMins),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        node_monitoring_condition: {
            value: cdktn.stringToHclTerraform(struct!.nodeMonitoringCondition),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        node_unhealthy_reason: {
            value: cdktn.stringToHclTerraform(struct!.nodeUnhealthyReason),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        repair_action: {
            value: cdktn.stringToHclTerraform(struct!.repairAction),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccNodegroupNodeRepairConfigPropertyToTerraform(struct?: CcNodegroup.NodeRepairConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        enabled: cdktn.booleanToTerraform(struct!.enabled),
        max_parallel_nodes_repaired_count: cdktn.numberToTerraform(struct!.maxParallelNodesRepairedCount),
        max_parallel_nodes_repaired_percentage: cdktn.numberToTerraform(struct!.maxParallelNodesRepairedPercentage),
        max_unhealthy_node_threshold_count: cdktn.numberToTerraform(struct!.maxUnhealthyNodeThresholdCount),
        max_unhealthy_node_threshold_percentage: cdktn.numberToTerraform(struct!.maxUnhealthyNodeThresholdPercentage),
        node_repair_config_overrides: cdktn.listMapper(ccNodegroupNodeRepairConfigOverridesPropertyToTerraform, false)(struct!.nodeRepairConfigOverrides),
    }
}


export function ccNodegroupNodeRepairConfigPropertyToHclTerraform(struct?: CcNodegroup.NodeRepairConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        enabled: {
            value: cdktn.booleanToHclTerraform(struct!.enabled),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        max_parallel_nodes_repaired_count: {
            value: cdktn.numberToHclTerraform(struct!.maxParallelNodesRepairedCount),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        max_parallel_nodes_repaired_percentage: {
            value: cdktn.numberToHclTerraform(struct!.maxParallelNodesRepairedPercentage),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        max_unhealthy_node_threshold_count: {
            value: cdktn.numberToHclTerraform(struct!.maxUnhealthyNodeThresholdCount),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        max_unhealthy_node_threshold_percentage: {
            value: cdktn.numberToHclTerraform(struct!.maxUnhealthyNodeThresholdPercentage),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        node_repair_config_overrides: {
            value: cdktn.listMapperHcl(ccNodegroupNodeRepairConfigOverridesPropertyToHclTerraform, false)(struct!.nodeRepairConfigOverrides),
            isBlock: true,
            type: "list",
            storageClassType: "NodeRepairConfigOverridesPropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccNodegroupRemoteAccessPropertyToTerraform(struct?: CcNodegroup.RemoteAccessProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        ec_2_ssh_key: cdktn.stringToTerraform(struct!.ec2SshKey),
        source_security_groups: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.sourceSecurityGroups),
    }
}


export function ccNodegroupRemoteAccessPropertyToHclTerraform(struct?: CcNodegroup.RemoteAccessProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        ec_2_ssh_key: {
            value: cdktn.stringToHclTerraform(struct!.ec2SshKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        source_security_groups: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.sourceSecurityGroups),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccNodegroupScalingConfigPropertyToTerraform(struct?: CcNodegroup.ScalingConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        desired_size: cdktn.numberToTerraform(struct!.desiredSize),
        max_size: cdktn.numberToTerraform(struct!.maxSize),
        min_size: cdktn.numberToTerraform(struct!.minSize),
    }
}


export function ccNodegroupScalingConfigPropertyToHclTerraform(struct?: CcNodegroup.ScalingConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        desired_size: {
            value: cdktn.numberToHclTerraform(struct!.desiredSize),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        max_size: {
            value: cdktn.numberToHclTerraform(struct!.maxSize),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        min_size: {
            value: cdktn.numberToHclTerraform(struct!.minSize),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccNodegroupTaintPropertyToTerraform(struct?: CcNodegroup.TaintProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        effect: cdktn.stringToTerraform(struct!.effect),
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccNodegroupTaintPropertyToHclTerraform(struct?: CcNodegroup.TaintProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        effect: {
            value: cdktn.stringToHclTerraform(struct!.effect),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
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


export function ccNodegroupUpdateConfigPropertyToTerraform(struct?: CcNodegroup.UpdateConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        max_unavailable: cdktn.numberToTerraform(struct!.maxUnavailable),
        max_unavailable_percentage: cdktn.numberToTerraform(struct!.maxUnavailablePercentage),
        update_strategy: cdktn.stringToTerraform(struct!.updateStrategy),
    }
}


export function ccNodegroupUpdateConfigPropertyToHclTerraform(struct?: CcNodegroup.UpdateConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        max_unavailable: {
            value: cdktn.numberToHclTerraform(struct!.maxUnavailable),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        max_unavailable_percentage: {
            value: cdktn.numberToHclTerraform(struct!.maxUnavailablePercentage),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        update_strategy: {
            value: cdktn.stringToHclTerraform(struct!.updateStrategy),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccNodegroupWarmPoolConfigPropertyToTerraform(struct?: CcNodegroup.WarmPoolConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        enabled: cdktn.booleanToTerraform(struct!.enabled),
        max_group_prepared_capacity: cdktn.numberToTerraform(struct!.maxGroupPreparedCapacity),
        min_size: cdktn.numberToTerraform(struct!.minSize),
        pool_state: cdktn.stringToTerraform(struct!.poolState),
        reuse_on_scale_in: cdktn.booleanToTerraform(struct!.reuseOnScaleIn),
    }
}


export function ccNodegroupWarmPoolConfigPropertyToHclTerraform(struct?: CcNodegroup.WarmPoolConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        enabled: {
            value: cdktn.booleanToHclTerraform(struct!.enabled),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        max_group_prepared_capacity: {
            value: cdktn.numberToHclTerraform(struct!.maxGroupPreparedCapacity),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        min_size: {
            value: cdktn.numberToHclTerraform(struct!.minSize),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        pool_state: {
            value: cdktn.stringToHclTerraform(struct!.poolState),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        reuse_on_scale_in: {
            value: cdktn.booleanToHclTerraform(struct!.reuseOnScaleIn),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export namespace CcNodegroup {
export interface LaunchTemplateSpecificationProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#id CcNodegroup#id}
    *
    * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
    * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
    */
    readonly id?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#name CcNodegroup#name}
    */
    readonly name?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#version CcNodegroup#version}
    */
    readonly version?: string;
}
export class LaunchTemplateSpecificationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): LaunchTemplateSpecificationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._id !== undefined) {
            hasAnyValues = true;
            internalValueResult.id = this._id;
        }
        if (this._name !== undefined) {
            hasAnyValues = true;
            internalValueResult.name = this._name;
        }
        if (this._version !== undefined) {
            hasAnyValues = true;
            internalValueResult.version = this._version;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: LaunchTemplateSpecificationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._id = undefined;
            this._name = undefined;
            this._version = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._id = value.id;
            this._name = value.name;
            this._version = value.version;
        }
    }

    // id - computed: true, optional: true, required: false
    private _id?: string; 
    public get id() {
        return this.getStringAttribute('id');
    }
    public set id(value: string) {
        this._id = value;
    }
    public resetId() {
        this._id = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get idInput() {
        return this._id;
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

    // version - computed: true, optional: true, required: false
    private _version?: string; 
    public get version() {
        return this.getStringAttribute('version');
    }
    public set version(value: string) {
        this._version = value;
    }
    public resetVersion() {
        this._version = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get versionInput() {
        return this._version;
    }
}
export interface NodeRepairConfigOverridesProperty {
    /**
    * Specify the minimum time in minutes to wait before attempting to repair a node with this specific NodeMonitoringCondition and NodeUnhealthyReason.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#min_repair_wait_time_mins CcNodegroup#min_repair_wait_time_mins}
    */
    readonly minRepairWaitTimeMins?: number;
    /**
    * Specify an unhealthy condition reported by the node monitoring agent that this override would apply to.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#node_monitoring_condition CcNodegroup#node_monitoring_condition}
    */
    readonly nodeMonitoringCondition?: string;
    /**
    * Specify a reason reported by the node monitoring agent that this override would apply to.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#node_unhealthy_reason CcNodegroup#node_unhealthy_reason}
    */
    readonly nodeUnhealthyReason?: string;
    /**
    * Specify the repair action to take for nodes when all of the specified conditions are met.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#repair_action CcNodegroup#repair_action}
    */
    readonly repairAction?: string;
}
export class NodeRepairConfigOverridesPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): NodeRepairConfigOverridesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._minRepairWaitTimeMins !== undefined) {
            hasAnyValues = true;
            internalValueResult.minRepairWaitTimeMins = this._minRepairWaitTimeMins;
        }
        if (this._nodeMonitoringCondition !== undefined) {
            hasAnyValues = true;
            internalValueResult.nodeMonitoringCondition = this._nodeMonitoringCondition;
        }
        if (this._nodeUnhealthyReason !== undefined) {
            hasAnyValues = true;
            internalValueResult.nodeUnhealthyReason = this._nodeUnhealthyReason;
        }
        if (this._repairAction !== undefined) {
            hasAnyValues = true;
            internalValueResult.repairAction = this._repairAction;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: NodeRepairConfigOverridesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._minRepairWaitTimeMins = undefined;
            this._nodeMonitoringCondition = undefined;
            this._nodeUnhealthyReason = undefined;
            this._repairAction = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._minRepairWaitTimeMins = value.minRepairWaitTimeMins;
            this._nodeMonitoringCondition = value.nodeMonitoringCondition;
            this._nodeUnhealthyReason = value.nodeUnhealthyReason;
            this._repairAction = value.repairAction;
        }
    }

    // min_repair_wait_time_mins - computed: true, optional: true, required: false
    private _minRepairWaitTimeMins?: number; 
    public get minRepairWaitTimeMins() {
        return this.getNumberAttribute('min_repair_wait_time_mins');
    }
    public set minRepairWaitTimeMins(value: number) {
        this._minRepairWaitTimeMins = value;
    }
    public resetMinRepairWaitTimeMins() {
        this._minRepairWaitTimeMins = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get minRepairWaitTimeMinsInput() {
        return this._minRepairWaitTimeMins;
    }

    // node_monitoring_condition - computed: true, optional: true, required: false
    private _nodeMonitoringCondition?: string; 
    public get nodeMonitoringCondition() {
        return this.getStringAttribute('node_monitoring_condition');
    }
    public set nodeMonitoringCondition(value: string) {
        this._nodeMonitoringCondition = value;
    }
    public resetNodeMonitoringCondition() {
        this._nodeMonitoringCondition = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get nodeMonitoringConditionInput() {
        return this._nodeMonitoringCondition;
    }

    // node_unhealthy_reason - computed: true, optional: true, required: false
    private _nodeUnhealthyReason?: string; 
    public get nodeUnhealthyReason() {
        return this.getStringAttribute('node_unhealthy_reason');
    }
    public set nodeUnhealthyReason(value: string) {
        this._nodeUnhealthyReason = value;
    }
    public resetNodeUnhealthyReason() {
        this._nodeUnhealthyReason = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get nodeUnhealthyReasonInput() {
        return this._nodeUnhealthyReason;
    }

    // repair_action - computed: true, optional: true, required: false
    private _repairAction?: string; 
    public get repairAction() {
        return this.getStringAttribute('repair_action');
    }
    public set repairAction(value: string) {
        this._repairAction = value;
    }
    public resetRepairAction() {
        this._repairAction = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get repairActionInput() {
        return this._repairAction;
    }
}

export class NodeRepairConfigOverridesPropertyList extends cdktn.ComplexList {
    public internalValue? : NodeRepairConfigOverridesProperty[] | cdktn.IResolvable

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
    public get(index: number): NodeRepairConfigOverridesPropertyOutputReference {
        return new NodeRepairConfigOverridesPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface NodeRepairConfigProperty {
    /**
    * Set this value to true to enable node auto repair for the node group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#enabled CcNodegroup#enabled}
    */
    readonly enabled?: boolean | cdktn.IResolvable;
    /**
    * Specify the maximum number of nodes that can be repaired concurrently or in parallel, expressed as a count of unhealthy nodes. This gives you finer-grained control over the pace of node replacements. When using this, you cannot also set MaxParallelNodesRepairedPercentage at the same time.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#max_parallel_nodes_repaired_count CcNodegroup#max_parallel_nodes_repaired_count}
    */
    readonly maxParallelNodesRepairedCount?: number;
    /**
    * Specify the maximum number of nodes that can be repaired concurrently or in parallel, expressed as a percentage of unhealthy nodes. This gives you finer-grained control over the pace of node replacements. When using this, you cannot also set MaxParallelNodesRepairedCount at the same time.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#max_parallel_nodes_repaired_percentage CcNodegroup#max_parallel_nodes_repaired_percentage}
    */
    readonly maxParallelNodesRepairedPercentage?: number;
    /**
    * Specify a count threshold of unhealthy nodes, above which node auto repair actions will stop. When using this, you cannot also set MaxUnhealthyNodeThresholdPercentage at the same time.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#max_unhealthy_node_threshold_count CcNodegroup#max_unhealthy_node_threshold_count}
    */
    readonly maxUnhealthyNodeThresholdCount?: number;
    /**
    * Specify a percentage threshold of unhealthy nodes, above which node auto repair actions will stop. When using this, you cannot also set MaxUnhealthyNodeThresholdCount at the same time.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#max_unhealthy_node_threshold_percentage CcNodegroup#max_unhealthy_node_threshold_percentage}
    */
    readonly maxUnhealthyNodeThresholdPercentage?: number;
    /**
    * Specify granular overrides for specific repair actions. These overrides control the repair action and the repair delay time before a node is considered eligible for repair. If you use this, you must specify all the values.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#node_repair_config_overrides CcNodegroup#node_repair_config_overrides}
    */
    readonly nodeRepairConfigOverrides?: NodeRepairConfigOverridesProperty[] | cdktn.IResolvable;
}
export class NodeRepairConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): NodeRepairConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._enabled !== undefined) {
            hasAnyValues = true;
            internalValueResult.enabled = this._enabled;
        }
        if (this._maxParallelNodesRepairedCount !== undefined) {
            hasAnyValues = true;
            internalValueResult.maxParallelNodesRepairedCount = this._maxParallelNodesRepairedCount;
        }
        if (this._maxParallelNodesRepairedPercentage !== undefined) {
            hasAnyValues = true;
            internalValueResult.maxParallelNodesRepairedPercentage = this._maxParallelNodesRepairedPercentage;
        }
        if (this._maxUnhealthyNodeThresholdCount !== undefined) {
            hasAnyValues = true;
            internalValueResult.maxUnhealthyNodeThresholdCount = this._maxUnhealthyNodeThresholdCount;
        }
        if (this._maxUnhealthyNodeThresholdPercentage !== undefined) {
            hasAnyValues = true;
            internalValueResult.maxUnhealthyNodeThresholdPercentage = this._maxUnhealthyNodeThresholdPercentage;
        }
        if (this._nodeRepairConfigOverrides?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.nodeRepairConfigOverrides = this._nodeRepairConfigOverrides?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: NodeRepairConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._enabled = undefined;
            this._maxParallelNodesRepairedCount = undefined;
            this._maxParallelNodesRepairedPercentage = undefined;
            this._maxUnhealthyNodeThresholdCount = undefined;
            this._maxUnhealthyNodeThresholdPercentage = undefined;
            this._nodeRepairConfigOverrides.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._enabled = value.enabled;
            this._maxParallelNodesRepairedCount = value.maxParallelNodesRepairedCount;
            this._maxParallelNodesRepairedPercentage = value.maxParallelNodesRepairedPercentage;
            this._maxUnhealthyNodeThresholdCount = value.maxUnhealthyNodeThresholdCount;
            this._maxUnhealthyNodeThresholdPercentage = value.maxUnhealthyNodeThresholdPercentage;
            this._nodeRepairConfigOverrides.internalValue = value.nodeRepairConfigOverrides;
        }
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

    // max_parallel_nodes_repaired_count - computed: true, optional: true, required: false
    private _maxParallelNodesRepairedCount?: number; 
    public get maxParallelNodesRepairedCount() {
        return this.getNumberAttribute('max_parallel_nodes_repaired_count');
    }
    public set maxParallelNodesRepairedCount(value: number) {
        this._maxParallelNodesRepairedCount = value;
    }
    public resetMaxParallelNodesRepairedCount() {
        this._maxParallelNodesRepairedCount = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get maxParallelNodesRepairedCountInput() {
        return this._maxParallelNodesRepairedCount;
    }

    // max_parallel_nodes_repaired_percentage - computed: true, optional: true, required: false
    private _maxParallelNodesRepairedPercentage?: number; 
    public get maxParallelNodesRepairedPercentage() {
        return this.getNumberAttribute('max_parallel_nodes_repaired_percentage');
    }
    public set maxParallelNodesRepairedPercentage(value: number) {
        this._maxParallelNodesRepairedPercentage = value;
    }
    public resetMaxParallelNodesRepairedPercentage() {
        this._maxParallelNodesRepairedPercentage = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get maxParallelNodesRepairedPercentageInput() {
        return this._maxParallelNodesRepairedPercentage;
    }

    // max_unhealthy_node_threshold_count - computed: true, optional: true, required: false
    private _maxUnhealthyNodeThresholdCount?: number; 
    public get maxUnhealthyNodeThresholdCount() {
        return this.getNumberAttribute('max_unhealthy_node_threshold_count');
    }
    public set maxUnhealthyNodeThresholdCount(value: number) {
        this._maxUnhealthyNodeThresholdCount = value;
    }
    public resetMaxUnhealthyNodeThresholdCount() {
        this._maxUnhealthyNodeThresholdCount = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get maxUnhealthyNodeThresholdCountInput() {
        return this._maxUnhealthyNodeThresholdCount;
    }

    // max_unhealthy_node_threshold_percentage - computed: true, optional: true, required: false
    private _maxUnhealthyNodeThresholdPercentage?: number; 
    public get maxUnhealthyNodeThresholdPercentage() {
        return this.getNumberAttribute('max_unhealthy_node_threshold_percentage');
    }
    public set maxUnhealthyNodeThresholdPercentage(value: number) {
        this._maxUnhealthyNodeThresholdPercentage = value;
    }
    public resetMaxUnhealthyNodeThresholdPercentage() {
        this._maxUnhealthyNodeThresholdPercentage = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get maxUnhealthyNodeThresholdPercentageInput() {
        return this._maxUnhealthyNodeThresholdPercentage;
    }

    // node_repair_config_overrides - computed: true, optional: true, required: false
    private _nodeRepairConfigOverrides = new NodeRepairConfigOverridesPropertyList(this, "node_repair_config_overrides", false);
    public get nodeRepairConfigOverrides() {
        return this._nodeRepairConfigOverrides;
    }
    public putNodeRepairConfigOverrides(value: NodeRepairConfigOverridesProperty[] | cdktn.IResolvable) {
        this._nodeRepairConfigOverrides.internalValue = value;
    }
    public resetNodeRepairConfigOverrides() {
        this._nodeRepairConfigOverrides.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get nodeRepairConfigOverridesInput() {
        return this._nodeRepairConfigOverrides.internalValue;
    }
}
export interface RemoteAccessProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#ec_2_ssh_key CcNodegroup#ec_2_ssh_key}
    */
    readonly ec2SshKey?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#source_security_groups CcNodegroup#source_security_groups}
    */
    readonly sourceSecurityGroups?: string[];
}
export class RemoteAccessPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RemoteAccessProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._ec2SshKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.ec2SshKey = this._ec2SshKey;
        }
        if (this._sourceSecurityGroups !== undefined) {
            hasAnyValues = true;
            internalValueResult.sourceSecurityGroups = this._sourceSecurityGroups;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RemoteAccessProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._ec2SshKey = undefined;
            this._sourceSecurityGroups = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._ec2SshKey = value.ec2SshKey;
            this._sourceSecurityGroups = value.sourceSecurityGroups;
        }
    }

    // ec_2_ssh_key - computed: true, optional: true, required: false
    private _ec2SshKey?: string; 
    public get ec2SshKey() {
        return this.getStringAttribute('ec_2_ssh_key');
    }
    public set ec2SshKey(value: string) {
        this._ec2SshKey = value;
    }
    public resetEc2SshKey() {
        this._ec2SshKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get ec2SshKeyInput() {
        return this._ec2SshKey;
    }

    // source_security_groups - computed: true, optional: true, required: false
    private _sourceSecurityGroups?: string[]; 
    public get sourceSecurityGroups() {
        return this.getListAttribute('source_security_groups');
    }
    public set sourceSecurityGroups(value: string[]) {
        this._sourceSecurityGroups = value;
    }
    public resetSourceSecurityGroups() {
        this._sourceSecurityGroups = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceSecurityGroupsInput() {
        return this._sourceSecurityGroups;
    }
}
export interface ScalingConfigProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#desired_size CcNodegroup#desired_size}
    */
    readonly desiredSize?: number;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#max_size CcNodegroup#max_size}
    */
    readonly maxSize?: number;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#min_size CcNodegroup#min_size}
    */
    readonly minSize?: number;
}
export class ScalingConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ScalingConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._desiredSize !== undefined) {
            hasAnyValues = true;
            internalValueResult.desiredSize = this._desiredSize;
        }
        if (this._maxSize !== undefined) {
            hasAnyValues = true;
            internalValueResult.maxSize = this._maxSize;
        }
        if (this._minSize !== undefined) {
            hasAnyValues = true;
            internalValueResult.minSize = this._minSize;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ScalingConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._desiredSize = undefined;
            this._maxSize = undefined;
            this._minSize = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._desiredSize = value.desiredSize;
            this._maxSize = value.maxSize;
            this._minSize = value.minSize;
        }
    }

    // desired_size - computed: true, optional: true, required: false
    private _desiredSize?: number; 
    public get desiredSize() {
        return this.getNumberAttribute('desired_size');
    }
    public set desiredSize(value: number) {
        this._desiredSize = value;
    }
    public resetDesiredSize() {
        this._desiredSize = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get desiredSizeInput() {
        return this._desiredSize;
    }

    // max_size - computed: true, optional: true, required: false
    private _maxSize?: number; 
    public get maxSize() {
        return this.getNumberAttribute('max_size');
    }
    public set maxSize(value: number) {
        this._maxSize = value;
    }
    public resetMaxSize() {
        this._maxSize = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get maxSizeInput() {
        return this._maxSize;
    }

    // min_size - computed: true, optional: true, required: false
    private _minSize?: number; 
    public get minSize() {
        return this.getNumberAttribute('min_size');
    }
    public set minSize(value: number) {
        this._minSize = value;
    }
    public resetMinSize() {
        this._minSize = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get minSizeInput() {
        return this._minSize;
    }
}
export interface TaintProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#effect CcNodegroup#effect}
    */
    readonly effect?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#key CcNodegroup#key}
    */
    readonly key?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#value CcNodegroup#value}
    */
    readonly value?: string;
}
export class TaintPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): TaintProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._effect !== undefined) {
            hasAnyValues = true;
            internalValueResult.effect = this._effect;
        }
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

    public set internalValue(value: TaintProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._effect = undefined;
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
            this._effect = value.effect;
            this._key = value.key;
            this._value = value.value;
        }
    }

    // effect - computed: true, optional: true, required: false
    private _effect?: string; 
    public get effect() {
        return this.getStringAttribute('effect');
    }
    public set effect(value: string) {
        this._effect = value;
    }
    public resetEffect() {
        this._effect = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get effectInput() {
        return this._effect;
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

export class TaintPropertyList extends cdktn.ComplexList {
    public internalValue? : TaintProperty[] | cdktn.IResolvable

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
    public get(index: number): TaintPropertyOutputReference {
        return new TaintPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface UpdateConfigProperty {
    /**
    * The maximum number of nodes unavailable at once during a version update. Nodes will be updated in parallel. This value or maxUnavailablePercentage is required to have a value.The maximum number is 100. 
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#max_unavailable CcNodegroup#max_unavailable}
    */
    readonly maxUnavailable?: number;
    /**
    * The maximum percentage of nodes unavailable during a version update. This percentage of nodes will be updated in parallel, up to 100 nodes at once. This value or maxUnavailable is required to have a value.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#max_unavailable_percentage CcNodegroup#max_unavailable_percentage}
    */
    readonly maxUnavailablePercentage?: number;
    /**
    * The configuration for the behavior to follow during an node group version update of this managed node group. You choose between two possible strategies for replacing nodes during an UpdateNodegroupVersion action.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#update_strategy CcNodegroup#update_strategy}
    */
    readonly updateStrategy?: string;
}
export class UpdateConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): UpdateConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._maxUnavailable !== undefined) {
            hasAnyValues = true;
            internalValueResult.maxUnavailable = this._maxUnavailable;
        }
        if (this._maxUnavailablePercentage !== undefined) {
            hasAnyValues = true;
            internalValueResult.maxUnavailablePercentage = this._maxUnavailablePercentage;
        }
        if (this._updateStrategy !== undefined) {
            hasAnyValues = true;
            internalValueResult.updateStrategy = this._updateStrategy;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: UpdateConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._maxUnavailable = undefined;
            this._maxUnavailablePercentage = undefined;
            this._updateStrategy = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._maxUnavailable = value.maxUnavailable;
            this._maxUnavailablePercentage = value.maxUnavailablePercentage;
            this._updateStrategy = value.updateStrategy;
        }
    }

    // max_unavailable - computed: true, optional: true, required: false
    private _maxUnavailable?: number; 
    public get maxUnavailable() {
        return this.getNumberAttribute('max_unavailable');
    }
    public set maxUnavailable(value: number) {
        this._maxUnavailable = value;
    }
    public resetMaxUnavailable() {
        this._maxUnavailable = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get maxUnavailableInput() {
        return this._maxUnavailable;
    }

    // max_unavailable_percentage - computed: true, optional: true, required: false
    private _maxUnavailablePercentage?: number; 
    public get maxUnavailablePercentage() {
        return this.getNumberAttribute('max_unavailable_percentage');
    }
    public set maxUnavailablePercentage(value: number) {
        this._maxUnavailablePercentage = value;
    }
    public resetMaxUnavailablePercentage() {
        this._maxUnavailablePercentage = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get maxUnavailablePercentageInput() {
        return this._maxUnavailablePercentage;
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
}
export interface WarmPoolConfigProperty {
    /**
    * Enable or disable warm pool for the node group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#enabled CcNodegroup#enabled}
    */
    readonly enabled?: boolean | cdktn.IResolvable;
    /**
    * The maximum number of instances that are allowed to be in the warm pool.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#max_group_prepared_capacity CcNodegroup#max_group_prepared_capacity}
    */
    readonly maxGroupPreparedCapacity?: number;
    /**
    * The minimum number of instances to maintain in the warm pool.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#min_size CcNodegroup#min_size}
    */
    readonly minSize?: number;
    /**
    * The desired state of warm pool instances.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#pool_state CcNodegroup#pool_state}
    */
    readonly poolState?: string;
    /**
    * Whether to return instances to the warm pool during scale-in instead of terminating them.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/eks_nodegroup#reuse_on_scale_in CcNodegroup#reuse_on_scale_in}
    */
    readonly reuseOnScaleIn?: boolean | cdktn.IResolvable;
}
export class WarmPoolConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): WarmPoolConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._enabled !== undefined) {
            hasAnyValues = true;
            internalValueResult.enabled = this._enabled;
        }
        if (this._maxGroupPreparedCapacity !== undefined) {
            hasAnyValues = true;
            internalValueResult.maxGroupPreparedCapacity = this._maxGroupPreparedCapacity;
        }
        if (this._minSize !== undefined) {
            hasAnyValues = true;
            internalValueResult.minSize = this._minSize;
        }
        if (this._poolState !== undefined) {
            hasAnyValues = true;
            internalValueResult.poolState = this._poolState;
        }
        if (this._reuseOnScaleIn !== undefined) {
            hasAnyValues = true;
            internalValueResult.reuseOnScaleIn = this._reuseOnScaleIn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: WarmPoolConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._enabled = undefined;
            this._maxGroupPreparedCapacity = undefined;
            this._minSize = undefined;
            this._poolState = undefined;
            this._reuseOnScaleIn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._enabled = value.enabled;
            this._maxGroupPreparedCapacity = value.maxGroupPreparedCapacity;
            this._minSize = value.minSize;
            this._poolState = value.poolState;
            this._reuseOnScaleIn = value.reuseOnScaleIn;
        }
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

    // max_group_prepared_capacity - computed: true, optional: true, required: false
    private _maxGroupPreparedCapacity?: number; 
    public get maxGroupPreparedCapacity() {
        return this.getNumberAttribute('max_group_prepared_capacity');
    }
    public set maxGroupPreparedCapacity(value: number) {
        this._maxGroupPreparedCapacity = value;
    }
    public resetMaxGroupPreparedCapacity() {
        this._maxGroupPreparedCapacity = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get maxGroupPreparedCapacityInput() {
        return this._maxGroupPreparedCapacity;
    }

    // min_size - computed: true, optional: true, required: false
    private _minSize?: number; 
    public get minSize() {
        return this.getNumberAttribute('min_size');
    }
    public set minSize(value: number) {
        this._minSize = value;
    }
    public resetMinSize() {
        this._minSize = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get minSizeInput() {
        return this._minSize;
    }

    // pool_state - computed: true, optional: true, required: false
    private _poolState?: string; 
    public get poolState() {
        return this.getStringAttribute('pool_state');
    }
    public set poolState(value: string) {
        this._poolState = value;
    }
    public resetPoolState() {
        this._poolState = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get poolStateInput() {
        return this._poolState;
    }

    // reuse_on_scale_in - computed: true, optional: true, required: false
    private _reuseOnScaleIn?: boolean | cdktn.IResolvable; 
    public get reuseOnScaleIn() {
        return this.getBooleanAttribute('reuse_on_scale_in');
    }
    public set reuseOnScaleIn(value: boolean | cdktn.IResolvable) {
        this._reuseOnScaleIn = value;
    }
    public resetReuseOnScaleIn() {
        this._reuseOnScaleIn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get reuseOnScaleInInput() {
        return this._reuseOnScaleIn;
    }
}
}

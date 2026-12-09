// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcInfluxDBClusterProps extends cdktn.TerraformMetaArguments {
    /**
    * The allocated storage for the InfluxDB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#allocated_storage CcInfluxDBCluster#allocated_storage}
    */
    readonly allocatedStorage?: number;
    /**
    * The bucket for the InfluxDB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#bucket CcInfluxDBCluster#bucket}
    */
    readonly bucket?: string;
    /**
    * The compute instance of the InfluxDB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#db_instance_type CcInfluxDBCluster#db_instance_type}
    */
    readonly dbInstanceType?: string;
    /**
    * The name of an existing InfluxDB parameter group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#db_parameter_group_identifier CcInfluxDBCluster#db_parameter_group_identifier}
    */
    readonly dbParameterGroupIdentifier?: string;
    /**
    * The storage type of the InfluxDB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#db_storage_type CcInfluxDBCluster#db_storage_type}
    */
    readonly dbStorageType?: string;
    /**
    * Deployment type of the InfluxDB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#deployment_type CcInfluxDBCluster#deployment_type}
    */
    readonly deploymentType?: string;
    /**
    * Failover mode of the InfluxDB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#failover_mode CcInfluxDBCluster#failover_mode}
    */
    readonly failoverMode?: string;
    /**
    * The customer managed key used to encrypt data in the InfluxDB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#kms_key_id CcInfluxDBCluster#kms_key_id}
    */
    readonly kmsKeyId?: string;
    /**
    * Configuration for sending logs to customer account from the InfluxDB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#log_delivery_configuration CcInfluxDBCluster#log_delivery_configuration}
    */
    readonly logDeliveryConfiguration?: CcInfluxDBCluster.LogDeliveryConfigurationProperty;
    /**
    * The maintenance schedule for the InfluxDB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#maintenance_schedule CcInfluxDBCluster#maintenance_schedule}
    */
    readonly maintenanceSchedule?: CcInfluxDBCluster.MaintenanceScheduleProperty;
    /**
    * The unique name that is associated with the InfluxDB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#name CcInfluxDBCluster#name}
    */
    readonly name?: string;
    /**
    * Network type of the InfluxDB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#network_type CcInfluxDBCluster#network_type}
    */
    readonly networkType?: string;
    /**
    * The organization for the InfluxDB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#organization CcInfluxDBCluster#organization}
    */
    readonly organization?: string;
    /**
    * The password for the InfluxDB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#password CcInfluxDBCluster#password}
    */
    readonly password?: string;
    /**
    * The port number on which InfluxDB accepts connections.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#port CcInfluxDBCluster#port}
    */
    readonly port?: number;
    /**
    * Attach a public IP to the customer ENI.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#publicly_accessible CcInfluxDBCluster#publicly_accessible}
    */
    readonly publiclyAccessible?: boolean | cdktn.IResolvable;
    /**
    * An arbitrary set of tags (key-value pairs) for this DB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#tags CcInfluxDBCluster#tags}
    */
    readonly tags?: CcInfluxDBCluster.TagProperty[] | cdktn.IResolvable;
    /**
    * The username for the InfluxDB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#username CcInfluxDBCluster#username}
    */
    readonly username?: string;
    /**
    * A list of Amazon EC2 VPC security groups to associate with this InfluxDB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#vpc_security_group_ids CcInfluxDBCluster#vpc_security_group_ids}
    */
    readonly vpcSecurityGroupIds?: string[];
    /**
    * A list of EC2 subnet IDs for this InfluxDB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#vpc_subnet_ids CcInfluxDBCluster#vpc_subnet_ids}
    */
    readonly vpcSubnetIds?: string[];
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster awscc_timestream_influx_db_cluster}
*/
export class CcInfluxDBCluster extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_timestream_influx_db_cluster";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcInfluxDBCluster resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcInfluxDBCluster to import
    * @param importFromId The id of the existing CcInfluxDBCluster that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcInfluxDBCluster to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_timestream_influx_db_cluster", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::Timestream::InfluxDBCluster",l:[
        {AllocatedStorage:"n",Bucket:1,DbInstanceType:1,DbParameterGroupIdentifier:1,DbStorageType:1,DeploymentType:1,FailoverMode:1,KmsKeyId:1,LogDeliveryConfiguration:"@1",MaintenanceSchedule:"@3",Name:1,NetworkType:1,Organization:1,Password:1,Port:"n",PubliclyAccessible:"b",Tags:"(@4)",Username:1,VpcSecurityGroupIds:"[s]",VpcSubnetIds:"[s]"},
        {S3Configuration:"@2"},
        {BucketName:1,Enabled:"b"},
        {PreferredMaintenanceWindow:1,Timezone:1},
        {Key:1,Value:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcInfluxDBCluster { return cfnRuntime.fromCfn(CcInfluxDBCluster, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster awscc_timestream_influx_db_cluster} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcInfluxDBClusterProps = {}
    */
    public constructor(scope: Construct, id: string, config: CcInfluxDBClusterProps = {}) {
        super(scope, id, {
            terraformResourceType: 'awscc_timestream_influx_db_cluster',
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
    public _hydrate(config: CcInfluxDBClusterProps = {}) {
        if (config.allocatedStorage !== undefined) { this._allocatedStorage = config.allocatedStorage; }
        if (config.bucket !== undefined) { this._bucket = config.bucket; }
        if (config.dbInstanceType !== undefined) { this._dbInstanceType = config.dbInstanceType; }
        if (config.dbParameterGroupIdentifier !== undefined) { this._dbParameterGroupIdentifier = config.dbParameterGroupIdentifier; }
        if (config.dbStorageType !== undefined) { this._dbStorageType = config.dbStorageType; }
        if (config.deploymentType !== undefined) { this._deploymentType = config.deploymentType; }
        if (config.failoverMode !== undefined) { this._failoverMode = config.failoverMode; }
        if (config.kmsKeyId !== undefined) { this._kmsKeyId = config.kmsKeyId; }
        if (config.logDeliveryConfiguration !== undefined) { this._logDeliveryConfiguration.internalValue = config.logDeliveryConfiguration; }
        if (config.maintenanceSchedule !== undefined) { this._maintenanceSchedule.internalValue = config.maintenanceSchedule; }
        if (config.name !== undefined) { this._name = config.name; }
        if (config.networkType !== undefined) { this._networkType = config.networkType; }
        if (config.organization !== undefined) { this._organization = config.organization; }
        if (config.password !== undefined) { this._password = config.password; }
        if (config.port !== undefined) { this._port = config.port; }
        if (config.publiclyAccessible !== undefined) { this._publiclyAccessible = config.publiclyAccessible; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
        if (config.username !== undefined) { this._username = config.username; }
        if (config.vpcSecurityGroupIds !== undefined) { this._vpcSecurityGroupIds = config.vpcSecurityGroupIds; }
        if (config.vpcSubnetIds !== undefined) { this._vpcSubnetIds = config.vpcSubnetIds; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // allocated_storage - computed: true, optional: true, required: false
    private _allocatedStorage?: number; 
    public get allocatedStorage() {
        return this.getNumberAttribute('allocated_storage');
    }
    public set allocatedStorage(value: number) {
        this._allocatedStorage = value;
    }
    public resetAllocatedStorage() {
        this._allocatedStorage = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get allocatedStorageInput() {
        return this._allocatedStorage;
    }

    // arn - computed: true, optional: false, required: false
    public get arn() {
        return this.getStringAttribute('arn');
    }

    // bucket - computed: true, optional: true, required: false
    private _bucket?: string; 
    public get bucket() {
        return this.getStringAttribute('bucket');
    }
    public set bucket(value: string) {
        this._bucket = value;
    }
    public resetBucket() {
        this._bucket = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get bucketInput() {
        return this._bucket;
    }

    // db_instance_type - computed: true, optional: true, required: false
    private _dbInstanceType?: string; 
    public get dbInstanceType() {
        return this.getStringAttribute('db_instance_type');
    }
    public set dbInstanceType(value: string) {
        this._dbInstanceType = value;
    }
    public resetDbInstanceType() {
        this._dbInstanceType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dbInstanceTypeInput() {
        return this._dbInstanceType;
    }

    // db_parameter_group_identifier - computed: true, optional: true, required: false
    private _dbParameterGroupIdentifier?: string; 
    public get dbParameterGroupIdentifier() {
        return this.getStringAttribute('db_parameter_group_identifier');
    }
    public set dbParameterGroupIdentifier(value: string) {
        this._dbParameterGroupIdentifier = value;
    }
    public resetDbParameterGroupIdentifier() {
        this._dbParameterGroupIdentifier = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dbParameterGroupIdentifierInput() {
        return this._dbParameterGroupIdentifier;
    }

    // db_storage_type - computed: true, optional: true, required: false
    private _dbStorageType?: string; 
    public get dbStorageType() {
        return this.getStringAttribute('db_storage_type');
    }
    public set dbStorageType(value: string) {
        this._dbStorageType = value;
    }
    public resetDbStorageType() {
        this._dbStorageType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dbStorageTypeInput() {
        return this._dbStorageType;
    }

    // deployment_type - computed: true, optional: true, required: false
    private _deploymentType?: string; 
    public get deploymentType() {
        return this.getStringAttribute('deployment_type');
    }
    public set deploymentType(value: string) {
        this._deploymentType = value;
    }
    public resetDeploymentType() {
        this._deploymentType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get deploymentTypeInput() {
        return this._deploymentType;
    }

    // effective_db_parameter_group_identifier - computed: true, optional: false, required: false
    public get effectiveDbParameterGroupIdentifier() {
        return this.getStringAttribute('effective_db_parameter_group_identifier');
    }

    // endpoint - computed: true, optional: false, required: false
    public get endpoint() {
        return this.getStringAttribute('endpoint');
    }

    // engine_type - computed: true, optional: false, required: false
    public get engineType() {
        return this.getStringAttribute('engine_type');
    }

    // failover_mode - computed: true, optional: true, required: false
    private _failoverMode?: string; 
    public get failoverMode() {
        return this.getStringAttribute('failover_mode');
    }
    public set failoverMode(value: string) {
        this._failoverMode = value;
    }
    public resetFailoverMode() {
        this._failoverMode = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get failoverModeInput() {
        return this._failoverMode;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // influx_auth_parameters_secret_arn - computed: true, optional: false, required: false
    public get influxAuthParametersSecretArn() {
        return this.getStringAttribute('influx_auth_parameters_secret_arn');
    }

    // influx_db_cluster_id - computed: true, optional: false, required: false
    public get influxDbClusterId() {
        return this.getStringAttribute('influx_db_cluster_id');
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

    // log_delivery_configuration - computed: true, optional: true, required: false
    private _logDeliveryConfiguration = new CcInfluxDBCluster.LogDeliveryConfigurationPropertyOutputReference(this, "log_delivery_configuration");
    public get logDeliveryConfiguration() {
        return this._logDeliveryConfiguration;
    }
    public putLogDeliveryConfiguration(value: CcInfluxDBCluster.LogDeliveryConfigurationProperty) {
        this._logDeliveryConfiguration.internalValue = value;
    }
    public resetLogDeliveryConfiguration() {
        this._logDeliveryConfiguration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get logDeliveryConfigurationInput() {
        return this._logDeliveryConfiguration.internalValue;
    }

    // maintenance_schedule - computed: true, optional: true, required: false
    private _maintenanceSchedule = new CcInfluxDBCluster.MaintenanceSchedulePropertyOutputReference(this, "maintenance_schedule");
    public get maintenanceSchedule() {
        return this._maintenanceSchedule;
    }
    public putMaintenanceSchedule(value: CcInfluxDBCluster.MaintenanceScheduleProperty) {
        this._maintenanceSchedule.internalValue = value;
    }
    public resetMaintenanceSchedule() {
        this._maintenanceSchedule.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get maintenanceScheduleInput() {
        return this._maintenanceSchedule.internalValue;
    }

    // member_count - computed: true, optional: false, required: false
    public get memberCount() {
        return this.getNumberAttribute('member_count');
    }

    // member_mode_counts - computed: true, optional: false, required: false
    private _memberModeCounts = new CcInfluxDBCluster.MemberModeCountsPropertyList(this, "member_mode_counts", false);
    public get memberModeCounts() {
        return this._memberModeCounts;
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

    // network_type - computed: true, optional: true, required: false
    private _networkType?: string; 
    public get networkType() {
        return this.getStringAttribute('network_type');
    }
    public set networkType(value: string) {
        this._networkType = value;
    }
    public resetNetworkType() {
        this._networkType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get networkTypeInput() {
        return this._networkType;
    }

    // next_maintenance_time - computed: true, optional: false, required: false
    public get nextMaintenanceTime() {
        return this.getStringAttribute('next_maintenance_time');
    }

    // organization - computed: true, optional: true, required: false
    private _organization?: string; 
    public get organization() {
        return this.getStringAttribute('organization');
    }
    public set organization(value: string) {
        this._organization = value;
    }
    public resetOrganization() {
        this._organization = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get organizationInput() {
        return this._organization;
    }

    // password - computed: true, optional: true, required: false
    private _password?: string; 
    public get password() {
        return this.getStringAttribute('password');
    }
    public set password(value: string) {
        this._password = value;
    }
    public resetPassword() {
        this._password = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get passwordInput() {
        return this._password;
    }

    // port - computed: true, optional: true, required: false
    private _port?: number; 
    public get port() {
        return this.getNumberAttribute('port');
    }
    public set port(value: number) {
        this._port = value;
    }
    public resetPort() {
        this._port = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get portInput() {
        return this._port;
    }

    // publicly_accessible - computed: true, optional: true, required: false
    private _publiclyAccessible?: boolean | cdktn.IResolvable; 
    public get publiclyAccessible() {
        return this.getBooleanAttribute('publicly_accessible');
    }
    public set publiclyAccessible(value: boolean | cdktn.IResolvable) {
        this._publiclyAccessible = value;
    }
    public resetPubliclyAccessible() {
        this._publiclyAccessible = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get publiclyAccessibleInput() {
        return this._publiclyAccessible;
    }

    // reader_endpoint - computed: true, optional: false, required: false
    public get readerEndpoint() {
        return this.getStringAttribute('reader_endpoint');
    }

    // status - computed: true, optional: false, required: false
    public get status() {
        return this.getStringAttribute('status');
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcInfluxDBCluster.TagPropertyList(this, "tags", true);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcInfluxDBCluster.TagProperty[] | cdktn.IResolvable) {
        this._tags.internalValue = value;
    }
    public resetTags() {
        this._tags.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tagsInput() {
        return this._tags.internalValue;
    }

    // username - computed: true, optional: true, required: false
    private _username?: string; 
    public get username() {
        return this.getStringAttribute('username');
    }
    public set username(value: string) {
        this._username = value;
    }
    public resetUsername() {
        this._username = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get usernameInput() {
        return this._username;
    }

    // vpc_security_group_ids - computed: true, optional: true, required: false
    private _vpcSecurityGroupIds?: string[]; 
    public get vpcSecurityGroupIds() {
        return this.getListAttribute('vpc_security_group_ids');
    }
    public set vpcSecurityGroupIds(value: string[]) {
        this._vpcSecurityGroupIds = value;
    }
    public resetVpcSecurityGroupIds() {
        this._vpcSecurityGroupIds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get vpcSecurityGroupIdsInput() {
        return this._vpcSecurityGroupIds;
    }

    // vpc_subnet_ids - computed: true, optional: true, required: false
    private _vpcSubnetIds?: string[]; 
    public get vpcSubnetIds() {
        return this.getListAttribute('vpc_subnet_ids');
    }
    public set vpcSubnetIds(value: string[]) {
        this._vpcSubnetIds = value;
    }
    public resetVpcSubnetIds() {
        this._vpcSubnetIds = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get vpcSubnetIdsInput() {
        return this._vpcSubnetIds;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            allocated_storage: cdktn.numberToTerraform(this._allocatedStorage),
            bucket: cdktn.stringToTerraform(this._bucket),
            db_instance_type: cdktn.stringToTerraform(this._dbInstanceType),
            db_parameter_group_identifier: cdktn.stringToTerraform(this._dbParameterGroupIdentifier),
            db_storage_type: cdktn.stringToTerraform(this._dbStorageType),
            deployment_type: cdktn.stringToTerraform(this._deploymentType),
            failover_mode: cdktn.stringToTerraform(this._failoverMode),
            kms_key_id: cdktn.stringToTerraform(this._kmsKeyId),
            log_delivery_configuration: ccInfluxDBClusterLogDeliveryConfigurationPropertyToTerraform(this._logDeliveryConfiguration.internalValue),
            maintenance_schedule: ccInfluxDBClusterMaintenanceSchedulePropertyToTerraform(this._maintenanceSchedule.internalValue),
            name: cdktn.stringToTerraform(this._name),
            network_type: cdktn.stringToTerraform(this._networkType),
            organization: cdktn.stringToTerraform(this._organization),
            password: cdktn.stringToTerraform(this._password),
            port: cdktn.numberToTerraform(this._port),
            publicly_accessible: cdktn.booleanToTerraform(this._publiclyAccessible),
            tags: cdktn.listMapper(ccInfluxDBClusterTagPropertyToTerraform, false)(this._tags.internalValue),
            username: cdktn.stringToTerraform(this._username),
            vpc_security_group_ids: cdktn.listMapper(cdktn.stringToTerraform, false)(this._vpcSecurityGroupIds),
            vpc_subnet_ids: cdktn.listMapper(cdktn.stringToTerraform, false)(this._vpcSubnetIds),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            allocated_storage: {
                value: cdktn.numberToHclTerraform(this._allocatedStorage),
                isBlock: false,
                type: "simple",
                storageClassType: "number",
            },
            bucket: {
                value: cdktn.stringToHclTerraform(this._bucket),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            db_instance_type: {
                value: cdktn.stringToHclTerraform(this._dbInstanceType),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            db_parameter_group_identifier: {
                value: cdktn.stringToHclTerraform(this._dbParameterGroupIdentifier),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            db_storage_type: {
                value: cdktn.stringToHclTerraform(this._dbStorageType),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            deployment_type: {
                value: cdktn.stringToHclTerraform(this._deploymentType),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            failover_mode: {
                value: cdktn.stringToHclTerraform(this._failoverMode),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            kms_key_id: {
                value: cdktn.stringToHclTerraform(this._kmsKeyId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            log_delivery_configuration: {
                value: ccInfluxDBClusterLogDeliveryConfigurationPropertyToHclTerraform(this._logDeliveryConfiguration.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcInfluxDBCluster.LogDeliveryConfigurationProperty",
            },
            maintenance_schedule: {
                value: ccInfluxDBClusterMaintenanceSchedulePropertyToHclTerraform(this._maintenanceSchedule.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcInfluxDBCluster.MaintenanceScheduleProperty",
            },
            name: {
                value: cdktn.stringToHclTerraform(this._name),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            network_type: {
                value: cdktn.stringToHclTerraform(this._networkType),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            organization: {
                value: cdktn.stringToHclTerraform(this._organization),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            password: {
                value: cdktn.stringToHclTerraform(this._password),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            port: {
                value: cdktn.numberToHclTerraform(this._port),
                isBlock: false,
                type: "simple",
                storageClassType: "number",
            },
            publicly_accessible: {
                value: cdktn.booleanToHclTerraform(this._publiclyAccessible),
                isBlock: false,
                type: "simple",
                storageClassType: "boolean",
            },
            tags: {
                value: cdktn.listMapperHcl(ccInfluxDBClusterTagPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "set",
                storageClassType: "CcInfluxDBCluster.TagPropertyList",
            },
            username: {
                value: cdktn.stringToHclTerraform(this._username),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            vpc_security_group_ids: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._vpcSecurityGroupIds),
                isBlock: false,
                type: "list",
                storageClassType: "stringList",
            },
            vpc_subnet_ids: {
                value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._vpcSubnetIds),
                isBlock: false,
                type: "list",
                storageClassType: "stringList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccInfluxDBClusterS3ConfigurationPropertyToTerraform(struct?: CcInfluxDBCluster.S3ConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket_name: cdktn.stringToTerraform(struct!.bucketName),
        enabled: cdktn.booleanToTerraform(struct!.enabled),
    }
}


export function ccInfluxDBClusterS3ConfigurationPropertyToHclTerraform(struct?: CcInfluxDBCluster.S3ConfigurationProperty | cdktn.IResolvable): any {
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
        enabled: {
            value: cdktn.booleanToHclTerraform(struct!.enabled),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccInfluxDBClusterLogDeliveryConfigurationPropertyToTerraform(struct?: CcInfluxDBCluster.LogDeliveryConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        s3_configuration: ccInfluxDBClusterS3ConfigurationPropertyToTerraform(struct!.s3Configuration),
    }
}


export function ccInfluxDBClusterLogDeliveryConfigurationPropertyToHclTerraform(struct?: CcInfluxDBCluster.LogDeliveryConfigurationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        s3_configuration: {
            value: ccInfluxDBClusterS3ConfigurationPropertyToHclTerraform(struct!.s3Configuration),
            isBlock: true,
            type: "struct",
            storageClassType: "S3ConfigurationProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccInfluxDBClusterMaintenanceSchedulePropertyToTerraform(struct?: CcInfluxDBCluster.MaintenanceScheduleProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        preferred_maintenance_window: cdktn.stringToTerraform(struct!.preferredMaintenanceWindow),
        timezone: cdktn.stringToTerraform(struct!.timezone),
    }
}


export function ccInfluxDBClusterMaintenanceSchedulePropertyToHclTerraform(struct?: CcInfluxDBCluster.MaintenanceScheduleProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        preferred_maintenance_window: {
            value: cdktn.stringToHclTerraform(struct!.preferredMaintenanceWindow),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        timezone: {
            value: cdktn.stringToHclTerraform(struct!.timezone),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccInfluxDBClusterMemberModeCountsPropertyToTerraform(struct?: CcInfluxDBCluster.MemberModeCountsProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
    }
}


export function ccInfluxDBClusterMemberModeCountsPropertyToHclTerraform(struct?: CcInfluxDBCluster.MemberModeCountsProperty): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
    };
    return attrs;
}


export function ccInfluxDBClusterTagPropertyToTerraform(struct?: CcInfluxDBCluster.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccInfluxDBClusterTagPropertyToHclTerraform(struct?: CcInfluxDBCluster.TagProperty | cdktn.IResolvable): any {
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


export namespace CcInfluxDBCluster {
export interface S3ConfigurationProperty {
    /**
    * The bucket name for logs to be sent from the InfluxDB cluster
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#bucket_name CcInfluxDBCluster#bucket_name}
    */
    readonly bucketName?: string;
    /**
    * Specifies whether logging to customer specified bucket is enabled.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#enabled CcInfluxDBCluster#enabled}
    */
    readonly enabled?: boolean | cdktn.IResolvable;
}
export class S3ConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): S3ConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucketName !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucketName = this._bucketName;
        }
        if (this._enabled !== undefined) {
            hasAnyValues = true;
            internalValueResult.enabled = this._enabled;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: S3ConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucketName = undefined;
            this._enabled = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucketName = value.bucketName;
            this._enabled = value.enabled;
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
}
export interface LogDeliveryConfigurationProperty {
    /**
    * S3 configuration for sending logs to customer account from the InfluxDB cluster.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#s3_configuration CcInfluxDBCluster#s3_configuration}
    */
    readonly s3Configuration?: S3ConfigurationProperty;
}
export class LogDeliveryConfigurationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): LogDeliveryConfigurationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._s3Configuration?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3Configuration = this._s3Configuration?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: LogDeliveryConfigurationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._s3Configuration.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._s3Configuration.internalValue = value.s3Configuration;
        }
    }

    // s3_configuration - computed: true, optional: true, required: false
    private _s3Configuration = new S3ConfigurationPropertyOutputReference(this, "s3_configuration");
    public get s3Configuration() {
        return this._s3Configuration;
    }
    public putS3Configuration(value: S3ConfigurationProperty) {
        this._s3Configuration.internalValue = value;
    }
    public resetS3Configuration() {
        this._s3Configuration.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3ConfigurationInput() {
        return this._s3Configuration.internalValue;
    }
}
export interface MaintenanceScheduleProperty {
    /**
    * The preferred maintenance window in format ddd:HH:MM-ddd:HH:MM.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#preferred_maintenance_window CcInfluxDBCluster#preferred_maintenance_window}
    */
    readonly preferredMaintenanceWindow?: string;
    /**
    * The IANA timezone identifier for the maintenance schedule.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#timezone CcInfluxDBCluster#timezone}
    */
    readonly timezone?: string;
}
export class MaintenanceSchedulePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): MaintenanceScheduleProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._preferredMaintenanceWindow !== undefined) {
            hasAnyValues = true;
            internalValueResult.preferredMaintenanceWindow = this._preferredMaintenanceWindow;
        }
        if (this._timezone !== undefined) {
            hasAnyValues = true;
            internalValueResult.timezone = this._timezone;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: MaintenanceScheduleProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._preferredMaintenanceWindow = undefined;
            this._timezone = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._preferredMaintenanceWindow = value.preferredMaintenanceWindow;
            this._timezone = value.timezone;
        }
    }

    // preferred_maintenance_window - computed: true, optional: true, required: false
    private _preferredMaintenanceWindow?: string; 
    public get preferredMaintenanceWindow() {
        return this.getStringAttribute('preferred_maintenance_window');
    }
    public set preferredMaintenanceWindow(value: string) {
        this._preferredMaintenanceWindow = value;
    }
    public resetPreferredMaintenanceWindow() {
        this._preferredMaintenanceWindow = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get preferredMaintenanceWindowInput() {
        return this._preferredMaintenanceWindow;
    }

    // timezone - computed: true, optional: true, required: false
    private _timezone?: string; 
    public get timezone() {
        return this.getStringAttribute('timezone');
    }
    public set timezone(value: string) {
        this._timezone = value;
    }
    public resetTimezone() {
        this._timezone = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get timezoneInput() {
        return this._timezone;
    }
}
export interface MemberModeCountsProperty {
}
export class MemberModeCountsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    * @param complexObjectIndex the index of this item in the list
    * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
        super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
    }

    public get internalValue(): MemberModeCountsProperty | undefined {
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: MemberModeCountsProperty | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
        }
    }

    // count - computed: true, optional: false, required: false
    public get count() {
        return this.getNumberAttribute('count');
    }

    // mode - computed: true, optional: false, required: false
    public get mode() {
        return this.getStringAttribute('mode');
    }
}

export class MemberModeCountsPropertyList extends cdktn.ComplexList {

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
    public get(index: number): MemberModeCountsPropertyOutputReference {
        return new MemberModeCountsPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface TagProperty {
    /**
    * The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. 
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#key CcInfluxDBCluster#key}
    */
    readonly key?: string;
    /**
    * The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. 
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/timestream_influx_db_cluster#value CcInfluxDBCluster#value}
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

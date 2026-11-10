// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/appsync_api_cache

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcApiCacheProps extends cdktn.TerraformMetaArguments {
    /**
    * Caching behavior, such as FULL_REQUEST_CACHING, PER_RESOLVER_CACHING, or OPERATION_LEVEL_CACHING
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/appsync_api_cache#api_caching_behavior CcApiCache#api_caching_behavior}
    */
    readonly apiCachingBehavior: string;
    /**
    * Unique AWS AppSync GraphQL API identifier.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/appsync_api_cache#api_id CcApiCache#api_id}
    */
    readonly apiId: string;
    /**
    * At-rest encryption flag for cache. You cannot update this setting after creation.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/appsync_api_cache#at_rest_encryption_enabled CcApiCache#at_rest_encryption_enabled}
    */
    readonly atRestEncryptionEnabled?: boolean | cdktn.IResolvable;
    /**
    * Controls how cache health metrics will be emitted to CloudWatch. Cache health metrics include NetworkBandwidthOutAllowanceExceeded and EngineCPUUtilization
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/appsync_api_cache#health_metrics_config CcApiCache#health_metrics_config}
    */
    readonly healthMetricsConfig?: string;
    /**
    * Transit encryption flag when connecting to cache. You cannot update this setting after creation.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/appsync_api_cache#transit_encryption_enabled CcApiCache#transit_encryption_enabled}
    */
    readonly transitEncryptionEnabled?: boolean | cdktn.IResolvable;
    /**
    * TTL in seconds for cache entries. Valid values are 1-3600.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/appsync_api_cache#ttl CcApiCache#ttl}
    */
    readonly ttl: number;
    /**
    * The cache instance type, such as SMALL, LARGE and LARGE_4X
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/appsync_api_cache#type CcApiCache#type}
    */
    readonly type: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/appsync_api_cache awscc_appsync_api_cache}
*/
export class CcApiCache extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_appsync_api_cache";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcApiCache resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcApiCache to import
    * @param importFromId The id of the existing CcApiCache that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/appsync_api_cache#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcApiCache to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_appsync_api_cache", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::AppSync::ApiCache",l:[
        {ApiCachingBehavior:1,ApiId:1,AtRestEncryptionEnabled:"b",HealthMetricsConfig:1,TransitEncryptionEnabled:"b",Ttl:"n",Type:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcApiCache { return cfnRuntime.fromCfn(CcApiCache, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/hashicorp/awscc/1.109.0/docs/resources/appsync_api_cache awscc_appsync_api_cache} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcApiCacheProps
    */
    public constructor(scope: Construct, id: string, config: CcApiCacheProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_appsync_api_cache',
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
    public _hydrate(config: CcApiCacheProps) {
        if (config.apiCachingBehavior !== undefined) { this._apiCachingBehavior = config.apiCachingBehavior; }
        if (config.apiId !== undefined) { this._apiId = config.apiId; }
        if (config.atRestEncryptionEnabled !== undefined) { this._atRestEncryptionEnabled = config.atRestEncryptionEnabled; }
        if (config.healthMetricsConfig !== undefined) { this._healthMetricsConfig = config.healthMetricsConfig; }
        if (config.transitEncryptionEnabled !== undefined) { this._transitEncryptionEnabled = config.transitEncryptionEnabled; }
        if (config.ttl !== undefined) { this._ttl = config.ttl; }
        if (config.type !== undefined) { this._type = config.type; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // api_cache_id - computed: true, optional: false, required: false
    public get apiCacheId() {
        return this.getStringAttribute('api_cache_id');
    }

    // api_caching_behavior - computed: false, optional: false, required: true
    private _apiCachingBehavior?: string; 
    public get apiCachingBehavior() {
        return this.getStringAttribute('api_caching_behavior');
    }
    public set apiCachingBehavior(value: string) {
        this._apiCachingBehavior = value;
    }
    // Temporarily expose input value. Use with caution.
    public get apiCachingBehaviorInput() {
        return this._apiCachingBehavior;
    }

    // api_id - computed: false, optional: false, required: true
    private _apiId?: string; 
    public get apiId() {
        return this.getStringAttribute('api_id');
    }
    public set apiId(value: string) {
        this._apiId = value;
    }
    // Temporarily expose input value. Use with caution.
    public get apiIdInput() {
        return this._apiId;
    }

    // at_rest_encryption_enabled - computed: true, optional: true, required: false
    private _atRestEncryptionEnabled?: boolean | cdktn.IResolvable; 
    public get atRestEncryptionEnabled() {
        return this.getBooleanAttribute('at_rest_encryption_enabled');
    }
    public set atRestEncryptionEnabled(value: boolean | cdktn.IResolvable) {
        this._atRestEncryptionEnabled = value;
    }
    public resetAtRestEncryptionEnabled() {
        this._atRestEncryptionEnabled = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get atRestEncryptionEnabledInput() {
        return this._atRestEncryptionEnabled;
    }

    // health_metrics_config - computed: true, optional: true, required: false
    private _healthMetricsConfig?: string; 
    public get healthMetricsConfig() {
        return this.getStringAttribute('health_metrics_config');
    }
    public set healthMetricsConfig(value: string) {
        this._healthMetricsConfig = value;
    }
    public resetHealthMetricsConfig() {
        this._healthMetricsConfig = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get healthMetricsConfigInput() {
        return this._healthMetricsConfig;
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // transit_encryption_enabled - computed: true, optional: true, required: false
    private _transitEncryptionEnabled?: boolean | cdktn.IResolvable; 
    public get transitEncryptionEnabled() {
        return this.getBooleanAttribute('transit_encryption_enabled');
    }
    public set transitEncryptionEnabled(value: boolean | cdktn.IResolvable) {
        this._transitEncryptionEnabled = value;
    }
    public resetTransitEncryptionEnabled() {
        this._transitEncryptionEnabled = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get transitEncryptionEnabledInput() {
        return this._transitEncryptionEnabled;
    }

    // ttl - computed: false, optional: false, required: true
    private _ttl?: number; 
    public get ttl() {
        return this.getNumberAttribute('ttl');
    }
    public set ttl(value: number) {
        this._ttl = value;
    }
    // Temporarily expose input value. Use with caution.
    public get ttlInput() {
        return this._ttl;
    }

    // type - computed: false, optional: false, required: true
    private _type?: string; 
    public get type() {
        return this.getStringAttribute('type');
    }
    public set type(value: string) {
        this._type = value;
    }
    // Temporarily expose input value. Use with caution.
    public get typeInput() {
        return this._type;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            api_caching_behavior: cdktn.stringToTerraform(this._apiCachingBehavior),
            api_id: cdktn.stringToTerraform(this._apiId),
            at_rest_encryption_enabled: cdktn.booleanToTerraform(this._atRestEncryptionEnabled),
            health_metrics_config: cdktn.stringToTerraform(this._healthMetricsConfig),
            transit_encryption_enabled: cdktn.booleanToTerraform(this._transitEncryptionEnabled),
            ttl: cdktn.numberToTerraform(this._ttl),
            type: cdktn.stringToTerraform(this._type),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            api_caching_behavior: {
                value: cdktn.stringToHclTerraform(this._apiCachingBehavior),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            api_id: {
                value: cdktn.stringToHclTerraform(this._apiId),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            at_rest_encryption_enabled: {
                value: cdktn.booleanToHclTerraform(this._atRestEncryptionEnabled),
                isBlock: false,
                type: "simple",
                storageClassType: "boolean",
            },
            health_metrics_config: {
                value: cdktn.stringToHclTerraform(this._healthMetricsConfig),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            transit_encryption_enabled: {
                value: cdktn.booleanToHclTerraform(this._transitEncryptionEnabled),
                isBlock: false,
                type: "simple",
                storageClassType: "boolean",
            },
            ttl: {
                value: cdktn.numberToHclTerraform(this._ttl),
                isBlock: false,
                type: "simple",
                storageClassType: "number",
            },
            type: {
                value: cdktn.stringToHclTerraform(this._type),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export namespace CcApiCache {
}

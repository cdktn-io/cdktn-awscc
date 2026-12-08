// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcDistributionProps extends cdktn.TerraformMetaArguments {
    /**
    * The distribution's configuration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#distribution_config CcDistribution#distribution_config}
    */
    readonly distributionConfig: CcDistribution.DistributionConfigProperty;
    /**
    * A complex type that contains zero or more ``Tag`` elements.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#tags CcDistribution#tags}
    */
    readonly tags?: CcDistribution.TagProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution awscc_cloudfront_distribution}
*/
export class CcDistribution extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_cloudfront_distribution";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcDistribution resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcDistribution to import
    * @param importFromId The id of the existing CcDistribution that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcDistribution to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_cloudfront_distribution", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::CloudFront::Distribution",l:[
        {DistributionConfig:"@1",Tags:"[@37]"},
        {Aliases:"[s]",AnycastIpListId:1,CNAMEs:["[s]","cnames"],CacheBehaviors:"[@2]",CacheTagConfig:"@8",Comment:1,ConnectionFunctionAssociation:"@9",ConnectionMode:1,ContinuousDeploymentPolicyId:1,CustomErrorResponses:"[@10]",CustomOrigin:"@11",DefaultCacheBehavior:"@12",DefaultRootObject:1,Enabled:"b",HttpVersion:1,IPV6Enabled:"b",Logging:"@13",OriginGroups:"@14",Origins:"[@20]",PriceClass:1,Restrictions:"@27",S3Origin:"@29",Staging:"b",TenantConfig:"@30",ViewerCertificate:"@34",ViewerMtlsConfig:"@35",WebACLId:1},
        {AllowedMethods:"[s]",CachePolicyId:1,CachedMethods:"[s]",Compress:"b",DefaultTTL:"n",FieldLevelEncryptionId:1,ForwardedValues:"@3",FunctionAssociations:"[@5]",GrpcConfig:"@6",LambdaFunctionAssociations:"[@7]",MaxTTL:"n",MinTTL:"n",OriginRequestPolicyId:1,PathPattern:1,RealtimeLogConfigArn:1,ResponseHeadersPolicyId:1,SmoothStreaming:"b",TargetOriginId:1,TrustedKeyGroups:"[s]",TrustedSigners:"[s]",ViewerProtocolPolicy:1},
        {Cookies:"@4",Headers:"[s]",QueryString:"b",QueryStringCacheKeys:"[s]"},
        {Forward:1,WhitelistedNames:"[s]"},
        {EventType:1,FunctionARN:1},
        {Enabled:"b"},
        {EventType:1,IncludeBody:"b",LambdaFunctionARN:1},
        {HeaderName:1},
        {Id:1},
        {ErrorCachingMinTTL:"n",ErrorCode:"n",ResponseCode:"n",ResponsePagePath:1},
        {DNSName:1,HTTPPort:"n",HTTPSPort:"n",OriginProtocolPolicy:1,OriginSSLProtocols:"[s]"},
        {AllowedMethods:"[s]",CachePolicyId:1,CachedMethods:"[s]",Compress:"b",DefaultTTL:"n",FieldLevelEncryptionId:1,ForwardedValues:"@3",FunctionAssociations:"[@5]",GrpcConfig:"@6",LambdaFunctionAssociations:"[@7]",MaxTTL:"n",MinTTL:"n",OriginRequestPolicyId:1,RealtimeLogConfigArn:1,ResponseHeadersPolicyId:1,SmoothStreaming:"b",TargetOriginId:1,TrustedKeyGroups:"[s]",TrustedSigners:"[s]",ViewerProtocolPolicy:1},
        {Bucket:1,IncludeCookies:"b",Prefix:1},
        {Items:"[@15]",Quantity:"n"},
        {FailoverCriteria:"@16",Id:1,Members:"@18",SelectionCriteria:1},
        {StatusCodes:"@17"},
        {Items:"[n]",Quantity:"n"},
        {Items:"[@19]",Quantity:"n"},
        {OriginId:1},
        {ConnectionAttempts:"n",ConnectionTimeout:"n",CustomOriginConfig:"@21",DomainName:1,Id:1,OriginAccessControlId:1,OriginCustomHeaders:"[@23]",OriginPath:1,OriginShield:"@24",ResponseCompletionTimeout:"n",S3OriginConfig:"@25",VpcOriginConfig:"@26"},
        {HTTPPort:"n",HTTPSPort:"n",IpAddressType:1,OriginKeepaliveTimeout:"n",OriginMtlsConfig:"@22",OriginProtocolPolicy:1,OriginReadTimeout:"n",OriginSSLProtocols:"[s]"},
        {ClientCertificateArn:1},
        {HeaderName:1,HeaderValue:1},
        {Enabled:"b",OriginShieldRegion:1},
        {OriginAccessIdentity:1,OriginReadTimeout:"n"},
        {OriginKeepaliveTimeout:"n",OriginReadTimeout:"n",OwnerAccountId:1,VpcOriginId:1},
        {GeoRestriction:"@28"},
        {Locations:"[s]",RestrictionType:1},
        {DNSName:1,OriginAccessIdentity:1},
        {ParameterDefinitions:"[@31]"},
        {Definition:"@32",Name:1},
        {StringSchema:"@33"},
        {Comment:1,DefaultValue:1,Required:"b"},
        {AcmCertificateArn:1,CloudFrontDefaultCertificate:["b","cloudfront_default_certificate"],IamCertificateId:1,MinimumProtocolVersion:1,SslSupportMethod:1},
        {Mode:1,TrustStoreConfig:"@36"},
        {AdvertiseTrustStoreCaNames:"b",IgnoreCertificateExpiry:"b",TrustStoreId:1},
        {Key:1,Value:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcDistribution { return cfnRuntime.fromCfn(CcDistribution, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution awscc_cloudfront_distribution} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcDistributionProps
    */
    public constructor(scope: Construct, id: string, config: CcDistributionProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_cloudfront_distribution',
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
    public _hydrate(config: CcDistributionProps) {
        if (config.distributionConfig !== undefined) { this._distributionConfig.internalValue = config.distributionConfig; }
        if (config.tags !== undefined) { this._tags.internalValue = config.tags; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // distribution_config - computed: false, optional: false, required: true
    private _distributionConfig = new CcDistribution.DistributionConfigPropertyOutputReference(this, "distribution_config");
    public get distributionConfig() {
        return this._distributionConfig;
    }
    public putDistributionConfig(value: CcDistribution.DistributionConfigProperty) {
        this._distributionConfig.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get distributionConfigInput() {
        return this._distributionConfig.internalValue;
    }

    // distribution_id - computed: true, optional: false, required: false
    public get distributionId() {
        return this.getStringAttribute('distribution_id');
    }

    // domain_name - computed: true, optional: false, required: false
    public get domainName() {
        return this.getStringAttribute('domain_name');
    }

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // tags - computed: true, optional: true, required: false
    private _tags = new CcDistribution.TagPropertyList(this, "tags", false);
    public get tags() {
        return this._tags;
    }
    public putTags(value: CcDistribution.TagProperty[] | cdktn.IResolvable) {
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
            distribution_config: ccDistributionDistributionConfigPropertyToTerraform(this._distributionConfig.internalValue),
            tags: cdktn.listMapper(ccDistributionTagPropertyToTerraform, false)(this._tags.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            distribution_config: {
                value: ccDistributionDistributionConfigPropertyToHclTerraform(this._distributionConfig.internalValue),
                isBlock: true,
                type: "struct",
                storageClassType: "CcDistribution.DistributionConfigProperty",
            },
            tags: {
                value: cdktn.listMapperHcl(ccDistributionTagPropertyToHclTerraform, false)(this._tags.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcDistribution.TagPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccDistributionCookiesPropertyToTerraform(struct?: CcDistribution.CookiesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        forward: cdktn.stringToTerraform(struct!.forward),
        whitelisted_names: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.whitelistedNames),
    }
}


export function ccDistributionCookiesPropertyToHclTerraform(struct?: CcDistribution.CookiesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        forward: {
            value: cdktn.stringToHclTerraform(struct!.forward),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        whitelisted_names: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.whitelistedNames),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionForwardedValuesPropertyToTerraform(struct?: CcDistribution.ForwardedValuesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cookies: ccDistributionCookiesPropertyToTerraform(struct!.cookies),
        headers: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.headers),
        query_string: cdktn.booleanToTerraform(struct!.queryString),
        query_string_cache_keys: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.queryStringCacheKeys),
    }
}


export function ccDistributionForwardedValuesPropertyToHclTerraform(struct?: CcDistribution.ForwardedValuesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cookies: {
            value: ccDistributionCookiesPropertyToHclTerraform(struct!.cookies),
            isBlock: true,
            type: "struct",
            storageClassType: "CookiesProperty",
        },
        headers: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.headers),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        query_string: {
            value: cdktn.booleanToHclTerraform(struct!.queryString),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        query_string_cache_keys: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.queryStringCacheKeys),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionFunctionAssociationPropertyToTerraform(struct?: CcDistribution.FunctionAssociationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        event_type: cdktn.stringToTerraform(struct!.eventType),
        function_arn: cdktn.stringToTerraform(struct!.functionArn),
    }
}


export function ccDistributionFunctionAssociationPropertyToHclTerraform(struct?: CcDistribution.FunctionAssociationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        event_type: {
            value: cdktn.stringToHclTerraform(struct!.eventType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        function_arn: {
            value: cdktn.stringToHclTerraform(struct!.functionArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionGrpcConfigPropertyToTerraform(struct?: CcDistribution.GrpcConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        enabled: cdktn.booleanToTerraform(struct!.enabled),
    }
}


export function ccDistributionGrpcConfigPropertyToHclTerraform(struct?: CcDistribution.GrpcConfigProperty | cdktn.IResolvable): any {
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
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionLambdaFunctionAssociationPropertyToTerraform(struct?: CcDistribution.LambdaFunctionAssociationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        event_type: cdktn.stringToTerraform(struct!.eventType),
        include_body: cdktn.booleanToTerraform(struct!.includeBody),
        lambda_function_arn: cdktn.stringToTerraform(struct!.lambdaFunctionArn),
    }
}


export function ccDistributionLambdaFunctionAssociationPropertyToHclTerraform(struct?: CcDistribution.LambdaFunctionAssociationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        event_type: {
            value: cdktn.stringToHclTerraform(struct!.eventType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        include_body: {
            value: cdktn.booleanToHclTerraform(struct!.includeBody),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        lambda_function_arn: {
            value: cdktn.stringToHclTerraform(struct!.lambdaFunctionArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionCacheBehaviorPropertyToTerraform(struct?: CcDistribution.CacheBehaviorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        allowed_methods: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.allowedMethods),
        cache_policy_id: cdktn.stringToTerraform(struct!.cachePolicyId),
        cached_methods: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.cachedMethods),
        compress: cdktn.booleanToTerraform(struct!.compress),
        default_ttl: cdktn.numberToTerraform(struct!.defaultTtl),
        field_level_encryption_id: cdktn.stringToTerraform(struct!.fieldLevelEncryptionId),
        forwarded_values: ccDistributionForwardedValuesPropertyToTerraform(struct!.forwardedValues),
        function_associations: cdktn.listMapper(ccDistributionFunctionAssociationPropertyToTerraform, false)(struct!.functionAssociations),
        grpc_config: ccDistributionGrpcConfigPropertyToTerraform(struct!.grpcConfig),
        lambda_function_associations: cdktn.listMapper(ccDistributionLambdaFunctionAssociationPropertyToTerraform, false)(struct!.lambdaFunctionAssociations),
        max_ttl: cdktn.numberToTerraform(struct!.maxTtl),
        min_ttl: cdktn.numberToTerraform(struct!.minTtl),
        origin_request_policy_id: cdktn.stringToTerraform(struct!.originRequestPolicyId),
        path_pattern: cdktn.stringToTerraform(struct!.pathPattern),
        realtime_log_config_arn: cdktn.stringToTerraform(struct!.realtimeLogConfigArn),
        response_headers_policy_id: cdktn.stringToTerraform(struct!.responseHeadersPolicyId),
        smooth_streaming: cdktn.booleanToTerraform(struct!.smoothStreaming),
        target_origin_id: cdktn.stringToTerraform(struct!.targetOriginId),
        trusted_key_groups: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.trustedKeyGroups),
        trusted_signers: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.trustedSigners),
        viewer_protocol_policy: cdktn.stringToTerraform(struct!.viewerProtocolPolicy),
    }
}


export function ccDistributionCacheBehaviorPropertyToHclTerraform(struct?: CcDistribution.CacheBehaviorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        allowed_methods: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.allowedMethods),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        cache_policy_id: {
            value: cdktn.stringToHclTerraform(struct!.cachePolicyId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        cached_methods: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.cachedMethods),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        compress: {
            value: cdktn.booleanToHclTerraform(struct!.compress),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        default_ttl: {
            value: cdktn.numberToHclTerraform(struct!.defaultTtl),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        field_level_encryption_id: {
            value: cdktn.stringToHclTerraform(struct!.fieldLevelEncryptionId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        forwarded_values: {
            value: ccDistributionForwardedValuesPropertyToHclTerraform(struct!.forwardedValues),
            isBlock: true,
            type: "struct",
            storageClassType: "ForwardedValuesProperty",
        },
        function_associations: {
            value: cdktn.listMapperHcl(ccDistributionFunctionAssociationPropertyToHclTerraform, false)(struct!.functionAssociations),
            isBlock: true,
            type: "list",
            storageClassType: "FunctionAssociationPropertyList",
        },
        grpc_config: {
            value: ccDistributionGrpcConfigPropertyToHclTerraform(struct!.grpcConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "GrpcConfigProperty",
        },
        lambda_function_associations: {
            value: cdktn.listMapperHcl(ccDistributionLambdaFunctionAssociationPropertyToHclTerraform, false)(struct!.lambdaFunctionAssociations),
            isBlock: true,
            type: "list",
            storageClassType: "LambdaFunctionAssociationPropertyList",
        },
        max_ttl: {
            value: cdktn.numberToHclTerraform(struct!.maxTtl),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        min_ttl: {
            value: cdktn.numberToHclTerraform(struct!.minTtl),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        origin_request_policy_id: {
            value: cdktn.stringToHclTerraform(struct!.originRequestPolicyId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        path_pattern: {
            value: cdktn.stringToHclTerraform(struct!.pathPattern),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        realtime_log_config_arn: {
            value: cdktn.stringToHclTerraform(struct!.realtimeLogConfigArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        response_headers_policy_id: {
            value: cdktn.stringToHclTerraform(struct!.responseHeadersPolicyId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        smooth_streaming: {
            value: cdktn.booleanToHclTerraform(struct!.smoothStreaming),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        target_origin_id: {
            value: cdktn.stringToHclTerraform(struct!.targetOriginId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        trusted_key_groups: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.trustedKeyGroups),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        trusted_signers: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.trustedSigners),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        viewer_protocol_policy: {
            value: cdktn.stringToHclTerraform(struct!.viewerProtocolPolicy),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionCacheTagConfigPropertyToTerraform(struct?: CcDistribution.CacheTagConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        header_name: cdktn.stringToTerraform(struct!.headerName),
    }
}


export function ccDistributionCacheTagConfigPropertyToHclTerraform(struct?: CcDistribution.CacheTagConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        header_name: {
            value: cdktn.stringToHclTerraform(struct!.headerName),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionConnectionFunctionAssociationPropertyToTerraform(struct?: CcDistribution.ConnectionFunctionAssociationProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        id: cdktn.stringToTerraform(struct!.id),
    }
}


export function ccDistributionConnectionFunctionAssociationPropertyToHclTerraform(struct?: CcDistribution.ConnectionFunctionAssociationProperty | cdktn.IResolvable): any {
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
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionCustomErrorResponsePropertyToTerraform(struct?: CcDistribution.CustomErrorResponseProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        error_caching_min_ttl: cdktn.numberToTerraform(struct!.errorCachingMinTtl),
        error_code: cdktn.numberToTerraform(struct!.errorCode),
        response_code: cdktn.numberToTerraform(struct!.responseCode),
        response_page_path: cdktn.stringToTerraform(struct!.responsePagePath),
    }
}


export function ccDistributionCustomErrorResponsePropertyToHclTerraform(struct?: CcDistribution.CustomErrorResponseProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        error_caching_min_ttl: {
            value: cdktn.numberToHclTerraform(struct!.errorCachingMinTtl),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        error_code: {
            value: cdktn.numberToHclTerraform(struct!.errorCode),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        response_code: {
            value: cdktn.numberToHclTerraform(struct!.responseCode),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        response_page_path: {
            value: cdktn.stringToHclTerraform(struct!.responsePagePath),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionLegacyCustomOriginPropertyToTerraform(struct?: CcDistribution.LegacyCustomOriginProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        dns_name: cdktn.stringToTerraform(struct!.dnsName),
        http_port: cdktn.numberToTerraform(struct!.httpPort),
        https_port: cdktn.numberToTerraform(struct!.httpsPort),
        origin_protocol_policy: cdktn.stringToTerraform(struct!.originProtocolPolicy),
        origin_ssl_protocols: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.originSslProtocols),
    }
}


export function ccDistributionLegacyCustomOriginPropertyToHclTerraform(struct?: CcDistribution.LegacyCustomOriginProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        dns_name: {
            value: cdktn.stringToHclTerraform(struct!.dnsName),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        http_port: {
            value: cdktn.numberToHclTerraform(struct!.httpPort),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        https_port: {
            value: cdktn.numberToHclTerraform(struct!.httpsPort),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        origin_protocol_policy: {
            value: cdktn.stringToHclTerraform(struct!.originProtocolPolicy),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        origin_ssl_protocols: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.originSslProtocols),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionDistributionConfigDefaultCacheBehaviorForwardedValuesCookiesPropertyToTerraform(struct?: CcDistribution.DistributionConfigDefaultCacheBehaviorForwardedValuesCookiesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        forward: cdktn.stringToTerraform(struct!.forward),
        whitelisted_names: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.whitelistedNames),
    }
}


export function ccDistributionDistributionConfigDefaultCacheBehaviorForwardedValuesCookiesPropertyToHclTerraform(struct?: CcDistribution.DistributionConfigDefaultCacheBehaviorForwardedValuesCookiesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        forward: {
            value: cdktn.stringToHclTerraform(struct!.forward),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        whitelisted_names: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.whitelistedNames),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionDistributionConfigDefaultCacheBehaviorForwardedValuesPropertyToTerraform(struct?: CcDistribution.DistributionConfigDefaultCacheBehaviorForwardedValuesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        cookies: ccDistributionDistributionConfigDefaultCacheBehaviorForwardedValuesCookiesPropertyToTerraform(struct!.cookies),
        headers: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.headers),
        query_string: cdktn.booleanToTerraform(struct!.queryString),
        query_string_cache_keys: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.queryStringCacheKeys),
    }
}


export function ccDistributionDistributionConfigDefaultCacheBehaviorForwardedValuesPropertyToHclTerraform(struct?: CcDistribution.DistributionConfigDefaultCacheBehaviorForwardedValuesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        cookies: {
            value: ccDistributionDistributionConfigDefaultCacheBehaviorForwardedValuesCookiesPropertyToHclTerraform(struct!.cookies),
            isBlock: true,
            type: "struct",
            storageClassType: "DistributionConfigDefaultCacheBehaviorForwardedValuesCookiesProperty",
        },
        headers: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.headers),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        query_string: {
            value: cdktn.booleanToHclTerraform(struct!.queryString),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        query_string_cache_keys: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.queryStringCacheKeys),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionFunctionAssociationsPropertyToTerraform(struct?: CcDistribution.FunctionAssociationsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        event_type: cdktn.stringToTerraform(struct!.eventType),
        function_arn: cdktn.stringToTerraform(struct!.functionArn),
    }
}


export function ccDistributionFunctionAssociationsPropertyToHclTerraform(struct?: CcDistribution.FunctionAssociationsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        event_type: {
            value: cdktn.stringToHclTerraform(struct!.eventType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        function_arn: {
            value: cdktn.stringToHclTerraform(struct!.functionArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionDistributionConfigDefaultCacheBehaviorGrpcConfigPropertyToTerraform(struct?: CcDistribution.DistributionConfigDefaultCacheBehaviorGrpcConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        enabled: cdktn.booleanToTerraform(struct!.enabled),
    }
}


export function ccDistributionDistributionConfigDefaultCacheBehaviorGrpcConfigPropertyToHclTerraform(struct?: CcDistribution.DistributionConfigDefaultCacheBehaviorGrpcConfigProperty | cdktn.IResolvable): any {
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
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionLambdaFunctionAssociationsPropertyToTerraform(struct?: CcDistribution.LambdaFunctionAssociationsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        event_type: cdktn.stringToTerraform(struct!.eventType),
        include_body: cdktn.booleanToTerraform(struct!.includeBody),
        lambda_function_arn: cdktn.stringToTerraform(struct!.lambdaFunctionArn),
    }
}


export function ccDistributionLambdaFunctionAssociationsPropertyToHclTerraform(struct?: CcDistribution.LambdaFunctionAssociationsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        event_type: {
            value: cdktn.stringToHclTerraform(struct!.eventType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        include_body: {
            value: cdktn.booleanToHclTerraform(struct!.includeBody),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        lambda_function_arn: {
            value: cdktn.stringToHclTerraform(struct!.lambdaFunctionArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionDefaultCacheBehaviorPropertyToTerraform(struct?: CcDistribution.DefaultCacheBehaviorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        allowed_methods: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.allowedMethods),
        cache_policy_id: cdktn.stringToTerraform(struct!.cachePolicyId),
        cached_methods: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.cachedMethods),
        compress: cdktn.booleanToTerraform(struct!.compress),
        default_ttl: cdktn.numberToTerraform(struct!.defaultTtl),
        field_level_encryption_id: cdktn.stringToTerraform(struct!.fieldLevelEncryptionId),
        forwarded_values: ccDistributionDistributionConfigDefaultCacheBehaviorForwardedValuesPropertyToTerraform(struct!.forwardedValues),
        function_associations: cdktn.listMapper(ccDistributionFunctionAssociationsPropertyToTerraform, false)(struct!.functionAssociations),
        grpc_config: ccDistributionDistributionConfigDefaultCacheBehaviorGrpcConfigPropertyToTerraform(struct!.grpcConfig),
        lambda_function_associations: cdktn.listMapper(ccDistributionLambdaFunctionAssociationsPropertyToTerraform, false)(struct!.lambdaFunctionAssociations),
        max_ttl: cdktn.numberToTerraform(struct!.maxTtl),
        min_ttl: cdktn.numberToTerraform(struct!.minTtl),
        origin_request_policy_id: cdktn.stringToTerraform(struct!.originRequestPolicyId),
        realtime_log_config_arn: cdktn.stringToTerraform(struct!.realtimeLogConfigArn),
        response_headers_policy_id: cdktn.stringToTerraform(struct!.responseHeadersPolicyId),
        smooth_streaming: cdktn.booleanToTerraform(struct!.smoothStreaming),
        target_origin_id: cdktn.stringToTerraform(struct!.targetOriginId),
        trusted_key_groups: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.trustedKeyGroups),
        trusted_signers: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.trustedSigners),
        viewer_protocol_policy: cdktn.stringToTerraform(struct!.viewerProtocolPolicy),
    }
}


export function ccDistributionDefaultCacheBehaviorPropertyToHclTerraform(struct?: CcDistribution.DefaultCacheBehaviorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        allowed_methods: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.allowedMethods),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        cache_policy_id: {
            value: cdktn.stringToHclTerraform(struct!.cachePolicyId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        cached_methods: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.cachedMethods),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        compress: {
            value: cdktn.booleanToHclTerraform(struct!.compress),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        default_ttl: {
            value: cdktn.numberToHclTerraform(struct!.defaultTtl),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        field_level_encryption_id: {
            value: cdktn.stringToHclTerraform(struct!.fieldLevelEncryptionId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        forwarded_values: {
            value: ccDistributionDistributionConfigDefaultCacheBehaviorForwardedValuesPropertyToHclTerraform(struct!.forwardedValues),
            isBlock: true,
            type: "struct",
            storageClassType: "DistributionConfigDefaultCacheBehaviorForwardedValuesProperty",
        },
        function_associations: {
            value: cdktn.listMapperHcl(ccDistributionFunctionAssociationsPropertyToHclTerraform, false)(struct!.functionAssociations),
            isBlock: true,
            type: "list",
            storageClassType: "FunctionAssociationsPropertyList",
        },
        grpc_config: {
            value: ccDistributionDistributionConfigDefaultCacheBehaviorGrpcConfigPropertyToHclTerraform(struct!.grpcConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "DistributionConfigDefaultCacheBehaviorGrpcConfigProperty",
        },
        lambda_function_associations: {
            value: cdktn.listMapperHcl(ccDistributionLambdaFunctionAssociationsPropertyToHclTerraform, false)(struct!.lambdaFunctionAssociations),
            isBlock: true,
            type: "list",
            storageClassType: "LambdaFunctionAssociationsPropertyList",
        },
        max_ttl: {
            value: cdktn.numberToHclTerraform(struct!.maxTtl),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        min_ttl: {
            value: cdktn.numberToHclTerraform(struct!.minTtl),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        origin_request_policy_id: {
            value: cdktn.stringToHclTerraform(struct!.originRequestPolicyId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        realtime_log_config_arn: {
            value: cdktn.stringToHclTerraform(struct!.realtimeLogConfigArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        response_headers_policy_id: {
            value: cdktn.stringToHclTerraform(struct!.responseHeadersPolicyId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        smooth_streaming: {
            value: cdktn.booleanToHclTerraform(struct!.smoothStreaming),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        target_origin_id: {
            value: cdktn.stringToHclTerraform(struct!.targetOriginId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        trusted_key_groups: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.trustedKeyGroups),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        trusted_signers: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.trustedSigners),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        viewer_protocol_policy: {
            value: cdktn.stringToHclTerraform(struct!.viewerProtocolPolicy),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionLoggingPropertyToTerraform(struct?: CcDistribution.LoggingProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        bucket: cdktn.stringToTerraform(struct!.bucket),
        include_cookies: cdktn.booleanToTerraform(struct!.includeCookies),
        prefix: cdktn.stringToTerraform(struct!.prefix),
    }
}


export function ccDistributionLoggingPropertyToHclTerraform(struct?: CcDistribution.LoggingProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        bucket: {
            value: cdktn.stringToHclTerraform(struct!.bucket),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        include_cookies: {
            value: cdktn.booleanToHclTerraform(struct!.includeCookies),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        prefix: {
            value: cdktn.stringToHclTerraform(struct!.prefix),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionStatusCodesPropertyToTerraform(struct?: CcDistribution.StatusCodesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        items: cdktn.listMapper(cdktn.numberToTerraform, false)(struct!.items),
        quantity: cdktn.numberToTerraform(struct!.quantity),
    }
}


export function ccDistributionStatusCodesPropertyToHclTerraform(struct?: CcDistribution.StatusCodesProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        items: {
            value: cdktn.listMapperHcl(cdktn.numberToHclTerraform, false)(struct!.items),
            isBlock: false,
            type: "list",
            storageClassType: "numberList",
        },
        quantity: {
            value: cdktn.numberToHclTerraform(struct!.quantity),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionOriginGroupFailoverCriteriaPropertyToTerraform(struct?: CcDistribution.OriginGroupFailoverCriteriaProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        status_codes: ccDistributionStatusCodesPropertyToTerraform(struct!.statusCodes),
    }
}


export function ccDistributionOriginGroupFailoverCriteriaPropertyToHclTerraform(struct?: CcDistribution.OriginGroupFailoverCriteriaProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        status_codes: {
            value: ccDistributionStatusCodesPropertyToHclTerraform(struct!.statusCodes),
            isBlock: true,
            type: "struct",
            storageClassType: "StatusCodesProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionOriginGroupMemberPropertyToTerraform(struct?: CcDistribution.OriginGroupMemberProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        origin_id: cdktn.stringToTerraform(struct!.originId),
    }
}


export function ccDistributionOriginGroupMemberPropertyToHclTerraform(struct?: CcDistribution.OriginGroupMemberProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        origin_id: {
            value: cdktn.stringToHclTerraform(struct!.originId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionOriginGroupMembersPropertyToTerraform(struct?: CcDistribution.OriginGroupMembersProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        items: cdktn.listMapper(ccDistributionOriginGroupMemberPropertyToTerraform, false)(struct!.items),
        quantity: cdktn.numberToTerraform(struct!.quantity),
    }
}


export function ccDistributionOriginGroupMembersPropertyToHclTerraform(struct?: CcDistribution.OriginGroupMembersProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        items: {
            value: cdktn.listMapperHcl(ccDistributionOriginGroupMemberPropertyToHclTerraform, false)(struct!.items),
            isBlock: true,
            type: "list",
            storageClassType: "OriginGroupMemberPropertyList",
        },
        quantity: {
            value: cdktn.numberToHclTerraform(struct!.quantity),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionOriginGroupPropertyToTerraform(struct?: CcDistribution.OriginGroupProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        failover_criteria: ccDistributionOriginGroupFailoverCriteriaPropertyToTerraform(struct!.failoverCriteria),
        id: cdktn.stringToTerraform(struct!.id),
        members: ccDistributionOriginGroupMembersPropertyToTerraform(struct!.members),
        selection_criteria: cdktn.stringToTerraform(struct!.selectionCriteria),
    }
}


export function ccDistributionOriginGroupPropertyToHclTerraform(struct?: CcDistribution.OriginGroupProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        failover_criteria: {
            value: ccDistributionOriginGroupFailoverCriteriaPropertyToHclTerraform(struct!.failoverCriteria),
            isBlock: true,
            type: "struct",
            storageClassType: "OriginGroupFailoverCriteriaProperty",
        },
        id: {
            value: cdktn.stringToHclTerraform(struct!.id),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        members: {
            value: ccDistributionOriginGroupMembersPropertyToHclTerraform(struct!.members),
            isBlock: true,
            type: "struct",
            storageClassType: "OriginGroupMembersProperty",
        },
        selection_criteria: {
            value: cdktn.stringToHclTerraform(struct!.selectionCriteria),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionOriginGroupsPropertyToTerraform(struct?: CcDistribution.OriginGroupsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        items: cdktn.listMapper(ccDistributionOriginGroupPropertyToTerraform, false)(struct!.items),
        quantity: cdktn.numberToTerraform(struct!.quantity),
    }
}


export function ccDistributionOriginGroupsPropertyToHclTerraform(struct?: CcDistribution.OriginGroupsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        items: {
            value: cdktn.listMapperHcl(ccDistributionOriginGroupPropertyToHclTerraform, false)(struct!.items),
            isBlock: true,
            type: "list",
            storageClassType: "OriginGroupPropertyList",
        },
        quantity: {
            value: cdktn.numberToHclTerraform(struct!.quantity),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionOriginMtlsConfigPropertyToTerraform(struct?: CcDistribution.OriginMtlsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        client_certificate_arn: cdktn.stringToTerraform(struct!.clientCertificateArn),
    }
}


export function ccDistributionOriginMtlsConfigPropertyToHclTerraform(struct?: CcDistribution.OriginMtlsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        client_certificate_arn: {
            value: cdktn.stringToHclTerraform(struct!.clientCertificateArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionCustomOriginConfigPropertyToTerraform(struct?: CcDistribution.CustomOriginConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        http_port: cdktn.numberToTerraform(struct!.httpPort),
        https_port: cdktn.numberToTerraform(struct!.httpsPort),
        ip_address_type: cdktn.stringToTerraform(struct!.ipAddressType),
        origin_http_version: cdktn.stringToTerraform(struct!.originHttpVersion),
        origin_keepalive_timeout: cdktn.numberToTerraform(struct!.originKeepaliveTimeout),
        origin_mtls_config: ccDistributionOriginMtlsConfigPropertyToTerraform(struct!.originMtlsConfig),
        origin_protocol_policy: cdktn.stringToTerraform(struct!.originProtocolPolicy),
        origin_read_timeout: cdktn.numberToTerraform(struct!.originReadTimeout),
        origin_ssl_protocols: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.originSslProtocols),
    }
}


export function ccDistributionCustomOriginConfigPropertyToHclTerraform(struct?: CcDistribution.CustomOriginConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        http_port: {
            value: cdktn.numberToHclTerraform(struct!.httpPort),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        https_port: {
            value: cdktn.numberToHclTerraform(struct!.httpsPort),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        ip_address_type: {
            value: cdktn.stringToHclTerraform(struct!.ipAddressType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        origin_http_version: {
            value: cdktn.stringToHclTerraform(struct!.originHttpVersion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        origin_keepalive_timeout: {
            value: cdktn.numberToHclTerraform(struct!.originKeepaliveTimeout),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        origin_mtls_config: {
            value: ccDistributionOriginMtlsConfigPropertyToHclTerraform(struct!.originMtlsConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "OriginMtlsConfigProperty",
        },
        origin_protocol_policy: {
            value: cdktn.stringToHclTerraform(struct!.originProtocolPolicy),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        origin_read_timeout: {
            value: cdktn.numberToHclTerraform(struct!.originReadTimeout),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        origin_ssl_protocols: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.originSslProtocols),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionOriginCustomHeaderPropertyToTerraform(struct?: CcDistribution.OriginCustomHeaderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        header_name: cdktn.stringToTerraform(struct!.headerName),
        header_value: cdktn.stringToTerraform(struct!.headerValue),
    }
}


export function ccDistributionOriginCustomHeaderPropertyToHclTerraform(struct?: CcDistribution.OriginCustomHeaderProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        header_name: {
            value: cdktn.stringToHclTerraform(struct!.headerName),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        header_value: {
            value: cdktn.stringToHclTerraform(struct!.headerValue),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionOriginShieldPropertyToTerraform(struct?: CcDistribution.OriginShieldProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        enabled: cdktn.booleanToTerraform(struct!.enabled),
        origin_shield_region: cdktn.stringToTerraform(struct!.originShieldRegion),
    }
}


export function ccDistributionOriginShieldPropertyToHclTerraform(struct?: CcDistribution.OriginShieldProperty | cdktn.IResolvable): any {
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
        origin_shield_region: {
            value: cdktn.stringToHclTerraform(struct!.originShieldRegion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionS3OriginConfigPropertyToTerraform(struct?: CcDistribution.S3OriginConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        origin_access_identity: cdktn.stringToTerraform(struct!.originAccessIdentity),
        origin_read_timeout: cdktn.numberToTerraform(struct!.originReadTimeout),
    }
}


export function ccDistributionS3OriginConfigPropertyToHclTerraform(struct?: CcDistribution.S3OriginConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        origin_access_identity: {
            value: cdktn.stringToHclTerraform(struct!.originAccessIdentity),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        origin_read_timeout: {
            value: cdktn.numberToHclTerraform(struct!.originReadTimeout),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionVpcOriginConfigPropertyToTerraform(struct?: CcDistribution.VpcOriginConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        origin_http_version: cdktn.stringToTerraform(struct!.originHttpVersion),
        origin_keepalive_timeout: cdktn.numberToTerraform(struct!.originKeepaliveTimeout),
        origin_read_timeout: cdktn.numberToTerraform(struct!.originReadTimeout),
        owner_account_id: cdktn.stringToTerraform(struct!.ownerAccountId),
        vpc_origin_id: cdktn.stringToTerraform(struct!.vpcOriginId),
    }
}


export function ccDistributionVpcOriginConfigPropertyToHclTerraform(struct?: CcDistribution.VpcOriginConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        origin_http_version: {
            value: cdktn.stringToHclTerraform(struct!.originHttpVersion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        origin_keepalive_timeout: {
            value: cdktn.numberToHclTerraform(struct!.originKeepaliveTimeout),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        origin_read_timeout: {
            value: cdktn.numberToHclTerraform(struct!.originReadTimeout),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        owner_account_id: {
            value: cdktn.stringToHclTerraform(struct!.ownerAccountId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        vpc_origin_id: {
            value: cdktn.stringToHclTerraform(struct!.vpcOriginId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionOriginPropertyToTerraform(struct?: CcDistribution.OriginProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        connection_attempts: cdktn.numberToTerraform(struct!.connectionAttempts),
        connection_timeout: cdktn.numberToTerraform(struct!.connectionTimeout),
        custom_origin_config: ccDistributionCustomOriginConfigPropertyToTerraform(struct!.customOriginConfig),
        domain_name: cdktn.stringToTerraform(struct!.domainName),
        id: cdktn.stringToTerraform(struct!.id),
        origin_access_control_id: cdktn.stringToTerraform(struct!.originAccessControlId),
        origin_custom_headers: cdktn.listMapper(ccDistributionOriginCustomHeaderPropertyToTerraform, false)(struct!.originCustomHeaders),
        origin_path: cdktn.stringToTerraform(struct!.originPath),
        origin_shield: ccDistributionOriginShieldPropertyToTerraform(struct!.originShield),
        response_completion_timeout: cdktn.numberToTerraform(struct!.responseCompletionTimeout),
        s3_origin_config: ccDistributionS3OriginConfigPropertyToTerraform(struct!.s3OriginConfig),
        vpc_origin_config: ccDistributionVpcOriginConfigPropertyToTerraform(struct!.vpcOriginConfig),
    }
}


export function ccDistributionOriginPropertyToHclTerraform(struct?: CcDistribution.OriginProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        connection_attempts: {
            value: cdktn.numberToHclTerraform(struct!.connectionAttempts),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        connection_timeout: {
            value: cdktn.numberToHclTerraform(struct!.connectionTimeout),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        custom_origin_config: {
            value: ccDistributionCustomOriginConfigPropertyToHclTerraform(struct!.customOriginConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "CustomOriginConfigProperty",
        },
        domain_name: {
            value: cdktn.stringToHclTerraform(struct!.domainName),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        id: {
            value: cdktn.stringToHclTerraform(struct!.id),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        origin_access_control_id: {
            value: cdktn.stringToHclTerraform(struct!.originAccessControlId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        origin_custom_headers: {
            value: cdktn.listMapperHcl(ccDistributionOriginCustomHeaderPropertyToHclTerraform, false)(struct!.originCustomHeaders),
            isBlock: true,
            type: "list",
            storageClassType: "OriginCustomHeaderPropertyList",
        },
        origin_path: {
            value: cdktn.stringToHclTerraform(struct!.originPath),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        origin_shield: {
            value: ccDistributionOriginShieldPropertyToHclTerraform(struct!.originShield),
            isBlock: true,
            type: "struct",
            storageClassType: "OriginShieldProperty",
        },
        response_completion_timeout: {
            value: cdktn.numberToHclTerraform(struct!.responseCompletionTimeout),
            isBlock: false,
            type: "simple",
            storageClassType: "number",
        },
        s3_origin_config: {
            value: ccDistributionS3OriginConfigPropertyToHclTerraform(struct!.s3OriginConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "S3OriginConfigProperty",
        },
        vpc_origin_config: {
            value: ccDistributionVpcOriginConfigPropertyToHclTerraform(struct!.vpcOriginConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "VpcOriginConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionGeoRestrictionPropertyToTerraform(struct?: CcDistribution.GeoRestrictionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        locations: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.locations),
        restriction_type: cdktn.stringToTerraform(struct!.restrictionType),
    }
}


export function ccDistributionGeoRestrictionPropertyToHclTerraform(struct?: CcDistribution.GeoRestrictionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        locations: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.locations),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        restriction_type: {
            value: cdktn.stringToHclTerraform(struct!.restrictionType),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionRestrictionsPropertyToTerraform(struct?: CcDistribution.RestrictionsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        geo_restriction: ccDistributionGeoRestrictionPropertyToTerraform(struct!.geoRestriction),
    }
}


export function ccDistributionRestrictionsPropertyToHclTerraform(struct?: CcDistribution.RestrictionsProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        geo_restriction: {
            value: ccDistributionGeoRestrictionPropertyToHclTerraform(struct!.geoRestriction),
            isBlock: true,
            type: "struct",
            storageClassType: "GeoRestrictionProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionLegacyS3OriginPropertyToTerraform(struct?: CcDistribution.LegacyS3OriginProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        dns_name: cdktn.stringToTerraform(struct!.dnsName),
        origin_access_identity: cdktn.stringToTerraform(struct!.originAccessIdentity),
    }
}


export function ccDistributionLegacyS3OriginPropertyToHclTerraform(struct?: CcDistribution.LegacyS3OriginProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        dns_name: {
            value: cdktn.stringToHclTerraform(struct!.dnsName),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        origin_access_identity: {
            value: cdktn.stringToHclTerraform(struct!.originAccessIdentity),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionStringSchemaPropertyToTerraform(struct?: CcDistribution.StringSchemaProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        comment: cdktn.stringToTerraform(struct!.comment),
        default_value: cdktn.stringToTerraform(struct!.defaultValue),
        required: cdktn.booleanToTerraform(struct!.required),
    }
}


export function ccDistributionStringSchemaPropertyToHclTerraform(struct?: CcDistribution.StringSchemaProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        comment: {
            value: cdktn.stringToHclTerraform(struct!.comment),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        default_value: {
            value: cdktn.stringToHclTerraform(struct!.defaultValue),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        required: {
            value: cdktn.booleanToHclTerraform(struct!.required),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionDefinitionPropertyToTerraform(struct?: CcDistribution.DefinitionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        string_schema: ccDistributionStringSchemaPropertyToTerraform(struct!.stringSchema),
    }
}


export function ccDistributionDefinitionPropertyToHclTerraform(struct?: CcDistribution.DefinitionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        string_schema: {
            value: ccDistributionStringSchemaPropertyToHclTerraform(struct!.stringSchema),
            isBlock: true,
            type: "struct",
            storageClassType: "StringSchemaProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionParameterDefinitionPropertyToTerraform(struct?: CcDistribution.ParameterDefinitionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        definition: ccDistributionDefinitionPropertyToTerraform(struct!.definition),
        name: cdktn.stringToTerraform(struct!.name),
    }
}


export function ccDistributionParameterDefinitionPropertyToHclTerraform(struct?: CcDistribution.ParameterDefinitionProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        definition: {
            value: ccDistributionDefinitionPropertyToHclTerraform(struct!.definition),
            isBlock: true,
            type: "struct",
            storageClassType: "DefinitionProperty",
        },
        name: {
            value: cdktn.stringToHclTerraform(struct!.name),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionTenantConfigPropertyToTerraform(struct?: CcDistribution.TenantConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        parameter_definitions: cdktn.listMapper(ccDistributionParameterDefinitionPropertyToTerraform, false)(struct!.parameterDefinitions),
    }
}


export function ccDistributionTenantConfigPropertyToHclTerraform(struct?: CcDistribution.TenantConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        parameter_definitions: {
            value: cdktn.listMapperHcl(ccDistributionParameterDefinitionPropertyToHclTerraform, false)(struct!.parameterDefinitions),
            isBlock: true,
            type: "list",
            storageClassType: "ParameterDefinitionPropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionViewerCertificatePropertyToTerraform(struct?: CcDistribution.ViewerCertificateProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        acm_certificate_arn: cdktn.stringToTerraform(struct!.acmCertificateArn),
        cloudfront_default_certificate: cdktn.booleanToTerraform(struct!.cloudfrontDefaultCertificate),
        iam_certificate_id: cdktn.stringToTerraform(struct!.iamCertificateId),
        minimum_protocol_version: cdktn.stringToTerraform(struct!.minimumProtocolVersion),
        ssl_support_method: cdktn.stringToTerraform(struct!.sslSupportMethod),
    }
}


export function ccDistributionViewerCertificatePropertyToHclTerraform(struct?: CcDistribution.ViewerCertificateProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        acm_certificate_arn: {
            value: cdktn.stringToHclTerraform(struct!.acmCertificateArn),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        cloudfront_default_certificate: {
            value: cdktn.booleanToHclTerraform(struct!.cloudfrontDefaultCertificate),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        iam_certificate_id: {
            value: cdktn.stringToHclTerraform(struct!.iamCertificateId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        minimum_protocol_version: {
            value: cdktn.stringToHclTerraform(struct!.minimumProtocolVersion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        ssl_support_method: {
            value: cdktn.stringToHclTerraform(struct!.sslSupportMethod),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionTrustStoreConfigPropertyToTerraform(struct?: CcDistribution.TrustStoreConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        advertise_trust_store_ca_names: cdktn.booleanToTerraform(struct!.advertiseTrustStoreCaNames),
        ignore_certificate_expiry: cdktn.booleanToTerraform(struct!.ignoreCertificateExpiry),
        trust_store_id: cdktn.stringToTerraform(struct!.trustStoreId),
    }
}


export function ccDistributionTrustStoreConfigPropertyToHclTerraform(struct?: CcDistribution.TrustStoreConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        advertise_trust_store_ca_names: {
            value: cdktn.booleanToHclTerraform(struct!.advertiseTrustStoreCaNames),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        ignore_certificate_expiry: {
            value: cdktn.booleanToHclTerraform(struct!.ignoreCertificateExpiry),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        trust_store_id: {
            value: cdktn.stringToHclTerraform(struct!.trustStoreId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionViewerMtlsConfigPropertyToTerraform(struct?: CcDistribution.ViewerMtlsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        mode: cdktn.stringToTerraform(struct!.mode),
        trust_store_config: ccDistributionTrustStoreConfigPropertyToTerraform(struct!.trustStoreConfig),
    }
}


export function ccDistributionViewerMtlsConfigPropertyToHclTerraform(struct?: CcDistribution.ViewerMtlsConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        mode: {
            value: cdktn.stringToHclTerraform(struct!.mode),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        trust_store_config: {
            value: ccDistributionTrustStoreConfigPropertyToHclTerraform(struct!.trustStoreConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "TrustStoreConfigProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionDistributionConfigPropertyToTerraform(struct?: CcDistribution.DistributionConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        aliases: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.aliases),
        anycast_ip_list_id: cdktn.stringToTerraform(struct!.anycastIpListId),
        cache_behaviors: cdktn.listMapper(ccDistributionCacheBehaviorPropertyToTerraform, false)(struct!.cacheBehaviors),
        cache_tag_config: ccDistributionCacheTagConfigPropertyToTerraform(struct!.cacheTagConfig),
        cnames: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.cnames),
        comment: cdktn.stringToTerraform(struct!.comment),
        connection_function_association: ccDistributionConnectionFunctionAssociationPropertyToTerraform(struct!.connectionFunctionAssociation),
        connection_mode: cdktn.stringToTerraform(struct!.connectionMode),
        continuous_deployment_policy_id: cdktn.stringToTerraform(struct!.continuousDeploymentPolicyId),
        custom_error_responses: cdktn.listMapper(ccDistributionCustomErrorResponsePropertyToTerraform, false)(struct!.customErrorResponses),
        custom_origin: ccDistributionLegacyCustomOriginPropertyToTerraform(struct!.customOrigin),
        default_cache_behavior: ccDistributionDefaultCacheBehaviorPropertyToTerraform(struct!.defaultCacheBehavior),
        default_root_object: cdktn.stringToTerraform(struct!.defaultRootObject),
        enabled: cdktn.booleanToTerraform(struct!.enabled),
        http_version: cdktn.stringToTerraform(struct!.httpVersion),
        ipv6_enabled: cdktn.booleanToTerraform(struct!.ipv6Enabled),
        logging: ccDistributionLoggingPropertyToTerraform(struct!.logging),
        origin_groups: ccDistributionOriginGroupsPropertyToTerraform(struct!.originGroups),
        origins: cdktn.listMapper(ccDistributionOriginPropertyToTerraform, false)(struct!.origins),
        price_class: cdktn.stringToTerraform(struct!.priceClass),
        restrictions: ccDistributionRestrictionsPropertyToTerraform(struct!.restrictions),
        s3_origin: ccDistributionLegacyS3OriginPropertyToTerraform(struct!.s3Origin),
        staging: cdktn.booleanToTerraform(struct!.staging),
        tenant_config: ccDistributionTenantConfigPropertyToTerraform(struct!.tenantConfig),
        viewer_certificate: ccDistributionViewerCertificatePropertyToTerraform(struct!.viewerCertificate),
        viewer_mtls_config: ccDistributionViewerMtlsConfigPropertyToTerraform(struct!.viewerMtlsConfig),
        web_acl_id: cdktn.stringToTerraform(struct!.webAclId),
    }
}


export function ccDistributionDistributionConfigPropertyToHclTerraform(struct?: CcDistribution.DistributionConfigProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        aliases: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.aliases),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        anycast_ip_list_id: {
            value: cdktn.stringToHclTerraform(struct!.anycastIpListId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        cache_behaviors: {
            value: cdktn.listMapperHcl(ccDistributionCacheBehaviorPropertyToHclTerraform, false)(struct!.cacheBehaviors),
            isBlock: true,
            type: "list",
            storageClassType: "CacheBehaviorPropertyList",
        },
        cache_tag_config: {
            value: ccDistributionCacheTagConfigPropertyToHclTerraform(struct!.cacheTagConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "CacheTagConfigProperty",
        },
        cnames: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.cnames),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        comment: {
            value: cdktn.stringToHclTerraform(struct!.comment),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        connection_function_association: {
            value: ccDistributionConnectionFunctionAssociationPropertyToHclTerraform(struct!.connectionFunctionAssociation),
            isBlock: true,
            type: "struct",
            storageClassType: "ConnectionFunctionAssociationProperty",
        },
        connection_mode: {
            value: cdktn.stringToHclTerraform(struct!.connectionMode),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        continuous_deployment_policy_id: {
            value: cdktn.stringToHclTerraform(struct!.continuousDeploymentPolicyId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        custom_error_responses: {
            value: cdktn.listMapperHcl(ccDistributionCustomErrorResponsePropertyToHclTerraform, false)(struct!.customErrorResponses),
            isBlock: true,
            type: "list",
            storageClassType: "CustomErrorResponsePropertyList",
        },
        custom_origin: {
            value: ccDistributionLegacyCustomOriginPropertyToHclTerraform(struct!.customOrigin),
            isBlock: true,
            type: "struct",
            storageClassType: "LegacyCustomOriginProperty",
        },
        default_cache_behavior: {
            value: ccDistributionDefaultCacheBehaviorPropertyToHclTerraform(struct!.defaultCacheBehavior),
            isBlock: true,
            type: "struct",
            storageClassType: "DefaultCacheBehaviorProperty",
        },
        default_root_object: {
            value: cdktn.stringToHclTerraform(struct!.defaultRootObject),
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
        http_version: {
            value: cdktn.stringToHclTerraform(struct!.httpVersion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        ipv6_enabled: {
            value: cdktn.booleanToHclTerraform(struct!.ipv6Enabled),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        logging: {
            value: ccDistributionLoggingPropertyToHclTerraform(struct!.logging),
            isBlock: true,
            type: "struct",
            storageClassType: "LoggingProperty",
        },
        origin_groups: {
            value: ccDistributionOriginGroupsPropertyToHclTerraform(struct!.originGroups),
            isBlock: true,
            type: "struct",
            storageClassType: "OriginGroupsProperty",
        },
        origins: {
            value: cdktn.listMapperHcl(ccDistributionOriginPropertyToHclTerraform, false)(struct!.origins),
            isBlock: true,
            type: "list",
            storageClassType: "OriginPropertyList",
        },
        price_class: {
            value: cdktn.stringToHclTerraform(struct!.priceClass),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        restrictions: {
            value: ccDistributionRestrictionsPropertyToHclTerraform(struct!.restrictions),
            isBlock: true,
            type: "struct",
            storageClassType: "RestrictionsProperty",
        },
        s3_origin: {
            value: ccDistributionLegacyS3OriginPropertyToHclTerraform(struct!.s3Origin),
            isBlock: true,
            type: "struct",
            storageClassType: "LegacyS3OriginProperty",
        },
        staging: {
            value: cdktn.booleanToHclTerraform(struct!.staging),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        tenant_config: {
            value: ccDistributionTenantConfigPropertyToHclTerraform(struct!.tenantConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "TenantConfigProperty",
        },
        viewer_certificate: {
            value: ccDistributionViewerCertificatePropertyToHclTerraform(struct!.viewerCertificate),
            isBlock: true,
            type: "struct",
            storageClassType: "ViewerCertificateProperty",
        },
        viewer_mtls_config: {
            value: ccDistributionViewerMtlsConfigPropertyToHclTerraform(struct!.viewerMtlsConfig),
            isBlock: true,
            type: "struct",
            storageClassType: "ViewerMtlsConfigProperty",
        },
        web_acl_id: {
            value: cdktn.stringToHclTerraform(struct!.webAclId),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccDistributionTagPropertyToTerraform(struct?: CcDistribution.TagProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccDistributionTagPropertyToHclTerraform(struct?: CcDistribution.TagProperty | cdktn.IResolvable): any {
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


export namespace CcDistribution {
export interface CookiesProperty {
    /**
    * This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.
    *  If you want to include cookies in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.
    *  If you want to send cookies to the origin but not include them in the cache key, use origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.
    *  Specifies which cookies to forward to the origin for this cache behavior: all, none, or the list of cookies specified in the ``WhitelistedNames`` complex type.
    *  Amazon S3 doesn't process cookies. When the cache behavior is forwarding requests to an Amazon S3 origin, specify none for the ``Forward`` element.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#forward CcDistribution#forward}
    */
    readonly forward?: string;
    /**
    * This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.
    *  If you want to include cookies in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.
    *  If you want to send cookies to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.
    *  Required if you specify ``whitelist`` for the value of ``Forward``. A complex type that specifies how many different cookies you want CloudFront to forward to the origin for this cache behavior and, if you want to forward selected cookies, the names of those cookies.
    *  If you specify ``all`` or ``none`` for the value of ``Forward``, omit ``WhitelistedNames``. If you change the value of ``Forward`` from ``whitelist`` to ``all`` or ``none`` and you don't delete the ``WhitelistedNames`` element and its child elements, CloudFront deletes them automatically.
    *  For the current limit on the number of cookie names that you can whitelist for each cache behavior, see [CloudFront Limits](https://docs.aws.amazon.com/general/latest/gr/xrefaws_service_limits.html#limits_cloudfront) in the *General Reference*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#whitelisted_names CcDistribution#whitelisted_names}
    */
    readonly whitelistedNames?: string[];
}
export class CookiesPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): CookiesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._forward !== undefined) {
            hasAnyValues = true;
            internalValueResult.forward = this._forward;
        }
        if (this._whitelistedNames !== undefined) {
            hasAnyValues = true;
            internalValueResult.whitelistedNames = this._whitelistedNames;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CookiesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._forward = undefined;
            this._whitelistedNames = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._forward = value.forward;
            this._whitelistedNames = value.whitelistedNames;
        }
    }

    // forward - computed: true, optional: true, required: false
    private _forward?: string; 
    public get forward() {
        return this.getStringAttribute('forward');
    }
    public set forward(value: string) {
        this._forward = value;
    }
    public resetForward() {
        this._forward = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get forwardInput() {
        return this._forward;
    }

    // whitelisted_names - computed: true, optional: true, required: false
    private _whitelistedNames?: string[]; 
    public get whitelistedNames() {
        return this.getListAttribute('whitelisted_names');
    }
    public set whitelistedNames(value: string[]) {
        this._whitelistedNames = value;
    }
    public resetWhitelistedNames() {
        this._whitelistedNames = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get whitelistedNamesInput() {
        return this._whitelistedNames;
    }
}
export interface ForwardedValuesProperty {
    /**
    * This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.
    *  If you want to include cookies in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.
    *  If you want to send cookies to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.
    *  A complex type that specifies whether you want CloudFront to forward cookies to the origin and, if so, which ones. For more information about forwarding cookies to the origin, see [How CloudFront Forwards, Caches, and Logs Cookies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Cookies.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#cookies CcDistribution#cookies}
    */
    readonly cookies?: CookiesProperty;
    /**
    * This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.
    *  If you want to include headers in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.
    *  If you want to send headers to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.
    *  A complex type that specifies the ``Headers``, if any, that you want CloudFront to forward to the origin for this cache behavior (whitelisted headers). For the headers that you specify, CloudFront also caches separate versions of a specified object that is based on the header values in viewer requests.
    *  For more information, see [Caching Content Based on Request Headers](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/header-caching.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#headers CcDistribution#headers}
    */
    readonly headers?: string[];
    /**
    * This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.
    *  If you want to include query strings in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.
    *  If you want to send query strings to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.
    *  Indicates whether you want CloudFront to forward query strings to the origin that is associated with this cache behavior and cache based on the query string parameters. CloudFront behavior depends on the value of ``QueryString`` and on the values that you specify for ``QueryStringCacheKeys``, if any:
    *  If you specify true for ``QueryString`` and you don't specify any values for ``QueryStringCacheKeys``, CloudFront forwards all query string parameters to the origin and caches based on all query string parameters. Depending on how many query string parameters and values you have, this can adversely affect performance because CloudFront must forward more requests to the origin.
    *  If you specify true for ``QueryString`` and you specify one or more values for ``QueryStringCacheKeys``, CloudFront forwards all query string parameters to the origin, but it only caches based on the query string parameters that you specify.
    *  If you specify false for ``QueryString``, CloudFront doesn't forward any query string parameters to the origin, and doesn't cache based on query string parameters.
    *  For more information, see [Configuring CloudFront to Cache Based on Query String Parameters](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/QueryStringParameters.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#query_string CcDistribution#query_string}
    */
    readonly queryString?: boolean | cdktn.IResolvable;
    /**
    * This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.
    *  If you want to include query strings in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.
    *  If you want to send query strings to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.
    *  A complex type that contains information about the query string parameters that you want CloudFront to use for caching for this cache behavior.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#query_string_cache_keys CcDistribution#query_string_cache_keys}
    */
    readonly queryStringCacheKeys?: string[];
}
export class ForwardedValuesPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ForwardedValuesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cookies?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.cookies = this._cookies?.internalValue;
        }
        if (this._headers !== undefined) {
            hasAnyValues = true;
            internalValueResult.headers = this._headers;
        }
        if (this._queryString !== undefined) {
            hasAnyValues = true;
            internalValueResult.queryString = this._queryString;
        }
        if (this._queryStringCacheKeys !== undefined) {
            hasAnyValues = true;
            internalValueResult.queryStringCacheKeys = this._queryStringCacheKeys;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ForwardedValuesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cookies.internalValue = undefined;
            this._headers = undefined;
            this._queryString = undefined;
            this._queryStringCacheKeys = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cookies.internalValue = value.cookies;
            this._headers = value.headers;
            this._queryString = value.queryString;
            this._queryStringCacheKeys = value.queryStringCacheKeys;
        }
    }

    // cookies - computed: true, optional: true, required: false
    private _cookies = new CookiesPropertyOutputReference(this, "cookies");
    public get cookies() {
        return this._cookies;
    }
    public putCookies(value: CookiesProperty) {
        this._cookies.internalValue = value;
    }
    public resetCookies() {
        this._cookies.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cookiesInput() {
        return this._cookies.internalValue;
    }

    // headers - computed: true, optional: true, required: false
    private _headers?: string[]; 
    public get headers() {
        return this.getListAttribute('headers');
    }
    public set headers(value: string[]) {
        this._headers = value;
    }
    public resetHeaders() {
        this._headers = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get headersInput() {
        return this._headers;
    }

    // query_string - computed: true, optional: true, required: false
    private _queryString?: boolean | cdktn.IResolvable; 
    public get queryString() {
        return this.getBooleanAttribute('query_string');
    }
    public set queryString(value: boolean | cdktn.IResolvable) {
        this._queryString = value;
    }
    public resetQueryString() {
        this._queryString = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get queryStringInput() {
        return this._queryString;
    }

    // query_string_cache_keys - computed: true, optional: true, required: false
    private _queryStringCacheKeys?: string[]; 
    public get queryStringCacheKeys() {
        return this.getListAttribute('query_string_cache_keys');
    }
    public set queryStringCacheKeys(value: string[]) {
        this._queryStringCacheKeys = value;
    }
    public resetQueryStringCacheKeys() {
        this._queryStringCacheKeys = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get queryStringCacheKeysInput() {
        return this._queryStringCacheKeys;
    }
}
export interface FunctionAssociationProperty {
    /**
    * The event type of the function, either ``viewer-request`` or ``viewer-response``. You cannot use origin-facing event types (``origin-request`` and ``origin-response``) with a CloudFront function.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#event_type CcDistribution#event_type}
    */
    readonly eventType?: string;
    /**
    * The Amazon Resource Name (ARN) of the function.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#function_arn CcDistribution#function_arn}
    */
    readonly functionArn?: string;
}
export class FunctionAssociationPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): FunctionAssociationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._eventType !== undefined) {
            hasAnyValues = true;
            internalValueResult.eventType = this._eventType;
        }
        if (this._functionArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.functionArn = this._functionArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: FunctionAssociationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._eventType = undefined;
            this._functionArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._eventType = value.eventType;
            this._functionArn = value.functionArn;
        }
    }

    // event_type - computed: true, optional: true, required: false
    private _eventType?: string; 
    public get eventType() {
        return this.getStringAttribute('event_type');
    }
    public set eventType(value: string) {
        this._eventType = value;
    }
    public resetEventType() {
        this._eventType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get eventTypeInput() {
        return this._eventType;
    }

    // function_arn - computed: true, optional: true, required: false
    private _functionArn?: string; 
    public get functionArn() {
        return this.getStringAttribute('function_arn');
    }
    public set functionArn(value: string) {
        this._functionArn = value;
    }
    public resetFunctionArn() {
        this._functionArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get functionArnInput() {
        return this._functionArn;
    }
}

export class FunctionAssociationPropertyList extends cdktn.ComplexList {
    public internalValue? : FunctionAssociationProperty[] | cdktn.IResolvable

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
    public get(index: number): FunctionAssociationPropertyOutputReference {
        return new FunctionAssociationPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface GrpcConfigProperty {
    /**
    * Enables your CloudFront distribution to receive gRPC requests and to proxy them directly to your origins.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#enabled CcDistribution#enabled}
    */
    readonly enabled?: boolean | cdktn.IResolvable;
}
export class GrpcConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): GrpcConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._enabled !== undefined) {
            hasAnyValues = true;
            internalValueResult.enabled = this._enabled;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: GrpcConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._enabled = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._enabled = value.enabled;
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
}
export interface LambdaFunctionAssociationProperty {
    /**
    * Specifies the event type that triggers a Lambda@Edge function invocation. You can specify the following values:
    *   +  ``viewer-request``: The function executes when CloudFront receives a request from a viewer and before it checks to see whether the requested object is in the edge cache.
    *   +  ``origin-request``: The function executes only when CloudFront sends a request to your origin. When the requested object is in the edge cache, the function doesn't execute.
    *   +  ``origin-response``: The function executes after CloudFront receives a response from the origin and before it caches the object in the response. When the requested object is in the edge cache, the function doesn't execute.
    *   +  ``viewer-response``: The function executes before CloudFront returns the requested object to the viewer. The function executes regardless of whether the object was already in the edge cache.
    *  If the origin returns an HTTP status code other than HTTP 200 (OK), the function doesn't execute.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#event_type CcDistribution#event_type}
    */
    readonly eventType?: string;
    /**
    * A flag that allows a Lambda@Edge function to have read access to the body content. For more information, see [Accessing the Request Body by Choosing the Include Body Option](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/lambda-include-body-access.html) in the Amazon CloudFront Developer Guide.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#include_body CcDistribution#include_body}
    */
    readonly includeBody?: boolean | cdktn.IResolvable;
    /**
    * The ARN of the Lambda@Edge function. You must specify the ARN of a function version; you can't specify an alias or $LATEST.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#lambda_function_arn CcDistribution#lambda_function_arn}
    */
    readonly lambdaFunctionArn?: string;
}
export class LambdaFunctionAssociationPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): LambdaFunctionAssociationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._eventType !== undefined) {
            hasAnyValues = true;
            internalValueResult.eventType = this._eventType;
        }
        if (this._includeBody !== undefined) {
            hasAnyValues = true;
            internalValueResult.includeBody = this._includeBody;
        }
        if (this._lambdaFunctionArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.lambdaFunctionArn = this._lambdaFunctionArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: LambdaFunctionAssociationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._eventType = undefined;
            this._includeBody = undefined;
            this._lambdaFunctionArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._eventType = value.eventType;
            this._includeBody = value.includeBody;
            this._lambdaFunctionArn = value.lambdaFunctionArn;
        }
    }

    // event_type - computed: true, optional: true, required: false
    private _eventType?: string; 
    public get eventType() {
        return this.getStringAttribute('event_type');
    }
    public set eventType(value: string) {
        this._eventType = value;
    }
    public resetEventType() {
        this._eventType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get eventTypeInput() {
        return this._eventType;
    }

    // include_body - computed: true, optional: true, required: false
    private _includeBody?: boolean | cdktn.IResolvable; 
    public get includeBody() {
        return this.getBooleanAttribute('include_body');
    }
    public set includeBody(value: boolean | cdktn.IResolvable) {
        this._includeBody = value;
    }
    public resetIncludeBody() {
        this._includeBody = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get includeBodyInput() {
        return this._includeBody;
    }

    // lambda_function_arn - computed: true, optional: true, required: false
    private _lambdaFunctionArn?: string; 
    public get lambdaFunctionArn() {
        return this.getStringAttribute('lambda_function_arn');
    }
    public set lambdaFunctionArn(value: string) {
        this._lambdaFunctionArn = value;
    }
    public resetLambdaFunctionArn() {
        this._lambdaFunctionArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lambdaFunctionArnInput() {
        return this._lambdaFunctionArn;
    }
}

export class LambdaFunctionAssociationPropertyList extends cdktn.ComplexList {
    public internalValue? : LambdaFunctionAssociationProperty[] | cdktn.IResolvable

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
    public get(index: number): LambdaFunctionAssociationPropertyOutputReference {
        return new LambdaFunctionAssociationPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface CacheBehaviorProperty {
    /**
    * A complex type that controls which HTTP methods CloudFront processes and forwards to your Amazon S3 bucket or your custom origin. There are three choices:
    *   +  CloudFront forwards only ``GET`` and ``HEAD`` requests.
    *   +  CloudFront forwards only ``GET``, ``HEAD``, and ``OPTIONS`` requests.
    *   +  CloudFront forwards ``GET, HEAD, OPTIONS, PUT, PATCH, POST``, and ``DELETE`` requests.
    *   
    *  If you pick the third choice, you may need to restrict access to your Amazon S3 bucket or to your custom origin so users can't perform operations that you don't want them to. For example, you might not want users to have permissions to delete objects from your origin.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#allowed_methods CcDistribution#allowed_methods}
    */
    readonly allowedMethods?: string[];
    /**
    * The unique identifier of the cache policy that is attached to this cache behavior. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.
    *  A ``CacheBehavior`` must include either a ``CachePolicyId`` or ``ForwardedValues``. We recommend that you use a ``CachePolicyId``.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#cache_policy_id CcDistribution#cache_policy_id}
    */
    readonly cachePolicyId?: string;
    /**
    * A complex type that controls whether CloudFront caches the response to requests using the specified HTTP methods. There are two choices:
    *   +  CloudFront caches responses to ``GET`` and ``HEAD`` requests.
    *   +  CloudFront caches responses to ``GET``, ``HEAD``, and ``OPTIONS`` requests.
    *   
    *  If you pick the second choice for your Amazon S3 Origin, you may need to forward Access-Control-Request-Method, Access-Control-Request-Headers, and Origin headers for the responses to be cached correctly.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#cached_methods CcDistribution#cached_methods}
    */
    readonly cachedMethods?: string[];
    /**
    * Whether you want CloudFront to automatically compress certain files for this cache behavior. If so, specify true; if not, specify false. For more information, see [Serving Compressed Files](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/ServingCompressedFiles.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#compress CcDistribution#compress}
    */
    readonly compress?: boolean | cdktn.IResolvable;
    /**
    * This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.
    *   This field is deprecated. We recommend that you use the ``DefaultTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.
    *  The default amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin does not add HTTP headers such as ``Cache-Control max-age``, ``Cache-Control s-maxage``, and ``Expires`` to objects. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#default_ttl CcDistribution#default_ttl}
    */
    readonly defaultTtl?: number;
    /**
    * The value of ``ID`` for the field-level encryption configuration that you want CloudFront to use for encrypting specific fields of data for this cache behavior.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#field_level_encryption_id CcDistribution#field_level_encryption_id}
    */
    readonly fieldLevelEncryptionId?: string;
    /**
    * This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field. For more information, see [Working with policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/working-with-policies.html) in the *Amazon CloudFront Developer Guide*.
    *  If you want to include values in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.
    *  If you want to send values to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) or [Using the managed origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html) in the *Amazon CloudFront Developer Guide*.
    *  A ``CacheBehavior`` must include either a ``CachePolicyId`` or ``ForwardedValues``. We recommend that you use a ``CachePolicyId``.
    *  A complex type that specifies how CloudFront handles query strings, cookies, and HTTP headers.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#forwarded_values CcDistribution#forwarded_values}
    */
    readonly forwardedValues?: ForwardedValuesProperty;
    /**
    * A list of CloudFront functions that are associated with this cache behavior. CloudFront functions must be published to the ``LIVE`` stage to associate them with a cache behavior.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#function_associations CcDistribution#function_associations}
    */
    readonly functionAssociations?: FunctionAssociationProperty[] | cdktn.IResolvable;
    /**
    * The gRPC configuration for your cache behavior.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#grpc_config CcDistribution#grpc_config}
    */
    readonly grpcConfig?: GrpcConfigProperty;
    /**
    * A complex type that contains zero or more Lambda@Edge function associations for a cache behavior.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#lambda_function_associations CcDistribution#lambda_function_associations}
    */
    readonly lambdaFunctionAssociations?: LambdaFunctionAssociationProperty[] | cdktn.IResolvable;
    /**
    * This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.
    *   This field is deprecated. We recommend that you use the ``MaxTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.
    *  The maximum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin adds HTTP headers such as ``Cache-Control max-age``, ``Cache-Control s-maxage``, and ``Expires`` to objects. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#max_ttl CcDistribution#max_ttl}
    */
    readonly maxTtl?: number;
    /**
    * This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.
    *   This field is deprecated. We recommend that you use the ``MinTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.
    *  The minimum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.
    *  You must specify ``0`` for ``MinTTL`` if you configure CloudFront to forward all headers to your origin (under ``Headers``, if you specify ``1`` for ``Quantity`` and ``*`` for ``Name``).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#min_ttl CcDistribution#min_ttl}
    */
    readonly minTtl?: number;
    /**
    * The unique identifier of the origin request policy that is attached to this cache behavior. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) or [Using the managed origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_request_policy_id CcDistribution#origin_request_policy_id}
    */
    readonly originRequestPolicyId?: string;
    /**
    * The pattern (for example, ``images/*.jpg``) that specifies which requests to apply the behavior to. When CloudFront receives a viewer request, the requested path is compared with path patterns in the order in which cache behaviors are listed in the distribution.
    *   You can optionally include a slash (``/``) at the beginning of the path pattern. For example, ``/images/*.jpg``. CloudFront behavior is the same with or without the leading ``/``.
    *   The path pattern for the default cache behavior is ``*`` and cannot be changed. If the request for an object does not match the path pattern for any cache behaviors, CloudFront applies the behavior in the default cache behavior.
    *  For more information, see [Path Pattern](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesPathPattern) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#path_pattern CcDistribution#path_pattern}
    */
    readonly pathPattern?: string;
    /**
    * The Amazon Resource Name (ARN) of the real-time log configuration that is attached to this cache behavior. For more information, see [Real-time logs](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#realtime_log_config_arn CcDistribution#realtime_log_config_arn}
    */
    readonly realtimeLogConfigArn?: string;
    /**
    * The identifier for a response headers policy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#response_headers_policy_id CcDistribution#response_headers_policy_id}
    */
    readonly responseHeadersPolicyId?: string;
    /**
    * This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.
    *   Indicates whether you want to distribute media files in the Microsoft Smooth Streaming format using the origin that is associated with this cache behavior. If so, specify ``true``; if not, specify ``false``. If you specify ``true`` for ``SmoothStreaming``, you can still distribute other content using this cache behavior if the content matches the value of ``PathPattern``.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#smooth_streaming CcDistribution#smooth_streaming}
    */
    readonly smoothStreaming?: boolean | cdktn.IResolvable;
    /**
    * The value of ``ID`` for the origin that you want CloudFront to route requests to when they match this cache behavior.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#target_origin_id CcDistribution#target_origin_id}
    */
    readonly targetOriginId?: string;
    /**
    * A list of key groups that CloudFront can use to validate signed URLs or signed cookies.
    *  When a cache behavior contains trusted key groups, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with a private key whose corresponding public key is in the key group. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see [Serving private content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#trusted_key_groups CcDistribution#trusted_key_groups}
    */
    readonly trustedKeyGroups?: string[];
    /**
    * We recommend using ``TrustedKeyGroups`` instead of ``TrustedSigners``.
    *    This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.
    *   A list of AWS-account IDs whose public keys CloudFront can use to validate signed URLs or signed cookies.
    *  When a cache behavior contains trusted signers, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with the private key of a CloudFront key pair in the trusted signer's AWS-account. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see [Serving private content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#trusted_signers CcDistribution#trusted_signers}
    */
    readonly trustedSigners?: string[];
    /**
    * The protocol that viewers can use to access the files in the origin specified by ``TargetOriginId`` when a request matches the path pattern in ``PathPattern``. You can specify the following options:
    *   +  ``allow-all``: Viewers can use HTTP or HTTPS.
    *   +  ``redirect-to-https``: If a viewer submits an HTTP request, CloudFront returns an HTTP status code of 301 (Moved Permanently) to the viewer along with the HTTPS URL. The viewer then resubmits the request using the new URL.
    *   +  ``https-only``: If a viewer sends an HTTP request, CloudFront returns an HTTP status code of 403 (Forbidden).
    *   
    *  For more information about requiring the HTTPS protocol, see [Requiring HTTPS Between Viewers and CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html) in the *Amazon CloudFront Developer Guide*.
    *   The only way to guarantee that viewers retrieve an object that was fetched from the origin using HTTPS is never to use any other protocol to fetch the object. If you have recently changed from HTTP to HTTPS, we recommend that you clear your objects' cache because cached objects are protocol agnostic. That means that an edge location will return an object from the cache regardless of whether the current request protocol matches the protocol used previously. For more information, see [Managing Cache Expiration](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#viewer_protocol_policy CcDistribution#viewer_protocol_policy}
    */
    readonly viewerProtocolPolicy?: string;
}
export class CacheBehaviorPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): CacheBehaviorProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._allowedMethods !== undefined) {
            hasAnyValues = true;
            internalValueResult.allowedMethods = this._allowedMethods;
        }
        if (this._cachePolicyId !== undefined) {
            hasAnyValues = true;
            internalValueResult.cachePolicyId = this._cachePolicyId;
        }
        if (this._cachedMethods !== undefined) {
            hasAnyValues = true;
            internalValueResult.cachedMethods = this._cachedMethods;
        }
        if (this._compress !== undefined) {
            hasAnyValues = true;
            internalValueResult.compress = this._compress;
        }
        if (this._defaultTtl !== undefined) {
            hasAnyValues = true;
            internalValueResult.defaultTtl = this._defaultTtl;
        }
        if (this._fieldLevelEncryptionId !== undefined) {
            hasAnyValues = true;
            internalValueResult.fieldLevelEncryptionId = this._fieldLevelEncryptionId;
        }
        if (this._forwardedValues?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.forwardedValues = this._forwardedValues?.internalValue;
        }
        if (this._functionAssociations?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.functionAssociations = this._functionAssociations?.internalValue;
        }
        if (this._grpcConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.grpcConfig = this._grpcConfig?.internalValue;
        }
        if (this._lambdaFunctionAssociations?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.lambdaFunctionAssociations = this._lambdaFunctionAssociations?.internalValue;
        }
        if (this._maxTtl !== undefined) {
            hasAnyValues = true;
            internalValueResult.maxTtl = this._maxTtl;
        }
        if (this._minTtl !== undefined) {
            hasAnyValues = true;
            internalValueResult.minTtl = this._minTtl;
        }
        if (this._originRequestPolicyId !== undefined) {
            hasAnyValues = true;
            internalValueResult.originRequestPolicyId = this._originRequestPolicyId;
        }
        if (this._pathPattern !== undefined) {
            hasAnyValues = true;
            internalValueResult.pathPattern = this._pathPattern;
        }
        if (this._realtimeLogConfigArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.realtimeLogConfigArn = this._realtimeLogConfigArn;
        }
        if (this._responseHeadersPolicyId !== undefined) {
            hasAnyValues = true;
            internalValueResult.responseHeadersPolicyId = this._responseHeadersPolicyId;
        }
        if (this._smoothStreaming !== undefined) {
            hasAnyValues = true;
            internalValueResult.smoothStreaming = this._smoothStreaming;
        }
        if (this._targetOriginId !== undefined) {
            hasAnyValues = true;
            internalValueResult.targetOriginId = this._targetOriginId;
        }
        if (this._trustedKeyGroups !== undefined) {
            hasAnyValues = true;
            internalValueResult.trustedKeyGroups = this._trustedKeyGroups;
        }
        if (this._trustedSigners !== undefined) {
            hasAnyValues = true;
            internalValueResult.trustedSigners = this._trustedSigners;
        }
        if (this._viewerProtocolPolicy !== undefined) {
            hasAnyValues = true;
            internalValueResult.viewerProtocolPolicy = this._viewerProtocolPolicy;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CacheBehaviorProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._allowedMethods = undefined;
            this._cachePolicyId = undefined;
            this._cachedMethods = undefined;
            this._compress = undefined;
            this._defaultTtl = undefined;
            this._fieldLevelEncryptionId = undefined;
            this._forwardedValues.internalValue = undefined;
            this._functionAssociations.internalValue = undefined;
            this._grpcConfig.internalValue = undefined;
            this._lambdaFunctionAssociations.internalValue = undefined;
            this._maxTtl = undefined;
            this._minTtl = undefined;
            this._originRequestPolicyId = undefined;
            this._pathPattern = undefined;
            this._realtimeLogConfigArn = undefined;
            this._responseHeadersPolicyId = undefined;
            this._smoothStreaming = undefined;
            this._targetOriginId = undefined;
            this._trustedKeyGroups = undefined;
            this._trustedSigners = undefined;
            this._viewerProtocolPolicy = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._allowedMethods = value.allowedMethods;
            this._cachePolicyId = value.cachePolicyId;
            this._cachedMethods = value.cachedMethods;
            this._compress = value.compress;
            this._defaultTtl = value.defaultTtl;
            this._fieldLevelEncryptionId = value.fieldLevelEncryptionId;
            this._forwardedValues.internalValue = value.forwardedValues;
            this._functionAssociations.internalValue = value.functionAssociations;
            this._grpcConfig.internalValue = value.grpcConfig;
            this._lambdaFunctionAssociations.internalValue = value.lambdaFunctionAssociations;
            this._maxTtl = value.maxTtl;
            this._minTtl = value.minTtl;
            this._originRequestPolicyId = value.originRequestPolicyId;
            this._pathPattern = value.pathPattern;
            this._realtimeLogConfigArn = value.realtimeLogConfigArn;
            this._responseHeadersPolicyId = value.responseHeadersPolicyId;
            this._smoothStreaming = value.smoothStreaming;
            this._targetOriginId = value.targetOriginId;
            this._trustedKeyGroups = value.trustedKeyGroups;
            this._trustedSigners = value.trustedSigners;
            this._viewerProtocolPolicy = value.viewerProtocolPolicy;
        }
    }

    // allowed_methods - computed: true, optional: true, required: false
    private _allowedMethods?: string[]; 
    public get allowedMethods() {
        return this.getListAttribute('allowed_methods');
    }
    public set allowedMethods(value: string[]) {
        this._allowedMethods = value;
    }
    public resetAllowedMethods() {
        this._allowedMethods = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get allowedMethodsInput() {
        return this._allowedMethods;
    }

    // cache_policy_id - computed: true, optional: true, required: false
    private _cachePolicyId?: string; 
    public get cachePolicyId() {
        return this.getStringAttribute('cache_policy_id');
    }
    public set cachePolicyId(value: string) {
        this._cachePolicyId = value;
    }
    public resetCachePolicyId() {
        this._cachePolicyId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cachePolicyIdInput() {
        return this._cachePolicyId;
    }

    // cached_methods - computed: true, optional: true, required: false
    private _cachedMethods?: string[]; 
    public get cachedMethods() {
        return this.getListAttribute('cached_methods');
    }
    public set cachedMethods(value: string[]) {
        this._cachedMethods = value;
    }
    public resetCachedMethods() {
        this._cachedMethods = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cachedMethodsInput() {
        return this._cachedMethods;
    }

    // compress - computed: true, optional: true, required: false
    private _compress?: boolean | cdktn.IResolvable; 
    public get compress() {
        return this.getBooleanAttribute('compress');
    }
    public set compress(value: boolean | cdktn.IResolvable) {
        this._compress = value;
    }
    public resetCompress() {
        this._compress = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get compressInput() {
        return this._compress;
    }

    // default_ttl - computed: true, optional: true, required: false
    private _defaultTtl?: number; 
    public get defaultTtl() {
        return this.getNumberAttribute('default_ttl');
    }
    public set defaultTtl(value: number) {
        this._defaultTtl = value;
    }
    public resetDefaultTtl() {
        this._defaultTtl = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get defaultTtlInput() {
        return this._defaultTtl;
    }

    // field_level_encryption_id - computed: true, optional: true, required: false
    private _fieldLevelEncryptionId?: string; 
    public get fieldLevelEncryptionId() {
        return this.getStringAttribute('field_level_encryption_id');
    }
    public set fieldLevelEncryptionId(value: string) {
        this._fieldLevelEncryptionId = value;
    }
    public resetFieldLevelEncryptionId() {
        this._fieldLevelEncryptionId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get fieldLevelEncryptionIdInput() {
        return this._fieldLevelEncryptionId;
    }

    // forwarded_values - computed: true, optional: true, required: false
    private _forwardedValues = new ForwardedValuesPropertyOutputReference(this, "forwarded_values");
    public get forwardedValues() {
        return this._forwardedValues;
    }
    public putForwardedValues(value: ForwardedValuesProperty) {
        this._forwardedValues.internalValue = value;
    }
    public resetForwardedValues() {
        this._forwardedValues.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get forwardedValuesInput() {
        return this._forwardedValues.internalValue;
    }

    // function_associations - computed: true, optional: true, required: false
    private _functionAssociations = new FunctionAssociationPropertyList(this, "function_associations", false);
    public get functionAssociations() {
        return this._functionAssociations;
    }
    public putFunctionAssociations(value: FunctionAssociationProperty[] | cdktn.IResolvable) {
        this._functionAssociations.internalValue = value;
    }
    public resetFunctionAssociations() {
        this._functionAssociations.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get functionAssociationsInput() {
        return this._functionAssociations.internalValue;
    }

    // grpc_config - computed: true, optional: true, required: false
    private _grpcConfig = new GrpcConfigPropertyOutputReference(this, "grpc_config");
    public get grpcConfig() {
        return this._grpcConfig;
    }
    public putGrpcConfig(value: GrpcConfigProperty) {
        this._grpcConfig.internalValue = value;
    }
    public resetGrpcConfig() {
        this._grpcConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get grpcConfigInput() {
        return this._grpcConfig.internalValue;
    }

    // lambda_function_associations - computed: true, optional: true, required: false
    private _lambdaFunctionAssociations = new LambdaFunctionAssociationPropertyList(this, "lambda_function_associations", false);
    public get lambdaFunctionAssociations() {
        return this._lambdaFunctionAssociations;
    }
    public putLambdaFunctionAssociations(value: LambdaFunctionAssociationProperty[] | cdktn.IResolvable) {
        this._lambdaFunctionAssociations.internalValue = value;
    }
    public resetLambdaFunctionAssociations() {
        this._lambdaFunctionAssociations.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lambdaFunctionAssociationsInput() {
        return this._lambdaFunctionAssociations.internalValue;
    }

    // max_ttl - computed: true, optional: true, required: false
    private _maxTtl?: number; 
    public get maxTtl() {
        return this.getNumberAttribute('max_ttl');
    }
    public set maxTtl(value: number) {
        this._maxTtl = value;
    }
    public resetMaxTtl() {
        this._maxTtl = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get maxTtlInput() {
        return this._maxTtl;
    }

    // min_ttl - computed: true, optional: true, required: false
    private _minTtl?: number; 
    public get minTtl() {
        return this.getNumberAttribute('min_ttl');
    }
    public set minTtl(value: number) {
        this._minTtl = value;
    }
    public resetMinTtl() {
        this._minTtl = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get minTtlInput() {
        return this._minTtl;
    }

    // origin_request_policy_id - computed: true, optional: true, required: false
    private _originRequestPolicyId?: string; 
    public get originRequestPolicyId() {
        return this.getStringAttribute('origin_request_policy_id');
    }
    public set originRequestPolicyId(value: string) {
        this._originRequestPolicyId = value;
    }
    public resetOriginRequestPolicyId() {
        this._originRequestPolicyId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originRequestPolicyIdInput() {
        return this._originRequestPolicyId;
    }

    // path_pattern - computed: true, optional: true, required: false
    private _pathPattern?: string; 
    public get pathPattern() {
        return this.getStringAttribute('path_pattern');
    }
    public set pathPattern(value: string) {
        this._pathPattern = value;
    }
    public resetPathPattern() {
        this._pathPattern = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get pathPatternInput() {
        return this._pathPattern;
    }

    // realtime_log_config_arn - computed: true, optional: true, required: false
    private _realtimeLogConfigArn?: string; 
    public get realtimeLogConfigArn() {
        return this.getStringAttribute('realtime_log_config_arn');
    }
    public set realtimeLogConfigArn(value: string) {
        this._realtimeLogConfigArn = value;
    }
    public resetRealtimeLogConfigArn() {
        this._realtimeLogConfigArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get realtimeLogConfigArnInput() {
        return this._realtimeLogConfigArn;
    }

    // response_headers_policy_id - computed: true, optional: true, required: false
    private _responseHeadersPolicyId?: string; 
    public get responseHeadersPolicyId() {
        return this.getStringAttribute('response_headers_policy_id');
    }
    public set responseHeadersPolicyId(value: string) {
        this._responseHeadersPolicyId = value;
    }
    public resetResponseHeadersPolicyId() {
        this._responseHeadersPolicyId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get responseHeadersPolicyIdInput() {
        return this._responseHeadersPolicyId;
    }

    // smooth_streaming - computed: true, optional: true, required: false
    private _smoothStreaming?: boolean | cdktn.IResolvable; 
    public get smoothStreaming() {
        return this.getBooleanAttribute('smooth_streaming');
    }
    public set smoothStreaming(value: boolean | cdktn.IResolvable) {
        this._smoothStreaming = value;
    }
    public resetSmoothStreaming() {
        this._smoothStreaming = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get smoothStreamingInput() {
        return this._smoothStreaming;
    }

    // target_origin_id - computed: true, optional: true, required: false
    private _targetOriginId?: string; 
    public get targetOriginId() {
        return this.getStringAttribute('target_origin_id');
    }
    public set targetOriginId(value: string) {
        this._targetOriginId = value;
    }
    public resetTargetOriginId() {
        this._targetOriginId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get targetOriginIdInput() {
        return this._targetOriginId;
    }

    // trusted_key_groups - computed: true, optional: true, required: false
    private _trustedKeyGroups?: string[]; 
    public get trustedKeyGroups() {
        return this.getListAttribute('trusted_key_groups');
    }
    public set trustedKeyGroups(value: string[]) {
        this._trustedKeyGroups = value;
    }
    public resetTrustedKeyGroups() {
        this._trustedKeyGroups = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get trustedKeyGroupsInput() {
        return this._trustedKeyGroups;
    }

    // trusted_signers - computed: true, optional: true, required: false
    private _trustedSigners?: string[]; 
    public get trustedSigners() {
        return this.getListAttribute('trusted_signers');
    }
    public set trustedSigners(value: string[]) {
        this._trustedSigners = value;
    }
    public resetTrustedSigners() {
        this._trustedSigners = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get trustedSignersInput() {
        return this._trustedSigners;
    }

    // viewer_protocol_policy - computed: true, optional: true, required: false
    private _viewerProtocolPolicy?: string; 
    public get viewerProtocolPolicy() {
        return this.getStringAttribute('viewer_protocol_policy');
    }
    public set viewerProtocolPolicy(value: string) {
        this._viewerProtocolPolicy = value;
    }
    public resetViewerProtocolPolicy() {
        this._viewerProtocolPolicy = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get viewerProtocolPolicyInput() {
        return this._viewerProtocolPolicy;
    }
}

export class CacheBehaviorPropertyList extends cdktn.ComplexList {
    public internalValue? : CacheBehaviorProperty[] | cdktn.IResolvable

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
    public get(index: number): CacheBehaviorPropertyOutputReference {
        return new CacheBehaviorPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface CacheTagConfigProperty {
    /**
    * The name of the HTTP header that your origin includes in responses. CloudFront uses this header to extract cache tags. The header value must contain comma-separated tag values (for example, ``product:electronics, category:tv, brand:example``).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#header_name CcDistribution#header_name}
    */
    readonly headerName?: string;
}
export class CacheTagConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): CacheTagConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._headerName !== undefined) {
            hasAnyValues = true;
            internalValueResult.headerName = this._headerName;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CacheTagConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._headerName = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._headerName = value.headerName;
        }
    }

    // header_name - computed: true, optional: true, required: false
    private _headerName?: string; 
    public get headerName() {
        return this.getStringAttribute('header_name');
    }
    public set headerName(value: string) {
        this._headerName = value;
    }
    public resetHeaderName() {
        this._headerName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get headerNameInput() {
        return this._headerName;
    }
}
export interface ConnectionFunctionAssociationProperty {
    /**
    * The association's ID.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#id CcDistribution#id}
    *
    * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
    * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
    */
    readonly id?: string;
}
export class ConnectionFunctionAssociationPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ConnectionFunctionAssociationProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._id !== undefined) {
            hasAnyValues = true;
            internalValueResult.id = this._id;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ConnectionFunctionAssociationProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._id = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._id = value.id;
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
}
export interface CustomErrorResponseProperty {
    /**
    * The minimum amount of time, in seconds, that you want CloudFront to cache the HTTP status code specified in ``ErrorCode``. When this time period has elapsed, CloudFront queries your origin to see whether the problem that caused the error has been resolved and the requested object is now available.
    *  For more information, see [Customizing Error Responses](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#error_caching_min_ttl CcDistribution#error_caching_min_ttl}
    */
    readonly errorCachingMinTtl?: number;
    /**
    * The HTTP status code for which you want to specify a custom error page and/or a caching duration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#error_code CcDistribution#error_code}
    */
    readonly errorCode?: number;
    /**
    * The HTTP status code that you want CloudFront to return to the viewer along with the custom error page. There are a variety of reasons that you might want CloudFront to return a status code different from the status code that your origin returned to CloudFront, for example:
    *   +  Some Internet devices (some firewalls and corporate proxies, for example) intercept HTTP 4xx and 5xx and prevent the response from being returned to the viewer. If you substitute ``200``, the response typically won't be intercepted.
    *   +  If you don't care about distinguishing among different client errors or server errors, you can specify ``400`` or ``500`` as the ``ResponseCode`` for all 4xx or 5xx errors.
    *   +  You might want to return a ``200`` status code (OK) and static website so your customers don't know that your website is down.
    *   
    *  If you specify a value for ``ResponseCode``, you must also specify a value for ``ResponsePagePath``.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#response_code CcDistribution#response_code}
    */
    readonly responseCode?: number;
    /**
    * The path to the custom error page that you want CloudFront to return to a viewer when your origin returns the HTTP status code specified by ``ErrorCode``, for example, ``/4xx-errors/403-forbidden.html``. If you want to store your objects and your custom error pages in different locations, your distribution must include a cache behavior for which the following is true:
    *   +  The value of ``PathPattern`` matches the path to your custom error messages. For example, suppose you saved custom error pages for 4xx errors in an Amazon S3 bucket in a directory named ``/4xx-errors``. Your distribution must include a cache behavior for which the path pattern routes requests for your custom error pages to that location, for example, ``/4xx-errors/*``.
    *   +  The value of ``TargetOriginId`` specifies the value of the ``ID`` element for the origin that contains your custom error pages.
    *   
    *  If you specify a value for ``ResponsePagePath``, you must also specify a value for ``ResponseCode``.
    *  We recommend that you store custom error pages in an Amazon S3 bucket. If you store custom error pages on an HTTP server and the server starts to return 5xx errors, CloudFront can't get the files that you want to return to viewers because the origin server is unavailable.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#response_page_path CcDistribution#response_page_path}
    */
    readonly responsePagePath?: string;
}
export class CustomErrorResponsePropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): CustomErrorResponseProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._errorCachingMinTtl !== undefined) {
            hasAnyValues = true;
            internalValueResult.errorCachingMinTtl = this._errorCachingMinTtl;
        }
        if (this._errorCode !== undefined) {
            hasAnyValues = true;
            internalValueResult.errorCode = this._errorCode;
        }
        if (this._responseCode !== undefined) {
            hasAnyValues = true;
            internalValueResult.responseCode = this._responseCode;
        }
        if (this._responsePagePath !== undefined) {
            hasAnyValues = true;
            internalValueResult.responsePagePath = this._responsePagePath;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CustomErrorResponseProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._errorCachingMinTtl = undefined;
            this._errorCode = undefined;
            this._responseCode = undefined;
            this._responsePagePath = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._errorCachingMinTtl = value.errorCachingMinTtl;
            this._errorCode = value.errorCode;
            this._responseCode = value.responseCode;
            this._responsePagePath = value.responsePagePath;
        }
    }

    // error_caching_min_ttl - computed: true, optional: true, required: false
    private _errorCachingMinTtl?: number; 
    public get errorCachingMinTtl() {
        return this.getNumberAttribute('error_caching_min_ttl');
    }
    public set errorCachingMinTtl(value: number) {
        this._errorCachingMinTtl = value;
    }
    public resetErrorCachingMinTtl() {
        this._errorCachingMinTtl = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get errorCachingMinTtlInput() {
        return this._errorCachingMinTtl;
    }

    // error_code - computed: true, optional: true, required: false
    private _errorCode?: number; 
    public get errorCode() {
        return this.getNumberAttribute('error_code');
    }
    public set errorCode(value: number) {
        this._errorCode = value;
    }
    public resetErrorCode() {
        this._errorCode = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get errorCodeInput() {
        return this._errorCode;
    }

    // response_code - computed: true, optional: true, required: false
    private _responseCode?: number; 
    public get responseCode() {
        return this.getNumberAttribute('response_code');
    }
    public set responseCode(value: number) {
        this._responseCode = value;
    }
    public resetResponseCode() {
        this._responseCode = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get responseCodeInput() {
        return this._responseCode;
    }

    // response_page_path - computed: true, optional: true, required: false
    private _responsePagePath?: string; 
    public get responsePagePath() {
        return this.getStringAttribute('response_page_path');
    }
    public set responsePagePath(value: string) {
        this._responsePagePath = value;
    }
    public resetResponsePagePath() {
        this._responsePagePath = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get responsePagePathInput() {
        return this._responsePagePath;
    }
}

export class CustomErrorResponsePropertyList extends cdktn.ComplexList {
    public internalValue? : CustomErrorResponseProperty[] | cdktn.IResolvable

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
    public get(index: number): CustomErrorResponsePropertyOutputReference {
        return new CustomErrorResponsePropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface LegacyCustomOriginProperty {
    /**
    * The domain name assigned to your CF distribution.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#dns_name CcDistribution#dns_name}
    */
    readonly dnsName?: string;
    /**
    * The HTTP port that CF uses to connect to the origin. Specify the HTTP port that the origin listens on.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#http_port CcDistribution#http_port}
    */
    readonly httpPort?: number;
    /**
    * The HTTPS port that CF uses to connect to the origin. Specify the HTTPS port that the origin listens on.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#https_port CcDistribution#https_port}
    */
    readonly httpsPort?: number;
    /**
    * Specifies the protocol (HTTP or HTTPS) that CF uses to connect to the origin.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_protocol_policy CcDistribution#origin_protocol_policy}
    */
    readonly originProtocolPolicy?: string;
    /**
    * The minimum SSL/TLS protocol version that CF uses when communicating with your origin server over HTTPs.
    *  For more information, see [Minimum Origin SSL Protocol](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginSSLProtocols) in the *Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_ssl_protocols CcDistribution#origin_ssl_protocols}
    */
    readonly originSslProtocols?: string[];
}
export class LegacyCustomOriginPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): LegacyCustomOriginProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._dnsName !== undefined) {
            hasAnyValues = true;
            internalValueResult.dnsName = this._dnsName;
        }
        if (this._httpPort !== undefined) {
            hasAnyValues = true;
            internalValueResult.httpPort = this._httpPort;
        }
        if (this._httpsPort !== undefined) {
            hasAnyValues = true;
            internalValueResult.httpsPort = this._httpsPort;
        }
        if (this._originProtocolPolicy !== undefined) {
            hasAnyValues = true;
            internalValueResult.originProtocolPolicy = this._originProtocolPolicy;
        }
        if (this._originSslProtocols !== undefined) {
            hasAnyValues = true;
            internalValueResult.originSslProtocols = this._originSslProtocols;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: LegacyCustomOriginProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._dnsName = undefined;
            this._httpPort = undefined;
            this._httpsPort = undefined;
            this._originProtocolPolicy = undefined;
            this._originSslProtocols = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._dnsName = value.dnsName;
            this._httpPort = value.httpPort;
            this._httpsPort = value.httpsPort;
            this._originProtocolPolicy = value.originProtocolPolicy;
            this._originSslProtocols = value.originSslProtocols;
        }
    }

    // dns_name - computed: true, optional: true, required: false
    private _dnsName?: string; 
    public get dnsName() {
        return this.getStringAttribute('dns_name');
    }
    public set dnsName(value: string) {
        this._dnsName = value;
    }
    public resetDnsName() {
        this._dnsName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dnsNameInput() {
        return this._dnsName;
    }

    // http_port - computed: true, optional: true, required: false
    private _httpPort?: number; 
    public get httpPort() {
        return this.getNumberAttribute('http_port');
    }
    public set httpPort(value: number) {
        this._httpPort = value;
    }
    public resetHttpPort() {
        this._httpPort = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get httpPortInput() {
        return this._httpPort;
    }

    // https_port - computed: true, optional: true, required: false
    private _httpsPort?: number; 
    public get httpsPort() {
        return this.getNumberAttribute('https_port');
    }
    public set httpsPort(value: number) {
        this._httpsPort = value;
    }
    public resetHttpsPort() {
        this._httpsPort = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get httpsPortInput() {
        return this._httpsPort;
    }

    // origin_protocol_policy - computed: true, optional: true, required: false
    private _originProtocolPolicy?: string; 
    public get originProtocolPolicy() {
        return this.getStringAttribute('origin_protocol_policy');
    }
    public set originProtocolPolicy(value: string) {
        this._originProtocolPolicy = value;
    }
    public resetOriginProtocolPolicy() {
        this._originProtocolPolicy = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originProtocolPolicyInput() {
        return this._originProtocolPolicy;
    }

    // origin_ssl_protocols - computed: true, optional: true, required: false
    private _originSslProtocols?: string[]; 
    public get originSslProtocols() {
        return this.getListAttribute('origin_ssl_protocols');
    }
    public set originSslProtocols(value: string[]) {
        this._originSslProtocols = value;
    }
    public resetOriginSslProtocols() {
        this._originSslProtocols = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originSslProtocolsInput() {
        return this._originSslProtocols;
    }
}
export interface DistributionConfigDefaultCacheBehaviorForwardedValuesCookiesProperty {
    /**
    * This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.
    *  If you want to include cookies in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.
    *  If you want to send cookies to the origin but not include them in the cache key, use origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.
    *  Specifies which cookies to forward to the origin for this cache behavior: all, none, or the list of cookies specified in the ``WhitelistedNames`` complex type.
    *  Amazon S3 doesn't process cookies. When the cache behavior is forwarding requests to an Amazon S3 origin, specify none for the ``Forward`` element.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#forward CcDistribution#forward}
    */
    readonly forward?: string;
    /**
    * This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.
    *  If you want to include cookies in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.
    *  If you want to send cookies to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.
    *  Required if you specify ``whitelist`` for the value of ``Forward``. A complex type that specifies how many different cookies you want CloudFront to forward to the origin for this cache behavior and, if you want to forward selected cookies, the names of those cookies.
    *  If you specify ``all`` or ``none`` for the value of ``Forward``, omit ``WhitelistedNames``. If you change the value of ``Forward`` from ``whitelist`` to ``all`` or ``none`` and you don't delete the ``WhitelistedNames`` element and its child elements, CloudFront deletes them automatically.
    *  For the current limit on the number of cookie names that you can whitelist for each cache behavior, see [CloudFront Limits](https://docs.aws.amazon.com/general/latest/gr/xrefaws_service_limits.html#limits_cloudfront) in the *General Reference*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#whitelisted_names CcDistribution#whitelisted_names}
    */
    readonly whitelistedNames?: string[];
}
export class DistributionConfigDefaultCacheBehaviorForwardedValuesCookiesPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DistributionConfigDefaultCacheBehaviorForwardedValuesCookiesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._forward !== undefined) {
            hasAnyValues = true;
            internalValueResult.forward = this._forward;
        }
        if (this._whitelistedNames !== undefined) {
            hasAnyValues = true;
            internalValueResult.whitelistedNames = this._whitelistedNames;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DistributionConfigDefaultCacheBehaviorForwardedValuesCookiesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._forward = undefined;
            this._whitelistedNames = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._forward = value.forward;
            this._whitelistedNames = value.whitelistedNames;
        }
    }

    // forward - computed: true, optional: true, required: false
    private _forward?: string; 
    public get forward() {
        return this.getStringAttribute('forward');
    }
    public set forward(value: string) {
        this._forward = value;
    }
    public resetForward() {
        this._forward = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get forwardInput() {
        return this._forward;
    }

    // whitelisted_names - computed: true, optional: true, required: false
    private _whitelistedNames?: string[]; 
    public get whitelistedNames() {
        return this.getListAttribute('whitelisted_names');
    }
    public set whitelistedNames(value: string[]) {
        this._whitelistedNames = value;
    }
    public resetWhitelistedNames() {
        this._whitelistedNames = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get whitelistedNamesInput() {
        return this._whitelistedNames;
    }
}
export interface DistributionConfigDefaultCacheBehaviorForwardedValuesProperty {
    /**
    * This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.
    *  If you want to include cookies in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.
    *  If you want to send cookies to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.
    *  A complex type that specifies whether you want CloudFront to forward cookies to the origin and, if so, which ones. For more information about forwarding cookies to the origin, see [How CloudFront Forwards, Caches, and Logs Cookies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Cookies.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#cookies CcDistribution#cookies}
    */
    readonly cookies?: DistributionConfigDefaultCacheBehaviorForwardedValuesCookiesProperty;
    /**
    * This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.
    *  If you want to include headers in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.
    *  If you want to send headers to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.
    *  A complex type that specifies the ``Headers``, if any, that you want CloudFront to forward to the origin for this cache behavior (whitelisted headers). For the headers that you specify, CloudFront also caches separate versions of a specified object that is based on the header values in viewer requests.
    *  For more information, see [Caching Content Based on Request Headers](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/header-caching.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#headers CcDistribution#headers}
    */
    readonly headers?: string[];
    /**
    * This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.
    *  If you want to include query strings in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.
    *  If you want to send query strings to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.
    *  Indicates whether you want CloudFront to forward query strings to the origin that is associated with this cache behavior and cache based on the query string parameters. CloudFront behavior depends on the value of ``QueryString`` and on the values that you specify for ``QueryStringCacheKeys``, if any:
    *  If you specify true for ``QueryString`` and you don't specify any values for ``QueryStringCacheKeys``, CloudFront forwards all query string parameters to the origin and caches based on all query string parameters. Depending on how many query string parameters and values you have, this can adversely affect performance because CloudFront must forward more requests to the origin.
    *  If you specify true for ``QueryString`` and you specify one or more values for ``QueryStringCacheKeys``, CloudFront forwards all query string parameters to the origin, but it only caches based on the query string parameters that you specify.
    *  If you specify false for ``QueryString``, CloudFront doesn't forward any query string parameters to the origin, and doesn't cache based on query string parameters.
    *  For more information, see [Configuring CloudFront to Cache Based on Query String Parameters](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/QueryStringParameters.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#query_string CcDistribution#query_string}
    */
    readonly queryString?: boolean | cdktn.IResolvable;
    /**
    * This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.
    *  If you want to include query strings in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.
    *  If you want to send query strings to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.
    *  A complex type that contains information about the query string parameters that you want CloudFront to use for caching for this cache behavior.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#query_string_cache_keys CcDistribution#query_string_cache_keys}
    */
    readonly queryStringCacheKeys?: string[];
}
export class DistributionConfigDefaultCacheBehaviorForwardedValuesPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DistributionConfigDefaultCacheBehaviorForwardedValuesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._cookies?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.cookies = this._cookies?.internalValue;
        }
        if (this._headers !== undefined) {
            hasAnyValues = true;
            internalValueResult.headers = this._headers;
        }
        if (this._queryString !== undefined) {
            hasAnyValues = true;
            internalValueResult.queryString = this._queryString;
        }
        if (this._queryStringCacheKeys !== undefined) {
            hasAnyValues = true;
            internalValueResult.queryStringCacheKeys = this._queryStringCacheKeys;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DistributionConfigDefaultCacheBehaviorForwardedValuesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._cookies.internalValue = undefined;
            this._headers = undefined;
            this._queryString = undefined;
            this._queryStringCacheKeys = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._cookies.internalValue = value.cookies;
            this._headers = value.headers;
            this._queryString = value.queryString;
            this._queryStringCacheKeys = value.queryStringCacheKeys;
        }
    }

    // cookies - computed: true, optional: true, required: false
    private _cookies = new DistributionConfigDefaultCacheBehaviorForwardedValuesCookiesPropertyOutputReference(this, "cookies");
    public get cookies() {
        return this._cookies;
    }
    public putCookies(value: DistributionConfigDefaultCacheBehaviorForwardedValuesCookiesProperty) {
        this._cookies.internalValue = value;
    }
    public resetCookies() {
        this._cookies.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cookiesInput() {
        return this._cookies.internalValue;
    }

    // headers - computed: true, optional: true, required: false
    private _headers?: string[]; 
    public get headers() {
        return this.getListAttribute('headers');
    }
    public set headers(value: string[]) {
        this._headers = value;
    }
    public resetHeaders() {
        this._headers = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get headersInput() {
        return this._headers;
    }

    // query_string - computed: true, optional: true, required: false
    private _queryString?: boolean | cdktn.IResolvable; 
    public get queryString() {
        return this.getBooleanAttribute('query_string');
    }
    public set queryString(value: boolean | cdktn.IResolvable) {
        this._queryString = value;
    }
    public resetQueryString() {
        this._queryString = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get queryStringInput() {
        return this._queryString;
    }

    // query_string_cache_keys - computed: true, optional: true, required: false
    private _queryStringCacheKeys?: string[]; 
    public get queryStringCacheKeys() {
        return this.getListAttribute('query_string_cache_keys');
    }
    public set queryStringCacheKeys(value: string[]) {
        this._queryStringCacheKeys = value;
    }
    public resetQueryStringCacheKeys() {
        this._queryStringCacheKeys = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get queryStringCacheKeysInput() {
        return this._queryStringCacheKeys;
    }
}
export interface FunctionAssociationsProperty {
    /**
    * The event type of the function, either ``viewer-request`` or ``viewer-response``. You cannot use origin-facing event types (``origin-request`` and ``origin-response``) with a CloudFront function.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#event_type CcDistribution#event_type}
    */
    readonly eventType?: string;
    /**
    * The Amazon Resource Name (ARN) of the function.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#function_arn CcDistribution#function_arn}
    */
    readonly functionArn?: string;
}
export class FunctionAssociationsPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): FunctionAssociationsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._eventType !== undefined) {
            hasAnyValues = true;
            internalValueResult.eventType = this._eventType;
        }
        if (this._functionArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.functionArn = this._functionArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: FunctionAssociationsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._eventType = undefined;
            this._functionArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._eventType = value.eventType;
            this._functionArn = value.functionArn;
        }
    }

    // event_type - computed: true, optional: true, required: false
    private _eventType?: string; 
    public get eventType() {
        return this.getStringAttribute('event_type');
    }
    public set eventType(value: string) {
        this._eventType = value;
    }
    public resetEventType() {
        this._eventType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get eventTypeInput() {
        return this._eventType;
    }

    // function_arn - computed: true, optional: true, required: false
    private _functionArn?: string; 
    public get functionArn() {
        return this.getStringAttribute('function_arn');
    }
    public set functionArn(value: string) {
        this._functionArn = value;
    }
    public resetFunctionArn() {
        this._functionArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get functionArnInput() {
        return this._functionArn;
    }
}

export class FunctionAssociationsPropertyList extends cdktn.ComplexList {
    public internalValue? : FunctionAssociationsProperty[] | cdktn.IResolvable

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
    public get(index: number): FunctionAssociationsPropertyOutputReference {
        return new FunctionAssociationsPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface DistributionConfigDefaultCacheBehaviorGrpcConfigProperty {
    /**
    * Enables your CloudFront distribution to receive gRPC requests and to proxy them directly to your origins.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#enabled CcDistribution#enabled}
    */
    readonly enabled?: boolean | cdktn.IResolvable;
}
export class DistributionConfigDefaultCacheBehaviorGrpcConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DistributionConfigDefaultCacheBehaviorGrpcConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._enabled !== undefined) {
            hasAnyValues = true;
            internalValueResult.enabled = this._enabled;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DistributionConfigDefaultCacheBehaviorGrpcConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._enabled = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._enabled = value.enabled;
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
}
export interface LambdaFunctionAssociationsProperty {
    /**
    * Specifies the event type that triggers a Lambda@Edge function invocation. You can specify the following values:
    *   +  ``viewer-request``: The function executes when CloudFront receives a request from a viewer and before it checks to see whether the requested object is in the edge cache.
    *   +  ``origin-request``: The function executes only when CloudFront sends a request to your origin. When the requested object is in the edge cache, the function doesn't execute.
    *   +  ``origin-response``: The function executes after CloudFront receives a response from the origin and before it caches the object in the response. When the requested object is in the edge cache, the function doesn't execute.
    *   +  ``viewer-response``: The function executes before CloudFront returns the requested object to the viewer. The function executes regardless of whether the object was already in the edge cache.
    *  If the origin returns an HTTP status code other than HTTP 200 (OK), the function doesn't execute.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#event_type CcDistribution#event_type}
    */
    readonly eventType?: string;
    /**
    * A flag that allows a Lambda@Edge function to have read access to the body content. For more information, see [Accessing the Request Body by Choosing the Include Body Option](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/lambda-include-body-access.html) in the Amazon CloudFront Developer Guide.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#include_body CcDistribution#include_body}
    */
    readonly includeBody?: boolean | cdktn.IResolvable;
    /**
    * The ARN of the Lambda@Edge function. You must specify the ARN of a function version; you can't specify an alias or $LATEST.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#lambda_function_arn CcDistribution#lambda_function_arn}
    */
    readonly lambdaFunctionArn?: string;
}
export class LambdaFunctionAssociationsPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): LambdaFunctionAssociationsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._eventType !== undefined) {
            hasAnyValues = true;
            internalValueResult.eventType = this._eventType;
        }
        if (this._includeBody !== undefined) {
            hasAnyValues = true;
            internalValueResult.includeBody = this._includeBody;
        }
        if (this._lambdaFunctionArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.lambdaFunctionArn = this._lambdaFunctionArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: LambdaFunctionAssociationsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._eventType = undefined;
            this._includeBody = undefined;
            this._lambdaFunctionArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._eventType = value.eventType;
            this._includeBody = value.includeBody;
            this._lambdaFunctionArn = value.lambdaFunctionArn;
        }
    }

    // event_type - computed: true, optional: true, required: false
    private _eventType?: string; 
    public get eventType() {
        return this.getStringAttribute('event_type');
    }
    public set eventType(value: string) {
        this._eventType = value;
    }
    public resetEventType() {
        this._eventType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get eventTypeInput() {
        return this._eventType;
    }

    // include_body - computed: true, optional: true, required: false
    private _includeBody?: boolean | cdktn.IResolvable; 
    public get includeBody() {
        return this.getBooleanAttribute('include_body');
    }
    public set includeBody(value: boolean | cdktn.IResolvable) {
        this._includeBody = value;
    }
    public resetIncludeBody() {
        this._includeBody = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get includeBodyInput() {
        return this._includeBody;
    }

    // lambda_function_arn - computed: true, optional: true, required: false
    private _lambdaFunctionArn?: string; 
    public get lambdaFunctionArn() {
        return this.getStringAttribute('lambda_function_arn');
    }
    public set lambdaFunctionArn(value: string) {
        this._lambdaFunctionArn = value;
    }
    public resetLambdaFunctionArn() {
        this._lambdaFunctionArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lambdaFunctionArnInput() {
        return this._lambdaFunctionArn;
    }
}

export class LambdaFunctionAssociationsPropertyList extends cdktn.ComplexList {
    public internalValue? : LambdaFunctionAssociationsProperty[] | cdktn.IResolvable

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
    public get(index: number): LambdaFunctionAssociationsPropertyOutputReference {
        return new LambdaFunctionAssociationsPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface DefaultCacheBehaviorProperty {
    /**
    * A complex type that controls which HTTP methods CloudFront processes and forwards to your Amazon S3 bucket or your custom origin. There are three choices:
    *   +  CloudFront forwards only ``GET`` and ``HEAD`` requests.
    *   +  CloudFront forwards only ``GET``, ``HEAD``, and ``OPTIONS`` requests.
    *   +  CloudFront forwards ``GET, HEAD, OPTIONS, PUT, PATCH, POST``, and ``DELETE`` requests.
    *   
    *  If you pick the third choice, you may need to restrict access to your Amazon S3 bucket or to your custom origin so users can't perform operations that you don't want them to. For example, you might not want users to have permissions to delete objects from your origin.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#allowed_methods CcDistribution#allowed_methods}
    */
    readonly allowedMethods?: string[];
    /**
    * The unique identifier of the cache policy that is attached to the default cache behavior. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.
    *  A ``DefaultCacheBehavior`` must include either a ``CachePolicyId`` or ``ForwardedValues``. We recommend that you use a ``CachePolicyId``.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#cache_policy_id CcDistribution#cache_policy_id}
    */
    readonly cachePolicyId?: string;
    /**
    * A complex type that controls whether CloudFront caches the response to requests using the specified HTTP methods. There are two choices:
    *   +  CloudFront caches responses to ``GET`` and ``HEAD`` requests.
    *   +  CloudFront caches responses to ``GET``, ``HEAD``, and ``OPTIONS`` requests.
    *   
    *  If you pick the second choice for your Amazon S3 Origin, you may need to forward Access-Control-Request-Method, Access-Control-Request-Headers, and Origin headers for the responses to be cached correctly.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#cached_methods CcDistribution#cached_methods}
    */
    readonly cachedMethods?: string[];
    /**
    * Whether you want CloudFront to automatically compress certain files for this cache behavior. If so, specify ``true``; if not, specify ``false``. For more information, see [Serving Compressed Files](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/ServingCompressedFiles.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#compress CcDistribution#compress}
    */
    readonly compress?: boolean | cdktn.IResolvable;
    /**
    * This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.
    *   This field is deprecated. We recommend that you use the ``DefaultTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.
    *  The default amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin does not add HTTP headers such as ``Cache-Control max-age``, ``Cache-Control s-maxage``, and ``Expires`` to objects. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#default_ttl CcDistribution#default_ttl}
    */
    readonly defaultTtl?: number;
    /**
    * The value of ``ID`` for the field-level encryption configuration that you want CloudFront to use for encrypting specific fields of data for the default cache behavior.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#field_level_encryption_id CcDistribution#field_level_encryption_id}
    */
    readonly fieldLevelEncryptionId?: string;
    /**
    * This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field. For more information, see [Working with policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/working-with-policies.html) in the *Amazon CloudFront Developer Guide*.
    *  If you want to include values in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.
    *  If you want to send values to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) or [Using the managed origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html) in the *Amazon CloudFront Developer Guide*.
    *  A ``DefaultCacheBehavior`` must include either a ``CachePolicyId`` or ``ForwardedValues``. We recommend that you use a ``CachePolicyId``.
    *  A complex type that specifies how CloudFront handles query strings, cookies, and HTTP headers.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#forwarded_values CcDistribution#forwarded_values}
    */
    readonly forwardedValues?: DistributionConfigDefaultCacheBehaviorForwardedValuesProperty;
    /**
    * A list of CloudFront functions that are associated with this cache behavior. Your functions must be published to the ``LIVE`` stage to associate them with a cache behavior.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#function_associations CcDistribution#function_associations}
    */
    readonly functionAssociations?: FunctionAssociationsProperty[] | cdktn.IResolvable;
    /**
    * The gRPC configuration for your cache behavior.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#grpc_config CcDistribution#grpc_config}
    */
    readonly grpcConfig?: DistributionConfigDefaultCacheBehaviorGrpcConfigProperty;
    /**
    * A complex type that contains zero or more Lambda@Edge function associations for a cache behavior.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#lambda_function_associations CcDistribution#lambda_function_associations}
    */
    readonly lambdaFunctionAssociations?: LambdaFunctionAssociationsProperty[] | cdktn.IResolvable;
    /**
    * This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.
    *   This field is deprecated. We recommend that you use the ``MaxTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.
    *  The maximum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin adds HTTP headers such as ``Cache-Control max-age``, ``Cache-Control s-maxage``, and ``Expires`` to objects. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#max_ttl CcDistribution#max_ttl}
    */
    readonly maxTtl?: number;
    /**
    * This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.
    *   This field is deprecated. We recommend that you use the ``MinTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.
    *  The minimum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.
    *  You must specify ``0`` for ``MinTTL`` if you configure CloudFront to forward all headers to your origin (under ``Headers``, if you specify ``1`` for ``Quantity`` and ``*`` for ``Name``).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#min_ttl CcDistribution#min_ttl}
    */
    readonly minTtl?: number;
    /**
    * The unique identifier of the origin request policy that is attached to the default cache behavior. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) or [Using the managed origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_request_policy_id CcDistribution#origin_request_policy_id}
    */
    readonly originRequestPolicyId?: string;
    /**
    * The Amazon Resource Name (ARN) of the real-time log configuration that is attached to this cache behavior. For more information, see [Real-time logs](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#realtime_log_config_arn CcDistribution#realtime_log_config_arn}
    */
    readonly realtimeLogConfigArn?: string;
    /**
    * The identifier for a response headers policy.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#response_headers_policy_id CcDistribution#response_headers_policy_id}
    */
    readonly responseHeadersPolicyId?: string;
    /**
    * This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.
    *   Indicates whether you want to distribute media files in the Microsoft Smooth Streaming format using the origin that is associated with this cache behavior. If so, specify ``true``; if not, specify ``false``. If you specify ``true`` for ``SmoothStreaming``, you can still distribute other content using this cache behavior if the content matches the value of ``PathPattern``.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#smooth_streaming CcDistribution#smooth_streaming}
    */
    readonly smoothStreaming?: boolean | cdktn.IResolvable;
    /**
    * The value of ``ID`` for the origin that you want CloudFront to route requests to when they use the default cache behavior.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#target_origin_id CcDistribution#target_origin_id}
    */
    readonly targetOriginId: string;
    /**
    * A list of key groups that CloudFront can use to validate signed URLs or signed cookies.
    *  When a cache behavior contains trusted key groups, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with a private key whose corresponding public key is in the key group. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see [Serving private content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#trusted_key_groups CcDistribution#trusted_key_groups}
    */
    readonly trustedKeyGroups?: string[];
    /**
    * We recommend using ``TrustedKeyGroups`` instead of ``TrustedSigners``.
    *    This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.
    *   A list of AWS-account IDs whose public keys CloudFront can use to validate signed URLs or signed cookies.
    *  When a cache behavior contains trusted signers, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with the private key of a CloudFront key pair in a trusted signer's AWS-account. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see [Serving private content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#trusted_signers CcDistribution#trusted_signers}
    */
    readonly trustedSigners?: string[];
    /**
    * The protocol that viewers can use to access the files in the origin specified by ``TargetOriginId`` when a request matches the path pattern in ``PathPattern``. You can specify the following options:
    *   +  ``allow-all``: Viewers can use HTTP or HTTPS.
    *   +  ``redirect-to-https``: If a viewer submits an HTTP request, CloudFront returns an HTTP status code of 301 (Moved Permanently) to the viewer along with the HTTPS URL. The viewer then resubmits the request using the new URL.
    *   +  ``https-only``: If a viewer sends an HTTP request, CloudFront returns an HTTP status code of 403 (Forbidden).
    *   
    *  For more information about requiring the HTTPS protocol, see [Requiring HTTPS Between Viewers and CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html) in the *Amazon CloudFront Developer Guide*.
    *   The only way to guarantee that viewers retrieve an object that was fetched from the origin using HTTPS is never to use any other protocol to fetch the object. If you have recently changed from HTTP to HTTPS, we recommend that you clear your objects' cache because cached objects are protocol agnostic. That means that an edge location will return an object from the cache regardless of whether the current request protocol matches the protocol used previously. For more information, see [Managing Cache Expiration](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#viewer_protocol_policy CcDistribution#viewer_protocol_policy}
    */
    readonly viewerProtocolPolicy: string;
}
export class DefaultCacheBehaviorPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DefaultCacheBehaviorProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._allowedMethods !== undefined) {
            hasAnyValues = true;
            internalValueResult.allowedMethods = this._allowedMethods;
        }
        if (this._cachePolicyId !== undefined) {
            hasAnyValues = true;
            internalValueResult.cachePolicyId = this._cachePolicyId;
        }
        if (this._cachedMethods !== undefined) {
            hasAnyValues = true;
            internalValueResult.cachedMethods = this._cachedMethods;
        }
        if (this._compress !== undefined) {
            hasAnyValues = true;
            internalValueResult.compress = this._compress;
        }
        if (this._defaultTtl !== undefined) {
            hasAnyValues = true;
            internalValueResult.defaultTtl = this._defaultTtl;
        }
        if (this._fieldLevelEncryptionId !== undefined) {
            hasAnyValues = true;
            internalValueResult.fieldLevelEncryptionId = this._fieldLevelEncryptionId;
        }
        if (this._forwardedValues?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.forwardedValues = this._forwardedValues?.internalValue;
        }
        if (this._functionAssociations?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.functionAssociations = this._functionAssociations?.internalValue;
        }
        if (this._grpcConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.grpcConfig = this._grpcConfig?.internalValue;
        }
        if (this._lambdaFunctionAssociations?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.lambdaFunctionAssociations = this._lambdaFunctionAssociations?.internalValue;
        }
        if (this._maxTtl !== undefined) {
            hasAnyValues = true;
            internalValueResult.maxTtl = this._maxTtl;
        }
        if (this._minTtl !== undefined) {
            hasAnyValues = true;
            internalValueResult.minTtl = this._minTtl;
        }
        if (this._originRequestPolicyId !== undefined) {
            hasAnyValues = true;
            internalValueResult.originRequestPolicyId = this._originRequestPolicyId;
        }
        if (this._realtimeLogConfigArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.realtimeLogConfigArn = this._realtimeLogConfigArn;
        }
        if (this._responseHeadersPolicyId !== undefined) {
            hasAnyValues = true;
            internalValueResult.responseHeadersPolicyId = this._responseHeadersPolicyId;
        }
        if (this._smoothStreaming !== undefined) {
            hasAnyValues = true;
            internalValueResult.smoothStreaming = this._smoothStreaming;
        }
        if (this._targetOriginId !== undefined) {
            hasAnyValues = true;
            internalValueResult.targetOriginId = this._targetOriginId;
        }
        if (this._trustedKeyGroups !== undefined) {
            hasAnyValues = true;
            internalValueResult.trustedKeyGroups = this._trustedKeyGroups;
        }
        if (this._trustedSigners !== undefined) {
            hasAnyValues = true;
            internalValueResult.trustedSigners = this._trustedSigners;
        }
        if (this._viewerProtocolPolicy !== undefined) {
            hasAnyValues = true;
            internalValueResult.viewerProtocolPolicy = this._viewerProtocolPolicy;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DefaultCacheBehaviorProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._allowedMethods = undefined;
            this._cachePolicyId = undefined;
            this._cachedMethods = undefined;
            this._compress = undefined;
            this._defaultTtl = undefined;
            this._fieldLevelEncryptionId = undefined;
            this._forwardedValues.internalValue = undefined;
            this._functionAssociations.internalValue = undefined;
            this._grpcConfig.internalValue = undefined;
            this._lambdaFunctionAssociations.internalValue = undefined;
            this._maxTtl = undefined;
            this._minTtl = undefined;
            this._originRequestPolicyId = undefined;
            this._realtimeLogConfigArn = undefined;
            this._responseHeadersPolicyId = undefined;
            this._smoothStreaming = undefined;
            this._targetOriginId = undefined;
            this._trustedKeyGroups = undefined;
            this._trustedSigners = undefined;
            this._viewerProtocolPolicy = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._allowedMethods = value.allowedMethods;
            this._cachePolicyId = value.cachePolicyId;
            this._cachedMethods = value.cachedMethods;
            this._compress = value.compress;
            this._defaultTtl = value.defaultTtl;
            this._fieldLevelEncryptionId = value.fieldLevelEncryptionId;
            this._forwardedValues.internalValue = value.forwardedValues;
            this._functionAssociations.internalValue = value.functionAssociations;
            this._grpcConfig.internalValue = value.grpcConfig;
            this._lambdaFunctionAssociations.internalValue = value.lambdaFunctionAssociations;
            this._maxTtl = value.maxTtl;
            this._minTtl = value.minTtl;
            this._originRequestPolicyId = value.originRequestPolicyId;
            this._realtimeLogConfigArn = value.realtimeLogConfigArn;
            this._responseHeadersPolicyId = value.responseHeadersPolicyId;
            this._smoothStreaming = value.smoothStreaming;
            this._targetOriginId = value.targetOriginId;
            this._trustedKeyGroups = value.trustedKeyGroups;
            this._trustedSigners = value.trustedSigners;
            this._viewerProtocolPolicy = value.viewerProtocolPolicy;
        }
    }

    // allowed_methods - computed: true, optional: true, required: false
    private _allowedMethods?: string[]; 
    public get allowedMethods() {
        return this.getListAttribute('allowed_methods');
    }
    public set allowedMethods(value: string[]) {
        this._allowedMethods = value;
    }
    public resetAllowedMethods() {
        this._allowedMethods = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get allowedMethodsInput() {
        return this._allowedMethods;
    }

    // cache_policy_id - computed: true, optional: true, required: false
    private _cachePolicyId?: string; 
    public get cachePolicyId() {
        return this.getStringAttribute('cache_policy_id');
    }
    public set cachePolicyId(value: string) {
        this._cachePolicyId = value;
    }
    public resetCachePolicyId() {
        this._cachePolicyId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cachePolicyIdInput() {
        return this._cachePolicyId;
    }

    // cached_methods - computed: true, optional: true, required: false
    private _cachedMethods?: string[]; 
    public get cachedMethods() {
        return this.getListAttribute('cached_methods');
    }
    public set cachedMethods(value: string[]) {
        this._cachedMethods = value;
    }
    public resetCachedMethods() {
        this._cachedMethods = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cachedMethodsInput() {
        return this._cachedMethods;
    }

    // compress - computed: true, optional: true, required: false
    private _compress?: boolean | cdktn.IResolvable; 
    public get compress() {
        return this.getBooleanAttribute('compress');
    }
    public set compress(value: boolean | cdktn.IResolvable) {
        this._compress = value;
    }
    public resetCompress() {
        this._compress = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get compressInput() {
        return this._compress;
    }

    // default_ttl - computed: true, optional: true, required: false
    private _defaultTtl?: number; 
    public get defaultTtl() {
        return this.getNumberAttribute('default_ttl');
    }
    public set defaultTtl(value: number) {
        this._defaultTtl = value;
    }
    public resetDefaultTtl() {
        this._defaultTtl = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get defaultTtlInput() {
        return this._defaultTtl;
    }

    // field_level_encryption_id - computed: true, optional: true, required: false
    private _fieldLevelEncryptionId?: string; 
    public get fieldLevelEncryptionId() {
        return this.getStringAttribute('field_level_encryption_id');
    }
    public set fieldLevelEncryptionId(value: string) {
        this._fieldLevelEncryptionId = value;
    }
    public resetFieldLevelEncryptionId() {
        this._fieldLevelEncryptionId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get fieldLevelEncryptionIdInput() {
        return this._fieldLevelEncryptionId;
    }

    // forwarded_values - computed: true, optional: true, required: false
    private _forwardedValues = new DistributionConfigDefaultCacheBehaviorForwardedValuesPropertyOutputReference(this, "forwarded_values");
    public get forwardedValues() {
        return this._forwardedValues;
    }
    public putForwardedValues(value: DistributionConfigDefaultCacheBehaviorForwardedValuesProperty) {
        this._forwardedValues.internalValue = value;
    }
    public resetForwardedValues() {
        this._forwardedValues.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get forwardedValuesInput() {
        return this._forwardedValues.internalValue;
    }

    // function_associations - computed: true, optional: true, required: false
    private _functionAssociations = new FunctionAssociationsPropertyList(this, "function_associations", false);
    public get functionAssociations() {
        return this._functionAssociations;
    }
    public putFunctionAssociations(value: FunctionAssociationsProperty[] | cdktn.IResolvable) {
        this._functionAssociations.internalValue = value;
    }
    public resetFunctionAssociations() {
        this._functionAssociations.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get functionAssociationsInput() {
        return this._functionAssociations.internalValue;
    }

    // grpc_config - computed: true, optional: true, required: false
    private _grpcConfig = new DistributionConfigDefaultCacheBehaviorGrpcConfigPropertyOutputReference(this, "grpc_config");
    public get grpcConfig() {
        return this._grpcConfig;
    }
    public putGrpcConfig(value: DistributionConfigDefaultCacheBehaviorGrpcConfigProperty) {
        this._grpcConfig.internalValue = value;
    }
    public resetGrpcConfig() {
        this._grpcConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get grpcConfigInput() {
        return this._grpcConfig.internalValue;
    }

    // lambda_function_associations - computed: true, optional: true, required: false
    private _lambdaFunctionAssociations = new LambdaFunctionAssociationsPropertyList(this, "lambda_function_associations", false);
    public get lambdaFunctionAssociations() {
        return this._lambdaFunctionAssociations;
    }
    public putLambdaFunctionAssociations(value: LambdaFunctionAssociationsProperty[] | cdktn.IResolvable) {
        this._lambdaFunctionAssociations.internalValue = value;
    }
    public resetLambdaFunctionAssociations() {
        this._lambdaFunctionAssociations.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lambdaFunctionAssociationsInput() {
        return this._lambdaFunctionAssociations.internalValue;
    }

    // max_ttl - computed: true, optional: true, required: false
    private _maxTtl?: number; 
    public get maxTtl() {
        return this.getNumberAttribute('max_ttl');
    }
    public set maxTtl(value: number) {
        this._maxTtl = value;
    }
    public resetMaxTtl() {
        this._maxTtl = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get maxTtlInput() {
        return this._maxTtl;
    }

    // min_ttl - computed: true, optional: true, required: false
    private _minTtl?: number; 
    public get minTtl() {
        return this.getNumberAttribute('min_ttl');
    }
    public set minTtl(value: number) {
        this._minTtl = value;
    }
    public resetMinTtl() {
        this._minTtl = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get minTtlInput() {
        return this._minTtl;
    }

    // origin_request_policy_id - computed: true, optional: true, required: false
    private _originRequestPolicyId?: string; 
    public get originRequestPolicyId() {
        return this.getStringAttribute('origin_request_policy_id');
    }
    public set originRequestPolicyId(value: string) {
        this._originRequestPolicyId = value;
    }
    public resetOriginRequestPolicyId() {
        this._originRequestPolicyId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originRequestPolicyIdInput() {
        return this._originRequestPolicyId;
    }

    // realtime_log_config_arn - computed: true, optional: true, required: false
    private _realtimeLogConfigArn?: string; 
    public get realtimeLogConfigArn() {
        return this.getStringAttribute('realtime_log_config_arn');
    }
    public set realtimeLogConfigArn(value: string) {
        this._realtimeLogConfigArn = value;
    }
    public resetRealtimeLogConfigArn() {
        this._realtimeLogConfigArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get realtimeLogConfigArnInput() {
        return this._realtimeLogConfigArn;
    }

    // response_headers_policy_id - computed: true, optional: true, required: false
    private _responseHeadersPolicyId?: string; 
    public get responseHeadersPolicyId() {
        return this.getStringAttribute('response_headers_policy_id');
    }
    public set responseHeadersPolicyId(value: string) {
        this._responseHeadersPolicyId = value;
    }
    public resetResponseHeadersPolicyId() {
        this._responseHeadersPolicyId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get responseHeadersPolicyIdInput() {
        return this._responseHeadersPolicyId;
    }

    // smooth_streaming - computed: true, optional: true, required: false
    private _smoothStreaming?: boolean | cdktn.IResolvable; 
    public get smoothStreaming() {
        return this.getBooleanAttribute('smooth_streaming');
    }
    public set smoothStreaming(value: boolean | cdktn.IResolvable) {
        this._smoothStreaming = value;
    }
    public resetSmoothStreaming() {
        this._smoothStreaming = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get smoothStreamingInput() {
        return this._smoothStreaming;
    }

    // target_origin_id - computed: false, optional: false, required: true
    private _targetOriginId?: string; 
    public get targetOriginId() {
        return this.getStringAttribute('target_origin_id');
    }
    public set targetOriginId(value: string) {
        this._targetOriginId = value;
    }
    // Temporarily expose input value. Use with caution.
    public get targetOriginIdInput() {
        return this._targetOriginId;
    }

    // trusted_key_groups - computed: true, optional: true, required: false
    private _trustedKeyGroups?: string[]; 
    public get trustedKeyGroups() {
        return this.getListAttribute('trusted_key_groups');
    }
    public set trustedKeyGroups(value: string[]) {
        this._trustedKeyGroups = value;
    }
    public resetTrustedKeyGroups() {
        this._trustedKeyGroups = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get trustedKeyGroupsInput() {
        return this._trustedKeyGroups;
    }

    // trusted_signers - computed: true, optional: true, required: false
    private _trustedSigners?: string[]; 
    public get trustedSigners() {
        return this.getListAttribute('trusted_signers');
    }
    public set trustedSigners(value: string[]) {
        this._trustedSigners = value;
    }
    public resetTrustedSigners() {
        this._trustedSigners = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get trustedSignersInput() {
        return this._trustedSigners;
    }

    // viewer_protocol_policy - computed: false, optional: false, required: true
    private _viewerProtocolPolicy?: string; 
    public get viewerProtocolPolicy() {
        return this.getStringAttribute('viewer_protocol_policy');
    }
    public set viewerProtocolPolicy(value: string) {
        this._viewerProtocolPolicy = value;
    }
    // Temporarily expose input value. Use with caution.
    public get viewerProtocolPolicyInput() {
        return this._viewerProtocolPolicy;
    }
}
export interface LoggingProperty {
    /**
    * The Amazon S3 bucket to store the access logs in, for example, ``amzn-s3-demo-bucket.s3.amazonaws.com``.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#bucket CcDistribution#bucket}
    */
    readonly bucket?: string;
    /**
    * Specifies whether you want CloudFront to include cookies in access logs, specify ``true`` for ``IncludeCookies``. If you choose to include cookies in logs, CloudFront logs all cookies regardless of how you configure the cache behaviors for this distribution. If you don't want to include cookies when you create a distribution or if you want to disable include cookies for an existing distribution, specify ``false`` for ``IncludeCookies``.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#include_cookies CcDistribution#include_cookies}
    */
    readonly includeCookies?: boolean | cdktn.IResolvable;
    /**
    * An optional string that you want CloudFront to prefix to the access log ``filenames`` for this distribution, for example, ``myprefix/``. If you want to enable logging, but you don't want to specify a prefix, you still must include an empty ``Prefix`` element in the ``Logging`` element.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#prefix CcDistribution#prefix}
    */
    readonly prefix?: string;
}
export class LoggingPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): LoggingProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._bucket !== undefined) {
            hasAnyValues = true;
            internalValueResult.bucket = this._bucket;
        }
        if (this._includeCookies !== undefined) {
            hasAnyValues = true;
            internalValueResult.includeCookies = this._includeCookies;
        }
        if (this._prefix !== undefined) {
            hasAnyValues = true;
            internalValueResult.prefix = this._prefix;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: LoggingProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._bucket = undefined;
            this._includeCookies = undefined;
            this._prefix = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._bucket = value.bucket;
            this._includeCookies = value.includeCookies;
            this._prefix = value.prefix;
        }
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

    // include_cookies - computed: true, optional: true, required: false
    private _includeCookies?: boolean | cdktn.IResolvable; 
    public get includeCookies() {
        return this.getBooleanAttribute('include_cookies');
    }
    public set includeCookies(value: boolean | cdktn.IResolvable) {
        this._includeCookies = value;
    }
    public resetIncludeCookies() {
        this._includeCookies = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get includeCookiesInput() {
        return this._includeCookies;
    }

    // prefix - computed: true, optional: true, required: false
    private _prefix?: string; 
    public get prefix() {
        return this.getStringAttribute('prefix');
    }
    public set prefix(value: string) {
        this._prefix = value;
    }
    public resetPrefix() {
        this._prefix = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get prefixInput() {
        return this._prefix;
    }
}
export interface StatusCodesProperty {
    /**
    * The items (status codes) for an origin group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#items CcDistribution#items}
    */
    readonly items?: number[];
    /**
    * The number of status codes.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#quantity CcDistribution#quantity}
    */
    readonly quantity?: number;
}
export class StatusCodesPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): StatusCodesProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._items !== undefined) {
            hasAnyValues = true;
            internalValueResult.items = this._items;
        }
        if (this._quantity !== undefined) {
            hasAnyValues = true;
            internalValueResult.quantity = this._quantity;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: StatusCodesProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._items = undefined;
            this._quantity = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._items = value.items;
            this._quantity = value.quantity;
        }
    }

    // items - computed: true, optional: true, required: false
    private _items?: number[]; 
    public get items() {
        return this.getNumberListAttribute('items');
    }
    public set items(value: number[]) {
        this._items = value;
    }
    public resetItems() {
        this._items = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get itemsInput() {
        return this._items;
    }

    // quantity - computed: true, optional: true, required: false
    private _quantity?: number; 
    public get quantity() {
        return this.getNumberAttribute('quantity');
    }
    public set quantity(value: number) {
        this._quantity = value;
    }
    public resetQuantity() {
        this._quantity = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get quantityInput() {
        return this._quantity;
    }
}
export interface OriginGroupFailoverCriteriaProperty {
    /**
    * The status codes that, when returned from the primary origin, will trigger CloudFront to failover to the second origin.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#status_codes CcDistribution#status_codes}
    */
    readonly statusCodes?: StatusCodesProperty;
}
export class OriginGroupFailoverCriteriaPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): OriginGroupFailoverCriteriaProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._statusCodes?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.statusCodes = this._statusCodes?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: OriginGroupFailoverCriteriaProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._statusCodes.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._statusCodes.internalValue = value.statusCodes;
        }
    }

    // status_codes - computed: true, optional: true, required: false
    private _statusCodes = new StatusCodesPropertyOutputReference(this, "status_codes");
    public get statusCodes() {
        return this._statusCodes;
    }
    public putStatusCodes(value: StatusCodesProperty) {
        this._statusCodes.internalValue = value;
    }
    public resetStatusCodes() {
        this._statusCodes.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get statusCodesInput() {
        return this._statusCodes.internalValue;
    }
}
export interface OriginGroupMemberProperty {
    /**
    * The ID for an origin in an origin group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_id CcDistribution#origin_id}
    */
    readonly originId?: string;
}
export class OriginGroupMemberPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): OriginGroupMemberProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._originId !== undefined) {
            hasAnyValues = true;
            internalValueResult.originId = this._originId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: OriginGroupMemberProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._originId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._originId = value.originId;
        }
    }

    // origin_id - computed: true, optional: true, required: false
    private _originId?: string; 
    public get originId() {
        return this.getStringAttribute('origin_id');
    }
    public set originId(value: string) {
        this._originId = value;
    }
    public resetOriginId() {
        this._originId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originIdInput() {
        return this._originId;
    }
}

export class OriginGroupMemberPropertyList extends cdktn.ComplexList {
    public internalValue? : OriginGroupMemberProperty[] | cdktn.IResolvable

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
    public get(index: number): OriginGroupMemberPropertyOutputReference {
        return new OriginGroupMemberPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface OriginGroupMembersProperty {
    /**
    * Items (origins) in an origin group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#items CcDistribution#items}
    */
    readonly items?: OriginGroupMemberProperty[] | cdktn.IResolvable;
    /**
    * The number of origins in an origin group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#quantity CcDistribution#quantity}
    */
    readonly quantity?: number;
}
export class OriginGroupMembersPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): OriginGroupMembersProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._items?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.items = this._items?.internalValue;
        }
        if (this._quantity !== undefined) {
            hasAnyValues = true;
            internalValueResult.quantity = this._quantity;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: OriginGroupMembersProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._items.internalValue = undefined;
            this._quantity = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._items.internalValue = value.items;
            this._quantity = value.quantity;
        }
    }

    // items - computed: true, optional: true, required: false
    private _items = new OriginGroupMemberPropertyList(this, "items", false);
    public get items() {
        return this._items;
    }
    public putItems(value: OriginGroupMemberProperty[] | cdktn.IResolvable) {
        this._items.internalValue = value;
    }
    public resetItems() {
        this._items.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get itemsInput() {
        return this._items.internalValue;
    }

    // quantity - computed: true, optional: true, required: false
    private _quantity?: number; 
    public get quantity() {
        return this.getNumberAttribute('quantity');
    }
    public set quantity(value: number) {
        this._quantity = value;
    }
    public resetQuantity() {
        this._quantity = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get quantityInput() {
        return this._quantity;
    }
}
export interface OriginGroupProperty {
    /**
    * A complex type that contains information about the failover criteria for an origin group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#failover_criteria CcDistribution#failover_criteria}
    */
    readonly failoverCriteria?: OriginGroupFailoverCriteriaProperty;
    /**
    * The origin group's ID.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#id CcDistribution#id}
    *
    * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
    * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
    */
    readonly id?: string;
    /**
    * A complex type that contains information about the origins in an origin group.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#members CcDistribution#members}
    */
    readonly members?: OriginGroupMembersProperty;
    /**
    * The selection criteria for the origin group. For more information, see [Create an origin group](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/high_availability_origin_failover.html#concept_origin_groups.creating) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#selection_criteria CcDistribution#selection_criteria}
    */
    readonly selectionCriteria?: string;
}
export class OriginGroupPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): OriginGroupProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._failoverCriteria?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.failoverCriteria = this._failoverCriteria?.internalValue;
        }
        if (this._id !== undefined) {
            hasAnyValues = true;
            internalValueResult.id = this._id;
        }
        if (this._members?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.members = this._members?.internalValue;
        }
        if (this._selectionCriteria !== undefined) {
            hasAnyValues = true;
            internalValueResult.selectionCriteria = this._selectionCriteria;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: OriginGroupProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._failoverCriteria.internalValue = undefined;
            this._id = undefined;
            this._members.internalValue = undefined;
            this._selectionCriteria = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._failoverCriteria.internalValue = value.failoverCriteria;
            this._id = value.id;
            this._members.internalValue = value.members;
            this._selectionCriteria = value.selectionCriteria;
        }
    }

    // failover_criteria - computed: true, optional: true, required: false
    private _failoverCriteria = new OriginGroupFailoverCriteriaPropertyOutputReference(this, "failover_criteria");
    public get failoverCriteria() {
        return this._failoverCriteria;
    }
    public putFailoverCriteria(value: OriginGroupFailoverCriteriaProperty) {
        this._failoverCriteria.internalValue = value;
    }
    public resetFailoverCriteria() {
        this._failoverCriteria.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get failoverCriteriaInput() {
        return this._failoverCriteria.internalValue;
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

    // members - computed: true, optional: true, required: false
    private _members = new OriginGroupMembersPropertyOutputReference(this, "members");
    public get members() {
        return this._members;
    }
    public putMembers(value: OriginGroupMembersProperty) {
        this._members.internalValue = value;
    }
    public resetMembers() {
        this._members.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get membersInput() {
        return this._members.internalValue;
    }

    // selection_criteria - computed: true, optional: true, required: false
    private _selectionCriteria?: string; 
    public get selectionCriteria() {
        return this.getStringAttribute('selection_criteria');
    }
    public set selectionCriteria(value: string) {
        this._selectionCriteria = value;
    }
    public resetSelectionCriteria() {
        this._selectionCriteria = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get selectionCriteriaInput() {
        return this._selectionCriteria;
    }
}

export class OriginGroupPropertyList extends cdktn.ComplexList {
    public internalValue? : OriginGroupProperty[] | cdktn.IResolvable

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
    public get(index: number): OriginGroupPropertyOutputReference {
        return new OriginGroupPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface OriginGroupsProperty {
    /**
    * The items (origin groups) in a distribution.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#items CcDistribution#items}
    */
    readonly items?: OriginGroupProperty[] | cdktn.IResolvable;
    /**
    * The number of origin groups.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#quantity CcDistribution#quantity}
    */
    readonly quantity?: number;
}
export class OriginGroupsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): OriginGroupsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._items?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.items = this._items?.internalValue;
        }
        if (this._quantity !== undefined) {
            hasAnyValues = true;
            internalValueResult.quantity = this._quantity;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: OriginGroupsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._items.internalValue = undefined;
            this._quantity = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._items.internalValue = value.items;
            this._quantity = value.quantity;
        }
    }

    // items - computed: true, optional: true, required: false
    private _items = new OriginGroupPropertyList(this, "items", false);
    public get items() {
        return this._items;
    }
    public putItems(value: OriginGroupProperty[] | cdktn.IResolvable) {
        this._items.internalValue = value;
    }
    public resetItems() {
        this._items.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get itemsInput() {
        return this._items.internalValue;
    }

    // quantity - computed: true, optional: true, required: false
    private _quantity?: number; 
    public get quantity() {
        return this.getNumberAttribute('quantity');
    }
    public set quantity(value: number) {
        this._quantity = value;
    }
    public resetQuantity() {
        this._quantity = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get quantityInput() {
        return this._quantity;
    }
}
export interface OriginMtlsConfigProperty {
    /**
    * The Amazon Resource Name (ARN) of the client certificate stored in AWS Certificate Manager (ACM) that CloudFront uses to authenticate with your origin using Mutual TLS.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#client_certificate_arn CcDistribution#client_certificate_arn}
    */
    readonly clientCertificateArn?: string;
}
export class OriginMtlsConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): OriginMtlsConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._clientCertificateArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.clientCertificateArn = this._clientCertificateArn;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: OriginMtlsConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._clientCertificateArn = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._clientCertificateArn = value.clientCertificateArn;
        }
    }

    // client_certificate_arn - computed: true, optional: true, required: false
    private _clientCertificateArn?: string; 
    public get clientCertificateArn() {
        return this.getStringAttribute('client_certificate_arn');
    }
    public set clientCertificateArn(value: string) {
        this._clientCertificateArn = value;
    }
    public resetClientCertificateArn() {
        this._clientCertificateArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get clientCertificateArnInput() {
        return this._clientCertificateArn;
    }
}
export interface CustomOriginConfigProperty {
    /**
    * The HTTP port that CloudFront uses to connect to the origin. Specify the HTTP port that the origin listens on.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#http_port CcDistribution#http_port}
    */
    readonly httpPort?: number;
    /**
    * The HTTPS port that CloudFront uses to connect to the origin. Specify the HTTPS port that the origin listens on.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#https_port CcDistribution#https_port}
    */
    readonly httpsPort?: number;
    /**
    * Specifies which IP protocol CloudFront uses when connecting to your origin. If your origin uses both IPv4 and IPv6 protocols, you can choose ``dualstack`` to help optimize reliability.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#ip_address_type CcDistribution#ip_address_type}
    */
    readonly ipAddressType?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_http_version CcDistribution#origin_http_version}
    */
    readonly originHttpVersion?: string;
    /**
    * Specifies how long, in seconds, CloudFront persists its connection to the origin. The minimum timeout is 1 second, the maximum is 300 seconds, and the default (if you don't specify otherwise) is 5 seconds.
    *  For more information, see [Keep-alive timeout (custom origins only)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesOriginKeepaliveTimeout) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_keepalive_timeout CcDistribution#origin_keepalive_timeout}
    */
    readonly originKeepaliveTimeout?: number;
    /**
    * Configures mutual TLS authentication between CloudFront and your origin server.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_mtls_config CcDistribution#origin_mtls_config}
    */
    readonly originMtlsConfig?: OriginMtlsConfigProperty;
    /**
    * Specifies the protocol (HTTP or HTTPS) that CloudFront uses to connect to the origin. Valid values are:
    *   +  ``http-only`` – CloudFront always uses HTTP to connect to the origin.
    *   +  ``match-viewer`` – CloudFront connects to the origin using the same protocol that the viewer used to connect to CloudFront.
    *   +  ``https-only`` – CloudFront always uses HTTPS to connect to the origin.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_protocol_policy CcDistribution#origin_protocol_policy}
    */
    readonly originProtocolPolicy?: string;
    /**
    * Specifies how long, in seconds, CloudFront waits for a response from the origin. This is also known as the *origin response timeout*. The minimum timeout is 1 second, the maximum is 120 seconds, and the default (if you don't specify otherwise) is 30 seconds.
    *  For more information, see [Response timeout](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesOriginResponseTimeout) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_read_timeout CcDistribution#origin_read_timeout}
    */
    readonly originReadTimeout?: number;
    /**
    * Specifies the minimum SSL/TLS protocol that CloudFront uses when connecting to your origin over HTTPS. Valid values include ``SSLv3``, ``TLSv1``, ``TLSv1.1``, and ``TLSv1.2``.
    *  For more information, see [Minimum Origin SSL Protocol](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesOriginSSLProtocols) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_ssl_protocols CcDistribution#origin_ssl_protocols}
    */
    readonly originSslProtocols?: string[];
}
export class CustomOriginConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): CustomOriginConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._httpPort !== undefined) {
            hasAnyValues = true;
            internalValueResult.httpPort = this._httpPort;
        }
        if (this._httpsPort !== undefined) {
            hasAnyValues = true;
            internalValueResult.httpsPort = this._httpsPort;
        }
        if (this._ipAddressType !== undefined) {
            hasAnyValues = true;
            internalValueResult.ipAddressType = this._ipAddressType;
        }
        if (this._originHttpVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.originHttpVersion = this._originHttpVersion;
        }
        if (this._originKeepaliveTimeout !== undefined) {
            hasAnyValues = true;
            internalValueResult.originKeepaliveTimeout = this._originKeepaliveTimeout;
        }
        if (this._originMtlsConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.originMtlsConfig = this._originMtlsConfig?.internalValue;
        }
        if (this._originProtocolPolicy !== undefined) {
            hasAnyValues = true;
            internalValueResult.originProtocolPolicy = this._originProtocolPolicy;
        }
        if (this._originReadTimeout !== undefined) {
            hasAnyValues = true;
            internalValueResult.originReadTimeout = this._originReadTimeout;
        }
        if (this._originSslProtocols !== undefined) {
            hasAnyValues = true;
            internalValueResult.originSslProtocols = this._originSslProtocols;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CustomOriginConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._httpPort = undefined;
            this._httpsPort = undefined;
            this._ipAddressType = undefined;
            this._originHttpVersion = undefined;
            this._originKeepaliveTimeout = undefined;
            this._originMtlsConfig.internalValue = undefined;
            this._originProtocolPolicy = undefined;
            this._originReadTimeout = undefined;
            this._originSslProtocols = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._httpPort = value.httpPort;
            this._httpsPort = value.httpsPort;
            this._ipAddressType = value.ipAddressType;
            this._originHttpVersion = value.originHttpVersion;
            this._originKeepaliveTimeout = value.originKeepaliveTimeout;
            this._originMtlsConfig.internalValue = value.originMtlsConfig;
            this._originProtocolPolicy = value.originProtocolPolicy;
            this._originReadTimeout = value.originReadTimeout;
            this._originSslProtocols = value.originSslProtocols;
        }
    }

    // http_port - computed: true, optional: true, required: false
    private _httpPort?: number; 
    public get httpPort() {
        return this.getNumberAttribute('http_port');
    }
    public set httpPort(value: number) {
        this._httpPort = value;
    }
    public resetHttpPort() {
        this._httpPort = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get httpPortInput() {
        return this._httpPort;
    }

    // https_port - computed: true, optional: true, required: false
    private _httpsPort?: number; 
    public get httpsPort() {
        return this.getNumberAttribute('https_port');
    }
    public set httpsPort(value: number) {
        this._httpsPort = value;
    }
    public resetHttpsPort() {
        this._httpsPort = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get httpsPortInput() {
        return this._httpsPort;
    }

    // ip_address_type - computed: true, optional: true, required: false
    private _ipAddressType?: string; 
    public get ipAddressType() {
        return this.getStringAttribute('ip_address_type');
    }
    public set ipAddressType(value: string) {
        this._ipAddressType = value;
    }
    public resetIpAddressType() {
        this._ipAddressType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get ipAddressTypeInput() {
        return this._ipAddressType;
    }

    // origin_http_version - computed: true, optional: true, required: false
    private _originHttpVersion?: string; 
    public get originHttpVersion() {
        return this.getStringAttribute('origin_http_version');
    }
    public set originHttpVersion(value: string) {
        this._originHttpVersion = value;
    }
    public resetOriginHttpVersion() {
        this._originHttpVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originHttpVersionInput() {
        return this._originHttpVersion;
    }

    // origin_keepalive_timeout - computed: true, optional: true, required: false
    private _originKeepaliveTimeout?: number; 
    public get originKeepaliveTimeout() {
        return this.getNumberAttribute('origin_keepalive_timeout');
    }
    public set originKeepaliveTimeout(value: number) {
        this._originKeepaliveTimeout = value;
    }
    public resetOriginKeepaliveTimeout() {
        this._originKeepaliveTimeout = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originKeepaliveTimeoutInput() {
        return this._originKeepaliveTimeout;
    }

    // origin_mtls_config - computed: true, optional: true, required: false
    private _originMtlsConfig = new OriginMtlsConfigPropertyOutputReference(this, "origin_mtls_config");
    public get originMtlsConfig() {
        return this._originMtlsConfig;
    }
    public putOriginMtlsConfig(value: OriginMtlsConfigProperty) {
        this._originMtlsConfig.internalValue = value;
    }
    public resetOriginMtlsConfig() {
        this._originMtlsConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originMtlsConfigInput() {
        return this._originMtlsConfig.internalValue;
    }

    // origin_protocol_policy - computed: true, optional: true, required: false
    private _originProtocolPolicy?: string; 
    public get originProtocolPolicy() {
        return this.getStringAttribute('origin_protocol_policy');
    }
    public set originProtocolPolicy(value: string) {
        this._originProtocolPolicy = value;
    }
    public resetOriginProtocolPolicy() {
        this._originProtocolPolicy = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originProtocolPolicyInput() {
        return this._originProtocolPolicy;
    }

    // origin_read_timeout - computed: true, optional: true, required: false
    private _originReadTimeout?: number; 
    public get originReadTimeout() {
        return this.getNumberAttribute('origin_read_timeout');
    }
    public set originReadTimeout(value: number) {
        this._originReadTimeout = value;
    }
    public resetOriginReadTimeout() {
        this._originReadTimeout = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originReadTimeoutInput() {
        return this._originReadTimeout;
    }

    // origin_ssl_protocols - computed: true, optional: true, required: false
    private _originSslProtocols?: string[]; 
    public get originSslProtocols() {
        return this.getListAttribute('origin_ssl_protocols');
    }
    public set originSslProtocols(value: string[]) {
        this._originSslProtocols = value;
    }
    public resetOriginSslProtocols() {
        this._originSslProtocols = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originSslProtocolsInput() {
        return this._originSslProtocols;
    }
}
export interface OriginCustomHeaderProperty {
    /**
    * The name of a header that you want CloudFront to send to your origin. For more information, see [Adding Custom Headers to Origin Requests](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/forward-custom-headers.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#header_name CcDistribution#header_name}
    */
    readonly headerName?: string;
    /**
    * The value for the header that you specified in the ``HeaderName`` field.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#header_value CcDistribution#header_value}
    */
    readonly headerValue?: string;
}
export class OriginCustomHeaderPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): OriginCustomHeaderProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._headerName !== undefined) {
            hasAnyValues = true;
            internalValueResult.headerName = this._headerName;
        }
        if (this._headerValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.headerValue = this._headerValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: OriginCustomHeaderProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._headerName = undefined;
            this._headerValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._headerName = value.headerName;
            this._headerValue = value.headerValue;
        }
    }

    // header_name - computed: true, optional: true, required: false
    private _headerName?: string; 
    public get headerName() {
        return this.getStringAttribute('header_name');
    }
    public set headerName(value: string) {
        this._headerName = value;
    }
    public resetHeaderName() {
        this._headerName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get headerNameInput() {
        return this._headerName;
    }

    // header_value - computed: true, optional: true, required: false
    private _headerValue?: string; 
    public get headerValue() {
        return this.getStringAttribute('header_value');
    }
    public set headerValue(value: string) {
        this._headerValue = value;
    }
    public resetHeaderValue() {
        this._headerValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get headerValueInput() {
        return this._headerValue;
    }
}

export class OriginCustomHeaderPropertyList extends cdktn.ComplexList {
    public internalValue? : OriginCustomHeaderProperty[] | cdktn.IResolvable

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
    public get(index: number): OriginCustomHeaderPropertyOutputReference {
        return new OriginCustomHeaderPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface OriginShieldProperty {
    /**
    * A flag that specifies whether Origin Shield is enabled.
    *  When it's enabled, CloudFront routes all requests through Origin Shield, which can help protect your origin. When it's disabled, CloudFront might send requests directly to your origin from multiple edge locations or regional edge caches.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#enabled CcDistribution#enabled}
    */
    readonly enabled?: boolean | cdktn.IResolvable;
    /**
    * The AWS-Region for Origin Shield.
    *  Specify the AWS-Region that has the lowest latency to your origin. To specify a region, use the region code, not the region name. For example, specify the US East (Ohio) region as ``us-east-2``.
    *  When you enable CloudFront Origin Shield, you must specify the AWS-Region for Origin Shield. For the list of AWS-Regions that you can specify, and for help choosing the best Region for your origin, see [Choosing the for Origin Shield](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html#choose-origin-shield-region) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_shield_region CcDistribution#origin_shield_region}
    */
    readonly originShieldRegion?: string;
}
export class OriginShieldPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): OriginShieldProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._enabled !== undefined) {
            hasAnyValues = true;
            internalValueResult.enabled = this._enabled;
        }
        if (this._originShieldRegion !== undefined) {
            hasAnyValues = true;
            internalValueResult.originShieldRegion = this._originShieldRegion;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: OriginShieldProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._enabled = undefined;
            this._originShieldRegion = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._enabled = value.enabled;
            this._originShieldRegion = value.originShieldRegion;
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

    // origin_shield_region - computed: true, optional: true, required: false
    private _originShieldRegion?: string; 
    public get originShieldRegion() {
        return this.getStringAttribute('origin_shield_region');
    }
    public set originShieldRegion(value: string) {
        this._originShieldRegion = value;
    }
    public resetOriginShieldRegion() {
        this._originShieldRegion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originShieldRegionInput() {
        return this._originShieldRegion;
    }
}
export interface S3OriginConfigProperty {
    /**
    * If you're using origin access control (OAC) instead of origin access identity, specify an empty ``OriginAccessIdentity`` element. For more information, see [Restricting access to an](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-origin.html) in the *Amazon CloudFront Developer Guide*.
    *   The CloudFront origin access identity to associate with the origin. Use an origin access identity to configure the origin so that viewers can *only* access objects in an Amazon S3 bucket through CloudFront. The format of the value is:
    *   ``origin-access-identity/cloudfront/ID-of-origin-access-identity`` 
    *  The ``ID-of-origin-access-identity`` is the value that CloudFront returned in the ``ID`` element when you created the origin access identity.
    *  If you want viewers to be able to access objects using either the CloudFront URL or the Amazon S3 URL, specify an empty ``OriginAccessIdentity`` element.
    *  To delete the origin access identity from an existing distribution, update the distribution configuration and include an empty ``OriginAccessIdentity`` element.
    *  To replace the origin access identity, update the distribution configuration and specify the new origin access identity.
    *  For more information about the origin access identity, see [Serving Private Content through CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_access_identity CcDistribution#origin_access_identity}
    */
    readonly originAccessIdentity?: string;
    /**
    * Specifies how long, in seconds, CloudFront waits for a response from the origin. This is also known as the *origin response timeout*. The minimum timeout is 1 second, the maximum is 120 seconds, and the default (if you don't specify otherwise) is 30 seconds.
    *  For more information, see [Response timeout](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesOriginResponseTimeout) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_read_timeout CcDistribution#origin_read_timeout}
    */
    readonly originReadTimeout?: number;
}
export class S3OriginConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): S3OriginConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._originAccessIdentity !== undefined) {
            hasAnyValues = true;
            internalValueResult.originAccessIdentity = this._originAccessIdentity;
        }
        if (this._originReadTimeout !== undefined) {
            hasAnyValues = true;
            internalValueResult.originReadTimeout = this._originReadTimeout;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: S3OriginConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._originAccessIdentity = undefined;
            this._originReadTimeout = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._originAccessIdentity = value.originAccessIdentity;
            this._originReadTimeout = value.originReadTimeout;
        }
    }

    // origin_access_identity - computed: true, optional: true, required: false
    private _originAccessIdentity?: string; 
    public get originAccessIdentity() {
        return this.getStringAttribute('origin_access_identity');
    }
    public set originAccessIdentity(value: string) {
        this._originAccessIdentity = value;
    }
    public resetOriginAccessIdentity() {
        this._originAccessIdentity = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originAccessIdentityInput() {
        return this._originAccessIdentity;
    }

    // origin_read_timeout - computed: true, optional: true, required: false
    private _originReadTimeout?: number; 
    public get originReadTimeout() {
        return this.getNumberAttribute('origin_read_timeout');
    }
    public set originReadTimeout(value: number) {
        this._originReadTimeout = value;
    }
    public resetOriginReadTimeout() {
        this._originReadTimeout = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originReadTimeoutInput() {
        return this._originReadTimeout;
    }
}
export interface VpcOriginConfigProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_http_version CcDistribution#origin_http_version}
    */
    readonly originHttpVersion?: string;
    /**
    * Specifies how long, in seconds, CloudFront persists its connection to the origin. The minimum timeout is 1 second, the maximum is 300 seconds, and the default (if you don't specify otherwise) is 5 seconds.
    *  For more information, see [Keep-alive timeout (custom origins only)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesOriginKeepaliveTimeout) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_keepalive_timeout CcDistribution#origin_keepalive_timeout}
    */
    readonly originKeepaliveTimeout?: number;
    /**
    * Specifies how long, in seconds, CloudFront waits for a response from the origin. This is also known as the *origin response timeout*. The minimum timeout is 1 second, the maximum is 120 seconds, and the default (if you don't specify otherwise) is 30 seconds.
    *  For more information, see [Response timeout](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesOriginResponseTimeout) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_read_timeout CcDistribution#origin_read_timeout}
    */
    readonly originReadTimeout?: number;
    /**
    * The account ID of the AWS-account that owns the VPC origin.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#owner_account_id CcDistribution#owner_account_id}
    */
    readonly ownerAccountId?: string;
    /**
    * The VPC origin ID.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#vpc_origin_id CcDistribution#vpc_origin_id}
    */
    readonly vpcOriginId?: string;
}
export class VpcOriginConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): VpcOriginConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._originHttpVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.originHttpVersion = this._originHttpVersion;
        }
        if (this._originKeepaliveTimeout !== undefined) {
            hasAnyValues = true;
            internalValueResult.originKeepaliveTimeout = this._originKeepaliveTimeout;
        }
        if (this._originReadTimeout !== undefined) {
            hasAnyValues = true;
            internalValueResult.originReadTimeout = this._originReadTimeout;
        }
        if (this._ownerAccountId !== undefined) {
            hasAnyValues = true;
            internalValueResult.ownerAccountId = this._ownerAccountId;
        }
        if (this._vpcOriginId !== undefined) {
            hasAnyValues = true;
            internalValueResult.vpcOriginId = this._vpcOriginId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: VpcOriginConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._originHttpVersion = undefined;
            this._originKeepaliveTimeout = undefined;
            this._originReadTimeout = undefined;
            this._ownerAccountId = undefined;
            this._vpcOriginId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._originHttpVersion = value.originHttpVersion;
            this._originKeepaliveTimeout = value.originKeepaliveTimeout;
            this._originReadTimeout = value.originReadTimeout;
            this._ownerAccountId = value.ownerAccountId;
            this._vpcOriginId = value.vpcOriginId;
        }
    }

    // origin_http_version - computed: true, optional: true, required: false
    private _originHttpVersion?: string; 
    public get originHttpVersion() {
        return this.getStringAttribute('origin_http_version');
    }
    public set originHttpVersion(value: string) {
        this._originHttpVersion = value;
    }
    public resetOriginHttpVersion() {
        this._originHttpVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originHttpVersionInput() {
        return this._originHttpVersion;
    }

    // origin_keepalive_timeout - computed: true, optional: true, required: false
    private _originKeepaliveTimeout?: number; 
    public get originKeepaliveTimeout() {
        return this.getNumberAttribute('origin_keepalive_timeout');
    }
    public set originKeepaliveTimeout(value: number) {
        this._originKeepaliveTimeout = value;
    }
    public resetOriginKeepaliveTimeout() {
        this._originKeepaliveTimeout = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originKeepaliveTimeoutInput() {
        return this._originKeepaliveTimeout;
    }

    // origin_read_timeout - computed: true, optional: true, required: false
    private _originReadTimeout?: number; 
    public get originReadTimeout() {
        return this.getNumberAttribute('origin_read_timeout');
    }
    public set originReadTimeout(value: number) {
        this._originReadTimeout = value;
    }
    public resetOriginReadTimeout() {
        this._originReadTimeout = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originReadTimeoutInput() {
        return this._originReadTimeout;
    }

    // owner_account_id - computed: true, optional: true, required: false
    private _ownerAccountId?: string; 
    public get ownerAccountId() {
        return this.getStringAttribute('owner_account_id');
    }
    public set ownerAccountId(value: string) {
        this._ownerAccountId = value;
    }
    public resetOwnerAccountId() {
        this._ownerAccountId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get ownerAccountIdInput() {
        return this._ownerAccountId;
    }

    // vpc_origin_id - computed: true, optional: true, required: false
    private _vpcOriginId?: string; 
    public get vpcOriginId() {
        return this.getStringAttribute('vpc_origin_id');
    }
    public set vpcOriginId(value: string) {
        this._vpcOriginId = value;
    }
    public resetVpcOriginId() {
        this._vpcOriginId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get vpcOriginIdInput() {
        return this._vpcOriginId;
    }
}
export interface OriginProperty {
    /**
    * The number of times that CloudFront attempts to connect to the origin. The minimum number is 1, the maximum is 3, and the default (if you don't specify otherwise) is 3.
    *  For a custom origin (including an Amazon S3 bucket that's configured with static website hosting), this value also specifies the number of times that CloudFront attempts to get a response from the origin, in the case of an [Origin Response Timeout](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginResponseTimeout).
    *  For more information, see [Origin Connection Attempts](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#origin-connection-attempts) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#connection_attempts CcDistribution#connection_attempts}
    */
    readonly connectionAttempts?: number;
    /**
    * The number of seconds that CloudFront waits when trying to establish a connection to the origin. The minimum timeout is 1 second, the maximum is 10 seconds, and the default (if you don't specify otherwise) is 10 seconds.
    *  For more information, see [Origin Connection Timeout](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#origin-connection-timeout) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#connection_timeout CcDistribution#connection_timeout}
    */
    readonly connectionTimeout?: number;
    /**
    * Use this type to specify an origin that is not an Amazon S3 bucket, with one exception. If the Amazon S3 bucket is configured with static website hosting, use this type. If the Amazon S3 bucket is not configured with static website hosting, use the ``S3OriginConfig`` type instead.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#custom_origin_config CcDistribution#custom_origin_config}
    */
    readonly customOriginConfig?: CustomOriginConfigProperty;
    /**
    * The domain name for the origin.
    *  For more information, see [Origin Domain Name](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesDomainName) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#domain_name CcDistribution#domain_name}
    */
    readonly domainName?: string;
    /**
    * A unique identifier for the origin. This value must be unique within the distribution.
    *  Use this value to specify the ``TargetOriginId`` in a ``CacheBehavior`` or ``DefaultCacheBehavior``.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#id CcDistribution#id}
    *
    * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
    * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
    */
    readonly id?: string;
    /**
    * The unique identifier of an origin access control for this origin.
    *  For more information, see [Restricting access to an Amazon S3 origin](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_access_control_id CcDistribution#origin_access_control_id}
    */
    readonly originAccessControlId?: string;
    /**
    * A list of HTTP header names and values that CloudFront adds to the requests that it sends to the origin.
    *  For more information, see [Adding Custom Headers to Origin Requests](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/add-origin-custom-headers.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_custom_headers CcDistribution#origin_custom_headers}
    */
    readonly originCustomHeaders?: OriginCustomHeaderProperty[] | cdktn.IResolvable;
    /**
    * An optional path that CloudFront appends to the origin domain name when CloudFront requests content from the origin.
    *  For more information, see [Origin Path](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginPath) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_path CcDistribution#origin_path}
    */
    readonly originPath?: string;
    /**
    * CloudFront Origin Shield. Using Origin Shield can help reduce the load on your origin.
    *  For more information, see [Using Origin Shield](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_shield CcDistribution#origin_shield}
    */
    readonly originShield?: OriginShieldProperty;
    /**
    * The time (in seconds) that a request from CloudFront to the origin can stay open and wait for a response. If the complete response isn't received from the origin by this time, CloudFront ends the connection.
    *  The value for ``ResponseCompletionTimeout`` must be equal to or greater than the value for ``OriginReadTimeout``. If you don't set a value for ``ResponseCompletionTimeout``, CloudFront doesn't enforce a maximum value.
    *  For more information, see [Response completion timeout](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#response-completion-timeout) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#response_completion_timeout CcDistribution#response_completion_timeout}
    */
    readonly responseCompletionTimeout?: number;
    /**
    * Use this type to specify an origin that is an Amazon S3 bucket that is not configured with static website hosting. To specify any other type of origin, including an Amazon S3 bucket that is configured with static website hosting, use the ``CustomOriginConfig`` type instead.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#s3_origin_config CcDistribution#s3_origin_config}
    */
    readonly s3OriginConfig?: S3OriginConfigProperty;
    /**
    * The VPC origin configuration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#vpc_origin_config CcDistribution#vpc_origin_config}
    */
    readonly vpcOriginConfig?: VpcOriginConfigProperty;
}
export class OriginPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): OriginProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._connectionAttempts !== undefined) {
            hasAnyValues = true;
            internalValueResult.connectionAttempts = this._connectionAttempts;
        }
        if (this._connectionTimeout !== undefined) {
            hasAnyValues = true;
            internalValueResult.connectionTimeout = this._connectionTimeout;
        }
        if (this._customOriginConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.customOriginConfig = this._customOriginConfig?.internalValue;
        }
        if (this._domainName !== undefined) {
            hasAnyValues = true;
            internalValueResult.domainName = this._domainName;
        }
        if (this._id !== undefined) {
            hasAnyValues = true;
            internalValueResult.id = this._id;
        }
        if (this._originAccessControlId !== undefined) {
            hasAnyValues = true;
            internalValueResult.originAccessControlId = this._originAccessControlId;
        }
        if (this._originCustomHeaders?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.originCustomHeaders = this._originCustomHeaders?.internalValue;
        }
        if (this._originPath !== undefined) {
            hasAnyValues = true;
            internalValueResult.originPath = this._originPath;
        }
        if (this._originShield?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.originShield = this._originShield?.internalValue;
        }
        if (this._responseCompletionTimeout !== undefined) {
            hasAnyValues = true;
            internalValueResult.responseCompletionTimeout = this._responseCompletionTimeout;
        }
        if (this._s3OriginConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3OriginConfig = this._s3OriginConfig?.internalValue;
        }
        if (this._vpcOriginConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.vpcOriginConfig = this._vpcOriginConfig?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: OriginProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._connectionAttempts = undefined;
            this._connectionTimeout = undefined;
            this._customOriginConfig.internalValue = undefined;
            this._domainName = undefined;
            this._id = undefined;
            this._originAccessControlId = undefined;
            this._originCustomHeaders.internalValue = undefined;
            this._originPath = undefined;
            this._originShield.internalValue = undefined;
            this._responseCompletionTimeout = undefined;
            this._s3OriginConfig.internalValue = undefined;
            this._vpcOriginConfig.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._connectionAttempts = value.connectionAttempts;
            this._connectionTimeout = value.connectionTimeout;
            this._customOriginConfig.internalValue = value.customOriginConfig;
            this._domainName = value.domainName;
            this._id = value.id;
            this._originAccessControlId = value.originAccessControlId;
            this._originCustomHeaders.internalValue = value.originCustomHeaders;
            this._originPath = value.originPath;
            this._originShield.internalValue = value.originShield;
            this._responseCompletionTimeout = value.responseCompletionTimeout;
            this._s3OriginConfig.internalValue = value.s3OriginConfig;
            this._vpcOriginConfig.internalValue = value.vpcOriginConfig;
        }
    }

    // connection_attempts - computed: true, optional: true, required: false
    private _connectionAttempts?: number; 
    public get connectionAttempts() {
        return this.getNumberAttribute('connection_attempts');
    }
    public set connectionAttempts(value: number) {
        this._connectionAttempts = value;
    }
    public resetConnectionAttempts() {
        this._connectionAttempts = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get connectionAttemptsInput() {
        return this._connectionAttempts;
    }

    // connection_timeout - computed: true, optional: true, required: false
    private _connectionTimeout?: number; 
    public get connectionTimeout() {
        return this.getNumberAttribute('connection_timeout');
    }
    public set connectionTimeout(value: number) {
        this._connectionTimeout = value;
    }
    public resetConnectionTimeout() {
        this._connectionTimeout = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get connectionTimeoutInput() {
        return this._connectionTimeout;
    }

    // custom_origin_config - computed: true, optional: true, required: false
    private _customOriginConfig = new CustomOriginConfigPropertyOutputReference(this, "custom_origin_config");
    public get customOriginConfig() {
        return this._customOriginConfig;
    }
    public putCustomOriginConfig(value: CustomOriginConfigProperty) {
        this._customOriginConfig.internalValue = value;
    }
    public resetCustomOriginConfig() {
        this._customOriginConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get customOriginConfigInput() {
        return this._customOriginConfig.internalValue;
    }

    // domain_name - computed: true, optional: true, required: false
    private _domainName?: string; 
    public get domainName() {
        return this.getStringAttribute('domain_name');
    }
    public set domainName(value: string) {
        this._domainName = value;
    }
    public resetDomainName() {
        this._domainName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get domainNameInput() {
        return this._domainName;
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

    // origin_access_control_id - computed: true, optional: true, required: false
    private _originAccessControlId?: string; 
    public get originAccessControlId() {
        return this.getStringAttribute('origin_access_control_id');
    }
    public set originAccessControlId(value: string) {
        this._originAccessControlId = value;
    }
    public resetOriginAccessControlId() {
        this._originAccessControlId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originAccessControlIdInput() {
        return this._originAccessControlId;
    }

    // origin_custom_headers - computed: true, optional: true, required: false
    private _originCustomHeaders = new OriginCustomHeaderPropertyList(this, "origin_custom_headers", false);
    public get originCustomHeaders() {
        return this._originCustomHeaders;
    }
    public putOriginCustomHeaders(value: OriginCustomHeaderProperty[] | cdktn.IResolvable) {
        this._originCustomHeaders.internalValue = value;
    }
    public resetOriginCustomHeaders() {
        this._originCustomHeaders.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originCustomHeadersInput() {
        return this._originCustomHeaders.internalValue;
    }

    // origin_path - computed: true, optional: true, required: false
    private _originPath?: string; 
    public get originPath() {
        return this.getStringAttribute('origin_path');
    }
    public set originPath(value: string) {
        this._originPath = value;
    }
    public resetOriginPath() {
        this._originPath = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originPathInput() {
        return this._originPath;
    }

    // origin_shield - computed: true, optional: true, required: false
    private _originShield = new OriginShieldPropertyOutputReference(this, "origin_shield");
    public get originShield() {
        return this._originShield;
    }
    public putOriginShield(value: OriginShieldProperty) {
        this._originShield.internalValue = value;
    }
    public resetOriginShield() {
        this._originShield.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originShieldInput() {
        return this._originShield.internalValue;
    }

    // response_completion_timeout - computed: true, optional: true, required: false
    private _responseCompletionTimeout?: number; 
    public get responseCompletionTimeout() {
        return this.getNumberAttribute('response_completion_timeout');
    }
    public set responseCompletionTimeout(value: number) {
        this._responseCompletionTimeout = value;
    }
    public resetResponseCompletionTimeout() {
        this._responseCompletionTimeout = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get responseCompletionTimeoutInput() {
        return this._responseCompletionTimeout;
    }

    // s3_origin_config - computed: true, optional: true, required: false
    private _s3OriginConfig = new S3OriginConfigPropertyOutputReference(this, "s3_origin_config");
    public get s3OriginConfig() {
        return this._s3OriginConfig;
    }
    public putS3OriginConfig(value: S3OriginConfigProperty) {
        this._s3OriginConfig.internalValue = value;
    }
    public resetS3OriginConfig() {
        this._s3OriginConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3OriginConfigInput() {
        return this._s3OriginConfig.internalValue;
    }

    // vpc_origin_config - computed: true, optional: true, required: false
    private _vpcOriginConfig = new VpcOriginConfigPropertyOutputReference(this, "vpc_origin_config");
    public get vpcOriginConfig() {
        return this._vpcOriginConfig;
    }
    public putVpcOriginConfig(value: VpcOriginConfigProperty) {
        this._vpcOriginConfig.internalValue = value;
    }
    public resetVpcOriginConfig() {
        this._vpcOriginConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get vpcOriginConfigInput() {
        return this._vpcOriginConfig.internalValue;
    }
}

export class OriginPropertyList extends cdktn.ComplexList {
    public internalValue? : OriginProperty[] | cdktn.IResolvable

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
    public get(index: number): OriginPropertyOutputReference {
        return new OriginPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface GeoRestrictionProperty {
    /**
    * A complex type that contains a ``Location`` element for each country in which you want CloudFront either to distribute your content (``whitelist``) or not distribute your content (``blacklist``).
    *  The ``Location`` element is a two-letter, uppercase country code for a country that you want to include in your ``blacklist`` or ``whitelist``. Include one ``Location`` element for each country.
    *  CloudFront and ``MaxMind`` both use ``ISO 3166`` country codes. For the current list of countries and the corresponding codes, see ``ISO 3166-1-alpha-2`` code on the *International Organization for Standardization* website. You can also refer to the country list on the CloudFront console, which includes both country names and codes.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#locations CcDistribution#locations}
    */
    readonly locations?: string[];
    /**
    * The method that you want to use to restrict distribution of your content by country:
    *   +  ``none``: No geo restriction is enabled, meaning access to content is not restricted by client geo location.
    *   +  ``blacklist``: The ``Location`` elements specify the countries in which you don't want CloudFront to distribute your content.
    *   +  ``whitelist``: The ``Location`` elements specify the countries in which you want CloudFront to distribute your content.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#restriction_type CcDistribution#restriction_type}
    */
    readonly restrictionType?: string;
}
export class GeoRestrictionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): GeoRestrictionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._locations !== undefined) {
            hasAnyValues = true;
            internalValueResult.locations = this._locations;
        }
        if (this._restrictionType !== undefined) {
            hasAnyValues = true;
            internalValueResult.restrictionType = this._restrictionType;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: GeoRestrictionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._locations = undefined;
            this._restrictionType = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._locations = value.locations;
            this._restrictionType = value.restrictionType;
        }
    }

    // locations - computed: true, optional: true, required: false
    private _locations?: string[]; 
    public get locations() {
        return this.getListAttribute('locations');
    }
    public set locations(value: string[]) {
        this._locations = value;
    }
    public resetLocations() {
        this._locations = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get locationsInput() {
        return this._locations;
    }

    // restriction_type - computed: true, optional: true, required: false
    private _restrictionType?: string; 
    public get restrictionType() {
        return this.getStringAttribute('restriction_type');
    }
    public set restrictionType(value: string) {
        this._restrictionType = value;
    }
    public resetRestrictionType() {
        this._restrictionType = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get restrictionTypeInput() {
        return this._restrictionType;
    }
}
export interface RestrictionsProperty {
    /**
    * A complex type that controls the countries in which your content is distributed. CF determines the location of your users using ``MaxMind`` GeoIP databases. To disable geo restriction, remove the [Restrictions](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-cloudfront-distribution-distributionconfig.html#cfn-cloudfront-distribution-distributionconfig-restrictions) property from your stack template.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#geo_restriction CcDistribution#geo_restriction}
    */
    readonly geoRestriction?: GeoRestrictionProperty;
}
export class RestrictionsPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RestrictionsProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._geoRestriction?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.geoRestriction = this._geoRestriction?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RestrictionsProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._geoRestriction.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._geoRestriction.internalValue = value.geoRestriction;
        }
    }

    // geo_restriction - computed: true, optional: true, required: false
    private _geoRestriction = new GeoRestrictionPropertyOutputReference(this, "geo_restriction");
    public get geoRestriction() {
        return this._geoRestriction;
    }
    public putGeoRestriction(value: GeoRestrictionProperty) {
        this._geoRestriction.internalValue = value;
    }
    public resetGeoRestriction() {
        this._geoRestriction.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get geoRestrictionInput() {
        return this._geoRestriction.internalValue;
    }
}
export interface LegacyS3OriginProperty {
    /**
    * The domain name assigned to your CF distribution.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#dns_name CcDistribution#dns_name}
    */
    readonly dnsName?: string;
    /**
    * The CF origin access identity to associate with the distribution. Use an origin access identity to configure the distribution so that end users can only access objects in an S3 through CF.
    *   This property is legacy. We recommend that you use [OriginAccessControl](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-cloudfront-originaccesscontrol.html) instead.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_access_identity CcDistribution#origin_access_identity}
    */
    readonly originAccessIdentity?: string;
}
export class LegacyS3OriginPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): LegacyS3OriginProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._dnsName !== undefined) {
            hasAnyValues = true;
            internalValueResult.dnsName = this._dnsName;
        }
        if (this._originAccessIdentity !== undefined) {
            hasAnyValues = true;
            internalValueResult.originAccessIdentity = this._originAccessIdentity;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: LegacyS3OriginProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._dnsName = undefined;
            this._originAccessIdentity = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._dnsName = value.dnsName;
            this._originAccessIdentity = value.originAccessIdentity;
        }
    }

    // dns_name - computed: true, optional: true, required: false
    private _dnsName?: string; 
    public get dnsName() {
        return this.getStringAttribute('dns_name');
    }
    public set dnsName(value: string) {
        this._dnsName = value;
    }
    public resetDnsName() {
        this._dnsName = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dnsNameInput() {
        return this._dnsName;
    }

    // origin_access_identity - computed: true, optional: true, required: false
    private _originAccessIdentity?: string; 
    public get originAccessIdentity() {
        return this.getStringAttribute('origin_access_identity');
    }
    public set originAccessIdentity(value: string) {
        this._originAccessIdentity = value;
    }
    public resetOriginAccessIdentity() {
        this._originAccessIdentity = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originAccessIdentityInput() {
        return this._originAccessIdentity;
    }
}
export interface StringSchemaProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#comment CcDistribution#comment}
    */
    readonly comment?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#default_value CcDistribution#default_value}
    */
    readonly defaultValue?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#required CcDistribution#required}
    */
    readonly required?: boolean | cdktn.IResolvable;
}
export class StringSchemaPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): StringSchemaProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._comment !== undefined) {
            hasAnyValues = true;
            internalValueResult.comment = this._comment;
        }
        if (this._defaultValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.defaultValue = this._defaultValue;
        }
        if (this._required !== undefined) {
            hasAnyValues = true;
            internalValueResult.required = this._required;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: StringSchemaProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._comment = undefined;
            this._defaultValue = undefined;
            this._required = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._comment = value.comment;
            this._defaultValue = value.defaultValue;
            this._required = value.required;
        }
    }

    // comment - computed: true, optional: true, required: false
    private _comment?: string; 
    public get comment() {
        return this.getStringAttribute('comment');
    }
    public set comment(value: string) {
        this._comment = value;
    }
    public resetComment() {
        this._comment = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get commentInput() {
        return this._comment;
    }

    // default_value - computed: true, optional: true, required: false
    private _defaultValue?: string; 
    public get defaultValue() {
        return this.getStringAttribute('default_value');
    }
    public set defaultValue(value: string) {
        this._defaultValue = value;
    }
    public resetDefaultValue() {
        this._defaultValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get defaultValueInput() {
        return this._defaultValue;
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
}
export interface DefinitionProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#string_schema CcDistribution#string_schema}
    */
    readonly stringSchema?: StringSchemaProperty;
}
export class DefinitionPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DefinitionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._stringSchema?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.stringSchema = this._stringSchema?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DefinitionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._stringSchema.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._stringSchema.internalValue = value.stringSchema;
        }
    }

    // string_schema - computed: true, optional: true, required: false
    private _stringSchema = new StringSchemaPropertyOutputReference(this, "string_schema");
    public get stringSchema() {
        return this._stringSchema;
    }
    public putStringSchema(value: StringSchemaProperty) {
        this._stringSchema.internalValue = value;
    }
    public resetStringSchema() {
        this._stringSchema.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get stringSchemaInput() {
        return this._stringSchema.internalValue;
    }
}
export interface ParameterDefinitionProperty {
    /**
    * The value that you assigned to the parameter.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#definition CcDistribution#definition}
    */
    readonly definition?: DefinitionProperty;
    /**
    * The name of the parameter.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#name CcDistribution#name}
    */
    readonly name?: string;
}
export class ParameterDefinitionPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): ParameterDefinitionProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._definition?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.definition = this._definition?.internalValue;
        }
        if (this._name !== undefined) {
            hasAnyValues = true;
            internalValueResult.name = this._name;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ParameterDefinitionProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._definition.internalValue = undefined;
            this._name = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._definition.internalValue = value.definition;
            this._name = value.name;
        }
    }

    // definition - computed: true, optional: true, required: false
    private _definition = new DefinitionPropertyOutputReference(this, "definition");
    public get definition() {
        return this._definition;
    }
    public putDefinition(value: DefinitionProperty) {
        this._definition.internalValue = value;
    }
    public resetDefinition() {
        this._definition.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get definitionInput() {
        return this._definition.internalValue;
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
}

export class ParameterDefinitionPropertyList extends cdktn.ComplexList {
    public internalValue? : ParameterDefinitionProperty[] | cdktn.IResolvable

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
    public get(index: number): ParameterDefinitionPropertyOutputReference {
        return new ParameterDefinitionPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface TenantConfigProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#parameter_definitions CcDistribution#parameter_definitions}
    */
    readonly parameterDefinitions?: ParameterDefinitionProperty[] | cdktn.IResolvable;
}
export class TenantConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TenantConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._parameterDefinitions?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.parameterDefinitions = this._parameterDefinitions?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TenantConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._parameterDefinitions.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._parameterDefinitions.internalValue = value.parameterDefinitions;
        }
    }

    // parameter_definitions - computed: true, optional: true, required: false
    private _parameterDefinitions = new ParameterDefinitionPropertyList(this, "parameter_definitions", false);
    public get parameterDefinitions() {
        return this._parameterDefinitions;
    }
    public putParameterDefinitions(value: ParameterDefinitionProperty[] | cdktn.IResolvable) {
        this._parameterDefinitions.internalValue = value;
    }
    public resetParameterDefinitions() {
        this._parameterDefinitions.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get parameterDefinitionsInput() {
        return this._parameterDefinitions.internalValue;
    }
}
export interface ViewerCertificateProperty {
    /**
    * In CloudFormation, this field name is ``AcmCertificateArn``. Note the different capitalization.
    *   If the distribution uses ``Aliases`` (alternate domain names or CNAMEs) and the SSL/TLS certificate is stored in [(ACM)](https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html), provide the Amazon Resource Name (ARN) of the ACM certificate. CloudFront only supports ACM certificates in the US East (N. Virginia) Region (``us-east-1``).
    *  If you specify an ACM certificate ARN, you must also specify values for ``MinimumProtocolVersion`` and ``SSLSupportMethod``. (In CloudFormation, the field name is ``SslSupportMethod``. Note the different capitalization.)
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#acm_certificate_arn CcDistribution#acm_certificate_arn}
    */
    readonly acmCertificateArn?: string;
    /**
    * If the distribution uses the CloudFront domain name such as ``d111111abcdef8.cloudfront.net``, set this field to ``true``.
    *  If the distribution uses ``Aliases`` (alternate domain names or CNAMEs), omit this field and specify values for the following fields:
    *   +  ``AcmCertificateArn`` or ``IamCertificateId`` (specify a value for one, not both) 
    *   +   ``MinimumProtocolVersion`` 
    *   +   ``SslSupportMethod``
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#cloudfront_default_certificate CcDistribution#cloudfront_default_certificate}
    */
    readonly cloudfrontDefaultCertificate?: boolean | cdktn.IResolvable;
    /**
    * This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.
    *    In CloudFormation, this field name is ``IamCertificateId``. Note the different capitalization.
    *   If the distribution uses ``Aliases`` (alternate domain names or CNAMEs) and the SSL/TLS certificate is stored in [(IAM)](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html), provide the ID of the IAM certificate.
    *  If you specify an IAM certificate ID, you must also specify values for ``MinimumProtocolVersion`` and ``SSLSupportMethod``. (In CloudFormation, the field name is ``SslSupportMethod``. Note the different capitalization.)
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#iam_certificate_id CcDistribution#iam_certificate_id}
    */
    readonly iamCertificateId?: string;
    /**
    * If the distribution uses ``Aliases`` (alternate domain names or CNAMEs), specify the security policy that you want CloudFront to use for HTTPS connections with viewers. The security policy determines two settings:
    *   +  The minimum SSL/TLS protocol that CloudFront can use to communicate with viewers.
    *   +  The ciphers that CloudFront can use to encrypt the content that it returns to viewers.
    *   
    *  For more information, see [Security Policy](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValues-security-policy) and [Supported Protocols and Ciphers Between Viewers and CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html#secure-connections-supported-ciphers) in the *Amazon CloudFront Developer Guide*.
    *   On the CloudFront console, this setting is called *Security Policy*.
    *   When you're using SNI only (you set ``SSLSupportMethod`` to ``sni-only``), you must specify ``TLSv1`` or higher. (In CloudFormation, the field name is ``SslSupportMethod``. Note the different capitalization.)
    *  If the distribution uses the CloudFront domain name such as ``d111111abcdef8.cloudfront.net`` (you set ``CloudFrontDefaultCertificate`` to ``true``), CloudFront automatically sets the security policy to ``TLSv1`` regardless of the value that you set here.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#minimum_protocol_version CcDistribution#minimum_protocol_version}
    */
    readonly minimumProtocolVersion?: string;
    /**
    * In CloudFormation, this field name is ``SslSupportMethod``. Note the different capitalization.
    *   If the distribution uses ``Aliases`` (alternate domain names or CNAMEs), specify which viewers the distribution accepts HTTPS connections from.
    *   +  ``sni-only`` – The distribution accepts HTTPS connections from only viewers that support [server name indication (SNI)](https://docs.aws.amazon.com/https://en.wikipedia.org/wiki/Server_Name_Indication). This is recommended. Most browsers and clients support SNI.
    *   +  ``vip`` – The distribution accepts HTTPS connections from all viewers including those that don't support SNI. This is not recommended, and results in additional monthly charges from CloudFront.
    *   +  ``static-ip`` - Do not specify this value unless your distribution has been enabled for this feature by the CloudFront team. If you have a use case that requires static IP addresses for a distribution, contact CloudFront through the [Center](https://docs.aws.amazon.com/support/home).
    *   
    *  If the distribution uses the CloudFront domain name such as ``d111111abcdef8.cloudfront.net``, don't set a value for this field.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#ssl_support_method CcDistribution#ssl_support_method}
    */
    readonly sslSupportMethod?: string;
}
export class ViewerCertificatePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ViewerCertificateProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._acmCertificateArn !== undefined) {
            hasAnyValues = true;
            internalValueResult.acmCertificateArn = this._acmCertificateArn;
        }
        if (this._cloudfrontDefaultCertificate !== undefined) {
            hasAnyValues = true;
            internalValueResult.cloudfrontDefaultCertificate = this._cloudfrontDefaultCertificate;
        }
        if (this._iamCertificateId !== undefined) {
            hasAnyValues = true;
            internalValueResult.iamCertificateId = this._iamCertificateId;
        }
        if (this._minimumProtocolVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.minimumProtocolVersion = this._minimumProtocolVersion;
        }
        if (this._sslSupportMethod !== undefined) {
            hasAnyValues = true;
            internalValueResult.sslSupportMethod = this._sslSupportMethod;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ViewerCertificateProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._acmCertificateArn = undefined;
            this._cloudfrontDefaultCertificate = undefined;
            this._iamCertificateId = undefined;
            this._minimumProtocolVersion = undefined;
            this._sslSupportMethod = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._acmCertificateArn = value.acmCertificateArn;
            this._cloudfrontDefaultCertificate = value.cloudfrontDefaultCertificate;
            this._iamCertificateId = value.iamCertificateId;
            this._minimumProtocolVersion = value.minimumProtocolVersion;
            this._sslSupportMethod = value.sslSupportMethod;
        }
    }

    // acm_certificate_arn - computed: true, optional: true, required: false
    private _acmCertificateArn?: string; 
    public get acmCertificateArn() {
        return this.getStringAttribute('acm_certificate_arn');
    }
    public set acmCertificateArn(value: string) {
        this._acmCertificateArn = value;
    }
    public resetAcmCertificateArn() {
        this._acmCertificateArn = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get acmCertificateArnInput() {
        return this._acmCertificateArn;
    }

    // cloudfront_default_certificate - computed: true, optional: true, required: false
    private _cloudfrontDefaultCertificate?: boolean | cdktn.IResolvable; 
    public get cloudfrontDefaultCertificate() {
        return this.getBooleanAttribute('cloudfront_default_certificate');
    }
    public set cloudfrontDefaultCertificate(value: boolean | cdktn.IResolvable) {
        this._cloudfrontDefaultCertificate = value;
    }
    public resetCloudfrontDefaultCertificate() {
        this._cloudfrontDefaultCertificate = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cloudfrontDefaultCertificateInput() {
        return this._cloudfrontDefaultCertificate;
    }

    // iam_certificate_id - computed: true, optional: true, required: false
    private _iamCertificateId?: string; 
    public get iamCertificateId() {
        return this.getStringAttribute('iam_certificate_id');
    }
    public set iamCertificateId(value: string) {
        this._iamCertificateId = value;
    }
    public resetIamCertificateId() {
        this._iamCertificateId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get iamCertificateIdInput() {
        return this._iamCertificateId;
    }

    // minimum_protocol_version - computed: true, optional: true, required: false
    private _minimumProtocolVersion?: string; 
    public get minimumProtocolVersion() {
        return this.getStringAttribute('minimum_protocol_version');
    }
    public set minimumProtocolVersion(value: string) {
        this._minimumProtocolVersion = value;
    }
    public resetMinimumProtocolVersion() {
        this._minimumProtocolVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get minimumProtocolVersionInput() {
        return this._minimumProtocolVersion;
    }

    // ssl_support_method - computed: true, optional: true, required: false
    private _sslSupportMethod?: string; 
    public get sslSupportMethod() {
        return this.getStringAttribute('ssl_support_method');
    }
    public set sslSupportMethod(value: string) {
        this._sslSupportMethod = value;
    }
    public resetSslSupportMethod() {
        this._sslSupportMethod = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sslSupportMethodInput() {
        return this._sslSupportMethod;
    }
}
export interface TrustStoreConfigProperty {
    /**
    * The configuration to use to advertise trust store CA names.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#advertise_trust_store_ca_names CcDistribution#advertise_trust_store_ca_names}
    */
    readonly advertiseTrustStoreCaNames?: boolean | cdktn.IResolvable;
    /**
    * The configuration to use to ignore certificate expiration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#ignore_certificate_expiry CcDistribution#ignore_certificate_expiry}
    */
    readonly ignoreCertificateExpiry?: boolean | cdktn.IResolvable;
    /**
    * The trust store ID.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#trust_store_id CcDistribution#trust_store_id}
    */
    readonly trustStoreId?: string;
}
export class TrustStoreConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TrustStoreConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._advertiseTrustStoreCaNames !== undefined) {
            hasAnyValues = true;
            internalValueResult.advertiseTrustStoreCaNames = this._advertiseTrustStoreCaNames;
        }
        if (this._ignoreCertificateExpiry !== undefined) {
            hasAnyValues = true;
            internalValueResult.ignoreCertificateExpiry = this._ignoreCertificateExpiry;
        }
        if (this._trustStoreId !== undefined) {
            hasAnyValues = true;
            internalValueResult.trustStoreId = this._trustStoreId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TrustStoreConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._advertiseTrustStoreCaNames = undefined;
            this._ignoreCertificateExpiry = undefined;
            this._trustStoreId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._advertiseTrustStoreCaNames = value.advertiseTrustStoreCaNames;
            this._ignoreCertificateExpiry = value.ignoreCertificateExpiry;
            this._trustStoreId = value.trustStoreId;
        }
    }

    // advertise_trust_store_ca_names - computed: true, optional: true, required: false
    private _advertiseTrustStoreCaNames?: boolean | cdktn.IResolvable; 
    public get advertiseTrustStoreCaNames() {
        return this.getBooleanAttribute('advertise_trust_store_ca_names');
    }
    public set advertiseTrustStoreCaNames(value: boolean | cdktn.IResolvable) {
        this._advertiseTrustStoreCaNames = value;
    }
    public resetAdvertiseTrustStoreCaNames() {
        this._advertiseTrustStoreCaNames = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get advertiseTrustStoreCaNamesInput() {
        return this._advertiseTrustStoreCaNames;
    }

    // ignore_certificate_expiry - computed: true, optional: true, required: false
    private _ignoreCertificateExpiry?: boolean | cdktn.IResolvable; 
    public get ignoreCertificateExpiry() {
        return this.getBooleanAttribute('ignore_certificate_expiry');
    }
    public set ignoreCertificateExpiry(value: boolean | cdktn.IResolvable) {
        this._ignoreCertificateExpiry = value;
    }
    public resetIgnoreCertificateExpiry() {
        this._ignoreCertificateExpiry = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get ignoreCertificateExpiryInput() {
        return this._ignoreCertificateExpiry;
    }

    // trust_store_id - computed: true, optional: true, required: false
    private _trustStoreId?: string; 
    public get trustStoreId() {
        return this.getStringAttribute('trust_store_id');
    }
    public set trustStoreId(value: string) {
        this._trustStoreId = value;
    }
    public resetTrustStoreId() {
        this._trustStoreId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get trustStoreIdInput() {
        return this._trustStoreId;
    }
}
export interface ViewerMtlsConfigProperty {
    /**
    * The viewer mTLS mode.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#mode CcDistribution#mode}
    */
    readonly mode?: string;
    /**
    * The trust store configuration associated with the viewer mTLS configuration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#trust_store_config CcDistribution#trust_store_config}
    */
    readonly trustStoreConfig?: TrustStoreConfigProperty;
}
export class ViewerMtlsConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ViewerMtlsConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._mode !== undefined) {
            hasAnyValues = true;
            internalValueResult.mode = this._mode;
        }
        if (this._trustStoreConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.trustStoreConfig = this._trustStoreConfig?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ViewerMtlsConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._mode = undefined;
            this._trustStoreConfig.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._mode = value.mode;
            this._trustStoreConfig.internalValue = value.trustStoreConfig;
        }
    }

    // mode - computed: true, optional: true, required: false
    private _mode?: string; 
    public get mode() {
        return this.getStringAttribute('mode');
    }
    public set mode(value: string) {
        this._mode = value;
    }
    public resetMode() {
        this._mode = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get modeInput() {
        return this._mode;
    }

    // trust_store_config - computed: true, optional: true, required: false
    private _trustStoreConfig = new TrustStoreConfigPropertyOutputReference(this, "trust_store_config");
    public get trustStoreConfig() {
        return this._trustStoreConfig;
    }
    public putTrustStoreConfig(value: TrustStoreConfigProperty) {
        this._trustStoreConfig.internalValue = value;
    }
    public resetTrustStoreConfig() {
        this._trustStoreConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get trustStoreConfigInput() {
        return this._trustStoreConfig.internalValue;
    }
}
export interface DistributionConfigProperty {
    /**
    * This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.
    *   A complex type that contains information about CNAMEs (alternate domain names), if any, for this distribution.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#aliases CcDistribution#aliases}
    */
    readonly aliases?: string[];
    /**
    * To use this field for a multi-tenant distribution, use a connection group instead. For more information, see [ConnectionGroup](https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_ConnectionGroup.html).
    *   ID of the Anycast static IP list that is associated with the distribution.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#anycast_ip_list_id CcDistribution#anycast_ip_list_id}
    */
    readonly anycastIpListId?: string;
    /**
    * A complex type that contains zero or more ``CacheBehavior`` elements.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#cache_behaviors CcDistribution#cache_behaviors}
    */
    readonly cacheBehaviors?: CacheBehaviorProperty[] | cdktn.IResolvable;
    /**
    * Configuration for cache tag extraction from origin responses. When specified, CloudFront reads the header named in ``HeaderName`` from origin responses and stores the comma-separated values as cache tags on the object.
    *  Distributions without ``CacheTagConfig`` do not extract tags. When ``CacheTagConfig`` is removed from a distribution via ``UpdateDistribution``, CloudFront stops extracting tags from origin responses.
    *   Changing the ``HeaderName`` on an existing distribution does not retroactively affect previously cached objects. Tag-based invalidations will not apply to objects already cached using a previous header. To ensure tag invalidations function after updating the header name, use path-based invalidations to recache all objects that use cache tags.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#cache_tag_config CcDistribution#cache_tag_config}
    */
    readonly cacheTagConfig?: CacheTagConfigProperty;
    /**
    * An alias for the CF distribution's domain name.
    *   This property is legacy. We recommend that you use [Aliases](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-cloudfront-distribution-distributionconfig.html#cfn-cloudfront-distribution-distributionconfig-aliases) instead.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#cnames CcDistribution#cnames}
    */
    readonly cnames?: string[];
    /**
    * A comment to describe the distribution. The comment cannot be longer than 128 characters.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#comment CcDistribution#comment}
    */
    readonly comment?: string;
    /**
    * The distribution's connection function association.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#connection_function_association CcDistribution#connection_function_association}
    */
    readonly connectionFunctionAssociation?: ConnectionFunctionAssociationProperty;
    /**
    * This field specifies whether the connection mode is through a standard distribution (direct) or a multi-tenant distribution with distribution tenants (tenant-only).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#connection_mode CcDistribution#connection_mode}
    */
    readonly connectionMode?: string;
    /**
    * This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.
    *   The identifier of a continuous deployment policy. For more information, see ``CreateContinuousDeploymentPolicy``.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#continuous_deployment_policy_id CcDistribution#continuous_deployment_policy_id}
    */
    readonly continuousDeploymentPolicyId?: string;
    /**
    * A complex type that controls the following:
    *   +  Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.
    *   +  How long CloudFront caches HTTP status codes in the 4xx and 5xx range.
    *   
    *  For more information about custom error pages, see [Customizing Error Responses](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#custom_error_responses CcDistribution#custom_error_responses}
    */
    readonly customErrorResponses?: CustomErrorResponseProperty[] | cdktn.IResolvable;
    /**
    * The user-defined HTTP server that serves as the origin for content that CF distributes.
    *   This property is legacy. We recommend that you use [Origin](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-cloudfront-distribution-origin.html) instead.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#custom_origin CcDistribution#custom_origin}
    */
    readonly customOrigin?: LegacyCustomOriginProperty;
    /**
    * A complex type that describes the default cache behavior if you don't specify a ``CacheBehavior`` element or if files don't match any of the values of ``PathPattern`` in ``CacheBehavior`` elements. You must create exactly one default cache behavior.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#default_cache_behavior CcDistribution#default_cache_behavior}
    */
    readonly defaultCacheBehavior: DefaultCacheBehaviorProperty;
    /**
    * When a viewer requests the root URL for your distribution, the default root object is the object that you want CloudFront to request from your origin. For example, if your root URL is ``https://www.example.com``, you can specify CloudFront to return the ``index.html`` file as the default root object. You can specify a default root object so that viewers see a specific file or object, instead of another object in your distribution (for example, ``https://www.example.com/product-description.html``). A default root object avoids exposing the contents of your distribution.
    *  You can specify the object name or a path to the object name (for example, ``index.html`` or ``exampleFolderName/index.html``). Your string can't begin with a forward slash (``/``). Only specify the object name or the path to the object.
    *  If you don't want to specify a default root object when you create a distribution, include an empty ``DefaultRootObject`` element.
    *  To delete the default root object from an existing distribution, update the distribution configuration and include an empty ``DefaultRootObject`` element.
    *  To replace the default root object, update the distribution configuration and specify the new object.
    *  For more information about the default root object, see [Specify a default root object](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DefaultRootObject.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#default_root_object CcDistribution#default_root_object}
    */
    readonly defaultRootObject?: string;
    /**
    * From this field, you can enable or disable the selected distribution.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#enabled CcDistribution#enabled}
    */
    readonly enabled: boolean | cdktn.IResolvable;
    /**
    * (Optional) Specify the HTTP version(s) that you want viewers to use to communicate with CF. The default value for new distributions is ``http1.1``.
    *  For viewers and CF to use HTTP/2, viewers must support TLSv1.2 or later, and must support Server Name Indication (SNI).
    *  For viewers and CF to use HTTP/3, viewers must support TLSv1.3 and Server Name Indication (SNI). CF supports HTTP/3 connection migration to allow the viewer to switch networks without losing connection. For more information about connection migration, see [Connection Migration](https://docs.aws.amazon.com/https://www.rfc-editor.org/rfc/rfc9000.html#name-connection-migration) at RFC 9000. For more information about supported TLSv1.3 ciphers, see [Supported protocols and ciphers between viewers and CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#http_version CcDistribution#http_version}
    */
    readonly httpVersion?: string;
    /**
    * To use this field for a multi-tenant distribution, use a connection group instead. For more information, see [ConnectionGroup](https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_ConnectionGroup.html).
    *   If you want CloudFront to respond to IPv6 DNS requests with an IPv6 address for your distribution, specify ``true``. If you specify ``false``, CloudFront responds to IPv6 DNS requests with the DNS response code ``NOERROR`` and with no IP addresses. This allows viewers to submit a second request, for an IPv4 address for your distribution.
    *  In general, you should enable IPv6 if you have users on IPv6 networks who want to access your content. However, if you're using signed URLs or signed cookies to restrict access to your content, and if you're using a custom policy that includes the ``IpAddress`` parameter to restrict the IP addresses that can access your content, don't enable IPv6. If you want to restrict access to some content by IP address and not restrict access to other content (or restrict access but not by IP address), you can create two distributions. For more information, see [Creating a Signed URL Using a Custom Policy](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-creating-signed-url-custom-policy.html) in the *Amazon CloudFront Developer Guide*.
    *  If you're using an R53AWSIntlong alias resource record set to route traffic to your CloudFront distribution, you need to create a second alias resource record set when both of the following are true:
    *   +  You enable IPv6 for the distribution
    *   +  You're using alternate domain names in the URLs for your objects
    *   
    *  For more information, see [Routing Traffic to an Amazon CloudFront Web Distribution by Using Your Domain Name](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-cloudfront-distribution.html) in the *Developer Guide*.
    *  If you created a CNAME resource record set, either with R53AWSIntlong or with another DNS service, you don't need to make any changes. A CNAME record will route traffic to your distribution regardless of the IP address format of the viewer request.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#ipv6_enabled CcDistribution#ipv6_enabled}
    */
    readonly ipv6Enabled?: boolean | cdktn.IResolvable;
    /**
    * A complex type that controls whether access logs are written for the distribution.
    *  For more information about logging, see [Access Logs](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/AccessLogs.html) in the *Amazon CloudFront Developer Guide*.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#logging CcDistribution#logging}
    */
    readonly logging?: LoggingProperty;
    /**
    * A complex type that contains information about origin groups for this distribution.
    *  Specify a value for either the ``Origins`` or ``OriginGroups`` property.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origin_groups CcDistribution#origin_groups}
    */
    readonly originGroups?: OriginGroupsProperty;
    /**
    * A complex type that contains information about origins for this distribution.
    *  Specify a value for either the ``Origins`` or ``OriginGroups`` property.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#origins CcDistribution#origins}
    */
    readonly origins?: OriginProperty[] | cdktn.IResolvable;
    /**
    * This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.
    *   The price class that corresponds with the maximum price that you want to pay for CloudFront service. If you specify ``PriceClass_All``, CloudFront responds to requests for your objects from all CloudFront edge locations.
    *  If you specify a price class other than ``PriceClass_All``, CloudFront serves your objects from the CloudFront edge location that has the lowest latency among the edge locations in your price class. Viewers who are in or near regions that are excluded from your specified price class may encounter slower performance.
    *  For more information about price classes, see [Choosing the Price Class for a CloudFront Distribution](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PriceClass.html) in the *Amazon CloudFront Developer Guide*. For information about CloudFront pricing, including how price classes (such as Price Class 100) map to CloudFront regions, see [Amazon CloudFront Pricing](https://docs.aws.amazon.com/cloudfront/pricing/).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#price_class CcDistribution#price_class}
    */
    readonly priceClass?: string;
    /**
    * A complex type that identifies ways in which you want to restrict distribution of your content.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#restrictions CcDistribution#restrictions}
    */
    readonly restrictions?: RestrictionsProperty;
    /**
    * The origin as an S3 bucket.
    *   This property is legacy. We recommend that you use [Origin](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-cloudfront-distribution-origin.html) instead.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#s3_origin CcDistribution#s3_origin}
    */
    readonly s3Origin?: LegacyS3OriginProperty;
    /**
    * This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.
    *   A Boolean that indicates whether this is a staging distribution. When this value is ``true``, this is a staging distribution. When this value is ``false``, this is not a staging distribution.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#staging CcDistribution#staging}
    */
    readonly staging?: boolean | cdktn.IResolvable;
    /**
    * This field only supports multi-tenant distributions. You can't specify this field for standard distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.
    *   A distribution tenant configuration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#tenant_config CcDistribution#tenant_config}
    */
    readonly tenantConfig?: TenantConfigProperty;
    /**
    * A complex type that determines the distribution's SSL/TLS configuration for communicating with viewers.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#viewer_certificate CcDistribution#viewer_certificate}
    */
    readonly viewerCertificate?: ViewerCertificateProperty;
    /**
    * The distribution's viewer mTLS configuration.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#viewer_mtls_config CcDistribution#viewer_mtls_config}
    */
    readonly viewerMtlsConfig?: ViewerMtlsConfigProperty;
    /**
    * Multi-tenant distributions only support WAF V2 web ACLs.
    *   A unique identifier that specifies the WAF web ACL, if any, to associate with this distribution. To specify a web ACL created using the latest version of WAF, use the ACL ARN, for example ``arn:aws:wafv2:us-east-1:123456789012:global/webacl/ExampleWebACL/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111``. To specify a web ACL created using WAF Classic, use the ACL ID, for example ``a1b2c3d4-5678-90ab-cdef-EXAMPLE11111``.
    *  WAF is a web application firewall that lets you monitor the HTTP and HTTPS requests that are forwarded to CloudFront, and lets you control access to your content. Based on conditions that you specify, such as the IP addresses that requests originate from or the values of query strings, CloudFront responds to requests either with the requested content or with an HTTP 403 status code (Forbidden). You can also configure CloudFront to return a custom error page when a request is blocked. For more information about WAF, see the [Developer Guide](https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html).
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#web_acl_id CcDistribution#web_acl_id}
    */
    readonly webAclId?: string;
}
export class DistributionConfigPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DistributionConfigProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._aliases !== undefined) {
            hasAnyValues = true;
            internalValueResult.aliases = this._aliases;
        }
        if (this._anycastIpListId !== undefined) {
            hasAnyValues = true;
            internalValueResult.anycastIpListId = this._anycastIpListId;
        }
        if (this._cacheBehaviors?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.cacheBehaviors = this._cacheBehaviors?.internalValue;
        }
        if (this._cacheTagConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.cacheTagConfig = this._cacheTagConfig?.internalValue;
        }
        if (this._cnames !== undefined) {
            hasAnyValues = true;
            internalValueResult.cnames = this._cnames;
        }
        if (this._comment !== undefined) {
            hasAnyValues = true;
            internalValueResult.comment = this._comment;
        }
        if (this._connectionFunctionAssociation?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.connectionFunctionAssociation = this._connectionFunctionAssociation?.internalValue;
        }
        if (this._connectionMode !== undefined) {
            hasAnyValues = true;
            internalValueResult.connectionMode = this._connectionMode;
        }
        if (this._continuousDeploymentPolicyId !== undefined) {
            hasAnyValues = true;
            internalValueResult.continuousDeploymentPolicyId = this._continuousDeploymentPolicyId;
        }
        if (this._customErrorResponses?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.customErrorResponses = this._customErrorResponses?.internalValue;
        }
        if (this._customOrigin?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.customOrigin = this._customOrigin?.internalValue;
        }
        if (this._defaultCacheBehavior?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.defaultCacheBehavior = this._defaultCacheBehavior?.internalValue;
        }
        if (this._defaultRootObject !== undefined) {
            hasAnyValues = true;
            internalValueResult.defaultRootObject = this._defaultRootObject;
        }
        if (this._enabled !== undefined) {
            hasAnyValues = true;
            internalValueResult.enabled = this._enabled;
        }
        if (this._httpVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.httpVersion = this._httpVersion;
        }
        if (this._ipv6Enabled !== undefined) {
            hasAnyValues = true;
            internalValueResult.ipv6Enabled = this._ipv6Enabled;
        }
        if (this._logging?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.logging = this._logging?.internalValue;
        }
        if (this._originGroups?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.originGroups = this._originGroups?.internalValue;
        }
        if (this._origins?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.origins = this._origins?.internalValue;
        }
        if (this._priceClass !== undefined) {
            hasAnyValues = true;
            internalValueResult.priceClass = this._priceClass;
        }
        if (this._restrictions?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.restrictions = this._restrictions?.internalValue;
        }
        if (this._s3Origin?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.s3Origin = this._s3Origin?.internalValue;
        }
        if (this._staging !== undefined) {
            hasAnyValues = true;
            internalValueResult.staging = this._staging;
        }
        if (this._tenantConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.tenantConfig = this._tenantConfig?.internalValue;
        }
        if (this._viewerCertificate?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.viewerCertificate = this._viewerCertificate?.internalValue;
        }
        if (this._viewerMtlsConfig?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.viewerMtlsConfig = this._viewerMtlsConfig?.internalValue;
        }
        if (this._webAclId !== undefined) {
            hasAnyValues = true;
            internalValueResult.webAclId = this._webAclId;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DistributionConfigProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._aliases = undefined;
            this._anycastIpListId = undefined;
            this._cacheBehaviors.internalValue = undefined;
            this._cacheTagConfig.internalValue = undefined;
            this._cnames = undefined;
            this._comment = undefined;
            this._connectionFunctionAssociation.internalValue = undefined;
            this._connectionMode = undefined;
            this._continuousDeploymentPolicyId = undefined;
            this._customErrorResponses.internalValue = undefined;
            this._customOrigin.internalValue = undefined;
            this._defaultCacheBehavior.internalValue = undefined;
            this._defaultRootObject = undefined;
            this._enabled = undefined;
            this._httpVersion = undefined;
            this._ipv6Enabled = undefined;
            this._logging.internalValue = undefined;
            this._originGroups.internalValue = undefined;
            this._origins.internalValue = undefined;
            this._priceClass = undefined;
            this._restrictions.internalValue = undefined;
            this._s3Origin.internalValue = undefined;
            this._staging = undefined;
            this._tenantConfig.internalValue = undefined;
            this._viewerCertificate.internalValue = undefined;
            this._viewerMtlsConfig.internalValue = undefined;
            this._webAclId = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._aliases = value.aliases;
            this._anycastIpListId = value.anycastIpListId;
            this._cacheBehaviors.internalValue = value.cacheBehaviors;
            this._cacheTagConfig.internalValue = value.cacheTagConfig;
            this._cnames = value.cnames;
            this._comment = value.comment;
            this._connectionFunctionAssociation.internalValue = value.connectionFunctionAssociation;
            this._connectionMode = value.connectionMode;
            this._continuousDeploymentPolicyId = value.continuousDeploymentPolicyId;
            this._customErrorResponses.internalValue = value.customErrorResponses;
            this._customOrigin.internalValue = value.customOrigin;
            this._defaultCacheBehavior.internalValue = value.defaultCacheBehavior;
            this._defaultRootObject = value.defaultRootObject;
            this._enabled = value.enabled;
            this._httpVersion = value.httpVersion;
            this._ipv6Enabled = value.ipv6Enabled;
            this._logging.internalValue = value.logging;
            this._originGroups.internalValue = value.originGroups;
            this._origins.internalValue = value.origins;
            this._priceClass = value.priceClass;
            this._restrictions.internalValue = value.restrictions;
            this._s3Origin.internalValue = value.s3Origin;
            this._staging = value.staging;
            this._tenantConfig.internalValue = value.tenantConfig;
            this._viewerCertificate.internalValue = value.viewerCertificate;
            this._viewerMtlsConfig.internalValue = value.viewerMtlsConfig;
            this._webAclId = value.webAclId;
        }
    }

    // aliases - computed: true, optional: true, required: false
    private _aliases?: string[]; 
    public get aliases() {
        return this.getListAttribute('aliases');
    }
    public set aliases(value: string[]) {
        this._aliases = value;
    }
    public resetAliases() {
        this._aliases = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get aliasesInput() {
        return this._aliases;
    }

    // anycast_ip_list_id - computed: true, optional: true, required: false
    private _anycastIpListId?: string; 
    public get anycastIpListId() {
        return this.getStringAttribute('anycast_ip_list_id');
    }
    public set anycastIpListId(value: string) {
        this._anycastIpListId = value;
    }
    public resetAnycastIpListId() {
        this._anycastIpListId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get anycastIpListIdInput() {
        return this._anycastIpListId;
    }

    // cache_behaviors - computed: true, optional: true, required: false
    private _cacheBehaviors = new CacheBehaviorPropertyList(this, "cache_behaviors", false);
    public get cacheBehaviors() {
        return this._cacheBehaviors;
    }
    public putCacheBehaviors(value: CacheBehaviorProperty[] | cdktn.IResolvable) {
        this._cacheBehaviors.internalValue = value;
    }
    public resetCacheBehaviors() {
        this._cacheBehaviors.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cacheBehaviorsInput() {
        return this._cacheBehaviors.internalValue;
    }

    // cache_tag_config - computed: true, optional: true, required: false
    private _cacheTagConfig = new CacheTagConfigPropertyOutputReference(this, "cache_tag_config");
    public get cacheTagConfig() {
        return this._cacheTagConfig;
    }
    public putCacheTagConfig(value: CacheTagConfigProperty) {
        this._cacheTagConfig.internalValue = value;
    }
    public resetCacheTagConfig() {
        this._cacheTagConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cacheTagConfigInput() {
        return this._cacheTagConfig.internalValue;
    }

    // cnames - computed: true, optional: true, required: false
    private _cnames?: string[]; 
    public get cnames() {
        return this.getListAttribute('cnames');
    }
    public set cnames(value: string[]) {
        this._cnames = value;
    }
    public resetCnames() {
        this._cnames = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get cnamesInput() {
        return this._cnames;
    }

    // comment - computed: true, optional: true, required: false
    private _comment?: string; 
    public get comment() {
        return this.getStringAttribute('comment');
    }
    public set comment(value: string) {
        this._comment = value;
    }
    public resetComment() {
        this._comment = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get commentInput() {
        return this._comment;
    }

    // connection_function_association - computed: true, optional: true, required: false
    private _connectionFunctionAssociation = new ConnectionFunctionAssociationPropertyOutputReference(this, "connection_function_association");
    public get connectionFunctionAssociation() {
        return this._connectionFunctionAssociation;
    }
    public putConnectionFunctionAssociation(value: ConnectionFunctionAssociationProperty) {
        this._connectionFunctionAssociation.internalValue = value;
    }
    public resetConnectionFunctionAssociation() {
        this._connectionFunctionAssociation.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get connectionFunctionAssociationInput() {
        return this._connectionFunctionAssociation.internalValue;
    }

    // connection_mode - computed: true, optional: true, required: false
    private _connectionMode?: string; 
    public get connectionMode() {
        return this.getStringAttribute('connection_mode');
    }
    public set connectionMode(value: string) {
        this._connectionMode = value;
    }
    public resetConnectionMode() {
        this._connectionMode = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get connectionModeInput() {
        return this._connectionMode;
    }

    // continuous_deployment_policy_id - computed: true, optional: true, required: false
    private _continuousDeploymentPolicyId?: string; 
    public get continuousDeploymentPolicyId() {
        return this.getStringAttribute('continuous_deployment_policy_id');
    }
    public set continuousDeploymentPolicyId(value: string) {
        this._continuousDeploymentPolicyId = value;
    }
    public resetContinuousDeploymentPolicyId() {
        this._continuousDeploymentPolicyId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get continuousDeploymentPolicyIdInput() {
        return this._continuousDeploymentPolicyId;
    }

    // custom_error_responses - computed: true, optional: true, required: false
    private _customErrorResponses = new CustomErrorResponsePropertyList(this, "custom_error_responses", false);
    public get customErrorResponses() {
        return this._customErrorResponses;
    }
    public putCustomErrorResponses(value: CustomErrorResponseProperty[] | cdktn.IResolvable) {
        this._customErrorResponses.internalValue = value;
    }
    public resetCustomErrorResponses() {
        this._customErrorResponses.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get customErrorResponsesInput() {
        return this._customErrorResponses.internalValue;
    }

    // custom_origin - computed: true, optional: true, required: false
    private _customOrigin = new LegacyCustomOriginPropertyOutputReference(this, "custom_origin");
    public get customOrigin() {
        return this._customOrigin;
    }
    public putCustomOrigin(value: LegacyCustomOriginProperty) {
        this._customOrigin.internalValue = value;
    }
    public resetCustomOrigin() {
        this._customOrigin.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get customOriginInput() {
        return this._customOrigin.internalValue;
    }

    // default_cache_behavior - computed: false, optional: false, required: true
    private _defaultCacheBehavior = new DefaultCacheBehaviorPropertyOutputReference(this, "default_cache_behavior");
    public get defaultCacheBehavior() {
        return this._defaultCacheBehavior;
    }
    public putDefaultCacheBehavior(value: DefaultCacheBehaviorProperty) {
        this._defaultCacheBehavior.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get defaultCacheBehaviorInput() {
        return this._defaultCacheBehavior.internalValue;
    }

    // default_root_object - computed: true, optional: true, required: false
    private _defaultRootObject?: string; 
    public get defaultRootObject() {
        return this.getStringAttribute('default_root_object');
    }
    public set defaultRootObject(value: string) {
        this._defaultRootObject = value;
    }
    public resetDefaultRootObject() {
        this._defaultRootObject = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get defaultRootObjectInput() {
        return this._defaultRootObject;
    }

    // enabled - computed: false, optional: false, required: true
    private _enabled?: boolean | cdktn.IResolvable; 
    public get enabled() {
        return this.getBooleanAttribute('enabled');
    }
    public set enabled(value: boolean | cdktn.IResolvable) {
        this._enabled = value;
    }
    // Temporarily expose input value. Use with caution.
    public get enabledInput() {
        return this._enabled;
    }

    // http_version - computed: true, optional: true, required: false
    private _httpVersion?: string; 
    public get httpVersion() {
        return this.getStringAttribute('http_version');
    }
    public set httpVersion(value: string) {
        this._httpVersion = value;
    }
    public resetHttpVersion() {
        this._httpVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get httpVersionInput() {
        return this._httpVersion;
    }

    // ipv6_enabled - computed: true, optional: true, required: false
    private _ipv6Enabled?: boolean | cdktn.IResolvable; 
    public get ipv6Enabled() {
        return this.getBooleanAttribute('ipv6_enabled');
    }
    public set ipv6Enabled(value: boolean | cdktn.IResolvable) {
        this._ipv6Enabled = value;
    }
    public resetIpv6Enabled() {
        this._ipv6Enabled = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get ipv6EnabledInput() {
        return this._ipv6Enabled;
    }

    // logging - computed: true, optional: true, required: false
    private _logging = new LoggingPropertyOutputReference(this, "logging");
    public get logging() {
        return this._logging;
    }
    public putLogging(value: LoggingProperty) {
        this._logging.internalValue = value;
    }
    public resetLogging() {
        this._logging.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get loggingInput() {
        return this._logging.internalValue;
    }

    // origin_groups - computed: true, optional: true, required: false
    private _originGroups = new OriginGroupsPropertyOutputReference(this, "origin_groups");
    public get originGroups() {
        return this._originGroups;
    }
    public putOriginGroups(value: OriginGroupsProperty) {
        this._originGroups.internalValue = value;
    }
    public resetOriginGroups() {
        this._originGroups.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originGroupsInput() {
        return this._originGroups.internalValue;
    }

    // origins - computed: true, optional: true, required: false
    private _origins = new OriginPropertyList(this, "origins", false);
    public get origins() {
        return this._origins;
    }
    public putOrigins(value: OriginProperty[] | cdktn.IResolvable) {
        this._origins.internalValue = value;
    }
    public resetOrigins() {
        this._origins.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get originsInput() {
        return this._origins.internalValue;
    }

    // price_class - computed: true, optional: true, required: false
    private _priceClass?: string; 
    public get priceClass() {
        return this.getStringAttribute('price_class');
    }
    public set priceClass(value: string) {
        this._priceClass = value;
    }
    public resetPriceClass() {
        this._priceClass = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get priceClassInput() {
        return this._priceClass;
    }

    // restrictions - computed: true, optional: true, required: false
    private _restrictions = new RestrictionsPropertyOutputReference(this, "restrictions");
    public get restrictions() {
        return this._restrictions;
    }
    public putRestrictions(value: RestrictionsProperty) {
        this._restrictions.internalValue = value;
    }
    public resetRestrictions() {
        this._restrictions.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get restrictionsInput() {
        return this._restrictions.internalValue;
    }

    // s3_origin - computed: true, optional: true, required: false
    private _s3Origin = new LegacyS3OriginPropertyOutputReference(this, "s3_origin");
    public get s3Origin() {
        return this._s3Origin;
    }
    public putS3Origin(value: LegacyS3OriginProperty) {
        this._s3Origin.internalValue = value;
    }
    public resetS3Origin() {
        this._s3Origin.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get s3OriginInput() {
        return this._s3Origin.internalValue;
    }

    // staging - computed: true, optional: true, required: false
    private _staging?: boolean | cdktn.IResolvable; 
    public get staging() {
        return this.getBooleanAttribute('staging');
    }
    public set staging(value: boolean | cdktn.IResolvable) {
        this._staging = value;
    }
    public resetStaging() {
        this._staging = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get stagingInput() {
        return this._staging;
    }

    // tenant_config - computed: true, optional: true, required: false
    private _tenantConfig = new TenantConfigPropertyOutputReference(this, "tenant_config");
    public get tenantConfig() {
        return this._tenantConfig;
    }
    public putTenantConfig(value: TenantConfigProperty) {
        this._tenantConfig.internalValue = value;
    }
    public resetTenantConfig() {
        this._tenantConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get tenantConfigInput() {
        return this._tenantConfig.internalValue;
    }

    // viewer_certificate - computed: true, optional: true, required: false
    private _viewerCertificate = new ViewerCertificatePropertyOutputReference(this, "viewer_certificate");
    public get viewerCertificate() {
        return this._viewerCertificate;
    }
    public putViewerCertificate(value: ViewerCertificateProperty) {
        this._viewerCertificate.internalValue = value;
    }
    public resetViewerCertificate() {
        this._viewerCertificate.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get viewerCertificateInput() {
        return this._viewerCertificate.internalValue;
    }

    // viewer_mtls_config - computed: true, optional: true, required: false
    private _viewerMtlsConfig = new ViewerMtlsConfigPropertyOutputReference(this, "viewer_mtls_config");
    public get viewerMtlsConfig() {
        return this._viewerMtlsConfig;
    }
    public putViewerMtlsConfig(value: ViewerMtlsConfigProperty) {
        this._viewerMtlsConfig.internalValue = value;
    }
    public resetViewerMtlsConfig() {
        this._viewerMtlsConfig.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get viewerMtlsConfigInput() {
        return this._viewerMtlsConfig.internalValue;
    }

    // web_acl_id - computed: true, optional: true, required: false
    private _webAclId?: string; 
    public get webAclId() {
        return this.getStringAttribute('web_acl_id');
    }
    public set webAclId(value: string) {
        this._webAclId = value;
    }
    public resetWebAclId() {
        this._webAclId = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get webAclIdInput() {
        return this._webAclId;
    }
}
export interface TagProperty {
    /**
    * A string that contains ``Tag`` key.
    *  The string length should be between 1 and 128 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#key CcDistribution#key}
    */
    readonly key?: string;
    /**
    * A string that contains an optional ``Tag`` value.
    *  The string length should be between 0 and 256 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.0/docs/resources/cloudfront_distribution#value CcDistribution#value}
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

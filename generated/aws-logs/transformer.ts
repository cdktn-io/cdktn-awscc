// Copyright (c) cdktn-io
// SPDX-License-Identifier: MPL-2.0
// generated from terraform resource schema (awscc provider) — do not edit by hand
// https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';
import * as cfnRuntime from '../_from-cfn';
export interface CcTransformerProps extends cdktn.TerraformMetaArguments {
    /**
    * Existing log group that you want to associate with this transformer.
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#log_group_identifier CcTransformer#log_group_identifier}
    */
    readonly logGroupIdentifier: string;
    /**
    * List of processors in a transformer
    *
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#transformer_config CcTransformer#transformer_config}
    */
    readonly transformerConfig: CcTransformer.ProcessorProperty[] | cdktn.IResolvable;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer awscc_logs_transformer}
*/
export class CcTransformer extends cdktn.TerraformResource {

    // =================
    // STATIC PROPERTIES
    // =================
    public static readonly tfResourceType = "awscc_logs_transformer";

    // ==============
    // STATIC Methods
    // ==============
    /**
    * Generates CDKTN code for importing a CcTransformer resource upon running "cdktn plan <stack-name>"
    * @param scope The scope in which to define this construct
    * @param importToId The construct id used in the generated config for the CcTransformer to import
    * @param importFromId The id of the existing CcTransformer that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#import import section} in the documentation of this resource for the id to use
    * @param provider? Optional instance of the provider where the CcTransformer to import is found
    */
    public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "awscc_logs_transformer", importId: importFromId, provider });
      }

    /** @internal */
    public static get _CFN_SHAPE(): cfnRuntime.CfnShape { return {v:1,t:"AWS::Logs::Transformer",l:[
        {LogGroupIdentifier:1,TransformerConfig:"[@1]"},
        {AddKeys:"@2",CopyValue:"@4",Csv:"@6",DateTimeConverter:"@7",DeleteKeys:"@8",Grok:"@9",ListToMap:"@10",LowerCaseString:"@8",MoveKeys:"@4",ParseCloudfront:"@11",ParseJSON:"@12",ParseKeyValue:"@13",ParsePostgres:"@11",ParseRoute53:["@11","parse_route_53"],ParseToOCSF:"@14",ParseVPC:"@11",ParseWAF:"@11",RenameKeys:"@15",SplitString:"@17",SubstituteString:"@19",TrimString:"@8",TypeConverter:"@21",UpperCaseString:"@8"},
        {Entries:"(@3)"},
        {Key:1,OverwriteIfExists:"b",Value:1},
        {Entries:"[@5]"},
        {OverwriteIfExists:"b",Source:1,Target:1},
        {Columns:"[s]",Delimiter:1,QuoteCharacter:1,Source:1},
        {Locale:1,MatchPatterns:"(s)",Source:1,SourceTimezone:1,Target:1,TargetFormat:1,TargetTimezone:1},
        {WithKeys:"(s)"},
        {Match:1,Source:1},
        {Flatten:"b",FlattenedElement:1,Key:1,Source:1,Target:1,ValueKey:1},
        {Source:1},
        {Destination:1,Source:1},
        {Destination:1,FieldDelimiter:1,KeyPrefix:1,KeyValueDelimiter:1,NonMatchValue:1,OverwriteIfExists:"b",Source:1},
        {EventSource:1,MappingVersion:1,OcsfVersion:1,Source:1},
        {Entries:"[@16]"},
        {Key:1,OverwriteIfExists:"b",RenameTo:1},
        {Entries:"[@18]"},
        {Delimiter:1,Source:1},
        {Entries:"[@20]"},
        {From:1,Source:1,To:1},
        {Entries:"[@22]"},
        {Key:1,Type:1}
    ]}; }
    /** @internal */
    public static _fromCfn(scope: Construct, id: string, props: any, options?: cfnRuntime.FromCfnOptions): CcTransformer { return cfnRuntime.fromCfn(CcTransformer, scope, id, props, options); }

    // ===========
    // INITIALIZER
    // ===========

    /**
    * Create a new {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer awscc_logs_transformer} Resource
    *
    * @param scope The scope in which to define this construct
    * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
    * @param options CcTransformerProps
    */
    public constructor(scope: Construct, id: string, config: CcTransformerProps) {
        super(scope, id, {
            terraformResourceType: 'awscc_logs_transformer',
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
    public _hydrate(config: CcTransformerProps) {
        if (config.logGroupIdentifier !== undefined) { this._logGroupIdentifier = config.logGroupIdentifier; }
        if (config.transformerConfig !== undefined) { this._transformerConfig.internalValue = config.transformerConfig; }
    }

    /** @internal */
    public _hydrateFromCfn(props: any, options?: cfnRuntime.FromCfnOptions): void { cfnRuntime.hydrateFromCfn(this, props, options); }

    // ==========
    // ATTRIBUTES
    // ==========

    // id - computed: true, optional: false, required: false
    public get id() {
        return this.getStringAttribute('id');
    }

    // log_group_identifier - computed: false, optional: false, required: true
    private _logGroupIdentifier?: string; 
    public get logGroupIdentifier() {
        return this.getStringAttribute('log_group_identifier');
    }
    public set logGroupIdentifier(value: string) {
        this._logGroupIdentifier = value;
    }
    // Temporarily expose input value. Use with caution.
    public get logGroupIdentifierInput() {
        return this._logGroupIdentifier;
    }

    // transformer_config - computed: false, optional: false, required: true
    private _transformerConfig = new CcTransformer.ProcessorPropertyList(this, "transformer_config", false);
    public get transformerConfig() {
        return this._transformerConfig;
    }
    public putTransformerConfig(value: CcTransformer.ProcessorProperty[] | cdktn.IResolvable) {
        this._transformerConfig.internalValue = value;
    }
    // Temporarily expose input value. Use with caution.
    public get transformerConfigInput() {
        return this._transformerConfig.internalValue;
    }

    // =========
    // SYNTHESIS
    // =========

    protected synthesizeAttributes(): { [name: string]: any } {
        return {
            log_group_identifier: cdktn.stringToTerraform(this._logGroupIdentifier),
            transformer_config: cdktn.listMapper(ccTransformerProcessorPropertyToTerraform, false)(this._transformerConfig.internalValue),
        };
    }

    protected synthesizeHclAttributes(): { [name: string]: any } {
        const attrs = {
            log_group_identifier: {
                value: cdktn.stringToHclTerraform(this._logGroupIdentifier),
                isBlock: false,
                type: "simple",
                storageClassType: "string",
            },
            transformer_config: {
                value: cdktn.listMapperHcl(ccTransformerProcessorPropertyToHclTerraform, false)(this._transformerConfig.internalValue),
                isBlock: true,
                type: "list",
                storageClassType: "CcTransformer.ProcessorPropertyList",
            },
        };

        // remove undefined attributes
        return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
    }
}

export function ccTransformerAddKeyEntryPropertyToTerraform(struct?: CcTransformer.AddKeyEntryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        overwrite_if_exists: cdktn.booleanToTerraform(struct!.overwriteIfExists),
        value: cdktn.stringToTerraform(struct!.value),
    }
}


export function ccTransformerAddKeyEntryPropertyToHclTerraform(struct?: CcTransformer.AddKeyEntryProperty | cdktn.IResolvable): any {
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
        overwrite_if_exists: {
            value: cdktn.booleanToHclTerraform(struct!.overwriteIfExists),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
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


export function ccTransformerAddKeysPropertyToTerraform(struct?: CcTransformer.AddKeysProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        entries: cdktn.listMapper(ccTransformerAddKeyEntryPropertyToTerraform, false)(struct!.entries),
    }
}


export function ccTransformerAddKeysPropertyToHclTerraform(struct?: CcTransformer.AddKeysProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        entries: {
            value: cdktn.listMapperHcl(ccTransformerAddKeyEntryPropertyToHclTerraform, false)(struct!.entries),
            isBlock: true,
            type: "set",
            storageClassType: "AddKeyEntryPropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerCopyValueEntryPropertyToTerraform(struct?: CcTransformer.CopyValueEntryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        overwrite_if_exists: cdktn.booleanToTerraform(struct!.overwriteIfExists),
        source: cdktn.stringToTerraform(struct!.source),
        target: cdktn.stringToTerraform(struct!.target),
    }
}


export function ccTransformerCopyValueEntryPropertyToHclTerraform(struct?: CcTransformer.CopyValueEntryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        overwrite_if_exists: {
            value: cdktn.booleanToHclTerraform(struct!.overwriteIfExists),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        source: {
            value: cdktn.stringToHclTerraform(struct!.source),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        target: {
            value: cdktn.stringToHclTerraform(struct!.target),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerCopyValuePropertyToTerraform(struct?: CcTransformer.CopyValueProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        entries: cdktn.listMapper(ccTransformerCopyValueEntryPropertyToTerraform, false)(struct!.entries),
    }
}


export function ccTransformerCopyValuePropertyToHclTerraform(struct?: CcTransformer.CopyValueProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        entries: {
            value: cdktn.listMapperHcl(ccTransformerCopyValueEntryPropertyToHclTerraform, false)(struct!.entries),
            isBlock: true,
            type: "list",
            storageClassType: "CopyValueEntryPropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerCsvPropertyToTerraform(struct?: CcTransformer.CsvProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        columns: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.columns),
        delimiter: cdktn.stringToTerraform(struct!.delimiter),
        quote_character: cdktn.stringToTerraform(struct!.quoteCharacter),
        source: cdktn.stringToTerraform(struct!.source),
    }
}


export function ccTransformerCsvPropertyToHclTerraform(struct?: CcTransformer.CsvProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        columns: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.columns),
            isBlock: false,
            type: "list",
            storageClassType: "stringList",
        },
        delimiter: {
            value: cdktn.stringToHclTerraform(struct!.delimiter),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        quote_character: {
            value: cdktn.stringToHclTerraform(struct!.quoteCharacter),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        source: {
            value: cdktn.stringToHclTerraform(struct!.source),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerDateTimeConverterPropertyToTerraform(struct?: CcTransformer.DateTimeConverterProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        locale: cdktn.stringToTerraform(struct!.locale),
        match_patterns: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.matchPatterns),
        source: cdktn.stringToTerraform(struct!.source),
        source_timezone: cdktn.stringToTerraform(struct!.sourceTimezone),
        target: cdktn.stringToTerraform(struct!.target),
        target_format: cdktn.stringToTerraform(struct!.targetFormat),
        target_timezone: cdktn.stringToTerraform(struct!.targetTimezone),
    }
}


export function ccTransformerDateTimeConverterPropertyToHclTerraform(struct?: CcTransformer.DateTimeConverterProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        locale: {
            value: cdktn.stringToHclTerraform(struct!.locale),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        match_patterns: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.matchPatterns),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
        source: {
            value: cdktn.stringToHclTerraform(struct!.source),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        source_timezone: {
            value: cdktn.stringToHclTerraform(struct!.sourceTimezone),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        target: {
            value: cdktn.stringToHclTerraform(struct!.target),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        target_format: {
            value: cdktn.stringToHclTerraform(struct!.targetFormat),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        target_timezone: {
            value: cdktn.stringToHclTerraform(struct!.targetTimezone),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerDeleteKeysPropertyToTerraform(struct?: CcTransformer.DeleteKeysProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        with_keys: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.withKeys),
    }
}


export function ccTransformerDeleteKeysPropertyToHclTerraform(struct?: CcTransformer.DeleteKeysProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        with_keys: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.withKeys),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerGrokPropertyToTerraform(struct?: CcTransformer.GrokProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        match: cdktn.stringToTerraform(struct!.match),
        source: cdktn.stringToTerraform(struct!.source),
    }
}


export function ccTransformerGrokPropertyToHclTerraform(struct?: CcTransformer.GrokProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        match: {
            value: cdktn.stringToHclTerraform(struct!.match),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        source: {
            value: cdktn.stringToHclTerraform(struct!.source),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerListToMapPropertyToTerraform(struct?: CcTransformer.ListToMapProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        flatten: cdktn.booleanToTerraform(struct!.flatten),
        flattened_element: cdktn.stringToTerraform(struct!.flattenedElement),
        key: cdktn.stringToTerraform(struct!.key),
        source: cdktn.stringToTerraform(struct!.source),
        target: cdktn.stringToTerraform(struct!.target),
        value_key: cdktn.stringToTerraform(struct!.valueKey),
    }
}


export function ccTransformerListToMapPropertyToHclTerraform(struct?: CcTransformer.ListToMapProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        flatten: {
            value: cdktn.booleanToHclTerraform(struct!.flatten),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        flattened_element: {
            value: cdktn.stringToHclTerraform(struct!.flattenedElement),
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
        source: {
            value: cdktn.stringToHclTerraform(struct!.source),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        target: {
            value: cdktn.stringToHclTerraform(struct!.target),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        value_key: {
            value: cdktn.stringToHclTerraform(struct!.valueKey),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerLowerCaseStringPropertyToTerraform(struct?: CcTransformer.LowerCaseStringProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        with_keys: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.withKeys),
    }
}


export function ccTransformerLowerCaseStringPropertyToHclTerraform(struct?: CcTransformer.LowerCaseStringProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        with_keys: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.withKeys),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerMoveKeyEntryPropertyToTerraform(struct?: CcTransformer.MoveKeyEntryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        overwrite_if_exists: cdktn.booleanToTerraform(struct!.overwriteIfExists),
        source: cdktn.stringToTerraform(struct!.source),
        target: cdktn.stringToTerraform(struct!.target),
    }
}


export function ccTransformerMoveKeyEntryPropertyToHclTerraform(struct?: CcTransformer.MoveKeyEntryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        overwrite_if_exists: {
            value: cdktn.booleanToHclTerraform(struct!.overwriteIfExists),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        source: {
            value: cdktn.stringToHclTerraform(struct!.source),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        target: {
            value: cdktn.stringToHclTerraform(struct!.target),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerMoveKeysPropertyToTerraform(struct?: CcTransformer.MoveKeysProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        entries: cdktn.listMapper(ccTransformerMoveKeyEntryPropertyToTerraform, false)(struct!.entries),
    }
}


export function ccTransformerMoveKeysPropertyToHclTerraform(struct?: CcTransformer.MoveKeysProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        entries: {
            value: cdktn.listMapperHcl(ccTransformerMoveKeyEntryPropertyToHclTerraform, false)(struct!.entries),
            isBlock: true,
            type: "list",
            storageClassType: "MoveKeyEntryPropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerParseCloudfrontPropertyToTerraform(struct?: CcTransformer.ParseCloudfrontProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        source: cdktn.stringToTerraform(struct!.source),
    }
}


export function ccTransformerParseCloudfrontPropertyToHclTerraform(struct?: CcTransformer.ParseCloudfrontProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        source: {
            value: cdktn.stringToHclTerraform(struct!.source),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerParseJSONPropertyToTerraform(struct?: CcTransformer.ParseJSONProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        destination: cdktn.stringToTerraform(struct!.destination),
        source: cdktn.stringToTerraform(struct!.source),
    }
}


export function ccTransformerParseJSONPropertyToHclTerraform(struct?: CcTransformer.ParseJSONProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        destination: {
            value: cdktn.stringToHclTerraform(struct!.destination),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        source: {
            value: cdktn.stringToHclTerraform(struct!.source),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerParseKeyValuePropertyToTerraform(struct?: CcTransformer.ParseKeyValueProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        destination: cdktn.stringToTerraform(struct!.destination),
        field_delimiter: cdktn.stringToTerraform(struct!.fieldDelimiter),
        key_prefix: cdktn.stringToTerraform(struct!.keyPrefix),
        key_value_delimiter: cdktn.stringToTerraform(struct!.keyValueDelimiter),
        non_match_value: cdktn.stringToTerraform(struct!.nonMatchValue),
        overwrite_if_exists: cdktn.booleanToTerraform(struct!.overwriteIfExists),
        source: cdktn.stringToTerraform(struct!.source),
    }
}


export function ccTransformerParseKeyValuePropertyToHclTerraform(struct?: CcTransformer.ParseKeyValueProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        destination: {
            value: cdktn.stringToHclTerraform(struct!.destination),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        field_delimiter: {
            value: cdktn.stringToHclTerraform(struct!.fieldDelimiter),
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
        key_value_delimiter: {
            value: cdktn.stringToHclTerraform(struct!.keyValueDelimiter),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        non_match_value: {
            value: cdktn.stringToHclTerraform(struct!.nonMatchValue),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        overwrite_if_exists: {
            value: cdktn.booleanToHclTerraform(struct!.overwriteIfExists),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        source: {
            value: cdktn.stringToHclTerraform(struct!.source),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerParsePostgresPropertyToTerraform(struct?: CcTransformer.ParsePostgresProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        source: cdktn.stringToTerraform(struct!.source),
    }
}


export function ccTransformerParsePostgresPropertyToHclTerraform(struct?: CcTransformer.ParsePostgresProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        source: {
            value: cdktn.stringToHclTerraform(struct!.source),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerParseRoute53PropertyToTerraform(struct?: CcTransformer.ParseRoute53Property | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        source: cdktn.stringToTerraform(struct!.source),
    }
}


export function ccTransformerParseRoute53PropertyToHclTerraform(struct?: CcTransformer.ParseRoute53Property | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        source: {
            value: cdktn.stringToHclTerraform(struct!.source),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerParseToOCSFPropertyToTerraform(struct?: CcTransformer.ParseToOCSFProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        event_source: cdktn.stringToTerraform(struct!.eventSource),
        mapping_version: cdktn.stringToTerraform(struct!.mappingVersion),
        ocsf_version: cdktn.stringToTerraform(struct!.ocsfVersion),
        source: cdktn.stringToTerraform(struct!.source),
    }
}


export function ccTransformerParseToOCSFPropertyToHclTerraform(struct?: CcTransformer.ParseToOCSFProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        event_source: {
            value: cdktn.stringToHclTerraform(struct!.eventSource),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        mapping_version: {
            value: cdktn.stringToHclTerraform(struct!.mappingVersion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        ocsf_version: {
            value: cdktn.stringToHclTerraform(struct!.ocsfVersion),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        source: {
            value: cdktn.stringToHclTerraform(struct!.source),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerParseVPCPropertyToTerraform(struct?: CcTransformer.ParseVPCProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        source: cdktn.stringToTerraform(struct!.source),
    }
}


export function ccTransformerParseVPCPropertyToHclTerraform(struct?: CcTransformer.ParseVPCProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        source: {
            value: cdktn.stringToHclTerraform(struct!.source),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerParseWAFPropertyToTerraform(struct?: CcTransformer.ParseWAFProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        source: cdktn.stringToTerraform(struct!.source),
    }
}


export function ccTransformerParseWAFPropertyToHclTerraform(struct?: CcTransformer.ParseWAFProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        source: {
            value: cdktn.stringToHclTerraform(struct!.source),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerRenameKeyEntryPropertyToTerraform(struct?: CcTransformer.RenameKeyEntryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        overwrite_if_exists: cdktn.booleanToTerraform(struct!.overwriteIfExists),
        rename_to: cdktn.stringToTerraform(struct!.renameTo),
    }
}


export function ccTransformerRenameKeyEntryPropertyToHclTerraform(struct?: CcTransformer.RenameKeyEntryProperty | cdktn.IResolvable): any {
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
        overwrite_if_exists: {
            value: cdktn.booleanToHclTerraform(struct!.overwriteIfExists),
            isBlock: false,
            type: "simple",
            storageClassType: "boolean",
        },
        rename_to: {
            value: cdktn.stringToHclTerraform(struct!.renameTo),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerRenameKeysPropertyToTerraform(struct?: CcTransformer.RenameKeysProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        entries: cdktn.listMapper(ccTransformerRenameKeyEntryPropertyToTerraform, false)(struct!.entries),
    }
}


export function ccTransformerRenameKeysPropertyToHclTerraform(struct?: CcTransformer.RenameKeysProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        entries: {
            value: cdktn.listMapperHcl(ccTransformerRenameKeyEntryPropertyToHclTerraform, false)(struct!.entries),
            isBlock: true,
            type: "list",
            storageClassType: "RenameKeyEntryPropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerSplitStringEntryPropertyToTerraform(struct?: CcTransformer.SplitStringEntryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        delimiter: cdktn.stringToTerraform(struct!.delimiter),
        source: cdktn.stringToTerraform(struct!.source),
    }
}


export function ccTransformerSplitStringEntryPropertyToHclTerraform(struct?: CcTransformer.SplitStringEntryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        delimiter: {
            value: cdktn.stringToHclTerraform(struct!.delimiter),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        source: {
            value: cdktn.stringToHclTerraform(struct!.source),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerSplitStringPropertyToTerraform(struct?: CcTransformer.SplitStringProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        entries: cdktn.listMapper(ccTransformerSplitStringEntryPropertyToTerraform, false)(struct!.entries),
    }
}


export function ccTransformerSplitStringPropertyToHclTerraform(struct?: CcTransformer.SplitStringProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        entries: {
            value: cdktn.listMapperHcl(ccTransformerSplitStringEntryPropertyToHclTerraform, false)(struct!.entries),
            isBlock: true,
            type: "list",
            storageClassType: "SplitStringEntryPropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerSubstituteStringEntryPropertyToTerraform(struct?: CcTransformer.SubstituteStringEntryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        from: cdktn.stringToTerraform(struct!.from),
        source: cdktn.stringToTerraform(struct!.source),
        to: cdktn.stringToTerraform(struct!.to),
    }
}


export function ccTransformerSubstituteStringEntryPropertyToHclTerraform(struct?: CcTransformer.SubstituteStringEntryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        from: {
            value: cdktn.stringToHclTerraform(struct!.from),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        source: {
            value: cdktn.stringToHclTerraform(struct!.source),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
        to: {
            value: cdktn.stringToHclTerraform(struct!.to),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerSubstituteStringPropertyToTerraform(struct?: CcTransformer.SubstituteStringProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        entries: cdktn.listMapper(ccTransformerSubstituteStringEntryPropertyToTerraform, false)(struct!.entries),
    }
}


export function ccTransformerSubstituteStringPropertyToHclTerraform(struct?: CcTransformer.SubstituteStringProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        entries: {
            value: cdktn.listMapperHcl(ccTransformerSubstituteStringEntryPropertyToHclTerraform, false)(struct!.entries),
            isBlock: true,
            type: "list",
            storageClassType: "SubstituteStringEntryPropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerTrimStringPropertyToTerraform(struct?: CcTransformer.TrimStringProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        with_keys: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.withKeys),
    }
}


export function ccTransformerTrimStringPropertyToHclTerraform(struct?: CcTransformer.TrimStringProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        with_keys: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.withKeys),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerTypeConverterEntryPropertyToTerraform(struct?: CcTransformer.TypeConverterEntryProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        key: cdktn.stringToTerraform(struct!.key),
        type: cdktn.stringToTerraform(struct!.type),
    }
}


export function ccTransformerTypeConverterEntryPropertyToHclTerraform(struct?: CcTransformer.TypeConverterEntryProperty | cdktn.IResolvable): any {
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
        type: {
            value: cdktn.stringToHclTerraform(struct!.type),
            isBlock: false,
            type: "simple",
            storageClassType: "string",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerTypeConverterPropertyToTerraform(struct?: CcTransformer.TypeConverterProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        entries: cdktn.listMapper(ccTransformerTypeConverterEntryPropertyToTerraform, false)(struct!.entries),
    }
}


export function ccTransformerTypeConverterPropertyToHclTerraform(struct?: CcTransformer.TypeConverterProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        entries: {
            value: cdktn.listMapperHcl(ccTransformerTypeConverterEntryPropertyToHclTerraform, false)(struct!.entries),
            isBlock: true,
            type: "list",
            storageClassType: "TypeConverterEntryPropertyList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerUpperCaseStringPropertyToTerraform(struct?: CcTransformer.UpperCaseStringProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        with_keys: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.withKeys),
    }
}


export function ccTransformerUpperCaseStringPropertyToHclTerraform(struct?: CcTransformer.UpperCaseStringProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        with_keys: {
            value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.withKeys),
            isBlock: false,
            type: "set",
            storageClassType: "stringList",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export function ccTransformerProcessorPropertyToTerraform(struct?: CcTransformer.ProcessorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    return {
        add_keys: ccTransformerAddKeysPropertyToTerraform(struct!.addKeys),
        copy_value: ccTransformerCopyValuePropertyToTerraform(struct!.copyValue),
        csv: ccTransformerCsvPropertyToTerraform(struct!.csv),
        date_time_converter: ccTransformerDateTimeConverterPropertyToTerraform(struct!.dateTimeConverter),
        delete_keys: ccTransformerDeleteKeysPropertyToTerraform(struct!.deleteKeys),
        grok: ccTransformerGrokPropertyToTerraform(struct!.grok),
        list_to_map: ccTransformerListToMapPropertyToTerraform(struct!.listToMap),
        lower_case_string: ccTransformerLowerCaseStringPropertyToTerraform(struct!.lowerCaseString),
        move_keys: ccTransformerMoveKeysPropertyToTerraform(struct!.moveKeys),
        parse_cloudfront: ccTransformerParseCloudfrontPropertyToTerraform(struct!.parseCloudfront),
        parse_json: ccTransformerParseJSONPropertyToTerraform(struct!.parseJson),
        parse_key_value: ccTransformerParseKeyValuePropertyToTerraform(struct!.parseKeyValue),
        parse_postgres: ccTransformerParsePostgresPropertyToTerraform(struct!.parsePostgres),
        parse_route_53: ccTransformerParseRoute53PropertyToTerraform(struct!.parseRoute53),
        parse_to_ocsf: ccTransformerParseToOCSFPropertyToTerraform(struct!.parseToOcsf),
        parse_vpc: ccTransformerParseVPCPropertyToTerraform(struct!.parseVpc),
        parse_waf: ccTransformerParseWAFPropertyToTerraform(struct!.parseWaf),
        rename_keys: ccTransformerRenameKeysPropertyToTerraform(struct!.renameKeys),
        split_string: ccTransformerSplitStringPropertyToTerraform(struct!.splitString),
        substitute_string: ccTransformerSubstituteStringPropertyToTerraform(struct!.substituteString),
        trim_string: ccTransformerTrimStringPropertyToTerraform(struct!.trimString),
        type_converter: ccTransformerTypeConverterPropertyToTerraform(struct!.typeConverter),
        upper_case_string: ccTransformerUpperCaseStringPropertyToTerraform(struct!.upperCaseString),
    }
}


export function ccTransformerProcessorPropertyToHclTerraform(struct?: CcTransformer.ProcessorProperty | cdktn.IResolvable): any {
    if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
    if (cdktn.isComplexElement(struct)) {
        throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
    }
    const attrs = {
        add_keys: {
            value: ccTransformerAddKeysPropertyToHclTerraform(struct!.addKeys),
            isBlock: true,
            type: "struct",
            storageClassType: "AddKeysProperty",
        },
        copy_value: {
            value: ccTransformerCopyValuePropertyToHclTerraform(struct!.copyValue),
            isBlock: true,
            type: "struct",
            storageClassType: "CopyValueProperty",
        },
        csv: {
            value: ccTransformerCsvPropertyToHclTerraform(struct!.csv),
            isBlock: true,
            type: "struct",
            storageClassType: "CsvProperty",
        },
        date_time_converter: {
            value: ccTransformerDateTimeConverterPropertyToHclTerraform(struct!.dateTimeConverter),
            isBlock: true,
            type: "struct",
            storageClassType: "DateTimeConverterProperty",
        },
        delete_keys: {
            value: ccTransformerDeleteKeysPropertyToHclTerraform(struct!.deleteKeys),
            isBlock: true,
            type: "struct",
            storageClassType: "DeleteKeysProperty",
        },
        grok: {
            value: ccTransformerGrokPropertyToHclTerraform(struct!.grok),
            isBlock: true,
            type: "struct",
            storageClassType: "GrokProperty",
        },
        list_to_map: {
            value: ccTransformerListToMapPropertyToHclTerraform(struct!.listToMap),
            isBlock: true,
            type: "struct",
            storageClassType: "ListToMapProperty",
        },
        lower_case_string: {
            value: ccTransformerLowerCaseStringPropertyToHclTerraform(struct!.lowerCaseString),
            isBlock: true,
            type: "struct",
            storageClassType: "LowerCaseStringProperty",
        },
        move_keys: {
            value: ccTransformerMoveKeysPropertyToHclTerraform(struct!.moveKeys),
            isBlock: true,
            type: "struct",
            storageClassType: "MoveKeysProperty",
        },
        parse_cloudfront: {
            value: ccTransformerParseCloudfrontPropertyToHclTerraform(struct!.parseCloudfront),
            isBlock: true,
            type: "struct",
            storageClassType: "ParseCloudfrontProperty",
        },
        parse_json: {
            value: ccTransformerParseJSONPropertyToHclTerraform(struct!.parseJson),
            isBlock: true,
            type: "struct",
            storageClassType: "ParseJSONProperty",
        },
        parse_key_value: {
            value: ccTransformerParseKeyValuePropertyToHclTerraform(struct!.parseKeyValue),
            isBlock: true,
            type: "struct",
            storageClassType: "ParseKeyValueProperty",
        },
        parse_postgres: {
            value: ccTransformerParsePostgresPropertyToHclTerraform(struct!.parsePostgres),
            isBlock: true,
            type: "struct",
            storageClassType: "ParsePostgresProperty",
        },
        parse_route_53: {
            value: ccTransformerParseRoute53PropertyToHclTerraform(struct!.parseRoute53),
            isBlock: true,
            type: "struct",
            storageClassType: "ParseRoute53Property",
        },
        parse_to_ocsf: {
            value: ccTransformerParseToOCSFPropertyToHclTerraform(struct!.parseToOcsf),
            isBlock: true,
            type: "struct",
            storageClassType: "ParseToOCSFProperty",
        },
        parse_vpc: {
            value: ccTransformerParseVPCPropertyToHclTerraform(struct!.parseVpc),
            isBlock: true,
            type: "struct",
            storageClassType: "ParseVPCProperty",
        },
        parse_waf: {
            value: ccTransformerParseWAFPropertyToHclTerraform(struct!.parseWaf),
            isBlock: true,
            type: "struct",
            storageClassType: "ParseWAFProperty",
        },
        rename_keys: {
            value: ccTransformerRenameKeysPropertyToHclTerraform(struct!.renameKeys),
            isBlock: true,
            type: "struct",
            storageClassType: "RenameKeysProperty",
        },
        split_string: {
            value: ccTransformerSplitStringPropertyToHclTerraform(struct!.splitString),
            isBlock: true,
            type: "struct",
            storageClassType: "SplitStringProperty",
        },
        substitute_string: {
            value: ccTransformerSubstituteStringPropertyToHclTerraform(struct!.substituteString),
            isBlock: true,
            type: "struct",
            storageClassType: "SubstituteStringProperty",
        },
        trim_string: {
            value: ccTransformerTrimStringPropertyToHclTerraform(struct!.trimString),
            isBlock: true,
            type: "struct",
            storageClassType: "TrimStringProperty",
        },
        type_converter: {
            value: ccTransformerTypeConverterPropertyToHclTerraform(struct!.typeConverter),
            isBlock: true,
            type: "struct",
            storageClassType: "TypeConverterProperty",
        },
        upper_case_string: {
            value: ccTransformerUpperCaseStringPropertyToHclTerraform(struct!.upperCaseString),
            isBlock: true,
            type: "struct",
            storageClassType: "UpperCaseStringProperty",
        },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


export namespace CcTransformer {
export interface AddKeyEntryProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#key CcTransformer#key}
    */
    readonly key?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#overwrite_if_exists CcTransformer#overwrite_if_exists}
    */
    readonly overwriteIfExists?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#value CcTransformer#value}
    */
    readonly value?: string;
}
export class AddKeyEntryPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): AddKeyEntryProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._key !== undefined) {
            hasAnyValues = true;
            internalValueResult.key = this._key;
        }
        if (this._overwriteIfExists !== undefined) {
            hasAnyValues = true;
            internalValueResult.overwriteIfExists = this._overwriteIfExists;
        }
        if (this._value !== undefined) {
            hasAnyValues = true;
            internalValueResult.value = this._value;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AddKeyEntryProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._key = undefined;
            this._overwriteIfExists = undefined;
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
            this._overwriteIfExists = value.overwriteIfExists;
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

    // overwrite_if_exists - computed: true, optional: true, required: false
    private _overwriteIfExists?: boolean | cdktn.IResolvable; 
    public get overwriteIfExists() {
        return this.getBooleanAttribute('overwrite_if_exists');
    }
    public set overwriteIfExists(value: boolean | cdktn.IResolvable) {
        this._overwriteIfExists = value;
    }
    public resetOverwriteIfExists() {
        this._overwriteIfExists = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get overwriteIfExistsInput() {
        return this._overwriteIfExists;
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

export class AddKeyEntryPropertyList extends cdktn.ComplexList {
    public internalValue? : AddKeyEntryProperty[] | cdktn.IResolvable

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
    public get(index: number): AddKeyEntryPropertyOutputReference {
        return new AddKeyEntryPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface AddKeysProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#entries CcTransformer#entries}
    */
    readonly entries?: AddKeyEntryProperty[] | cdktn.IResolvable;
}
export class AddKeysPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): AddKeysProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._entries?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.entries = this._entries?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: AddKeysProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._entries.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._entries.internalValue = value.entries;
        }
    }

    // entries - computed: true, optional: true, required: false
    private _entries = new AddKeyEntryPropertyList(this, "entries", true);
    public get entries() {
        return this._entries;
    }
    public putEntries(value: AddKeyEntryProperty[] | cdktn.IResolvable) {
        this._entries.internalValue = value;
    }
    public resetEntries() {
        this._entries.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get entriesInput() {
        return this._entries.internalValue;
    }
}
export interface CopyValueEntryProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#overwrite_if_exists CcTransformer#overwrite_if_exists}
    */
    readonly overwriteIfExists?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#source CcTransformer#source}
    */
    readonly source?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#target CcTransformer#target}
    */
    readonly target?: string;
}
export class CopyValueEntryPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): CopyValueEntryProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._overwriteIfExists !== undefined) {
            hasAnyValues = true;
            internalValueResult.overwriteIfExists = this._overwriteIfExists;
        }
        if (this._source !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source;
        }
        if (this._target !== undefined) {
            hasAnyValues = true;
            internalValueResult.target = this._target;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CopyValueEntryProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._overwriteIfExists = undefined;
            this._source = undefined;
            this._target = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._overwriteIfExists = value.overwriteIfExists;
            this._source = value.source;
            this._target = value.target;
        }
    }

    // overwrite_if_exists - computed: true, optional: true, required: false
    private _overwriteIfExists?: boolean | cdktn.IResolvable; 
    public get overwriteIfExists() {
        return this.getBooleanAttribute('overwrite_if_exists');
    }
    public set overwriteIfExists(value: boolean | cdktn.IResolvable) {
        this._overwriteIfExists = value;
    }
    public resetOverwriteIfExists() {
        this._overwriteIfExists = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get overwriteIfExistsInput() {
        return this._overwriteIfExists;
    }

    // source - computed: true, optional: true, required: false
    private _source?: string; 
    public get source() {
        return this.getStringAttribute('source');
    }
    public set source(value: string) {
        this._source = value;
    }
    public resetSource() {
        this._source = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source;
    }

    // target - computed: true, optional: true, required: false
    private _target?: string; 
    public get target() {
        return this.getStringAttribute('target');
    }
    public set target(value: string) {
        this._target = value;
    }
    public resetTarget() {
        this._target = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get targetInput() {
        return this._target;
    }
}

export class CopyValueEntryPropertyList extends cdktn.ComplexList {
    public internalValue? : CopyValueEntryProperty[] | cdktn.IResolvable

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
    public get(index: number): CopyValueEntryPropertyOutputReference {
        return new CopyValueEntryPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface CopyValueProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#entries CcTransformer#entries}
    */
    readonly entries?: CopyValueEntryProperty[] | cdktn.IResolvable;
}
export class CopyValuePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): CopyValueProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._entries?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.entries = this._entries?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CopyValueProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._entries.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._entries.internalValue = value.entries;
        }
    }

    // entries - computed: true, optional: true, required: false
    private _entries = new CopyValueEntryPropertyList(this, "entries", false);
    public get entries() {
        return this._entries;
    }
    public putEntries(value: CopyValueEntryProperty[] | cdktn.IResolvable) {
        this._entries.internalValue = value;
    }
    public resetEntries() {
        this._entries.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get entriesInput() {
        return this._entries.internalValue;
    }
}
export interface CsvProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#columns CcTransformer#columns}
    */
    readonly columns?: string[];
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#delimiter CcTransformer#delimiter}
    */
    readonly delimiter?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#quote_character CcTransformer#quote_character}
    */
    readonly quoteCharacter?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#source CcTransformer#source}
    */
    readonly source?: string;
}
export class CsvPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): CsvProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._columns !== undefined) {
            hasAnyValues = true;
            internalValueResult.columns = this._columns;
        }
        if (this._delimiter !== undefined) {
            hasAnyValues = true;
            internalValueResult.delimiter = this._delimiter;
        }
        if (this._quoteCharacter !== undefined) {
            hasAnyValues = true;
            internalValueResult.quoteCharacter = this._quoteCharacter;
        }
        if (this._source !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: CsvProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._columns = undefined;
            this._delimiter = undefined;
            this._quoteCharacter = undefined;
            this._source = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._columns = value.columns;
            this._delimiter = value.delimiter;
            this._quoteCharacter = value.quoteCharacter;
            this._source = value.source;
        }
    }

    // columns - computed: true, optional: true, required: false
    private _columns?: string[]; 
    public get columns() {
        return this.getListAttribute('columns');
    }
    public set columns(value: string[]) {
        this._columns = value;
    }
    public resetColumns() {
        this._columns = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get columnsInput() {
        return this._columns;
    }

    // delimiter - computed: true, optional: true, required: false
    private _delimiter?: string; 
    public get delimiter() {
        return this.getStringAttribute('delimiter');
    }
    public set delimiter(value: string) {
        this._delimiter = value;
    }
    public resetDelimiter() {
        this._delimiter = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get delimiterInput() {
        return this._delimiter;
    }

    // quote_character - computed: true, optional: true, required: false
    private _quoteCharacter?: string; 
    public get quoteCharacter() {
        return this.getStringAttribute('quote_character');
    }
    public set quoteCharacter(value: string) {
        this._quoteCharacter = value;
    }
    public resetQuoteCharacter() {
        this._quoteCharacter = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get quoteCharacterInput() {
        return this._quoteCharacter;
    }

    // source - computed: true, optional: true, required: false
    private _source?: string; 
    public get source() {
        return this.getStringAttribute('source');
    }
    public set source(value: string) {
        this._source = value;
    }
    public resetSource() {
        this._source = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source;
    }
}
export interface DateTimeConverterProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#locale CcTransformer#locale}
    */
    readonly locale?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#match_patterns CcTransformer#match_patterns}
    */
    readonly matchPatterns?: string[];
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#source CcTransformer#source}
    */
    readonly source?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#source_timezone CcTransformer#source_timezone}
    */
    readonly sourceTimezone?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#target CcTransformer#target}
    */
    readonly target?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#target_format CcTransformer#target_format}
    */
    readonly targetFormat?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#target_timezone CcTransformer#target_timezone}
    */
    readonly targetTimezone?: string;
}
export class DateTimeConverterPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DateTimeConverterProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._locale !== undefined) {
            hasAnyValues = true;
            internalValueResult.locale = this._locale;
        }
        if (this._matchPatterns !== undefined) {
            hasAnyValues = true;
            internalValueResult.matchPatterns = this._matchPatterns;
        }
        if (this._source !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source;
        }
        if (this._sourceTimezone !== undefined) {
            hasAnyValues = true;
            internalValueResult.sourceTimezone = this._sourceTimezone;
        }
        if (this._target !== undefined) {
            hasAnyValues = true;
            internalValueResult.target = this._target;
        }
        if (this._targetFormat !== undefined) {
            hasAnyValues = true;
            internalValueResult.targetFormat = this._targetFormat;
        }
        if (this._targetTimezone !== undefined) {
            hasAnyValues = true;
            internalValueResult.targetTimezone = this._targetTimezone;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DateTimeConverterProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._locale = undefined;
            this._matchPatterns = undefined;
            this._source = undefined;
            this._sourceTimezone = undefined;
            this._target = undefined;
            this._targetFormat = undefined;
            this._targetTimezone = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._locale = value.locale;
            this._matchPatterns = value.matchPatterns;
            this._source = value.source;
            this._sourceTimezone = value.sourceTimezone;
            this._target = value.target;
            this._targetFormat = value.targetFormat;
            this._targetTimezone = value.targetTimezone;
        }
    }

    // locale - computed: true, optional: true, required: false
    private _locale?: string; 
    public get locale() {
        return this.getStringAttribute('locale');
    }
    public set locale(value: string) {
        this._locale = value;
    }
    public resetLocale() {
        this._locale = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get localeInput() {
        return this._locale;
    }

    // match_patterns - computed: true, optional: true, required: false
    private _matchPatterns?: string[]; 
    public get matchPatterns() {
        return cdktn.Fn.tolist(this.getListAttribute('match_patterns'));
    }
    public set matchPatterns(value: string[]) {
        this._matchPatterns = value;
    }
    public resetMatchPatterns() {
        this._matchPatterns = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get matchPatternsInput() {
        return this._matchPatterns;
    }

    // source - computed: true, optional: true, required: false
    private _source?: string; 
    public get source() {
        return this.getStringAttribute('source');
    }
    public set source(value: string) {
        this._source = value;
    }
    public resetSource() {
        this._source = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source;
    }

    // source_timezone - computed: true, optional: true, required: false
    private _sourceTimezone?: string; 
    public get sourceTimezone() {
        return this.getStringAttribute('source_timezone');
    }
    public set sourceTimezone(value: string) {
        this._sourceTimezone = value;
    }
    public resetSourceTimezone() {
        this._sourceTimezone = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceTimezoneInput() {
        return this._sourceTimezone;
    }

    // target - computed: true, optional: true, required: false
    private _target?: string; 
    public get target() {
        return this.getStringAttribute('target');
    }
    public set target(value: string) {
        this._target = value;
    }
    public resetTarget() {
        this._target = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get targetInput() {
        return this._target;
    }

    // target_format - computed: true, optional: true, required: false
    private _targetFormat?: string; 
    public get targetFormat() {
        return this.getStringAttribute('target_format');
    }
    public set targetFormat(value: string) {
        this._targetFormat = value;
    }
    public resetTargetFormat() {
        this._targetFormat = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get targetFormatInput() {
        return this._targetFormat;
    }

    // target_timezone - computed: true, optional: true, required: false
    private _targetTimezone?: string; 
    public get targetTimezone() {
        return this.getStringAttribute('target_timezone');
    }
    public set targetTimezone(value: string) {
        this._targetTimezone = value;
    }
    public resetTargetTimezone() {
        this._targetTimezone = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get targetTimezoneInput() {
        return this._targetTimezone;
    }
}
export interface DeleteKeysProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#with_keys CcTransformer#with_keys}
    */
    readonly withKeys?: string[];
}
export class DeleteKeysPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): DeleteKeysProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._withKeys !== undefined) {
            hasAnyValues = true;
            internalValueResult.withKeys = this._withKeys;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: DeleteKeysProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._withKeys = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._withKeys = value.withKeys;
        }
    }

    // with_keys - computed: true, optional: true, required: false
    private _withKeys?: string[]; 
    public get withKeys() {
        return cdktn.Fn.tolist(this.getListAttribute('with_keys'));
    }
    public set withKeys(value: string[]) {
        this._withKeys = value;
    }
    public resetWithKeys() {
        this._withKeys = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get withKeysInput() {
        return this._withKeys;
    }
}
export interface GrokProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#match CcTransformer#match}
    */
    readonly match?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#source CcTransformer#source}
    */
    readonly source?: string;
}
export class GrokPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): GrokProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._match !== undefined) {
            hasAnyValues = true;
            internalValueResult.match = this._match;
        }
        if (this._source !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: GrokProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._match = undefined;
            this._source = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._match = value.match;
            this._source = value.source;
        }
    }

    // match - computed: true, optional: true, required: false
    private _match?: string; 
    public get match() {
        return this.getStringAttribute('match');
    }
    public set match(value: string) {
        this._match = value;
    }
    public resetMatch() {
        this._match = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get matchInput() {
        return this._match;
    }

    // source - computed: true, optional: true, required: false
    private _source?: string; 
    public get source() {
        return this.getStringAttribute('source');
    }
    public set source(value: string) {
        this._source = value;
    }
    public resetSource() {
        this._source = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source;
    }
}
export interface ListToMapProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#flatten CcTransformer#flatten}
    */
    readonly flatten?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#flattened_element CcTransformer#flattened_element}
    */
    readonly flattenedElement?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#key CcTransformer#key}
    */
    readonly key?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#source CcTransformer#source}
    */
    readonly source?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#target CcTransformer#target}
    */
    readonly target?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#value_key CcTransformer#value_key}
    */
    readonly valueKey?: string;
}
export class ListToMapPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ListToMapProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._flatten !== undefined) {
            hasAnyValues = true;
            internalValueResult.flatten = this._flatten;
        }
        if (this._flattenedElement !== undefined) {
            hasAnyValues = true;
            internalValueResult.flattenedElement = this._flattenedElement;
        }
        if (this._key !== undefined) {
            hasAnyValues = true;
            internalValueResult.key = this._key;
        }
        if (this._source !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source;
        }
        if (this._target !== undefined) {
            hasAnyValues = true;
            internalValueResult.target = this._target;
        }
        if (this._valueKey !== undefined) {
            hasAnyValues = true;
            internalValueResult.valueKey = this._valueKey;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ListToMapProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._flatten = undefined;
            this._flattenedElement = undefined;
            this._key = undefined;
            this._source = undefined;
            this._target = undefined;
            this._valueKey = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._flatten = value.flatten;
            this._flattenedElement = value.flattenedElement;
            this._key = value.key;
            this._source = value.source;
            this._target = value.target;
            this._valueKey = value.valueKey;
        }
    }

    // flatten - computed: true, optional: true, required: false
    private _flatten?: boolean | cdktn.IResolvable; 
    public get flatten() {
        return this.getBooleanAttribute('flatten');
    }
    public set flatten(value: boolean | cdktn.IResolvable) {
        this._flatten = value;
    }
    public resetFlatten() {
        this._flatten = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get flattenInput() {
        return this._flatten;
    }

    // flattened_element - computed: true, optional: true, required: false
    private _flattenedElement?: string; 
    public get flattenedElement() {
        return this.getStringAttribute('flattened_element');
    }
    public set flattenedElement(value: string) {
        this._flattenedElement = value;
    }
    public resetFlattenedElement() {
        this._flattenedElement = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get flattenedElementInput() {
        return this._flattenedElement;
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

    // source - computed: true, optional: true, required: false
    private _source?: string; 
    public get source() {
        return this.getStringAttribute('source');
    }
    public set source(value: string) {
        this._source = value;
    }
    public resetSource() {
        this._source = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source;
    }

    // target - computed: true, optional: true, required: false
    private _target?: string; 
    public get target() {
        return this.getStringAttribute('target');
    }
    public set target(value: string) {
        this._target = value;
    }
    public resetTarget() {
        this._target = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get targetInput() {
        return this._target;
    }

    // value_key - computed: true, optional: true, required: false
    private _valueKey?: string; 
    public get valueKey() {
        return this.getStringAttribute('value_key');
    }
    public set valueKey(value: string) {
        this._valueKey = value;
    }
    public resetValueKey() {
        this._valueKey = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get valueKeyInput() {
        return this._valueKey;
    }
}
export interface LowerCaseStringProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#with_keys CcTransformer#with_keys}
    */
    readonly withKeys?: string[];
}
export class LowerCaseStringPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): LowerCaseStringProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._withKeys !== undefined) {
            hasAnyValues = true;
            internalValueResult.withKeys = this._withKeys;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: LowerCaseStringProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._withKeys = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._withKeys = value.withKeys;
        }
    }

    // with_keys - computed: true, optional: true, required: false
    private _withKeys?: string[]; 
    public get withKeys() {
        return cdktn.Fn.tolist(this.getListAttribute('with_keys'));
    }
    public set withKeys(value: string[]) {
        this._withKeys = value;
    }
    public resetWithKeys() {
        this._withKeys = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get withKeysInput() {
        return this._withKeys;
    }
}
export interface MoveKeyEntryProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#overwrite_if_exists CcTransformer#overwrite_if_exists}
    */
    readonly overwriteIfExists?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#source CcTransformer#source}
    */
    readonly source?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#target CcTransformer#target}
    */
    readonly target?: string;
}
export class MoveKeyEntryPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): MoveKeyEntryProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._overwriteIfExists !== undefined) {
            hasAnyValues = true;
            internalValueResult.overwriteIfExists = this._overwriteIfExists;
        }
        if (this._source !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source;
        }
        if (this._target !== undefined) {
            hasAnyValues = true;
            internalValueResult.target = this._target;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: MoveKeyEntryProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._overwriteIfExists = undefined;
            this._source = undefined;
            this._target = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._overwriteIfExists = value.overwriteIfExists;
            this._source = value.source;
            this._target = value.target;
        }
    }

    // overwrite_if_exists - computed: true, optional: true, required: false
    private _overwriteIfExists?: boolean | cdktn.IResolvable; 
    public get overwriteIfExists() {
        return this.getBooleanAttribute('overwrite_if_exists');
    }
    public set overwriteIfExists(value: boolean | cdktn.IResolvable) {
        this._overwriteIfExists = value;
    }
    public resetOverwriteIfExists() {
        this._overwriteIfExists = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get overwriteIfExistsInput() {
        return this._overwriteIfExists;
    }

    // source - computed: true, optional: true, required: false
    private _source?: string; 
    public get source() {
        return this.getStringAttribute('source');
    }
    public set source(value: string) {
        this._source = value;
    }
    public resetSource() {
        this._source = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source;
    }

    // target - computed: true, optional: true, required: false
    private _target?: string; 
    public get target() {
        return this.getStringAttribute('target');
    }
    public set target(value: string) {
        this._target = value;
    }
    public resetTarget() {
        this._target = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get targetInput() {
        return this._target;
    }
}

export class MoveKeyEntryPropertyList extends cdktn.ComplexList {
    public internalValue? : MoveKeyEntryProperty[] | cdktn.IResolvable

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
    public get(index: number): MoveKeyEntryPropertyOutputReference {
        return new MoveKeyEntryPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface MoveKeysProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#entries CcTransformer#entries}
    */
    readonly entries?: MoveKeyEntryProperty[] | cdktn.IResolvable;
}
export class MoveKeysPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): MoveKeysProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._entries?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.entries = this._entries?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: MoveKeysProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._entries.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._entries.internalValue = value.entries;
        }
    }

    // entries - computed: true, optional: true, required: false
    private _entries = new MoveKeyEntryPropertyList(this, "entries", false);
    public get entries() {
        return this._entries;
    }
    public putEntries(value: MoveKeyEntryProperty[] | cdktn.IResolvable) {
        this._entries.internalValue = value;
    }
    public resetEntries() {
        this._entries.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get entriesInput() {
        return this._entries.internalValue;
    }
}
export interface ParseCloudfrontProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#source CcTransformer#source}
    */
    readonly source?: string;
}
export class ParseCloudfrontPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ParseCloudfrontProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._source !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ParseCloudfrontProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._source = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._source = value.source;
        }
    }

    // source - computed: true, optional: true, required: false
    private _source?: string; 
    public get source() {
        return this.getStringAttribute('source');
    }
    public set source(value: string) {
        this._source = value;
    }
    public resetSource() {
        this._source = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source;
    }
}
export interface ParseJSONProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#destination CcTransformer#destination}
    */
    readonly destination?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#source CcTransformer#source}
    */
    readonly source?: string;
}
export class ParseJSONPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ParseJSONProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._destination !== undefined) {
            hasAnyValues = true;
            internalValueResult.destination = this._destination;
        }
        if (this._source !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ParseJSONProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._destination = undefined;
            this._source = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._destination = value.destination;
            this._source = value.source;
        }
    }

    // destination - computed: true, optional: true, required: false
    private _destination?: string; 
    public get destination() {
        return this.getStringAttribute('destination');
    }
    public set destination(value: string) {
        this._destination = value;
    }
    public resetDestination() {
        this._destination = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get destinationInput() {
        return this._destination;
    }

    // source - computed: true, optional: true, required: false
    private _source?: string; 
    public get source() {
        return this.getStringAttribute('source');
    }
    public set source(value: string) {
        this._source = value;
    }
    public resetSource() {
        this._source = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source;
    }
}
export interface ParseKeyValueProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#destination CcTransformer#destination}
    */
    readonly destination?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#field_delimiter CcTransformer#field_delimiter}
    */
    readonly fieldDelimiter?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#key_prefix CcTransformer#key_prefix}
    */
    readonly keyPrefix?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#key_value_delimiter CcTransformer#key_value_delimiter}
    */
    readonly keyValueDelimiter?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#non_match_value CcTransformer#non_match_value}
    */
    readonly nonMatchValue?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#overwrite_if_exists CcTransformer#overwrite_if_exists}
    */
    readonly overwriteIfExists?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#source CcTransformer#source}
    */
    readonly source?: string;
}
export class ParseKeyValuePropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ParseKeyValueProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._destination !== undefined) {
            hasAnyValues = true;
            internalValueResult.destination = this._destination;
        }
        if (this._fieldDelimiter !== undefined) {
            hasAnyValues = true;
            internalValueResult.fieldDelimiter = this._fieldDelimiter;
        }
        if (this._keyPrefix !== undefined) {
            hasAnyValues = true;
            internalValueResult.keyPrefix = this._keyPrefix;
        }
        if (this._keyValueDelimiter !== undefined) {
            hasAnyValues = true;
            internalValueResult.keyValueDelimiter = this._keyValueDelimiter;
        }
        if (this._nonMatchValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.nonMatchValue = this._nonMatchValue;
        }
        if (this._overwriteIfExists !== undefined) {
            hasAnyValues = true;
            internalValueResult.overwriteIfExists = this._overwriteIfExists;
        }
        if (this._source !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ParseKeyValueProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._destination = undefined;
            this._fieldDelimiter = undefined;
            this._keyPrefix = undefined;
            this._keyValueDelimiter = undefined;
            this._nonMatchValue = undefined;
            this._overwriteIfExists = undefined;
            this._source = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._destination = value.destination;
            this._fieldDelimiter = value.fieldDelimiter;
            this._keyPrefix = value.keyPrefix;
            this._keyValueDelimiter = value.keyValueDelimiter;
            this._nonMatchValue = value.nonMatchValue;
            this._overwriteIfExists = value.overwriteIfExists;
            this._source = value.source;
        }
    }

    // destination - computed: true, optional: true, required: false
    private _destination?: string; 
    public get destination() {
        return this.getStringAttribute('destination');
    }
    public set destination(value: string) {
        this._destination = value;
    }
    public resetDestination() {
        this._destination = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get destinationInput() {
        return this._destination;
    }

    // field_delimiter - computed: true, optional: true, required: false
    private _fieldDelimiter?: string; 
    public get fieldDelimiter() {
        return this.getStringAttribute('field_delimiter');
    }
    public set fieldDelimiter(value: string) {
        this._fieldDelimiter = value;
    }
    public resetFieldDelimiter() {
        this._fieldDelimiter = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get fieldDelimiterInput() {
        return this._fieldDelimiter;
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

    // key_value_delimiter - computed: true, optional: true, required: false
    private _keyValueDelimiter?: string; 
    public get keyValueDelimiter() {
        return this.getStringAttribute('key_value_delimiter');
    }
    public set keyValueDelimiter(value: string) {
        this._keyValueDelimiter = value;
    }
    public resetKeyValueDelimiter() {
        this._keyValueDelimiter = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get keyValueDelimiterInput() {
        return this._keyValueDelimiter;
    }

    // non_match_value - computed: true, optional: true, required: false
    private _nonMatchValue?: string; 
    public get nonMatchValue() {
        return this.getStringAttribute('non_match_value');
    }
    public set nonMatchValue(value: string) {
        this._nonMatchValue = value;
    }
    public resetNonMatchValue() {
        this._nonMatchValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get nonMatchValueInput() {
        return this._nonMatchValue;
    }

    // overwrite_if_exists - computed: true, optional: true, required: false
    private _overwriteIfExists?: boolean | cdktn.IResolvable; 
    public get overwriteIfExists() {
        return this.getBooleanAttribute('overwrite_if_exists');
    }
    public set overwriteIfExists(value: boolean | cdktn.IResolvable) {
        this._overwriteIfExists = value;
    }
    public resetOverwriteIfExists() {
        this._overwriteIfExists = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get overwriteIfExistsInput() {
        return this._overwriteIfExists;
    }

    // source - computed: true, optional: true, required: false
    private _source?: string; 
    public get source() {
        return this.getStringAttribute('source');
    }
    public set source(value: string) {
        this._source = value;
    }
    public resetSource() {
        this._source = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source;
    }
}
export interface ParsePostgresProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#source CcTransformer#source}
    */
    readonly source?: string;
}
export class ParsePostgresPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ParsePostgresProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._source !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ParsePostgresProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._source = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._source = value.source;
        }
    }

    // source - computed: true, optional: true, required: false
    private _source?: string; 
    public get source() {
        return this.getStringAttribute('source');
    }
    public set source(value: string) {
        this._source = value;
    }
    public resetSource() {
        this._source = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source;
    }
}
export interface ParseRoute53Property {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#source CcTransformer#source}
    */
    readonly source?: string;
}
export class ParseRoute53PropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ParseRoute53Property | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._source !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ParseRoute53Property | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._source = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._source = value.source;
        }
    }

    // source - computed: true, optional: true, required: false
    private _source?: string; 
    public get source() {
        return this.getStringAttribute('source');
    }
    public set source(value: string) {
        this._source = value;
    }
    public resetSource() {
        this._source = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source;
    }
}
export interface ParseToOCSFProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#event_source CcTransformer#event_source}
    */
    readonly eventSource?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#mapping_version CcTransformer#mapping_version}
    */
    readonly mappingVersion?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#ocsf_version CcTransformer#ocsf_version}
    */
    readonly ocsfVersion?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#source CcTransformer#source}
    */
    readonly source?: string;
}
export class ParseToOCSFPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ParseToOCSFProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._eventSource !== undefined) {
            hasAnyValues = true;
            internalValueResult.eventSource = this._eventSource;
        }
        if (this._mappingVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.mappingVersion = this._mappingVersion;
        }
        if (this._ocsfVersion !== undefined) {
            hasAnyValues = true;
            internalValueResult.ocsfVersion = this._ocsfVersion;
        }
        if (this._source !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ParseToOCSFProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._eventSource = undefined;
            this._mappingVersion = undefined;
            this._ocsfVersion = undefined;
            this._source = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._eventSource = value.eventSource;
            this._mappingVersion = value.mappingVersion;
            this._ocsfVersion = value.ocsfVersion;
            this._source = value.source;
        }
    }

    // event_source - computed: true, optional: true, required: false
    private _eventSource?: string; 
    public get eventSource() {
        return this.getStringAttribute('event_source');
    }
    public set eventSource(value: string) {
        this._eventSource = value;
    }
    public resetEventSource() {
        this._eventSource = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get eventSourceInput() {
        return this._eventSource;
    }

    // mapping_version - computed: true, optional: true, required: false
    private _mappingVersion?: string; 
    public get mappingVersion() {
        return this.getStringAttribute('mapping_version');
    }
    public set mappingVersion(value: string) {
        this._mappingVersion = value;
    }
    public resetMappingVersion() {
        this._mappingVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get mappingVersionInput() {
        return this._mappingVersion;
    }

    // ocsf_version - computed: true, optional: true, required: false
    private _ocsfVersion?: string; 
    public get ocsfVersion() {
        return this.getStringAttribute('ocsf_version');
    }
    public set ocsfVersion(value: string) {
        this._ocsfVersion = value;
    }
    public resetOcsfVersion() {
        this._ocsfVersion = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get ocsfVersionInput() {
        return this._ocsfVersion;
    }

    // source - computed: true, optional: true, required: false
    private _source?: string; 
    public get source() {
        return this.getStringAttribute('source');
    }
    public set source(value: string) {
        this._source = value;
    }
    public resetSource() {
        this._source = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source;
    }
}
export interface ParseVPCProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#source CcTransformer#source}
    */
    readonly source?: string;
}
export class ParseVPCPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ParseVPCProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._source !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ParseVPCProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._source = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._source = value.source;
        }
    }

    // source - computed: true, optional: true, required: false
    private _source?: string; 
    public get source() {
        return this.getStringAttribute('source');
    }
    public set source(value: string) {
        this._source = value;
    }
    public resetSource() {
        this._source = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source;
    }
}
export interface ParseWAFProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#source CcTransformer#source}
    */
    readonly source?: string;
}
export class ParseWAFPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): ParseWAFProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._source !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ParseWAFProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._source = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._source = value.source;
        }
    }

    // source - computed: true, optional: true, required: false
    private _source?: string; 
    public get source() {
        return this.getStringAttribute('source');
    }
    public set source(value: string) {
        this._source = value;
    }
    public resetSource() {
        this._source = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source;
    }
}
export interface RenameKeyEntryProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#key CcTransformer#key}
    */
    readonly key?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#overwrite_if_exists CcTransformer#overwrite_if_exists}
    */
    readonly overwriteIfExists?: boolean | cdktn.IResolvable;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#rename_to CcTransformer#rename_to}
    */
    readonly renameTo?: string;
}
export class RenameKeyEntryPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): RenameKeyEntryProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._key !== undefined) {
            hasAnyValues = true;
            internalValueResult.key = this._key;
        }
        if (this._overwriteIfExists !== undefined) {
            hasAnyValues = true;
            internalValueResult.overwriteIfExists = this._overwriteIfExists;
        }
        if (this._renameTo !== undefined) {
            hasAnyValues = true;
            internalValueResult.renameTo = this._renameTo;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RenameKeyEntryProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._key = undefined;
            this._overwriteIfExists = undefined;
            this._renameTo = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._key = value.key;
            this._overwriteIfExists = value.overwriteIfExists;
            this._renameTo = value.renameTo;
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

    // overwrite_if_exists - computed: true, optional: true, required: false
    private _overwriteIfExists?: boolean | cdktn.IResolvable; 
    public get overwriteIfExists() {
        return this.getBooleanAttribute('overwrite_if_exists');
    }
    public set overwriteIfExists(value: boolean | cdktn.IResolvable) {
        this._overwriteIfExists = value;
    }
    public resetOverwriteIfExists() {
        this._overwriteIfExists = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get overwriteIfExistsInput() {
        return this._overwriteIfExists;
    }

    // rename_to - computed: true, optional: true, required: false
    private _renameTo?: string; 
    public get renameTo() {
        return this.getStringAttribute('rename_to');
    }
    public set renameTo(value: string) {
        this._renameTo = value;
    }
    public resetRenameTo() {
        this._renameTo = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get renameToInput() {
        return this._renameTo;
    }
}

export class RenameKeyEntryPropertyList extends cdktn.ComplexList {
    public internalValue? : RenameKeyEntryProperty[] | cdktn.IResolvable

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
    public get(index: number): RenameKeyEntryPropertyOutputReference {
        return new RenameKeyEntryPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface RenameKeysProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#entries CcTransformer#entries}
    */
    readonly entries?: RenameKeyEntryProperty[] | cdktn.IResolvable;
}
export class RenameKeysPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): RenameKeysProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._entries?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.entries = this._entries?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: RenameKeysProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._entries.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._entries.internalValue = value.entries;
        }
    }

    // entries - computed: true, optional: true, required: false
    private _entries = new RenameKeyEntryPropertyList(this, "entries", false);
    public get entries() {
        return this._entries;
    }
    public putEntries(value: RenameKeyEntryProperty[] | cdktn.IResolvable) {
        this._entries.internalValue = value;
    }
    public resetEntries() {
        this._entries.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get entriesInput() {
        return this._entries.internalValue;
    }
}
export interface SplitStringEntryProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#delimiter CcTransformer#delimiter}
    */
    readonly delimiter?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#source CcTransformer#source}
    */
    readonly source?: string;
}
export class SplitStringEntryPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): SplitStringEntryProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._delimiter !== undefined) {
            hasAnyValues = true;
            internalValueResult.delimiter = this._delimiter;
        }
        if (this._source !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SplitStringEntryProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._delimiter = undefined;
            this._source = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._delimiter = value.delimiter;
            this._source = value.source;
        }
    }

    // delimiter - computed: true, optional: true, required: false
    private _delimiter?: string; 
    public get delimiter() {
        return this.getStringAttribute('delimiter');
    }
    public set delimiter(value: string) {
        this._delimiter = value;
    }
    public resetDelimiter() {
        this._delimiter = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get delimiterInput() {
        return this._delimiter;
    }

    // source - computed: true, optional: true, required: false
    private _source?: string; 
    public get source() {
        return this.getStringAttribute('source');
    }
    public set source(value: string) {
        this._source = value;
    }
    public resetSource() {
        this._source = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source;
    }
}

export class SplitStringEntryPropertyList extends cdktn.ComplexList {
    public internalValue? : SplitStringEntryProperty[] | cdktn.IResolvable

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
    public get(index: number): SplitStringEntryPropertyOutputReference {
        return new SplitStringEntryPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface SplitStringProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#entries CcTransformer#entries}
    */
    readonly entries?: SplitStringEntryProperty[] | cdktn.IResolvable;
}
export class SplitStringPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SplitStringProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._entries?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.entries = this._entries?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SplitStringProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._entries.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._entries.internalValue = value.entries;
        }
    }

    // entries - computed: true, optional: true, required: false
    private _entries = new SplitStringEntryPropertyList(this, "entries", false);
    public get entries() {
        return this._entries;
    }
    public putEntries(value: SplitStringEntryProperty[] | cdktn.IResolvable) {
        this._entries.internalValue = value;
    }
    public resetEntries() {
        this._entries.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get entriesInput() {
        return this._entries.internalValue;
    }
}
export interface SubstituteStringEntryProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#from CcTransformer#from}
    */
    readonly from?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#source CcTransformer#source}
    */
    readonly source?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#to CcTransformer#to}
    */
    readonly to?: string;
}
export class SubstituteStringEntryPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): SubstituteStringEntryProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._from !== undefined) {
            hasAnyValues = true;
            internalValueResult.from = this._from;
        }
        if (this._source !== undefined) {
            hasAnyValues = true;
            internalValueResult.source = this._source;
        }
        if (this._to !== undefined) {
            hasAnyValues = true;
            internalValueResult.to = this._to;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SubstituteStringEntryProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._from = undefined;
            this._source = undefined;
            this._to = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._from = value.from;
            this._source = value.source;
            this._to = value.to;
        }
    }

    // from - computed: true, optional: true, required: false
    private _from?: string; 
    public get from() {
        return this.getStringAttribute('from');
    }
    public set from(value: string) {
        this._from = value;
    }
    public resetFrom() {
        this._from = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get fromInput() {
        return this._from;
    }

    // source - computed: true, optional: true, required: false
    private _source?: string; 
    public get source() {
        return this.getStringAttribute('source');
    }
    public set source(value: string) {
        this._source = value;
    }
    public resetSource() {
        this._source = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get sourceInput() {
        return this._source;
    }

    // to - computed: true, optional: true, required: false
    private _to?: string; 
    public get to() {
        return this.getStringAttribute('to');
    }
    public set to(value: string) {
        this._to = value;
    }
    public resetTo() {
        this._to = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get toInput() {
        return this._to;
    }
}

export class SubstituteStringEntryPropertyList extends cdktn.ComplexList {
    public internalValue? : SubstituteStringEntryProperty[] | cdktn.IResolvable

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
    public get(index: number): SubstituteStringEntryPropertyOutputReference {
        return new SubstituteStringEntryPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface SubstituteStringProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#entries CcTransformer#entries}
    */
    readonly entries?: SubstituteStringEntryProperty[] | cdktn.IResolvable;
}
export class SubstituteStringPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): SubstituteStringProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._entries?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.entries = this._entries?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: SubstituteStringProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._entries.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._entries.internalValue = value.entries;
        }
    }

    // entries - computed: true, optional: true, required: false
    private _entries = new SubstituteStringEntryPropertyList(this, "entries", false);
    public get entries() {
        return this._entries;
    }
    public putEntries(value: SubstituteStringEntryProperty[] | cdktn.IResolvable) {
        this._entries.internalValue = value;
    }
    public resetEntries() {
        this._entries.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get entriesInput() {
        return this._entries.internalValue;
    }
}
export interface TrimStringProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#with_keys CcTransformer#with_keys}
    */
    readonly withKeys?: string[];
}
export class TrimStringPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TrimStringProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._withKeys !== undefined) {
            hasAnyValues = true;
            internalValueResult.withKeys = this._withKeys;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TrimStringProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._withKeys = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._withKeys = value.withKeys;
        }
    }

    // with_keys - computed: true, optional: true, required: false
    private _withKeys?: string[]; 
    public get withKeys() {
        return cdktn.Fn.tolist(this.getListAttribute('with_keys'));
    }
    public set withKeys(value: string[]) {
        this._withKeys = value;
    }
    public resetWithKeys() {
        this._withKeys = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get withKeysInput() {
        return this._withKeys;
    }
}
export interface TypeConverterEntryProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#key CcTransformer#key}
    */
    readonly key?: string;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#type CcTransformer#type}
    */
    readonly type?: string;
}
export class TypeConverterEntryPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): TypeConverterEntryProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._key !== undefined) {
            hasAnyValues = true;
            internalValueResult.key = this._key;
        }
        if (this._type !== undefined) {
            hasAnyValues = true;
            internalValueResult.type = this._type;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TypeConverterEntryProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._key = undefined;
            this._type = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._key = value.key;
            this._type = value.type;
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

    // type - computed: true, optional: true, required: false
    private _type?: string; 
    public get type() {
        return this.getStringAttribute('type');
    }
    public set type(value: string) {
        this._type = value;
    }
    public resetType() {
        this._type = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get typeInput() {
        return this._type;
    }
}

export class TypeConverterEntryPropertyList extends cdktn.ComplexList {
    public internalValue? : TypeConverterEntryProperty[] | cdktn.IResolvable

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
    public get(index: number): TypeConverterEntryPropertyOutputReference {
        return new TypeConverterEntryPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
export interface TypeConverterProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#entries CcTransformer#entries}
    */
    readonly entries?: TypeConverterEntryProperty[] | cdktn.IResolvable;
}
export class TypeConverterPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): TypeConverterProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._entries?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.entries = this._entries?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: TypeConverterProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._entries.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._entries.internalValue = value.entries;
        }
    }

    // entries - computed: true, optional: true, required: false
    private _entries = new TypeConverterEntryPropertyList(this, "entries", false);
    public get entries() {
        return this._entries;
    }
    public putEntries(value: TypeConverterEntryProperty[] | cdktn.IResolvable) {
        this._entries.internalValue = value;
    }
    public resetEntries() {
        this._entries.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get entriesInput() {
        return this._entries.internalValue;
    }
}
export interface UpperCaseStringProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#with_keys CcTransformer#with_keys}
    */
    readonly withKeys?: string[];
}
export class UpperCaseStringPropertyOutputReference extends cdktn.ComplexObject {
    private isEmptyObject = false;
    private resolvableValue?: cdktn.IResolvable;

    /**
    * @param terraformResource The parent resource
    * @param terraformAttribute The attribute on the parent resource this class is referencing
    */
    public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
        super(terraformResource, terraformAttribute, false);
    }

    public get internalValue(): UpperCaseStringProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._withKeys !== undefined) {
            hasAnyValues = true;
            internalValueResult.withKeys = this._withKeys;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: UpperCaseStringProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._withKeys = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._withKeys = value.withKeys;
        }
    }

    // with_keys - computed: true, optional: true, required: false
    private _withKeys?: string[]; 
    public get withKeys() {
        return cdktn.Fn.tolist(this.getListAttribute('with_keys'));
    }
    public set withKeys(value: string[]) {
        this._withKeys = value;
    }
    public resetWithKeys() {
        this._withKeys = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get withKeysInput() {
        return this._withKeys;
    }
}
export interface ProcessorProperty {
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#add_keys CcTransformer#add_keys}
    */
    readonly addKeys?: AddKeysProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#copy_value CcTransformer#copy_value}
    */
    readonly copyValue?: CopyValueProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#csv CcTransformer#csv}
    */
    readonly csv?: CsvProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#date_time_converter CcTransformer#date_time_converter}
    */
    readonly dateTimeConverter?: DateTimeConverterProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#delete_keys CcTransformer#delete_keys}
    */
    readonly deleteKeys?: DeleteKeysProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#grok CcTransformer#grok}
    */
    readonly grok?: GrokProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#list_to_map CcTransformer#list_to_map}
    */
    readonly listToMap?: ListToMapProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#lower_case_string CcTransformer#lower_case_string}
    */
    readonly lowerCaseString?: LowerCaseStringProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#move_keys CcTransformer#move_keys}
    */
    readonly moveKeys?: MoveKeysProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#parse_cloudfront CcTransformer#parse_cloudfront}
    */
    readonly parseCloudfront?: ParseCloudfrontProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#parse_json CcTransformer#parse_json}
    */
    readonly parseJson?: ParseJSONProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#parse_key_value CcTransformer#parse_key_value}
    */
    readonly parseKeyValue?: ParseKeyValueProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#parse_postgres CcTransformer#parse_postgres}
    */
    readonly parsePostgres?: ParsePostgresProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#parse_route_53 CcTransformer#parse_route_53}
    */
    readonly parseRoute53?: ParseRoute53Property;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#parse_to_ocsf CcTransformer#parse_to_ocsf}
    */
    readonly parseToOcsf?: ParseToOCSFProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#parse_vpc CcTransformer#parse_vpc}
    */
    readonly parseVpc?: ParseVPCProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#parse_waf CcTransformer#parse_waf}
    */
    readonly parseWaf?: ParseWAFProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#rename_keys CcTransformer#rename_keys}
    */
    readonly renameKeys?: RenameKeysProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#split_string CcTransformer#split_string}
    */
    readonly splitString?: SplitStringProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#substitute_string CcTransformer#substitute_string}
    */
    readonly substituteString?: SubstituteStringProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#trim_string CcTransformer#trim_string}
    */
    readonly trimString?: TrimStringProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#type_converter CcTransformer#type_converter}
    */
    readonly typeConverter?: TypeConverterProperty;
    /**
    * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/awscc/1.112.1/docs/resources/logs_transformer#upper_case_string CcTransformer#upper_case_string}
    */
    readonly upperCaseString?: UpperCaseStringProperty;
}
export class ProcessorPropertyOutputReference extends cdktn.ComplexObject {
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

    public get internalValue(): ProcessorProperty | cdktn.IResolvable | undefined {
        if (this.resolvableValue) {
            return this.resolvableValue;
        }
        let hasAnyValues = this.isEmptyObject;
        const internalValueResult: any = {};
        if (this._addKeys?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.addKeys = this._addKeys?.internalValue;
        }
        if (this._copyValue?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.copyValue = this._copyValue?.internalValue;
        }
        if (this._csv?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.csv = this._csv?.internalValue;
        }
        if (this._dateTimeConverter?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.dateTimeConverter = this._dateTimeConverter?.internalValue;
        }
        if (this._deleteKeys?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.deleteKeys = this._deleteKeys?.internalValue;
        }
        if (this._grok?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.grok = this._grok?.internalValue;
        }
        if (this._listToMap?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.listToMap = this._listToMap?.internalValue;
        }
        if (this._lowerCaseString?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.lowerCaseString = this._lowerCaseString?.internalValue;
        }
        if (this._moveKeys?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.moveKeys = this._moveKeys?.internalValue;
        }
        if (this._parseCloudfront?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.parseCloudfront = this._parseCloudfront?.internalValue;
        }
        if (this._parseJson?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.parseJson = this._parseJson?.internalValue;
        }
        if (this._parseKeyValue?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.parseKeyValue = this._parseKeyValue?.internalValue;
        }
        if (this._parsePostgres?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.parsePostgres = this._parsePostgres?.internalValue;
        }
        if (this._parseRoute53?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.parseRoute53 = this._parseRoute53?.internalValue;
        }
        if (this._parseToOcsf?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.parseToOcsf = this._parseToOcsf?.internalValue;
        }
        if (this._parseVpc?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.parseVpc = this._parseVpc?.internalValue;
        }
        if (this._parseWaf?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.parseWaf = this._parseWaf?.internalValue;
        }
        if (this._renameKeys?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.renameKeys = this._renameKeys?.internalValue;
        }
        if (this._splitString?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.splitString = this._splitString?.internalValue;
        }
        if (this._substituteString?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.substituteString = this._substituteString?.internalValue;
        }
        if (this._trimString?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.trimString = this._trimString?.internalValue;
        }
        if (this._typeConverter?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.typeConverter = this._typeConverter?.internalValue;
        }
        if (this._upperCaseString?.internalValue !== undefined) {
            hasAnyValues = true;
            internalValueResult.upperCaseString = this._upperCaseString?.internalValue;
        }
        return hasAnyValues ? internalValueResult : undefined;
    }

    public set internalValue(value: ProcessorProperty | cdktn.IResolvable | undefined) {
        if (value === undefined) {
            this.isEmptyObject = false;
            this.resolvableValue = undefined;
            this._addKeys.internalValue = undefined;
            this._copyValue.internalValue = undefined;
            this._csv.internalValue = undefined;
            this._dateTimeConverter.internalValue = undefined;
            this._deleteKeys.internalValue = undefined;
            this._grok.internalValue = undefined;
            this._listToMap.internalValue = undefined;
            this._lowerCaseString.internalValue = undefined;
            this._moveKeys.internalValue = undefined;
            this._parseCloudfront.internalValue = undefined;
            this._parseJson.internalValue = undefined;
            this._parseKeyValue.internalValue = undefined;
            this._parsePostgres.internalValue = undefined;
            this._parseRoute53.internalValue = undefined;
            this._parseToOcsf.internalValue = undefined;
            this._parseVpc.internalValue = undefined;
            this._parseWaf.internalValue = undefined;
            this._renameKeys.internalValue = undefined;
            this._splitString.internalValue = undefined;
            this._substituteString.internalValue = undefined;
            this._trimString.internalValue = undefined;
            this._typeConverter.internalValue = undefined;
            this._upperCaseString.internalValue = undefined;
        }
        else if (cdktn.Tokenization.isResolvable(value)) {
            this.isEmptyObject = false;
            this.resolvableValue = value;
        }
        else {
            this.isEmptyObject = Object.keys(value).length === 0;
            this.resolvableValue = undefined;
            this._addKeys.internalValue = value.addKeys;
            this._copyValue.internalValue = value.copyValue;
            this._csv.internalValue = value.csv;
            this._dateTimeConverter.internalValue = value.dateTimeConverter;
            this._deleteKeys.internalValue = value.deleteKeys;
            this._grok.internalValue = value.grok;
            this._listToMap.internalValue = value.listToMap;
            this._lowerCaseString.internalValue = value.lowerCaseString;
            this._moveKeys.internalValue = value.moveKeys;
            this._parseCloudfront.internalValue = value.parseCloudfront;
            this._parseJson.internalValue = value.parseJson;
            this._parseKeyValue.internalValue = value.parseKeyValue;
            this._parsePostgres.internalValue = value.parsePostgres;
            this._parseRoute53.internalValue = value.parseRoute53;
            this._parseToOcsf.internalValue = value.parseToOcsf;
            this._parseVpc.internalValue = value.parseVpc;
            this._parseWaf.internalValue = value.parseWaf;
            this._renameKeys.internalValue = value.renameKeys;
            this._splitString.internalValue = value.splitString;
            this._substituteString.internalValue = value.substituteString;
            this._trimString.internalValue = value.trimString;
            this._typeConverter.internalValue = value.typeConverter;
            this._upperCaseString.internalValue = value.upperCaseString;
        }
    }

    // add_keys - computed: true, optional: true, required: false
    private _addKeys = new AddKeysPropertyOutputReference(this, "add_keys");
    public get addKeys() {
        return this._addKeys;
    }
    public putAddKeys(value: AddKeysProperty) {
        this._addKeys.internalValue = value;
    }
    public resetAddKeys() {
        this._addKeys.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get addKeysInput() {
        return this._addKeys.internalValue;
    }

    // copy_value - computed: true, optional: true, required: false
    private _copyValue = new CopyValuePropertyOutputReference(this, "copy_value");
    public get copyValue() {
        return this._copyValue;
    }
    public putCopyValue(value: CopyValueProperty) {
        this._copyValue.internalValue = value;
    }
    public resetCopyValue() {
        this._copyValue.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get copyValueInput() {
        return this._copyValue.internalValue;
    }

    // csv - computed: true, optional: true, required: false
    private _csv = new CsvPropertyOutputReference(this, "csv");
    public get csv() {
        return this._csv;
    }
    public putCsv(value: CsvProperty) {
        this._csv.internalValue = value;
    }
    public resetCsv() {
        this._csv.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get csvInput() {
        return this._csv.internalValue;
    }

    // date_time_converter - computed: true, optional: true, required: false
    private _dateTimeConverter = new DateTimeConverterPropertyOutputReference(this, "date_time_converter");
    public get dateTimeConverter() {
        return this._dateTimeConverter;
    }
    public putDateTimeConverter(value: DateTimeConverterProperty) {
        this._dateTimeConverter.internalValue = value;
    }
    public resetDateTimeConverter() {
        this._dateTimeConverter.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get dateTimeConverterInput() {
        return this._dateTimeConverter.internalValue;
    }

    // delete_keys - computed: true, optional: true, required: false
    private _deleteKeys = new DeleteKeysPropertyOutputReference(this, "delete_keys");
    public get deleteKeys() {
        return this._deleteKeys;
    }
    public putDeleteKeys(value: DeleteKeysProperty) {
        this._deleteKeys.internalValue = value;
    }
    public resetDeleteKeys() {
        this._deleteKeys.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get deleteKeysInput() {
        return this._deleteKeys.internalValue;
    }

    // grok - computed: true, optional: true, required: false
    private _grok = new GrokPropertyOutputReference(this, "grok");
    public get grok() {
        return this._grok;
    }
    public putGrok(value: GrokProperty) {
        this._grok.internalValue = value;
    }
    public resetGrok() {
        this._grok.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get grokInput() {
        return this._grok.internalValue;
    }

    // list_to_map - computed: true, optional: true, required: false
    private _listToMap = new ListToMapPropertyOutputReference(this, "list_to_map");
    public get listToMap() {
        return this._listToMap;
    }
    public putListToMap(value: ListToMapProperty) {
        this._listToMap.internalValue = value;
    }
    public resetListToMap() {
        this._listToMap.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get listToMapInput() {
        return this._listToMap.internalValue;
    }

    // lower_case_string - computed: true, optional: true, required: false
    private _lowerCaseString = new LowerCaseStringPropertyOutputReference(this, "lower_case_string");
    public get lowerCaseString() {
        return this._lowerCaseString;
    }
    public putLowerCaseString(value: LowerCaseStringProperty) {
        this._lowerCaseString.internalValue = value;
    }
    public resetLowerCaseString() {
        this._lowerCaseString.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get lowerCaseStringInput() {
        return this._lowerCaseString.internalValue;
    }

    // move_keys - computed: true, optional: true, required: false
    private _moveKeys = new MoveKeysPropertyOutputReference(this, "move_keys");
    public get moveKeys() {
        return this._moveKeys;
    }
    public putMoveKeys(value: MoveKeysProperty) {
        this._moveKeys.internalValue = value;
    }
    public resetMoveKeys() {
        this._moveKeys.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get moveKeysInput() {
        return this._moveKeys.internalValue;
    }

    // parse_cloudfront - computed: true, optional: true, required: false
    private _parseCloudfront = new ParseCloudfrontPropertyOutputReference(this, "parse_cloudfront");
    public get parseCloudfront() {
        return this._parseCloudfront;
    }
    public putParseCloudfront(value: ParseCloudfrontProperty) {
        this._parseCloudfront.internalValue = value;
    }
    public resetParseCloudfront() {
        this._parseCloudfront.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get parseCloudfrontInput() {
        return this._parseCloudfront.internalValue;
    }

    // parse_json - computed: true, optional: true, required: false
    private _parseJson = new ParseJSONPropertyOutputReference(this, "parse_json");
    public get parseJson() {
        return this._parseJson;
    }
    public putParseJson(value: ParseJSONProperty) {
        this._parseJson.internalValue = value;
    }
    public resetParseJson() {
        this._parseJson.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get parseJsonInput() {
        return this._parseJson.internalValue;
    }

    // parse_key_value - computed: true, optional: true, required: false
    private _parseKeyValue = new ParseKeyValuePropertyOutputReference(this, "parse_key_value");
    public get parseKeyValue() {
        return this._parseKeyValue;
    }
    public putParseKeyValue(value: ParseKeyValueProperty) {
        this._parseKeyValue.internalValue = value;
    }
    public resetParseKeyValue() {
        this._parseKeyValue.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get parseKeyValueInput() {
        return this._parseKeyValue.internalValue;
    }

    // parse_postgres - computed: true, optional: true, required: false
    private _parsePostgres = new ParsePostgresPropertyOutputReference(this, "parse_postgres");
    public get parsePostgres() {
        return this._parsePostgres;
    }
    public putParsePostgres(value: ParsePostgresProperty) {
        this._parsePostgres.internalValue = value;
    }
    public resetParsePostgres() {
        this._parsePostgres.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get parsePostgresInput() {
        return this._parsePostgres.internalValue;
    }

    // parse_route_53 - computed: true, optional: true, required: false
    private _parseRoute53 = new ParseRoute53PropertyOutputReference(this, "parse_route_53");
    public get parseRoute53() {
        return this._parseRoute53;
    }
    public putParseRoute53(value: ParseRoute53Property) {
        this._parseRoute53.internalValue = value;
    }
    public resetParseRoute53() {
        this._parseRoute53.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get parseRoute53Input() {
        return this._parseRoute53.internalValue;
    }

    // parse_to_ocsf - computed: true, optional: true, required: false
    private _parseToOcsf = new ParseToOCSFPropertyOutputReference(this, "parse_to_ocsf");
    public get parseToOcsf() {
        return this._parseToOcsf;
    }
    public putParseToOcsf(value: ParseToOCSFProperty) {
        this._parseToOcsf.internalValue = value;
    }
    public resetParseToOcsf() {
        this._parseToOcsf.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get parseToOcsfInput() {
        return this._parseToOcsf.internalValue;
    }

    // parse_vpc - computed: true, optional: true, required: false
    private _parseVpc = new ParseVPCPropertyOutputReference(this, "parse_vpc");
    public get parseVpc() {
        return this._parseVpc;
    }
    public putParseVpc(value: ParseVPCProperty) {
        this._parseVpc.internalValue = value;
    }
    public resetParseVpc() {
        this._parseVpc.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get parseVpcInput() {
        return this._parseVpc.internalValue;
    }

    // parse_waf - computed: true, optional: true, required: false
    private _parseWaf = new ParseWAFPropertyOutputReference(this, "parse_waf");
    public get parseWaf() {
        return this._parseWaf;
    }
    public putParseWaf(value: ParseWAFProperty) {
        this._parseWaf.internalValue = value;
    }
    public resetParseWaf() {
        this._parseWaf.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get parseWafInput() {
        return this._parseWaf.internalValue;
    }

    // rename_keys - computed: true, optional: true, required: false
    private _renameKeys = new RenameKeysPropertyOutputReference(this, "rename_keys");
    public get renameKeys() {
        return this._renameKeys;
    }
    public putRenameKeys(value: RenameKeysProperty) {
        this._renameKeys.internalValue = value;
    }
    public resetRenameKeys() {
        this._renameKeys.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get renameKeysInput() {
        return this._renameKeys.internalValue;
    }

    // split_string - computed: true, optional: true, required: false
    private _splitString = new SplitStringPropertyOutputReference(this, "split_string");
    public get splitString() {
        return this._splitString;
    }
    public putSplitString(value: SplitStringProperty) {
        this._splitString.internalValue = value;
    }
    public resetSplitString() {
        this._splitString.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get splitStringInput() {
        return this._splitString.internalValue;
    }

    // substitute_string - computed: true, optional: true, required: false
    private _substituteString = new SubstituteStringPropertyOutputReference(this, "substitute_string");
    public get substituteString() {
        return this._substituteString;
    }
    public putSubstituteString(value: SubstituteStringProperty) {
        this._substituteString.internalValue = value;
    }
    public resetSubstituteString() {
        this._substituteString.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get substituteStringInput() {
        return this._substituteString.internalValue;
    }

    // trim_string - computed: true, optional: true, required: false
    private _trimString = new TrimStringPropertyOutputReference(this, "trim_string");
    public get trimString() {
        return this._trimString;
    }
    public putTrimString(value: TrimStringProperty) {
        this._trimString.internalValue = value;
    }
    public resetTrimString() {
        this._trimString.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get trimStringInput() {
        return this._trimString.internalValue;
    }

    // type_converter - computed: true, optional: true, required: false
    private _typeConverter = new TypeConverterPropertyOutputReference(this, "type_converter");
    public get typeConverter() {
        return this._typeConverter;
    }
    public putTypeConverter(value: TypeConverterProperty) {
        this._typeConverter.internalValue = value;
    }
    public resetTypeConverter() {
        this._typeConverter.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get typeConverterInput() {
        return this._typeConverter.internalValue;
    }

    // upper_case_string - computed: true, optional: true, required: false
    private _upperCaseString = new UpperCaseStringPropertyOutputReference(this, "upper_case_string");
    public get upperCaseString() {
        return this._upperCaseString;
    }
    public putUpperCaseString(value: UpperCaseStringProperty) {
        this._upperCaseString.internalValue = value;
    }
    public resetUpperCaseString() {
        this._upperCaseString.internalValue = undefined;
    }
    // Temporarily expose input value. Use with caution.
    public get upperCaseStringInput() {
        return this._upperCaseString.internalValue;
    }
}

export class ProcessorPropertyList extends cdktn.ComplexList {
    public internalValue? : ProcessorProperty[] | cdktn.IResolvable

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
    public get(index: number): ProcessorPropertyOutputReference {
        return new ProcessorPropertyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
    }
}
}

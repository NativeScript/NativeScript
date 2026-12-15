/// <reference path="./ns!CoreVideo.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ImageIO.d.ts" />
/// <reference path="./ns!Metal.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CoreML" {
import type * as interop from "ns:interop";
import { NSArray, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSFastEnumeration, NSRange, NSSecureCoding, NSSet, NSURL, NSValue } from "ns:native/ios/Foundation";
import { CGImagePropertyOrientation } from "ns:native/ios/ImageIO";
import { MTLCommandBuffer, MTLDevice, MTLTexture } from "ns:native/ios/Metal";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/CoreVideo";
export * from "ns:native/ios/ImageIO";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

/**
 * @since 17.0
 */
export function MLAllComputeDevices(): NSArray<MLComputeDeviceProtocol>;

/**
 * @since 12.0
 */
export class MLArrayBatchProvider extends NSObject implements MLBatchProvider {

	readonly array: NSArray<MLFeatureProvider>;

	readonly count: number; // inherited from MLBatchProvider

	constructor(); // inherited from NSObject

	constructor(o: { dictionary: NSDictionary<string, NSArray<any>>; });

	constructor(o: { featureProviderArray: NSArray<MLFeatureProvider> | MLFeatureProvider[]; });

	constructor(args: interop.Args<{}, MLArrayBatchProvider.Initializers>);

	featuresAtIndex(index: number): MLFeatureProvider;

	initWithDictionaryError(dictionary: NSDictionary<string, NSArray<any>>, error?: interop.Reference<NSError>): this;

	initWithFeatureProviderArray(array: NSArray<MLFeatureProvider> | MLFeatureProvider[]): this;
}

export namespace MLArrayBatchProvider {
	/** The initializer token objects MLArrayBatchProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { dictionary: NSDictionary<string, NSArray<any>>; } | { featureProviderArray: NSArray<MLFeatureProvider> | MLFeatureProvider[]; };
}

/**
 * @since 12.0
 */
export interface MLBatchProvider {

	count: number;

	featuresAtIndex(index: number): MLFeatureProvider;
}
export var MLBatchProvider: {

	prototype: MLBatchProvider;
};

/**
 * @since 17.0
 */
export class MLCPUComputeDevice extends NSObject implements MLComputeDeviceProtocol {
}

export namespace MLCPUComputeDevice {
	/** The initializer token objects MLCPUComputeDevice answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export interface MLComputeDeviceProtocol extends NSObjectProtocol {
}
export var MLComputeDeviceProtocol: {

	prototype: MLComputeDeviceProtocol;
};

/**
 * @since 17.4
 */
export class MLComputePlan extends NSObject {

	static loadContentsOfURLConfigurationCompletionHandler(url: NSURL, configuration: MLModelConfiguration, handler: (p1: MLComputePlan | null, p2: NSError | null) => void): void;

	static loadModelAssetConfigurationCompletionHandler(asset: MLModelAsset, configuration: MLModelConfiguration, handler: (p1: MLComputePlan | null, p2: NSError | null) => void): void;

	readonly modelStructure: MLModelStructure;

	computeDeviceUsageForMLProgramOperation(operation: MLModelStructureProgramOperation): MLComputePlanDeviceUsage | null;

	computeDeviceUsageForNeuralNetworkLayer(layer: MLModelStructureNeuralNetworkLayer): MLComputePlanDeviceUsage | null;

	estimatedCostOfMLProgramOperation(operation: MLModelStructureProgramOperation): MLComputePlanCost | null;
}

export namespace MLComputePlan {
	/** The initializer token objects MLComputePlan answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class MLComputePlanCost extends NSObject {

	readonly weight: number;
}

export namespace MLComputePlanCost {
	/** The initializer token objects MLComputePlanCost answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class MLComputePlanDeviceUsage extends NSObject {

	readonly preferredComputeDevice: MLComputeDeviceProtocol;

	readonly supportedComputeDevices: NSArray<MLComputeDeviceProtocol>;
}

export namespace MLComputePlanDeviceUsage {
	/** The initializer token objects MLComputePlanDeviceUsage answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 12.0
 */
export const enum MLComputeUnits {

	CPUOnly = 0,

	CPUAndGPU = 1,

	All = 2,

	CPUAndNeuralEngine = 3
}

/**
 * @since 11.2
 */
export interface MLCustomLayer {

	encodeToCommandBufferInputsOutputsError?(commandBuffer: MTLCommandBuffer, inputs: NSArray<MTLTexture> | MTLTexture[], outputs: NSArray<MTLTexture> | MTLTexture[], error?: interop.Reference<NSError>): boolean;

	evaluateOnCPUWithInputsOutputsError(inputs: NSArray<MLMultiArray> | MLMultiArray[], outputs: NSArray<MLMultiArray> | MLMultiArray[], error?: interop.Reference<NSError>): boolean;

	initWithParameterDictionaryError?(parameters: NSDictionary<string, any>, error?: interop.Reference<NSError>): MLCustomLayer;

	outputShapesForInputShapesError(inputShapes: NSArray<NSArray<number>> | NSArray<number>[], error?: interop.Reference<NSError>): NSArray<NSArray<number>> | null;

	setWeightDataError(weights: NSArray<NSData> | NSData[], error?: interop.Reference<NSError>): boolean;
}
export var MLCustomLayer: {

	prototype: MLCustomLayer;
};

/**
 * @since 12.0
 */
export interface MLCustomModel {

	initWithModelDescriptionParameterDictionaryError?(modelDescription: MLModelDescription, parameters: NSDictionary<string, any>, error?: interop.Reference<NSError>): MLCustomModel;

	predictionFromFeaturesOptionsError(input: MLFeatureProvider, options: MLPredictionOptions, error?: interop.Reference<NSError>): MLFeatureProvider | null;

	predictionsFromBatchOptionsError?(inputBatch: MLBatchProvider, options: MLPredictionOptions, error?: interop.Reference<NSError>): MLBatchProvider | null;
}
export var MLCustomModel: {

	prototype: MLCustomModel;
};

/**
 * @since 11.0
 */
export class MLDictionaryConstraint extends NSObject implements NSSecureCoding {

	readonly keyType: MLFeatureType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLDictionaryConstraint.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MLDictionaryConstraint {
	/** The initializer token objects MLDictionaryConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class MLDictionaryFeatureProvider extends NSObject implements MLFeatureProvider, NSFastEnumeration, NSSecureCoding {

	readonly dictionary: NSDictionary<string, MLFeatureValue>;

	readonly featureNames: NSSet<string>; // inherited from MLFeatureProvider

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { dictionary: NSDictionary<string, any>; });

	constructor(args: interop.Args<{}, MLDictionaryFeatureProvider.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	featureValueForName(featureName: string): MLFeatureValue | null;

	initWithCoder(coder: NSCoder): this;

	initWithDictionaryError(dictionary: NSDictionary<string, any>, error?: interop.Reference<NSError>): this;

	objectForKeyedSubscript(featureName: string): MLFeatureValue | null;
}

export namespace MLDictionaryFeatureProvider {
	/** The initializer token objects MLDictionaryFeatureProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { dictionary: NSDictionary<string, any>; };
}

/**
 * @since 11.0
 */
export class MLFeatureDescription extends NSObject implements NSCopying, NSSecureCoding {

	readonly dictionaryConstraint: MLDictionaryConstraint | null;

	readonly imageConstraint: MLImageConstraint | null;

	readonly multiArrayConstraint: MLMultiArrayConstraint | null;

	readonly name: string;

	readonly optional: boolean;

	/**
	 * @since 12.0
	 */
	readonly sequenceConstraint: MLSequenceConstraint | null;

	/**
	 * @since 18.0
	 */
	readonly stateConstraint: MLStateConstraint | null;

	readonly type: MLFeatureType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLFeatureDescription.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	isAllowedValue(value: MLFeatureValue): boolean;
}

export namespace MLFeatureDescription {
	/** The initializer token objects MLFeatureDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export interface MLFeatureProvider {

	featureNames: NSSet<string>;

	featureValueForName(featureName: string): MLFeatureValue | null;
}
export var MLFeatureProvider: {

	prototype: MLFeatureProvider;
};

/**
 * @since 11.0
 */
export const enum MLFeatureType {

	Invalid = 0,

	Int64 = 1,

	Double = 2,

	String = 3,

	Image = 4,

	MultiArray = 5,

	Dictionary = 6,

	Sequence = 7,

	State = 8
}

/**
 * @since 11.0
 */
export class MLFeatureValue extends NSObject implements NSCopying, NSSecureCoding {

	static featureValueWithCGImageConstraintOptionsError(cgImage: any, constraint: MLImageConstraint, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): MLFeatureValue;

	static featureValueWithCGImageOrientationConstraintOptionsError(cgImage: any, orientation: CGImagePropertyOrientation, constraint: MLImageConstraint, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): MLFeatureValue;

	static featureValueWithCGImageOrientationPixelsWidePixelsHighPixelFormatTypeOptionsError(cgImage: any, orientation: CGImagePropertyOrientation, pixelsWide: number, pixelsHigh: number, pixelFormatType: number, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): MLFeatureValue;

	static featureValueWithCGImagePixelsWidePixelsHighPixelFormatTypeOptionsError(cgImage: any, pixelsWide: number, pixelsHigh: number, pixelFormatType: number, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): MLFeatureValue;

	static featureValueWithDictionaryError(value: NSDictionary<any, number>, error?: interop.Reference<NSError>): MLFeatureValue;

	static featureValueWithDouble(value: number): MLFeatureValue;

	static featureValueWithImageAtURLConstraintOptionsError(url: NSURL, constraint: MLImageConstraint, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): MLFeatureValue;

	static featureValueWithImageAtURLOrientationConstraintOptionsError(url: NSURL, orientation: CGImagePropertyOrientation, constraint: MLImageConstraint, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): MLFeatureValue;

	static featureValueWithImageAtURLOrientationPixelsWidePixelsHighPixelFormatTypeOptionsError(url: NSURL, orientation: CGImagePropertyOrientation, pixelsWide: number, pixelsHigh: number, pixelFormatType: number, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): MLFeatureValue;

	static featureValueWithImageAtURLPixelsWidePixelsHighPixelFormatTypeOptionsError(url: NSURL, pixelsWide: number, pixelsHigh: number, pixelFormatType: number, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): MLFeatureValue;

	static featureValueWithInt64(value: number): MLFeatureValue;

	static featureValueWithMultiArray(value: MLMultiArray): MLFeatureValue;

	static featureValueWithPixelBuffer(value: any): MLFeatureValue;

	/**
	 * @since 12.0
	 */
	static featureValueWithSequence(sequence: MLSequence): MLFeatureValue;

	static featureValueWithString(value: string): MLFeatureValue;

	static undefinedFeatureValueWithType(type: MLFeatureType): MLFeatureValue;

	readonly dictionaryValue: NSDictionary<any, number>;

	readonly doubleValue: number;

	readonly imageBufferValue: any | null;

	readonly int64Value: number;

	readonly multiArrayValue: MLMultiArray | null;

	/**
	 * @since 12.0
	 */
	readonly sequenceValue: MLSequence | null;

	readonly stringValue: string;

	readonly type: MLFeatureType;

	readonly undefined: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLFeatureValue.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	isEqualToFeatureValue(value: MLFeatureValue): boolean;
}

export namespace MLFeatureValue {
	/** The initializer token objects MLFeatureValue answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export var MLFeatureValueImageOptionCropAndScale: string;

/**
 * @since 13.0
 */
export var MLFeatureValueImageOptionCropRect: string;

/**
 * @since 17.0
 */
export class MLGPUComputeDevice extends NSObject implements MLComputeDeviceProtocol {

	readonly metalDevice: MTLDevice;
}

export namespace MLGPUComputeDevice {
	/** The initializer token objects MLGPUComputeDevice answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export class MLImageConstraint extends NSObject implements NSSecureCoding {

	readonly pixelFormatType: number;

	readonly pixelsHigh: number;

	readonly pixelsWide: number;

	/**
	 * @since 12.0
	 */
	readonly sizeConstraint: MLImageSizeConstraint;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLImageConstraint.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MLImageConstraint {
	/** The initializer token objects MLImageConstraint answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export class MLImageSize extends NSObject implements NSSecureCoding {

	readonly pixelsHigh: number;

	readonly pixelsWide: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLImageSize.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MLImageSize {
	/** The initializer token objects MLImageSize answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export class MLImageSizeConstraint extends NSObject implements NSSecureCoding {

	readonly enumeratedImageSizes: NSArray<MLImageSize>;

	readonly pixelsHighRange: NSRange;

	readonly pixelsWideRange: NSRange;

	readonly type: MLImageSizeConstraintType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLImageSizeConstraint.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MLImageSizeConstraint {
	/** The initializer token objects MLImageSizeConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export const enum MLImageSizeConstraintType {

	Unspecified = 0,

	Enumerated = 2,

	Range = 3
}

/**
 * @since 13.0
 */
export class MLKey extends NSObject implements NSCopying, NSSecureCoding {

	readonly name: string;

	readonly scope: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLKey.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MLKey {
	/** The initializer token objects MLKey answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class MLMetricKey extends MLKey {

	static readonly epochIndex: MLMetricKey;

	static readonly lossValue: MLMetricKey;

	static readonly miniBatchIndex: MLMetricKey;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLMetricKey.Initializers>);
}

export namespace MLMetricKey {
	/** The initializer token objects MLMetricKey answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class MLModel extends NSObject {

	/**
	 * @since 16.0
	 */
	static compileModelAtURLCompletionHandler(modelURL: NSURL, handler: (p1: NSURL | null, p2: NSError | null) => void): void;

	/**
	 * @since 11.0
	 * @deprecated 100000
	 */
	static compileModelAtURLError(modelURL: NSURL, error?: interop.Reference<NSError>): NSURL | null;

	/**
	 * @since 14.0
	 */
	static loadContentsOfURLConfigurationCompletionHandler(url: NSURL, configuration: MLModelConfiguration, handler: (p1: MLModel | null, p2: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	static loadModelAssetConfigurationCompletionHandler(asset: MLModelAsset, configuration: MLModelConfiguration, handler: (p1: MLModel | null, p2: NSError | null) => void): void;

	/**
	 * @since 12.0
	 */
	static modelWithContentsOfURLConfigurationError(url: NSURL, configuration: MLModelConfiguration, error?: interop.Reference<NSError>): MLModel;

	static modelWithContentsOfURLError(url: NSURL, error?: interop.Reference<NSError>): MLModel;

	/**
	 * @since 12.0
	 */
	readonly configuration: MLModelConfiguration;

	readonly modelDescription: MLModelDescription;

	/**
	 * @since 17.0
	 */
	static readonly availableComputeDevices: NSArray<MLComputeDeviceProtocol>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MLModel.Initializers>);

	/**
	 * @since 18.0
	 */
	newState(): MLState;

	/**
	 * @since 13.0
	 */
	parameterValueForKeyError(key: MLParameterKey, error?: interop.Reference<NSError>): any | null;

	/**
	 * @since 17.0
	 */
	predictionFromFeaturesCompletionHandler(input: MLFeatureProvider, completionHandler: (p1: MLFeatureProvider | null, p2: NSError | null) => void): void;

	predictionFromFeaturesError(input: MLFeatureProvider, error?: interop.Reference<NSError>): MLFeatureProvider | null;

	/**
	 * @since 17.0
	 */
	predictionFromFeaturesOptionsCompletionHandler(input: MLFeatureProvider, options: MLPredictionOptions, completionHandler: (p1: MLFeatureProvider | null, p2: NSError | null) => void): void;

	predictionFromFeaturesOptionsError(input: MLFeatureProvider, options: MLPredictionOptions, error?: interop.Reference<NSError>): MLFeatureProvider | null;

	/**
	 * @since 18.0
	 */
	predictionFromFeaturesUsingStateError(inputFeatures: MLFeatureProvider, state: MLState, error?: interop.Reference<NSError>): MLFeatureProvider | null;

	/**
	 * @since 18.0
	 */
	predictionFromFeaturesUsingStateOptionsCompletionHandler(inputFeatures: MLFeatureProvider, state: MLState, options: MLPredictionOptions, completionHandler: (p1: MLFeatureProvider | null, p2: NSError | null) => void): void;

	/**
	 * @since 18.0
	 */
	predictionFromFeaturesUsingStateOptionsError(inputFeatures: MLFeatureProvider, state: MLState, options: MLPredictionOptions, error?: interop.Reference<NSError>): MLFeatureProvider | null;

	/**
	 * @since 12.0
	 */
	predictionsFromBatchError(inputBatch: MLBatchProvider, error?: interop.Reference<NSError>): MLBatchProvider | null;

	/**
	 * @since 12.0
	 */
	predictionsFromBatchOptionsError(inputBatch: MLBatchProvider, options: MLPredictionOptions, error?: interop.Reference<NSError>): MLBatchProvider | null;
}

export namespace MLModel {
	/** The initializer token objects MLModel answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class MLModelAsset extends NSObject {

	/**
	 * @since 18.0
	 */
	static modelAssetWithSpecificationDataBlobMappingError(specificationData: NSData, blobMapping: NSDictionary<NSURL, NSData>, error?: interop.Reference<NSError>): MLModelAsset;

	/**
	 * @since 16.0
	 */
	static modelAssetWithSpecificationDataError(specificationData: NSData, error?: interop.Reference<NSError>): MLModelAsset;

	/**
	 * @since 18.0
	 */
	static modelAssetWithURLError(compiledModelURL: NSURL, error?: interop.Reference<NSError>): MLModelAsset;

	/**
	 * @since 18.0
	 */
	functionNamesWithCompletionHandler(handler: (p1: NSArray<string> | null, p2: NSError | null) => void): void;

	/**
	 * @since 18.0
	 */
	modelDescriptionOfFunctionNamedCompletionHandler(functionName: string, handler: (p1: MLModelDescription | null, p2: NSError | null) => void): void;

	/**
	 * @since 18.0
	 */
	modelDescriptionWithCompletionHandler(handler: (p1: MLModelDescription | null, p2: NSError | null) => void): void;
}

export namespace MLModelAsset {
	/** The initializer token objects MLModelAsset answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export var MLModelAuthorKey: string;

/**
 * @since 12.0
 */
export class MLModelConfiguration extends NSObject implements NSCopying, NSSecureCoding {

	allowLowPrecisionAccumulationOnGPU: boolean;

	computeUnits: MLComputeUnits;

	/**
	 * @since 18.0
	 */
	functionName: string | null;

	/**
	 * @since 16.0
	 */
	modelDisplayName: string | null;

	/**
	 * @since 17.4
	 */
	optimizationHints: MLOptimizationHints;

	parameters: NSDictionary<MLParameterKey, any> | null;

	preferredMetalDevice: MTLDevice | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLModelConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MLModelConfiguration {
	/** The initializer token objects MLModelConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export var MLModelCreatorDefinedKey: string;

/**
 * @since 11.0
 */
export class MLModelDescription extends NSObject implements NSSecureCoding {

	/**
	 * @since 14.0
	 */
	readonly classLabels: NSArray<any> | null;

	readonly inputDescriptionsByName: NSDictionary<string, MLFeatureDescription>;

	readonly isUpdatable: boolean;

	readonly metadata: NSDictionary<string, any>;

	readonly outputDescriptionsByName: NSDictionary<string, MLFeatureDescription>;

	readonly parameterDescriptionsByKey: NSDictionary<MLParameterKey, MLParameterDescription>;

	readonly predictedFeatureName: string | null;

	readonly predictedProbabilitiesName: string | null;

	/**
	 * @since 18.0
	 */
	readonly stateDescriptionsByName: NSDictionary<string, MLFeatureDescription>;

	readonly trainingInputDescriptionsByName: NSDictionary<string, MLFeatureDescription>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLModelDescription.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MLModelDescription {
	/** The initializer token objects MLModelDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export var MLModelDescriptionKey: string;

/**
 * @since 11.0
 */
export const enum MLModelError {

	Generic = 0,

	FeatureType = 1,

	IO = 3,

	CustomLayer = 4,

	CustomModel = 5,

	Update = 6,

	Parameters = 7,

	ModelDecryptionKeyFetch = 8,

	ModelDecryption = 9,

	ModelCollection = 10,

	PredictionCancelled = 11
}

/**
 * @since 11.0
 */
export var MLModelErrorDomain: string;

/**
 * @since 11.0
 */
export var MLModelLicenseKey: string;

/**
 * @since 17.4
 */
export class MLModelStructure extends NSObject {

	static loadContentsOfURLCompletionHandler(url: NSURL, handler: (p1: MLModelStructure | null, p2: NSError | null) => void): void;

	static loadModelAssetCompletionHandler(asset: MLModelAsset, handler: (p1: MLModelStructure | null, p2: NSError | null) => void): void;

	readonly neuralNetwork: MLModelStructureNeuralNetwork | null;

	readonly pipeline: MLModelStructurePipeline | null;

	readonly program: MLModelStructureProgram | null;
}

export namespace MLModelStructure {
	/** The initializer token objects MLModelStructure answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class MLModelStructureNeuralNetwork extends NSObject {

	readonly layers: NSArray<MLModelStructureNeuralNetworkLayer>;
}

export namespace MLModelStructureNeuralNetwork {
	/** The initializer token objects MLModelStructureNeuralNetwork answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class MLModelStructureNeuralNetworkLayer extends NSObject {

	readonly inputNames: NSArray<string>;

	readonly name: string;

	readonly outputNames: NSArray<string>;

	readonly type: string;
}

export namespace MLModelStructureNeuralNetworkLayer {
	/** The initializer token objects MLModelStructureNeuralNetworkLayer answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class MLModelStructurePipeline extends NSObject {

	readonly subModelNames: NSArray<string>;

	readonly subModels: NSArray<MLModelStructure>;
}

export namespace MLModelStructurePipeline {
	/** The initializer token objects MLModelStructurePipeline answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class MLModelStructureProgram extends NSObject {

	readonly functions: NSDictionary<string, MLModelStructureProgramFunction>;
}

export namespace MLModelStructureProgram {
	/** The initializer token objects MLModelStructureProgram answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class MLModelStructureProgramArgument extends NSObject {

	readonly bindings: NSArray<MLModelStructureProgramBinding>;
}

export namespace MLModelStructureProgramArgument {
	/** The initializer token objects MLModelStructureProgramArgument answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class MLModelStructureProgramBinding extends NSObject {

	readonly name: string | null;

	readonly value: MLModelStructureProgramValue | null;
}

export namespace MLModelStructureProgramBinding {
	/** The initializer token objects MLModelStructureProgramBinding answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class MLModelStructureProgramBlock extends NSObject {

	readonly inputs: NSArray<MLModelStructureProgramNamedValueType>;

	readonly operations: NSArray<MLModelStructureProgramOperation>;

	readonly outputNames: NSArray<string>;
}

export namespace MLModelStructureProgramBlock {
	/** The initializer token objects MLModelStructureProgramBlock answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class MLModelStructureProgramFunction extends NSObject {

	readonly block: MLModelStructureProgramBlock;

	readonly inputs: NSArray<MLModelStructureProgramNamedValueType>;
}

export namespace MLModelStructureProgramFunction {
	/** The initializer token objects MLModelStructureProgramFunction answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class MLModelStructureProgramNamedValueType extends NSObject {

	readonly name: string;

	readonly type: MLModelStructureProgramValueType;
}

export namespace MLModelStructureProgramNamedValueType {
	/** The initializer token objects MLModelStructureProgramNamedValueType answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class MLModelStructureProgramOperation extends NSObject {

	readonly blocks: NSArray<MLModelStructureProgramBlock>;

	readonly inputs: NSDictionary<string, MLModelStructureProgramArgument>;

	readonly operatorName: string;

	readonly outputs: NSArray<MLModelStructureProgramNamedValueType>;
}

export namespace MLModelStructureProgramOperation {
	/** The initializer token objects MLModelStructureProgramOperation answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class MLModelStructureProgramValue extends NSObject {
}

export namespace MLModelStructureProgramValue {
	/** The initializer token objects MLModelStructureProgramValue answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export class MLModelStructureProgramValueType extends NSObject {
}

export namespace MLModelStructureProgramValueType {
	/** The initializer token objects MLModelStructureProgramValueType answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export var MLModelVersionStringKey: string;

/**
 * @since 11.0
 */
export class MLMultiArray extends NSObject implements NSSecureCoding {

	/**
	 * @since 14.0
	 */
	static multiArrayByConcatenatingMultiArraysAlongAxisDataType(multiArrays: NSArray<MLMultiArray> | MLMultiArray[], axis: number, dataType: MLMultiArrayDataType): MLMultiArray;

	readonly count: number;

	/**
	 * @since 11.0
	 * @deprecated 100000
	 */
	readonly dataPointer: interop.Pointer | interop.Reference<any> | null;

	readonly dataType: MLMultiArrayDataType;

	/**
	 * @since 16.0
	 */
	readonly pixelBuffer: any | null;

	readonly shape: NSArray<number>;

	readonly strides: NSArray<number>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding
	[index: number]: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { dataPointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; shape: NSArray<number> | number[]; dataType: MLMultiArrayDataType; strides: NSArray<number> | number[]; deallocator: (p1: interop.Pointer | interop.Reference<any> | null) => void | null; });

	/**
	 * @since 16.0
	 */
	constructor(o: { pixelBuffer: any; shape: NSArray<number> | number[]; });

	constructor(o: { shape: NSArray<number> | number[]; dataType: MLMultiArrayDataType; });

	/**
	 * @since 18.0
	 */
	constructor(o: { shape: NSArray<number> | number[]; dataType: MLMultiArrayDataType; strides: NSArray<number> | number[]; });

	constructor(args: interop.Args<{}, MLMultiArray.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 15.4
	 */
	getBytesWithHandler(handler: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void): void;

	/**
	 * @since 15.4
	 */
	getMutableBytesWithHandler(handler: (p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: NSArray<number>) => void): void;

	initWithCoder(coder: NSCoder): this;

	initWithDataPointerShapeDataTypeStridesDeallocatorError(dataPointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, shape: NSArray<number> | number[], dataType: MLMultiArrayDataType, strides: NSArray<number> | number[], deallocator: (p1: interop.Pointer | interop.Reference<any> | null) => void | null, error?: interop.Reference<NSError>): this;

	/**
	 * @since 16.0
	 */
	initWithPixelBufferShape(pixelBuffer: any, shape: NSArray<number> | number[]): this;

	initWithShapeDataTypeError(shape: NSArray<number> | number[], dataType: MLMultiArrayDataType, error?: interop.Reference<NSError>): this;

	/**
	 * @since 18.0
	 */
	initWithShapeDataTypeStrides(shape: NSArray<number> | number[], dataType: MLMultiArrayDataType, strides: NSArray<number> | number[]): this;

	objectAtIndexedSubscript(idx: number): number;

	objectForKeyedSubscript(key: NSArray<number> | number[]): number;

	setObjectAtIndexedSubscript(obj: number, idx: number): void;

	setObjectForKeyedSubscript(obj: number, key: NSArray<number> | number[]): void;

	/**
	 * @since 18.0
	 */
	transferToMultiArray(destinationMultiArray: MLMultiArray): void;
}

export namespace MLMultiArray {
	/** The initializer token objects MLMultiArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { dataPointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; shape: NSArray<number> | number[]; dataType: MLMultiArrayDataType; strides: NSArray<number> | number[]; deallocator: (p1: interop.Pointer | interop.Reference<any> | null) => void | null; } | { pixelBuffer: any; shape: NSArray<number> | number[]; } | { shape: NSArray<number> | number[]; dataType: MLMultiArrayDataType; } | { shape: NSArray<number> | number[]; dataType: MLMultiArrayDataType; strides: NSArray<number> | number[]; };
}

/**
 * @since 11.0
 */
export class MLMultiArrayConstraint extends NSObject implements NSSecureCoding {

	readonly dataType: MLMultiArrayDataType;

	readonly shape: NSArray<number>;

	/**
	 * @since 12.0
	 */
	readonly shapeConstraint: MLMultiArrayShapeConstraint;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLMultiArrayConstraint.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MLMultiArrayConstraint {
	/** The initializer token objects MLMultiArrayConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export const enum MLMultiArrayDataType {

	Double = 65600,

	Float64 = 65600,

	Float32 = 65568,

	Float16 = 65552,

	Float = 65568,

	Int32 = 131104,

	Int8 = 131080
}

/**
 * @since 12.0
 */
export class MLMultiArrayShapeConstraint extends NSObject implements NSSecureCoding {

	readonly enumeratedShapes: NSArray<NSArray<number>>;

	readonly sizeRangeForDimension: NSArray<NSValue>;

	readonly type: MLMultiArrayShapeConstraintType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLMultiArrayShapeConstraint.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MLMultiArrayShapeConstraint {
	/** The initializer token objects MLMultiArrayShapeConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum MLMultiArrayShapeConstraintType {

	Unspecified = 1,

	Enumerated = 2,

	Range = 3
}

/**
 * @since 17.0
 */
export class MLNeuralEngineComputeDevice extends NSObject implements MLComputeDeviceProtocol {

	readonly totalCoreCount: number;
}

export namespace MLNeuralEngineComputeDevice {
	/** The initializer token objects MLNeuralEngineComputeDevice answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class MLNumericConstraint extends NSObject implements NSSecureCoding {

	readonly enumeratedNumbers: NSSet<number> | null;

	readonly maxNumber: number;

	readonly minNumber: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLNumericConstraint.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MLNumericConstraint {
	/** The initializer token objects MLNumericConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 17.4
 */
export class MLOptimizationHints extends NSObject implements NSCopying, NSSecureCoding {

	reshapeFrequency: MLReshapeFrequencyHint;

	/**
	 * @since 18.0
	 */
	specializationStrategy: MLSpecializationStrategy;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLOptimizationHints.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MLOptimizationHints {
	/** The initializer token objects MLOptimizationHints answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class MLParameterDescription extends NSObject implements NSSecureCoding {

	readonly defaultValue: any;

	readonly key: MLParameterKey;

	readonly numericConstraint: MLNumericConstraint | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLParameterDescription.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MLParameterDescription {
	/** The initializer token objects MLParameterDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class MLParameterKey extends MLKey {

	static readonly beta1: MLParameterKey;

	static readonly beta2: MLParameterKey;

	static readonly biases: MLParameterKey;

	static readonly epochs: MLParameterKey;

	static readonly eps: MLParameterKey;

	static readonly learningRate: MLParameterKey;

	static readonly linkedModelFileName: MLParameterKey;

	static readonly linkedModelSearchPath: MLParameterKey;

	static readonly miniBatchSize: MLParameterKey;

	static readonly momentum: MLParameterKey;

	static readonly numberOfNeighbors: MLParameterKey;

	static readonly seed: MLParameterKey;

	static readonly shuffle: MLParameterKey;

	static readonly weights: MLParameterKey;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLParameterKey.Initializers>);

	scopedTo(scope: string): MLParameterKey;
}

export namespace MLParameterKey {
	/** The initializer token objects MLParameterKey answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class MLPredictionOptions extends NSObject {

	/**
	 * @since 16.0
	 */
	outputBackings: NSDictionary<string, any>;

	/**
	 * @since 11.0
	 * @deprecated 15.0
	 */
	usesCPUOnly: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MLPredictionOptions.Initializers>);
}

export namespace MLPredictionOptions {
	/** The initializer token objects MLPredictionOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.4
 */
export const enum MLReshapeFrequencyHint {

	Frequent = 0,

	Infrequent = 1
}

/**
 * @since 12.0
 */
export class MLSequence extends NSObject implements NSSecureCoding {

	static emptySequenceWithType(type: MLFeatureType): MLSequence;

	static sequenceWithInt64Array(int64Values: NSArray<number> | number[]): MLSequence;

	static sequenceWithStringArray(stringValues: NSArray<string> | string[]): MLSequence;

	readonly int64Values: NSArray<number>;

	readonly stringValues: NSArray<string>;

	readonly type: MLFeatureType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLSequence.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MLSequence {
	/** The initializer token objects MLSequence answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export class MLSequenceConstraint extends NSObject implements NSSecureCoding {

	readonly countRange: NSRange;

	readonly valueDescription: MLFeatureDescription;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLSequenceConstraint.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MLSequenceConstraint {
	/** The initializer token objects MLSequenceConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export const enum MLSpecializationStrategy {

	Default = 0,

	FastPrediction = 1
}

/**
 * @since 18.0
 */
export class MLState extends NSObject {

	/**
	 * @since 18.0
	 */
	getMultiArrayForStateNamedHandler(stateName: string, handler: (p1: MLMultiArray) => void): void;
}

export namespace MLState {
	/** The initializer token objects MLState answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class MLStateConstraint extends NSObject implements NSSecureCoding {

	/**
	 * @since 18.0
	 */
	readonly bufferShape: NSArray<number>;

	/**
	 * @since 18.0
	 */
	readonly dataType: MLMultiArrayDataType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MLStateConstraint.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MLStateConstraint {
	/** The initializer token objects MLStateConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class MLTask extends NSObject {

	readonly error: NSError | null;

	readonly state: MLTaskState;

	readonly taskIdentifier: string;

	cancel(): void;

	resume(): void;
}

export namespace MLTask {
	/** The initializer token objects MLTask answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum MLTaskState {

	Suspended = 1,

	Running = 2,

	Cancelling = 3,

	Completed = 4,

	Failed = 5
}

/**
 * @since 13.0
 */
export class MLUpdateContext extends NSObject {

	readonly event: MLUpdateProgressEvent;

	readonly metrics: NSDictionary<MLMetricKey, any>;

	readonly model: MLModel & MLWritable;

	readonly parameters: NSDictionary<MLParameterKey, any>;

	readonly task: MLUpdateTask;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MLUpdateContext.Initializers>);
}

export namespace MLUpdateContext {
	/** The initializer token objects MLUpdateContext answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum MLUpdateProgressEvent {

	TrainingBegin = 1,

	EpochEnd = 2,

	MiniBatchEnd = 4
}

/**
 * @since 13.0
 */
export class MLUpdateProgressHandlers extends NSObject {

	constructor(o: { forEvents: MLUpdateProgressEvent; progressHandler: (p1: MLUpdateContext) => void | null; completionHandler: (p1: MLUpdateContext) => void; });

	constructor(args: interop.Args<{}, MLUpdateProgressHandlers.Initializers>);

	initForEventsProgressHandlerCompletionHandler(interestedEvents: MLUpdateProgressEvent, progressHandler: (p1: MLUpdateContext) => void | null, completionHandler: (p1: MLUpdateContext) => void): this;
}

export namespace MLUpdateProgressHandlers {
	/** The initializer token objects MLUpdateProgressHandlers answers to, for [interop.initializer.args]. */
	type Initializers = { forEvents: MLUpdateProgressEvent; progressHandler: (p1: MLUpdateContext) => void | null; completionHandler: (p1: MLUpdateContext) => void; };
}

/**
 * @since 13.0
 */
export class MLUpdateTask extends MLTask {

	/**
	 * @since 14.0
	 */
	static updateTaskForModelAtURLTrainingDataCompletionHandlerError(modelURL: NSURL, trainingData: MLBatchProvider, completionHandler: (p1: MLUpdateContext) => void, error?: interop.Reference<NSError>): MLUpdateTask;

	static updateTaskForModelAtURLTrainingDataConfigurationCompletionHandlerError(modelURL: NSURL, trainingData: MLBatchProvider, configuration: MLModelConfiguration | null, completionHandler: (p1: MLUpdateContext) => void, error?: interop.Reference<NSError>): MLUpdateTask;

	static updateTaskForModelAtURLTrainingDataConfigurationProgressHandlersError(modelURL: NSURL, trainingData: MLBatchProvider, configuration: MLModelConfiguration | null, progressHandlers: MLUpdateProgressHandlers, error?: interop.Reference<NSError>): MLUpdateTask;

	/**
	 * @since 14.0
	 */
	static updateTaskForModelAtURLTrainingDataProgressHandlersError(modelURL: NSURL, trainingData: MLBatchProvider, progressHandlers: MLUpdateProgressHandlers, error?: interop.Reference<NSError>): MLUpdateTask;

	resumeWithParameters(updateParameters: NSDictionary<MLParameterKey, any>): void;
}

export namespace MLUpdateTask {
	/** The initializer token objects MLUpdateTask answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export interface MLWritable extends NSObjectProtocol {

	writeToURLError(url: NSURL, error?: interop.Reference<NSError>): boolean;
}
export var MLWritable: {

	prototype: MLWritable;
};
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreML": typeof import("ns:native/ios/CoreML");
	}
}

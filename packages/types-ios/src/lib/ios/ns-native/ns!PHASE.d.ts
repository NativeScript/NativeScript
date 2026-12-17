/// <reference path="./ns!AVFAudio.d.ts" />
/// <reference path="./ns!AVFoundation.d.ts" />
/// <reference path="./ns!CoreAudioTypes.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ModelIO.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!simd.d.ts" />
declare module "ns:native/ios/PHASE" {
import type * as interop from "ns:interop";
import { AVAudioChannelLayout, AVAudioFormat, AVAudioPCMBuffer, AVAudioTime } from "ns:native/ios/AVFAudio";
import { AudioBufferList, AudioTimeStamp } from "ns:native/ios/CoreAudioTypes";
import { NSArray, NSCopying, NSData, NSDictionary, NSError, NSSet, NSURL } from "ns:native/ios/Foundation";
import { MDLMesh } from "ns:native/ios/ModelIO";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { simd_float4x4, simd_quatf } from "ns:native/ios/simd";
export * from "ns:native/ios/AVFoundation";
export * from "ns:native/ios/ModelIO";
export { __tg_promote } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction2 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction3 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction4 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction5 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction6 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction7 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction8 } from "ns:native/ios/_DarwinFoundation2";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { posix_memalign } from "ns:native/ios/_Builtin_intrinsics";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

/**
 * @since 15.0
 */
export class PHASEAmbientMixerDefinition extends PHASEMixerDefinition {

	readonly inputChannelLayout: AVAudioChannelLayout;

	readonly orientation: simd_quatf;

	constructor(o: { channelLayout: AVAudioChannelLayout; orientation: simd_quatf; });

	constructor(o: { channelLayout: AVAudioChannelLayout; orientation: simd_quatf; identifier: string; });

	constructor(args: interop.Args<{}, PHASEAmbientMixerDefinition.Initializers>);

	initWithChannelLayoutOrientation(layout: AVAudioChannelLayout, orientation: simd_quatf): this;

	initWithChannelLayoutOrientationIdentifier(layout: AVAudioChannelLayout, orientation: simd_quatf, identifier: string): this;
}

export namespace PHASEAmbientMixerDefinition {
	/** The initializer token objects PHASEAmbientMixerDefinition answers to, for [interop.initializer.args]. */
	type Initializers = { channelLayout: AVAudioChannelLayout; orientation: simd_quatf; } | { channelLayout: AVAudioChannelLayout; orientation: simd_quatf; identifier: string; };
}

/**
 * @since 15.0
 */
export class PHASEAsset extends NSObject {

	readonly identifier: string;
}

export namespace PHASEAsset {
	/** The initializer token objects PHASEAsset answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum PHASEAssetError {

	FailedToLoad = 1346920801,

	InvalidEngineInstance = 1346920802,

	BadParameters = 1346920803,

	AlreadyExists = 1346920804,

	GeneralError = 1346920805,

	MemoryAllocation = 1346920806
}

export var PHASEAssetErrorDomain: string;

/**
 * @since 15.0
 */
export class PHASEAssetRegistry extends NSObject {

	readonly globalMetaParameters: NSDictionary<string, PHASEMetaParameter>;

	assetForIdentifier(identifier: string): PHASEAsset | null;

	registerGlobalMetaParameterError(metaParameterDefinition: PHASEMetaParameterDefinition, error?: interop.Reference<NSError>): PHASEGlobalMetaParameterAsset | null;

	registerSoundAssetAtURLIdentifierAssetTypeChannelLayoutNormalizationModeError(url: NSURL, identifier: string | null, assetType: PHASEAssetType, channelLayout: AVAudioChannelLayout | null, normalizationMode: PHASENormalizationMode, error?: interop.Reference<NSError>): PHASESoundAsset | null;

	registerSoundAssetWithDataIdentifierFormatNormalizationModeError(data: NSData, identifier: string | null, format: AVAudioFormat, normalizationMode: PHASENormalizationMode, error?: interop.Reference<NSError>): PHASESoundAsset | null;

	registerSoundEventAssetWithRootNodeIdentifierError(rootNode: PHASESoundEventNodeDefinition, identifier: string | null, error?: interop.Reference<NSError>): PHASESoundEventNodeAsset | null;

	unregisterAssetWithIdentifierCompletion(identifier: string, handler: (p1: boolean) => void | null): void;
}

export namespace PHASEAssetRegistry {
	/** The initializer token objects PHASEAssetRegistry answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum PHASEAssetType {

	Resident = 0,

	Streamed = 1
}

/**
 * @since 18.0
 */
export const enum PHASEAutomaticHeadTrackingFlags {

	Orientation = 1,

	Position = 2
}

/**
 * @since 15.0
 */
export class PHASEBlendNodeDefinition extends PHASESoundEventNodeDefinition {

	readonly blendParameterDefinition: PHASENumberMetaParameterDefinition | null;

	readonly spatialMixerDefinitionForDistance: PHASESpatialMixerDefinition | null;

	constructor(o: { distanceBlendWithSpatialMixerDefinition: PHASESpatialMixerDefinition; });

	constructor(o: { distanceBlendWithSpatialMixerDefinition: PHASESpatialMixerDefinition; identifier: string; });

	constructor(o: { blendMetaParameterDefinition: PHASENumberMetaParameterDefinition; });

	constructor(o: { blendMetaParameterDefinition: PHASENumberMetaParameterDefinition; identifier: string; });

	constructor(args: interop.Args<{}, PHASEBlendNodeDefinition.Initializers>);

	addRangeForInputValuesAboveFullGainAtValueFadeCurveTypeSubtree(value: number, fullGainAtValue: number, fadeCurveType: PHASECurveType, subtree: PHASESoundEventNodeDefinition): void;

	addRangeForInputValuesBelowFullGainAtValueFadeCurveTypeSubtree(value: number, fullGainAtValue: number, fadeCurveType: PHASECurveType, subtree: PHASESoundEventNodeDefinition): void;

	addRangeForInputValuesBetweenHighValueFullGainAtLowValueFullGainAtHighValueLowFadeCurveTypeHighFadeCurveTypeSubtree(lowValue: number, highValue: number, fullGainAtLowValue: number, fullGainAtHighValue: number, lowFadeCurveType: PHASECurveType, highFadeCurveType: PHASECurveType, subtree: PHASESoundEventNodeDefinition): void;

	addRangeWithEnvelopeSubtree(envelope: PHASEEnvelope, subtree: PHASESoundEventNodeDefinition): void;

	initDistanceBlendWithSpatialMixerDefinition(spatialMixerDefinition: PHASESpatialMixerDefinition): this;

	initDistanceBlendWithSpatialMixerDefinitionIdentifier(spatialMixerDefinition: PHASESpatialMixerDefinition, identifier: string): this;

	initWithBlendMetaParameterDefinition(blendMetaParameterDefinition: PHASENumberMetaParameterDefinition): this;

	initWithBlendMetaParameterDefinitionIdentifier(blendMetaParameterDefinition: PHASENumberMetaParameterDefinition, identifier: string): this;
}

export namespace PHASEBlendNodeDefinition {
	/** The initializer token objects PHASEBlendNodeDefinition answers to, for [interop.initializer.args]. */
	type Initializers = { distanceBlendWithSpatialMixerDefinition: PHASESpatialMixerDefinition; } | { distanceBlendWithSpatialMixerDefinition: PHASESpatialMixerDefinition; identifier: string; } | { blendMetaParameterDefinition: PHASENumberMetaParameterDefinition; } | { blendMetaParameterDefinition: PHASENumberMetaParameterDefinition; identifier: string; };
}

export const enum PHASECalibrationMode {

	None = 0,

	RelativeSpl = 1,

	AbsoluteSpl = 2
}

/**
 * @since 15.0
 */
export class PHASECardioidDirectivityModelParameters extends PHASEDirectivityModelParameters {

	readonly subbandParameters: NSArray<PHASECardioidDirectivityModelSubbandParameters>;

	constructor(o: { subbandParameters: NSArray<PHASECardioidDirectivityModelSubbandParameters> | PHASECardioidDirectivityModelSubbandParameters[]; });

	constructor(args: interop.Args<{}, PHASECardioidDirectivityModelParameters.Initializers>);

	initWithSubbandParameters(subbandParameters: NSArray<PHASECardioidDirectivityModelSubbandParameters> | PHASECardioidDirectivityModelSubbandParameters[]): this;
}

export namespace PHASECardioidDirectivityModelParameters {
	/** The initializer token objects PHASECardioidDirectivityModelParameters answers to, for [interop.initializer.args]. */
	type Initializers = { subbandParameters: NSArray<PHASECardioidDirectivityModelSubbandParameters> | PHASECardioidDirectivityModelSubbandParameters[]; };
}

/**
 * @since 15.0
 */
export class PHASECardioidDirectivityModelSubbandParameters extends NSObject {

	frequency: number;

	pattern: number;

	sharpness: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHASECardioidDirectivityModelSubbandParameters.Initializers>);
}

export namespace PHASECardioidDirectivityModelSubbandParameters {
	/** The initializer token objects PHASECardioidDirectivityModelSubbandParameters answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export class PHASEChannelMixerDefinition extends PHASEMixerDefinition {

	readonly inputChannelLayout: AVAudioChannelLayout;

	constructor(o: { channelLayout: AVAudioChannelLayout; });

	constructor(o: { channelLayout: AVAudioChannelLayout; identifier: string; });

	constructor(args: interop.Args<{}, PHASEChannelMixerDefinition.Initializers>);

	initWithChannelLayout(layout: AVAudioChannelLayout): this;

	initWithChannelLayoutIdentifier(layout: AVAudioChannelLayout, identifier: string): this;
}

export namespace PHASEChannelMixerDefinition {
	/** The initializer token objects PHASEChannelMixerDefinition answers to, for [interop.initializer.args]. */
	type Initializers = { channelLayout: AVAudioChannelLayout; } | { channelLayout: AVAudioChannelLayout; identifier: string; };
}

/**
 * @since 15.0
 */
export class PHASEConeDirectivityModelParameters extends PHASEDirectivityModelParameters {

	readonly subbandParameters: NSArray<PHASEConeDirectivityModelSubbandParameters>;

	constructor(o: { subbandParameters: NSArray<PHASEConeDirectivityModelSubbandParameters> | PHASEConeDirectivityModelSubbandParameters[]; });

	constructor(args: interop.Args<{}, PHASEConeDirectivityModelParameters.Initializers>);

	initWithSubbandParameters(subbandParameters: NSArray<PHASEConeDirectivityModelSubbandParameters> | PHASEConeDirectivityModelSubbandParameters[]): this;
}

export namespace PHASEConeDirectivityModelParameters {
	/** The initializer token objects PHASEConeDirectivityModelParameters answers to, for [interop.initializer.args]. */
	type Initializers = { subbandParameters: NSArray<PHASEConeDirectivityModelSubbandParameters> | PHASEConeDirectivityModelSubbandParameters[]; };
}

/**
 * @since 15.0
 */
export class PHASEConeDirectivityModelSubbandParameters extends NSObject {

	frequency: number;

	readonly innerAngle: number;

	readonly outerAngle: number;

	outerGain: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHASEConeDirectivityModelSubbandParameters.Initializers>);

	setInnerAngleOuterAngle(innerAngle: number, outerAngle: number): void;
}

export namespace PHASEConeDirectivityModelSubbandParameters {
	/** The initializer token objects PHASEConeDirectivityModelSubbandParameters answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export class PHASEContainerNodeDefinition extends PHASESoundEventNodeDefinition {

	constructor(); // inherited from NSObject

	constructor(o: { identifier: string; });

	constructor(args: interop.Args<{}, PHASEContainerNodeDefinition.Initializers>);

	addSubtree(subtree: PHASESoundEventNodeDefinition): void;

	initWithIdentifier(identifier: string): this;
}

export namespace PHASEContainerNodeDefinition {
	/** The initializer token objects PHASEContainerNodeDefinition answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { identifier: string; };
}

export const enum PHASECullOption {

	Terminate = 0,

	SleepWakeAtZero = 1,

	SleepWakeAtRandomOffset = 2,

	SleepWakeAtRealtimeOffset = 3,

	DoNotCull = 4
}

export const enum PHASECurveType {

	Linear = 1668435054,

	Squared = 1668436849,

	InverseSquared = 1668434257,

	Cubed = 1668432757,

	InverseCubed = 1668434243,

	Sine = 1668436846,

	InverseSine = 1668434259,

	Sigmoid = 1668436839,

	InverseSigmoid = 1668434247,

	HoldStartValue = 1668434003,

	JumpToEndValue = 1668434501
}

/**
 * @since 15.0
 */
export class PHASEDefinition extends NSObject {

	readonly identifier: string;
}

export namespace PHASEDefinition {
	/** The initializer token objects PHASEDefinition answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class PHASEDirectivityModelParameters extends NSObject {
}

export namespace PHASEDirectivityModelParameters {
	/** The initializer token objects PHASEDirectivityModelParameters answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class PHASEDistanceModelFadeOutParameters extends NSObject {

	readonly cullDistance: number;

	constructor(o: { cullDistance: number; });

	constructor(args: interop.Args<{}, PHASEDistanceModelFadeOutParameters.Initializers>);

	initWithCullDistance(cullDistance: number): this;
}

export namespace PHASEDistanceModelFadeOutParameters {
	/** The initializer token objects PHASEDistanceModelFadeOutParameters answers to, for [interop.initializer.args]. */
	type Initializers = { cullDistance: number; };
}

/**
 * @since 15.0
 */
export class PHASEDistanceModelParameters extends NSObject {

	fadeOutParameters: PHASEDistanceModelFadeOutParameters | null;
}

export namespace PHASEDistanceModelParameters {
	/** The initializer token objects PHASEDistanceModelParameters answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class PHASEDucker extends NSObject {

	readonly active: boolean;

	readonly attackCurve: PHASECurveType;

	readonly attackTime: number;

	readonly gain: number;

	readonly identifier: string;

	readonly releaseCurve: PHASECurveType;

	readonly releaseTime: number;

	readonly sourceGroups: NSSet<PHASEGroup>;

	readonly targetGroups: NSSet<PHASEGroup>;

	constructor(o: { engine: PHASEEngine; sourceGroups: NSSet<PHASEGroup>; targetGroups: NSSet<PHASEGroup>; gain: number; attackTime: number; releaseTime: number; attackCurve: PHASECurveType; releaseCurve: PHASECurveType; });

	constructor(args: interop.Args<{}, PHASEDucker.Initializers>);

	activate(): void;

	deactivate(): void;

	initWithEngineSourceGroupsTargetGroupsGainAttackTimeReleaseTimeAttackCurveReleaseCurve(engine: PHASEEngine, sourceGroups: NSSet<PHASEGroup>, targetGroups: NSSet<PHASEGroup>, gain: number, attackTime: number, releaseTime: number, attackCurve: PHASECurveType, releaseCurve: PHASECurveType): this;
}

export namespace PHASEDucker {
	/** The initializer token objects PHASEDucker answers to, for [interop.initializer.args]. */
	type Initializers = { engine: PHASEEngine; sourceGroups: NSSet<PHASEGroup>; targetGroups: NSSet<PHASEGroup>; gain: number; attackTime: number; releaseTime: number; attackCurve: PHASECurveType; releaseCurve: PHASECurveType; };
}

/**
 * @since 15.0
 */
export class PHASEEngine extends NSObject {

	readonly activeGroupPreset: PHASEGroupPreset | null;

	readonly assetRegistry: PHASEAssetRegistry;

	defaultMedium: PHASEMedium;

	defaultReverbPreset: PHASEReverbPreset;

	readonly duckers: NSArray<PHASEDucker>;

	readonly groups: NSDictionary<string, PHASEGroup>;

	/**
	 * @since 26.0
	 */
	readonly lastRenderTime: AVAudioTime | null;

	outputSpatializationMode: PHASESpatializationMode;

	readonly renderingState: PHASERenderingState;

	readonly rootObject: PHASEObject;

	readonly soundEvents: NSArray<PHASESoundEvent>;

	unitsPerMeter: number;

	unitsPerSecond: number;

	constructor(o: { updateMode: PHASEUpdateMode; });

	constructor(args: interop.Args<{}, PHASEEngine.Initializers>);

	initWithUpdateMode(updateMode: PHASEUpdateMode): this;

	pause(): void;

	startAndReturnError(error?: interop.Reference<NSError>): boolean;

	stop(): void;

	update(): void;
}

export namespace PHASEEngine {
	/** The initializer token objects PHASEEngine answers to, for [interop.initializer.args]. */
	type Initializers = { updateMode: PHASEUpdateMode; };
}

/**
 * @since 15.0
 */
export class PHASEEnvelope extends NSObject {

	readonly domain: PHASENumericPair;

	readonly range: PHASENumericPair;

	readonly segments: NSArray<PHASEEnvelopeSegment>;

	readonly startPoint: interop.Reference<number>;

	constructor(o: { startPoint: interop.Reference<number>; segments: NSArray<PHASEEnvelopeSegment> | PHASEEnvelopeSegment[]; });

	constructor(args: interop.Args<{}, PHASEEnvelope.Initializers>);

	evaluateForValue(x: number): number;

	initWithStartPointSegments(startPoint: interop.Reference<number>, segments: NSArray<PHASEEnvelopeSegment> | PHASEEnvelopeSegment[]): this;
}

export namespace PHASEEnvelope {
	/** The initializer token objects PHASEEnvelope answers to, for [interop.initializer.args]. */
	type Initializers = { startPoint: interop.Reference<number>; segments: NSArray<PHASEEnvelopeSegment> | PHASEEnvelopeSegment[]; };
}

/**
 * @since 15.0
 */
export class PHASEEnvelopeDistanceModelParameters extends PHASEDistanceModelParameters {

	readonly envelope: PHASEEnvelope;

	constructor(o: { envelope: PHASEEnvelope; });

	constructor(args: interop.Args<{}, PHASEEnvelopeDistanceModelParameters.Initializers>);

	initWithEnvelope(envelope: PHASEEnvelope): this;
}

export namespace PHASEEnvelopeDistanceModelParameters {
	/** The initializer token objects PHASEEnvelopeDistanceModelParameters answers to, for [interop.initializer.args]. */
	type Initializers = { envelope: PHASEEnvelope; };
}

/**
 * @since 15.0
 */
export class PHASEEnvelopeSegment extends NSObject {

	curveType: PHASECurveType;

	endPoint: interop.Reference<number>;

	constructor(); // inherited from NSObject

	constructor(o: { endPoint: interop.Reference<number>; curveType: PHASECurveType; });

	constructor(args: interop.Args<{}, PHASEEnvelopeSegment.Initializers>);

	initWithEndPointCurveType(endPoint: interop.Reference<number>, curveType: PHASECurveType): this;
}

export namespace PHASEEnvelopeSegment {
	/** The initializer token objects PHASEEnvelopeSegment answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { endPoint: interop.Reference<number>; curveType: PHASECurveType; };
}

export const enum PHASEError {

	InitializeFailed = 1346913633,

	InvalidObject = 1346913634
}

export var PHASEErrorDomain: string;

/**
 * @since 15.0
 */
export class PHASEGeneratorNodeDefinition extends PHASESoundEventNodeDefinition {

	readonly calibrationMode: PHASECalibrationMode;

	gainMetaParameterDefinition: PHASENumberMetaParameterDefinition | null;

	group: PHASEGroup | null;

	readonly level: number;

	readonly mixerDefinition: PHASEMixerDefinition;

	rate: number;

	rateMetaParameterDefinition: PHASENumberMetaParameterDefinition | null;

	setCalibrationModeLevel(calibrationMode: PHASECalibrationMode, level: number): void;
}

export namespace PHASEGeneratorNodeDefinition {
	/** The initializer token objects PHASEGeneratorNodeDefinition answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class PHASEGeometricSpreadingDistanceModelParameters extends PHASEDistanceModelParameters {

	rolloffFactor: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHASEGeometricSpreadingDistanceModelParameters.Initializers>);
}

export namespace PHASEGeometricSpreadingDistanceModelParameters {
	/** The initializer token objects PHASEGeometricSpreadingDistanceModelParameters answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export class PHASEGlobalMetaParameterAsset extends PHASEAsset {
}

export namespace PHASEGlobalMetaParameterAsset {
	/** The initializer token objects PHASEGlobalMetaParameterAsset answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class PHASEGroup extends NSObject {

	gain: number;

	readonly identifier: string;

	readonly muted: boolean;

	rate: number;

	readonly soloed: boolean;

	constructor(o: { identifier: string; });

	constructor(args: interop.Args<{}, PHASEGroup.Initializers>);

	fadeGainDurationCurveType(gain: number, duration: number, curveType: PHASECurveType): void;

	fadeRateDurationCurveType(rate: number, duration: number, curveType: PHASECurveType): void;

	initWithIdentifier(identifier: string): this;

	mute(): void;

	registerWithEngine(engine: PHASEEngine): void;

	solo(): void;

	unmute(): void;

	unregisterFromEngine(): void;

	unsolo(): void;
}

export namespace PHASEGroup {
	/** The initializer token objects PHASEGroup answers to, for [interop.initializer.args]. */
	type Initializers = { identifier: string; };
}

/**
 * @since 15.0
 */
export class PHASEGroupPreset extends NSObject {

	readonly settings: NSDictionary<string, PHASEGroupPresetSetting>;

	readonly timeToReset: number;

	readonly timeToTarget: number;

	constructor(o: { engine: PHASEEngine; settings: NSDictionary<string, PHASEGroupPresetSetting>; timeToTarget: number; timeToReset: number; });

	constructor(args: interop.Args<{}, PHASEGroupPreset.Initializers>);

	activate(): void;

	activateWithTimeToTargetOverride(timeToTargetOverride: number): void;

	deactivate(): void;

	deactivateWithTimeToResetOverride(timeToResetOverride: number): void;

	initWithEngineSettingsTimeToTargetTimeToReset(engine: PHASEEngine, settings: NSDictionary<string, PHASEGroupPresetSetting>, timeToTarget: number, timeToReset: number): this;
}

export namespace PHASEGroupPreset {
	/** The initializer token objects PHASEGroupPreset answers to, for [interop.initializer.args]. */
	type Initializers = { engine: PHASEEngine; settings: NSDictionary<string, PHASEGroupPresetSetting>; timeToTarget: number; timeToReset: number; };
}

/**
 * @since 15.0
 */
export class PHASEGroupPresetSetting extends NSObject {

	readonly gain: number;

	readonly gainCurveType: PHASECurveType;

	readonly rate: number;

	readonly rateCurveType: PHASECurveType;

	constructor(o: { gain: number; rate: number; gainCurveType: PHASECurveType; rateCurveType: PHASECurveType; });

	constructor(args: interop.Args<{}, PHASEGroupPresetSetting.Initializers>);

	initWithGainRateGainCurveTypeRateCurveType(gain: number, rate: number, gainCurveType: PHASECurveType, rateCurveType: PHASECurveType): this;
}

export namespace PHASEGroupPresetSetting {
	/** The initializer token objects PHASEGroupPresetSetting answers to, for [interop.initializer.args]. */
	type Initializers = { gain: number; rate: number; gainCurveType: PHASECurveType; rateCurveType: PHASECurveType; };
}

/**
 * @since 15.0
 */
export class PHASEListener extends PHASEObject {

	/**
	 * @since 18.0
	 */
	automaticHeadTrackingFlags: PHASEAutomaticHeadTrackingFlags;

	gain: number;

	constructor(o: { engine: PHASEEngine; }); // inherited from PHASEObject

	constructor(args: interop.Args<{}, PHASEListener.Initializers>);
}

export namespace PHASEListener {
	/** The initializer token objects PHASEListener answers to, for [interop.initializer.args]. */
	type Initializers = { engine: PHASEEngine; };
}

/**
 * @since 15.0
 */
export class PHASEMappedMetaParameterDefinition extends PHASENumberMetaParameterDefinition {

	readonly envelope: PHASEEnvelope;

	readonly inputMetaParameterDefinition: PHASENumberMetaParameterDefinition;

	constructor(o: { inputMetaParameterDefinition: PHASENumberMetaParameterDefinition; envelope: PHASEEnvelope; });

	constructor(o: { inputMetaParameterDefinition: PHASENumberMetaParameterDefinition; envelope: PHASEEnvelope; identifier: string; });

	constructor(args: interop.Args<{}, PHASEMappedMetaParameterDefinition.Initializers>);

	initWithInputMetaParameterDefinitionEnvelope(inputMetaParameterDefinition: PHASENumberMetaParameterDefinition, envelope: PHASEEnvelope): this;

	initWithInputMetaParameterDefinitionEnvelopeIdentifier(inputMetaParameterDefinition: PHASENumberMetaParameterDefinition, envelope: PHASEEnvelope, identifier: string): this;
}

export namespace PHASEMappedMetaParameterDefinition {
	/** The initializer token objects PHASEMappedMetaParameterDefinition answers to, for [interop.initializer.args]. */
	type Initializers = { inputMetaParameterDefinition: PHASENumberMetaParameterDefinition; envelope: PHASEEnvelope; } | { inputMetaParameterDefinition: PHASENumberMetaParameterDefinition; envelope: PHASEEnvelope; identifier: string; };
}

/**
 * @since 15.0
 */
export class PHASEMaterial extends NSObject {

	constructor(o: { engine: PHASEEngine; preset: PHASEMaterialPreset; });

	constructor(args: interop.Args<{}, PHASEMaterial.Initializers>);

	initWithEnginePreset(engine: PHASEEngine, preset: PHASEMaterialPreset): this;
}

export namespace PHASEMaterial {
	/** The initializer token objects PHASEMaterial answers to, for [interop.initializer.args]. */
	type Initializers = { engine: PHASEEngine; preset: PHASEMaterialPreset; };
}

export const enum PHASEMaterialPreset {

	Cardboard = 1833136740,

	Glass = 1833397363,

	Brick = 1833071211,

	Concrete = 1833132914,

	Drywall = 1833202295,

	Wood = 1834448228
}

/**
 * @since 15.0
 */
export class PHASEMedium extends NSObject {

	constructor(o: { engine: PHASEEngine; preset: PHASEMediumPreset; });

	constructor(args: interop.Args<{}, PHASEMedium.Initializers>);

	initWithEnginePreset(engine: PHASEEngine, preset: PHASEMediumPreset): this;
}

export namespace PHASEMedium {
	/** The initializer token objects PHASEMedium answers to, for [interop.initializer.args]. */
	type Initializers = { engine: PHASEEngine; preset: PHASEMediumPreset; };
}

export const enum PHASEMediumPreset {

	Air = 1835286898
}

/**
 * @since 15.0
 */
export class PHASEMetaParameter extends NSObject {

	readonly identifier: string;

	value: any;
}

export namespace PHASEMetaParameter {
	/** The initializer token objects PHASEMetaParameter answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class PHASEMetaParameterDefinition extends PHASEDefinition {

	readonly value: any;
}

export namespace PHASEMetaParameterDefinition {
	/** The initializer token objects PHASEMetaParameterDefinition answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class PHASEMixer extends NSObject {

	readonly gain: number;

	readonly gainMetaParameter: PHASEMetaParameter | null;

	readonly identifier: string;
}

export namespace PHASEMixer {
	/** The initializer token objects PHASEMixer answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class PHASEMixerDefinition extends PHASEDefinition {

	gain: number;

	gainMetaParameterDefinition: PHASENumberMetaParameterDefinition | null;
}

export namespace PHASEMixerDefinition {
	/** The initializer token objects PHASEMixerDefinition answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class PHASEMixerParameters extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHASEMixerParameters.Initializers>);

	addAmbientMixerParametersWithIdentifierListener(identifier: string, listener: PHASEListener): void;

	addSpatialMixerParametersWithIdentifierSourceListener(identifier: string, source: PHASESource, listener: PHASEListener): void;
}

export namespace PHASEMixerParameters {
	/** The initializer token objects PHASEMixerParameters answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum PHASENormalizationMode {

	None = 0,

	Dynamic = 1
}

/**
 * @since 15.0
 */
export class PHASENumberMetaParameter extends PHASEMetaParameter {

	readonly maximum: number;

	readonly minimum: number;

	fadeToValueDuration(value: number, duration: number): void;
}

export namespace PHASENumberMetaParameter {
	/** The initializer token objects PHASENumberMetaParameter answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class PHASENumberMetaParameterDefinition extends PHASEMetaParameterDefinition {

	readonly maximum: number;

	readonly minimum: number;

	constructor(o: { value: number; });

	constructor(o: { value: number; identifier: string; });

	constructor(o: { value: number; minimum: number; maximum: number; });

	constructor(o: { value: number; minimum: number; maximum: number; identifier: string; });

	constructor(args: interop.Args<{}, PHASENumberMetaParameterDefinition.Initializers>);

	initWithValue(value: number): this;

	initWithValueIdentifier(value: number, identifier: string): this;

	initWithValueMinimumMaximum(value: number, minimum: number, maximum: number): this;

	initWithValueMinimumMaximumIdentifier(value: number, minimum: number, maximum: number, identifier: string): this;
}

export namespace PHASENumberMetaParameterDefinition {
	/** The initializer token objects PHASENumberMetaParameterDefinition answers to, for [interop.initializer.args]. */
	type Initializers = { value: number; } | { value: number; identifier: string; } | { value: number; minimum: number; maximum: number; } | { value: number; minimum: number; maximum: number; identifier: string; };
}

/**
 * @since 15.0
 */
export class PHASENumericPair extends NSObject {

	first: number;

	second: number;

	constructor(); // inherited from NSObject

	constructor(o: { firstValue: number; secondValue: number; });

	constructor(args: interop.Args<{}, PHASENumericPair.Initializers>);

	initWithFirstValueSecondValue(first: number, second: number): this;
}

export namespace PHASENumericPair {
	/** The initializer token objects PHASENumericPair answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { firstValue: number; secondValue: number; };
}

/**
 * @since 15.0
 */
export class PHASEObject extends NSObject implements NSCopying {

	readonly children: NSArray<PHASEObject>;

	readonly parent: PHASEObject | null;

	transform: simd_float4x4;

	worldTransform: simd_float4x4;

	static readonly forward: interop.Reference<number>;

	static readonly right: interop.Reference<number>;

	static readonly up: interop.Reference<number>;

	constructor(o: { engine: PHASEEngine; });

	constructor(args: interop.Args<{}, PHASEObject.Initializers>);

	addChildError(child: PHASEObject, error?: interop.Reference<NSError>): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithEngine(engine: PHASEEngine): this;

	removeChild(child: PHASEObject): void;

	removeChildren(): void;
}

export namespace PHASEObject {
	/** The initializer token objects PHASEObject answers to, for [interop.initializer.args]. */
	type Initializers = { engine: PHASEEngine; };
}

/**
 * @since 15.0
 */
export class PHASEOccluder extends PHASEObject {

	readonly shapes: NSArray<PHASEShape>;

	constructor(o: { engine: PHASEEngine; shapes: NSArray<PHASEShape> | PHASEShape[]; });

	constructor(args: interop.Args<{}, PHASEOccluder.Initializers>);

	initWithEngineShapes(engine: PHASEEngine, shapes: NSArray<PHASEShape> | PHASEShape[]): this;
}

export namespace PHASEOccluder {
	/** The initializer token objects PHASEOccluder answers to, for [interop.initializer.args]. */
	type Initializers = { engine: PHASEEngine; shapes: NSArray<PHASEShape> | PHASEShape[]; };
}

export const enum PHASEPlaybackMode {

	OneShot = 0,

	Looping = 1
}

/**
 * @since 18.0
 */
export class PHASEPullStreamNode extends PHASEStreamNode {

	renderBlock: (p1: interop.Pointer | interop.Reference<boolean> | null, p2: interop.Pointer | interop.Reference<AudioTimeStamp> | null, p3: number, p4: interop.Pointer | interop.Reference<AudioBufferList> | null) => number;
}

export namespace PHASEPullStreamNode {
	/** The initializer token objects PHASEPullStreamNode answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class PHASEPullStreamNodeDefinition extends PHASEGeneratorNodeDefinition {

	readonly format: AVAudioFormat;

	normalize: boolean;

	constructor(o: { mixerDefinition: PHASEMixerDefinition; format: AVAudioFormat; });

	constructor(o: { mixerDefinition: PHASEMixerDefinition; format: AVAudioFormat; identifier: string; });

	constructor(args: interop.Args<{}, PHASEPullStreamNodeDefinition.Initializers>);

	initWithMixerDefinitionFormat(mixerDefinition: PHASEMixerDefinition, format: AVAudioFormat): this;

	initWithMixerDefinitionFormatIdentifier(mixerDefinition: PHASEMixerDefinition, format: AVAudioFormat, identifier: string): this;
}

export namespace PHASEPullStreamNodeDefinition {
	/** The initializer token objects PHASEPullStreamNodeDefinition answers to, for [interop.initializer.args]. */
	type Initializers = { mixerDefinition: PHASEMixerDefinition; format: AVAudioFormat; } | { mixerDefinition: PHASEMixerDefinition; format: AVAudioFormat; identifier: string; };
}

export const enum PHASEPushStreamBufferOptions {

	Default = 1,

	Loops = 2,

	Interrupts = 4,

	InterruptsAtLoop = 8
}

export const enum PHASEPushStreamCompletionCallbackCondition {

	DataRendered = 0
}

/**
 * @since 15.0
 */
export class PHASEPushStreamNode extends PHASEStreamNode {

	scheduleBuffer(buffer: AVAudioPCMBuffer): void;

	scheduleBufferAtTimeOptions(buffer: AVAudioPCMBuffer, when: AVAudioTime | null, options: PHASEPushStreamBufferOptions): void;

	scheduleBufferAtTimeOptionsCompletionCallbackTypeCompletionHandler(buffer: AVAudioPCMBuffer, when: AVAudioTime | null, options: PHASEPushStreamBufferOptions, completionCallbackType: PHASEPushStreamCompletionCallbackCondition, completionHandler: (p1: PHASEPushStreamCompletionCallbackCondition) => void): void;

	scheduleBufferCompletionCallbackTypeCompletionHandler(buffer: AVAudioPCMBuffer, completionCallbackType: PHASEPushStreamCompletionCallbackCondition, completionHandler: (p1: PHASEPushStreamCompletionCallbackCondition) => void): void;
}

export namespace PHASEPushStreamNode {
	/** The initializer token objects PHASEPushStreamNode answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class PHASEPushStreamNodeDefinition extends PHASEGeneratorNodeDefinition {

	readonly format: AVAudioFormat;

	normalize: boolean;

	constructor(o: { mixerDefinition: PHASEMixerDefinition; format: AVAudioFormat; });

	constructor(o: { mixerDefinition: PHASEMixerDefinition; format: AVAudioFormat; identifier: string; });

	constructor(args: interop.Args<{}, PHASEPushStreamNodeDefinition.Initializers>);

	initWithMixerDefinitionFormat(mixerDefinition: PHASEMixerDefinition, format: AVAudioFormat): this;

	initWithMixerDefinitionFormatIdentifier(mixerDefinition: PHASEMixerDefinition, format: AVAudioFormat, identifier: string): this;
}

export namespace PHASEPushStreamNodeDefinition {
	/** The initializer token objects PHASEPushStreamNodeDefinition answers to, for [interop.initializer.args]. */
	type Initializers = { mixerDefinition: PHASEMixerDefinition; format: AVAudioFormat; } | { mixerDefinition: PHASEMixerDefinition; format: AVAudioFormat; identifier: string; };
}

/**
 * @since 15.0
 */
export class PHASERandomNodeDefinition extends PHASESoundEventNodeDefinition {

	uniqueSelectionQueueLength: number;

	constructor(); // inherited from NSObject

	constructor(o: { identifier: string; });

	constructor(args: interop.Args<{}, PHASERandomNodeDefinition.Initializers>);

	addSubtreeWeight(subtree: PHASESoundEventNodeDefinition, weight: number): void;

	initWithIdentifier(identifier: string): this;
}

export namespace PHASERandomNodeDefinition {
	/** The initializer token objects PHASERandomNodeDefinition answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { identifier: string; };
}

export const enum PHASERenderingState {

	Stopped = 0,

	Started = 1,

	Paused = 2
}

export const enum PHASEReverbPreset {

	None = 1917742958,

	SmallRoom = 1918063213,

	MediumRoom = 1917669997,

	LargeRoom = 1917604401,

	LargeRoom2 = 1917604402,

	MediumChamber = 1917666152,

	LargeChamber = 1917600616,

	MediumHall = 1917667377,

	MediumHall2 = 1917667378,

	MediumHall3 = 1917667379,

	LargeHall = 1917601841,

	LargeHall2 = 1917601842,

	Cathedral = 1917023336
}

/**
 * @since 15.0
 */
export class PHASESamplerNodeDefinition extends PHASEGeneratorNodeDefinition {

	readonly assetIdentifier: string;

	cullOption: PHASECullOption;

	playbackMode: PHASEPlaybackMode;

	constructor(o: { soundAssetIdentifier: string; mixerDefinition: PHASEMixerDefinition; });

	constructor(o: { soundAssetIdentifier: string; mixerDefinition: PHASEMixerDefinition; identifier: string; });

	constructor(args: interop.Args<{}, PHASESamplerNodeDefinition.Initializers>);

	initWithSoundAssetIdentifierMixerDefinition(soundAssetIdentifier: string, mixerDefinition: PHASEMixerDefinition): this;

	initWithSoundAssetIdentifierMixerDefinitionIdentifier(soundAssetIdentifier: string, mixerDefinition: PHASEMixerDefinition, identifier: string): this;
}

export namespace PHASESamplerNodeDefinition {
	/** The initializer token objects PHASESamplerNodeDefinition answers to, for [interop.initializer.args]. */
	type Initializers = { soundAssetIdentifier: string; mixerDefinition: PHASEMixerDefinition; } | { soundAssetIdentifier: string; mixerDefinition: PHASEMixerDefinition; identifier: string; };
}

/**
 * @since 15.0
 */
export class PHASEShape extends NSObject implements NSCopying {

	readonly elements: NSArray<PHASEShapeElement>;

	constructor(o: { engine: PHASEEngine; mesh: MDLMesh; });

	constructor(o: { engine: PHASEEngine; mesh: MDLMesh; materials: NSArray<PHASEMaterial> | PHASEMaterial[]; });

	constructor(args: interop.Args<{}, PHASEShape.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithEngineMesh(engine: PHASEEngine, mesh: MDLMesh): this;

	initWithEngineMeshMaterials(engine: PHASEEngine, mesh: MDLMesh, materials: NSArray<PHASEMaterial> | PHASEMaterial[]): this;
}

export namespace PHASEShape {
	/** The initializer token objects PHASEShape answers to, for [interop.initializer.args]. */
	type Initializers = { engine: PHASEEngine; mesh: MDLMesh; } | { engine: PHASEEngine; mesh: MDLMesh; materials: NSArray<PHASEMaterial> | PHASEMaterial[]; };
}

/**
 * @since 15.0
 */
export class PHASEShapeElement extends NSObject {

	material: PHASEMaterial | null;
}

export namespace PHASEShapeElement {
	/** The initializer token objects PHASEShapeElement answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class PHASESoundAsset extends PHASEAsset {

	readonly data: NSData | null;

	readonly type: PHASEAssetType;

	readonly url: NSURL | null;
}

export namespace PHASESoundAsset {
	/** The initializer token objects PHASESoundAsset answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class PHASESoundEvent extends NSObject {

	readonly indefinite: boolean;

	readonly metaParameters: NSDictionary<string, PHASEMetaParameter>;

	readonly mixers: NSDictionary<string, PHASEMixer>;

	readonly prepareState: PHASESoundEventPrepareState;

	/**
	 * @since 18.0
	 */
	readonly pullStreamNodes: NSDictionary<string, PHASEPullStreamNode>;

	readonly pushStreamNodes: NSDictionary<string, PHASEPushStreamNode>;

	readonly renderingState: PHASERenderingState;

	constructor(o: { engine: PHASEEngine; assetIdentifier: string; });

	constructor(o: { engine: PHASEEngine; assetIdentifier: string; mixerParameters: PHASEMixerParameters; });

	constructor(args: interop.Args<{}, PHASESoundEvent.Initializers>);

	initWithEngineAssetIdentifierError(engine: PHASEEngine, assetIdentifier: string, error?: interop.Reference<NSError>): this;

	initWithEngineAssetIdentifierMixerParametersError(engine: PHASEEngine, assetIdentifier: string, mixerParameters: PHASEMixerParameters, error?: interop.Reference<NSError>): this;

	pause(): void;

	prepareWithCompletion(handler: (p1: PHASESoundEventPrepareHandlerReason) => void | null): void;

	resume(): void;

	/**
	 * @since 26.0
	 */
	resumeAtTime(time: AVAudioTime | null): void;

	seekToTimeCompletion(time: number, handler: (p1: PHASESoundEventSeekHandlerReason) => void | null): void;

	/**
	 * @since 26.0
	 */
	seekToTimeResumeAtEngineTimeCompletion(time: number, engineTime: AVAudioTime, handler: (p1: PHASESoundEventSeekHandlerReason) => void | null): void;

	/**
	 * @since 26.0
	 */
	startAtTimeCompletion(when: AVAudioTime | null, handler: (p1: PHASESoundEventStartHandlerReason) => void | null): void;

	startWithCompletion(handler: (p1: PHASESoundEventStartHandlerReason) => void | null): void;

	stopAndInvalidate(): void;
}

export namespace PHASESoundEvent {
	/** The initializer token objects PHASESoundEvent answers to, for [interop.initializer.args]. */
	type Initializers = { engine: PHASEEngine; assetIdentifier: string; } | { engine: PHASEEngine; assetIdentifier: string; mixerParameters: PHASEMixerParameters; };
}

export const enum PHASESoundEventError {

	NotFound = 1346925665,

	BadData = 1346925666,

	InvalidInstance = 1346925667,

	APIMisuse = 1346925668,

	SystemNotInitialized = 1346925669,

	OutOfMemory = 1346925670
}

export var PHASESoundEventErrorDomain: string;

/**
 * @since 15.0
 */
export class PHASESoundEventNodeAsset extends PHASEAsset {
}

export namespace PHASESoundEventNodeAsset {
	/** The initializer token objects PHASESoundEventNodeAsset answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class PHASESoundEventNodeDefinition extends PHASEDefinition {

	readonly children: NSArray<PHASESoundEventNodeDefinition>;
}

export namespace PHASESoundEventNodeDefinition {
	/** The initializer token objects PHASESoundEventNodeDefinition answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum PHASESoundEventPrepareHandlerReason {

	Failure = 0,

	Prepared = 1,

	Terminated = 2
}

export const enum PHASESoundEventPrepareState {

	PrepareNotStarted = 0,

	PrepareInProgress = 1,

	Prepared = 2
}

export const enum PHASESoundEventSeekHandlerReason {

	Failure = 0,

	FailureSeekAlreadyInProgress = 1,

	SeekSuccessful = 2
}

export const enum PHASESoundEventStartHandlerReason {

	Failure = 0,

	FinishedPlaying = 1,

	Terminated = 2
}

/**
 * @since 15.0
 */
export class PHASESource extends PHASEObject {

	gain: number;

	readonly shapes: NSArray<PHASEShape>;

	constructor(o: { engine: PHASEEngine; }); // inherited from PHASEObject

	constructor(o: { engine: PHASEEngine; shapes: NSArray<PHASEShape> | PHASEShape[]; });

	constructor(args: interop.Args<{}, PHASESource.Initializers>);

	initWithEngineShapes(engine: PHASEEngine, shapes: NSArray<PHASEShape> | PHASEShape[]): this;
}

export namespace PHASESource {
	/** The initializer token objects PHASESource answers to, for [interop.initializer.args]. */
	type Initializers = { engine: PHASEEngine; } | { engine: PHASEEngine; shapes: NSArray<PHASEShape> | PHASEShape[]; };
}

export var PHASESpatialCategoryDirectPathTransmission: string;

export var PHASESpatialCategoryEarlyReflections: string;

export var PHASESpatialCategoryLateReverb: string;

/**
 * @since 15.0
 */
export class PHASESpatialMixerDefinition extends PHASEMixerDefinition {

	distanceModelParameters: PHASEDistanceModelParameters | null;

	listenerDirectivityModelParameters: PHASEDirectivityModelParameters | null;

	sourceDirectivityModelParameters: PHASEDirectivityModelParameters | null;

	readonly spatialPipeline: PHASESpatialPipeline;

	constructor(o: { spatialPipeline: PHASESpatialPipeline; });

	constructor(o: { spatialPipeline: PHASESpatialPipeline; identifier: string; });

	constructor(args: interop.Args<{}, PHASESpatialMixerDefinition.Initializers>);

	initWithSpatialPipeline(spatialPipeline: PHASESpatialPipeline): this;

	initWithSpatialPipelineIdentifier(spatialPipeline: PHASESpatialPipeline, identifier: string): this;
}

export namespace PHASESpatialMixerDefinition {
	/** The initializer token objects PHASESpatialMixerDefinition answers to, for [interop.initializer.args]. */
	type Initializers = { spatialPipeline: PHASESpatialPipeline; } | { spatialPipeline: PHASESpatialPipeline; identifier: string; };
}

/**
 * @since 15.0
 */
export class PHASESpatialPipeline extends NSObject {

	readonly entries: NSDictionary<string, PHASESpatialPipelineEntry>;

	readonly flags: PHASESpatialPipelineFlags;

	constructor(o: { flags: PHASESpatialPipelineFlags; });

	constructor(args: interop.Args<{}, PHASESpatialPipeline.Initializers>);

	initWithFlags(flags: PHASESpatialPipelineFlags): this;
}

export namespace PHASESpatialPipeline {
	/** The initializer token objects PHASESpatialPipeline answers to, for [interop.initializer.args]. */
	type Initializers = { flags: PHASESpatialPipelineFlags; };
}

/**
 * @since 15.0
 */
export class PHASESpatialPipelineEntry extends NSObject {

	sendLevel: number;

	sendLevelMetaParameterDefinition: PHASENumberMetaParameterDefinition | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHASESpatialPipelineEntry.Initializers>);
}

export namespace PHASESpatialPipelineEntry {
	/** The initializer token objects PHASESpatialPipelineEntry answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum PHASESpatialPipelineFlags {

	DirectPathTransmission = 1,

	EarlyReflections = 2,

	LateReverb = 4
}

export const enum PHASESpatializationMode {

	Automatic = 0,

	AlwaysUseBinaural = 1,

	AlwaysUseChannelBased = 2
}

/**
 * @since 18.0
 */
export class PHASEStreamNode extends NSObject {

	readonly format: AVAudioFormat;

	readonly gainMetaParameter: PHASENumberMetaParameter | null;

	readonly mixer: PHASEMixer;

	readonly rateMetaParameter: PHASENumberMetaParameter | null;
}

export namespace PHASEStreamNode {
	/** The initializer token objects PHASEStreamNode answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class PHASEStringMetaParameter extends PHASEMetaParameter {
}

export namespace PHASEStringMetaParameter {
	/** The initializer token objects PHASEStringMetaParameter answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class PHASEStringMetaParameterDefinition extends PHASEMetaParameterDefinition {

	constructor(o: { value: string; });

	constructor(o: { value: string; identifier: string; });

	constructor(args: interop.Args<{}, PHASEStringMetaParameterDefinition.Initializers>);

	initWithValue(value: string): this;

	initWithValueIdentifier(value: string, identifier: string): this;
}

export namespace PHASEStringMetaParameterDefinition {
	/** The initializer token objects PHASEStringMetaParameterDefinition answers to, for [interop.initializer.args]. */
	type Initializers = { value: string; } | { value: string; identifier: string; };
}

/**
 * @since 15.0
 */
export class PHASESwitchNodeDefinition extends PHASESoundEventNodeDefinition {

	readonly switchMetaParameterDefinition: PHASEStringMetaParameterDefinition;

	constructor(o: { switchMetaParameterDefinition: PHASEStringMetaParameterDefinition; });

	constructor(o: { switchMetaParameterDefinition: PHASEStringMetaParameterDefinition; identifier: string; });

	constructor(args: interop.Args<{}, PHASESwitchNodeDefinition.Initializers>);

	addSubtreeSwitchValue(subtree: PHASESoundEventNodeDefinition, switchValue: string): void;

	initWithSwitchMetaParameterDefinition(switchMetaParameterDefinition: PHASEStringMetaParameterDefinition): this;

	initWithSwitchMetaParameterDefinitionIdentifier(switchMetaParameterDefinition: PHASEStringMetaParameterDefinition, identifier: string): this;
}

export namespace PHASESwitchNodeDefinition {
	/** The initializer token objects PHASESwitchNodeDefinition answers to, for [interop.initializer.args]. */
	type Initializers = { switchMetaParameterDefinition: PHASEStringMetaParameterDefinition; } | { switchMetaParameterDefinition: PHASEStringMetaParameterDefinition; identifier: string; };
}

export const enum PHASEUpdateMode {

	Automatic = 0,

	Manual = 1
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/PHASE": typeof import("ns:native/ios/PHASE");
	}
}

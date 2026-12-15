/// <reference path="./ns!AVFAudio.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CoreHaptics" {
import type * as interop from "ns:interop";
import { AVAudioSession } from "ns:native/ios/AVFAudio";
import { NSArray, NSData, NSDictionary, NSError, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/Foundation";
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
 * @since 13.0
 */
export interface CHHapticAdvancedPatternPlayer extends CHHapticPatternPlayer {

	completionHandler: (p1: NSError | null) => void;

	loopEnabled: boolean;

	loopEnd: number;

	playbackRate: number;

	pauseAtTimeError(time: number, error?: interop.Reference<NSError>): boolean;

	resumeAtTimeError(time: number, error?: interop.Reference<NSError>): boolean;

	seekToOffsetError(offsetTime: number, error?: interop.Reference<NSError>): boolean;
}
export var CHHapticAdvancedPatternPlayer: {

	prototype: CHHapticAdvancedPatternPlayer;
};

/**
 * @since 16.0
 */
export var CHHapticAudioResourceKeyLoopEnabled: string;

/**
 * @since 15.0
 */
export var CHHapticAudioResourceKeyUseVolumeEnvelope: string;

/**
 * @since 13.0
 */
export interface CHHapticDeviceCapability {

	supportsAudio: boolean;

	supportsHaptics: boolean;

	attributesForDynamicParameterError(inParameter: string, error?: interop.Reference<NSError>): CHHapticParameterAttributes | null;

	attributesForEventParameterEventTypeError(inParameter: string, type: string, error?: interop.Reference<NSError>): CHHapticParameterAttributes | null;
}
export var CHHapticDeviceCapability: {

	prototype: CHHapticDeviceCapability;
};

/**
 * @since 13.0
 */
export class CHHapticDynamicParameter extends NSObject {

	readonly parameterID: string;

	relativeTime: number;

	value: number;

	constructor(o: { parameterID: string; value: number; relativeTime: number; });

	constructor(args: interop.Args<{}, CHHapticDynamicParameter.Initializers>);

	initWithParameterIDValueRelativeTime(parameterID: string, value: number, time: number): this;
}

export namespace CHHapticDynamicParameter {
	/** The initializer token objects CHHapticDynamicParameter answers to, for [interop.initializer.args]. */
	type Initializers = { parameterID: string; value: number; relativeTime: number; };
}

/**
 * @since 13.0
 */
export var CHHapticDynamicParameterIDAudioAttackTimeControl: string;

/**
 * @since 13.0
 */
export var CHHapticDynamicParameterIDAudioBrightnessControl: string;

/**
 * @since 13.0
 */
export var CHHapticDynamicParameterIDAudioDecayTimeControl: string;

/**
 * @since 13.0
 */
export var CHHapticDynamicParameterIDAudioPanControl: string;

/**
 * @since 13.0
 */
export var CHHapticDynamicParameterIDAudioPitchControl: string;

/**
 * @since 13.0
 */
export var CHHapticDynamicParameterIDAudioReleaseTimeControl: string;

/**
 * @since 13.0
 */
export var CHHapticDynamicParameterIDAudioVolumeControl: string;

/**
 * @since 13.0
 */
export var CHHapticDynamicParameterIDHapticAttackTimeControl: string;

/**
 * @since 13.0
 */
export var CHHapticDynamicParameterIDHapticDecayTimeControl: string;

/**
 * @since 13.0
 */
export var CHHapticDynamicParameterIDHapticIntensityControl: string;

/**
 * @since 13.0
 */
export var CHHapticDynamicParameterIDHapticReleaseTimeControl: string;

/**
 * @since 13.0
 */
export var CHHapticDynamicParameterIDHapticSharpnessControl: string;

/**
 * @since 13.0
 */
export class CHHapticEngine extends NSObject {

	static capabilitiesForHardware(): CHHapticDeviceCapability;

	autoShutdownEnabled: boolean;

	readonly currentTime: number;

	isMutedForAudio: boolean;

	isMutedForHaptics: boolean;

	/**
	 * @since 16.0
	 */
	playsAudioOnly: boolean;

	playsHapticsOnly: boolean;

	resetHandler: () => void;

	stoppedHandler: (p1: CHHapticEngineStoppedReason) => void;

	constructor();

	constructor(o: { audioSession: AVAudioSession | null; });

	constructor(args: interop.Args<{}, CHHapticEngine.Initializers>);

	createAdvancedPlayerWithPatternError(pattern: CHHapticPattern, error?: interop.Reference<NSError>): CHHapticAdvancedPatternPlayer | null;

	createPlayerWithPatternError(pattern: CHHapticPattern, error?: interop.Reference<NSError>): CHHapticPatternPlayer | null;

	initAndReturnError(error?: interop.Reference<NSError>): this;

	initWithAudioSessionError(audioSession: AVAudioSession | null, error?: interop.Reference<NSError>): this;

	notifyWhenPlayersFinished(finishedHandler: (p1: NSError | null) => CHHapticEngineFinishedAction): void;

	playPatternFromDataError(data: NSData, error?: interop.Reference<NSError>): boolean;

	playPatternFromURLError(fileURL: NSURL, error?: interop.Reference<NSError>): boolean;

	registerAudioResourceOptionsError(resourceURL: NSURL, options: NSDictionary<any, any>, error?: interop.Reference<NSError>): number;

	startAndReturnError(error?: interop.Reference<NSError>): boolean;

	startWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;

	stopWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;

	unregisterAudioResourceError(resourceID: number, error?: interop.Reference<NSError>): boolean;
}

export namespace CHHapticEngine {
	/** The initializer token objects CHHapticEngine answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioSession: AVAudioSession | null; };
}

export const enum CHHapticEngineFinishedAction {

	StopEngine = 1,

	LeaveEngineRunning = 2
}

export const enum CHHapticEngineStoppedReason {

	AudioSessionInterrupt = 1,

	ApplicationSuspended = 2,

	IdleTimeout = 3,

	NotifyWhenFinished = 4,

	EngineDestroyed = 5,

	GameControllerDisconnect = 6,

	SystemError = -1
}

/**
 * @since 13.0
 */
export const enum CHHapticErrorCode {

	EngineNotRunning = -4805,

	OperationNotPermitted = -4806,

	EngineStartTimeout = -4808,

	NotSupported = -4809,

	ServerInitFailed = -4810,

	ServerInterrupted = -4811,

	InvalidPatternPlayer = -4812,

	InvalidPatternData = -4813,

	InvalidPatternDictionary = -4814,

	InvalidAudioSession = -4815,

	InvalidEngineParameter = -4816,

	InvalidParameterType = -4820,

	InvalidEventType = -4821,

	InvalidEventTime = -4822,

	InvalidEventDuration = -4823,

	InvalidAudioResource = -4824,

	ResourceNotAvailable = -4825,

	BadEventEntry = -4830,

	BadParameterEntry = -4831,

	InvalidTime = -4840,

	FileNotFound = -4851,

	InsufficientPower = -4897,

	UnknownError = -4898,

	MemoryError = -4899
}

/**
 * @since 13.0
 */
export class CHHapticEvent extends NSObject {

	duration: number;

	readonly eventParameters: NSArray<CHHapticEventParameter>;

	relativeTime: number;

	readonly type: string;

	constructor(o: { audioResourceID: number; parameters: NSArray<CHHapticEventParameter> | CHHapticEventParameter[]; relativeTime: number; });

	constructor(o: { audioResourceID: number; parameters: NSArray<CHHapticEventParameter> | CHHapticEventParameter[]; relativeTime: number; duration: number; });

	constructor(o: { eventType: string; parameters: NSArray<CHHapticEventParameter> | CHHapticEventParameter[]; relativeTime: number; });

	constructor(o: { eventType: string; parameters: NSArray<CHHapticEventParameter> | CHHapticEventParameter[]; relativeTime: number; duration: number; });

	constructor(args: interop.Args<{}, CHHapticEvent.Initializers>);

	initWithAudioResourceIDParametersRelativeTime(resID: number, eventParams: NSArray<CHHapticEventParameter> | CHHapticEventParameter[], time: number): this;

	initWithAudioResourceIDParametersRelativeTimeDuration(resID: number, eventParams: NSArray<CHHapticEventParameter> | CHHapticEventParameter[], time: number, duration: number): this;

	initWithEventTypeParametersRelativeTime(type: string, eventParams: NSArray<CHHapticEventParameter> | CHHapticEventParameter[], time: number): this;

	initWithEventTypeParametersRelativeTimeDuration(type: string, eventParams: NSArray<CHHapticEventParameter> | CHHapticEventParameter[], time: number, duration: number): this;
}

export namespace CHHapticEvent {
	/** The initializer token objects CHHapticEvent answers to, for [interop.initializer.args]. */
	type Initializers = { audioResourceID: number; parameters: NSArray<CHHapticEventParameter> | CHHapticEventParameter[]; relativeTime: number; } | { audioResourceID: number; parameters: NSArray<CHHapticEventParameter> | CHHapticEventParameter[]; relativeTime: number; duration: number; } | { eventType: string; parameters: NSArray<CHHapticEventParameter> | CHHapticEventParameter[]; relativeTime: number; } | { eventType: string; parameters: NSArray<CHHapticEventParameter> | CHHapticEventParameter[]; relativeTime: number; duration: number; };
}

/**
 * @since 13.0
 */
export class CHHapticEventParameter extends NSObject {

	readonly parameterID: string;

	value: number;

	constructor(o: { parameterID: string; value: number; });

	constructor(args: interop.Args<{}, CHHapticEventParameter.Initializers>);

	initWithParameterIDValue(parameterID: string, value: number): this;
}

export namespace CHHapticEventParameter {
	/** The initializer token objects CHHapticEventParameter answers to, for [interop.initializer.args]. */
	type Initializers = { parameterID: string; value: number; };
}

/**
 * @since 13.0
 */
export var CHHapticEventParameterIDAttackTime: string;

/**
 * @since 13.0
 */
export var CHHapticEventParameterIDAudioBrightness: string;

/**
 * @since 13.0
 */
export var CHHapticEventParameterIDAudioPan: string;

/**
 * @since 13.0
 */
export var CHHapticEventParameterIDAudioPitch: string;

/**
 * @since 13.0
 */
export var CHHapticEventParameterIDAudioVolume: string;

/**
 * @since 13.0
 */
export var CHHapticEventParameterIDDecayTime: string;

/**
 * @since 13.0
 */
export var CHHapticEventParameterIDHapticIntensity: string;

/**
 * @since 13.0
 */
export var CHHapticEventParameterIDHapticSharpness: string;

/**
 * @since 13.0
 */
export var CHHapticEventParameterIDReleaseTime: string;

/**
 * @since 13.0
 */
export var CHHapticEventParameterIDSustained: string;

/**
 * @since 13.0
 */
export var CHHapticEventTypeAudioContinuous: string;

/**
 * @since 13.0
 */
export var CHHapticEventTypeAudioCustom: string;

/**
 * @since 13.0
 */
export var CHHapticEventTypeHapticContinuous: string;

/**
 * @since 13.0
 */
export var CHHapticEventTypeHapticTransient: string;

/**
 * @since 13.0
 */
export interface CHHapticParameterAttributes extends NSObjectProtocol {

	defaultValue: number;

	maxValue: number;

	minValue: number;
}
export var CHHapticParameterAttributes: {

	prototype: CHHapticParameterAttributes;
};

export class CHHapticParameterCurve extends NSObject {

	readonly controlPoints: NSArray<CHHapticParameterCurveControlPoint>;

	readonly parameterID: string;

	relativeTime: number;

	constructor(o: { parameterID: string; controlPoints: NSArray<CHHapticParameterCurveControlPoint> | CHHapticParameterCurveControlPoint[]; relativeTime: number; });

	constructor(args: interop.Args<{}, CHHapticParameterCurve.Initializers>);

	initWithParameterIDControlPointsRelativeTime(parameterID: string, controlPoints: NSArray<CHHapticParameterCurveControlPoint> | CHHapticParameterCurveControlPoint[], relativeTime: number): this;
}

export namespace CHHapticParameterCurve {
	/** The initializer token objects CHHapticParameterCurve answers to, for [interop.initializer.args]. */
	type Initializers = { parameterID: string; controlPoints: NSArray<CHHapticParameterCurveControlPoint> | CHHapticParameterCurveControlPoint[]; relativeTime: number; };
}

/**
 * @since 13.0
 */
export class CHHapticParameterCurveControlPoint extends NSObject {

	relativeTime: number;

	value: number;

	constructor(o: { relativeTime: number; value: number; });

	constructor(args: interop.Args<{}, CHHapticParameterCurveControlPoint.Initializers>);

	initWithRelativeTimeValue(time: number, value: number): this;
}

export namespace CHHapticParameterCurveControlPoint {
	/** The initializer token objects CHHapticParameterCurveControlPoint answers to, for [interop.initializer.args]. */
	type Initializers = { relativeTime: number; value: number; };
}

/**
 * @since 13.0
 */
export class CHHapticPattern extends NSObject {

	readonly duration: number;

	/**
	 * @since 16.0
	 */
	constructor(o: { contentsOfURL: NSURL; });

	constructor(o: { dictionary: NSDictionary<string, any>; });

	constructor(o: { events: NSArray<CHHapticEvent> | CHHapticEvent[]; parameterCurves: NSArray<CHHapticParameterCurve> | CHHapticParameterCurve[]; });

	constructor(o: { events: NSArray<CHHapticEvent> | CHHapticEvent[]; parameters: NSArray<CHHapticDynamicParameter> | CHHapticDynamicParameter[]; });

	constructor(args: interop.Args<{}, CHHapticPattern.Initializers>);

	exportDictionaryAndReturnError(error?: interop.Reference<NSError>): NSDictionary<string, any> | null;

	/**
	 * @since 16.0
	 */
	initWithContentsOfURLError(ahapURL: NSURL, error?: interop.Reference<NSError>): this;

	initWithDictionaryError(patternDict: NSDictionary<string, any>, error?: interop.Reference<NSError>): this;

	initWithEventsParameterCurvesError(events: NSArray<CHHapticEvent> | CHHapticEvent[], parameterCurves: NSArray<CHHapticParameterCurve> | CHHapticParameterCurve[], error?: interop.Reference<NSError>): this;

	initWithEventsParametersError(events: NSArray<CHHapticEvent> | CHHapticEvent[], parameters: NSArray<CHHapticDynamicParameter> | CHHapticDynamicParameter[], error?: interop.Reference<NSError>): this;
}

export namespace CHHapticPattern {
	/** The initializer token objects CHHapticPattern answers to, for [interop.initializer.args]. */
	type Initializers = { contentsOfURL: NSURL; } | { dictionary: NSDictionary<string, any>; } | { events: NSArray<CHHapticEvent> | CHHapticEvent[]; parameterCurves: NSArray<CHHapticParameterCurve> | CHHapticParameterCurve[]; } | { events: NSArray<CHHapticEvent> | CHHapticEvent[]; parameters: NSArray<CHHapticDynamicParameter> | CHHapticDynamicParameter[]; };
}

/**
 * @since 13.0
 */
export var CHHapticPatternKeyEvent: string;

/**
 * @since 13.0
 */
export var CHHapticPatternKeyEventDuration: string;

/**
 * @since 13.0
 */
export var CHHapticPatternKeyEventParameters: string;

/**
 * @since 13.0
 */
export var CHHapticPatternKeyEventType: string;

/**
 * @since 16.0
 */
export var CHHapticPatternKeyEventWaveformLoopEnabled: string;

/**
 * @since 13.0
 */
export var CHHapticPatternKeyEventWaveformPath: string;

/**
 * @since 15.0
 */
export var CHHapticPatternKeyEventWaveformUseVolumeEnvelope: string;

/**
 * @since 13.0
 */
export var CHHapticPatternKeyParameter: string;

/**
 * @since 13.0
 */
export var CHHapticPatternKeyParameterCurve: string;

/**
 * @since 13.0
 */
export var CHHapticPatternKeyParameterCurveControlPoints: string;

/**
 * @since 13.0
 */
export var CHHapticPatternKeyParameterID: string;

/**
 * @since 13.0
 */
export var CHHapticPatternKeyParameterValue: string;

/**
 * @since 13.0
 */
export var CHHapticPatternKeyPattern: string;

/**
 * @since 13.0
 */
export var CHHapticPatternKeyTime: string;

/**
 * @since 13.0
 */
export var CHHapticPatternKeyVersion: string;

/**
 * @since 13.0
 */
export interface CHHapticPatternPlayer extends NSObjectProtocol {

	isMuted: boolean;

	cancelAndReturnError(error?: interop.Reference<NSError>): boolean;

	scheduleParameterCurveAtTimeError(parameterCurve: CHHapticParameterCurve, time: number, error?: interop.Reference<NSError>): boolean;

	sendParametersAtTimeError(parameters: NSArray<CHHapticDynamicParameter> | CHHapticDynamicParameter[], time: number, error?: interop.Reference<NSError>): boolean;

	startAtTimeError(time: number, error?: interop.Reference<NSError>): boolean;

	stopAtTimeError(time: number, error?: interop.Reference<NSError>): boolean;
}
export var CHHapticPatternPlayer: {

	prototype: CHHapticPatternPlayer;
};
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreHaptics": typeof import("ns:native/ios/CoreHaptics");
	}
}

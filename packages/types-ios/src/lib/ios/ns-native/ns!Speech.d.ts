/// <reference path="./ns!AVFAudio.d.ts" />
/// <reference path="./ns!AVFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/Speech" {
import type * as interop from "ns:interop";
import { AVAudioFormat, AVAudioPCMBuffer } from "ns:native/ios/AVFAudio";
import { NSArray, NSCoder, NSCopying, NSError, NSLocale, NSOperationQueue, NSRange, NSSecureCoding, NSSet, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/AVFoundation";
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
 * @since 13
 */
export class SFAcousticFeature extends NSObject implements NSCopying, NSSecureCoding {

	readonly acousticFeatureValuePerFrame: NSArray<number>;

	readonly frameDuration: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SFAcousticFeature.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SFAcousticFeature {
	/** The initializer token objects SFAcousticFeature answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class SFSpeechAudioBufferRecognitionRequest extends SFSpeechRecognitionRequest {

	readonly nativeAudioFormat: AVAudioFormat;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SFSpeechAudioBufferRecognitionRequest.Initializers>);

	appendAudioPCMBuffer(audioPCMBuffer: AVAudioPCMBuffer): void;

	appendAudioSampleBuffer(sampleBuffer: any): void;

	endAudio(): void;
}

export namespace SFSpeechAudioBufferRecognitionRequest {
	/** The initializer token objects SFSpeechAudioBufferRecognitionRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17
 */
export const enum SFSpeechErrorCode {

	InternalServiceError = 1,

	AudioReadFailed = 2,

	UndefinedTemplateClassName = 7,

	MalformedSupplementalModel = 8,

	Timeout = 12,

	MissingParameter = 13
}

/**
 * @since 17
 */
export var SFSpeechErrorDomain: string;

/**
 * @since 17
 */
export class SFSpeechLanguageModel extends NSObject {

	/**
	 * @since 17
	 * @deprecated 26.0
	 */
	static prepareCustomLanguageModelForUrlClientIdentifierConfigurationCompletion(asset: NSURL, clientIdentifier: string, configuration: SFSpeechLanguageModelConfiguration, completion: (p1: NSError | null) => void): void;

	/**
	 * @since 17
	 * @deprecated 26.0
	 */
	static prepareCustomLanguageModelForUrlClientIdentifierConfigurationIgnoresCacheCompletion(asset: NSURL, clientIdentifier: string, configuration: SFSpeechLanguageModelConfiguration, ignoresCache: boolean, completion: (p1: NSError | null) => void): void;

	static prepareCustomLanguageModelForUrlConfigurationCompletion(asset: NSURL, configuration: SFSpeechLanguageModelConfiguration, completion: (p1: NSError | null) => void): void;

	static prepareCustomLanguageModelForUrlConfigurationIgnoresCacheCompletion(asset: NSURL, configuration: SFSpeechLanguageModelConfiguration, ignoresCache: boolean, completion: (p1: NSError | null) => void): void;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SFSpeechLanguageModel.Initializers>);
}

export namespace SFSpeechLanguageModel {
	/** The initializer token objects SFSpeechLanguageModel answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17
 */
export class SFSpeechLanguageModelConfiguration extends NSObject implements NSCopying, NSSecureCoding {

	readonly languageModel: NSURL;

	readonly vocabulary: NSURL | null;

	/**
	 * @since 26.0
	 */
	readonly weight: number | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { languageModel: NSURL; });

	constructor(o: { languageModel: NSURL; vocabulary: NSURL | null; });

	/**
	 * @since 26.0
	 */
	constructor(o: { languageModel: NSURL; vocabulary: NSURL | null; weight: number | null; });

	constructor(args: interop.Args<{}, SFSpeechLanguageModelConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithLanguageModel(languageModel: NSURL): this;

	initWithLanguageModelVocabulary(languageModel: NSURL, vocabulary: NSURL | null): this;

	/**
	 * @since 26.0
	 */
	initWithLanguageModelVocabularyWeight(languageModel: NSURL, vocabulary: NSURL | null, weight: number | null): this;
}

export namespace SFSpeechLanguageModelConfiguration {
	/** The initializer token objects SFSpeechLanguageModelConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { languageModel: NSURL; } | { languageModel: NSURL; vocabulary: NSURL | null; } | { languageModel: NSURL; vocabulary: NSURL | null; weight: number | null; };
}

/**
 * @since 14.5
 */
export class SFSpeechRecognitionMetadata extends NSObject implements NSCopying, NSSecureCoding {

	readonly averagePauseDuration: number;

	readonly speakingRate: number;

	readonly speechDuration: number;

	readonly speechStartTimestamp: number;

	readonly voiceAnalytics: SFVoiceAnalytics | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SFSpeechRecognitionMetadata.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SFSpeechRecognitionMetadata {
	/** The initializer token objects SFSpeechRecognitionMetadata answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class SFSpeechRecognitionRequest extends NSObject {

	/**
	 * @since 16
	 */
	addsPunctuation: boolean;

	contextualStrings: NSArray<string>;

	/**
	 * @since 17
	 */
	customizedLanguageModel: SFSpeechLanguageModelConfiguration | null;

	/**
	 * @since 10.0
	 * @deprecated 15.0
	 */
	interactionIdentifier: string | null;

	/**
	 * @since 13
	 */
	requiresOnDeviceRecognition: boolean;

	shouldReportPartialResults: boolean;

	taskHint: SFSpeechRecognitionTaskHint;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SFSpeechRecognitionRequest.Initializers>);
}

export namespace SFSpeechRecognitionRequest {
	/** The initializer token objects SFSpeechRecognitionRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class SFSpeechRecognitionResult extends NSObject implements NSCopying, NSSecureCoding {

	readonly bestTranscription: SFTranscription;

	readonly final: boolean;

	/**
	 * @since 14.0
	 */
	readonly speechRecognitionMetadata: SFSpeechRecognitionMetadata | null;

	readonly transcriptions: NSArray<SFTranscription>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SFSpeechRecognitionResult.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SFSpeechRecognitionResult {
	/** The initializer token objects SFSpeechRecognitionResult answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class SFSpeechRecognitionTask extends NSObject {

	readonly cancelled: boolean;

	readonly error: NSError | null;

	readonly finishing: boolean;

	readonly state: SFSpeechRecognitionTaskState;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SFSpeechRecognitionTask.Initializers>);

	cancel(): void;

	finish(): void;
}

export namespace SFSpeechRecognitionTask {
	/** The initializer token objects SFSpeechRecognitionTask answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export interface SFSpeechRecognitionTaskDelegate extends NSObjectProtocol {

	speechRecognitionDidDetectSpeech?(task: SFSpeechRecognitionTask): void;

	speechRecognitionTaskDidFinishRecognition?(task: SFSpeechRecognitionTask, recognitionResult: SFSpeechRecognitionResult): void;

	speechRecognitionTaskDidFinishSuccessfully?(task: SFSpeechRecognitionTask, successfully: boolean): void;

	speechRecognitionTaskDidHypothesizeTranscription?(task: SFSpeechRecognitionTask, transcription: SFTranscription): void;

	/**
	 * @since 10.0
	 */
	speechRecognitionTaskDidProcessAudioDuration?(task: SFSpeechRecognitionTask, duration: number): void;

	speechRecognitionTaskFinishedReadingAudio?(task: SFSpeechRecognitionTask): void;

	speechRecognitionTaskWasCancelled?(task: SFSpeechRecognitionTask): void;
}
export var SFSpeechRecognitionTaskDelegate: {

	prototype: SFSpeechRecognitionTaskDelegate;
};

/**
 * @since 10.0
 */
export const enum SFSpeechRecognitionTaskHint {

	Unspecified = 0,

	Dictation = 1,

	Search = 2,

	Confirmation = 3
}

/**
 * @since 10.0
 */
export const enum SFSpeechRecognitionTaskState {

	Starting = 0,

	Running = 1,

	Finishing = 2,

	Canceling = 3,

	Completed = 4
}

/**
 * @since 10.0
 */
export class SFSpeechRecognizer extends NSObject {

	static authorizationStatus(): SFSpeechRecognizerAuthorizationStatus;

	static requestAuthorization(handler: (p1: SFSpeechRecognizerAuthorizationStatus) => void): void;

	static supportedLocales(): NSSet<NSLocale>;

	readonly available: boolean;

	defaultTaskHint: SFSpeechRecognitionTaskHint;

	delegate: SFSpeechRecognizerDelegate | null;

	readonly locale: NSLocale;

	queue: NSOperationQueue;

	/**
	 * @since 13
	 */
	supportsOnDeviceRecognition: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { locale: NSLocale; });

	constructor(args: interop.Args<{}, SFSpeechRecognizer.Initializers>);

	initWithLocale(locale: NSLocale): this;

	recognitionTaskWithRequestDelegate(request: SFSpeechRecognitionRequest, delegate: SFSpeechRecognitionTaskDelegate): SFSpeechRecognitionTask;

	recognitionTaskWithRequestResultHandler(request: SFSpeechRecognitionRequest, resultHandler: (p1: SFSpeechRecognitionResult | null, p2: NSError | null) => void): SFSpeechRecognitionTask;
}

export namespace SFSpeechRecognizer {
	/** The initializer token objects SFSpeechRecognizer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { locale: NSLocale; };
}

/**
 * @since 10.0
 */
export const enum SFSpeechRecognizerAuthorizationStatus {

	NotDetermined = 0,

	Denied = 1,

	Restricted = 2,

	Authorized = 3
}

/**
 * @since 10.0
 */
export interface SFSpeechRecognizerDelegate extends NSObjectProtocol {

	speechRecognizerAvailabilityDidChange?(speechRecognizer: SFSpeechRecognizer, available: boolean): void;
}
export var SFSpeechRecognizerDelegate: {

	prototype: SFSpeechRecognizerDelegate;
};

/**
 * @since 10.0
 */
export class SFSpeechURLRecognitionRequest extends SFSpeechRecognitionRequest {

	readonly URL: NSURL;

	constructor(o: { URL: NSURL; });

	constructor(args: interop.Args<{}, SFSpeechURLRecognitionRequest.Initializers>);

	initWithURL(URL: NSURL): this;
}

export namespace SFSpeechURLRecognitionRequest {
	/** The initializer token objects SFSpeechURLRecognitionRequest answers to, for [interop.initializer.args]. */
	type Initializers = { URL: NSURL; };
}

/**
 * @since 10.0
 */
export class SFTranscription extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 13.0
	 * @deprecated 14.5
	 */
	readonly averagePauseDuration: number;

	readonly formattedString: string;

	readonly segments: NSArray<SFTranscriptionSegment>;

	/**
	 * @since 13.0
	 * @deprecated 14.5
	 */
	readonly speakingRate: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SFTranscription.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SFTranscription {
	/** The initializer token objects SFTranscription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class SFTranscriptionSegment extends NSObject implements NSCopying, NSSecureCoding {

	readonly alternativeSubstrings: NSArray<string>;

	readonly confidence: number;

	readonly duration: number;

	readonly substring: string;

	readonly substringRange: NSRange;

	readonly timestamp: number;

	/**
	 * @since 13.0
	 * @deprecated 14.5
	 */
	readonly voiceAnalytics: SFVoiceAnalytics | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SFTranscriptionSegment.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SFTranscriptionSegment {
	/** The initializer token objects SFTranscriptionSegment answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13
 */
export class SFVoiceAnalytics extends NSObject implements NSCopying, NSSecureCoding {

	readonly jitter: SFAcousticFeature;

	readonly pitch: SFAcousticFeature;

	readonly shimmer: SFAcousticFeature;

	readonly voicing: SFAcousticFeature;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SFVoiceAnalytics.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SFVoiceAnalytics {
	/** The initializer token objects SFVoiceAnalytics answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/Speech": typeof import("ns:native/ios/Speech");
	}
}

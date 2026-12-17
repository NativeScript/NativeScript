/// <reference path="./ns!AVFAudio.d.ts" />
/// <reference path="./ns!CoreML.d.ts" />
/// <reference path="./ns!CoreMedia.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/SoundAnalysis" {
import type * as interop from "ns:interop";
import { AVAudioBuffer, AVAudioFormat } from "ns:native/ios/AVFAudio";
import { MLModel } from "ns:native/ios/CoreML";
import { CMTime, CMTimeRange } from "ns:native/ios/CoreMedia";
import { NSArray, NSError, NSURL, NSValue } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/AVFAudio";
export * from "ns:native/ios/CoreML";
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
export class SNAudioFileAnalyzer extends NSObject {

	constructor(o: { URL: NSURL; });

	constructor(args: interop.Args<{}, SNAudioFileAnalyzer.Initializers>);

	addRequestWithObserverError(request: SNRequest, observer: SNResultsObserving, error?: interop.Reference<NSError>): boolean;

	analyze(): void;

	analyzeWithCompletionHandler(completionHandler: (p1: boolean) => void): void;

	cancelAnalysis(): void;

	initWithURLError(url: NSURL, error?: interop.Reference<NSError>): this;

	removeAllRequests(): void;

	removeRequest(request: SNRequest): void;
}

export namespace SNAudioFileAnalyzer {
	/** The initializer token objects SNAudioFileAnalyzer answers to, for [interop.initializer.args]. */
	type Initializers = { URL: NSURL; };
}

/**
 * @since 13.0
 */
export class SNAudioStreamAnalyzer extends NSObject {

	constructor(o: { format: AVAudioFormat; });

	constructor(args: interop.Args<{}, SNAudioStreamAnalyzer.Initializers>);

	addRequestWithObserverError(request: SNRequest, observer: SNResultsObserving, error?: interop.Reference<NSError>): boolean;

	analyzeAudioBufferAtAudioFramePosition(audioBuffer: AVAudioBuffer, audioFramePosition: number): void;

	completeAnalysis(): void;

	initWithFormat(format: AVAudioFormat): this;

	removeAllRequests(): void;

	removeRequest(request: SNRequest): void;
}

export namespace SNAudioStreamAnalyzer {
	/** The initializer token objects SNAudioStreamAnalyzer answers to, for [interop.initializer.args]. */
	type Initializers = { format: AVAudioFormat; };
}

/**
 * @since 13.0
 */
export class SNClassification extends NSObject {

	readonly confidence: number;

	readonly identifier: string;
}

export namespace SNClassification {
	/** The initializer token objects SNClassification answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class SNClassificationResult extends NSObject implements SNResult {

	readonly classifications: NSArray<SNClassification>;

	readonly timeRange: CMTimeRange;

	/**
	 * @since 15.0
	 */
	classificationForIdentifier(identifier: string): SNClassification | null;
}

export namespace SNClassificationResult {
	/** The initializer token objects SNClassificationResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export var SNClassifierIdentifierVersion1: string;

/**
 * @since 13.0
 */
export class SNClassifySoundRequest extends NSObject implements SNRequest {

	/**
	 * @since 15.0
	 */
	readonly knownClassifications: NSArray<string>;

	overlapFactor: number;

	/**
	 * @since 15.0
	 */
	windowDuration: CMTime;

	/**
	 * @since 15.0
	 */
	readonly windowDurationConstraint: SNTimeDurationConstraint;

	/**
	 * @since 15.0
	 */
	constructor(o: { classifierIdentifier: string; });

	constructor(o: { MLModel: MLModel; });

	constructor(args: interop.Args<{}, SNClassifySoundRequest.Initializers>);

	/**
	 * @since 15.0
	 */
	initWithClassifierIdentifierError(classifierIdentifier: string, error?: interop.Reference<NSError>): this;

	initWithMLModelError(mlModel: MLModel, error?: interop.Reference<NSError>): this;
}

export namespace SNClassifySoundRequest {
	/** The initializer token objects SNClassifySoundRequest answers to, for [interop.initializer.args]. */
	type Initializers = { classifierIdentifier: string; } | { MLModel: MLModel; };
}

export const enum SNErrorCode {

	UnknownError = 1,

	OperationFailed = 2,

	InvalidFormat = 3,

	InvalidModel = 4,

	InvalidFile = 5
}

/**
 * @since 13.0
 */
export var SNErrorDomain: string;

/**
 * @since 13.0
 */
export interface SNRequest extends NSObjectProtocol {
}
export var SNRequest: {

	prototype: SNRequest;
};

/**
 * @since 13.0
 */
export interface SNResult extends NSObjectProtocol {
}
export var SNResult: {

	prototype: SNResult;
};

/**
 * @since 13.0
 */
export interface SNResultsObserving extends NSObjectProtocol {

	requestDidComplete?(request: SNRequest): void;

	requestDidFailWithError?(request: SNRequest, error: NSError): void;

	requestDidProduceResult(request: SNRequest, result: SNResult): void;
}
export var SNResultsObserving: {

	prototype: SNResultsObserving;
};

/**
 * @since 15.0
 */
export class SNTimeDurationConstraint extends NSObject {

	readonly durationRange: CMTimeRange;

	readonly enumeratedDurations: NSArray<NSValue>;

	readonly type: SNTimeDurationConstraintType;

	constructor(o: { durationRange: CMTimeRange; });

	constructor(o: { enumeratedDurations: NSArray<NSValue> | NSValue[]; });

	constructor(args: interop.Args<{}, SNTimeDurationConstraint.Initializers>);

	initWithDurationRange(durationRange: CMTimeRange): this;

	initWithEnumeratedDurations(enumeratedDurations: NSArray<NSValue> | NSValue[]): this;
}

export namespace SNTimeDurationConstraint {
	/** The initializer token objects SNTimeDurationConstraint answers to, for [interop.initializer.args]. */
	type Initializers = { durationRange: CMTimeRange; } | { enumeratedDurations: NSArray<NSValue> | NSValue[]; };
}

/**
 * @since 15.0
 */
export const enum SNTimeDurationConstraintType {

	Enumerated = 1,

	Range = 2
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/SoundAnalysis": typeof import("ns:native/ios/SoundAnalysis");
	}
}

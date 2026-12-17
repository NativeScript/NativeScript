/// <reference path="./ns!AVFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ImageIO.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!VideoToolbox.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/SensitiveContentAnalysis" {
import type * as interop from "ns:interop";
import { AVCaptureDeviceInput } from "ns:native/ios/AVFoundation";
import { NSError, NSProgress, NSSet, NSURL } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/ImageIO";
export * from "ns:native/ios/VideoToolbox";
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
 * @since 27.0
 */
export var SCSensitiveContentTypeGoreOrViolence: string;

/**
 * @since 27.0
 */
export var SCSensitiveContentTypeSexuallyExplicit: string;

/**
 * @since 17.0
 */
export class SCSensitivityAnalysis extends NSObject {

	/**
	 * @since 27.0
	 */
	readonly detectedTypes: NSSet<string>;

	readonly sensitive: boolean;

	readonly shouldIndicateSensitivity: boolean;

	readonly shouldInterruptVideo: boolean;

	readonly shouldMuteAudio: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SCSensitivityAnalysis.Initializers>);
}

export namespace SCSensitivityAnalysis {
	/** The initializer token objects SCSensitivityAnalysis answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.0
 */
export const enum SCSensitivityAnalysisPolicy {

	Disabled = 0,

	SimpleInterventions = 1,

	DescriptiveInterventions = 2
}

/**
 * @since 17.0
 */
export class SCSensitivityAnalyzer extends NSObject {

	readonly analysisPolicy: SCSensitivityAnalysisPolicy;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SCSensitivityAnalyzer.Initializers>);

	analyzeCGImageCompletionHandler(image: any, completionHandler: (p1: SCSensitivityAnalysis | null, p2: NSError | null) => void): void;

	analyzeImageFileCompletionHandler(fileURL: NSURL, completionHandler: (p1: SCSensitivityAnalysis | null, p2: NSError | null) => void): void;

	analyzeVideoFileCompletionHandler(fileURL: NSURL, completionHandler: (p1: SCSensitivityAnalysis | null, p2: NSError | null) => void): NSProgress;
}

export namespace SCSensitivityAnalyzer {
	/** The initializer token objects SCSensitivityAnalyzer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export class SCVideoStreamAnalyzer extends NSObject {

	readonly analysis: SCSensitivityAnalysis | null;

	analysisChangedHandler: (p1: SCSensitivityAnalysis | null, p2: NSError | null) => void | null;

	constructor(o: { participantUUID: string; streamDirection: SCVideoStreamAnalyzerStreamDirection; });

	constructor(args: interop.Args<{}, SCVideoStreamAnalyzer.Initializers>);

	analyzePixelBuffer(pixelBuffer: any): void;

	beginAnalysisOfCaptureDeviceInputError(captureDeviceInput: AVCaptureDeviceInput, error?: interop.Reference<NSError>): boolean;

	beginAnalysisOfDecompressionSessionError(decompressionSession: any, error?: interop.Reference<NSError>): boolean;

	continueStream(): void;

	endAnalysis(): void;

	initWithParticipantUUIDStreamDirectionError(participantUUID: string, streamDirection: SCVideoStreamAnalyzerStreamDirection, error?: interop.Reference<NSError>): this;
}

export namespace SCVideoStreamAnalyzer {
	/** The initializer token objects SCVideoStreamAnalyzer answers to, for [interop.initializer.args]. */
	type Initializers = { participantUUID: string; streamDirection: SCVideoStreamAnalyzerStreamDirection; };
}

/**
 * @since 26.0
 */
export const enum SCVideoStreamAnalyzerStreamDirection {

	Outgoing = 1,

	Incoming = 2
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/SensitiveContentAnalysis": typeof import("ns:native/ios/SensitiveContentAnalysis");
	}
}

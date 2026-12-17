/// <reference path="./ns!AVFoundation.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/ReplayKit" {
import type * as interop from "ns:interop";
import { CGRect } from "ns:native/ios/CoreFoundation";
import { NSArray, NSBundle, NSCoder, NSCoding, NSDictionary, NSError, NSExtensionContext, NSExtensionRequestHandling, NSSecureCoding, NSSet, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UITraitCollection, UIView, UIViewController } from "ns:native/ios/UIKit";
export * from "ns:native/ios/AVFoundation";
export * from "ns:native/ios/UIKit";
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
 * @since 11.2
 * @deprecated 27.0
 */
export var RPApplicationInfoBundleIdentifierKey: string;

/**
 * @since 10.0
 * @deprecated 27.0
 */
export class RPBroadcastActivityViewController extends UIViewController {

	static loadBroadcastActivityViewControllerWithHandler(handler: (p1: RPBroadcastActivityViewController | null, p2: NSError | null) => void): void;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	static loadBroadcastActivityViewControllerWithPreferredExtensionHandler(preferredExtension: string | null, handler: (p1: RPBroadcastActivityViewController | null, p2: NSError | null) => void): void;

	delegate: RPBroadcastActivityViewControllerDelegate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, RPBroadcastActivityViewController.Initializers>);
}

export namespace RPBroadcastActivityViewController {
	/** The initializer token objects RPBroadcastActivityViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 10.0
 * @deprecated 27.0
 */
export interface RPBroadcastActivityViewControllerDelegate extends NSObjectProtocol {

	/**
	 * @since 10.0
	 * @deprecated 27.0
	 */
	broadcastActivityViewControllerDidFinishWithBroadcastControllerError(broadcastActivityViewController: RPBroadcastActivityViewController, broadcastController: RPBroadcastController | null, error: NSError | null): void;
}
export var RPBroadcastActivityViewControllerDelegate: {

	prototype: RPBroadcastActivityViewControllerDelegate;
};

/**
 * @since 10.0
 * @deprecated 11.0
 */
export class RPBroadcastConfiguration extends NSObject implements NSCoding, NSSecureCoding {

	clipDuration: number;

	videoCompressionProperties: NSDictionary<string, NSObject & NSCoding & NSSecureCoding> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, RPBroadcastConfiguration.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace RPBroadcastConfiguration {
	/** The initializer token objects RPBroadcastConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 * @deprecated 27.0
 */
export class RPBroadcastController extends NSObject {

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	readonly broadcastExtensionBundleID: string | null;

	readonly broadcastURL: NSURL;

	readonly broadcasting: boolean;

	delegate: RPBroadcastControllerDelegate | null;

	readonly paused: boolean;

	readonly serviceInfo: NSDictionary<string, NSObject & NSCoding> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, RPBroadcastController.Initializers>);

	finishBroadcastWithHandler(handler: (p1: NSError | null) => void): void;

	pauseBroadcast(): void;

	resumeBroadcast(): void;

	startBroadcastWithHandler(handler: (p1: NSError | null) => void): void;
}

export namespace RPBroadcastController {
	/** The initializer token objects RPBroadcastController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 * @deprecated 27.0
 */
export interface RPBroadcastControllerDelegate extends NSObjectProtocol {

	broadcastControllerDidFinishWithError?(broadcastController: RPBroadcastController, error: NSError | null): void;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	broadcastControllerDidUpdateBroadcastURL?(broadcastController: RPBroadcastController, broadcastURL: NSURL): void;

	broadcastControllerDidUpdateServiceInfo?(broadcastController: RPBroadcastController, serviceInfo: NSDictionary<string, NSObject & NSCoding>): void;
}
export var RPBroadcastControllerDelegate: {

	prototype: RPBroadcastControllerDelegate;
};

/**
 * @since 10.0
 * @deprecated 27.0
 */
export class RPBroadcastHandler extends NSObject implements NSExtensionRequestHandling {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, RPBroadcastHandler.Initializers>);

	beginRequestWithExtensionContext(context: NSExtensionContext): void;

	/**
	 * @since 11.0
	 */
	updateBroadcastURL(broadcastURL: NSURL): void;

	updateServiceInfo(serviceInfo: NSDictionary<string, NSObject & NSCoding>): void;
}

export namespace RPBroadcastHandler {
	/** The initializer token objects RPBroadcastHandler answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 * @deprecated 11.0
 */
export class RPBroadcastMP4ClipHandler extends RPBroadcastHandler {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, RPBroadcastMP4ClipHandler.Initializers>);

	finishedProcessingMP4ClipWithUpdatedBroadcastConfigurationError(broadcastConfiguration: RPBroadcastConfiguration | null, error: NSError | null): void;

	processMP4ClipWithURLSetupInfoFinished(mp4ClipURL: NSURL | null, setupInfo: NSDictionary<string, NSObject> | null, finished: boolean): void;
}

export namespace RPBroadcastMP4ClipHandler {
	/** The initializer token objects RPBroadcastMP4ClipHandler answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 * @deprecated 27.0
 */
export class RPBroadcastSampleHandler extends RPBroadcastHandler {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, RPBroadcastSampleHandler.Initializers>);

	/**
	 * @since 11.2
	 */
	broadcastAnnotatedWithApplicationInfo(applicationInfo: NSDictionary<any, any>): void;

	broadcastFinished(): void;

	broadcastPaused(): void;

	broadcastResumed(): void;

	broadcastStartedWithSetupInfo(setupInfo: NSDictionary<string, NSObject> | null): void;

	finishBroadcastWithError(error: NSError): void;

	processSampleBufferWithType(sampleBuffer: any, sampleBufferType: RPSampleBufferType): void;
}

export namespace RPBroadcastSampleHandler {
	/** The initializer token objects RPBroadcastSampleHandler answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum RPCameraPosition {

	Front = 1,

	Back = 2
}

/**
 * @since 9.0
 * @deprecated 27.0
 */
export class RPPreviewViewController extends UIViewController {

	previewControllerDelegate: RPPreviewViewControllerDelegate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, RPPreviewViewController.Initializers>);
}

export namespace RPPreviewViewController {
	/** The initializer token objects RPPreviewViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 9.0
 * @deprecated 27.0
 */
export interface RPPreviewViewControllerDelegate extends NSObjectProtocol {

	previewControllerDidFinish?(previewController: RPPreviewViewController): void;

	previewControllerDidFinishWithActivityTypes?(previewController: RPPreviewViewController, activityTypes: NSSet<string>): void;
}
export var RPPreviewViewControllerDelegate: {

	prototype: RPPreviewViewControllerDelegate;
};

export const enum RPRecordingErrorCode {

	Unknown = -5800,

	UserDeclined = -5801,

	Disabled = -5802,

	FailedToStart = -5803,

	Failed = -5804,

	InsufficientStorage = -5805,

	Interrupted = -5806,

	ContentResize = -5807,

	BroadcastInvalidSession = -5808,

	SystemDormancy = -5809,

	Entitlements = -5810,

	ActivePhoneCall = -5811,

	FailedToSave = -5812,

	CarPlay = -5813,

	FailedApplicationConnectionInvalid = -5814,

	FailedApplicationConnectionInterrupted = -5815,

	FailedNoMatchingApplicationContext = -5816,

	FailedMediaServicesFailure = -5817,

	VideoMixingFailure = -5818,

	BroadcastSetupFailed = -5819,

	FailedToObtainURL = -5820,

	FailedIncorrectTimeStamps = -5821,

	FailedToProcessFirstSample = -5822,

	FailedAssetWriterFailedToSave = -5823,

	FailedNoAssetWriter = -5824,

	FailedAssetWriterInWrongState = -5825,

	FailedAssetWriterExportFailed = -5826,

	FailedToRemoveFile = -5827,

	FailedAssetWriterExportCanceled = -5828,

	AttemptToStopNonRecording = -5829,

	AttemptToStartInRecordingState = -5830,

	PhotoFailure = -5831,

	RecordingInvalidSession = -5832,

	FailedToStartCaptureStack = -5833,

	InvalidParameter = -5834,

	FilePermissions = -5835,

	ExportClipToURLInProgress = -5836,

	CodeSuccessful = 0
}

/**
 * @since 9.0
 * @deprecated 27.0
 */
export var RPRecordingErrorDomain: string;

export const enum RPSampleBufferType {

	Video = 1,

	AudioApp = 2,

	AudioMic = 3
}

/**
 * @since 9.0
 * @deprecated 27.0
 */
export class RPScreenRecorder extends NSObject {

	/**
	 * @since 9.0
	 * @deprecated 27.0
	 */
	static sharedRecorder(): RPScreenRecorder;

	/**
	 * @since 9.0
	 * @deprecated 27.0
	 */
	readonly available: boolean;

	/**
	 * @since 10.0
	 * @deprecated 27.0
	 */
	cameraEnabled: boolean;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	cameraPosition: RPCameraPosition;

	/**
	 * @since 10.0
	 * @deprecated 27.0
	 */
	readonly cameraPreviewView: UIView | null;

	/**
	 * @since 9.0
	 * @deprecated 27.0
	 */
	delegate: RPScreenRecorderDelegate | null;

	/**
	 * @since 9.0
	 * @deprecated 27.0
	 */
	microphoneEnabled: boolean;

	/**
	 * @since 9.0
	 * @deprecated 27.0
	 */
	readonly recording: boolean;

	/**
	 * @since 9.0
	 * @deprecated 27.0
	 */
	discardRecordingWithHandler(handler: () => void): void;

	/**
	 * @since 15.0
	 * @deprecated 27.0
	 */
	exportClipToURLDurationCompletionHandler(url: NSURL, duration: number, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	startCaptureWithHandlerCompletionHandler(captureHandler: (p1: any, p2: RPSampleBufferType, p3: NSError | null) => void | null, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 15.0
	 * @deprecated 27.0
	 */
	startClipBufferingWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 10.0
	 * @deprecated 27.0
	 */
	startRecordingWithHandler(handler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 9.0
	 * @deprecated 10.0
	 */
	startRecordingWithMicrophoneEnabledHandler(microphoneEnabled: boolean, handler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	stopCaptureWithHandler(handler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 15.0
	 * @deprecated 27.0
	 */
	stopClipBufferingWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 9.0
	 * @deprecated 27.0
	 */
	stopRecordingWithHandler(handler: (p1: RPPreviewViewController | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 14.0
	 * @deprecated 27.0
	 */
	stopRecordingWithOutputURLCompletionHandler(url: NSURL, completionHandler: (p1: NSError | null) => void | null): void;
}

export namespace RPScreenRecorder {
	/** The initializer token objects RPScreenRecorder answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 9.0
 * @deprecated 27.0
 */
export interface RPScreenRecorderDelegate extends NSObjectProtocol {

	/**
	 * @since 9.0
	 * @deprecated 27.0
	 */
	screenRecorderDidChangeAvailability?(screenRecorder: RPScreenRecorder): void;

	/**
	 * @since 9.0
	 * @deprecated 10.0
	 */
	screenRecorderDidStopRecordingWithErrorPreviewViewController?(screenRecorder: RPScreenRecorder, error: NSError, previewViewController: RPPreviewViewController | null): void;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	screenRecorderDidStopRecordingWithPreviewViewControllerError?(screenRecorder: RPScreenRecorder, previewViewController: RPPreviewViewController | null, error: NSError | null): void;
}
export var RPScreenRecorderDelegate: {

	prototype: RPScreenRecorderDelegate;
};

/**
 * @since 12.0
 * @deprecated 27.0
 */
export class RPSystemBroadcastPickerView extends UIView implements NSCoding {

	static appearance(): RPSystemBroadcastPickerView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): RPSystemBroadcastPickerView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): RPSystemBroadcastPickerView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): RPSystemBroadcastPickerView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): RPSystemBroadcastPickerView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): RPSystemBroadcastPickerView; // inherited from UIAppearance

	preferredExtension: string | null;

	showsMicrophoneButton: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, RPSystemBroadcastPickerView.Initializers>);
}

export namespace RPSystemBroadcastPickerView {
	/** The initializer token objects RPSystemBroadcastPickerView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export var RPVideoSampleOrientationKey: string;

export var SCStreamErrorDomain: string;
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { RPBroadcastConfiguration } from "ns:native/ios/ReplayKit";
import { UIImage } from "ns:native/ios/UIKit";

export interface NSExtensionContext {

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	completeRequestWithBroadcastURLBroadcastConfigurationSetupInfo(broadcastURL: NSURL, broadcastConfiguration: RPBroadcastConfiguration, setupInfo: NSDictionary<string, NSObject & NSCoding> | null): void;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	completeRequestWithBroadcastURLSetupInfo(broadcastURL: NSURL, setupInfo: NSDictionary<string, NSObject & NSCoding> | null): void;

	/**
	 * @since 10.0
	 * @deprecated 27.0
	 */
	loadBroadcastingApplicationInfoWithCompletion(handler: (p1: string, p2: string, p3: UIImage | null) => void): void;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ReplayKit": typeof import("ns:native/ios/ReplayKit");
	}
}

/// <reference path="./ns!AVFAudio.d.ts" />
/// <reference path="./ns!AVFoundation.d.ts" />
/// <reference path="./ns!AVRouting.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreMedia.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!UniformTypeIdentifiers.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/AVKit" {
import type * as interop from "ns:interop";
import { AVAudioSession } from "ns:native/ios/AVFAudio";
import { AVCaptureDevicePosition, AVPlayer, AVPlayerLayer, AVSampleBufferDisplayLayer } from "ns:native/ios/AVFoundation";
import { AVCustomRoutingController } from "ns:native/ios/AVRouting";
import { CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { CMTime, CMTimeRange, CMVideoDimensions } from "ns:native/ios/CoreMedia";
import { NSArray, NSBundle, NSCoder, NSCopying, NSDictionary, NSError, NSSecureCoding, NSSet, NSURL, NSValue } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIAction, UIColor, UIImage, UIInteraction, UIMenu, UITraitCollection, UIView, UIViewController, UIViewControllerTransitionCoordinator } from "ns:native/ios/UIKit";
import { UTType } from "ns:native/ios/UniformTypeIdentifiers";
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
 * @since 13.0
 */
export const enum AVAudioSessionRouteSelection {

	None = 0,

	Local = 1,

	External = 2
}

/**
 * @since 27.1
 */
export class AVCaptureDeviceDescriptor extends NSObject {

	readonly deviceType: string;

	readonly localizedName: string;

	readonly mediaTypes: NSSet<string>;

	readonly position: AVCaptureDevicePosition;

	readonly uniqueID: string;
}

export namespace AVCaptureDeviceDescriptor {
	/** The initializer token objects AVCaptureDeviceDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27.1
 */
export class AVCaptureDeviceDirectionCoordinator extends NSObject {

	readonly deviceDirections: AVCaptureDeviceDirectionMap;

	constructor(o: { view: UIView; deviceTypes: NSArray<string> | string[]; changeHandler: (p1: AVCaptureDeviceDirectionMap) => void | null; });

	constructor(args: interop.Args<{}, AVCaptureDeviceDirectionCoordinator.Initializers>);

	initWithViewDeviceTypesChangeHandler(view: UIView, deviceTypes: NSArray<string> | string[], changeHandler: (p1: AVCaptureDeviceDirectionMap) => void | null): this;
}

export namespace AVCaptureDeviceDirectionCoordinator {
	/** The initializer token objects AVCaptureDeviceDirectionCoordinator answers to, for [interop.initializer.args]. */
	type Initializers = { view: UIView; deviceTypes: NSArray<string> | string[]; changeHandler: (p1: AVCaptureDeviceDirectionMap) => void | null; };
}

/**
 * @since 27.1
 */
export class AVCaptureDeviceDirectionMap extends NSObject {

	readonly backwardFacingDeviceDescriptors: NSArray<AVCaptureDeviceDescriptor>;

	readonly forwardFacingDeviceDescriptors: NSArray<AVCaptureDeviceDescriptor>;
}

export namespace AVCaptureDeviceDirectionMap {
	/** The initializer token objects AVCaptureDeviceDirectionMap answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.2
 */
export class AVCaptureEvent extends NSObject {

	readonly phase: AVCaptureEventPhase;

	/**
	 * @since 26.0
	 */
	readonly shouldPlaySound: boolean;

	/**
	 * @since 26.0
	 */
	playSound(sound: AVCaptureEventSound): boolean;
}

export namespace AVCaptureEvent {
	/** The initializer token objects AVCaptureEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.2
 */
export class AVCaptureEventInteraction extends NSObject implements UIInteraction {

	enabled: boolean;

	/**
	 * @since 26.0
	 */
	static defaultCaptureSoundDisabled: boolean;

	readonly view: UIView | null; // inherited from UIInteraction

	constructor(o: { eventHandler: (p1: AVCaptureEvent) => void; });

	constructor(o: { primaryEventHandler: (p1: AVCaptureEvent) => void; secondaryEventHandler: (p1: AVCaptureEvent) => void; });

	constructor(args: interop.Args<{}, AVCaptureEventInteraction.Initializers>);

	didMoveToView(view: UIView | null): void;

	initWithEventHandler(handler: (p1: AVCaptureEvent) => void): this;

	initWithPrimaryEventHandlerSecondaryEventHandler(primaryHandler: (p1: AVCaptureEvent) => void, secondaryHandler: (p1: AVCaptureEvent) => void): this;

	willMoveToView(view: UIView | null): void;
}

export namespace AVCaptureEventInteraction {
	/** The initializer token objects AVCaptureEventInteraction answers to, for [interop.initializer.args]. */
	type Initializers = { eventHandler: (p1: AVCaptureEvent) => void; } | { primaryEventHandler: (p1: AVCaptureEvent) => void; secondaryEventHandler: (p1: AVCaptureEvent) => void; };
}

/**
 * @since 17.2
 */
export const enum AVCaptureEventPhase {

	Began = 0,

	Ended = 1,

	Cancelled = 2
}

/**
 * @since 26.0
 */
export class AVCaptureEventSound extends NSObject {

	static readonly beginVideoRecordingSound: AVCaptureEventSound;

	static readonly cameraShutterSound: AVCaptureEventSound;

	static readonly endVideoRecordingSound: AVCaptureEventSound;

	constructor(o: { URL: NSURL; });

	constructor(args: interop.Args<{}, AVCaptureEventSound.Initializers>);

	initWithURLError(url: NSURL, error?: interop.Reference<NSError>): this;
}

export namespace AVCaptureEventSound {
	/** The initializer token objects AVCaptureEventSound answers to, for [interop.initializer.args]. */
	type Initializers = { URL: NSURL; };
}

/**
 * @since 26.0
 */
export const enum AVDisplayDynamicRange {

	Automatic = 0,

	Standard = 1,

	ConstrainedHigh = 2,

	High = 3
}

/**
 * @since 26.0
 */
export class AVInputPickerInteraction extends NSObject implements UIInteraction {

	audioSession: AVAudioSession;

	delegate: AVInputPickerInteractionDelegate | null;

	readonly presented: boolean;

	readonly view: UIView | null; // inherited from UIInteraction

	constructor(); // inherited from NSObject

	constructor(o: { audioSession: AVAudioSession | null; });

	constructor(args: interop.Args<{}, AVInputPickerInteraction.Initializers>);

	didMoveToView(view: UIView | null): void;

	dismiss(): void;

	initWithAudioSession(audioSession: AVAudioSession | null): this;

	present(): void;

	willMoveToView(view: UIView | null): void;
}

export namespace AVInputPickerInteraction {
	/** The initializer token objects AVInputPickerInteraction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioSession: AVAudioSession | null; };
}

/**
 * @since 26.0
 */
export interface AVInputPickerInteractionDelegate extends NSObjectProtocol {

	inputPickerInteractionDidEndDismissing?(inputPickerInteraction: AVInputPickerInteraction): void;

	inputPickerInteractionDidEndPresenting?(inputPickerInteraction: AVInputPickerInteraction): void;

	inputPickerInteractionWillBeginDismissing?(inputPickerInteraction: AVInputPickerInteraction): void;

	inputPickerInteractionWillBeginPresenting?(inputPickerInteraction: AVInputPickerInteraction): void;
}
export var AVInputPickerInteractionDelegate: {

	prototype: AVInputPickerInteractionDelegate;
};

/**
 * @since 16.0
 */
export class AVInterstitialTimeRange extends NSObject implements NSCopying, NSSecureCoding {

	readonly timeRange: CMTimeRange;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVInterstitialTimeRange.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace AVInterstitialTimeRange {
	/** The initializer token objects AVInterstitialTimeRange answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export const enum AVKitError {

	Unknown = -1000,

	PictureInPictureStartFailed = -1001,

	ContentRatingUnknown = -1100,

	ContentDisallowedByPasscode = -1101,

	ContentDisallowedByProfile = -1102,

	RecordingFailed = -1200
}

/**
 * @since 9.0
 */
export var AVKitErrorDomain: string;

/**
 * @since 26.4
 */
export const enum AVLegibleMediaOptionsMenuContents {

	Legible = 1,

	CaptionAppearance = 2,

	All = 3
}

/**
 * @since 26.4
 */
export class AVLegibleMediaOptionsMenuController extends NSObject {

	delegate: AVLegibleMediaOptionsMenuControllerDelegate | null;

	readonly menuState: AVLegibleMediaOptionsMenuState;

	player: AVPlayer;

	constructor(o: { player: AVPlayer | null; });

	constructor(args: interop.Args<{}, AVLegibleMediaOptionsMenuController.Initializers>);

	initWithPlayer(player: AVPlayer | null): this;

	menuWithContents(contents: AVLegibleMediaOptionsMenuContents): UIMenu | null;
}

export namespace AVLegibleMediaOptionsMenuController {
	/** The initializer token objects AVLegibleMediaOptionsMenuController answers to, for [interop.initializer.args]. */
	type Initializers = { player: AVPlayer | null; };
}

/**
 * @since 26.4
 */
export interface AVLegibleMediaOptionsMenuControllerDelegate extends NSObjectProtocol {

	legibleMenuControllerDidChangeMenuState?(menuController: AVLegibleMediaOptionsMenuController, state: AVLegibleMediaOptionsMenuState): void;

	legibleMenuControllerDidRequestCaptionPreviewForProfileID?(menuController: AVLegibleMediaOptionsMenuController, profileID: string): void;

	legibleMenuControllerDidRequestStoppingSubtitleCaptionPreview?(menuController: AVLegibleMediaOptionsMenuController): void;
}
export var AVLegibleMediaOptionsMenuControllerDelegate: {

	prototype: AVLegibleMediaOptionsMenuControllerDelegate;
};

export interface AVLegibleMediaOptionsMenuState {
	enabled: boolean;
	reason: AVLegibleMediaOptionsMenuStateChangeReason;
}
export var AVLegibleMediaOptionsMenuState: interop.StructType<AVLegibleMediaOptionsMenuState>;

/**
 * @since 26.4
 */
export const enum AVLegibleMediaOptionsMenuStateChangeReason {

	None = 0,

	LanguageMismatch = 1
}

/**
 * @since 9.0
 */
export class AVPictureInPictureController extends NSObject {

	static isPictureInPictureSupported(): boolean;

	static pictureInPictureButtonStartImageCompatibleWithTraitCollection(traitCollection: UITraitCollection | null): UIImage;

	static pictureInPictureButtonStopImageCompatibleWithTraitCollection(traitCollection: UITraitCollection | null): UIImage;

	/**
	 * @since 14.2
	 */
	canStartPictureInPictureAutomaticallyFromInline: boolean;

	/**
	 * @since 15.0
	 */
	contentSource: AVPictureInPictureControllerContentSource | null;

	delegate: AVPictureInPictureControllerDelegate | null;

	readonly pictureInPictureActive: boolean;

	readonly pictureInPicturePossible: boolean;

	readonly pictureInPictureSuspended: boolean;

	readonly playerLayer: AVPlayerLayer;

	/**
	 * @since 14.0
	 */
	requiresLinearPlayback: boolean;

	/**
	 * @since 13.0
	 */
	static readonly pictureInPictureButtonStartImage: UIImage;

	/**
	 * @since 13.0
	 */
	static readonly pictureInPictureButtonStopImage: UIImage;

	constructor(); // inherited from NSObject

	/**
	 * @since 15.0
	 */
	constructor(o: { contentSource: AVPictureInPictureControllerContentSource; });

	constructor(o: { playerLayer: AVPlayerLayer; });

	constructor(args: interop.Args<{}, AVPictureInPictureController.Initializers>);

	/**
	 * @since 15.0
	 */
	initWithContentSource(contentSource: AVPictureInPictureControllerContentSource): this;

	initWithPlayerLayer(playerLayer: AVPlayerLayer): this;

	/**
	 * @since 15.0
	 */
	invalidatePlaybackState(): void;

	startPictureInPicture(): void;

	stopPictureInPicture(): void;
}

export namespace AVPictureInPictureController {
	/** The initializer token objects AVPictureInPictureController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { contentSource: AVPictureInPictureControllerContentSource; } | { playerLayer: AVPlayerLayer; };
}

/**
 * @since 15.0
 */
export class AVPictureInPictureControllerContentSource extends NSObject {

	/**
	 * @since 15.0
	 */
	readonly activeVideoCallContentViewController: AVPictureInPictureVideoCallViewController;

	/**
	 * @since 15.0
	 */
	readonly activeVideoCallSourceView: UIView | null;

	readonly playerLayer: AVPlayerLayer | null;

	readonly sampleBufferDisplayLayer: AVSampleBufferDisplayLayer | null;

	readonly sampleBufferPlaybackDelegate: AVPictureInPictureSampleBufferPlaybackDelegate | null;

	/**
	 * @since 15.0
	 */
	constructor(o: { activeVideoCallSourceView: UIView; contentViewController: AVPictureInPictureVideoCallViewController; });

	constructor(o: { playerLayer: AVPlayerLayer; });

	constructor(o: { sampleBufferDisplayLayer: AVSampleBufferDisplayLayer; playbackDelegate: AVPictureInPictureSampleBufferPlaybackDelegate; });

	constructor(args: interop.Args<{}, AVPictureInPictureControllerContentSource.Initializers>);

	/**
	 * @since 15.0
	 */
	initWithActiveVideoCallSourceViewContentViewController(sourceView: UIView, contentViewController: AVPictureInPictureVideoCallViewController): this;

	initWithPlayerLayer(playerLayer: AVPlayerLayer): this;

	initWithSampleBufferDisplayLayerPlaybackDelegate(sampleBufferDisplayLayer: AVSampleBufferDisplayLayer, playbackDelegate: AVPictureInPictureSampleBufferPlaybackDelegate): this;
}

export namespace AVPictureInPictureControllerContentSource {
	/** The initializer token objects AVPictureInPictureControllerContentSource answers to, for [interop.initializer.args]. */
	type Initializers = { activeVideoCallSourceView: UIView; contentViewController: AVPictureInPictureVideoCallViewController; } | { playerLayer: AVPlayerLayer; } | { sampleBufferDisplayLayer: AVSampleBufferDisplayLayer; playbackDelegate: AVPictureInPictureSampleBufferPlaybackDelegate; };
}

/**
 * @since 9.0
 */
export interface AVPictureInPictureControllerDelegate extends NSObjectProtocol {

	pictureInPictureControllerDidStartPictureInPicture?(pictureInPictureController: AVPictureInPictureController): void;

	pictureInPictureControllerDidStopPictureInPicture?(pictureInPictureController: AVPictureInPictureController): void;

	pictureInPictureControllerFailedToStartPictureInPictureWithError?(pictureInPictureController: AVPictureInPictureController, error: NSError): void;

	pictureInPictureControllerRestoreUserInterfaceForPictureInPictureStopWithCompletionHandler?(pictureInPictureController: AVPictureInPictureController, completionHandler: (p1: boolean) => void): void;

	pictureInPictureControllerWillStartPictureInPicture?(pictureInPictureController: AVPictureInPictureController): void;

	pictureInPictureControllerWillStopPictureInPicture?(pictureInPictureController: AVPictureInPictureController): void;
}
export var AVPictureInPictureControllerDelegate: {

	prototype: AVPictureInPictureControllerDelegate;
};

/**
 * @since 15.0
 */
export interface AVPictureInPictureSampleBufferPlaybackDelegate extends NSObjectProtocol {

	pictureInPictureControllerDidTransitionToRenderSize(pictureInPictureController: AVPictureInPictureController, newRenderSize: CMVideoDimensions): void;

	pictureInPictureControllerIsPlaybackPaused(pictureInPictureController: AVPictureInPictureController): boolean;

	pictureInPictureControllerSetPlaying(pictureInPictureController: AVPictureInPictureController, playing: boolean): void;

	pictureInPictureControllerShouldProhibitBackgroundAudioPlayback?(pictureInPictureController: AVPictureInPictureController): boolean;

	pictureInPictureControllerSkipByIntervalCompletionHandler(pictureInPictureController: AVPictureInPictureController, skipInterval: CMTime, completionHandler: () => void): void;

	pictureInPictureControllerTimeRangeForPlayback(pictureInPictureController: AVPictureInPictureController): CMTimeRange;
}
export var AVPictureInPictureSampleBufferPlaybackDelegate: {

	prototype: AVPictureInPictureSampleBufferPlaybackDelegate;
};

/**
 * @since 15.0
 */
export class AVPictureInPictureVideoCallViewController extends UIViewController {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, AVPictureInPictureVideoCallViewController.Initializers>);
}

export namespace AVPictureInPictureVideoCallViewController {
	/** The initializer token objects AVPictureInPictureVideoCallViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 16.0
 */
export class AVPlaybackSpeed extends NSObject {

	readonly localizedName: string;

	readonly localizedNumericName: string;

	readonly rate: number;

	static readonly systemDefaultSpeeds: NSArray<AVPlaybackSpeed>;

	constructor(o: { rate: number; localizedName: string; });

	constructor(args: interop.Args<{}, AVPlaybackSpeed.Initializers>);

	initWithRateLocalizedName(rate: number, localizedName: string): this;
}

export namespace AVPlaybackSpeed {
	/** The initializer token objects AVPlaybackSpeed answers to, for [interop.initializer.args]. */
	type Initializers = { rate: number; localizedName: string; };
}

/**
 * @since 27.0
 */
export class AVPlaybackUserInterfaceContentArtwork extends NSObject implements NSCopying, NSSecureCoding {

	static artworkWithURLContentTypeSize(url: NSURL, type: UTType, size: CGSize): AVPlaybackUserInterfaceContentURLArtwork;

	readonly size: CGSize;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVPlaybackUserInterfaceContentArtwork.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace AVPlaybackUserInterfaceContentArtwork {
	/** The initializer token objects AVPlaybackUserInterfaceContentArtwork answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 27.0
 */
export class AVPlaybackUserInterfaceContentMetadata extends NSObject implements NSCopying, NSSecureCoding {

	readonly artworkRepresentations: NSArray<AVPlaybackUserInterfaceContentArtwork>;

	readonly subtitle: string | null;

	readonly title: string | null;

	readonly videoProperties: AVPlaybackUserInterfaceContentVideoProperties | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { template: AVPlaybackUserInterfaceContentMetadataTemplate | null; });

	constructor(o: { videoProperties: AVPlaybackUserInterfaceContentVideoProperties | null; title: string | null; subtitle: string | null; artworkRepresentations: NSArray<AVPlaybackUserInterfaceContentArtwork> | AVPlaybackUserInterfaceContentArtwork[]; });

	constructor(args: interop.Args<{}, AVPlaybackUserInterfaceContentMetadata.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTemplate(metadataTemplate: AVPlaybackUserInterfaceContentMetadataTemplate | null): this;

	initWithVideoPropertiesTitleSubtitleArtworkRepresentations(videoProperties: AVPlaybackUserInterfaceContentVideoProperties | null, title: string | null, subtitle: string | null, artworkRepresentations: NSArray<AVPlaybackUserInterfaceContentArtwork> | AVPlaybackUserInterfaceContentArtwork[]): this;
}

export namespace AVPlaybackUserInterfaceContentMetadata {
	/** The initializer token objects AVPlaybackUserInterfaceContentMetadata answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { template: AVPlaybackUserInterfaceContentMetadataTemplate | null; } | { videoProperties: AVPlaybackUserInterfaceContentVideoProperties | null; title: string | null; subtitle: string | null; artworkRepresentations: NSArray<AVPlaybackUserInterfaceContentArtwork> | AVPlaybackUserInterfaceContentArtwork[]; };
}

/**
 * @since 27.0
 */
export class AVPlaybackUserInterfaceContentMetadataTemplate extends NSObject implements NSCopying, NSSecureCoding {

	artworkRepresentations: NSArray<AVPlaybackUserInterfaceContentArtwork>;

	subtitle: string | null;

	title: string | null;

	videoProperties: AVPlaybackUserInterfaceContentVideoProperties | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVPlaybackUserInterfaceContentMetadataTemplate.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace AVPlaybackUserInterfaceContentMetadataTemplate {
	/** The initializer token objects AVPlaybackUserInterfaceContentMetadataTemplate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 27.0
 */
export class AVPlaybackUserInterfaceContentURLArtwork extends AVPlaybackUserInterfaceContentArtwork {

	readonly contentType: UTType;

	readonly url: NSURL;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVPlaybackUserInterfaceContentURLArtwork.Initializers>);
}

export namespace AVPlaybackUserInterfaceContentURLArtwork {
	/** The initializer token objects AVPlaybackUserInterfaceContentURLArtwork answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 27.0
 */
export class AVPlaybackUserInterfaceContentVideoProperties extends NSObject implements NSCopying, NSSecureCoding {

	readonly presentationSize: CGSize;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { presentationSize: CGSize; });

	constructor(args: interop.Args<{}, AVPlaybackUserInterfaceContentVideoProperties.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithPresentationSize(presentationSize: CGSize): this;
}

export namespace AVPlaybackUserInterfaceContentVideoProperties {
	/** The initializer token objects AVPlaybackUserInterfaceContentVideoProperties answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { presentationSize: CGSize; };
}

/**
 * @since 27.0
 */
export interface AVPlaybackUserInterfaceControllable extends AVPlaybackUserInterfaceMediaSelectionControllable, AVPlaybackUserInterfaceMetadataProviding, AVPlaybackUserInterfacePlaybackControllable, AVPlaybackUserInterfaceTimeControllable, AVPlaybackUserInterfaceVolumeControllable {
}
export var AVPlaybackUserInterfaceControllable: {

	prototype: AVPlaybackUserInterfaceControllable;
};

/**
 * @since 27.0
 */
export interface AVPlaybackUserInterfaceMediaSelectionControllable extends NSObjectProtocol {

	audioDescriptionOptions: NSArray<AVPlaybackUserInterfaceMediaSelectionOption>;

	audioOptions: NSArray<AVPlaybackUserInterfaceMediaSelectionOption>;

	currentAudioDescriptionOption: AVPlaybackUserInterfaceMediaSelectionOption | null;

	currentAudioOption: AVPlaybackUserInterfaceMediaSelectionOption | null;

	currentLegibleOption: AVPlaybackUserInterfaceMediaSelectionOption | null;

	legibleOptions: NSArray<AVPlaybackUserInterfaceMediaSelectionOption>;
}
export var AVPlaybackUserInterfaceMediaSelectionControllable: {

	prototype: AVPlaybackUserInterfaceMediaSelectionControllable;
};

/**
 * @since 27.0
 */
export class AVPlaybackUserInterfaceMediaSelectionOption extends NSObject implements NSCopying, NSSecureCoding {

	readonly displayName: string;

	readonly extendedLanguageTag: string | null;

	readonly identifier: string;

	readonly mediaCharacteristics: NSArray<string>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { displayName: string; identifier: string; extendedLanguageTag: string | null; mediaCharacteristics: NSArray<string> | string[]; });

	constructor(args: interop.Args<{}, AVPlaybackUserInterfaceMediaSelectionOption.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithDisplayNameIdentifierExtendedLanguageTagMediaCharacteristics(displayName: string, identifier: string, extendedLanguageTag: string | null, mediaCharacteristics: NSArray<string> | string[]): this;
}

export namespace AVPlaybackUserInterfaceMediaSelectionOption {
	/** The initializer token objects AVPlaybackUserInterfaceMediaSelectionOption answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { displayName: string; identifier: string; extendedLanguageTag: string | null; mediaCharacteristics: NSArray<string> | string[]; };
}

/**
 * @since 27.0
 */
export interface AVPlaybackUserInterfaceMetadataProviding extends NSObjectProtocol {

	metadata: AVPlaybackUserInterfaceContentMetadata;
}
export var AVPlaybackUserInterfaceMetadataProviding: {

	prototype: AVPlaybackUserInterfaceMetadataProviding;
};

/**
 * @since 27.0
 */
export interface AVPlaybackUserInterfacePlaybackControllable extends NSObjectProtocol {

	buffering: boolean;

	containsLiveStreamingContent: boolean;

	error: NSError | null;

	playbackSpeed: number;

	playing: boolean;

	ready: boolean;

	scanSpeed: number;

	state: AVPlaybackUserInterfacePlaybackState;

	supportedSeekCapabilities: AVPlaybackUserInterfaceSeekCapabilities;
}
export var AVPlaybackUserInterfacePlaybackControllable: {

	prototype: AVPlaybackUserInterfacePlaybackControllable;
};

/**
 * @since 27.0
 */
export class AVPlaybackUserInterfacePlaybackPosition extends NSObject implements NSCopying, NSSecureCoding {

	readonly hostTime: CMTime;

	readonly position: CMTime;

	readonly rate: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { position: CMTime; hostTime: CMTime; rate: number; });

	constructor(args: interop.Args<{}, AVPlaybackUserInterfacePlaybackPosition.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithPositionHostTimeRate(position: CMTime, hostTime: CMTime, rate: number): this;
}

export namespace AVPlaybackUserInterfacePlaybackPosition {
	/** The initializer token objects AVPlaybackUserInterfacePlaybackPosition answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { position: CMTime; hostTime: CMTime; rate: number; };
}

/**
 * @since 27.0
 */
export const enum AVPlaybackUserInterfacePlaybackState {

	Normal = 0,

	Scanning = 1,

	Scrubbing = 2
}

/**
 * @since 27.0
 */
export const enum AVPlaybackUserInterfaceSeekCapabilities {

	None = 0,

	ScanForward = 1,

	ScanBackward = 2,

	Seek = 4
}

/**
 * @since 27.0
 */
export interface AVPlaybackUserInterfaceTimeControllable extends NSObjectProtocol {

	currentSegment: AVPlaybackUserInterfaceTimelineSegment;

	playbackPosition: AVPlaybackUserInterfacePlaybackPosition;

	seekableTimeRanges: NSArray<NSValue> | null;

	segments: NSArray<AVPlaybackUserInterfaceTimelineSegment>;

	timeRange: CMTimeRange;

	seekToPositionTolerance(position: CMTime, tolerance: CMTime): void;
}
export var AVPlaybackUserInterfaceTimeControllable: {

	prototype: AVPlaybackUserInterfaceTimeControllable;
};

/**
 * @since 27.0
 */
export class AVPlaybackUserInterfaceTimelineSegment extends NSObject implements NSCopying, NSSecureCoding {

	readonly identifier: string | null;

	readonly marked: boolean;

	readonly requiresLinearPlayback: boolean;

	readonly segmentType: AVPlaybackUserInterfaceTimelineSegmentType;

	readonly timeRange: CMTimeRange;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { timeRange: CMTimeRange; segmentType: AVPlaybackUserInterfaceTimelineSegmentType; marked: boolean; requiresLinearPlayback: boolean; identifier: string | null; });

	constructor(args: interop.Args<{}, AVPlaybackUserInterfaceTimelineSegment.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTimeRangeSegmentTypeMarkedRequiresLinearPlaybackIdentifier(timeRange: CMTimeRange, segmentType: AVPlaybackUserInterfaceTimelineSegmentType, marked: boolean, requiresLinearPlayback: boolean, identifier: string | null): this;
}

export namespace AVPlaybackUserInterfaceTimelineSegment {
	/** The initializer token objects AVPlaybackUserInterfaceTimelineSegment answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { timeRange: CMTimeRange; segmentType: AVPlaybackUserInterfaceTimelineSegmentType; marked: boolean; requiresLinearPlayback: boolean; identifier: string | null; };
}

/**
 * @since 27.0
 */
export const enum AVPlaybackUserInterfaceTimelineSegmentType {

	Primary = 0,

	Advertisement = 1,

	Bonus = 2,

	Credits = 3,

	Intro = 4,

	Recap = 5,

	Trailer = 6,

	Other = 7
}

/**
 * @since 27.0
 */
export interface AVPlaybackUserInterfaceVolumeControllable extends NSObjectProtocol {

	hasAudio: boolean;

	muted: boolean;

	volume: number;
}
export var AVPlaybackUserInterfaceVolumeControllable: {

	prototype: AVPlaybackUserInterfaceVolumeControllable;
};

/**
 * @since 8.0
 */
export class AVPlayerViewController extends UIViewController {

	/**
	 * @since 9.0
	 */
	allowsPictureInPicturePlayback: boolean;

	/**
	 * @since 16.0
	 */
	allowsVideoFrameAnalysis: boolean;

	/**
	 * @since 14.2
	 */
	canStartPictureInPictureAutomaticallyFromInline: boolean;

	readonly contentOverlayView: UIView | null;

	/**
	 * @since 9.0
	 */
	delegate: AVPlayerViewControllerDelegate | null;

	/**
	 * @since 11.0
	 */
	entersFullScreenWhenPlaybackBegins: boolean;

	/**
	 * @since 11.0
	 */
	exitsFullScreenWhenPlaybackEnds: boolean;

	/**
	 * @since 9.0
	 */
	pixelBufferAttributes: NSDictionary<string, any> | null;

	player: AVPlayer | null;

	/**
	 * @since 26.0
	 */
	preferredDisplayDynamicRange: AVDisplayDynamicRange;

	readonly readyForDisplay: boolean;

	/**
	 * @since 11.0
	 */
	requiresLinearPlayback: boolean;

	/**
	 * @since 16.0
	 */
	readonly selectedSpeed: AVPlaybackSpeed | null;

	showsPlaybackControls: boolean;

	/**
	 * @since 13.0
	 */
	showsTimecodes: boolean;

	/**
	 * @since 16.0
	 */
	speeds: NSArray<AVPlaybackSpeed>;

	/**
	 * @since 17.0
	 */
	readonly toggleLookupAction: UIAction;

	/**
	 * @since 10.0
	 */
	updatesNowPlayingInfoCenter: boolean;

	readonly videoBounds: CGRect;

	/**
	 * @since 17.0
	 */
	videoFrameAnalysisTypes: AVVideoFrameAnalysisType;

	videoGravity: string;

	/**
	 * @since 26.0
	 */
	static readonly mediaCharacteristicsForSupportedCustomMediaSelectionSchemes: NSArray<string>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, AVPlayerViewController.Initializers>);

	/**
	 * @since 16.0
	 */
	selectSpeed(speed: AVPlaybackSpeed): void;
}

export namespace AVPlayerViewController {
	/** The initializer token objects AVPlayerViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 9.0
 */
export interface AVPlayerViewControllerDelegate extends NSObjectProtocol {

	/**
	 * @since 16.0
	 */
	playerViewControllerDidPresentInterstitialTimeRange?(playerViewController: AVPlayerViewController, interstitial: AVInterstitialTimeRange): void;

	/**
	 * @since 9.0
	 */
	playerViewControllerDidStartPictureInPicture?(playerViewController: AVPlayerViewController): void;

	/**
	 * @since 9.0
	 */
	playerViewControllerDidStopPictureInPicture?(playerViewController: AVPlayerViewController): void;

	/**
	 * @since 9.0
	 */
	playerViewControllerFailedToStartPictureInPictureWithError?(playerViewController: AVPlayerViewController, error: NSError): void;

	/**
	 * @since 15.0
	 */
	playerViewControllerRestoreUserInterfaceForFullScreenExitWithCompletionHandler?(playerViewController: AVPlayerViewController, completionHandler: (p1: boolean) => void): void;

	/**
	 * @since 9.0
	 */
	playerViewControllerRestoreUserInterfaceForPictureInPictureStopWithCompletionHandler?(playerViewController: AVPlayerViewController, completionHandler: (p1: boolean) => void): void;

	/**
	 * @since 9.0
	 */
	playerViewControllerShouldAutomaticallyDismissAtPictureInPictureStart?(playerViewController: AVPlayerViewController): boolean;

	/**
	 * @since 12.0
	 */
	playerViewControllerWillBeginFullScreenPresentationWithAnimationCoordinator?(playerViewController: AVPlayerViewController, coordinator: UIViewControllerTransitionCoordinator): void;

	/**
	 * @since 12.0
	 */
	playerViewControllerWillEndFullScreenPresentationWithAnimationCoordinator?(playerViewController: AVPlayerViewController, coordinator: UIViewControllerTransitionCoordinator): void;

	/**
	 * @since 16.0
	 */
	playerViewControllerWillPresentInterstitialTimeRange?(playerViewController: AVPlayerViewController, interstitial: AVInterstitialTimeRange): void;

	/**
	 * @since 9.0
	 */
	playerViewControllerWillStartPictureInPicture?(playerViewController: AVPlayerViewController): void;

	/**
	 * @since 9.0
	 */
	playerViewControllerWillStopPictureInPicture?(playerViewController: AVPlayerViewController): void;
}
export var AVPlayerViewControllerDelegate: {

	prototype: AVPlayerViewControllerDelegate;
};

/**
 * @since 11.0
 */
export class AVRoutePickerView extends UIView {

	static appearance(): AVRoutePickerView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): AVRoutePickerView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): AVRoutePickerView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): AVRoutePickerView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): AVRoutePickerView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): AVRoutePickerView; // inherited from UIAppearance

	/**
	 * @since 11.0
	 */
	activeTintColor: UIColor;

	/**
	 * @since 16.0
	 */
	customRoutingController: AVCustomRoutingController | null;

	delegate: AVRoutePickerViewDelegate | null;

	/**
	 * @since 13.0
	 */
	prioritizesVideoDevices: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, AVRoutePickerView.Initializers>);
}

export namespace AVRoutePickerView {
	/** The initializer token objects AVRoutePickerView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 11.0
 */
export interface AVRoutePickerViewDelegate extends NSObjectProtocol {

	routePickerViewDidEndPresentingRoutes?(routePickerView: AVRoutePickerView): void;

	routePickerViewWillBeginPresentingRoutes?(routePickerView: AVRoutePickerView): void;
}
export var AVRoutePickerViewDelegate: {

	prototype: AVRoutePickerViewDelegate;
};

/**
 * @since 17.0
 */
export const enum AVVideoFrameAnalysisType {

	None = 0,

	Default = 1,

	Text = 2,

	Subject = 4,

	VisualSearch = 8,

	MachineReadableCode = 16
}
}

declare module "ns:native/ios/AVFAudio" {
import type * as interop from "ns:interop";
import { AVAudioSessionRouteSelection } from "ns:native/ios/AVKit";

export interface AVAudioSession {

	prepareRouteSelectionForPlaybackWithCompletionHandler(completionHandler: (p1: boolean, p2: AVAudioSessionRouteSelection) => void): void;
}
}

declare module "ns:native/ios/AVFoundation" {
import type * as interop from "ns:interop";
import { AVInterstitialTimeRange } from "ns:native/ios/AVKit";
import { NSArray } from "ns:native/ios/Foundation";

export interface AVPlayerItem {

	/**
	 * @since 12.2
	 */
	externalMetadata: NSArray<AVMetadataItem>;

	/**
	 * @since 16.0
	 */
	readonly interstitialTimeRanges: NSArray<AVInterstitialTimeRange>;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AVKit": typeof import("ns:native/ios/AVKit");
	}
}

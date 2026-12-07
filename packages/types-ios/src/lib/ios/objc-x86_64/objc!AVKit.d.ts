
/**
 * @since 13.0
 */
declare const enum AVAudioSessionRouteSelection {

	None = 0,

	Local = 1,

	External = 2
}

/**
 * @since 27.1
 */
declare class AVCaptureDeviceDescriptor extends NSObject {

	static alloc(): AVCaptureDeviceDescriptor; // inherited from NSObject

	static new(): AVCaptureDeviceDescriptor; // inherited from NSObject

	readonly deviceType: string;

	readonly localizedName: string;

	readonly mediaTypes: NSSet<string>;

	readonly position: AVCaptureDevicePosition;

	readonly uniqueID: string;
}

/**
 * @since 27.1
 */
declare class AVCaptureDeviceDirectionCoordinator extends NSObject {

	static alloc(): AVCaptureDeviceDirectionCoordinator; // inherited from NSObject

	static new(): AVCaptureDeviceDirectionCoordinator; // inherited from NSObject

	readonly deviceDirections: AVCaptureDeviceDirectionMap;

	constructor(o: { view: UIView; deviceTypes: NSArray<string> | string[]; changeHandler: (p1: AVCaptureDeviceDirectionMap) => void | null; });

	initWithViewDeviceTypesChangeHandler(view: UIView, deviceTypes: NSArray<string> | string[], changeHandler: (p1: AVCaptureDeviceDirectionMap) => void | null): this;
}

/**
 * @since 27.1
 */
declare class AVCaptureDeviceDirectionMap extends NSObject {

	static alloc(): AVCaptureDeviceDirectionMap; // inherited from NSObject

	static new(): AVCaptureDeviceDirectionMap; // inherited from NSObject

	readonly backwardFacingDeviceDescriptors: NSArray<AVCaptureDeviceDescriptor>;

	readonly forwardFacingDeviceDescriptors: NSArray<AVCaptureDeviceDescriptor>;
}

/**
 * @since 17.2
 */
declare class AVCaptureEvent extends NSObject {

	static alloc(): AVCaptureEvent; // inherited from NSObject

	static new(): AVCaptureEvent; // inherited from NSObject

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

/**
 * @since 17.2
 */
declare class AVCaptureEventInteraction extends NSObject implements UIInteraction {

	static alloc(): AVCaptureEventInteraction; // inherited from NSObject

	static new(): AVCaptureEventInteraction; // inherited from NSObject

	enabled: boolean;

	/**
	 * @since 26.0
	 */
	static defaultCaptureSoundDisabled: boolean;

	readonly debugDescription: string; // inherited from NSObjectProtocol

	readonly description: string; // inherited from NSObjectProtocol

	readonly hash: number; // inherited from NSObjectProtocol

	readonly isProxy: boolean; // inherited from NSObjectProtocol

	readonly superclass: typeof NSObject; // inherited from NSObjectProtocol

	readonly view: UIView | null; // inherited from UIInteraction

	readonly  // inherited from NSObjectProtocol

	constructor(o: { eventHandler: (p1: AVCaptureEvent) => void; });

	constructor(o: { primaryEventHandler: (p1: AVCaptureEvent) => void; secondaryEventHandler: (p1: AVCaptureEvent) => void; });

	class(): typeof NSObject;

	conformsToProtocol(aProtocol: any /* Protocol */): boolean;

	didMoveToView(view: UIView | null): void;

	initWithEventHandler(handler: (p1: AVCaptureEvent) => void): this;

	initWithPrimaryEventHandlerSecondaryEventHandler(primaryHandler: (p1: AVCaptureEvent) => void, secondaryHandler: (p1: AVCaptureEvent) => void): this;

	isEqual(object: any): boolean;

	isKindOfClass(aClass: typeof NSObject): boolean;

	isMemberOfClass(aClass: typeof NSObject): boolean;

	performSelector(aSelector: string): any;

	performSelectorWithObject(aSelector: string, object: any): any;

	performSelectorWithObjectWithObject(aSelector: string, object1: any, object2: any): any;

	respondsToSelector(aSelector: string): boolean;

	retainCount(): number;

	self(): this;

	willMoveToView(view: UIView | null): void;
}

/**
 * @since 17.2
 */
declare const enum AVCaptureEventPhase {

	Began = 0,

	Ended = 1,

	Cancelled = 2
}

/**
 * @since 26.0
 */
declare class AVCaptureEventSound extends NSObject {

	static alloc(): AVCaptureEventSound; // inherited from NSObject

	static new(): AVCaptureEventSound; // inherited from NSObject

	static readonly beginVideoRecordingSound: AVCaptureEventSound;

	static readonly cameraShutterSound: AVCaptureEventSound;

	static readonly endVideoRecordingSound: AVCaptureEventSound;

	constructor(o: { URL: NSURL; });

	initWithURLError(url: NSURL, error?: interop.Reference<NSError>): this;
}

/**
 * @since 26.0
 */
declare const enum AVDisplayDynamicRange {

	Automatic = 0,

	Standard = 1,

	ConstrainedHigh = 2,

	High = 3
}

/**
 * @since 26.0
 */
declare class AVInputPickerInteraction extends NSObject implements UIInteraction {

	static alloc(): AVInputPickerInteraction; // inherited from NSObject

	static new(): AVInputPickerInteraction; // inherited from NSObject

	audioSession: AVAudioSession;

	delegate: AVInputPickerInteractionDelegate | null;

	readonly presented: boolean;

	readonly debugDescription: string; // inherited from NSObjectProtocol

	readonly description: string; // inherited from NSObjectProtocol

	readonly hash: number; // inherited from NSObjectProtocol

	readonly isProxy: boolean; // inherited from NSObjectProtocol

	readonly superclass: typeof NSObject; // inherited from NSObjectProtocol

	readonly view: UIView | null; // inherited from UIInteraction

	readonly  // inherited from NSObjectProtocol

	constructor(o: { audioSession: AVAudioSession | null; });

	class(): typeof NSObject;

	conformsToProtocol(aProtocol: any /* Protocol */): boolean;

	didMoveToView(view: UIView | null): void;

	dismiss(): void;

	initWithAudioSession(audioSession: AVAudioSession | null): this;

	isEqual(object: any): boolean;

	isKindOfClass(aClass: typeof NSObject): boolean;

	isMemberOfClass(aClass: typeof NSObject): boolean;

	performSelector(aSelector: string): any;

	performSelectorWithObject(aSelector: string, object: any): any;

	performSelectorWithObjectWithObject(aSelector: string, object1: any, object2: any): any;

	present(): void;

	respondsToSelector(aSelector: string): boolean;

	retainCount(): number;

	self(): this;

	willMoveToView(view: UIView | null): void;
}

/**
 * @since 26.0
 */
interface AVInputPickerInteractionDelegate extends NSObjectProtocol {

	inputPickerInteractionDidEndDismissing?(inputPickerInteraction: AVInputPickerInteraction): void;

	inputPickerInteractionDidEndPresenting?(inputPickerInteraction: AVInputPickerInteraction): void;

	inputPickerInteractionWillBeginDismissing?(inputPickerInteraction: AVInputPickerInteraction): void;

	inputPickerInteractionWillBeginPresenting?(inputPickerInteraction: AVInputPickerInteraction): void;
}
declare var AVInputPickerInteractionDelegate: {

	prototype: AVInputPickerInteractionDelegate;
};

/**
 * @since 16.0
 */
declare class AVInterstitialTimeRange extends NSObject implements NSCopying, NSSecureCoding {

	static alloc(): AVInterstitialTimeRange; // inherited from NSObject

	static new(): AVInterstitialTimeRange; // inherited from NSObject

	readonly timeRange: CMTimeRange;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

/**
 * @since 9.0
 */
declare const enum AVKitError {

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
declare var AVKitErrorDomain: string;

/**
 * @since 26.4
 */
declare const enum AVLegibleMediaOptionsMenuContents {

	Legible = 1,

	CaptionAppearance = 2,

	All = 3
}

/**
 * @since 26.4
 */
declare class AVLegibleMediaOptionsMenuController extends NSObject {

	static alloc(): AVLegibleMediaOptionsMenuController; // inherited from NSObject

	static new(): AVLegibleMediaOptionsMenuController; // inherited from NSObject

	delegate: AVLegibleMediaOptionsMenuControllerDelegate | null;

	readonly menuState: AVLegibleMediaOptionsMenuState;

	player: AVPlayer;

	constructor(o: { player: AVPlayer | null; });

	initWithPlayer(player: AVPlayer | null): this;

	menuWithContents(contents: AVLegibleMediaOptionsMenuContents): UIMenu | null;
}

/**
 * @since 26.4
 */
interface AVLegibleMediaOptionsMenuControllerDelegate extends NSObjectProtocol {

	legibleMenuControllerDidChangeMenuState?(menuController: AVLegibleMediaOptionsMenuController, state: AVLegibleMediaOptionsMenuState): void;

	legibleMenuControllerDidRequestCaptionPreviewForProfileID?(menuController: AVLegibleMediaOptionsMenuController, profileID: string): void;

	legibleMenuControllerDidRequestStoppingSubtitleCaptionPreview?(menuController: AVLegibleMediaOptionsMenuController): void;
}
declare var AVLegibleMediaOptionsMenuControllerDelegate: {

	prototype: AVLegibleMediaOptionsMenuControllerDelegate;
};

interface AVLegibleMediaOptionsMenuState {
	enabled: boolean;
	reason: AVLegibleMediaOptionsMenuStateChangeReason;
}
declare var AVLegibleMediaOptionsMenuState: interop.StructType<AVLegibleMediaOptionsMenuState>;

/**
 * @since 26.4
 */
declare const enum AVLegibleMediaOptionsMenuStateChangeReason {

	None = 0,

	LanguageMismatch = 1
}

/**
 * @since 9.0
 */
declare class AVPictureInPictureController extends NSObject {

	static alloc(): AVPictureInPictureController; // inherited from NSObject

	static isPictureInPictureSupported(): boolean;

	static new(): AVPictureInPictureController; // inherited from NSObject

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

	/**
	 * @since 15.0
	 */
	constructor(o: { contentSource: AVPictureInPictureControllerContentSource; });

	constructor(o: { playerLayer: AVPlayerLayer; });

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

/**
 * @since 15.0
 */
declare class AVPictureInPictureControllerContentSource extends NSObject {

	static alloc(): AVPictureInPictureControllerContentSource; // inherited from NSObject

	static new(): AVPictureInPictureControllerContentSource; // inherited from NSObject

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

	/**
	 * @since 15.0
	 */
	initWithActiveVideoCallSourceViewContentViewController(sourceView: UIView, contentViewController: AVPictureInPictureVideoCallViewController): this;

	initWithPlayerLayer(playerLayer: AVPlayerLayer): this;

	initWithSampleBufferDisplayLayerPlaybackDelegate(sampleBufferDisplayLayer: AVSampleBufferDisplayLayer, playbackDelegate: AVPictureInPictureSampleBufferPlaybackDelegate): this;
}

/**
 * @since 9.0
 */
interface AVPictureInPictureControllerDelegate extends NSObjectProtocol {

	pictureInPictureControllerDidStartPictureInPicture?(pictureInPictureController: AVPictureInPictureController): void;

	pictureInPictureControllerDidStopPictureInPicture?(pictureInPictureController: AVPictureInPictureController): void;

	pictureInPictureControllerFailedToStartPictureInPictureWithError?(pictureInPictureController: AVPictureInPictureController, error: NSError): void;

	pictureInPictureControllerRestoreUserInterfaceForPictureInPictureStopWithCompletionHandler?(pictureInPictureController: AVPictureInPictureController, completionHandler: (p1: boolean) => void): void;

	pictureInPictureControllerWillStartPictureInPicture?(pictureInPictureController: AVPictureInPictureController): void;

	pictureInPictureControllerWillStopPictureInPicture?(pictureInPictureController: AVPictureInPictureController): void;
}
declare var AVPictureInPictureControllerDelegate: {

	prototype: AVPictureInPictureControllerDelegate;
};

/**
 * @since 15.0
 */
interface AVPictureInPictureSampleBufferPlaybackDelegate extends NSObjectProtocol {

	pictureInPictureControllerDidTransitionToRenderSize(pictureInPictureController: AVPictureInPictureController, newRenderSize: CMVideoDimensions): void;

	pictureInPictureControllerIsPlaybackPaused(pictureInPictureController: AVPictureInPictureController): boolean;

	pictureInPictureControllerSetPlaying(pictureInPictureController: AVPictureInPictureController, playing: boolean): void;

	pictureInPictureControllerShouldProhibitBackgroundAudioPlayback?(pictureInPictureController: AVPictureInPictureController): boolean;

	pictureInPictureControllerSkipByIntervalCompletionHandler(pictureInPictureController: AVPictureInPictureController, skipInterval: CMTime, completionHandler: () => void): void;

	pictureInPictureControllerTimeRangeForPlayback(pictureInPictureController: AVPictureInPictureController): CMTimeRange;
}
declare var AVPictureInPictureSampleBufferPlaybackDelegate: {

	prototype: AVPictureInPictureSampleBufferPlaybackDelegate;
};

/**
 * @since 15.0
 */
declare class AVPictureInPictureVideoCallViewController extends UIViewController {

	static alloc(): AVPictureInPictureVideoCallViewController; // inherited from NSObject

	static new(): AVPictureInPictureVideoCallViewController; // inherited from NSObject
}

/**
 * @since 16.0
 */
declare class AVPlaybackSpeed extends NSObject {

	static alloc(): AVPlaybackSpeed; // inherited from NSObject

	static new(): AVPlaybackSpeed; // inherited from NSObject

	readonly localizedName: string;

	readonly localizedNumericName: string;

	readonly rate: number;

	static readonly systemDefaultSpeeds: NSArray<AVPlaybackSpeed>;

	constructor(o: { rate: number; localizedName: string; });

	initWithRateLocalizedName(rate: number, localizedName: string): this;
}

/**
 * @since 27.0
 */
declare class AVPlaybackUserInterfaceContentArtwork extends NSObject implements NSCopying, NSSecureCoding {

	static alloc(): AVPlaybackUserInterfaceContentArtwork; // inherited from NSObject

	static artworkWithURLContentTypeSize(url: NSURL, type: UTType, size: CGSize): AVPlaybackUserInterfaceContentURLArtwork;

	static new(): AVPlaybackUserInterfaceContentArtwork; // inherited from NSObject

	readonly size: CGSize;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

/**
 * @since 27.0
 */
declare class AVPlaybackUserInterfaceContentMetadata extends NSObject implements NSCopying, NSSecureCoding {

	static alloc(): AVPlaybackUserInterfaceContentMetadata; // inherited from NSObject

	static new(): AVPlaybackUserInterfaceContentMetadata; // inherited from NSObject

	readonly artworkRepresentations: NSArray<AVPlaybackUserInterfaceContentArtwork>;

	readonly subtitle: string | null;

	readonly title: string | null;

	readonly videoProperties: AVPlaybackUserInterfaceContentVideoProperties | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { template: AVPlaybackUserInterfaceContentMetadataTemplate | null; });

	constructor(o: { videoProperties: AVPlaybackUserInterfaceContentVideoProperties | null; title: string | null; subtitle: string | null; artworkRepresentations: NSArray<AVPlaybackUserInterfaceContentArtwork> | AVPlaybackUserInterfaceContentArtwork[]; });

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTemplate(metadataTemplate: AVPlaybackUserInterfaceContentMetadataTemplate | null): this;

	initWithVideoPropertiesTitleSubtitleArtworkRepresentations(videoProperties: AVPlaybackUserInterfaceContentVideoProperties | null, title: string | null, subtitle: string | null, artworkRepresentations: NSArray<AVPlaybackUserInterfaceContentArtwork> | AVPlaybackUserInterfaceContentArtwork[]): this;
}

/**
 * @since 27.0
 */
declare class AVPlaybackUserInterfaceContentMetadataTemplate extends NSObject implements NSCopying, NSSecureCoding {

	static alloc(): AVPlaybackUserInterfaceContentMetadataTemplate; // inherited from NSObject

	static new(): AVPlaybackUserInterfaceContentMetadataTemplate; // inherited from NSObject

	artworkRepresentations: NSArray<AVPlaybackUserInterfaceContentArtwork>;

	subtitle: string | null;

	title: string | null;

	videoProperties: AVPlaybackUserInterfaceContentVideoProperties | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

/**
 * @since 27.0
 */
declare class AVPlaybackUserInterfaceContentURLArtwork extends AVPlaybackUserInterfaceContentArtwork {

	static alloc(): AVPlaybackUserInterfaceContentURLArtwork; // inherited from NSObject

	static new(): AVPlaybackUserInterfaceContentURLArtwork; // inherited from NSObject

	readonly contentType: UTType;

	readonly url: NSURL;
}

/**
 * @since 27.0
 */
declare class AVPlaybackUserInterfaceContentVideoProperties extends NSObject implements NSCopying, NSSecureCoding {

	static alloc(): AVPlaybackUserInterfaceContentVideoProperties; // inherited from NSObject

	static new(): AVPlaybackUserInterfaceContentVideoProperties; // inherited from NSObject

	readonly presentationSize: CGSize;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { presentationSize: CGSize; });

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithPresentationSize(presentationSize: CGSize): this;
}

/**
 * @since 27.0
 */
interface AVPlaybackUserInterfaceControllable extends AVPlaybackUserInterfaceMediaSelectionControllable, AVPlaybackUserInterfaceMetadataProviding, AVPlaybackUserInterfacePlaybackControllable, AVPlaybackUserInterfaceTimeControllable, AVPlaybackUserInterfaceVolumeControllable {
}
declare var AVPlaybackUserInterfaceControllable: {

	prototype: AVPlaybackUserInterfaceControllable;
};

/**
 * @since 27.0
 */
interface AVPlaybackUserInterfaceMediaSelectionControllable extends NSObjectProtocol {

	audioDescriptionOptions: NSArray<AVPlaybackUserInterfaceMediaSelectionOption>;

	audioOptions: NSArray<AVPlaybackUserInterfaceMediaSelectionOption>;

	currentAudioDescriptionOption: AVPlaybackUserInterfaceMediaSelectionOption | null;

	currentAudioOption: AVPlaybackUserInterfaceMediaSelectionOption | null;

	currentLegibleOption: AVPlaybackUserInterfaceMediaSelectionOption | null;

	legibleOptions: NSArray<AVPlaybackUserInterfaceMediaSelectionOption>;
}
declare var AVPlaybackUserInterfaceMediaSelectionControllable: {

	prototype: AVPlaybackUserInterfaceMediaSelectionControllable;
};

/**
 * @since 27.0
 */
declare class AVPlaybackUserInterfaceMediaSelectionOption extends NSObject implements NSCopying, NSSecureCoding {

	static alloc(): AVPlaybackUserInterfaceMediaSelectionOption; // inherited from NSObject

	static new(): AVPlaybackUserInterfaceMediaSelectionOption; // inherited from NSObject

	readonly displayName: string;

	readonly extendedLanguageTag: string | null;

	readonly identifier: string;

	readonly mediaCharacteristics: NSArray<string>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { displayName: string; identifier: string; extendedLanguageTag: string | null; mediaCharacteristics: NSArray<string> | string[]; });

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithDisplayNameIdentifierExtendedLanguageTagMediaCharacteristics(displayName: string, identifier: string, extendedLanguageTag: string | null, mediaCharacteristics: NSArray<string> | string[]): this;
}

/**
 * @since 27.0
 */
interface AVPlaybackUserInterfaceMetadataProviding extends NSObjectProtocol {

	metadata: AVPlaybackUserInterfaceContentMetadata;
}
declare var AVPlaybackUserInterfaceMetadataProviding: {

	prototype: AVPlaybackUserInterfaceMetadataProviding;
};

/**
 * @since 27.0
 */
interface AVPlaybackUserInterfacePlaybackControllable extends NSObjectProtocol {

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
declare var AVPlaybackUserInterfacePlaybackControllable: {

	prototype: AVPlaybackUserInterfacePlaybackControllable;
};

/**
 * @since 27.0
 */
declare class AVPlaybackUserInterfacePlaybackPosition extends NSObject implements NSCopying, NSSecureCoding {

	static alloc(): AVPlaybackUserInterfacePlaybackPosition; // inherited from NSObject

	static new(): AVPlaybackUserInterfacePlaybackPosition; // inherited from NSObject

	readonly hostTime: CMTime;

	readonly position: CMTime;

	readonly rate: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { position: CMTime; hostTime: CMTime; rate: number; });

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithPositionHostTimeRate(position: CMTime, hostTime: CMTime, rate: number): this;
}

/**
 * @since 27.0
 */
declare const enum AVPlaybackUserInterfacePlaybackState {

	Normal = 0,

	Scanning = 1,

	Scrubbing = 2
}

/**
 * @since 27.0
 */
declare const enum AVPlaybackUserInterfaceSeekCapabilities {

	None = 0,

	ScanForward = 1,

	ScanBackward = 2,

	Seek = 4
}

/**
 * @since 27.0
 */
interface AVPlaybackUserInterfaceTimeControllable extends NSObjectProtocol {

	currentSegment: AVPlaybackUserInterfaceTimelineSegment;

	playbackPosition: AVPlaybackUserInterfacePlaybackPosition;

	seekableTimeRanges: NSArray<NSValue> | null;

	segments: NSArray<AVPlaybackUserInterfaceTimelineSegment>;

	timeRange: CMTimeRange;

	seekToPositionTolerance(position: CMTime, tolerance: CMTime): void;
}
declare var AVPlaybackUserInterfaceTimeControllable: {

	prototype: AVPlaybackUserInterfaceTimeControllable;
};

/**
 * @since 27.0
 */
declare class AVPlaybackUserInterfaceTimelineSegment extends NSObject implements NSCopying, NSSecureCoding {

	static alloc(): AVPlaybackUserInterfaceTimelineSegment; // inherited from NSObject

	static new(): AVPlaybackUserInterfaceTimelineSegment; // inherited from NSObject

	readonly identifier: string | null;

	readonly marked: boolean;

	readonly requiresLinearPlayback: boolean;

	readonly segmentType: AVPlaybackUserInterfaceTimelineSegmentType;

	readonly timeRange: CMTimeRange;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { timeRange: CMTimeRange; segmentType: AVPlaybackUserInterfaceTimelineSegmentType; marked: boolean; requiresLinearPlayback: boolean; identifier: string | null; });

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTimeRangeSegmentTypeMarkedRequiresLinearPlaybackIdentifier(timeRange: CMTimeRange, segmentType: AVPlaybackUserInterfaceTimelineSegmentType, marked: boolean, requiresLinearPlayback: boolean, identifier: string | null): this;
}

/**
 * @since 27.0
 */
declare const enum AVPlaybackUserInterfaceTimelineSegmentType {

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
interface AVPlaybackUserInterfaceVolumeControllable extends NSObjectProtocol {

	hasAudio: boolean;

	muted: boolean;

	volume: number;
}
declare var AVPlaybackUserInterfaceVolumeControllable: {

	prototype: AVPlaybackUserInterfaceVolumeControllable;
};

/**
 * @since 8.0
 */
declare class AVPlayerViewController extends UIViewController {

	static alloc(): AVPlayerViewController; // inherited from NSObject

	static new(): AVPlayerViewController; // inherited from NSObject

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

	/**
	 * @since 16.0
	 */
	selectSpeed(speed: AVPlaybackSpeed): void;
}

/**
 * @since 9.0
 */
interface AVPlayerViewControllerDelegate extends NSObjectProtocol {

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
declare var AVPlayerViewControllerDelegate: {

	prototype: AVPlayerViewControllerDelegate;
};

/**
 * @since 11.0
 */
declare class AVRoutePickerView extends UIView {

	static alloc(): AVRoutePickerView; // inherited from NSObject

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

	static new(): AVRoutePickerView; // inherited from NSObject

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
}

/**
 * @since 11.0
 */
interface AVRoutePickerViewDelegate extends NSObjectProtocol {

	routePickerViewDidEndPresentingRoutes?(routePickerView: AVRoutePickerView): void;

	routePickerViewWillBeginPresentingRoutes?(routePickerView: AVRoutePickerView): void;
}
declare var AVRoutePickerViewDelegate: {

	prototype: AVRoutePickerViewDelegate;
};

/**
 * @since 17.0
 */
declare const enum AVVideoFrameAnalysisType {

	None = 0,

	Default = 1,

	Text = 2,

	Subject = 4,

	VisualSearch = 8,

	MachineReadableCode = 16
}

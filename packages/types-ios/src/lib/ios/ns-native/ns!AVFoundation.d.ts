/// <reference path="./ns!AVFAudio.d.ts" />
/// <reference path="./ns!AVRouting.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreImage.d.ts" />
/// <reference path="./ns!CoreMedia.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ImageIO.d.ts" />
/// <reference path="./ns!MediaToolbox.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!QuartzCore.d.ts" />
/// <reference path="./ns!UniformTypeIdentifiers.d.ts" />
/// <reference path="./ns!VideoToolbox.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!simd.d.ts" />
declare module "ns:native/ios/AVFoundation" {
import type * as interop from "ns:interop";
import { AVRoutingPlaybackParticipant } from "ns:native/ios/AVRouting";
import { CGAffineTransform, CGPoint, CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { CIBarcodeDescriptor, CIContext, CIImage } from "ns:native/ios/CoreImage";
import { CMProjectionType, CMStereoViewComponents, CMTime, CMTimeMapping, CMTimeRange, CMVideoDimensions } from "ns:native/ios/CoreMedia";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSAttributedString, NSBundle, NSCoder, NSComparisonResult, NSCopying, NSData, NSDictionary, NSError, NSFastEnumeration, NSIndexSet, NSItemProviderReading, NSItemProviderRepresentationVisibility, NSItemProviderWriting, NSLocale, NSMutableCopying, NSOperationQueue, NSPredicate, NSPredicateOperatorType, NSProgress, NSRange, NSSecureCoding, NSSet, NSURL, NSURLAuthenticationChallenge, NSURLRequest, NSURLResponse, NSURLSession, NSURLSessionConfiguration, NSURLSessionTask, NSURLSessionTaskDelegate, NSURLSessionTaskMetrics, NSUUID, NSValue } from "ns:native/ios/Foundation";
import { CGImagePropertyOrientation } from "ns:native/ios/ImageIO";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { CALayer } from "ns:native/ios/QuartzCore";
import { UTType } from "ns:native/ios/UniformTypeIdentifiers";
import { VTEncodeInfoFlags } from "ns:native/ios/VideoToolbox";
import { simd_float3x3, simd_float4x3 } from "ns:native/ios/simd";
export * from "ns:native/ios/AVFAudio";
export * from "ns:native/ios/AVRouting";
export * from "ns:native/ios/ImageIO";
export * from "ns:native/ios/MediaToolbox";
export * from "ns:native/ios/QuartzCore";
export * from "ns:native/ios/UniformTypeIdentifiers";
export * from "ns:native/ios/VideoToolbox";
export * from "ns:native/ios/simd";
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
 * @since 11.0
 * @deprecated 27.0
 */
export class AVAggregateAssetDownloadTask extends NSURLSessionTask {

	readonly URLAsset: AVURLAsset;
}

export namespace AVAggregateAssetDownloadTask {
	/** The initializer token objects AVAggregateAssetDownloadTask answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.0
 */
export class AVAsset extends NSObject implements AVAsynchronousKeyValueLoading, NSCopying {

	static assetWithURL(URL: NSURL): AVAsset;

	/**
	 * @since 11.0
	 */
	readonly allMediaSelections: NSArray<AVMediaSelection>;

	/**
	 * @since 4.3
	 */
	readonly availableChapterLocales: NSArray<NSLocale>;

	/**
	 * @since 5.0
	 */
	readonly availableMediaCharacteristicsWithMediaSelectionOptions: NSArray<string>;

	readonly availableMetadataFormats: NSArray<string>;

	/**
	 * @since 9.0
	 */
	readonly canContainFragments: boolean;

	readonly commonMetadata: NSArray<AVMetadataItem>;

	/**
	 * @since 9.0
	 */
	readonly compatibleWithAirPlayVideo: boolean;

	/**
	 * @since 5.0
	 */
	readonly compatibleWithSavedPhotosAlbum: boolean;

	/**
	 * @since 4.3
	 */
	readonly composable: boolean;

	/**
	 * @since 9.0
	 */
	readonly containsFragments: boolean;

	/**
	 * @since 5.0
	 */
	readonly creationDate: AVMetadataItem | null;

	readonly duration: CMTime;

	/**
	 * @since 4.3
	 */
	readonly exportable: boolean;

	/**
	 * @since 4.2
	 */
	readonly hasProtectedContent: boolean;

	readonly lyrics: string | null;

	/**
	 * @since 8.0
	 */
	readonly metadata: NSArray<AVMetadataItem>;

	/**
	 * @since 13.0
	 */
	readonly minimumTimeOffsetFromLive: CMTime;

	/**
	 * @since 4.0
	 * @deprecated 5.0
	 */
	readonly naturalSize: CGSize;

	/**
	 * @since 10.2
	 */
	readonly overallDurationHint: CMTime;

	/**
	 * @since 4.3
	 */
	readonly playable: boolean;

	/**
	 * @since 9.0
	 */
	readonly preferredMediaSelection: AVMediaSelection;

	readonly preferredRate: number;

	readonly preferredTransform: CGAffineTransform;

	readonly preferredVolume: number;

	readonly providesPreciseDurationAndTiming: boolean;

	/**
	 * @since 4.3
	 */
	readonly readable: boolean;

	/**
	 * @since 5.0
	 */
	readonly referenceRestrictions: AVAssetReferenceRestrictions;

	/**
	 * @since 7.0
	 */
	readonly trackGroups: NSArray<AVAssetTrackGroup>;

	readonly tracks: NSArray<AVAssetTrack>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAsset.Initializers>);

	cancelLoading(): void;

	/**
	 * @since 6.0
	 * @deprecated 18.0
	 */
	chapterMetadataGroupsBestMatchingPreferredLanguages(preferredLanguages: NSArray<string> | string[]): NSArray<AVTimedMetadataGroup>;

	/**
	 * @since 4.3
	 * @deprecated 18.0
	 */
	chapterMetadataGroupsWithTitleLocaleContainingItemsWithCommonKeys(locale: NSLocale, commonKeys: NSArray<string> | string[] | null): NSArray<AVTimedMetadataGroup>;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 15.0
	 */
	findUnusedTrackIDWithCompletionHandler(completionHandler: (p1: number, p2: NSError | null) => void): void;

	/**
	 * @since 15.0
	 */
	loadChapterMetadataGroupsBestMatchingPreferredLanguagesCompletionHandler(preferredLanguages: NSArray<string> | string[], completionHandler: (p1: NSArray<AVTimedMetadataGroup> | null, p2: NSError | null) => void): void;

	/**
	 * @since 15.0
	 */
	loadChapterMetadataGroupsWithTitleLocaleContainingItemsWithCommonKeysCompletionHandler(locale: NSLocale, commonKeys: NSArray<string> | string[], completionHandler: (p1: NSArray<AVTimedMetadataGroup> | null, p2: NSError | null) => void): void;

	/**
	 * @since 15.0
	 */
	loadMediaSelectionGroupForMediaCharacteristicCompletionHandler(mediaCharacteristic: string, completionHandler: (p1: AVMediaSelectionGroup, p2: NSError | null) => void): void;

	/**
	 * @since 15.0
	 */
	loadMetadataForFormatCompletionHandler(format: string, completionHandler: (p1: NSArray<AVMetadataItem> | null, p2: NSError | null) => void): void;

	/**
	 * @since 15.0
	 */
	loadTrackWithTrackIDCompletionHandler(trackID: number, completionHandler: (p1: AVAssetTrack, p2: NSError | null) => void): void;

	/**
	 * @since 15.0
	 */
	loadTracksWithMediaCharacteristicCompletionHandler(mediaCharacteristic: string, completionHandler: (p1: NSArray<AVAssetTrack> | null, p2: NSError | null) => void): void;

	/**
	 * @since 15.0
	 */
	loadTracksWithMediaTypeCompletionHandler(mediaType: string, completionHandler: (p1: NSArray<AVAssetTrack> | null, p2: NSError | null) => void): void;

	loadValuesAsynchronouslyForKeysCompletionHandler(keys: NSArray<string> | string[], handler: () => void | null): void;

	/**
	 * @since 5.0
	 * @deprecated 18.0
	 */
	mediaSelectionGroupForMediaCharacteristic(mediaCharacteristic: string): AVMediaSelectionGroup | null;

	/**
	 * @since 4.0
	 * @deprecated 18.0
	 */
	metadataForFormat(format: string): NSArray<AVMetadataItem>;

	statusOfValueForKeyError(key: string, error?: interop.Reference<NSError>): AVKeyValueStatus;

	/**
	 * @since 4.0
	 * @deprecated 18.0
	 */
	trackWithTrackID(trackID: number): AVAssetTrack | null;

	/**
	 * @since 4.0
	 * @deprecated 18.0
	 */
	tracksWithMediaCharacteristic(mediaCharacteristic: string): NSArray<AVAssetTrack>;

	/**
	 * @since 4.0
	 * @deprecated 18.0
	 */
	tracksWithMediaType(mediaType: string): NSArray<AVAssetTrack>;

	/**
	 * @since 4.0
	 * @deprecated 18.0
	 */
	unusedTrackID(): number;
}

export namespace AVAsset {
	/** The initializer token objects AVAsset answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class AVAssetCache extends NSObject {

	readonly playableOffline: boolean;

	/**
	 * @since 26.0
	 */
	mediaPresentationLanguagesForMediaSelectionGroup(mediaSelectionGroup: AVMediaSelectionGroup): NSArray<string>;

	/**
	 * @since 26.0
	 */
	mediaPresentationSettingsForMediaSelectionGroup(mediaSelectionGroup: AVMediaSelectionGroup): NSDictionary<AVMediaPresentationSelector, NSArray<AVMediaPresentationSetting>>;

	mediaSelectionOptionsInMediaSelectionGroup(mediaSelectionGroup: AVMediaSelectionGroup): NSArray<AVMediaSelectionOption>;
}

export namespace AVAssetCache {
	/** The initializer token objects AVAssetCache answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 9.0
 */
export var AVAssetChapterMetadataGroupsDidChangeNotification: string;

/**
 * @since 12.0
 */
export var AVAssetContainsFragmentsDidChangeNotification: string;

/**
 * @since 15.0
 */
export class AVAssetDownloadConfiguration extends NSObject {

	static downloadConfigurationWithAssetTitle(asset: AVURLAsset, title: string): AVAssetDownloadConfiguration;

	artworkData: NSData | null;

	auxiliaryContentConfigurations: NSArray<AVAssetDownloadContentConfiguration>;

	/**
	 * @since 18.0
	 */
	downloadsInterstitialAssets: boolean;

	optimizesAuxiliaryContentConfigurations: boolean;

	readonly primaryContentConfiguration: AVAssetDownloadContentConfiguration;

	/**
	 * @since 18.4
	 */
	setInterstitialMediaSelectionCriteriaForMediaCharacteristic(criteria: NSArray<AVPlayerMediaSelectionCriteria> | AVPlayerMediaSelectionCriteria[], mediaCharacteristic: string): void;
}

export namespace AVAssetDownloadConfiguration {
	/** The initializer token objects AVAssetDownloadConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class AVAssetDownloadContentConfiguration extends NSObject implements NSCopying {

	mediaSelections: NSArray<AVMediaSelection>;

	variantQualifiers: NSArray<AVAssetVariantQualifier>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAssetDownloadContentConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVAssetDownloadContentConfiguration {
	/** The initializer token objects AVAssetDownloadContentConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export interface AVAssetDownloadDelegate extends NSURLSessionTaskDelegate {

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	URLSessionAggregateAssetDownloadTaskDidCompleteForMediaSelection?(session: NSURLSession, aggregateAssetDownloadTask: AVAggregateAssetDownloadTask, mediaSelection: AVMediaSelection): void;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	URLSessionAggregateAssetDownloadTaskDidLoadTimeRangeTotalTimeRangesLoadedTimeRangeExpectedToLoadForMediaSelection?(session: NSURLSession, aggregateAssetDownloadTask: AVAggregateAssetDownloadTask, timeRange: CMTimeRange, loadedTimeRanges: NSArray<NSValue> | NSValue[], timeRangeExpectedToLoad: CMTimeRange, mediaSelection: AVMediaSelection): void;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	URLSessionAggregateAssetDownloadTaskWillDownloadToURL?(session: NSURLSession, aggregateAssetDownloadTask: AVAggregateAssetDownloadTask, location: NSURL): void;

	/**
	 * @since 10.0
	 * @deprecated 27.0
	 */
	URLSessionAssetDownloadTaskDidFinishDownloadingToURL?(session: NSURLSession, assetDownloadTask: AVAssetDownloadTask, location: NSURL): void;

	/**
	 * @since 9.0
	 * @deprecated 27.0
	 */
	URLSessionAssetDownloadTaskDidLoadTimeRangeTotalTimeRangesLoadedTimeRangeExpectedToLoad?(session: NSURLSession, assetDownloadTask: AVAssetDownloadTask, timeRange: CMTimeRange, loadedTimeRanges: NSArray<NSValue> | NSValue[], timeRangeExpectedToLoad: CMTimeRange): void;

	/**
	 * @since 26.0
	 */
	URLSessionAssetDownloadTaskDidReceiveMetricEvent?(session: NSURLSession, assetDownloadTask: AVAssetDownloadTask, metricEvent: AVMetricEvent): void;

	/**
	 * @since 9.0
	 */
	URLSessionAssetDownloadTaskDidResolveMediaSelection?(session: NSURLSession, assetDownloadTask: AVAssetDownloadTask, resolvedMediaSelection: AVMediaSelection): void;

	/**
	 * @since 18.0
	 */
	URLSessionAssetDownloadTaskWillDownloadToURL?(session: NSURLSession, assetDownloadTask: AVAssetDownloadTask, location: NSURL): void;

	/**
	 * @since 15.0
	 */
	URLSessionAssetDownloadTaskWillDownloadVariants?(session: NSURLSession, assetDownloadTask: AVAssetDownloadTask, variants: NSArray<AVAssetVariant> | AVAssetVariant[]): void;
}
export var AVAssetDownloadDelegate: {

	prototype: AVAssetDownloadDelegate;
};

/**
 * @since 11.0
 */
export class AVAssetDownloadStorageManagementPolicy extends NSObject implements NSCopying, NSMutableCopying {

	readonly expirationDate: Date;

	readonly priority: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAssetDownloadStorageManagementPolicy.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVAssetDownloadStorageManagementPolicy {
	/** The initializer token objects AVAssetDownloadStorageManagementPolicy answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class AVAssetDownloadStorageManager extends NSObject {

	static sharedDownloadStorageManager(): AVAssetDownloadStorageManager;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAssetDownloadStorageManager.Initializers>);

	setStorageManagementPolicyForURL(storageManagementPolicy: AVAssetDownloadStorageManagementPolicy, downloadStorageURL: NSURL): void;

	storageManagementPolicyForURL(downloadStorageURL: NSURL): AVAssetDownloadStorageManagementPolicy | null;
}

export namespace AVAssetDownloadStorageManager {
	/** The initializer token objects AVAssetDownloadStorageManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class AVAssetDownloadTask extends NSURLSessionTask {

	readonly URLAsset: AVURLAsset;

	/**
	 * @since 9.0
	 * @deprecated 10.0
	 */
	readonly destinationURL: NSURL;

	/**
	 * @since 9.0
	 * @deprecated 27.0
	 */
	readonly loadedTimeRanges: NSArray<NSValue>;

	/**
	 * @since 9.0
	 * @deprecated 27.0
	 */
	readonly options: NSDictionary<string, any> | null;
}

export namespace AVAssetDownloadTask {
	/** The initializer token objects AVAssetDownloadTask answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 9.0
 * @deprecated 27.0
 */
export var AVAssetDownloadTaskMediaSelectionKey: string;

/**
 * @since 13.0
 * @deprecated 27.0
 */
export var AVAssetDownloadTaskMediaSelectionPrefersMultichannelKey: string;

/**
 * @since 9.0
 * @deprecated 27.0
 */
export var AVAssetDownloadTaskMinimumRequiredMediaBitrateKey: string;

/**
 * @since 14.0
 * @deprecated 27.0
 */
export var AVAssetDownloadTaskMinimumRequiredPresentationSizeKey: string;

/**
 * @since 14.0
 * @deprecated 27.0
 */
export var AVAssetDownloadTaskPrefersHDRKey: string;

/**
 * @since 14.5
 * @deprecated 27.0
 */
export var AVAssetDownloadTaskPrefersLosslessAudioKey: string;

/**
 * @since 9.0
 */
export class AVAssetDownloadURLSession extends NSURLSession {

	static sessionWithConfigurationAssetDownloadDelegateDelegateQueue(configuration: NSURLSessionConfiguration, delegate: AVAssetDownloadDelegate | null, delegateQueue: NSOperationQueue | null): AVAssetDownloadURLSession;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	aggregateAssetDownloadTaskWithURLAssetMediaSelectionsAssetTitleAssetArtworkDataOptions(URLAsset: AVURLAsset, mediaSelections: NSArray<AVMediaSelection> | AVMediaSelection[], title: string, artworkData: NSData | null, options: NSDictionary<string, any> | null): AVAggregateAssetDownloadTask | null;

	/**
	 * @since 15.0
	 */
	assetDownloadTaskWithConfiguration(downloadConfiguration: AVAssetDownloadConfiguration): AVAssetDownloadTask;

	/**
	 * @since 10.0
	 * @deprecated 27.0
	 */
	assetDownloadTaskWithURLAssetAssetTitleAssetArtworkDataOptions(URLAsset: AVURLAsset, title: string, artworkData: NSData | null, options: NSDictionary<string, any> | null): AVAssetDownloadTask | null;

	/**
	 * @since 9.0
	 * @deprecated 10.0
	 */
	assetDownloadTaskWithURLAssetDestinationURLOptions(URLAsset: AVURLAsset, destinationURL: NSURL, options: NSDictionary<string, any> | null): AVAssetDownloadTask | null;
}

export namespace AVAssetDownloadURLSession {
	/** The initializer token objects AVAssetDownloadURLSession answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export var AVAssetDownloadedAssetEvictionPriorityDefault: string;

/**
 * @since 11.0
 */
export var AVAssetDownloadedAssetEvictionPriorityImportant: string;

/**
 * @since 9.0
 */
export var AVAssetDurationDidChangeNotification: string;

/**
 * @since 4.0
 */
export var AVAssetExportPreset1280x720: string;

/**
 * @since 5.0
 */
export var AVAssetExportPreset1920x1080: string;

/**
 * @since 9.0
 */
export var AVAssetExportPreset3840x2160: string;

/**
 * @since 4.0
 */
export var AVAssetExportPreset640x480: string;

/**
 * @since 4.0
 */
export var AVAssetExportPreset960x540: string;

/**
 * @since 4.0
 */
export var AVAssetExportPresetAppleM4A: string;

/**
 * @since 15.0
 */
export var AVAssetExportPresetAppleProRes422LPCM: string;

/**
 * @since 15.0
 */
export var AVAssetExportPresetAppleProRes4444LPCM: string;

/**
 * @since 11.0
 */
export var AVAssetExportPresetHEVC1920x1080: string;

/**
 * @since 13.0
 */
export var AVAssetExportPresetHEVC1920x1080WithAlpha: string;

/**
 * @since 11.0
 */
export var AVAssetExportPresetHEVC3840x2160: string;

/**
 * @since 13.0
 */
export var AVAssetExportPresetHEVC3840x2160WithAlpha: string;

/**
 * @since 26.0
 */
export var AVAssetExportPresetHEVC4320x2160: string;

/**
 * @since 26.0
 */
export var AVAssetExportPresetHEVC7680x4320: string;

/**
 * @since 11.0
 */
export var AVAssetExportPresetHEVCHighestQuality: string;

/**
 * @since 13.0
 */
export var AVAssetExportPresetHEVCHighestQualityWithAlpha: string;

/**
 * @since 4.0
 */
export var AVAssetExportPresetHighestQuality: string;

/**
 * @since 4.0
 */
export var AVAssetExportPresetLowQuality: string;

/**
 * @since 17.0
 */
export var AVAssetExportPresetMVHEVC1440x1440: string;

/**
 * @since 26.0
 */
export var AVAssetExportPresetMVHEVC4320x4320: string;

/**
 * @since 26.0
 */
export var AVAssetExportPresetMVHEVC7680x7680: string;

/**
 * @since 17.0
 */
export var AVAssetExportPresetMVHEVC960x960: string;

/**
 * @since 4.0
 */
export var AVAssetExportPresetMediumQuality: string;

/**
 * @since 4.0
 */
export var AVAssetExportPresetPassthrough: string;

/**
 * @since 4.0
 */
export class AVAssetExportSession extends NSObject {

	static allExportPresets(): NSArray<string>;

	/**
	 * @since 6.0
	 */
	static determineCompatibilityOfExportPresetWithAssetOutputFileTypeCompletionHandler(presetName: string, asset: AVAsset, outputFileType: string | null, handler: (p1: boolean) => void): void;

	/**
	 * @since 4.0
	 * @deprecated 16.0
	 */
	static exportPresetsCompatibleWithAsset(asset: AVAsset): NSArray<string>;

	/**
	 * @since 4.1
	 */
	static exportSessionWithAssetPresetName(asset: AVAsset, presetName: string): AVAssetExportSession;

	/**
	 * @since 5.0
	 */
	readonly asset: AVAsset;

	audioMix: AVAudioMix | null;

	/**
	 * @since 7.0
	 */
	audioTimePitchAlgorithm: string;

	/**
	 * @since 16.0
	 */
	audioTrackGroupHandling: AVAssetTrackGroupOutputHandling;

	/**
	 * @since 8.0
	 */
	canPerformMultiplePassesOverSourceMediaData: boolean;

	/**
	 * @since 7.0
	 */
	readonly customVideoCompositor: AVVideoCompositing | null;

	/**
	 * @since 8.0
	 */
	directoryForTemporaryFiles: NSURL | null;

	readonly error: NSError | null;

	/**
	 * @since 5.0
	 * @deprecated 18.0
	 */
	readonly estimatedOutputFileLength: number;

	/**
	 * @since 4.0
	 */
	fileLengthLimit: number;

	/**
	 * @since 4.0
	 * @deprecated 18.0
	 */
	readonly maxDuration: CMTime;

	metadata: NSArray<AVMetadataItem> | null;

	/**
	 * @since 7.0
	 */
	metadataItemFilter: AVMetadataItemFilter | null;

	outputFileType: string | null;

	outputURL: NSURL | null;

	readonly presetName: string;

	readonly progress: number;

	shouldOptimizeForNetworkUse: boolean;

	readonly status: AVAssetExportSessionStatus;

	readonly supportedFileTypes: NSArray<string>;

	timeRange: CMTimeRange;

	videoComposition: AVVideoComposition | null;

	constructor(o: { asset: AVAsset; presetName: string; });

	constructor(args: interop.Args<{}, AVAssetExportSession.Initializers>);

	cancelExport(): void;

	configureForResumableExportWithCompletionHandler(handler: (p1: AVAssetExportSessionResumptionState) => void): void;

	/**
	 * @since 6.0
	 */
	determineCompatibleFileTypesWithCompletionHandler(handler: (p1: NSArray<string>) => void): void;

	/**
	 * @since 13.0
	 */
	estimateMaximumDurationWithCompletionHandler(handler: (p1: CMTime, p2: NSError | null) => void): void;

	/**
	 * @since 13.0
	 */
	estimateOutputFileLengthWithCompletionHandler(handler: (p1: number, p2: NSError | null) => void): void;

	exportAsynchronouslyWithCompletionHandler(handler: () => void): void;

	initWithAssetPresetName(asset: AVAsset, presetName: string): this;
}

export namespace AVAssetExportSession {
	/** The initializer token objects AVAssetExportSession answers to, for [interop.initializer.args]. */
	type Initializers = { asset: AVAsset; presetName: string; };
}

/**
 * @since 27.0
 */
export var AVAssetExportSessionResumptionFailureReasonIncompatibleSessionSettings: string;

/**
 * @since 27.0
 */
export var AVAssetExportSessionResumptionFailureReasonIncompatibleTemporaryDirectoryContents: string;

/**
 * @since 27.0
 */
export var AVAssetExportSessionResumptionFailureReasonTemporaryDirectoryDoesNotExist: string;

/**
 * @since 27.0
 */
export var AVAssetExportSessionResumptionFailureReasonUnsupportedForPresetOnPlatform: string;

/**
 * @since 27.0
 */
export class AVAssetExportSessionResumptionState extends NSObject {

	readonly configurationFailureReason: string | null;

	readonly resumingFromPreviousState: boolean;

	readonly resumptionConfigured: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAssetExportSessionResumptionState.Initializers>);
}

export namespace AVAssetExportSessionResumptionState {
	/** The initializer token objects AVAssetExportSessionResumptionState answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum AVAssetExportSessionStatus {

	Unknown = 0,

	Waiting = 1,

	Exporting = 2,

	Completed = 3,

	Failed = 4,

	Cancelled = 5
}

/**
 * @since 4.0
 */
export class AVAssetImageGenerator extends NSObject {

	static assetImageGeneratorWithAsset(asset: AVAsset): AVAssetImageGenerator;

	apertureMode: string | null;

	appliesPreferredTrackTransform: boolean;

	/**
	 * @since 6.0
	 */
	readonly asset: AVAsset;

	/**
	 * @since 7.0
	 */
	readonly customVideoCompositor: AVVideoCompositing | null;

	/**
	 * @since 18.0
	 */
	dynamicRangePolicy: string;

	maximumSize: CGSize;

	/**
	 * @since 5.0
	 */
	requestedTimeToleranceAfter: CMTime;

	/**
	 * @since 5.0
	 */
	requestedTimeToleranceBefore: CMTime;

	videoComposition: AVVideoComposition | null;

	constructor(o: { asset: AVAsset; });

	constructor(args: interop.Args<{}, AVAssetImageGenerator.Initializers>);

	cancelAllCGImageGeneration(): void;

	/**
	 * @since 4.0
	 * @deprecated 18.0
	 */
	copyCGImageAtTimeActualTimeError(requestedTime: CMTime, actualTime: interop.Pointer | interop.Reference<CMTime> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): any | null;

	/**
	 * @since 16.0
	 */
	generateCGImageAsynchronouslyForTimeCompletionHandler(requestedTime: CMTime, handler: (p1: any | null, p2: CMTime, p3: NSError | null) => void): void;

	generateCGImagesAsynchronouslyForTimesCompletionHandler(requestedTimes: NSArray<NSValue> | NSValue[], handler: (p1: CMTime, p2: any | null, p3: CMTime, p4: AVAssetImageGeneratorResult, p5: NSError | null) => void): void;

	initWithAsset(asset: AVAsset): this;
}

export namespace AVAssetImageGenerator {
	/** The initializer token objects AVAssetImageGenerator answers to, for [interop.initializer.args]. */
	type Initializers = { asset: AVAsset; };
}

/**
 * @since 4.0
 */
export var AVAssetImageGeneratorApertureModeCleanAperture: string;

/**
 * @since 4.0
 */
export var AVAssetImageGeneratorApertureModeEncodedPixels: string;

/**
 * @since 4.0
 */
export var AVAssetImageGeneratorApertureModeProductionAperture: string;

/**
 * @since 18.0
 */
export var AVAssetImageGeneratorDynamicRangePolicyForceSDR: string;

/**
 * @since 18.0
 */
export var AVAssetImageGeneratorDynamicRangePolicyMatchSource: string;

export const enum AVAssetImageGeneratorResult {

	Succeeded = 0,

	Failed = 1,

	Cancelled = 2
}

/**
 * @since 9.0
 */
export var AVAssetMediaSelectionGroupsDidChangeNotification: string;

/**
 * @since 16.0
 */
export class AVAssetPlaybackAssistant extends NSObject {

	static assetPlaybackAssistantWithAsset(asset: AVAsset): AVAssetPlaybackAssistant;

	loadPlaybackConfigurationOptionsWithCompletionHandler(completionHandler: (p1: NSArray<string>) => void): void;
}

export namespace AVAssetPlaybackAssistant {
	/** The initializer token objects AVAssetPlaybackAssistant answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export var AVAssetPlaybackConfigurationOptionNonRectilinearProjection: string;

/**
 * @since 18.0
 */
export var AVAssetPlaybackConfigurationOptionSpatialVideo: string;

/**
 * @since 16.0
 */
export var AVAssetPlaybackConfigurationOptionStereoMultiviewVideo: string;

/**
 * @since 16.0
 */
export var AVAssetPlaybackConfigurationOptionStereoVideo: string;

/**
 * @since 4.1
 */
export class AVAssetReader extends NSObject {

	static assetReaderWithAssetError(asset: AVAsset, error?: interop.Reference<NSError>): AVAssetReader;

	readonly asset: AVAsset;

	readonly error: NSError | null;

	readonly outputs: NSArray<AVAssetReaderOutput>;

	readonly status: AVAssetReaderStatus;

	timeRange: CMTimeRange;

	constructor(o: { asset: AVAsset; });

	constructor(args: interop.Args<{}, AVAssetReader.Initializers>);

	/**
	 * @since 4.1
	 */
	addOutput(output: AVAssetReaderOutput): void;

	canAddOutput(output: AVAssetReaderOutput): boolean;

	cancelReading(): void;

	initWithAssetError(asset: AVAsset, error?: interop.Reference<NSError>): this;

	/**
	 * @since 4.1
	 */
	startReading(): boolean;
}

export namespace AVAssetReader {
	/** The initializer token objects AVAssetReader answers to, for [interop.initializer.args]. */
	type Initializers = { asset: AVAsset; };
}

/**
 * @since 4.1
 */
export class AVAssetReaderAudioMixOutput extends AVAssetReaderOutput {

	static assetReaderAudioMixOutputWithAudioTracksAudioSettings(audioTracks: NSArray<AVAssetTrack> | AVAssetTrack[], audioSettings: NSDictionary<string, any> | null): AVAssetReaderAudioMixOutput;

	audioMix: AVAudioMix | null;

	readonly audioSettings: NSDictionary<string, any> | null;

	/**
	 * @since 7.0
	 */
	audioTimePitchAlgorithm: string;

	readonly audioTracks: NSArray<AVAssetTrack>;

	constructor(o: { audioTracks: NSArray<AVAssetTrack> | AVAssetTrack[]; audioSettings: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, AVAssetReaderAudioMixOutput.Initializers>);

	initWithAudioTracksAudioSettings(audioTracks: NSArray<AVAssetTrack> | AVAssetTrack[], audioSettings: NSDictionary<string, any> | null): this;
}

export namespace AVAssetReaderAudioMixOutput {
	/** The initializer token objects AVAssetReaderAudioMixOutput answers to, for [interop.initializer.args]. */
	type Initializers = { audioTracks: NSArray<AVAssetTrack> | AVAssetTrack[]; audioSettings: NSDictionary<string, any> | null; };
}

/**
 * @since 18.0
 */
export interface AVAssetReaderCaptionValidationHandling extends NSObjectProtocol {

	captionAdaptorDidVendCaptionSkippingUnsupportedSourceSyntaxElements?(adaptor: AVAssetReaderOutputCaptionAdaptor, caption: AVCaption, syntaxElements: NSArray<string> | string[]): void;
}
export var AVAssetReaderCaptionValidationHandling: {

	prototype: AVAssetReaderCaptionValidationHandling;
};

/**
 * @since 4.1
 */
export class AVAssetReaderOutput extends NSObject {

	/**
	 * @since 5.0
	 */
	alwaysCopiesSampleData: boolean;

	readonly mediaType: string;

	/**
	 * @since 8.0
	 */
	supportsRandomAccess: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAssetReaderOutput.Initializers>);

	copyNextSampleBuffer(): any | null;

	/**
	 * @since 8.0
	 */
	markConfigurationAsFinal(): void;

	/**
	 * @since 8.0
	 */
	resetForReadingTimeRanges(timeRanges: NSArray<NSValue> | NSValue[]): void;
}

export namespace AVAssetReaderOutput {
	/** The initializer token objects AVAssetReaderOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export class AVAssetReaderOutputCaptionAdaptor extends NSObject {

	static assetReaderOutputCaptionAdaptorWithAssetReaderTrackOutput(trackOutput: AVAssetReaderTrackOutput): AVAssetReaderOutputCaptionAdaptor;

	readonly assetReaderTrackOutput: AVAssetReaderTrackOutput;

	validationDelegate: AVAssetReaderCaptionValidationHandling | null;

	constructor(o: { assetReaderTrackOutput: AVAssetReaderTrackOutput; });

	constructor(args: interop.Args<{}, AVAssetReaderOutputCaptionAdaptor.Initializers>);

	captionsNotPresentInPreviousGroupsInCaptionGroup(captionGroup: AVCaptionGroup): NSArray<AVCaption>;

	initWithAssetReaderTrackOutput(trackOutput: AVAssetReaderTrackOutput): this;

	nextCaptionGroup(): AVCaptionGroup | null;
}

export namespace AVAssetReaderOutputCaptionAdaptor {
	/** The initializer token objects AVAssetReaderOutputCaptionAdaptor answers to, for [interop.initializer.args]. */
	type Initializers = { assetReaderTrackOutput: AVAssetReaderTrackOutput; };
}

/**
 * @since 8.0
 */
export class AVAssetReaderOutputMetadataAdaptor extends NSObject {

	static assetReaderOutputMetadataAdaptorWithAssetReaderTrackOutput(trackOutput: AVAssetReaderTrackOutput): AVAssetReaderOutputMetadataAdaptor;

	readonly assetReaderTrackOutput: AVAssetReaderTrackOutput;

	constructor(o: { assetReaderTrackOutput: AVAssetReaderTrackOutput; });

	constructor(args: interop.Args<{}, AVAssetReaderOutputMetadataAdaptor.Initializers>);

	initWithAssetReaderTrackOutput(trackOutput: AVAssetReaderTrackOutput): this;

	nextTimedMetadataGroup(): AVTimedMetadataGroup | null;
}

export namespace AVAssetReaderOutputMetadataAdaptor {
	/** The initializer token objects AVAssetReaderOutputMetadataAdaptor answers to, for [interop.initializer.args]. */
	type Initializers = { assetReaderTrackOutput: AVAssetReaderTrackOutput; };
}

/**
 * @since 8.0
 */
export class AVAssetReaderSampleReferenceOutput extends AVAssetReaderOutput {

	static assetReaderSampleReferenceOutputWithTrack(track: AVAssetTrack): AVAssetReaderSampleReferenceOutput;

	readonly track: AVAssetTrack;

	constructor(o: { track: AVAssetTrack; });

	constructor(args: interop.Args<{}, AVAssetReaderSampleReferenceOutput.Initializers>);

	initWithTrack(track: AVAssetTrack): this;
}

export namespace AVAssetReaderSampleReferenceOutput {
	/** The initializer token objects AVAssetReaderSampleReferenceOutput answers to, for [interop.initializer.args]. */
	type Initializers = { track: AVAssetTrack; };
}

export const enum AVAssetReaderStatus {

	Unknown = 0,

	Reading = 1,

	Completed = 2,

	Failed = 3,

	Cancelled = 4
}

/**
 * @since 4.1
 */
export class AVAssetReaderTrackOutput extends AVAssetReaderOutput {

	static assetReaderTrackOutputWithTrackOutputSettings(track: AVAssetTrack, outputSettings: NSDictionary<string, any> | null): AVAssetReaderTrackOutput;

	/**
	 * @since 7.0
	 */
	audioTimePitchAlgorithm: string;

	readonly outputSettings: NSDictionary<string, any> | null;

	readonly track: AVAssetTrack;

	constructor(o: { track: AVAssetTrack; outputSettings: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, AVAssetReaderTrackOutput.Initializers>);

	initWithTrackOutputSettings(track: AVAssetTrack, outputSettings: NSDictionary<string, any> | null): this;
}

export namespace AVAssetReaderTrackOutput {
	/** The initializer token objects AVAssetReaderTrackOutput answers to, for [interop.initializer.args]. */
	type Initializers = { track: AVAssetTrack; outputSettings: NSDictionary<string, any> | null; };
}

/**
 * @since 4.1
 */
export class AVAssetReaderVideoCompositionOutput extends AVAssetReaderOutput {

	static assetReaderVideoCompositionOutputWithVideoTracksVideoSettings(videoTracks: NSArray<AVAssetTrack> | AVAssetTrack[], videoSettings: NSDictionary<string, any> | null): AVAssetReaderVideoCompositionOutput;

	/**
	 * @since 7.0
	 */
	readonly customVideoCompositor: AVVideoCompositing | null;

	videoComposition: AVVideoComposition | null;

	readonly videoSettings: NSDictionary<string, any> | null;

	readonly videoTracks: NSArray<AVAssetTrack>;

	constructor(o: { videoTracks: NSArray<AVAssetTrack> | AVAssetTrack[]; videoSettings: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, AVAssetReaderVideoCompositionOutput.Initializers>);

	initWithVideoTracksVideoSettings(videoTracks: NSArray<AVAssetTrack> | AVAssetTrack[], videoSettings: NSDictionary<string, any> | null): this;
}

export namespace AVAssetReaderVideoCompositionOutput {
	/** The initializer token objects AVAssetReaderVideoCompositionOutput answers to, for [interop.initializer.args]. */
	type Initializers = { videoTracks: NSArray<AVAssetTrack> | AVAssetTrack[]; videoSettings: NSDictionary<string, any> | null; };
}

export const enum AVAssetReferenceRestrictions {

	ForbidNone = 0,

	ForbidRemoteReferenceToLocal = 1,

	ForbidLocalReferenceToRemote = 2,

	ForbidCrossSiteReference = 4,

	ForbidLocalReferenceToLocal = 8,

	ForbidAll = 65535,

	DefaultPolicy = 2
}

/**
 * @since 6.0
 */
export class AVAssetResourceLoader extends NSObject {

	readonly delegate: AVAssetResourceLoaderDelegate | null;

	readonly delegateQueue: NSObject & OS_dispatch_queue | null;

	/**
	 * @since 9.0
	 */
	preloadsEligibleContentKeys: boolean;

	sendsCommonMediaClientDataAsHTTPHeaders: boolean;

	setDelegateQueue(delegate: AVAssetResourceLoaderDelegate | null, delegateQueue: NSObject & OS_dispatch_queue | null): void;
}

export namespace AVAssetResourceLoader {
	/** The initializer token objects AVAssetResourceLoader answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export interface AVAssetResourceLoaderDelegate extends NSObjectProtocol {

	/**
	 * @since 8.0
	 */
	resourceLoaderDidCancelAuthenticationChallenge?(resourceLoader: AVAssetResourceLoader, authenticationChallenge: NSURLAuthenticationChallenge): void;

	/**
	 * @since 7.0
	 */
	resourceLoaderDidCancelLoadingRequest?(resourceLoader: AVAssetResourceLoader, loadingRequest: AVAssetResourceLoadingRequest): void;

	/**
	 * @since 6.0
	 */
	resourceLoaderShouldWaitForLoadingOfRequestedResource?(resourceLoader: AVAssetResourceLoader, loadingRequest: AVAssetResourceLoadingRequest): boolean;

	/**
	 * @since 8.0
	 */
	resourceLoaderShouldWaitForRenewalOfRequestedResource?(resourceLoader: AVAssetResourceLoader, renewalRequest: AVAssetResourceRenewalRequest): boolean;

	/**
	 * @since 8.0
	 */
	resourceLoaderShouldWaitForResponseToAuthenticationChallenge?(resourceLoader: AVAssetResourceLoader, authenticationChallenge: NSURLAuthenticationChallenge): boolean;
}
export var AVAssetResourceLoaderDelegate: {

	prototype: AVAssetResourceLoaderDelegate;
};

/**
 * @since 7.0
 */
export class AVAssetResourceLoadingContentInformationRequest extends NSObject {

	/**
	 * @since 11.2
	 */
	readonly allowedContentTypes: NSArray<string> | null;

	byteRangeAccessSupported: boolean;

	contentLength: number;

	contentType: string | null;

	/**
	 * @since 16.0
	 */
	entireLengthAvailableOnDemand: boolean;

	/**
	 * @since 8.0
	 */
	renewalDate: Date | null;
}

export namespace AVAssetResourceLoadingContentInformationRequest {
	/** The initializer token objects AVAssetResourceLoadingContentInformationRequest answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 7.0
 */
export class AVAssetResourceLoadingDataRequest extends NSObject {

	readonly currentOffset: number;

	readonly requestedLength: number;

	readonly requestedOffset: number;

	/**
	 * @since 9.0
	 */
	readonly requestsAllDataToEndOfResource: boolean;

	respondWithData(data: NSData): void;
}

export namespace AVAssetResourceLoadingDataRequest {
	/** The initializer token objects AVAssetResourceLoadingDataRequest answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 6.0
 */
export class AVAssetResourceLoadingRequest extends NSObject {

	/**
	 * @since 7.0
	 */
	readonly cancelled: boolean;

	/**
	 * @since 7.0
	 */
	readonly contentInformationRequest: AVAssetResourceLoadingContentInformationRequest | null;

	/**
	 * @since 7.0
	 */
	readonly dataRequest: AVAssetResourceLoadingDataRequest | null;

	readonly finished: boolean;

	/**
	 * @since 7.0
	 */
	redirect: NSURLRequest | null;

	readonly request: NSURLRequest;

	/**
	 * @since 12.0
	 */
	readonly requestor: AVAssetResourceLoadingRequestor;

	/**
	 * @since 7.0
	 */
	response: NSURLResponse | null;

	/**
	 * @since 7.0
	 */
	finishLoading(): void;

	finishLoadingWithError(error: NSError | null): void;

	/**
	 * @since 6.0
	 * @deprecated 7.0
	 */
	finishLoadingWithResponseDataRedirect(response: NSURLResponse | null, data: NSData | null, redirect: NSURLRequest | null): void;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	persistentContentKeyFromKeyVendorResponseOptionsError(keyVendorResponse: NSData, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): NSData | null;

	/**
	 * @since 7.0
	 * @deprecated 18.0
	 */
	streamingContentKeyRequestDataForAppContentIdentifierOptionsError(appIdentifier: NSData, contentIdentifier: NSData, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): NSData | null;
}

export namespace AVAssetResourceLoadingRequest {
	/** The initializer token objects AVAssetResourceLoadingRequest answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 9.0
 * @deprecated 18.0
 */
export var AVAssetResourceLoadingRequestStreamingContentKeyRequestRequiresPersistentKey: string;

/**
 * @since 12.0
 */
export class AVAssetResourceLoadingRequestor extends NSObject {

	readonly providesExpiredSessionReports: boolean;
}

export namespace AVAssetResourceLoadingRequestor {
	/** The initializer token objects AVAssetResourceLoadingRequestor answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export class AVAssetResourceRenewalRequest extends AVAssetResourceLoadingRequest {
}

export namespace AVAssetResourceRenewalRequest {
	/** The initializer token objects AVAssetResourceRenewalRequest answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export class AVAssetSegmentReport extends NSObject {

	readonly segmentType: AVAssetSegmentType;

	readonly trackReports: NSArray<AVAssetSegmentTrackReport>;
}

export namespace AVAssetSegmentReport {
	/** The initializer token objects AVAssetSegmentReport answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export class AVAssetSegmentReportSampleInformation extends NSObject {

	readonly isSyncSample: boolean;

	readonly length: number;

	readonly offset: number;

	readonly presentationTimeStamp: CMTime;
}

export namespace AVAssetSegmentReportSampleInformation {
	/** The initializer token objects AVAssetSegmentReportSampleInformation answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export class AVAssetSegmentTrackReport extends NSObject {

	readonly duration: CMTime;

	readonly earliestPresentationTimeStamp: CMTime;

	readonly firstVideoSampleInformation: AVAssetSegmentReportSampleInformation | null;

	readonly mediaType: string;

	readonly trackID: number;
}

export namespace AVAssetSegmentTrackReport {
	/** The initializer token objects AVAssetSegmentTrackReport answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export const enum AVAssetSegmentType {

	Initialization = 1,

	Separable = 2
}

/**
 * @since 4.0
 */
export class AVAssetTrack extends NSObject implements AVAsynchronousKeyValueLoading, NSCopying {

	readonly asset: AVAsset | null;

	readonly availableMetadataFormats: NSArray<string>;

	/**
	 * @since 7.0
	 */
	readonly availableTrackAssociationTypes: NSArray<string>;

	/**
	 * @since 16.0
	 */
	readonly canProvideSampleCursors: boolean;

	readonly commonMetadata: NSArray<AVMetadataItem>;

	/**
	 * @since 11.0
	 */
	readonly decodable: boolean;

	readonly enabled: boolean;

	readonly estimatedDataRate: number;

	readonly extendedLanguageTag: string | null;

	readonly formatDescriptions: NSArray<any>;

	/**
	 * @since 13.0
	 */
	readonly hasAudioSampleDependencies: boolean;

	readonly languageCode: string | null;

	readonly mediaType: string;

	/**
	 * @since 8.0
	 */
	readonly metadata: NSArray<AVMetadataItem>;

	/**
	 * @since 7.0
	 */
	readonly minFrameDuration: CMTime;

	readonly naturalSize: CGSize;

	readonly naturalTimeScale: number;

	readonly nominalFrameRate: number;

	/**
	 * @since 5.0
	 */
	readonly playable: boolean;

	readonly preferredTransform: CGAffineTransform;

	readonly preferredVolume: number;

	/**
	 * @since 8.0
	 */
	readonly requiresFrameReordering: boolean;

	readonly segments: NSArray<AVAssetTrackSegment>;

	readonly selfContained: boolean;

	readonly timeRange: CMTimeRange;

	readonly totalSampleDataLength: number;

	readonly trackID: number;

	/**
	 * @since 7.0
	 * @deprecated 18.0
	 */
	associatedTracksOfType(trackAssociationType: string): NSArray<AVAssetTrack>;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	hasMediaCharacteristic(mediaCharacteristic: string): boolean;

	/**
	 * @since 15.0
	 */
	loadAssociatedTracksOfTypeCompletionHandler(trackAssociationType: string, completionHandler: (p1: NSArray<AVAssetTrack> | null, p2: NSError | null) => void): void;

	/**
	 * @since 15.0
	 */
	loadMetadataForFormatCompletionHandler(format: string, completionHandler: (p1: NSArray<AVMetadataItem> | null, p2: NSError | null) => void): void;

	/**
	 * @since 15.0
	 */
	loadSamplePresentationTimeForTrackTimeCompletionHandler(trackTime: CMTime, completionHandler: (p1: CMTime, p2: NSError | null) => void): void;

	/**
	 * @since 15.0
	 */
	loadSegmentForTrackTimeCompletionHandler(trackTime: CMTime, completionHandler: (p1: AVAssetTrackSegment, p2: NSError | null) => void): void;

	loadValuesAsynchronouslyForKeysCompletionHandler(keys: NSArray<string> | string[], handler: () => void | null): void;

	/**
	 * @since 16.0
	 */
	makeSampleCursorAtFirstSampleInDecodeOrder(): AVSampleCursor | null;

	/**
	 * @since 16.0
	 */
	makeSampleCursorAtLastSampleInDecodeOrder(): AVSampleCursor | null;

	/**
	 * @since 16.0
	 */
	makeSampleCursorWithPresentationTimeStamp(presentationTimeStamp: CMTime): AVSampleCursor | null;

	/**
	 * @since 4.0
	 * @deprecated 18.0
	 */
	metadataForFormat(format: string): NSArray<AVMetadataItem>;

	/**
	 * @since 4.0
	 * @deprecated 18.0
	 */
	samplePresentationTimeForTrackTime(trackTime: CMTime): CMTime;

	/**
	 * @since 4.0
	 * @deprecated 18.0
	 */
	segmentForTrackTime(trackTime: CMTime): AVAssetTrackSegment | null;

	statusOfValueForKeyError(key: string, error?: interop.Reference<NSError>): AVKeyValueStatus;
}

export namespace AVAssetTrack {
	/** The initializer token objects AVAssetTrack answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 7.0
 */
export class AVAssetTrackGroup extends NSObject implements NSCopying {

	readonly trackIDs: NSArray<number>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAssetTrackGroup.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVAssetTrackGroup {
	/** The initializer token objects AVAssetTrackGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export const enum AVAssetTrackGroupOutputHandling {

	None = 0,

	PreserveAlternateTracks = 1,

	DefaultPolicy = 0
}

/**
 * @since 27.0
 */
export class AVAssetTrackPlan extends NSObject {

	readonly assemblyTrackID: number;

	readonly mediaType: string;

	readonly segmentConfigurations: NSArray<AVPlannedSegmentConfiguration>;

	constructor(o: { mediaType: string; segmentConfigurations: NSArray<AVPlannedSegmentConfiguration> | AVPlannedSegmentConfiguration[]; assemblyTrackID: number; });

	constructor(args: interop.Args<{}, AVAssetTrackPlan.Initializers>);

	initWithMediaTypeSegmentConfigurationsAssemblyTrackID(mediaType: string, segmentConfigurations: NSArray<AVPlannedSegmentConfiguration> | AVPlannedSegmentConfiguration[], trackID: number): this;
}

export namespace AVAssetTrackPlan {
	/** The initializer token objects AVAssetTrackPlan answers to, for [interop.initializer.args]. */
	type Initializers = { mediaType: string; segmentConfigurations: NSArray<AVPlannedSegmentConfiguration> | AVPlannedSegmentConfiguration[]; assemblyTrackID: number; };
}

/**
 * @since 4.0
 */
export class AVAssetTrackSegment extends NSObject {

	readonly empty: boolean;

	readonly timeMapping: CMTimeMapping;
}

export namespace AVAssetTrackSegment {
	/** The initializer token objects AVAssetTrackSegment answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 9.0
 */
export var AVAssetTrackSegmentsDidChangeNotification: string;

/**
 * @since 9.0
 */
export var AVAssetTrackTimeRangeDidChangeNotification: string;

/**
 * @since 9.0
 */
export var AVAssetTrackTrackAssociationsDidChangeNotification: string;

/**
 * @since 15.0
 */
export class AVAssetVariant extends NSObject {

	/**
	 * @since 26.0
	 */
	readonly URL: NSURL;

	readonly audioAttributes: AVAssetVariantAudioAttributes | null;

	readonly averageBitRate: number;

	readonly peakBitRate: number;

	readonly videoAttributes: AVAssetVariantVideoAttributes | null;
}

export namespace AVAssetVariant {
	/** The initializer token objects AVAssetVariant answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class AVAssetVariantAudioAttributes extends NSObject {

	readonly formatIDs: NSArray<number>;

	renditionSpecificAttributesForMediaOption(mediaSelectionOption: AVMediaSelectionOption): AVAssetVariantAudioRenditionSpecificAttributes | null;
}

export namespace AVAssetVariantAudioAttributes {
	/** The initializer token objects AVAssetVariantAudioAttributes answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class AVAssetVariantAudioRenditionSpecificAttributes extends NSObject {

	/**
	 * @since 16.0
	 */
	readonly binaural: boolean;

	readonly channelCount: number;

	/**
	 * @since 16.0
	 */
	readonly downmix: boolean;

	/**
	 * @since 17.0
	 */
	readonly immersive: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAssetVariantAudioRenditionSpecificAttributes.Initializers>);
}

export namespace AVAssetVariantAudioRenditionSpecificAttributes {
	/** The initializer token objects AVAssetVariantAudioRenditionSpecificAttributes answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export class AVAssetVariantQualifier extends NSObject implements NSCopying {

	static assetVariantQualifierWithPredicate(predicate: NSPredicate): AVAssetVariantQualifier;

	static assetVariantQualifierWithVariant(variant: AVAssetVariant): AVAssetVariantQualifier;

	/**
	 * @since 18.0
	 */
	static predicateForAudioSampleRateMediaSelectionOptionOperatorType(sampleRate: number, mediaSelectionOption: AVMediaSelectionOption | null, operatorType: NSPredicateOperatorType): NSPredicate;

	/**
	 * @since 18.5
	 */
	static predicateForAudioSampleRateOperatorType(sampleRate: number, operatorType: NSPredicateOperatorType): NSPredicate;

	/**
	 * @since 18.5
	 */
	static predicateForBinauralAudio(isBinauralAudio: boolean): NSPredicate;

	/**
	 * @since 17.0
	 */
	static predicateForBinauralAudioMediaSelectionOption(isBinauralAudio: boolean, mediaSelectionOption: AVMediaSelectionOption | null): NSPredicate;

	static predicateForChannelCountMediaSelectionOptionOperatorType(channelCount: number, mediaSelectionOption: AVMediaSelectionOption | null, operatorType: NSPredicateOperatorType): NSPredicate;

	/**
	 * @since 18.5
	 */
	static predicateForChannelCountOperatorType(channelCount: number, operatorType: NSPredicateOperatorType): NSPredicate;

	/**
	 * @since 18.5
	 */
	static predicateForDownmixAudio(isDownmixAudio: boolean): NSPredicate;

	/**
	 * @since 17.0
	 */
	static predicateForDownmixAudioMediaSelectionOption(isDownmixAudio: boolean, mediaSelectionOption: AVMediaSelectionOption | null): NSPredicate;

	/**
	 * @since 18.5
	 */
	static predicateForImmersiveAudio(isImmersiveAudio: boolean): NSPredicate;

	/**
	 * @since 17.0
	 */
	static predicateForImmersiveAudioMediaSelectionOption(isImmersiveAudio: boolean, mediaSelectionOption: AVMediaSelectionOption | null): NSPredicate;

	static predicateForPresentationHeightOperatorType(height: number, operatorType: NSPredicateOperatorType): NSPredicate;

	static predicateForPresentationWidthOperatorType(width: number, operatorType: NSPredicateOperatorType): NSPredicate;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVAssetVariantQualifier {
	/** The initializer token objects AVAssetVariantQualifier answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class AVAssetVariantVideoAttributes extends NSObject {

	readonly codecTypes: NSArray<number>;

	readonly nominalFrameRate: number;

	readonly presentationSize: CGSize;

	/**
	 * @since 17.0
	 */
	readonly videoLayoutAttributes: NSArray<AVAssetVariantVideoLayoutAttributes>;

	readonly videoRange: string;
}

export namespace AVAssetVariantVideoAttributes {
	/** The initializer token objects AVAssetVariantVideoAttributes answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class AVAssetVariantVideoLayoutAttributes extends NSObject {

	readonly projectionType: CMProjectionType;

	readonly stereoViewComponents: CMStereoViewComponents;
}

export namespace AVAssetVariantVideoLayoutAttributes {
	/** The initializer token objects AVAssetVariantVideoLayoutAttributes answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27.0
 */
export class AVAssetVideoTrackPlan extends AVAssetTrackPlan {

	readonly videoCodecType: string;

	constructor(o: { mediaType: string; segmentConfigurations: NSArray<AVPlannedSegmentConfiguration> | AVPlannedSegmentConfiguration[]; assemblyTrackID: number; }); // inherited from AVAssetTrackPlan

	constructor(o: { videoCodecType: string; encoderSpecification: NSDictionary<any, any> | null; mediaType: string; segmentConfigurations: NSArray<AVPlannedSegmentConfiguration> | AVPlannedSegmentConfiguration[]; assemblyTrackID: number; });

	constructor(args: interop.Args<{}, AVAssetVideoTrackPlan.Initializers>);

	initWithVideoCodecTypeEncoderSpecificationMediaTypeSegmentConfigurationsAssemblyTrackID(videoCodecType: string, encoderSpecification: NSDictionary<any, any> | null, mediaType: string, segmentConfigurations: NSArray<AVPlannedSegmentConfiguration> | AVPlannedSegmentConfiguration[], trackID: number): this;
}

export namespace AVAssetVideoTrackPlan {
	/** The initializer token objects AVAssetVideoTrackPlan answers to, for [interop.initializer.args]. */
	type Initializers = { mediaType: string; segmentConfigurations: NSArray<AVPlannedSegmentConfiguration> | AVPlannedSegmentConfiguration[]; assemblyTrackID: number; } | { videoCodecType: string; encoderSpecification: NSDictionary<any, any> | null; mediaType: string; segmentConfigurations: NSArray<AVPlannedSegmentConfiguration> | AVPlannedSegmentConfiguration[]; assemblyTrackID: number; };
}

/**
 * @since 12.0
 */
export var AVAssetWasDefragmentedNotification: string;

/**
 * @since 4.1
 */
export class AVAssetWriter extends NSObject {

	static assetWriterWithURLFileTypeError(outputURL: NSURL, outputFileType: string, error?: interop.Reference<NSError>): AVAssetWriter;

	readonly availableMediaTypes: NSArray<string>;

	/**
	 * @since 14.0
	 */
	delegate: AVAssetWriterDelegate | null;

	/**
	 * @since 8.0
	 */
	directoryForTemporaryFiles: NSURL | null;

	readonly error: NSError | null;

	/**
	 * @since 17.0
	 */
	initialMovieFragmentInterval: CMTime;

	/**
	 * @since 14.0
	 */
	initialMovieFragmentSequenceNumber: number;

	/**
	 * @since 14.0
	 */
	initialSegmentStartTime: CMTime;

	/**
	 * @since 7.0
	 */
	readonly inputGroups: NSArray<AVAssetWriterInputGroup>;

	readonly inputs: NSArray<AVAssetWriterInput>;

	metadata: NSArray<AVMetadataItem>;

	movieFragmentInterval: CMTime;

	/**
	 * @since 4.3
	 */
	movieTimeScale: number;

	readonly outputFileType: string;

	/**
	 * @since 14.0
	 */
	outputFileTypeProfile: string | null;

	readonly outputURL: NSURL;

	overallDurationHint: CMTime;

	/**
	 * @since 14.0
	 */
	preferredOutputSegmentInterval: CMTime;

	/**
	 * @since 27.0
	 */
	readonly proVideoStorageSupported: boolean;

	/**
	 * @since 14.0
	 */
	producesCombinableFragments: boolean;

	shouldOptimizeForNetworkUse: boolean;

	readonly status: AVAssetWriterStatus;

	/**
	 * @since 27.0
	 */
	usesProVideoStorage: boolean;

	/**
	 * @since 14.0
	 */
	constructor(o: { contentType: UTType; });

	constructor(o: { URL: NSURL; fileType: string; });

	constructor(args: interop.Args<{}, AVAssetWriter.Initializers>);

	/**
	 * @since 8.0
	 */
	addInput(input: AVAssetWriterInput): void;

	/**
	 * @since 7.0
	 */
	addInputGroup(inputGroup: AVAssetWriterInputGroup): void;

	canAddInput(input: AVAssetWriterInput): boolean;

	/**
	 * @since 7.0
	 */
	canAddInputGroup(inputGroup: AVAssetWriterInputGroup): boolean;

	canApplyOutputSettingsForMediaType(outputSettings: NSDictionary<string, any> | null, mediaType: string): boolean;

	cancelWriting(): void;

	endSessionAtSourceTime(endTime: CMTime): void;

	/**
	 * @since 4.1
	 * @deprecated 6.0
	 */
	finishWriting(): boolean;

	/**
	 * @since 6.0
	 */
	finishWritingWithCompletionHandler(handler: () => void): void;

	/**
	 * @since 14.0
	 */
	flushSegment(): void;

	/**
	 * @since 14.0
	 */
	initWithContentType(outputContentType: UTType): this;

	initWithURLFileTypeError(outputURL: NSURL, outputFileType: string, error?: interop.Reference<NSError>): this;

	startSessionAtSourceTime(startTime: CMTime): void;

	/**
	 * @since 4.1
	 */
	startWriting(): boolean;
}

export namespace AVAssetWriter {
	/** The initializer token objects AVAssetWriter answers to, for [interop.initializer.args]. */
	type Initializers = { contentType: UTType; } | { URL: NSURL; fileType: string; };
}

/**
 * @since 14.0
 */
export interface AVAssetWriterDelegate extends NSObjectProtocol {

	assetWriterDidOutputSegmentDataSegmentType?(writer: AVAssetWriter, segmentData: NSData, segmentType: AVAssetSegmentType): void;

	assetWriterDidOutputSegmentDataSegmentTypeSegmentReport?(writer: AVAssetWriter, segmentData: NSData, segmentType: AVAssetSegmentType, segmentReport: AVAssetSegmentReport | null): void;
}
export var AVAssetWriterDelegate: {

	prototype: AVAssetWriterDelegate;
};

/**
 * @since 4.1
 */
export class AVAssetWriterInput extends NSObject {

	static assetWriterInputWithMediaTypeOutputSettings(mediaType: string, outputSettings: NSDictionary<string, any> | null): AVAssetWriterInput;

	/**
	 * @since 6.0
	 */
	static assetWriterInputWithMediaTypeOutputSettingsSourceFormatHint(mediaType: string, outputSettings: NSDictionary<string, any> | null, sourceFormatHint: any | null): AVAssetWriterInput;

	/**
	 * @since 8.0
	 */
	readonly canPerformMultiplePasses: boolean;

	/**
	 * @since 8.0
	 */
	readonly currentPassDescription: AVAssetWriterInputPassDescription | null;

	/**
	 * @since 4.1
	 */
	expectsMediaDataInRealTime: boolean;

	/**
	 * @since 7.0
	 */
	extendedLanguageTag: string | null;

	/**
	 * @since 7.0
	 */
	languageCode: string | null;

	/**
	 * @since 7.0
	 */
	marksOutputTrackAsEnabled: boolean;

	/**
	 * @since 11.0
	 */
	mediaDataLocation: string;

	/**
	 * @since 4.3
	 */
	mediaTimeScale: number;

	readonly mediaType: string;

	metadata: NSArray<AVMetadataItem>;

	/**
	 * @since 7.0
	 */
	naturalSize: CGSize;

	readonly outputSettings: NSDictionary<string, any> | null;

	/**
	 * @since 8.0
	 */
	performsMultiPassEncodingIfSupported: boolean;

	/**
	 * @since 8.0
	 */
	preferredMediaChunkAlignment: number;

	/**
	 * @since 8.0
	 */
	preferredMediaChunkDuration: CMTime;

	/**
	 * @since 7.0
	 */
	preferredVolume: number;

	/**
	 * @since 4.1
	 */
	readonly readyForMoreMediaData: boolean;

	/**
	 * @since 8.0
	 */
	sampleReferenceBaseURL: NSURL | null;

	/**
	 * @since 6.0
	 */
	readonly sourceFormatHint: any | null;

	transform: CGAffineTransform;

	constructor(o: { mediaType: string; outputSettings: NSDictionary<string, any> | null; });

	/**
	 * @since 6.0
	 */
	constructor(o: { mediaType: string; outputSettings: NSDictionary<string, any> | null; sourceFormatHint: any | null; });

	constructor(args: interop.Args<{}, AVAssetWriterInput.Initializers>);

	/**
	 * @since 7.0
	 */
	addTrackAssociationWithTrackOfInputType(input: AVAssetWriterInput, trackAssociationType: string): void;

	/**
	 * @since 4.1
	 */
	appendSampleBuffer(sampleBuffer: any): boolean;

	/**
	 * @since 7.0
	 */
	canAddTrackAssociationWithTrackOfInputType(input: AVAssetWriterInput, trackAssociationType: string): boolean;

	initWithMediaTypeOutputSettings(mediaType: string, outputSettings: NSDictionary<string, any> | null): this;

	/**
	 * @since 6.0
	 */
	initWithMediaTypeOutputSettingsSourceFormatHint(mediaType: string, outputSettings: NSDictionary<string, any> | null, sourceFormatHint: any | null): this;

	markAsFinished(): void;

	/**
	 * @since 8.0
	 */
	markCurrentPassAsFinished(): void;

	/**
	 * @since 4.1
	 */
	requestMediaDataWhenReadyOnQueueUsingBlock(queue: NSObject & OS_dispatch_queue, block: () => void): void;

	/**
	 * @since 8.0
	 */
	respondToEachPassDescriptionOnQueueUsingBlock(queue: NSObject & OS_dispatch_queue, block: () => void): void;
}

export namespace AVAssetWriterInput {
	/** The initializer token objects AVAssetWriterInput answers to, for [interop.initializer.args]. */
	type Initializers = { mediaType: string; outputSettings: NSDictionary<string, any> | null; } | { mediaType: string; outputSettings: NSDictionary<string, any> | null; sourceFormatHint: any | null; };
}

/**
 * @since 18.0
 */
export class AVAssetWriterInputCaptionAdaptor extends NSObject {

	static assetWriterInputCaptionAdaptorWithAssetWriterInput(input: AVAssetWriterInput): AVAssetWriterInputCaptionAdaptor;

	readonly assetWriterInput: AVAssetWriterInput;

	constructor(o: { assetWriterInput: AVAssetWriterInput; });

	constructor(args: interop.Args<{}, AVAssetWriterInputCaptionAdaptor.Initializers>);

	appendCaption(caption: AVCaption): boolean;

	appendCaptionGroup(captionGroup: AVCaptionGroup): boolean;

	initWithAssetWriterInput(input: AVAssetWriterInput): this;
}

export namespace AVAssetWriterInputCaptionAdaptor {
	/** The initializer token objects AVAssetWriterInputCaptionAdaptor answers to, for [interop.initializer.args]. */
	type Initializers = { assetWriterInput: AVAssetWriterInput; };
}

/**
 * @since 7.0
 */
export class AVAssetWriterInputGroup extends AVMediaSelectionGroup {

	static assetWriterInputGroupWithInputsDefaultInput(inputs: NSArray<AVAssetWriterInput> | AVAssetWriterInput[], defaultInput: AVAssetWriterInput | null): AVAssetWriterInputGroup;

	readonly defaultInput: AVAssetWriterInput | null;

	readonly inputs: NSArray<AVAssetWriterInput>;

	constructor(o: { inputs: NSArray<AVAssetWriterInput> | AVAssetWriterInput[]; defaultInput: AVAssetWriterInput | null; });

	constructor(args: interop.Args<{}, AVAssetWriterInputGroup.Initializers>);

	initWithInputsDefaultInput(inputs: NSArray<AVAssetWriterInput> | AVAssetWriterInput[], defaultInput: AVAssetWriterInput | null): this;
}

export namespace AVAssetWriterInputGroup {
	/** The initializer token objects AVAssetWriterInputGroup answers to, for [interop.initializer.args]. */
	type Initializers = { inputs: NSArray<AVAssetWriterInput> | AVAssetWriterInput[]; defaultInput: AVAssetWriterInput | null; };
}

/**
 * @since 11.0
 */
export var AVAssetWriterInputMediaDataLocationBeforeMainMediaDataNotInterleaved: string;

/**
 * @since 11.0
 */
export var AVAssetWriterInputMediaDataLocationInterleavedWithMainMediaData: string;

/**
 * @since 26.0
 */
export var AVAssetWriterInputMediaDataLocationSparselyInterleavedWithMainMediaData: string;

/**
 * @since 8.0
 */
export class AVAssetWriterInputMetadataAdaptor extends NSObject {

	static assetWriterInputMetadataAdaptorWithAssetWriterInput(input: AVAssetWriterInput): AVAssetWriterInputMetadataAdaptor;

	readonly assetWriterInput: AVAssetWriterInput;

	constructor(o: { assetWriterInput: AVAssetWriterInput; });

	constructor(args: interop.Args<{}, AVAssetWriterInputMetadataAdaptor.Initializers>);

	appendTimedMetadataGroup(timedMetadataGroup: AVTimedMetadataGroup): boolean;

	initWithAssetWriterInput(input: AVAssetWriterInput): this;
}

export namespace AVAssetWriterInputMetadataAdaptor {
	/** The initializer token objects AVAssetWriterInputMetadataAdaptor answers to, for [interop.initializer.args]. */
	type Initializers = { assetWriterInput: AVAssetWriterInput; };
}

/**
 * @since 8.0
 */
export class AVAssetWriterInputPassDescription extends NSObject {

	readonly sourceTimeRanges: NSArray<NSValue>;
}

export namespace AVAssetWriterInputPassDescription {
	/** The initializer token objects AVAssetWriterInputPassDescription answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.1
 */
export class AVAssetWriterInputPixelBufferAdaptor extends NSObject {

	static assetWriterInputPixelBufferAdaptorWithAssetWriterInputSourcePixelBufferAttributes(input: AVAssetWriterInput, sourcePixelBufferAttributes: NSDictionary<string, any> | null): AVAssetWriterInputPixelBufferAdaptor;

	readonly assetWriterInput: AVAssetWriterInput;

	readonly pixelBufferPool: any | null;

	readonly sourcePixelBufferAttributes: NSDictionary<string, any> | null;

	constructor(o: { assetWriterInput: AVAssetWriterInput; sourcePixelBufferAttributes: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, AVAssetWriterInputPixelBufferAdaptor.Initializers>);

	appendPixelBufferWithPresentationTime(pixelBuffer: any, presentationTime: CMTime): boolean;

	initWithAssetWriterInputSourcePixelBufferAttributes(input: AVAssetWriterInput, sourcePixelBufferAttributes: NSDictionary<string, any> | null): this;
}

export namespace AVAssetWriterInputPixelBufferAdaptor {
	/** The initializer token objects AVAssetWriterInputPixelBufferAdaptor answers to, for [interop.initializer.args]. */
	type Initializers = { assetWriterInput: AVAssetWriterInput; sourcePixelBufferAttributes: NSDictionary<string, any> | null; };
}

/**
 * @since 17.0
 */
export class AVAssetWriterInputTaggedPixelBufferGroupAdaptor extends NSObject {

	static assetWriterInputTaggedPixelBufferGroupAdaptorWithAssetWriterInputSourcePixelBufferAttributes(input: AVAssetWriterInput, sourcePixelBufferAttributes: NSDictionary<string, any> | null): AVAssetWriterInputTaggedPixelBufferGroupAdaptor;

	readonly assetWriterInput: AVAssetWriterInput;

	readonly pixelBufferPool: any | null;

	readonly sourcePixelBufferAttributes: NSDictionary<string, any> | null;

	constructor(o: { assetWriterInput: AVAssetWriterInput; sourcePixelBufferAttributes: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, AVAssetWriterInputTaggedPixelBufferGroupAdaptor.Initializers>);

	appendTaggedPixelBufferGroupWithPresentationTime(taggedPixelBufferGroup: any, presentationTime: CMTime): boolean;

	initWithAssetWriterInputSourcePixelBufferAttributes(input: AVAssetWriterInput, sourcePixelBufferAttributes: NSDictionary<string, any> | null): this;
}

export namespace AVAssetWriterInputTaggedPixelBufferGroupAdaptor {
	/** The initializer token objects AVAssetWriterInputTaggedPixelBufferGroupAdaptor answers to, for [interop.initializer.args]. */
	type Initializers = { assetWriterInput: AVAssetWriterInput; sourcePixelBufferAttributes: NSDictionary<string, any> | null; };
}

export const enum AVAssetWriterStatus {

	Unknown = 0,

	Writing = 1,

	Completed = 2,

	Failed = 3,

	Cancelled = 4
}

/**
 * @since 27.0
 */
export class AVAssetWritingPlanner extends NSObject {

	static segmentBoundaryGuidelinesForVideoCodecTypeVideoEncoderSpecification(videoCodecType: string, videoEncoderSpecification: NSDictionary<any, any>): AVPlannedVideoSegmentBoundaryGuidelines;

	static segmentBoundaryRecommendationsForVideoAVAssetTrackMinimumSegmentDurationMinimumSegmentFrameCount(videoAssetTrack: AVAssetTrack, minimumSegmentDuration: CMTime, minimumSegmentFrameCount: number): NSArray<AVPlannedVideoSegmentConfiguration>;

	readonly progress: AVAssetWritingPlannerProgress;

	constructor(o: { directoryForTemporaryFiles: NSURL; });

	constructor(args: interop.Args<{}, AVAssetWritingPlanner.Initializers>);

	executePlanOnQueueWithCompletionHandler(executionQueue: NSObject & OS_dispatch_queue, completionHandler: (p1: AVComposition | null, p2: NSError | null) => void): void;

	executePlanWithCompletionHandler(completionHandler: (p1: AVComposition | null, p2: NSError | null) => void): void;

	initWithDirectoryForTemporaryFiles(directoryForTemporaryFiles: NSURL): this;

	planTrackWithSegmentsGeneratedBy(trackPlan: AVAssetTrackPlan, writingSegmentCallbackBlock: (p1: AVPlannedSegmentWritingRequest) => void): void;
}

export namespace AVAssetWritingPlanner {
	/** The initializer token objects AVAssetWritingPlanner answers to, for [interop.initializer.args]. */
	type Initializers = { directoryForTemporaryFiles: NSURL; };
}

/**
 * @since 27.0
 */
export class AVAssetWritingPlannerProgress extends NSObject {

	readonly overallProgress: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAssetWritingPlannerProgress.Initializers>);

	progressForTrack(assemblyTrackID: number): number;
}

export namespace AVAssetWritingPlannerProgress {
	/** The initializer token objects AVAssetWritingPlannerProgress answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class AVAsynchronousCIImageFilteringRequest extends NSObject implements NSCopying {

	readonly compositionTime: CMTime;

	readonly renderSize: CGSize;

	readonly sourceImage: CIImage;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAsynchronousCIImageFilteringRequest.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	finishWithError(error: NSError): void;

	finishWithImageContext(filteredImage: CIImage, context: CIContext | null): void;
}

export namespace AVAsynchronousCIImageFilteringRequest {
	/** The initializer token objects AVAsynchronousCIImageFilteringRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface AVAsynchronousKeyValueLoading {

	loadValuesAsynchronouslyForKeysCompletionHandler(keys: NSArray<string> | string[], handler: () => void | null): void;

	statusOfValueForKeyError(key: string, error?: interop.Reference<NSError>): AVKeyValueStatus;
}
export var AVAsynchronousKeyValueLoading: {

	prototype: AVAsynchronousKeyValueLoading;
};

/**
 * @since 7.0
 */
export class AVAsynchronousVideoCompositionRequest extends NSObject implements NSCopying {

	readonly compositionTime: CMTime;

	readonly renderContext: AVVideoCompositionRenderContext;

	/**
	 * @since 15.0
	 */
	readonly sourceSampleDataTrackIDs: NSArray<number>;

	readonly sourceTrackIDs: NSArray<number>;

	readonly videoCompositionInstruction: AVVideoCompositionInstructionProtocol;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAsynchronousVideoCompositionRequest.Initializers>);

	/**
	 * @since 26.0
	 */
	attachSpatialVideoConfigurationToPixelBuffer(spatialVideoConfiguration: AVSpatialVideoConfiguration | null, pixelBuffer: any): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	finishCancelledRequest(): void;

	/**
	 * @since 26.0
	 */
	finishWithComposedTaggedBufferGroup(taggedBufferGroup: any): void;

	finishWithComposedVideoFrame(composedVideoFrame: any): void;

	finishWithError(error: NSError): void;

	sourceFrameByTrackID(trackID: number): any | null;

	sourceSampleBufferByTrackID(trackID: number): any | null;

	/**
	 * @since 26.0
	 */
	sourceTaggedBufferGroupByTrackID(trackID: number): any | null;

	/**
	 * @since 15.0
	 */
	sourceTimedMetadataByTrackID(trackID: number): AVTimedMetadataGroup | null;
}

export namespace AVAsynchronousVideoCompositionRequest {
	/** The initializer token objects AVAsynchronousVideoCompositionRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export class AVAudioMix extends NSObject implements NSCopying, NSMutableCopying {

	readonly inputParameters: NSArray<AVAudioMixInputParameters>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioMix.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVAudioMix {
	/** The initializer token objects AVAudioMix answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export class AVAudioMixInputParameters extends NSObject implements NSCopying, NSMutableCopying {

	/**
	 * @since 6.0
	 */
	readonly audioTapProcessor: any | null;

	/**
	 * @since 7.0
	 */
	readonly audioTimePitchAlgorithm: string | null;

	readonly trackID: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVAudioMixInputParameters.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	getVolumeRampForTimeStartVolumeEndVolumeTimeRange(time: CMTime, startVolume: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, endVolume: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, timeRange: interop.Pointer | interop.Reference<CMTimeRange> | ArrayBufferLike | ArrayBufferView | null): boolean;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVAudioMixInputParameters {
	/** The initializer token objects AVAudioMixInputParameters answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 27.0
 */
export const enum AVAudioMixInputParametersTrackID {

	MixID = 0
}

export const enum AVAudioSpatializationFormats {

	None = 0,

	MonoAndStereo = 3,

	Multichannel = 4,

	MonoStereoAndMultichannel = 7
}

/**
 * @since 7.0
 * @deprecated 15.0
 */
export var AVAudioTimePitchAlgorithmLowQualityZeroLatency: string;

/**
 * @since 7.0
 */
export var AVAudioTimePitchAlgorithmSpectral: string;

/**
 * @since 7.0
 */
export var AVAudioTimePitchAlgorithmTimeDomain: string;

/**
 * @since 7.0
 */
export var AVAudioTimePitchAlgorithmVarispeed: string;

/**
 * @since 7.0
 */
export const enum AVAuthorizationStatus {

	NotDetermined = 0,

	Restricted = 1,

	Denied = 2,

	Authorized = 3
}

/**
 * @since 11.0
 */
export class AVCameraCalibrationData extends NSObject {

	readonly extrinsicMatrix: simd_float4x3;

	readonly intrinsicMatrix: simd_float3x3;

	readonly intrinsicMatrixReferenceDimensions: CGSize;

	readonly inverseLensDistortionLookupTable: NSData | null;

	readonly lensDistortionCenter: CGPoint;

	readonly lensDistortionLookupTable: NSData | null;

	readonly pixelSize: number;
}

export namespace AVCameraCalibrationData {
	/** The initializer token objects AVCameraCalibrationData answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class AVCaption extends NSObject implements NSCopying, NSMutableCopying, NSSecureCoding {

	readonly animation: AVCaptionAnimation;

	readonly region: AVCaptionRegion | null;

	readonly text: string;

	readonly textAlignment: AVCaptionTextAlignment;

	readonly timeRange: CMTimeRange;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { text: string; timeRange: CMTimeRange; });

	constructor(args: interop.Args<{}, AVCaption.Initializers>);

	backgroundColorAtIndexRange(index: number, outRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): any | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	decorationAtIndexRange(index: number, outRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): AVCaptionDecoration;

	encodeWithCoder(coder: NSCoder): void;

	fontStyleAtIndexRange(index: number, outRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): AVCaptionFontStyle;

	fontWeightAtIndexRange(index: number, outRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): AVCaptionFontWeight;

	initWithCoder(coder: NSCoder): this;

	initWithTextTimeRange(text: string, timeRange: CMTimeRange): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	rubyAtIndexRange(index: number, outRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): AVCaptionRuby | null;

	textColorAtIndexRange(index: number, outRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): any | null;

	textCombineAtIndexRange(index: number, outRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): AVCaptionTextCombine;
}

export namespace AVCaption {
	/** The initializer token objects AVCaption answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { text: string; timeRange: CMTimeRange; };
}

/**
 * @since 18.0
 */
export const enum AVCaptionAnimation {

	None = 0,

	CharacterReveal = 1
}

/**
 * @since 18.0
 */
export class AVCaptionConversionAdjustment extends NSObject {

	readonly adjustmentType: string;
}

export namespace AVCaptionConversionAdjustment {
	/** The initializer token objects AVCaptionConversionAdjustment answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export var AVCaptionConversionAdjustmentTypeTimeRange: string;

/**
 * @since 18.0
 */
export class AVCaptionConversionTimeRangeAdjustment extends AVCaptionConversionAdjustment {

	readonly durationOffset: CMTime;

	readonly startTimeOffset: CMTime;
}

export namespace AVCaptionConversionTimeRangeAdjustment {
	/** The initializer token objects AVCaptionConversionTimeRangeAdjustment answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class AVCaptionConversionValidator extends NSObject {

	static captionConversionValidatorWithCaptionsTimeRangeConversionSettings(captions: NSArray<AVCaption> | AVCaption[], timeRange: CMTimeRange, conversionSettings: NSDictionary<string, any>): AVCaptionConversionValidator;

	readonly captions: NSArray<AVCaption>;

	readonly status: AVCaptionConversionValidatorStatus;

	readonly timeRange: CMTimeRange;

	readonly warnings: NSArray<AVCaptionConversionWarning>;

	constructor(o: { captions: NSArray<AVCaption> | AVCaption[]; timeRange: CMTimeRange; conversionSettings: NSDictionary<string, any>; });

	constructor(args: interop.Args<{}, AVCaptionConversionValidator.Initializers>);

	initWithCaptionsTimeRangeConversionSettings(captions: NSArray<AVCaption> | AVCaption[], timeRange: CMTimeRange, conversionSettings: NSDictionary<string, any>): this;

	stopValidating(): void;

	validateCaptionConversionWithWarningHandler(handler: (p1: AVCaptionConversionWarning | null) => void): void;
}

export namespace AVCaptionConversionValidator {
	/** The initializer token objects AVCaptionConversionValidator answers to, for [interop.initializer.args]. */
	type Initializers = { captions: NSArray<AVCaption> | AVCaption[]; timeRange: CMTimeRange; conversionSettings: NSDictionary<string, any>; };
}

/**
 * @since 18.0
 */
export const enum AVCaptionConversionValidatorStatus {

	Unknown = 0,

	Validating = 1,

	Completed = 2,

	Stopped = 3
}

/**
 * @since 18.0
 */
export class AVCaptionConversionWarning extends NSObject {

	readonly adjustment: AVCaptionConversionAdjustment | null;

	readonly rangeOfCaptions: NSRange;

	readonly warningType: string;
}

export namespace AVCaptionConversionWarning {
	/** The initializer token objects AVCaptionConversionWarning answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export var AVCaptionConversionWarningTypeExcessMediaData: string;

/**
 * @since 18.0
 */
export const enum AVCaptionDecoration {

	None = 0,

	Underline = 1,

	LineThrough = 2,

	Overline = 4
}

export interface AVCaptionDimension {
	value: number;
	units: AVCaptionUnitsType;
}
export var AVCaptionDimension: interop.StructType<AVCaptionDimension>;

/**
 * @since 18.0
 */
export function AVCaptionDimensionMake(value: number, units: AVCaptionUnitsType): AVCaptionDimension;

/**
 * @since 18.0
 */
export const enum AVCaptionFontStyle {

	Unknown = 0,

	Normal = 1,

	Italic = 2
}

/**
 * @since 18.0
 */
export const enum AVCaptionFontWeight {

	Unknown = 0,

	Normal = 1,

	Bold = 2
}

/**
 * @since 18.0
 */
export class AVCaptionFormatConformer extends NSObject {

	static captionFormatConformerWithConversionSettings(conversionSettings: NSDictionary<string, any>): AVCaptionFormatConformer;

	conformsCaptionsToTimeRange: boolean;

	constructor(o: { conversionSettings: NSDictionary<string, any>; });

	constructor(args: interop.Args<{}, AVCaptionFormatConformer.Initializers>);

	conformedCaptionForCaptionError(caption: AVCaption, error?: interop.Reference<NSError>): AVCaption | null;

	initWithConversionSettings(conversionSettings: NSDictionary<string, any>): this;
}

export namespace AVCaptionFormatConformer {
	/** The initializer token objects AVCaptionFormatConformer answers to, for [interop.initializer.args]. */
	type Initializers = { conversionSettings: NSDictionary<string, any>; };
}

/**
 * @since 18.0
 */
export class AVCaptionGroup extends NSObject {

	readonly captions: NSArray<AVCaption>;

	readonly timeRange: CMTimeRange;

	constructor(); // inherited from NSObject

	constructor(o: { captions: NSArray<AVCaption> | AVCaption[]; timeRange: CMTimeRange; });

	constructor(o: { timeRange: CMTimeRange; });

	constructor(args: interop.Args<{}, AVCaptionGroup.Initializers>);

	initWithCaptionsTimeRange(captions: NSArray<AVCaption> | AVCaption[], timeRange: CMTimeRange): this;

	initWithTimeRange(timeRange: CMTimeRange): this;
}

export namespace AVCaptionGroup {
	/** The initializer token objects AVCaptionGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { captions: NSArray<AVCaption> | AVCaption[]; timeRange: CMTimeRange; } | { timeRange: CMTimeRange; };
}

/**
 * @since 18.0
 */
export class AVCaptionGrouper extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCaptionGrouper.Initializers>);

	addCaption(input: AVCaption): void;

	flushAddedCaptionsIntoGroupsUpToTime(upToTime: CMTime): NSArray<AVCaptionGroup>;
}

export namespace AVCaptionGrouper {
	/** The initializer token objects AVCaptionGrouper answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export var AVCaptionMediaSubTypeKey: string;

/**
 * @since 18.0
 */
export var AVCaptionMediaTypeKey: string;

export interface AVCaptionPoint {
	x: AVCaptionDimension;
	y: AVCaptionDimension;
}
export var AVCaptionPoint: interop.StructType<AVCaptionPoint>;

/**
 * @since 18.0
 */
export function AVCaptionPointMake(x: AVCaptionDimension, y: AVCaptionDimension): AVCaptionPoint;

/**
 * @since 18.0
 */
export class AVCaptionRegion extends NSObject implements NSCopying, NSMutableCopying, NSSecureCoding {

	readonly displayAlignment: AVCaptionRegionDisplayAlignment;

	readonly identifier: string | null;

	readonly origin: AVCaptionPoint;

	readonly scroll: AVCaptionRegionScroll;

	readonly size: AVCaptionSize;

	readonly writingMode: AVCaptionRegionWritingMode;

	static readonly appleITTBottomRegion: AVCaptionRegion;

	static readonly appleITTLeftRegion: AVCaptionRegion;

	static readonly appleITTRightRegion: AVCaptionRegion;

	static readonly appleITTTopRegion: AVCaptionRegion;

	static readonly subRipTextBottomRegion: AVCaptionRegion;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVCaptionRegion.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVCaptionRegion {
	/** The initializer token objects AVCaptionRegion answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export const enum AVCaptionRegionDisplayAlignment {

	Before = 0,

	Center = 1,

	After = 2
}

/**
 * @since 18.0
 */
export const enum AVCaptionRegionScroll {

	None = 0,

	RollUp = 1
}

/**
 * @since 18.0
 */
export const enum AVCaptionRegionWritingMode {

	LeftToRightAndTopToBottom = 0,

	TopToBottomAndRightToLeft = 2
}

/**
 * @since 18.0
 */
export class AVCaptionRenderer extends NSObject {

	static captionPreviewForProfileIDExtendedLanguageTagRenderSize(profileID: string, extendedLanguageTag: string | null, renderSize: CGSize): NSAttributedString;

	/**
	 * @since 18.0
	 */
	bounds: CGRect;

	/**
	 * @since 18.0
	 */
	captions: NSArray<AVCaption>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCaptionRenderer.Initializers>);

	/**
	 * @since 18.0
	 */
	captionSceneChangesInRange(consideredTimeRange: CMTimeRange): NSArray<AVCaptionRendererScene>;

	/**
	 * @since 18.0
	 */
	renderInContextForTime(ctx: any, time: CMTime): void;
}

export namespace AVCaptionRenderer {
	/** The initializer token objects AVCaptionRenderer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export class AVCaptionRendererScene extends NSObject implements NSCopying {

	readonly hasActiveCaptions: boolean;

	readonly needsPeriodicRefresh: boolean;

	readonly timeRange: CMTimeRange;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVCaptionRendererScene {
	/** The initializer token objects AVCaptionRendererScene answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class AVCaptionRuby extends NSObject implements NSCopying, NSSecureCoding {

	readonly alignment: AVCaptionRubyAlignment;

	readonly position: AVCaptionRubyPosition;

	readonly text: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { text: string; });

	constructor(o: { text: string; position: AVCaptionRubyPosition; alignment: AVCaptionRubyAlignment; });

	constructor(args: interop.Args<{}, AVCaptionRuby.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithText(text: string): this;

	initWithTextPositionAlignment(text: string, position: AVCaptionRubyPosition, alignment: AVCaptionRubyAlignment): this;
}

export namespace AVCaptionRuby {
	/** The initializer token objects AVCaptionRuby answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { text: string; } | { text: string; position: AVCaptionRubyPosition; alignment: AVCaptionRubyAlignment; };
}

/**
 * @since 18.0
 */
export const enum AVCaptionRubyAlignment {

	Start = 0,

	Center = 1,

	DistributeSpaceBetween = 2,

	DistributeSpaceAround = 3
}

/**
 * @since 18.0
 */
export const enum AVCaptionRubyPosition {

	Before = 0,

	After = 1
}

export interface AVCaptionSize {
	width: AVCaptionDimension;
	height: AVCaptionDimension;
}
export var AVCaptionSize: interop.StructType<AVCaptionSize>;

/**
 * @since 18.0
 */
export function AVCaptionSizeMake(width: AVCaptionDimension, height: AVCaptionDimension): AVCaptionSize;

/**
 * @since 18.0
 */
export const enum AVCaptionTextAlignment {

	Start = 0,

	End = 1,

	Center = 2,

	Left = 3,

	Right = 4
}

/**
 * @since 18.0
 */
export const enum AVCaptionTextCombine {

	All = -1,

	None = 0,

	OneDigit = 1,

	TwoDigits = 2,

	ThreeDigits = 3,

	FourDigits = 4
}

/**
 * @since 18.0
 */
export var AVCaptionTimeCodeFrameDurationKey: string;

export const enum AVCaptionUnitsType {

	Unspecified = 0,

	Cells = 1,

	Percent = 2
}

/**
 * @since 18.0
 */
export var AVCaptionUseDropFrameTimeCodeKey: string;

/**
 * @since 27.0
 */
export class AVCaptureAncillaryDataEncoder extends NSObject {

	readonly currentUserDefinedAncillaryData: NSDictionary<string, any>;

	enabled: boolean;

	readonly userDefinedAncillaryDataSizeRemaining: number;

	removeRDD18AncillaryDataForTag(tag: number): void;

	setRDD18AncillaryDataForTagError(data: NSData, tag: number, error?: interop.Reference<NSError>): boolean;

	setRDD18AncillaryDataStringForTagError(string: string, tag: number, error?: interop.Reference<NSError>): boolean;

	setUserInstanceUIDForUserUDAMVersion(uuid: NSUUID, version: number): void;
}

export namespace AVCaptureAncillaryDataEncoder {
	/** The initializer token objects AVCaptureAncillaryDataEncoder answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27.0
 */
export var AVCaptureAncillaryDataUserKeyRDD18InstanceUID: string;

/**
 * @since 27.0
 */
export var AVCaptureAncillaryDataUserKeyRDD18UDAMSetVersion: string;

/**
 * @since 27.0
 */
export var AVCaptureAncillaryDataUserKeyRDD18UserItems: string;

/**
 * @since 26.0
 */
export var AVCaptureAspectRatio16x9: string;

/**
 * @since 26.0
 */
export var AVCaptureAspectRatio1x1: string;

/**
 * @since 26.0
 */
export var AVCaptureAspectRatio3x4: string;

/**
 * @since 26.0
 */
export var AVCaptureAspectRatio4x3: string;

/**
 * @since 26.0
 */
export var AVCaptureAspectRatio9x16: string;

/**
 * @since 4.0
 */
export class AVCaptureAudioChannel extends NSObject {

	readonly averagePowerLevel: number;

	readonly peakHoldLevel: number;
}

export namespace AVCaptureAudioChannel {
	/** The initializer token objects AVCaptureAudioChannel answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.0
 */
export class AVCaptureAudioDataOutput extends AVCaptureOutput {

	readonly sampleBufferCallbackQueue: NSObject & OS_dispatch_queue | null;

	readonly sampleBufferDelegate: AVCaptureAudioDataOutputSampleBufferDelegate | null;

	/**
	 * @since 26.0
	 */
	spatialAudioChannelLayoutTag: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCaptureAudioDataOutput.Initializers>);

	/**
	 * @since 7.0
	 */
	recommendedAudioSettingsForAssetWriterWithOutputFileType(outputFileType: string): NSDictionary<string, any> | null;

	setSampleBufferDelegateQueue(sampleBufferDelegate: AVCaptureAudioDataOutputSampleBufferDelegate | null, sampleBufferCallbackQueue: NSObject & OS_dispatch_queue | null): void;
}

export namespace AVCaptureAudioDataOutput {
	/** The initializer token objects AVCaptureAudioDataOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export interface AVCaptureAudioDataOutputSampleBufferDelegate extends NSObjectProtocol {

	captureOutputDidOutputSampleBufferFromConnection?(output: AVCaptureOutput, sampleBuffer: any, connection: AVCaptureConnection): void;
}
export var AVCaptureAudioDataOutputSampleBufferDelegate: {

	prototype: AVCaptureAudioDataOutputSampleBufferDelegate;
};

/**
 * @since 8.0
 */
export class AVCaptureAutoExposureBracketedStillImageSettings extends AVCaptureBracketedStillImageSettings {

	static autoExposureSettingsWithExposureTargetBias(exposureTargetBias: number): AVCaptureAutoExposureBracketedStillImageSettings;

	readonly exposureTargetBias: number;
}

export namespace AVCaptureAutoExposureBracketedStillImageSettings {
	/** The initializer token objects AVCaptureAutoExposureBracketedStillImageSettings answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 7.0
 */
export const enum AVCaptureAutoFocusRangeRestriction {

	None = 0,

	Near = 1,

	Far = 2
}

/**
 * @since 8.0
 */
export const enum AVCaptureAutoFocusSystem {

	None = 0,

	ContrastDetection = 1,

	PhaseDetection = 2
}

/**
 * @since 8.0
 */
export class AVCaptureBracketedStillImageSettings extends NSObject {
}

export namespace AVCaptureBracketedStillImageSettings {
	/** The initializer token objects AVCaptureBracketedStillImageSettings answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27.0
 */
export class AVCaptureBroadcastVideoOutput extends AVCaptureOutput {

	readonly ancillaryDataEncoder: AVCaptureAncillaryDataEncoder;

	readonly delegate: AVCaptureBroadcastVideoOutputDelegate | null;

	readonly delegateCallbackQueue: NSObject & OS_dispatch_queue | null;

	droppedFrameReplacementPolicy: AVCaptureBroadcastVideoOutputDroppedFrameReplacementPolicy;

	maxBufferedFrameCount: number;

	readonly videoSettings: NSDictionary<string, any> | null;

	static readonly maxSupportedBufferedFrameCount: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCaptureBroadcastVideoOutput.Initializers>);

	resetFrameBuffer(): void;

	setDelegateQueue(delegate: AVCaptureBroadcastVideoOutputDelegate | null, delegateCallbackQueue: NSObject & OS_dispatch_queue | null): void;
}

export namespace AVCaptureBroadcastVideoOutput {
	/** The initializer token objects AVCaptureBroadcastVideoOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 27.0
 */
export interface AVCaptureBroadcastVideoOutputDelegate extends NSObjectProtocol {

	broadcastVideoOutputDidDropVideoFrameWithPresentationTimeStampFromConnection?(output: AVCaptureBroadcastVideoOutput, presentationTimeStamp: CMTime, connection: AVCaptureConnection): void;
}
export var AVCaptureBroadcastVideoOutputDelegate: {

	prototype: AVCaptureBroadcastVideoOutputDelegate;
};

/**
 * @since 27.0
 */
export const enum AVCaptureBroadcastVideoOutputDroppedFrameReplacementPolicy {

	RepeatPreviousFrame = 0,

	BlackFrame = 1
}

/**
 * @since 26.0
 */
export const enum AVCaptureCameraLensSmudgeDetectionStatus {

	Disabled = 0,

	SmudgeNotDetected = 1,

	Smudged = 2,

	Unknown = 3
}

/**
 * @since 14.5
 */
export const enum AVCaptureCenterStageControlMode {

	User = 0,

	App = 1,

	Cooperative = 2
}

/**
 * @since 26.0
 */
export const enum AVCaptureCinematicVideoFocusMode {

	None = 0,

	Strong = 1,

	Weak = 2
}

/**
 * @since 10.0
 */
export const enum AVCaptureColorSpace {

	sRGB = 0,

	P3_D65 = 1,

	HLG_BT2020 = 2,

	AppleLog = 3,

	AppleLog2 = 4
}

/**
 * @since 4.0
 */
export class AVCaptureConnection extends NSObject {

	/**
	 * @since 8.0
	 */
	static connectionWithInputPortVideoPreviewLayer(port: AVCaptureInputPort, layer: AVCaptureVideoPreviewLayer): AVCaptureConnection;

	/**
	 * @since 8.0
	 */
	static connectionWithInputPortsOutput(ports: NSArray<AVCaptureInputPort> | AVCaptureInputPort[], output: AVCaptureOutput): AVCaptureConnection;

	readonly active: boolean;

	/**
	 * @since 8.0
	 */
	readonly activeVideoStabilizationMode: AVCaptureVideoStabilizationMode;

	readonly audioChannels: NSArray<AVCaptureAudioChannel>;

	/**
	 * @since 6.0
	 */
	automaticallyAdjustsVideoMirroring: boolean;

	/**
	 * @since 27.0
	 */
	automaticallyEnablesLowLightVideoNoiseReduction: boolean;

	/**
	 * @since 11.0
	 */
	cameraIntrinsicMatrixDeliveryEnabled: boolean;

	/**
	 * @since 11.0
	 */
	readonly cameraIntrinsicMatrixDeliverySupported: boolean;

	enabled: boolean;

	/**
	 * @since 6.0
	 * @deprecated 8.0
	 */
	enablesVideoStabilizationWhenAvailable: boolean;

	readonly inputPorts: NSArray<AVCaptureInputPort>;

	/**
	 * @since 27.0
	 */
	lowLightVideoNoiseReductionEnabled: boolean;

	/**
	 * @since 27.0
	 */
	readonly lowLightVideoNoiseReductionSupported: boolean;

	readonly output: AVCaptureOutput | null;

	/**
	 * @since 8.0
	 */
	preferredVideoStabilizationMode: AVCaptureVideoStabilizationMode;

	/**
	 * @since 5.0
	 * @deprecated 7.0
	 */
	readonly supportsVideoMaxFrameDuration: boolean;

	/**
	 * @since 5.0
	 * @deprecated 7.0
	 */
	readonly supportsVideoMinFrameDuration: boolean;

	readonly supportsVideoMirroring: boolean;

	/**
	 * @since 4.0
	 * @deprecated 17.0
	 */
	readonly supportsVideoOrientation: boolean;

	/**
	 * @since 6.0
	 */
	readonly supportsVideoStabilization: boolean;

	/**
	 * @since 5.0
	 * @deprecated 7.0
	 */
	videoMaxFrameDuration: CMTime;

	/**
	 * @since 5.0
	 */
	readonly videoMaxScaleAndCropFactor: number;

	/**
	 * @since 5.0
	 * @deprecated 7.0
	 */
	videoMinFrameDuration: CMTime;

	videoMirrored: boolean;

	/**
	 * @since 4.0
	 * @deprecated 17.0
	 */
	videoOrientation: AVCaptureVideoOrientation;

	/**
	 * @since 6.0
	 */
	readonly videoPreviewLayer: AVCaptureVideoPreviewLayer | null;

	/**
	 * @since 17.0
	 */
	videoRotationAngle: number;

	/**
	 * @since 5.0
	 */
	videoScaleAndCropFactor: number;

	/**
	 * @since 6.0
	 * @deprecated 8.0
	 */
	readonly videoStabilizationEnabled: boolean;

	/**
	 * @since 8.0
	 */
	constructor(o: { inputPort: AVCaptureInputPort; videoPreviewLayer: AVCaptureVideoPreviewLayer; });

	/**
	 * @since 8.0
	 */
	constructor(o: { inputPorts: NSArray<AVCaptureInputPort> | AVCaptureInputPort[]; output: AVCaptureOutput; });

	constructor(args: interop.Args<{}, AVCaptureConnection.Initializers>);

	/**
	 * @since 8.0
	 */
	initWithInputPortVideoPreviewLayer(port: AVCaptureInputPort, layer: AVCaptureVideoPreviewLayer): this;

	/**
	 * @since 8.0
	 */
	initWithInputPortsOutput(ports: NSArray<AVCaptureInputPort> | AVCaptureInputPort[], output: AVCaptureOutput): this;

	/**
	 * @since 17.0
	 */
	isVideoRotationAngleSupported(videoRotationAngle: number): boolean;
}

export namespace AVCaptureConnection {
	/** The initializer token objects AVCaptureConnection answers to, for [interop.initializer.args]. */
	type Initializers = { inputPort: AVCaptureInputPort; videoPreviewLayer: AVCaptureVideoPreviewLayer; } | { inputPorts: NSArray<AVCaptureInputPort> | AVCaptureInputPort[]; output: AVCaptureOutput; };
}

/**
 * @since 18.0
 */
export class AVCaptureControl extends NSObject {

	enabled: boolean;
}

export namespace AVCaptureControl {
	/** The initializer token objects AVCaptureControl answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export class AVCaptureDataOutputSynchronizer extends NSObject {

	readonly dataOutputs: NSArray<AVCaptureOutput>;

	readonly delegate: AVCaptureDataOutputSynchronizerDelegate | null;

	readonly delegateCallbackQueue: NSObject & OS_dispatch_queue | null;

	constructor(o: { dataOutputs: NSArray<AVCaptureOutput> | AVCaptureOutput[]; });

	constructor(args: interop.Args<{}, AVCaptureDataOutputSynchronizer.Initializers>);

	initWithDataOutputs(dataOutputs: NSArray<AVCaptureOutput> | AVCaptureOutput[]): this;

	setDelegateQueue(delegate: AVCaptureDataOutputSynchronizerDelegate | null, delegateCallbackQueue: NSObject & OS_dispatch_queue | null): void;
}

export namespace AVCaptureDataOutputSynchronizer {
	/** The initializer token objects AVCaptureDataOutputSynchronizer answers to, for [interop.initializer.args]. */
	type Initializers = { dataOutputs: NSArray<AVCaptureOutput> | AVCaptureOutput[]; };
}

/**
 * @since 11.0
 */
export interface AVCaptureDataOutputSynchronizerDelegate extends NSObjectProtocol {

	dataOutputSynchronizerDidOutputSynchronizedDataCollection(synchronizer: AVCaptureDataOutputSynchronizer, synchronizedDataCollection: AVCaptureSynchronizedDataCollection): void;
}
export var AVCaptureDataOutputSynchronizerDelegate: {

	prototype: AVCaptureDataOutputSynchronizerDelegate;
};

/**
 * @since 17.0
 */
export class AVCaptureDeferredPhotoProxy extends AVCapturePhoto {
}

export namespace AVCaptureDeferredPhotoProxy {
	/** The initializer token objects AVCaptureDeferredPhotoProxy answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export class AVCaptureDepthDataOutput extends AVCaptureOutput {

	alwaysDiscardsLateDepthData: boolean;

	readonly delegate: AVCaptureDepthDataOutputDelegate | null;

	readonly delegateCallbackQueue: NSObject & OS_dispatch_queue | null;

	filteringEnabled: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCaptureDepthDataOutput.Initializers>);

	setDelegateCallbackQueue(delegate: AVCaptureDepthDataOutputDelegate | null, callbackQueue: NSObject & OS_dispatch_queue | null): void;
}

export namespace AVCaptureDepthDataOutput {
	/** The initializer token objects AVCaptureDepthDataOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export interface AVCaptureDepthDataOutputDelegate extends NSObjectProtocol {

	depthDataOutputDidDropDepthDataTimestampConnectionReason?(output: AVCaptureDepthDataOutput, depthData: AVDepthData, timestamp: CMTime, connection: AVCaptureConnection, reason: AVCaptureOutputDataDroppedReason): void;

	depthDataOutputDidOutputDepthDataTimestampConnection?(output: AVCaptureDepthDataOutput, depthData: AVDepthData, timestamp: CMTime, connection: AVCaptureConnection): void;
}
export var AVCaptureDepthDataOutputDelegate: {

	prototype: AVCaptureDepthDataOutputDelegate;
};

/**
 * @since 4.0
 */
export class AVCaptureDevice extends NSObject {

	/**
	 * @since 7.0
	 */
	static authorizationStatusForMediaType(mediaType: string): AVAuthorizationStatus;

	/**
	 * @since 10.0
	 */
	static defaultDeviceWithDeviceTypeMediaTypePosition(deviceType: string, mediaType: string | null, position: AVCaptureDevicePosition): AVCaptureDevice | null;

	static defaultDeviceWithMediaType(mediaType: string): AVCaptureDevice | null;

	static deviceWithUniqueID(deviceUniqueID: string): AVCaptureDevice | null;

	/**
	 * @since 4.0
	 * @deprecated 10.0
	 */
	static devices(): NSArray<AVCaptureDevice>;

	/**
	 * @since 4.0
	 * @deprecated 10.0
	 */
	static devicesWithMediaType(mediaType: string): NSArray<AVCaptureDevice>;

	/**
	 * @since 13.0
	 */
	static extrinsicMatrixFromDeviceToDevice(fromDevice: AVCaptureDevice, toDevice: AVCaptureDevice): NSData | null;

	/**
	 * @since 7.0
	 */
	static requestAccessForMediaTypeCompletionHandler(mediaType: string, handler: (p1: boolean) => void): void;

	/**
	 * @since 15.0
	 */
	static showSystemUserInterface(systemUserInterface: AVCaptureSystemUserInterface): void;

	/**
	 * @since 8.0
	 */
	readonly ISO: number;

	/**
	 * @since 10.0
	 */
	activeColorSpace: AVCaptureColorSpace;

	/**
	 * @since 11.0
	 */
	activeDepthDataFormat: AVCaptureDeviceFormat | null;

	/**
	 * @since 12.0
	 */
	activeDepthDataMinFrameDuration: CMTime;

	/**
	 * @since 27.0
	 */
	readonly activeExposureSignals: NSSet<string>;

	/**
	 * @since 7.0
	 */
	activeFormat: AVCaptureDeviceFormat;

	/**
	 * @since 12.0
	 */
	activeMaxExposureDuration: CMTime;

	/**
	 * @since 15.0
	 */
	readonly activePrimaryConstituentDevice: AVCaptureDevice | null;

	/**
	 * @since 15.0
	 */
	readonly activePrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions: AVCapturePrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions;

	/**
	 * @since 15.0
	 */
	readonly activePrimaryConstituentDeviceSwitchingBehavior: AVCapturePrimaryConstituentDeviceSwitchingBehavior;

	/**
	 * @since 7.0
	 */
	activeVideoMaxFrameDuration: CMTime;

	/**
	 * @since 7.0
	 */
	activeVideoMinFrameDuration: CMTime;

	readonly adjustingExposure: boolean;

	readonly adjustingFocus: boolean;

	/**
	 * @since 27.0
	 */
	readonly adjustingSignalCompensationDelayWhileRunningSupported: boolean;

	readonly adjustingWhiteBalance: boolean;

	/**
	 * @since 27.0
	 */
	autoExposureLensApertureRateLimit: number;

	/**
	 * @since 7.0
	 */
	autoFocusRangeRestriction: AVCaptureAutoFocusRangeRestriction;

	/**
	 * @since 7.0
	 */
	readonly autoFocusRangeRestrictionSupported: boolean;

	/**
	 * @since 18.0
	 */
	autoVideoFrameRateEnabled: boolean;

	/**
	 * @since 27.0
	 */
	readonly automaticallyAdjustsExposureDuration: boolean;

	/**
	 * @since 15.4
	 */
	automaticallyAdjustsFaceDrivenAutoExposureEnabled: boolean;

	/**
	 * @since 15.4
	 */
	automaticallyAdjustsFaceDrivenAutoFocusEnabled: boolean;

	/**
	 * @since 27.0
	 */
	readonly automaticallyAdjustsISO: boolean;

	/**
	 * @since 27.0
	 */
	readonly automaticallyAdjustsLensAperture: boolean;

	/**
	 * @since 8.0
	 */
	automaticallyAdjustsVideoHDREnabled: boolean;

	/**
	 * @since 27.0
	 */
	automaticallyEnablesExposureSignals: boolean;

	/**
	 * @since 6.0
	 */
	automaticallyEnablesLowLightBoostWhenAvailable: boolean;

	/**
	 * @since 17.0
	 */
	readonly availableReactionTypes: NSSet<string>;

	/**
	 * @since 18.0
	 */
	readonly backgroundReplacementActive: boolean;

	/**
	 * @since 26.0
	 */
	readonly cameraLensSmudgeDetectionEnabled: boolean;

	/**
	 * @since 26.0
	 */
	readonly cameraLensSmudgeDetectionInterval: CMTime;

	/**
	 * @since 26.0
	 */
	readonly cameraLensSmudgeDetectionStatus: AVCaptureCameraLensSmudgeDetectionStatus;

	/**
	 * @since 17.0
	 */
	readonly canPerformReactionEffects: boolean;

	/**
	 * @since 14.5
	 */
	readonly centerStageActive: boolean;

	/**
	 * @since 16.4
	 */
	centerStageRectOfInterest: CGRect;

	readonly cinematicVideoCaptureSceneMonitoringStatuses: NSSet<string>;

	/**
	 * @since 16.0
	 */
	readonly companionDeskViewCamera: AVCaptureDevice | null;

	readonly connected: boolean;

	/**
	 * @since 13.0
	 */
	readonly constituentDevices: NSArray<AVCaptureDevice>;

	/**
	 * @since 16.0
	 */
	readonly continuityCamera: boolean;

	/**
	 * @since 27.0
	 */
	continuousAutoFocusTrackingEnabled: boolean;

	/**
	 * @since 27.0
	 */
	continuousAutoFocusTrackingLensPositionBias: number;

	/**
	 * @since 27.0
	 */
	readonly continuousAutoFocusTrackingSubjectAcquired: boolean;

	/**
	 * @since 10.0
	 */
	readonly deviceType: string;

	/**
	 * @since 8.0
	 */
	readonly deviceWhiteBalanceGains: AVCaptureWhiteBalanceGains;

	/**
	 * @since 18.0
	 */
	readonly displayVideoZoomFactorMultiplier: number;

	/**
	 * @since 11.0
	 * @deprecated 13.0
	 */
	readonly dualCameraSwitchOverVideoZoomFactor: number;

	readonly dynamicAspectRatio: string | null;

	readonly dynamicDimensions: CMVideoDimensions;

	/**
	 * @since 27.0
	 */
	enabledExposureSignals: NSSet<string>;

	/**
	 * @since 8.0
	 */
	readonly exposureDuration: CMTime;

	exposureMode: AVCaptureExposureMode;

	exposurePointOfInterest: CGPoint;

	readonly exposurePointOfInterestSupported: boolean;

	/**
	 * @since 26.0
	 */
	exposureRectOfInterest: CGRect;

	/**
	 * @since 26.0
	 */
	readonly exposureRectOfInterestSupported: boolean;

	/**
	 * @since 8.0
	 */
	readonly exposureTargetBias: number;

	/**
	 * @since 8.0
	 */
	readonly exposureTargetOffset: number;

	/**
	 * @since 15.4
	 */
	faceDrivenAutoExposureEnabled: boolean;

	/**
	 * @since 15.4
	 */
	faceDrivenAutoFocusEnabled: boolean;

	/**
	 * @since 15.0
	 */
	fallbackPrimaryConstituentDevices: NSArray<AVCaptureDevice>;

	/**
	 * @since 5.0
	 * @deprecated 10.0
	 */
	readonly flashActive: boolean;

	/**
	 * @since 5.0
	 */
	readonly flashAvailable: boolean;

	/**
	 * @since 4.0
	 * @deprecated 10.0
	 */
	flashMode: AVCaptureFlashMode;

	focusMode: AVCaptureFocusMode;

	focusPointOfInterest: CGPoint;

	readonly focusPointOfInterestSupported: boolean;

	/**
	 * @since 26.0
	 */
	focusRectOfInterest: CGRect;

	/**
	 * @since 26.0
	 */
	readonly focusRectOfInterestSupported: boolean;

	/**
	 * @since 26.0
	 */
	readonly followingExternalSyncDevice: boolean;

	/**
	 * @since 7.0
	 */
	readonly formats: NSArray<AVCaptureDeviceFormat>;

	/**
	 * @since 13.0
	 */
	geometricDistortionCorrectionEnabled: boolean;

	/**
	 * @since 13.0
	 */
	readonly geometricDistortionCorrectionSupported: boolean;

	/**
	 * @since 13.0
	 */
	globalToneMappingEnabled: boolean;

	/**
	 * @since 8.0
	 */
	readonly grayWorldDeviceWhiteBalanceGains: AVCaptureWhiteBalanceGains;

	readonly hasFlash: boolean;

	readonly hasTorch: boolean;

	/**
	 * @since 8.0
	 */
	readonly lensAperture: number;

	/**
	 * @since 8.0
	 */
	readonly lensPosition: number;

	readonly localizedName: string;

	/**
	 * @since 10.0
	 */
	readonly lockingFocusWithCustomLensPositionSupported: boolean;

	/**
	 * @since 10.0
	 */
	readonly lockingWhiteBalanceWithCustomDeviceGainsSupported: boolean;

	/**
	 * @since 6.0
	 */
	readonly lowLightBoostEnabled: boolean;

	/**
	 * @since 6.0
	 */
	readonly lowLightBoostSupported: boolean;

	/**
	 * @since 14.0
	 */
	readonly manufacturer: string;

	/**
	 * @since 11.0
	 */
	readonly maxAvailableVideoZoomFactor: number;

	/**
	 * @since 8.0
	 */
	readonly maxExposureTargetBias: number;

	/**
	 * @since 8.0
	 */
	readonly maxWhiteBalanceGain: number;

	/**
	 * @since 11.0
	 */
	readonly minAvailableVideoZoomFactor: number;

	/**
	 * @since 26.0
	 */
	readonly minExposureRectOfInterestSize: CGSize;

	/**
	 * @since 8.0
	 */
	readonly minExposureTargetBias: number;

	/**
	 * @since 26.0
	 */
	readonly minFocusRectOfInterestSize: CGSize;

	/**
	 * @since 26.0
	 */
	readonly minSupportedExternalSyncFrameDuration: CMTime;

	/**
	 * @since 26.0
	 */
	readonly minSupportedLockedVideoFrameDuration: CMTime;

	/**
	 * @since 15.0
	 */
	readonly minimumFocusDistance: number;

	readonly modelID: string;

	/**
	 * @since 26.0
	 */
	readonly nominalFocalLengthIn35mmFilm: number;

	/**
	 * @since 15.0
	 */
	readonly portraitEffectActive: boolean;

	readonly position: AVCaptureDevicePosition;

	/**
	 * @since 15.0
	 */
	readonly primaryConstituentDeviceRestrictedSwitchingBehaviorConditions: AVCapturePrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions;

	/**
	 * @since 15.0
	 */
	readonly primaryConstituentDeviceSwitchingBehavior: AVCapturePrimaryConstituentDeviceSwitchingBehavior;

	/**
	 * @since 27.0
	 */
	readonly primaryConstituentDeviceSwitchingBehaviorLockedWithDeviceSupported: boolean;

	/**
	 * @since 7.0
	 */
	readonly rampingVideoZoom: boolean;

	/**
	 * @since 17.0
	 */
	readonly reactionEffectsInProgress: NSArray<AVCaptureReactionEffectState>;

	readonly smartFramingMonitor: AVCaptureSmartFramingMonitor | null;

	/**
	 * @since 7.0
	 */
	smoothAutoFocusEnabled: boolean;

	/**
	 * @since 7.0
	 */
	readonly smoothAutoFocusSupported: boolean;

	/**
	 * @since 18.0
	 */
	readonly spatialCaptureDiscomfortReasons: NSSet<string>;

	/**
	 * @since 16.0
	 */
	readonly studioLightActive: boolean;

	/**
	 * @since 5.0
	 */
	subjectAreaChangeMonitoringEnabled: boolean;

	/**
	 * @since 27.0
	 */
	readonly supportedExposureSignals: NSSet<string>;

	/**
	 * @since 15.0
	 */
	readonly supportedFallbackPrimaryConstituentDevices: NSArray<AVCaptureDevice>;

	/**
	 * @since 14.0
	 */
	readonly suspended: boolean;

	/**
	 * @since 11.1
	 */
	readonly systemPressureState: AVCaptureSystemPressureState;

	/**
	 * @since 6.0
	 */
	readonly torchActive: boolean;

	/**
	 * @since 5.0
	 */
	readonly torchAvailable: boolean;

	/**
	 * @since 5.0
	 */
	readonly torchLevel: number;

	torchMode: AVCaptureTorchMode;

	readonly uniqueID: string;

	/**
	 * @since 26.0
	 */
	readonly videoFrameDurationLocked: boolean;

	/**
	 * @since 8.0
	 */
	videoHDREnabled: boolean;

	/**
	 * @since 7.0
	 */
	videoZoomFactor: number;

	/**
	 * @since 13.0
	 */
	readonly virtualDevice: boolean;

	/**
	 * @since 13.0
	 */
	readonly virtualDeviceSwitchOverVideoZoomFactors: NSArray<number>;

	whiteBalanceMode: AVCaptureWhiteBalanceMode;

	/**
	 * @since 15.0
	 */
	static readonly activeMicrophoneMode: AVCaptureMicrophoneMode;

	/**
	 * @since 18.0
	 */
	static readonly backgroundReplacementEnabled: boolean;

	/**
	 * @since 14.5
	 */
	static centerStageControlMode: AVCaptureCenterStageControlMode;

	/**
	 * @since 14.5
	 */
	static centerStageEnabled: boolean;

	/**
	 * @since 26.2
	 */
	static readonly edgeLightActive: boolean;

	/**
	 * @since 26.2
	 */
	static readonly edgeLightEnabled: boolean;

	/**
	 * @since 15.0
	 */
	static readonly portraitEffectEnabled: boolean;

	/**
	 * @since 15.0
	 */
	static readonly preferredMicrophoneMode: AVCaptureMicrophoneMode;

	/**
	 * @since 17.0
	 */
	static readonly reactionEffectGesturesEnabled: boolean;

	/**
	 * @since 17.0
	 */
	static readonly reactionEffectsEnabled: boolean;

	/**
	 * @since 16.0
	 */
	static readonly studioLightEnabled: boolean;

	/**
	 * @since 17.0
	 */
	static readonly systemPreferredCamera: AVCaptureDevice | null;

	/**
	 * @since 17.0
	 */
	static userPreferredCamera: AVCaptureDevice | null;

	/**
	 * @since 7.0
	 */
	cancelVideoZoomRamp(): void;

	/**
	 * @since 8.0
	 */
	chromaticityValuesForDeviceWhiteBalanceGains(whiteBalanceGains: AVCaptureWhiteBalanceGains): AVCaptureWhiteBalanceChromaticityValues;

	/**
	 * @since 26.0
	 */
	defaultRectForExposurePointOfInterest(pointOfInterest: CGPoint): CGRect;

	/**
	 * @since 26.0
	 */
	defaultRectForFocusPointOfInterest(pointOfInterest: CGPoint): CGRect;

	/**
	 * @since 8.0
	 */
	deviceWhiteBalanceGainsForChromaticityValues(chromaticityValues: AVCaptureWhiteBalanceChromaticityValues): AVCaptureWhiteBalanceGains;

	/**
	 * @since 8.0
	 */
	deviceWhiteBalanceGainsForTemperatureAndTintValues(tempAndTintValues: AVCaptureWhiteBalanceTemperatureAndTintValues): AVCaptureWhiteBalanceGains;

	hasMediaType(mediaType: string): boolean;

	isExposureModeSupported(exposureMode: AVCaptureExposureMode): boolean;

	/**
	 * @since 4.0
	 * @deprecated 10.0
	 */
	isFlashModeSupported(flashMode: AVCaptureFlashMode): boolean;

	isFocusModeSupported(focusMode: AVCaptureFocusMode): boolean;

	isTorchModeSupported(torchMode: AVCaptureTorchMode): boolean;

	isWhiteBalanceModeSupported(whiteBalanceMode: AVCaptureWhiteBalanceMode): boolean;

	lockForConfiguration(error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 17.0
	 */
	performEffectForReaction(reactionType: string): void;

	/**
	 * @since 7.0
	 */
	rampToVideoZoomFactorWithRate(factor: number, rate: number): void;

	/**
	 * @since 26.0
	 */
	setCameraLensSmudgeDetectionEnabledDetectionInterval(cameraLensSmudgeDetectionEnabled: boolean, detectionInterval: CMTime): void;

	/**
	 * @since 26.0
	 */
	setCinematicVideoFixedFocusAtPointFocusMode(point: CGPoint, focusMode: AVCaptureCinematicVideoFocusMode): void;

	/**
	 * @since 26.0
	 */
	setCinematicVideoTrackingFocusAtPointFocusMode(point: CGPoint, focusMode: AVCaptureCinematicVideoFocusMode): void;

	/**
	 * @since 26.0
	 */
	setCinematicVideoTrackingFocusWithDetectedObjectIDFocusMode(detectedObjectID: number, focusMode: AVCaptureCinematicVideoFocusMode): void;

	setDynamicAspectRatioCompletionHandler(dynamicAspectRatio: string, handler: (p1: CMTime, p2: NSError | null) => void | null): void;

	/**
	 * @since 8.0
	 */
	setExposureModeCustomWithDurationISOCompletionHandler(duration: CMTime, ISO: number, handler: (p1: CMTime) => void | null): void;

	/**
	 * @since 27.0
	 */
	setExposureModeCustomWithLensApertureDurationISOCompletionHandler(lensAperture: number, duration: CMTime, ISO: number, handler: (p1: CMTime) => void | null): void;

	/**
	 * @since 8.0
	 */
	setExposureTargetBiasCompletionHandler(bias: number, handler: (p1: CMTime) => void | null): void;

	/**
	 * @since 8.0
	 */
	setFocusModeLockedWithLensPositionCompletionHandler(lensPosition: number, handler: (p1: CMTime) => void | null): void;

	/**
	 * @since 27.0
	 */
	setPrimaryConstituentDeviceSwitchingBehaviorLockedWithDevice(device: AVCaptureDevice): void;

	/**
	 * @since 15.0
	 */
	setPrimaryConstituentDeviceSwitchingBehaviorRestrictedSwitchingBehaviorConditions(switchingBehavior: AVCapturePrimaryConstituentDeviceSwitchingBehavior, restrictedSwitchingBehaviorConditions: AVCapturePrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions): void;

	/**
	 * @since 6.0
	 */
	setTorchModeOnWithLevelError(torchLevel: number, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 8.0
	 */
	setWhiteBalanceModeLockedWithDeviceWhiteBalanceGainsCompletionHandler(whiteBalanceGains: AVCaptureWhiteBalanceGains, handler: (p1: CMTime) => void | null): void;

	/**
	 * @since 26.0
	 */
	setWhiteBalanceModeLockedWithDeviceWhiteBalanceTemperatureAndTintValuesCompletionHandler(whiteBalanceTemperatureAndTintValues: AVCaptureWhiteBalanceTemperatureAndTintValues, handler: (p1: CMTime) => void | null): void;

	supportsAVCaptureSessionPreset(preset: string): boolean;

	/**
	 * @since 8.0
	 */
	temperatureAndTintValuesForDeviceWhiteBalanceGains(whiteBalanceGains: AVCaptureWhiteBalanceGains): AVCaptureWhiteBalanceTemperatureAndTintValues;

	unlockForConfiguration(): void;
}

export namespace AVCaptureDevice {
	/** The initializer token objects AVCaptureDevice answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class AVCaptureDeviceDiscoverySession extends NSObject {

	static discoverySessionWithDeviceTypesMediaTypePosition(deviceTypes: NSArray<string> | string[], mediaType: string | null, position: AVCaptureDevicePosition): AVCaptureDeviceDiscoverySession;

	readonly devices: NSArray<AVCaptureDevice>;

	/**
	 * @since 13.0
	 */
	readonly supportedMultiCamDeviceSets: NSArray<NSSet<AVCaptureDevice>>;
}

export namespace AVCaptureDeviceDiscoverySession {
	/** The initializer token objects AVCaptureDeviceDiscoverySession answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27.0
 */
export var AVCaptureDeviceExposureSignalDocument: string;

/**
 * @since 27.0
 */
export var AVCaptureDeviceExposureSignalFlicker: string;

/**
 * @since 27.0
 */
export var AVCaptureDeviceExposureSignalGroupPhoto: string;

/**
 * @since 27.0
 */
export var AVCaptureDeviceExposureSignalStarburst: string;

/**
 * @since 27.0
 */
export var AVCaptureDeviceExposureSignalSubjectMotion: string;

/**
 * @since 7.0
 */
export class AVCaptureDeviceFormat extends NSObject {

	/**
	 * @since 8.0
	 */
	readonly autoFocusSystem: AVCaptureAutoFocusSystem;

	/**
	 * @since 18.0
	 */
	readonly autoVideoFrameRateSupported: boolean;

	/**
	 * @since 18.0
	 */
	readonly backgroundReplacementSupported: boolean;

	/**
	 * @since 26.0
	 */
	readonly cameraLensSmudgeDetectionSupported: boolean;

	/**
	 * @since 14.5
	 */
	readonly centerStageSupported: boolean;

	/**
	 * @since 26.0
	 */
	readonly cinematicVideoCaptureSupported: boolean;

	/**
	 * @since 27.0
	 */
	readonly cinematicVideoMetadataCaptureSupported: boolean;

	/**
	 * @since 27.0
	 */
	readonly continuousAutoFocusTrackingSupported: boolean;

	/**
	 * @since 27.0
	 */
	readonly defaultLensAperture: number;

	/**
	 * @since 26.0
	 */
	readonly defaultSimulatedAperture: number;

	/**
	 * @since 26.2
	 */
	readonly edgeLightSupported: boolean;

	readonly formatDescription: any;

	/**
	 * @since 13.0
	 */
	readonly geometricDistortionCorrectedVideoFieldOfView: number;

	/**
	 * @since 13.0
	 */
	readonly globalToneMappingSupported: boolean;

	/**
	 * @since 15.0
	 */
	readonly highPhotoQualitySupported: boolean;

	/**
	 * @since 8.0
	 * @deprecated 16.0
	 */
	readonly highResolutionStillImageDimensions: CMVideoDimensions;

	/**
	 * @since 13.0
	 */
	readonly highestPhotoQualitySupported: boolean;

	/**
	 * @since 27.0
	 */
	readonly lowLightVideoNoiseReductionSupported: boolean;

	/**
	 * @since 8.0
	 */
	readonly maxExposureDuration: CMTime;

	/**
	 * @since 8.0
	 */
	readonly maxISO: number;

	/**
	 * @since 27.0
	 */
	readonly maxLensAperture: number;

	/**
	 * @since 26.0
	 */
	readonly maxSimulatedAperture: number;

	readonly mediaType: string;

	/**
	 * @since 8.0
	 */
	readonly minExposureDuration: CMTime;

	/**
	 * @since 8.0
	 */
	readonly minISO: number;

	/**
	 * @since 27.0
	 */
	readonly minLensAperture: number;

	/**
	 * @since 26.0
	 */
	readonly minSimulatedAperture: number;

	/**
	 * @since 13.0
	 */
	readonly multiCamSupported: boolean;

	/**
	 * @since 15.0
	 */
	readonly portraitEffectSupported: boolean;

	/**
	 * @since 12.0
	 */
	readonly portraitEffectsMatteStillImageDeliverySupported: boolean;

	/**
	 * @since 17.0
	 */
	readonly reactionEffectsSupported: boolean;

	/**
	 * @since 27.0
	 */
	readonly recommendedLensApertureStops: NSArray<number>;

	/**
	 * @since 16.0
	 */
	readonly secondaryNativeResolutionZoomFactors: NSArray<number>;

	readonly smartFramingSupported: boolean;

	readonly spatialVideoCaptureSupported: boolean;

	/**
	 * @since 16.0
	 */
	readonly studioLightSupported: boolean;

	/**
	 * @since 10.0
	 */
	readonly supportedColorSpaces: NSArray<number>;

	/**
	 * @since 11.0
	 */
	readonly supportedDepthDataFormats: NSArray<AVCaptureDeviceFormat>;

	readonly supportedDynamicAspectRatios: NSArray<string>;

	/**
	 * @since 16.0
	 */
	readonly supportedMaxPhotoDimensions: NSArray<NSValue>;

	/**
	 * @since 16.0
	 * @deprecated 17.2
	 */
	readonly supportedVideoZoomFactorsForDepthDataDelivery: NSArray<number>;

	/**
	 * @since 17.2
	 */
	readonly supportedVideoZoomRangesForDepthDataDelivery: NSArray<AVZoomRange>;

	/**
	 * @since 18.0
	 */
	readonly systemRecommendedExposureBiasRange: AVExposureBiasRange | null;

	/**
	 * @since 18.0
	 */
	readonly systemRecommendedVideoZoomRange: AVZoomRange | null;

	/**
	 * @since 11.0
	 */
	readonly unsupportedCaptureOutputClasses: NSArray<typeof NSObject>;

	readonly videoBinned: boolean;

	readonly videoFieldOfView: number;

	/**
	 * @since 18.0
	 */
	readonly videoFrameRateRangeForBackgroundReplacement: AVFrameRateRange | null;

	/**
	 * @since 14.5
	 */
	readonly videoFrameRateRangeForCenterStage: AVFrameRateRange | null;

	/**
	 * @since 26.0
	 */
	readonly videoFrameRateRangeForCinematicVideo: AVFrameRateRange | null;

	/**
	 * @since 15.0
	 */
	readonly videoFrameRateRangeForPortraitEffect: AVFrameRateRange | null;

	/**
	 * @since 17.0
	 */
	readonly videoFrameRateRangeForReactionEffectsInProgress: AVFrameRateRange | null;

	/**
	 * @since 16.0
	 */
	readonly videoFrameRateRangeForStudioLight: AVFrameRateRange | null;

	/**
	 * @since 8.0
	 */
	readonly videoHDRSupported: boolean;

	readonly videoMaxZoomFactor: number;

	/**
	 * @since 14.5
	 */
	readonly videoMaxZoomFactorForCenterStage: number;

	/**
	 * @since 26.0
	 */
	readonly videoMaxZoomFactorForCinematicVideo: number;

	/**
	 * @since 11.0
	 * @deprecated 16.0
	 */
	readonly videoMaxZoomFactorForDepthDataDelivery: number;

	/**
	 * @since 14.5
	 */
	readonly videoMinZoomFactorForCenterStage: number;

	/**
	 * @since 26.0
	 */
	readonly videoMinZoomFactorForCinematicVideo: number;

	/**
	 * @since 11.0
	 * @deprecated 16.0
	 */
	readonly videoMinZoomFactorForDepthDataDelivery: number;

	/**
	 * @since 7.0
	 * @deprecated 8.0
	 */
	readonly videoStabilizationSupported: boolean;

	readonly videoSupportedFrameRateRanges: NSArray<AVFrameRateRange>;

	readonly videoZoomFactorUpscaleThreshold: number;

	/**
	 * @since 17.2
	 */
	readonly zoomFactorsOutsideOfVideoZoomRangesForDepthDeliverySupported: boolean;

	/**
	 * @since 8.0
	 */
	isVideoStabilizationModeSupported(videoStabilizationMode: AVCaptureVideoStabilizationMode): boolean;

	/**
	 * @since 27.0
	 */
	supportsExposureModeCustomWithLensApertureDurationISO(lensAperture: number, duration: CMTime, ISO: number): boolean;

	videoFieldOfViewForAspectRatioGeometricDistortionCorrected(aspectRatio: string, geometricDistortionCorrected: boolean): number;
}

export namespace AVCaptureDeviceFormat {
	/** The initializer token objects AVCaptureDeviceFormat answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.0
 */
export class AVCaptureDeviceInput extends AVCaptureInput {

	static deviceInputWithDeviceError(device: AVCaptureDevice, error?: interop.Reference<NSError>): AVCaptureDeviceInput;

	/**
	 * @since 26.0
	 */
	readonly activeExternalSyncVideoFrameDuration: CMTime;

	/**
	 * @since 26.0
	 */
	activeLockedVideoFrameDuration: CMTime;

	/**
	 * @since 26.4
	 */
	audioZoomEnabled: boolean;

	/**
	 * @since 26.4
	 */
	readonly audioZoomSupported: boolean;

	/**
	 * @since 26.0
	 */
	cinematicVideoCaptureEnabled: boolean;

	/**
	 * @since 26.0
	 */
	readonly cinematicVideoCaptureSupported: boolean;

	readonly device: AVCaptureDevice;

	/**
	 * @since 26.0
	 */
	readonly externalSyncDevice: AVExternalSyncDevice | null;

	/**
	 * @since 26.0
	 */
	readonly externalSyncSupported: boolean;

	/**
	 * @since 26.0
	 */
	readonly lockedVideoFrameDurationSupported: boolean;

	/**
	 * @since 18.0
	 */
	multichannelAudioMode: AVCaptureMultichannelAudioMode;

	/**
	 * @since 26.0
	 */
	simulatedAperture: number;

	/**
	 * @since 12.0
	 */
	unifiedAutoExposureDefaultsEnabled: boolean;

	/**
	 * @since 13.0
	 */
	videoMinFrameDurationOverride: CMTime;

	/**
	 * @since 18.0
	 */
	windNoiseRemovalEnabled: boolean;

	/**
	 * @since 18.0
	 */
	readonly windNoiseRemovalSupported: boolean;

	constructor(o: { device: AVCaptureDevice; });

	constructor(args: interop.Args<{}, AVCaptureDeviceInput.Initializers>);

	/**
	 * @since 26.0
	 */
	followExternalSyncDeviceVideoFrameDurationDelegate(externalSyncDevice: AVExternalSyncDevice, frameDuration: CMTime, delegate: AVExternalSyncDeviceDelegate | null): void;

	initWithDeviceError(device: AVCaptureDevice, error?: interop.Reference<NSError>): this;

	/**
	 * @since 18.0
	 */
	isMultichannelAudioModeSupported(multichannelAudioMode: AVCaptureMultichannelAudioMode): boolean;

	/**
	 * @since 13.0
	 */
	portsWithMediaTypeSourceDeviceTypeSourceDevicePosition(mediaType: string | null, sourceDeviceType: string | null, sourceDevicePosition: AVCaptureDevicePosition): NSArray<AVCaptureInputPort>;

	/**
	 * @since 26.0
	 */
	unfollowExternalSyncDevice(): void;
}

export namespace AVCaptureDeviceInput {
	/** The initializer token objects AVCaptureDeviceInput answers to, for [interop.initializer.args]. */
	type Initializers = { device: AVCaptureDevice; };
}

/**
 * @since 4.0
 */
export const enum AVCaptureDevicePosition {

	Unspecified = 0,

	Back = 1,

	Front = 2
}

/**
 * @since 17.0
 */
export class AVCaptureDeviceRotationCoordinator extends NSObject {

	readonly device: AVCaptureDevice | null;

	readonly previewLayer: CALayer | null;

	readonly videoRotationAngleForHorizonLevelCapture: number;

	readonly videoRotationAngleForHorizonLevelPreview: number;

	constructor(o: { device: AVCaptureDevice; previewLayer: CALayer | null; });

	constructor(args: interop.Args<{}, AVCaptureDeviceRotationCoordinator.Initializers>);

	initWithDevicePreviewLayer(device: AVCaptureDevice, previewLayer: CALayer | null): this;

	/**
	 * @since 27.0
	 */
	videoRotationAngleRelativeToDeviceOrientation(deviceOrientation: AVCaptureVideoOrientation): number;
}

export namespace AVCaptureDeviceRotationCoordinator {
	/** The initializer token objects AVCaptureDeviceRotationCoordinator answers to, for [interop.initializer.args]. */
	type Initializers = { device: AVCaptureDevice; previewLayer: CALayer | null; };
}

/**
 * @since 5.0
 */
export var AVCaptureDeviceSubjectAreaDidChangeNotification: string;

/**
 * @since 10.2
 */
export var AVCaptureDeviceTypeBuiltInDualCamera: string;

/**
 * @since 13.0
 */
export var AVCaptureDeviceTypeBuiltInDualWideCamera: string;

/**
 * @since 10.0
 * @deprecated 10.2
 */
export var AVCaptureDeviceTypeBuiltInDuoCamera: string;

/**
 * @since 27.1
 */
export var AVCaptureDeviceTypeBuiltInInnerUltraWideCamera: string;

/**
 * @since 15.4
 */
export var AVCaptureDeviceTypeBuiltInLiDARDepthCamera: string;

/**
 * @since 10.0
 * @deprecated 17.0
 */
export var AVCaptureDeviceTypeBuiltInMicrophone: string;

/**
 * @since 27.1
 */
export var AVCaptureDeviceTypeBuiltInOuterUltraWideCamera: string;

/**
 * @since 10.0
 */
export var AVCaptureDeviceTypeBuiltInTelephotoCamera: string;

/**
 * @since 13.0
 */
export var AVCaptureDeviceTypeBuiltInTripleCamera: string;

/**
 * @since 11.1
 */
export var AVCaptureDeviceTypeBuiltInTrueDepthCamera: string;

/**
 * @since 13.0
 */
export var AVCaptureDeviceTypeBuiltInUltraWideCamera: string;

/**
 * @since 10.0
 */
export var AVCaptureDeviceTypeBuiltInWideAngleCamera: string;

/**
 * @since 17.0
 */
export var AVCaptureDeviceTypeContinuityCamera: string;

/**
 * @since 17.0
 */
export var AVCaptureDeviceTypeExternal: string;

/**
 * @since 17.0
 */
export var AVCaptureDeviceTypeMicrophone: string;

/**
 * @since 4.0
 */
export var AVCaptureDeviceWasConnectedNotification: string;

/**
 * @since 4.0
 */
export var AVCaptureDeviceWasDisconnectedNotification: string;

/**
 * @since 27.0
 */
export var AVCaptureExposureDurationAuto: CMTime;

/**
 * @since 8.0
 */
export var AVCaptureExposureDurationCurrent: CMTime;

/**
 * @since 4.0
 */
export const enum AVCaptureExposureMode {

	Locked = 0,

	AutoExpose = 1,

	ContinuousAutoExposure = 2,

	Custom = 3
}

/**
 * @since 8.0
 */
export var AVCaptureExposureTargetBiasCurrent: number;

/**
 * @since 26.0
 */
export class AVCaptureExternalDisplayConfiguration extends NSObject {

	bypassColorSpaceConversion: boolean;

	preferredResolution: CMVideoDimensions;

	shouldMatchFrameRate: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCaptureExternalDisplayConfiguration.Initializers>);
}

export namespace AVCaptureExternalDisplayConfiguration {
	/** The initializer token objects AVCaptureExternalDisplayConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export class AVCaptureExternalDisplayConfigurator extends NSObject {

	readonly active: boolean;

	readonly activeExternalDisplayFrameRate: number;

	readonly device: AVCaptureDevice | null;

	readonly previewLayer: CALayer | null;

	static readonly shouldMatchFrameRateSupported: boolean;

	static readonly supportsBypassingColorSpaceConversion: boolean;

	static readonly supportsPreferredResolution: boolean;

	constructor(o: { device: AVCaptureDevice; previewLayer: CALayer; configuration: AVCaptureExternalDisplayConfiguration; });

	constructor(args: interop.Args<{}, AVCaptureExternalDisplayConfigurator.Initializers>);

	initWithDevicePreviewLayerConfiguration(device: AVCaptureDevice, previewLayer: CALayer, configuration: AVCaptureExternalDisplayConfiguration): this;

	stop(): void;
}

export namespace AVCaptureExternalDisplayConfigurator {
	/** The initializer token objects AVCaptureExternalDisplayConfigurator answers to, for [interop.initializer.args]. */
	type Initializers = { device: AVCaptureDevice; previewLayer: CALayer; configuration: AVCaptureExternalDisplayConfiguration; };
}

/**
 * @since 4.0
 */
export class AVCaptureFileOutput extends AVCaptureOutput {

	maxRecordedDuration: CMTime;

	maxRecordedFileSize: number;

	minFreeDiskSpaceLimit: number;

	readonly outputFileURL: NSURL | null;

	readonly recordedDuration: CMTime;

	readonly recordedFileSize: number;

	readonly recording: boolean;

	/**
	 * @since 18.0
	 */
	readonly recordingPaused: boolean;

	/**
	 * @since 18.0
	 */
	pauseRecording(): void;

	/**
	 * @since 18.0
	 */
	resumeRecording(): void;

	startRecordingToOutputFileURLRecordingDelegate(outputFileURL: NSURL, delegate: AVCaptureFileOutputRecordingDelegate): void;

	stopRecording(): void;
}

export namespace AVCaptureFileOutput {
	/** The initializer token objects AVCaptureFileOutput answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.0
 */
export interface AVCaptureFileOutputRecordingDelegate extends NSObjectProtocol {

	captureOutputDidFinishRecordingToOutputFileAtURLFromConnectionsError(output: AVCaptureFileOutput, outputFileURL: NSURL, connections: NSArray<AVCaptureConnection> | AVCaptureConnection[], error: NSError | null): void;

	/**
	 * @since 18.0
	 */
	captureOutputDidPauseRecordingToOutputFileAtURLFromConnections?(output: AVCaptureFileOutput, fileURL: NSURL, connections: NSArray<AVCaptureConnection> | AVCaptureConnection[]): void;

	/**
	 * @since 18.0
	 */
	captureOutputDidResumeRecordingToOutputFileAtURLFromConnections?(output: AVCaptureFileOutput, fileURL: NSURL, connections: NSArray<AVCaptureConnection> | AVCaptureConnection[]): void;

	captureOutputDidStartRecordingToOutputFileAtURLFromConnections?(output: AVCaptureFileOutput, fileURL: NSURL, connections: NSArray<AVCaptureConnection> | AVCaptureConnection[]): void;

	/**
	 * @since 18.2
	 */
	captureOutputDidStartRecordingToOutputFileAtURLStartPTSFromConnections?(output: AVCaptureFileOutput, fileURL: NSURL, startPTS: CMTime, connections: NSArray<AVCaptureConnection> | AVCaptureConnection[]): void;
}
export var AVCaptureFileOutputRecordingDelegate: {

	prototype: AVCaptureFileOutputRecordingDelegate;
};

/**
 * @since 4.0
 */
export const enum AVCaptureFlashMode {

	Off = 0,

	On = 1,

	Auto = 2
}

/**
 * @since 4.0
 */
export const enum AVCaptureFocusMode {

	Locked = 0,

	AutoFocus = 1,

	ContinuousAutoFocus = 2
}

/**
 * @since 26.0
 */
export class AVCaptureFraming extends NSObject {

	readonly aspectRatio: string;

	readonly zoomFactor: number;
}

export namespace AVCaptureFraming {
	/** The initializer token objects AVCaptureFraming answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27.0
 */
export var AVCaptureISOAuto: number;

/**
 * @since 8.0
 */
export var AVCaptureISOCurrent: number;

/**
 * @since 18.0
 */
export class AVCaptureIndexPicker extends AVCaptureControl {

	accessibilityIdentifier: string | null;

	readonly localizedIndexTitles: NSArray<string>;

	readonly localizedTitle: string;

	readonly numberOfIndexes: number;

	selectedIndex: number;

	readonly symbolName: string;

	constructor(o: { localizedTitle: string; symbolName: string; localizedIndexTitles: NSArray<string> | string[]; });

	constructor(o: { localizedTitle: string; symbolName: string; numberOfIndexes: number; });

	constructor(o: { localizedTitle: string; symbolName: string; numberOfIndexes: number; localizedTitleTransform: (p1: number) => string; });

	constructor(args: interop.Args<{}, AVCaptureIndexPicker.Initializers>);

	initWithLocalizedTitleSymbolNameLocalizedIndexTitles(localizedTitle: string, symbolName: string, localizedIndexTitles: NSArray<string> | string[]): this;

	initWithLocalizedTitleSymbolNameNumberOfIndexes(localizedTitle: string, symbolName: string, numberOfIndexes: number): this;

	initWithLocalizedTitleSymbolNameNumberOfIndexesLocalizedTitleTransform(localizedTitle: string, symbolName: string, numberOfIndexes: number, localizedTitleTransform: (p1: number) => string): this;

	setActionQueueAction(actionQueue: NSObject & OS_dispatch_queue, action: (p1: number) => void): void;
}

export namespace AVCaptureIndexPicker {
	/** The initializer token objects AVCaptureIndexPicker answers to, for [interop.initializer.args]. */
	type Initializers = { localizedTitle: string; symbolName: string; localizedIndexTitles: NSArray<string> | string[]; } | { localizedTitle: string; symbolName: string; numberOfIndexes: number; } | { localizedTitle: string; symbolName: string; numberOfIndexes: number; localizedTitleTransform: (p1: number) => string; };
}

/**
 * @since 4.0
 */
export class AVCaptureInput extends NSObject {

	readonly ports: NSArray<AVCaptureInputPort>;
}

export namespace AVCaptureInput {
	/** The initializer token objects AVCaptureInput answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.0
 */
export class AVCaptureInputPort extends NSObject {

	/**
	 * @since 7.0
	 */
	readonly clock: any | null;

	enabled: boolean;

	readonly formatDescription: any | null;

	readonly input: AVCaptureInput;

	readonly mediaType: string;

	/**
	 * @since 13.0
	 */
	readonly sourceDevicePosition: AVCaptureDevicePosition;

	/**
	 * @since 13.0
	 */
	readonly sourceDeviceType: string | null;
}

export namespace AVCaptureInputPort {
	/** The initializer token objects AVCaptureInputPort answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.0
 */
export var AVCaptureInputPortFormatDescriptionDidChangeNotification: string;

/**
 * @since 27.0
 */
export var AVCaptureLensApertureAuto: number;

/**
 * @since 27.0
 */
export var AVCaptureLensApertureCurrent: number;

/**
 * @since 8.0
 */
export var AVCaptureLensPositionCurrent: number;

/**
 * @since 11.0
 */
export const enum AVCaptureLensStabilizationStatus {

	Unsupported = 0,

	Off = 1,

	Active = 2,

	OutOfRange = 3,

	Unavailable = 4
}

/**
 * @since 8.0
 */
export class AVCaptureManualExposureBracketedStillImageSettings extends AVCaptureBracketedStillImageSettings {

	static manualExposureSettingsWithExposureDurationISO(duration: CMTime, ISO: number): AVCaptureManualExposureBracketedStillImageSettings;

	readonly ISO: number;

	readonly exposureDuration: CMTime;
}

export namespace AVCaptureManualExposureBracketedStillImageSettings {
	/** The initializer token objects AVCaptureManualExposureBracketedStillImageSettings answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 6.0
 */
export var AVCaptureMaxAvailableTorchLevel: number;

/**
 * @since 9.0
 */
export class AVCaptureMetadataInput extends AVCaptureInput {

	static metadataInputWithFormatDescriptionClock(desc: any, clock: any): AVCaptureMetadataInput;

	constructor(o: { formatDescription: any; clock: any; });

	constructor(args: interop.Args<{}, AVCaptureMetadataInput.Initializers>);

	appendTimedMetadataGroupError(metadata: AVTimedMetadataGroup, error?: interop.Reference<NSError>): boolean;

	initWithFormatDescriptionClock(desc: any, clock: any): this;
}

export namespace AVCaptureMetadataInput {
	/** The initializer token objects AVCaptureMetadataInput answers to, for [interop.initializer.args]. */
	type Initializers = { formatDescription: any; clock: any; };
}

/**
 * @since 6.0
 */
export class AVCaptureMetadataOutput extends AVCaptureOutput {

	readonly availableMetadataObjectTypes: NSArray<string>;

	metadataObjectTypes: NSArray<string>;

	readonly metadataObjectsCallbackQueue: NSObject & OS_dispatch_queue | null;

	readonly metadataObjectsDelegate: AVCaptureMetadataOutputObjectsDelegate | null;

	/**
	 * @since 7.0
	 */
	rectOfInterest: CGRect;

	/**
	 * @since 26.0
	 */
	readonly requiredMetadataObjectTypesForCinematicVideoCapture: NSArray<string>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCaptureMetadataOutput.Initializers>);

	setMetadataObjectsDelegateQueue(objectsDelegate: AVCaptureMetadataOutputObjectsDelegate | null, objectsCallbackQueue: NSObject & OS_dispatch_queue | null): void;
}

export namespace AVCaptureMetadataOutput {
	/** The initializer token objects AVCaptureMetadataOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 6.0
 */
export interface AVCaptureMetadataOutputObjectsDelegate extends NSObjectProtocol {

	captureOutputDidOutputMetadataObjectsFromConnection?(output: AVCaptureOutput, metadataObjects: NSArray<AVMetadataObject> | AVMetadataObject[], connection: AVCaptureConnection): void;
}
export var AVCaptureMetadataOutputObjectsDelegate: {

	prototype: AVCaptureMetadataOutputObjectsDelegate;
};

/**
 * @since 15.0
 */
export const enum AVCaptureMicrophoneMode {

	Standard = 0,

	WideSpectrum = 1,

	VoiceIsolation = 2
}

/**
 * @since 4.0
 */
export class AVCaptureMovieFileOutput extends AVCaptureFileOutput {

	/**
	 * @since 27.0
	 */
	automaticallyAdjustsCinematicVideoMetadataCaptureEnabled: boolean;

	/**
	 * @since 10.0
	 */
	readonly availableVideoCodecTypes: NSArray<string>;

	/**
	 * @since 27.0
	 */
	cinematicVideoMetadataCaptureEnabled: boolean;

	/**
	 * @since 27.0
	 */
	readonly cinematicVideoMetadataCaptureSupported: boolean;

	metadata: NSArray<AVMetadataItem> | null;

	movieFragmentInterval: CMTime;

	/**
	 * @since 15.0
	 */
	readonly primaryConstituentDeviceRestrictedSwitchingBehaviorConditionsForRecording: AVCapturePrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions;

	/**
	 * @since 15.0
	 */
	readonly primaryConstituentDeviceSwitchingBehaviorForRecording: AVCapturePrimaryConstituentDeviceSwitchingBehavior;

	/**
	 * @since 15.0
	 */
	primaryConstituentDeviceSwitchingBehaviorForRecordingEnabled: boolean;

	/**
	 * @since 27.0
	 */
	readonly proVideoStorageSupported: boolean;

	/**
	 * @since 18.0
	 */
	spatialVideoCaptureEnabled: boolean;

	/**
	 * @since 18.0
	 */
	readonly spatialVideoCaptureSupported: boolean;

	/**
	 * @since 27.0
	 */
	usesProVideoStorage: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCaptureMovieFileOutput.Initializers>);

	/**
	 * @since 10.0
	 */
	outputSettingsForConnection(connection: AVCaptureConnection): NSDictionary<string, any>;

	/**
	 * @since 9.0
	 */
	recordsVideoOrientationAndMirroringChangesAsMetadataTrackForConnection(connection: AVCaptureConnection): boolean;

	/**
	 * @since 10.0
	 */
	setOutputSettingsForConnection(outputSettings: NSDictionary<string, any> | null, connection: AVCaptureConnection): void;

	/**
	 * @since 15.0
	 */
	setPrimaryConstituentDeviceSwitchingBehaviorForRecordingRestrictedSwitchingBehaviorConditions(switchingBehavior: AVCapturePrimaryConstituentDeviceSwitchingBehavior, restrictedSwitchingBehaviorConditions: AVCapturePrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions): void;

	/**
	 * @since 9.0
	 */
	setRecordsVideoOrientationAndMirroringChangesAsMetadataTrackForConnection(doRecordChanges: boolean, connection: AVCaptureConnection): void;

	/**
	 * @since 12.0
	 */
	supportedOutputSettingsKeysForConnection(connection: AVCaptureConnection): NSArray<string>;
}

export namespace AVCaptureMovieFileOutput {
	/** The initializer token objects AVCaptureMovieFileOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class AVCaptureMultiCamSession extends AVCaptureSession {

	readonly systemPressureCost: number;

	static readonly multiCamSupported: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCaptureMultiCamSession.Initializers>);
}

export namespace AVCaptureMultiCamSession {
	/** The initializer token objects AVCaptureMultiCamSession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export const enum AVCaptureMultichannelAudioMode {

	None = 0,

	Stereo = 1,

	FirstOrderAmbisonics = 2
}

/**
 * @since 4.0
 */
export class AVCaptureOutput extends NSObject {

	readonly connections: NSArray<AVCaptureConnection>;

	/**
	 * @since 26.0
	 */
	deferredStartEnabled: boolean;

	/**
	 * @since 26.0
	 */
	readonly deferredStartSupported: boolean;

	/**
	 * @since 5.0
	 */
	connectionWithMediaType(mediaType: string): AVCaptureConnection | null;

	/**
	 * @since 7.0
	 */
	metadataOutputRectOfInterestForRect(rectInOutputCoordinates: CGRect): CGRect;

	/**
	 * @since 7.0
	 */
	rectForMetadataOutputRectOfInterest(rectInMetadataOutputCoordinates: CGRect): CGRect;

	/**
	 * @since 6.0
	 */
	transformedMetadataObjectForMetadataObjectConnection(metadataObject: AVMetadataObject, connection: AVCaptureConnection): AVMetadataObject | null;
}

export namespace AVCaptureOutput {
	/** The initializer token objects AVCaptureOutput answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export const enum AVCaptureOutputDataDroppedReason {

	None = 0,

	LateData = 1,

	OutOfBuffers = 2,

	Discontinuity = 3
}

/**
 * @since 11.0
 */
export class AVCapturePhoto extends NSObject {

	/**
	 * @since 11.0
	 */
	readonly bracketSettings: AVCaptureBracketedStillImageSettings | null;

	readonly cameraCalibrationData: AVCameraCalibrationData | null;

	/**
	 * @since 18.0
	 */
	readonly constantColorCenterWeightedMeanConfidenceLevel: number;

	/**
	 * @since 18.0
	 */
	readonly constantColorConfidenceMap: any | null;

	/**
	 * @since 18.0
	 */
	readonly constantColorFallbackPhoto: boolean;

	readonly depthData: AVDepthData | null;

	readonly embeddedThumbnailPhotoFormat: NSDictionary<string, any> | null;

	/**
	 * @since 11.0
	 */
	readonly lensStabilizationStatus: AVCaptureLensStabilizationStatus;

	readonly metadata: NSDictionary<string, any>;

	readonly photoCount: number;

	readonly pixelBuffer: any | null;

	/**
	 * @since 12.0
	 */
	readonly portraitEffectsMatte: AVPortraitEffectsMatte | null;

	readonly previewPixelBuffer: any | null;

	readonly rawPhoto: boolean;

	readonly resolvedSettings: AVCaptureResolvedPhotoSettings;

	/**
	 * @since 11.0
	 */
	readonly sequenceCount: number;

	readonly sourceDeviceType: string | null;

	readonly timestamp: CMTime;

	/**
	 * @since 11.0
	 */
	CGImageRepresentation(): any | null;

	/**
	 * @since 11.0
	 */
	fileDataRepresentation(): NSData | null;

	/**
	 * @since 12.0
	 */
	fileDataRepresentationWithCustomizer(customizer: AVCapturePhotoFileDataRepresentationCustomizer): NSData | null;

	/**
	 * @since 11.0
	 * @deprecated 12.0
	 */
	fileDataRepresentationWithReplacementMetadataReplacementEmbeddedThumbnailPhotoFormatReplacementEmbeddedThumbnailPixelBufferReplacementDepthData(replacementMetadata: NSDictionary<string, any> | null, replacementEmbeddedThumbnailPhotoFormat: NSDictionary<string, any> | null, replacementEmbeddedThumbnailPixelBuffer: any | null, replacementDepthData: AVDepthData | null): NSData | null;

	/**
	 * @since 11.0
	 */
	previewCGImageRepresentation(): any | null;

	/**
	 * @since 13.0
	 */
	semanticSegmentationMatteForType(semanticSegmentationMatteType: string): AVSemanticSegmentationMatte | null;
}

export namespace AVCapturePhoto {
	/** The initializer token objects AVCapturePhoto answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class AVCapturePhotoBracketSettings extends AVCapturePhotoSettings {

	static photoBracketSettingsWithRawPixelFormatTypeProcessedFormatBracketedSettings(rawPixelFormatType: number, processedFormat: NSDictionary<string, any> | null, bracketedSettings: NSArray<AVCaptureBracketedStillImageSettings> | AVCaptureBracketedStillImageSettings[]): AVCapturePhotoBracketSettings;

	/**
	 * @since 11.0
	 */
	static photoBracketSettingsWithRawPixelFormatTypeRawFileTypeProcessedFormatProcessedFileTypeBracketedSettings(rawPixelFormatType: number, rawFileType: string | null, processedFormat: NSDictionary<string, any> | null, processedFileType: string | null, bracketedSettings: NSArray<AVCaptureBracketedStillImageSettings> | AVCaptureBracketedStillImageSettings[]): AVCapturePhotoBracketSettings;

	static photoSettings(): AVCapturePhotoBracketSettings; // inherited from AVCapturePhotoSettings

	static photoSettingsFromPhotoSettings(photoSettings: AVCapturePhotoSettings): AVCapturePhotoBracketSettings; // inherited from AVCapturePhotoSettings

	static photoSettingsWithFormat(format: NSDictionary<string, any> | null): AVCapturePhotoBracketSettings; // inherited from AVCapturePhotoSettings

	static photoSettingsWithRawPixelFormatType(rawPixelFormatType: number): AVCapturePhotoBracketSettings; // inherited from AVCapturePhotoSettings

	static photoSettingsWithRawPixelFormatTypeProcessedFormat(rawPixelFormatType: number, processedFormat: NSDictionary<string, any> | null): AVCapturePhotoBracketSettings; // inherited from AVCapturePhotoSettings

	/**
	 * @since 11.0
	 */
	static photoSettingsWithRawPixelFormatTypeRawFileTypeProcessedFormatProcessedFileType(rawPixelFormatType: number, rawFileType: string | null, processedFormat: NSDictionary<string, any> | null, processedFileType: string | null): AVCapturePhotoBracketSettings; // inherited from AVCapturePhotoSettings

	readonly bracketedSettings: NSArray<AVCaptureBracketedStillImageSettings>;

	lensStabilizationEnabled: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCapturePhotoBracketSettings.Initializers>);
}

export namespace AVCapturePhotoBracketSettings {
	/** The initializer token objects AVCapturePhotoBracketSettings answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export interface AVCapturePhotoCaptureDelegate extends NSObjectProtocol {

	captureOutputDidCapturePhotoForResolvedSettings?(output: AVCapturePhotoOutput, resolvedSettings: AVCaptureResolvedPhotoSettings): void;

	captureOutputDidFinishCaptureForResolvedSettingsError?(output: AVCapturePhotoOutput, resolvedSettings: AVCaptureResolvedPhotoSettings, error: NSError | null): void;

	/**
	 * @since 17.0
	 */
	captureOutputDidFinishCapturingDeferredPhotoProxyError?(output: AVCapturePhotoOutput, deferredPhotoProxy: AVCaptureDeferredPhotoProxy | null, error: NSError | null): void;

	captureOutputDidFinishProcessingLivePhotoToMovieFileAtURLDurationPhotoDisplayTimeResolvedSettingsError?(output: AVCapturePhotoOutput, outputFileURL: NSURL, duration: CMTime, photoDisplayTime: CMTime, resolvedSettings: AVCaptureResolvedPhotoSettings, error: NSError | null): void;

	/**
	 * @since 11.0
	 */
	captureOutputDidFinishProcessingPhotoError?(output: AVCapturePhotoOutput, photo: AVCapturePhoto, error: NSError | null): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	captureOutputDidFinishProcessingPhotoSampleBufferPreviewPhotoSampleBufferResolvedSettingsBracketSettingsError?(output: AVCapturePhotoOutput, photoSampleBuffer: any | null, previewPhotoSampleBuffer: any | null, resolvedSettings: AVCaptureResolvedPhotoSettings, bracketSettings: AVCaptureBracketedStillImageSettings | null, error: NSError | null): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	captureOutputDidFinishProcessingRawPhotoSampleBufferPreviewPhotoSampleBufferResolvedSettingsBracketSettingsError?(output: AVCapturePhotoOutput, rawSampleBuffer: any | null, previewPhotoSampleBuffer: any | null, resolvedSettings: AVCaptureResolvedPhotoSettings, bracketSettings: AVCaptureBracketedStillImageSettings | null, error: NSError | null): void;

	captureOutputDidFinishRecordingLivePhotoMovieForEventualFileAtURLResolvedSettings?(output: AVCapturePhotoOutput, outputFileURL: NSURL, resolvedSettings: AVCaptureResolvedPhotoSettings): void;

	captureOutputWillBeginCaptureForResolvedSettings?(output: AVCapturePhotoOutput, resolvedSettings: AVCaptureResolvedPhotoSettings): void;

	captureOutputWillCapturePhotoForResolvedSettings?(output: AVCapturePhotoOutput, resolvedSettings: AVCaptureResolvedPhotoSettings): void;
}
export var AVCapturePhotoCaptureDelegate: {

	prototype: AVCapturePhotoCaptureDelegate;
};

/**
 * @since 12.0
 */
export interface AVCapturePhotoFileDataRepresentationCustomizer extends NSObjectProtocol {

	/**
	 * @since 14.3
	 */
	replacementAppleProRAWCompressionSettingsForPhotoDefaultSettingsMaximumBitDepth?(photo: AVCapturePhoto, defaultSettings: NSDictionary<string, any>, maximumBitDepth: number): NSDictionary<string, any>;

	replacementDepthDataForPhoto?(photo: AVCapturePhoto): AVDepthData | null;

	replacementEmbeddedThumbnailPixelBufferWithPhotoFormatForPhoto?(replacementEmbeddedThumbnailPhotoFormatOut: interop.Pointer | interop.Reference<NSDictionary<string, any> | null> | ArrayBufferLike | ArrayBufferView, photo: AVCapturePhoto): any | null;

	replacementMetadataForPhoto?(photo: AVCapturePhoto): NSDictionary<string, any> | null;

	replacementPortraitEffectsMatteForPhoto?(photo: AVCapturePhoto): AVPortraitEffectsMatte | null;

	/**
	 * @since 13.0
	 */
	replacementSemanticSegmentationMatteOfTypeForPhoto?(semanticSegmentationMatteType: string, photo: AVCapturePhoto): AVSemanticSegmentationMatte | null;
}
export var AVCapturePhotoFileDataRepresentationCustomizer: {

	prototype: AVCapturePhotoFileDataRepresentationCustomizer;
};

/**
 * @since 10.0
 */
export class AVCapturePhotoOutput extends AVCaptureOutput {

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static DNGPhotoDataRepresentationForRawSampleBufferPreviewPhotoSampleBuffer(rawSampleBuffer: any, previewPhotoSampleBuffer: any | null): NSData | null;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static JPEGPhotoDataRepresentationForJPEGSampleBufferPreviewPhotoSampleBuffer(JPEGSampleBuffer: any, previewPhotoSampleBuffer: any | null): NSData | null;

	/**
	 * @since 14.3
	 */
	static isAppleProRAWPixelFormat(pixelFormat: number): boolean;

	/**
	 * @since 14.3
	 */
	static isBayerRAWPixelFormat(pixelFormat: number): boolean;

	/**
	 * @since 14.3
	 */
	appleProRAWEnabled: boolean;

	/**
	 * @since 14.3
	 */
	readonly appleProRAWSupported: boolean;

	/**
	 * @since 17.0
	 */
	autoDeferredPhotoDeliveryEnabled: boolean;

	/**
	 * @since 17.0
	 */
	readonly autoDeferredPhotoDeliverySupported: boolean;

	/**
	 * @since 12.0
	 */
	readonly autoRedEyeReductionSupported: boolean;

	/**
	 * @since 11.0
	 */
	readonly availableLivePhotoVideoCodecTypes: NSArray<string>;

	readonly availablePhotoCodecTypes: NSArray<string>;

	/**
	 * @since 11.0
	 */
	readonly availablePhotoFileTypes: NSArray<string>;

	readonly availablePhotoPixelFormatTypes: NSArray<number>;

	/**
	 * @since 18.0
	 */
	readonly availableRawPhotoCodecTypes: NSArray<string>;

	/**
	 * @since 11.0
	 */
	readonly availableRawPhotoFileTypes: NSArray<string>;

	readonly availableRawPhotoPixelFormatTypes: NSArray<number>;

	/**
	 * @since 13.0
	 */
	readonly availableSemanticSegmentationMatteTypes: NSArray<string>;

	/**
	 * @since 11.0
	 */
	readonly cameraCalibrationDataDeliverySupported: boolean;

	/**
	 * @since 26.0
	 */
	cameraSensorOrientationCompensationEnabled: boolean;

	/**
	 * @since 26.0
	 */
	readonly cameraSensorOrientationCompensationSupported: boolean;

	/**
	 * @since 17.0
	 */
	readonly captureReadiness: AVCapturePhotoOutputCaptureReadiness;

	/**
	 * @since 18.0
	 */
	constantColorEnabled: boolean;

	/**
	 * @since 18.0
	 */
	readonly constantColorSupported: boolean;

	/**
	 * @since 14.1
	 */
	contentAwareDistortionCorrectionEnabled: boolean;

	/**
	 * @since 14.1
	 */
	readonly contentAwareDistortionCorrectionSupported: boolean;

	/**
	 * @since 11.0
	 */
	depthDataDeliveryEnabled: boolean;

	/**
	 * @since 11.0
	 */
	readonly depthDataDeliverySupported: boolean;

	/**
	 * @since 11.0
	 * @deprecated 13.0
	 */
	dualCameraDualPhotoDeliveryEnabled: boolean;

	/**
	 * @since 11.0
	 * @deprecated 13.0
	 */
	readonly dualCameraDualPhotoDeliverySupported: boolean;

	/**
	 * @since 10.2
	 * @deprecated 13.0
	 */
	readonly dualCameraFusionSupported: boolean;

	/**
	 * @since 13.0
	 */
	enabledSemanticSegmentationMatteTypes: NSArray<string>;

	/**
	 * @since 17.0
	 */
	fastCapturePrioritizationEnabled: boolean;

	/**
	 * @since 17.0
	 */
	fastCapturePrioritizationSupported: boolean;

	/**
	 * @since 10.0
	 * @deprecated 16.0
	 */
	highResolutionCaptureEnabled: boolean;

	readonly isFlashScene: boolean;

	/**
	 * @since 10.0
	 * @deprecated 13.0
	 */
	readonly isStillImageStabilizationScene: boolean;

	readonly lensStabilizationDuringBracketedCaptureSupported: boolean;

	livePhotoAutoTrimmingEnabled: boolean;

	livePhotoCaptureEnabled: boolean;

	readonly livePhotoCaptureSupported: boolean;

	livePhotoCaptureSuspended: boolean;

	readonly maxBracketedCapturePhotoCount: number;

	/**
	 * @since 16.0
	 */
	maxPhotoDimensions: CMVideoDimensions;

	/**
	 * @since 13.0
	 */
	maxPhotoQualityPrioritization: AVCapturePhotoQualityPrioritization;

	photoSettingsForSceneMonitoring: AVCapturePhotoSettings | null;

	/**
	 * @since 12.0
	 */
	portraitEffectsMatteDeliveryEnabled: boolean;

	/**
	 * @since 12.0
	 */
	readonly portraitEffectsMatteDeliverySupported: boolean;

	readonly preparedPhotoSettingsArray: NSArray<AVCapturePhotoSettings>;

	/**
	 * @since 16.0
	 */
	preservesLivePhotoCaptureSuspendedOnSessionStop: boolean;

	/**
	 * @since 17.0
	 */
	responsiveCaptureEnabled: boolean;

	/**
	 * @since 17.0
	 */
	readonly responsiveCaptureSupported: boolean;

	/**
	 * @since 18.0
	 */
	readonly shutterSoundSuppressionSupported: boolean;

	/**
	 * @since 10.0
	 * @deprecated 13.0
	 */
	readonly stillImageStabilizationSupported: boolean;

	readonly supportedFlashModes: NSArray<number>;

	/**
	 * @since 13.0
	 */
	virtualDeviceConstituentPhotoDeliveryEnabled: boolean;

	/**
	 * @since 13.0
	 */
	readonly virtualDeviceConstituentPhotoDeliverySupported: boolean;

	/**
	 * @since 13.0
	 */
	readonly virtualDeviceFusionSupported: boolean;

	/**
	 * @since 17.0
	 */
	zeroShutterLagEnabled: boolean;

	/**
	 * @since 17.0
	 */
	readonly zeroShutterLagSupported: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCapturePhotoOutput.Initializers>);

	capturePhotoWithSettingsDelegate(settings: AVCapturePhotoSettings, delegate: AVCapturePhotoCaptureDelegate): void;

	setPreparedPhotoSettingsArrayCompletionHandler(preparedPhotoSettingsArray: NSArray<AVCapturePhotoSettings> | AVCapturePhotoSettings[], completionHandler: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 11.0
	 */
	supportedPhotoCodecTypesForFileType(fileType: string): NSArray<string>;

	/**
	 * @since 11.0
	 */
	supportedPhotoPixelFormatTypesForFileType(fileType: string): NSArray<number>;

	/**
	 * @since 18.0
	 */
	supportedRawPhotoCodecTypesForRawPhotoPixelFormatTypeFileType(pixelFormatType: number, fileType: string): NSArray<string>;

	/**
	 * @since 11.0
	 */
	supportedRawPhotoPixelFormatTypesForFileType(fileType: string): NSArray<number>;
}

export namespace AVCapturePhotoOutput {
	/** The initializer token objects AVCapturePhotoOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.0
 */
export const enum AVCapturePhotoOutputCaptureReadiness {

	SessionNotRunning = 0,

	Ready = 1,

	NotReadyMomentarily = 2,

	NotReadyWaitingForCapture = 3,

	NotReadyWaitingForProcessing = 4
}

/**
 * @since 17.0
 */
export class AVCapturePhotoOutputReadinessCoordinator extends NSObject {

	readonly captureReadiness: AVCapturePhotoOutputCaptureReadiness;

	delegate: AVCapturePhotoOutputReadinessCoordinatorDelegate | null;

	constructor(o: { photoOutput: AVCapturePhotoOutput; });

	constructor(args: interop.Args<{}, AVCapturePhotoOutputReadinessCoordinator.Initializers>);

	initWithPhotoOutput(photoOutput: AVCapturePhotoOutput): this;

	startTrackingCaptureRequestUsingPhotoSettings(settings: AVCapturePhotoSettings): void;

	stopTrackingCaptureRequestUsingPhotoSettingsUniqueID(settingsUniqueID: number): void;
}

export namespace AVCapturePhotoOutputReadinessCoordinator {
	/** The initializer token objects AVCapturePhotoOutputReadinessCoordinator answers to, for [interop.initializer.args]. */
	type Initializers = { photoOutput: AVCapturePhotoOutput; };
}

/**
 * @since 17.0
 */
export interface AVCapturePhotoOutputReadinessCoordinatorDelegate extends NSObjectProtocol {

	readinessCoordinatorCaptureReadinessDidChange?(coordinator: AVCapturePhotoOutputReadinessCoordinator, captureReadiness: AVCapturePhotoOutputCaptureReadiness): void;
}
export var AVCapturePhotoOutputReadinessCoordinatorDelegate: {

	prototype: AVCapturePhotoOutputReadinessCoordinatorDelegate;
};

/**
 * @since 13.0
 */
export const enum AVCapturePhotoQualityPrioritization {

	Speed = 1,

	Balanced = 2,

	Quality = 3
}

/**
 * @since 10.0
 */
export class AVCapturePhotoSettings extends NSObject implements NSCopying {

	static photoSettings(): AVCapturePhotoSettings;

	static photoSettingsFromPhotoSettings(photoSettings: AVCapturePhotoSettings): AVCapturePhotoSettings;

	static photoSettingsWithFormat(format: NSDictionary<string, any> | null): AVCapturePhotoSettings;

	static photoSettingsWithRawPixelFormatType(rawPixelFormatType: number): AVCapturePhotoSettings;

	static photoSettingsWithRawPixelFormatTypeProcessedFormat(rawPixelFormatType: number, processedFormat: NSDictionary<string, any> | null): AVCapturePhotoSettings;

	/**
	 * @since 11.0
	 */
	static photoSettingsWithRawPixelFormatTypeRawFileTypeProcessedFormatProcessedFileType(rawPixelFormatType: number, rawFileType: string | null, processedFormat: NSDictionary<string, any> | null, processedFileType: string | null): AVCapturePhotoSettings;

	/**
	 * @since 14.1
	 */
	autoContentAwareDistortionCorrectionEnabled: boolean;

	/**
	 * @since 10.2
	 * @deprecated 13.0
	 */
	autoDualCameraFusionEnabled: boolean;

	/**
	 * @since 12.0
	 */
	autoRedEyeReductionEnabled: boolean;

	/**
	 * @since 10.0
	 * @deprecated 13.0
	 */
	autoStillImageStabilizationEnabled: boolean;

	/**
	 * @since 13.0
	 */
	autoVirtualDeviceFusionEnabled: boolean;

	/**
	 * @since 11.0
	 */
	readonly availableEmbeddedThumbnailPhotoCodecTypes: NSArray<string>;

	readonly availablePreviewPhotoPixelFormatTypes: NSArray<number>;

	/**
	 * @since 12.0
	 */
	readonly availableRawEmbeddedThumbnailPhotoCodecTypes: NSArray<string>;

	/**
	 * @since 11.0
	 */
	cameraCalibrationDataDeliveryEnabled: boolean;

	/**
	 * @since 18.0
	 */
	constantColorEnabled: boolean;

	/**
	 * @since 18.0
	 */
	constantColorFallbackPhotoDeliveryEnabled: boolean;

	/**
	 * @since 11.0
	 */
	depthDataDeliveryEnabled: boolean;

	/**
	 * @since 11.0
	 */
	depthDataFiltered: boolean;

	/**
	 * @since 11.0
	 * @deprecated 13.0
	 */
	dualCameraDualPhotoDeliveryEnabled: boolean;

	/**
	 * @since 11.0
	 */
	embeddedThumbnailPhotoFormat: NSDictionary<string, any> | null;

	/**
	 * @since 11.0
	 */
	embedsDepthDataInPhoto: boolean;

	/**
	 * @since 12.0
	 */
	embedsPortraitEffectsMatteInPhoto: boolean;

	/**
	 * @since 13.0
	 */
	embedsSemanticSegmentationMattesInPhoto: boolean;

	/**
	 * @since 13.0
	 */
	enabledSemanticSegmentationMatteTypes: NSArray<string>;

	flashMode: AVCaptureFlashMode;

	readonly format: NSDictionary<string, any> | null;

	/**
	 * @since 10.0
	 * @deprecated 16.0
	 */
	highResolutionPhotoEnabled: boolean;

	livePhotoMovieFileURL: NSURL | null;

	livePhotoMovieMetadata: NSArray<AVMetadataItem>;

	/**
	 * @since 11.0
	 */
	livePhotoVideoCodecType: string;

	/**
	 * @since 16.0
	 */
	maxPhotoDimensions: CMVideoDimensions;

	/**
	 * @since 11.0
	 */
	metadata: NSDictionary<string, any>;

	/**
	 * @since 13.0
	 */
	photoQualityPrioritization: AVCapturePhotoQualityPrioritization;

	/**
	 * @since 12.0
	 */
	portraitEffectsMatteDeliveryEnabled: boolean;

	previewPhotoFormat: NSDictionary<string, any> | null;

	/**
	 * @since 11.0
	 */
	readonly processedFileType: string | null;

	/**
	 * @since 12.0
	 */
	rawEmbeddedThumbnailPhotoFormat: NSDictionary<string, any> | null;

	/**
	 * @since 18.0
	 */
	rawFileFormat: NSDictionary<string, any> | null;

	/**
	 * @since 11.0
	 */
	readonly rawFileType: string | null;

	readonly rawPhotoPixelFormatType: number;

	/**
	 * @since 18.0
	 */
	shutterSoundSuppressionEnabled: boolean;

	readonly uniqueID: number;

	/**
	 * @since 13.0
	 */
	virtualDeviceConstituentPhotoDeliveryEnabledDevices: NSArray<AVCaptureDevice>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCapturePhotoSettings.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVCapturePhotoSettings {
	/** The initializer token objects AVCapturePhotoSettings answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export const enum AVCapturePrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions {

	None = 0,

	VideoZoomChanged = 1,

	FocusModeChanged = 2,

	ExposureModeChanged = 4
}

/**
 * @since 15.0
 */
export const enum AVCapturePrimaryConstituentDeviceSwitchingBehavior {

	Unsupported = 0,

	Auto = 1,

	Restricted = 2,

	Locked = 3
}

/**
 * @since 17.0
 */
export class AVCaptureReactionEffectState extends NSObject {

	/**
	 * @since 17.0
	 */
	readonly endTime: CMTime;

	/**
	 * @since 17.0
	 */
	readonly reactionType: string;

	/**
	 * @since 17.0
	 */
	readonly startTime: CMTime;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCaptureReactionEffectState.Initializers>);
}

export namespace AVCaptureReactionEffectState {
	/** The initializer token objects AVCaptureReactionEffectState answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.0
 */
export function AVCaptureReactionSystemImageNameForType(reactionType: string): string;

/**
 * @since 17.0
 */
export var AVCaptureReactionTypeBalloons: string;

/**
 * @since 17.0
 */
export var AVCaptureReactionTypeConfetti: string;

/**
 * @since 17.0
 */
export var AVCaptureReactionTypeFireworks: string;

/**
 * @since 17.0
 */
export var AVCaptureReactionTypeHeart: string;

/**
 * @since 17.0
 */
export var AVCaptureReactionTypeLasers: string;

/**
 * @since 17.0
 */
export var AVCaptureReactionTypeRain: string;

/**
 * @since 17.0
 */
export var AVCaptureReactionTypeThumbsDown: string;

/**
 * @since 17.0
 */
export var AVCaptureReactionTypeThumbsUp: string;

/**
 * @since 10.0
 */
export class AVCaptureResolvedPhotoSettings extends NSObject {

	/**
	 * @since 14.1
	 */
	readonly contentAwareDistortionCorrectionEnabled: boolean;

	/**
	 * @since 17.0
	 */
	readonly deferredPhotoProxyDimensions: CMVideoDimensions;

	/**
	 * @since 10.2
	 * @deprecated 13.0
	 */
	readonly dualCameraFusionEnabled: boolean;

	/**
	 * @since 11.0
	 */
	readonly embeddedThumbnailDimensions: CMVideoDimensions;

	/**
	 * @since 11.0
	 */
	readonly expectedPhotoCount: number;

	/**
	 * @since 17.0
	 */
	readonly fastCapturePrioritizationEnabled: boolean;

	readonly flashEnabled: boolean;

	readonly livePhotoMovieDimensions: CMVideoDimensions;

	readonly photoDimensions: CMVideoDimensions;

	/**
	 * @since 13.0
	 */
	readonly photoProcessingTimeRange: CMTimeRange;

	/**
	 * @since 12.0
	 */
	readonly portraitEffectsMatteDimensions: CMVideoDimensions;

	readonly previewDimensions: CMVideoDimensions;

	/**
	 * @since 12.0
	 */
	readonly rawEmbeddedThumbnailDimensions: CMVideoDimensions;

	readonly rawPhotoDimensions: CMVideoDimensions;

	/**
	 * @since 12.0
	 */
	readonly redEyeReductionEnabled: boolean;

	/**
	 * @since 10.0
	 * @deprecated 13.0
	 */
	readonly stillImageStabilizationEnabled: boolean;

	readonly uniqueID: number;

	/**
	 * @since 13.0
	 */
	readonly virtualDeviceFusionEnabled: boolean;

	/**
	 * @since 13.0
	 */
	dimensionsForSemanticSegmentationMatteOfType(semanticSegmentationMatteType: string): CMVideoDimensions;
}

export namespace AVCaptureResolvedPhotoSettings {
	/** The initializer token objects AVCaptureResolvedPhotoSettings answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export var AVCaptureSceneMonitoringStatusNotEnoughLight: string;

/**
 * @since 4.0
 */
export class AVCaptureSession extends NSObject {

	/**
	 * @since 7.0
	 */
	automaticallyConfiguresApplicationAudioSession: boolean;

	/**
	 * @since 10.0
	 */
	automaticallyConfiguresCaptureDeviceForWideColor: boolean;

	/**
	 * @since 26.0
	 */
	automaticallyRunsDeferredStart: boolean;

	/**
	 * @since 26.0
	 */
	configuresApplicationAudioSessionForBluetoothHighQualityRecording: boolean;

	/**
	 * @since 18.0
	 */
	configuresApplicationAudioSessionToMixWithOthers: boolean;

	/**
	 * @since 13.0
	 */
	readonly connections: NSArray<AVCaptureConnection>;

	/**
	 * @since 18.0
	 */
	readonly controls: NSArray<AVCaptureControl>;

	/**
	 * @since 18.0
	 */
	readonly controlsDelegate: AVCaptureSessionControlsDelegate | null;

	/**
	 * @since 18.0
	 */
	readonly controlsDelegateCallbackQueue: NSObject & OS_dispatch_queue | null;

	/**
	 * @since 26.0
	 */
	readonly deferredStartDelegate: AVCaptureSessionDeferredStartDelegate | null;

	/**
	 * @since 26.0
	 */
	readonly deferredStartDelegateCallbackQueue: NSObject & OS_dispatch_queue | null;

	/**
	 * @since 16.0
	 */
	readonly hardwareCost: number;

	readonly inputs: NSArray<AVCaptureInput>;

	/**
	 * @since 4.0
	 */
	readonly interrupted: boolean;

	/**
	 * @since 26.0
	 */
	readonly manualDeferredStartSupported: boolean;

	/**
	 * @since 7.0
	 * @deprecated 15.4
	 */
	readonly masterClock: any | null;

	/**
	 * @since 18.0
	 */
	readonly maxControlsCount: number;

	/**
	 * @since 16.0
	 */
	multitaskingCameraAccessEnabled: boolean;

	/**
	 * @since 16.0
	 */
	readonly multitaskingCameraAccessSupported: boolean;

	readonly outputs: NSArray<AVCaptureOutput>;

	readonly running: boolean;

	sessionPreset: string;

	/**
	 * @since 18.0
	 */
	readonly supportsControls: boolean;

	/**
	 * @since 15.4
	 */
	readonly synchronizationClock: any | null;

	/**
	 * @since 7.0
	 */
	usesApplicationAudioSession: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCaptureSession.Initializers>);

	/**
	 * @since 8.0
	 */
	addConnection(connection: AVCaptureConnection): void;

	/**
	 * @since 18.0
	 */
	addControl(control: AVCaptureControl): void;

	addInput(input: AVCaptureInput): void;

	/**
	 * @since 8.0
	 */
	addInputWithNoConnections(input: AVCaptureInput): void;

	addOutput(output: AVCaptureOutput): void;

	/**
	 * @since 8.0
	 */
	addOutputWithNoConnections(output: AVCaptureOutput): void;

	beginConfiguration(): void;

	/**
	 * @since 8.0
	 */
	canAddConnection(connection: AVCaptureConnection): boolean;

	/**
	 * @since 18.0
	 */
	canAddControl(control: AVCaptureControl): boolean;

	canAddInput(input: AVCaptureInput): boolean;

	canAddOutput(output: AVCaptureOutput): boolean;

	canSetSessionPreset(preset: string): boolean;

	commitConfiguration(): void;

	/**
	 * @since 8.0
	 */
	removeConnection(connection: AVCaptureConnection): void;

	/**
	 * @since 18.0
	 */
	removeControl(control: AVCaptureControl): void;

	removeInput(input: AVCaptureInput): void;

	removeOutput(output: AVCaptureOutput): void;

	/**
	 * @since 26.0
	 */
	runDeferredStartWhenNeeded(): void;

	/**
	 * @since 18.0
	 */
	setControlsDelegateQueue(controlsDelegate: AVCaptureSessionControlsDelegate | null, controlsDelegateCallbackQueue: NSObject & OS_dispatch_queue | null): void;

	/**
	 * @since 26.0
	 */
	setDeferredStartDelegateDeferredStartDelegateCallbackQueue(deferredStartDelegate: AVCaptureSessionDeferredStartDelegate | null, deferredStartDelegateCallbackQueue: NSObject & OS_dispatch_queue | null): void;

	startRunning(): void;

	stopRunning(): void;
}

export namespace AVCaptureSession {
	/** The initializer token objects AVCaptureSession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export interface AVCaptureSessionControlsDelegate extends NSObjectProtocol {

	sessionControlsDidBecomeActive(session: AVCaptureSession): void;

	sessionControlsDidBecomeInactive(session: AVCaptureSession): void;

	sessionControlsWillEnterFullscreenAppearance(session: AVCaptureSession): void;

	sessionControlsWillExitFullscreenAppearance(session: AVCaptureSession): void;
}
export var AVCaptureSessionControlsDelegate: {

	prototype: AVCaptureSessionControlsDelegate;
};

/**
 * @since 26.0
 */
export interface AVCaptureSessionDeferredStartDelegate extends NSObjectProtocol {

	sessionDidRunDeferredStart(session: AVCaptureSession): void;

	sessionWillRunDeferredStart(session: AVCaptureSession): void;
}
export var AVCaptureSessionDeferredStartDelegate: {

	prototype: AVCaptureSessionDeferredStartDelegate;
};

/**
 * @since 4.0
 */
export var AVCaptureSessionDidStartRunningNotification: string;

/**
 * @since 4.0
 */
export var AVCaptureSessionDidStopRunningNotification: string;

/**
 * @since 4.0
 */
export var AVCaptureSessionErrorKey: string;

/**
 * @since 4.0
 */
export var AVCaptureSessionInterruptionEndedNotification: string;

/**
 * @since 9.0
 */
export const enum AVCaptureSessionInterruptionReason {

	VideoDeviceNotAvailableInBackground = 1,

	AudioDeviceInUseByAnotherClient = 2,

	VideoDeviceInUseByAnotherClient = 3,

	VideoDeviceNotAvailableWithMultipleForegroundApps = 4,

	VideoDeviceNotAvailableDueToSystemPressure = 5,

	SensitiveContentMitigationActivated = 6
}

/**
 * @since 9.0
 */
export var AVCaptureSessionInterruptionReasonKey: string;

/**
 * @since 11.1
 */
export var AVCaptureSessionInterruptionSystemPressureStateKey: string;

/**
 * @since 4.0
 */
export var AVCaptureSessionPreset1280x720: string;

/**
 * @since 5.0
 */
export var AVCaptureSessionPreset1920x1080: string;

/**
 * @since 5.0
 */
export var AVCaptureSessionPreset352x288: string;

/**
 * @since 9.0
 */
export var AVCaptureSessionPreset3840x2160: string;

/**
 * @since 4.0
 */
export var AVCaptureSessionPreset640x480: string;

/**
 * @since 4.0
 */
export var AVCaptureSessionPresetHigh: string;

/**
 * @since 7.0
 */
export var AVCaptureSessionPresetInputPriority: string;

/**
 * @since 4.0
 */
export var AVCaptureSessionPresetLow: string;

/**
 * @since 4.0
 */
export var AVCaptureSessionPresetMedium: string;

/**
 * @since 4.0
 */
export var AVCaptureSessionPresetPhoto: string;

/**
 * @since 5.0
 */
export var AVCaptureSessionPresetiFrame1280x720: string;

/**
 * @since 5.0
 */
export var AVCaptureSessionPresetiFrame960x540: string;

/**
 * @since 4.0
 */
export var AVCaptureSessionRuntimeErrorNotification: string;

/**
 * @since 4.0
 */
export var AVCaptureSessionWasInterruptedNotification: string;

/**
 * @since 18.0
 */
export class AVCaptureSlider extends AVCaptureControl {

	accessibilityIdentifier: string | null;

	readonly localizedTitle: string;

	localizedValueFormat: string | null;

	prominentValues: NSArray<number>;

	readonly symbolName: string;

	value: number;

	constructor(o: { localizedTitle: string; symbolName: string; minValue: number; maxValue: number; });

	constructor(o: { localizedTitle: string; symbolName: string; minValue: number; maxValue: number; step: number; });

	constructor(o: { localizedTitle: string; symbolName: string; values: NSArray<number> | number[]; });

	constructor(args: interop.Args<{}, AVCaptureSlider.Initializers>);

	initWithLocalizedTitleSymbolNameMinValueMaxValue(localizedTitle: string, symbolName: string, minValue: number, maxValue: number): this;

	initWithLocalizedTitleSymbolNameMinValueMaxValueStep(localizedTitle: string, symbolName: string, minValue: number, maxValue: number, step: number): this;

	initWithLocalizedTitleSymbolNameValues(localizedTitle: string, symbolName: string, values: NSArray<number> | number[]): this;

	setActionQueueAction(actionQueue: NSObject & OS_dispatch_queue, action: (p1: number) => void): void;
}

export namespace AVCaptureSlider {
	/** The initializer token objects AVCaptureSlider answers to, for [interop.initializer.args]. */
	type Initializers = { localizedTitle: string; symbolName: string; minValue: number; maxValue: number; } | { localizedTitle: string; symbolName: string; minValue: number; maxValue: number; step: number; } | { localizedTitle: string; symbolName: string; values: NSArray<number> | number[]; };
}

/**
 * @since 26.0
 */
export class AVCaptureSmartFramingMonitor extends NSObject {

	enabledFramings: NSArray<AVCaptureFraming>;

	readonly monitoring: boolean;

	readonly recommendedFraming: AVCaptureFraming | null;

	readonly supportedFramings: NSArray<AVCaptureFraming>;

	startMonitoringWithError(error?: interop.Reference<NSError>): boolean;

	stopMonitoring(): void;
}

export namespace AVCaptureSmartFramingMonitor {
	/** The initializer token objects AVCaptureSmartFramingMonitor answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export class AVCaptureSpatialAudioMetadataSampleGenerator extends NSObject {

	readonly timedMetadataSampleBufferFormatDescription: any;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCaptureSpatialAudioMetadataSampleGenerator.Initializers>);

	analyzeAudioSample(sbuf: any): number;

	newTimedMetadataSampleBufferAndResetAnalyzer(): any | null;

	resetAnalyzer(): void;
}

export namespace AVCaptureSpatialAudioMetadataSampleGenerator {
	/** The initializer token objects AVCaptureSpatialAudioMetadataSampleGenerator answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 * @deprecated 10.0
 */
export class AVCaptureStillImageOutput extends AVCaptureOutput {

	static jpegStillImageNSDataRepresentation(jpegSampleBuffer: any): NSData | null;

	/**
	 * @since 7.0
	 */
	automaticallyEnablesStillImageStabilizationWhenAvailable: boolean;

	readonly availableImageDataCVPixelFormatTypes: NSArray<number>;

	readonly availableImageDataCodecTypes: NSArray<string>;

	/**
	 * @since 26.0
	 */
	cameraSensorOrientationCompensationEnabled: boolean;

	/**
	 * @since 26.0
	 */
	readonly cameraSensorOrientationCompensationSupported: boolean;

	/**
	 * @since 5.0
	 */
	readonly capturingStillImage: boolean;

	/**
	 * @since 8.0
	 */
	highResolutionStillImageOutputEnabled: boolean;

	/**
	 * @since 9.0
	 * @deprecated 10.0
	 */
	lensStabilizationDuringBracketedCaptureEnabled: boolean;

	/**
	 * @since 9.0
	 * @deprecated 10.0
	 */
	readonly lensStabilizationDuringBracketedCaptureSupported: boolean;

	/**
	 * @since 8.0
	 * @deprecated 10.0
	 */
	readonly maxBracketedCaptureStillImageCount: number;

	outputSettings: NSDictionary<string, any>;

	/**
	 * @since 7.0
	 */
	readonly stillImageStabilizationActive: boolean;

	/**
	 * @since 7.0
	 */
	readonly stillImageStabilizationSupported: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCaptureStillImageOutput.Initializers>);

	captureStillImageAsynchronouslyFromConnectionCompletionHandler(connection: AVCaptureConnection, handler: (p1: any | null, p2: NSError | null) => void): void;

	/**
	 * @since 8.0
	 * @deprecated 10.0
	 */
	captureStillImageBracketAsynchronouslyFromConnectionWithSettingsArrayCompletionHandler(connection: AVCaptureConnection, settings: NSArray<AVCaptureBracketedStillImageSettings> | AVCaptureBracketedStillImageSettings[], handler: (p1: any | null, p2: AVCaptureBracketedStillImageSettings | null, p3: NSError | null) => void): void;

	/**
	 * @since 8.0
	 * @deprecated 10.0
	 */
	prepareToCaptureStillImageBracketFromConnectionWithSettingsArrayCompletionHandler(connection: AVCaptureConnection, settings: NSArray<AVCaptureBracketedStillImageSettings> | AVCaptureBracketedStillImageSettings[], handler: (p1: boolean, p2: NSError | null) => void): void;
}

export namespace AVCaptureStillImageOutput {
	/** The initializer token objects AVCaptureStillImageOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class AVCaptureSynchronizedData extends NSObject {

	readonly timestamp: CMTime;
}

export namespace AVCaptureSynchronizedData {
	/** The initializer token objects AVCaptureSynchronizedData answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export class AVCaptureSynchronizedDataCollection extends NSObject implements NSFastEnumeration {

	readonly count: number;
	[Symbol.iterator](): Iterator<any>;

	objectForKeyedSubscript(key: AVCaptureOutput): AVCaptureSynchronizedData | null;

	synchronizedDataForCaptureOutput(captureOutput: AVCaptureOutput): AVCaptureSynchronizedData | null;
}

export namespace AVCaptureSynchronizedDataCollection {
	/** The initializer token objects AVCaptureSynchronizedDataCollection answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export class AVCaptureSynchronizedDepthData extends AVCaptureSynchronizedData {

	readonly depthData: AVDepthData;

	readonly depthDataWasDropped: boolean;

	readonly droppedReason: AVCaptureOutputDataDroppedReason;
}

export namespace AVCaptureSynchronizedDepthData {
	/** The initializer token objects AVCaptureSynchronizedDepthData answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export class AVCaptureSynchronizedMetadataObjectData extends AVCaptureSynchronizedData {

	readonly metadataObjects: NSArray<AVMetadataObject>;
}

export namespace AVCaptureSynchronizedMetadataObjectData {
	/** The initializer token objects AVCaptureSynchronizedMetadataObjectData answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export class AVCaptureSynchronizedSampleBufferData extends AVCaptureSynchronizedData {

	readonly droppedReason: AVCaptureOutputDataDroppedReason;

	readonly sampleBuffer: any;

	readonly sampleBufferWasDropped: boolean;
}

export namespace AVCaptureSynchronizedSampleBufferData {
	/** The initializer token objects AVCaptureSynchronizedSampleBufferData answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class AVCaptureSystemExposureBiasSlider extends AVCaptureControl {

	constructor(o: { device: AVCaptureDevice; });

	constructor(o: { device: AVCaptureDevice; action: (p1: number) => void; });

	constructor(args: interop.Args<{}, AVCaptureSystemExposureBiasSlider.Initializers>);

	initWithDevice(device: AVCaptureDevice): this;

	initWithDeviceAction(device: AVCaptureDevice, action: (p1: number) => void): this;
}

export namespace AVCaptureSystemExposureBiasSlider {
	/** The initializer token objects AVCaptureSystemExposureBiasSlider answers to, for [interop.initializer.args]. */
	type Initializers = { device: AVCaptureDevice; } | { device: AVCaptureDevice; action: (p1: number) => void; };
}

/**
 * @since 11.1
 */
export const enum AVCaptureSystemPressureFactors {

	None = 0,

	SystemTemperature = 1,

	PeakPower = 2,

	DepthModuleTemperature = 4,

	CameraTemperature = 8,

	BatteryStress = 16
}

/**
 * @since 11.1
 */
export var AVCaptureSystemPressureLevelCritical: string;

/**
 * @since 11.1
 */
export var AVCaptureSystemPressureLevelFair: string;

/**
 * @since 11.1
 */
export var AVCaptureSystemPressureLevelNominal: string;

/**
 * @since 11.1
 */
export var AVCaptureSystemPressureLevelSerious: string;

/**
 * @since 11.1
 */
export var AVCaptureSystemPressureLevelShutdown: string;

/**
 * @since 11.1
 */
export class AVCaptureSystemPressureState extends NSObject {

	readonly factors: AVCaptureSystemPressureFactors;

	readonly level: string;
}

export namespace AVCaptureSystemPressureState {
	/** The initializer token objects AVCaptureSystemPressureState answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export const enum AVCaptureSystemUserInterface {

	VideoEffects = 1,

	MicrophoneModes = 2
}

/**
 * @since 18.0
 */
export class AVCaptureSystemZoomSlider extends AVCaptureControl {

	constructor(o: { device: AVCaptureDevice; });

	constructor(o: { device: AVCaptureDevice; action: (p1: number) => void; });

	constructor(args: interop.Args<{}, AVCaptureSystemZoomSlider.Initializers>);

	initWithDevice(device: AVCaptureDevice): this;

	initWithDeviceAction(device: AVCaptureDevice, action: (p1: number) => void): this;
}

export namespace AVCaptureSystemZoomSlider {
	/** The initializer token objects AVCaptureSystemZoomSlider answers to, for [interop.initializer.args]. */
	type Initializers = { device: AVCaptureDevice; } | { device: AVCaptureDevice; action: (p1: number) => void; };
}

/**
 * @since 26.0
 */
export interface AVCaptureTimecode {
	hours: number;
	minutes: number;
	seconds: number;
	frames: number;
	userBits: number;
	frameDuration: CMTime;
	sourceType: AVCaptureTimecodeSourceType;
}
export var AVCaptureTimecode: interop.StructType<AVCaptureTimecode>;

/**
 * @since 26.0
 */
export function AVCaptureTimecodeAdvancedByFrames(timecode: AVCaptureTimecode, framesToAdd: number): AVCaptureTimecode;

/**
 * @since 26.0
 */
export function AVCaptureTimecodeCreateMetadataSampleBufferAssociatedWithPresentationTimeStamp(timecode: AVCaptureTimecode, presentationTimeStamp: CMTime): interop.Unmanaged<any | null>;

/**
 * @since 26.0
 */
export function AVCaptureTimecodeCreateMetadataSampleBufferForDuration(timecode: AVCaptureTimecode, duration: CMTime): interop.Unmanaged<any | null>;

/**
 * @since 26.0
 */
export class AVCaptureTimecodeGenerator extends NSObject {

	readonly availableSources: NSArray<AVCaptureTimecodeSource>;

	readonly currentSource: AVCaptureTimecodeSource;

	readonly delegate: AVCaptureTimecodeGeneratorDelegate | null;

	readonly delegateCallbackQueue: NSObject & OS_dispatch_queue | null;

	synchronizationTimeout: number;

	timecodeAlignmentOffset: number;

	timecodeFrameDuration: CMTime;

	static readonly frameCountSource: AVCaptureTimecodeSource;

	static readonly realTimeClockSource: AVCaptureTimecodeSource;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCaptureTimecodeGenerator.Initializers>);

	generateInitialTimecode(): AVCaptureTimecode;

	setDelegateQueue(delegate: AVCaptureTimecodeGeneratorDelegate | null, callbackQueue: NSObject & OS_dispatch_queue | null): void;

	startSynchronizationWithTimecodeSource(source: AVCaptureTimecodeSource): void;
}

export namespace AVCaptureTimecodeGenerator {
	/** The initializer token objects AVCaptureTimecodeGenerator answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export interface AVCaptureTimecodeGeneratorDelegate extends NSObjectProtocol {

	timecodeGeneratorDidReceiveUpdateFromSource(generator: AVCaptureTimecodeGenerator, timecode: AVCaptureTimecode, source: AVCaptureTimecodeSource): void;

	timecodeGeneratorDidUpdateAvailableSources(generator: AVCaptureTimecodeGenerator, availableSources: NSArray<AVCaptureTimecodeSource> | AVCaptureTimecodeSource[]): void;

	timecodeGeneratorTransitionedToSynchronizationStatusForSource(generator: AVCaptureTimecodeGenerator, synchronizationStatus: AVCaptureTimecodeGeneratorSynchronizationStatus, source: AVCaptureTimecodeSource): void;
}
export var AVCaptureTimecodeGeneratorDelegate: {

	prototype: AVCaptureTimecodeGeneratorDelegate;
};

/**
 * @since 26.0
 */
export const enum AVCaptureTimecodeGeneratorSynchronizationStatus {

	Unknown = 0,

	SourceSelected = 1,

	Synchronizing = 2,

	Synchronized = 3,

	TimedOut = 4,

	SourceUnavailable = 5,

	SourceUnsupported = 6,

	NotRequired = 7
}

/**
 * @since 26.0
 */
export class AVCaptureTimecodeSource extends NSObject implements NSCopying {

	readonly displayName: string;

	readonly type: AVCaptureTimecodeSourceType;

	readonly uuid: NSUUID;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCaptureTimecodeSource.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVCaptureTimecodeSource {
	/** The initializer token objects AVCaptureTimecodeSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export const enum AVCaptureTimecodeSourceType {

	FrameCount = 0,

	RealTimeClock = 1,

	External = 2
}

/**
 * @since 4.0
 */
export const enum AVCaptureTorchMode {

	Off = 0,

	On = 1,

	Auto = 2
}

/**
 * @since 4.0
 */
export class AVCaptureVideoDataOutput extends AVCaptureOutput {

	alwaysDiscardsLateVideoFrames: boolean;

	/**
	 * @since 13.0
	 */
	automaticallyConfiguresOutputBufferDimensions: boolean;

	/**
	 * @since 5.0
	 */
	readonly availableVideoCVPixelFormatTypes: NSArray<number>;

	/**
	 * @since 5.0
	 */
	readonly availableVideoCodecTypes: NSArray<string>;

	/**
	 * @since 13.0
	 */
	deliversPreviewSizedOutputBuffers: boolean;

	/**
	 * @since 4.0
	 * @deprecated 5.0
	 */
	minFrameDuration: CMTime;

	/**
	 * @since 26.0
	 */
	preparesCellularRadioForNetworkConnection: boolean;

	/**
	 * @since 26.0
	 */
	preservesDynamicHDRMetadata: boolean;

	/**
	 * @since 26.0
	 */
	readonly recommendedMediaTimeScaleForAssetWriter: number;

	readonly sampleBufferCallbackQueue: NSObject & OS_dispatch_queue | null;

	readonly sampleBufferDelegate: AVCaptureVideoDataOutputSampleBufferDelegate | null;

	videoSettings: NSDictionary<string, any>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCaptureVideoDataOutput.Initializers>);

	/**
	 * @since 11.0
	 */
	availableVideoCodecTypesForAssetWriterWithOutputFileType(outputFileType: string): NSArray<string>;

	/**
	 * @since 26.0
	 */
	recommendedMovieMetadataForVideoCodecTypeAssetWriterOutputFileType(videoCodecType: string, outputFileType: string): NSArray<AVMetadataItem> | null;

	/**
	 * @since 7.0
	 */
	recommendedVideoSettingsForAssetWriterWithOutputFileType(outputFileType: string): NSDictionary<string, any> | null;

	/**
	 * @since 11.0
	 */
	recommendedVideoSettingsForVideoCodecTypeAssetWriterOutputFileType(videoCodecType: string, outputFileType: string): NSDictionary<string, any> | null;

	/**
	 * @since 17.0
	 */
	recommendedVideoSettingsForVideoCodecTypeAssetWriterOutputFileTypeOutputFileURL(videoCodecType: string, outputFileType: string, outputFileURL: NSURL | null): NSDictionary<string, any> | null;

	setSampleBufferDelegateQueue(sampleBufferDelegate: AVCaptureVideoDataOutputSampleBufferDelegate | null, sampleBufferCallbackQueue: NSObject & OS_dispatch_queue | null): void;
}

export namespace AVCaptureVideoDataOutput {
	/** The initializer token objects AVCaptureVideoDataOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export interface AVCaptureVideoDataOutputSampleBufferDelegate extends NSObjectProtocol {

	/**
	 * @since 6.0
	 */
	captureOutputDidDropSampleBufferFromConnection?(output: AVCaptureOutput, sampleBuffer: any, connection: AVCaptureConnection): void;

	captureOutputDidOutputSampleBufferFromConnection?(output: AVCaptureOutput, sampleBuffer: any, connection: AVCaptureConnection): void;
}
export var AVCaptureVideoDataOutputSampleBufferDelegate: {

	prototype: AVCaptureVideoDataOutputSampleBufferDelegate;
};

/**
 * @since 4.0
 */
export const enum AVCaptureVideoOrientation {

	Portrait = 1,

	PortraitUpsideDown = 2,

	LandscapeRight = 3,

	LandscapeLeft = 4
}

/**
 * @since 4.0
 */
export class AVCaptureVideoPreviewLayer extends CALayer {

	static layer(): AVCaptureVideoPreviewLayer; // inherited from CALayer

	static layerWithSession(session: AVCaptureSession): AVCaptureVideoPreviewLayer;

	/**
	 * @since 8.0
	 */
	static layerWithSessionWithNoConnection(session: AVCaptureSession): AVCaptureVideoPreviewLayer;

	/**
	 * @since 4.0
	 * @deprecated 6.0
	 */
	automaticallyAdjustsMirroring: boolean;

	/**
	 * @since 6.0
	 */
	readonly connection: AVCaptureConnection | null;

	/**
	 * @since 26.0
	 */
	deferredStartEnabled: boolean;

	/**
	 * @since 26.0
	 */
	readonly deferredStartSupported: boolean;

	/**
	 * @since 4.0
	 * @deprecated 6.0
	 */
	mirrored: boolean;

	/**
	 * @since 4.0
	 * @deprecated 6.0
	 */
	readonly mirroringSupported: boolean;

	/**
	 * @since 4.0
	 * @deprecated 6.0
	 */
	orientation: AVCaptureVideoOrientation;

	/**
	 * @since 4.0
	 * @deprecated 6.0
	 */
	readonly orientationSupported: boolean;

	/**
	 * @since 13.0
	 */
	readonly previewing: boolean;

	session: AVCaptureSession | null;

	videoGravity: string;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { layer: any; }); // inherited from CALayer

	constructor(o: { session: AVCaptureSession; });

	/**
	 * @since 8.0
	 */
	constructor(o: { sessionWithNoConnection: AVCaptureSession; });

	constructor(args: interop.Args<{}, AVCaptureVideoPreviewLayer.Initializers>);

	/**
	 * @since 6.0
	 */
	captureDevicePointOfInterestForPoint(pointInLayer: CGPoint): CGPoint;

	initWithSession(session: AVCaptureSession): this;

	/**
	 * @since 8.0
	 */
	initWithSessionWithNoConnection(session: AVCaptureSession): this;

	/**
	 * @since 7.0
	 */
	metadataOutputRectOfInterestForRect(rectInLayerCoordinates: CGRect): CGRect;

	/**
	 * @since 6.0
	 */
	pointForCaptureDevicePointOfInterest(captureDevicePointOfInterest: CGPoint): CGPoint;

	/**
	 * @since 7.0
	 */
	rectForMetadataOutputRectOfInterest(rectInMetadataOutputCoordinates: CGRect): CGRect;

	/**
	 * @since 8.0
	 */
	setSessionWithNoConnection(session: AVCaptureSession): void;

	/**
	 * @since 6.0
	 */
	transformedMetadataObjectForMetadataObject(metadataObject: AVMetadataObject): AVMetadataObject | null;
}

export namespace AVCaptureVideoPreviewLayer {
	/** The initializer token objects AVCaptureVideoPreviewLayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { layer: any; } | { session: AVCaptureSession; } | { sessionWithNoConnection: AVCaptureSession; };
}

/**
 * @since 8.0
 */
export const enum AVCaptureVideoStabilizationMode {

	Off = 0,

	Standard = 1,

	Cinematic = 2,

	CinematicExtended = 3,

	PreviewOptimized = 4,

	CinematicExtendedEnhanced = 5,

	LowLatency = 6,

	Auto = -1
}

export interface AVCaptureWhiteBalanceChromaticityValues {
	x: number;
	y: number;
}
export var AVCaptureWhiteBalanceChromaticityValues: interop.StructType<AVCaptureWhiteBalanceChromaticityValues>;

export interface AVCaptureWhiteBalanceGains {
	redGain: number;
	greenGain: number;
	blueGain: number;
}
export var AVCaptureWhiteBalanceGains: interop.StructType<AVCaptureWhiteBalanceGains>;

/**
 * @since 8.0
 */
export var AVCaptureWhiteBalanceGainsCurrent: AVCaptureWhiteBalanceGains;

/**
 * @since 4.0
 */
export const enum AVCaptureWhiteBalanceMode {

	Locked = 0,

	AutoWhiteBalance = 1,

	ContinuousAutoWhiteBalance = 2
}

export interface AVCaptureWhiteBalanceTemperatureAndTintValues {
	temperature: number;
	tint: number;
}
export var AVCaptureWhiteBalanceTemperatureAndTintValues: interop.StructType<AVCaptureWhiteBalanceTemperatureAndTintValues>;

/**
 * @since 26.0
 */
export var AVCaptureWhiteBalanceTemperatureAndTintValuesCloudy: AVCaptureWhiteBalanceTemperatureAndTintValues;

/**
 * @since 26.0
 */
export var AVCaptureWhiteBalanceTemperatureAndTintValuesDaylight: AVCaptureWhiteBalanceTemperatureAndTintValues;

/**
 * @since 26.0
 */
export var AVCaptureWhiteBalanceTemperatureAndTintValuesFluorescent: AVCaptureWhiteBalanceTemperatureAndTintValues;

/**
 * @since 26.0
 */
export var AVCaptureWhiteBalanceTemperatureAndTintValuesShadow: AVCaptureWhiteBalanceTemperatureAndTintValues;

/**
 * @since 26.0
 */
export var AVCaptureWhiteBalanceTemperatureAndTintValuesTungsten: AVCaptureWhiteBalanceTemperatureAndTintValues;

/**
 * @since 4.0
 */
export class AVComposition extends AVAsset implements NSMutableCopying {

	static assetWithURL(URL: NSURL): AVComposition; // inherited from AVAsset

	/**
	 * @since 9.0
	 */
	readonly URLAssetInitializationOptions: NSDictionary<string, any>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVComposition.Initializers>);

	/**
	 * @since 15.0
	 */
	loadTrackWithTrackIDCompletionHandler(trackID: number, completionHandler: (p1: AVCompositionTrack, p2: NSError | null) => void): void;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	trackWithTrackID(trackID: number): AVCompositionTrack | null;
}

export namespace AVComposition {
	/** The initializer token objects AVComposition answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export class AVCompositionTrack extends AVAssetTrack {

	/**
	 * @since 13.0
	 */
	readonly formatDescriptionReplacements: NSArray<AVCompositionTrackFormatDescriptionReplacement>;

	segmentForTrackTime(trackTime: CMTime): AVCompositionTrackSegment | null;
}

export namespace AVCompositionTrack {
	/** The initializer token objects AVCompositionTrack answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class AVCompositionTrackFormatDescriptionReplacement extends NSObject implements NSSecureCoding {

	readonly originalFormatDescription: any;

	readonly replacementFormatDescription: any;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVCompositionTrackFormatDescriptionReplacement.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace AVCompositionTrackFormatDescriptionReplacement {
	/** The initializer token objects AVCompositionTrackFormatDescriptionReplacement answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 4.0
 */
export class AVCompositionTrackSegment extends AVAssetTrackSegment {

	static compositionTrackSegmentWithTimeRange(timeRange: CMTimeRange): AVCompositionTrackSegment;

	static compositionTrackSegmentWithURLTrackIDSourceTimeRangeTargetTimeRange(URL: NSURL, trackID: number, sourceTimeRange: CMTimeRange, targetTimeRange: CMTimeRange): AVCompositionTrackSegment;

	readonly sourceTrackID: number;

	readonly sourceURL: NSURL | null;

	constructor(o: { timeRange: CMTimeRange; });

	constructor(o: { URL: NSURL; trackID: number; sourceTimeRange: CMTimeRange; targetTimeRange: CMTimeRange; });

	constructor(args: interop.Args<{}, AVCompositionTrackSegment.Initializers>);

	initWithTimeRange(timeRange: CMTimeRange): this;

	initWithURLTrackIDSourceTimeRangeTargetTimeRange(URL: NSURL, trackID: number, sourceTimeRange: CMTimeRange, targetTimeRange: CMTimeRange): this;
}

export namespace AVCompositionTrackSegment {
	/** The initializer token objects AVCompositionTrackSegment answers to, for [interop.initializer.args]. */
	type Initializers = { timeRange: CMTimeRange; } | { URL: NSURL; trackID: number; sourceTimeRange: CMTimeRange; targetTimeRange: CMTimeRange; };
}

/**
 * @since 14.5
 */
export class AVContentKey extends NSObject {

	readonly contentKeySpecifier: AVContentKeySpecifier;

	/**
	 * @since 17.4
	 */
	readonly externalContentProtectionStatus: AVExternalContentProtectionStatus;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVContentKey.Initializers>);

	/**
	 * @since 17.4
	 */
	revoke(): void;
}

export namespace AVContentKey {
	/** The initializer token objects AVContentKey answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.3
 */
export interface AVContentKeyRecipient {

	mayRequireContentKeysForMediaDataProcessing: boolean;

	/**
	 * @since 14.5
	 */
	contentKeySessionDidProvideContentKey?(contentKeySession: AVContentKeySession, contentKey: AVContentKey): void;
}
export var AVContentKeyRecipient: {

	prototype: AVContentKeyRecipient;
};

/**
 * @since 10.3
 */
export class AVContentKeyRequest extends NSObject {

	/**
	 * @since 27.0
	 */
	readonly canBeFulfilledWithAdvisoryKey: boolean;

	readonly canProvidePersistableContentKey: boolean;

	/**
	 * @since 14.5
	 */
	readonly contentKey: AVContentKey | null;

	/**
	 * @since 14.5
	 */
	readonly contentKeySpecifier: AVContentKeySpecifier;

	readonly error: NSError | null;

	readonly identifier: any | null;

	readonly initializationData: NSData | null;

	/**
	 * @since 12.2
	 */
	readonly options: NSDictionary<string, any>;

	/**
	 * @since 26.0
	 */
	readonly originatingRecipient: AVContentKeyRecipient | null;

	readonly renewsExpiringResponseData: boolean;

	readonly status: AVContentKeyRequestStatus;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVContentKeyRequest.Initializers>);

	/**
	 * @since 27.0
	 */
	makeOptionalStreamingContentKeyRequestDataForAppContentIdentifierOptionsCompletionHandler(appIdentifier: NSData, contentIdentifier: NSData | null, options: NSDictionary<string, any> | null, completionHandler: (p1: NSData | null, p2: NSError | null) => void): void;

	makeStreamingContentKeyRequestDataForAppContentIdentifierOptionsCompletionHandler(appIdentifier: NSData, contentIdentifier: NSData | null, options: NSDictionary<string, any> | null, handler: (p1: NSData | null, p2: NSError | null) => void): void;

	processContentKeyResponse(keyResponse: AVContentKeyResponse): void;

	processContentKeyResponseError(error: NSError): void;

	/**
	 * @since 10.3
	 * @deprecated 11.2
	 */
	respondByRequestingPersistableContentKeyRequest(): void;

	/**
	 * @since 11.2
	 */
	respondByRequestingPersistableContentKeyRequestAndReturnError(error?: interop.Reference<NSError>): boolean;
}

export namespace AVContentKeyRequest {
	/** The initializer token objects AVContentKeyRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.3
 */
export var AVContentKeyRequestProtocolVersionsKey: string;

/**
 * @since 26.0
 */
export var AVContentKeyRequestRandomDeviceIdentifierSeedKey: string;

/**
 * @since 13.0
 */
export var AVContentKeyRequestRequiresValidationDataInSecureTokenKey: string;

/**
 * @since 10.3
 */
export var AVContentKeyRequestRetryReasonReceivedObsoleteContentKey: string;

/**
 * @since 10.3
 */
export var AVContentKeyRequestRetryReasonReceivedResponseWithExpiredLease: string;

/**
 * @since 10.3
 */
export var AVContentKeyRequestRetryReasonTimedOut: string;

/**
 * @since 26.0
 */
export var AVContentKeyRequestShouldRandomizeDeviceIdentifierKey: string;

/**
 * @since 10.3
 */
export const enum AVContentKeyRequestStatus {

	RequestingResponse = 0,

	ReceivedResponse = 1,

	Renewed = 2,

	Retried = 3,

	Cancelled = 4,

	Failed = 5
}

/**
 * @since 10.3
 */
export class AVContentKeyResponse extends NSObject {

	/**
	 * @since 13.0
	 */
	static contentKeyResponseWithAuthorizationTokenData(authorizationTokenData: NSData): AVContentKeyResponse;

	/**
	 * @since 11.0
	 */
	static contentKeyResponseWithClearKeyDataInitializationVector(keyData: NSData, initializationVector: NSData | null): AVContentKeyResponse;

	static contentKeyResponseWithFairPlayStreamingKeyResponseData(keyResponseData: NSData): AVContentKeyResponse;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVContentKeyResponse.Initializers>);
}

export namespace AVContentKeyResponse {
	/** The initializer token objects AVContentKeyResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.3
 */
export class AVContentKeySession extends NSObject {

	/**
	 * @since 11.0
	 */
	static contentKeySessionWithKeySystem(keySystem: string): AVContentKeySession;

	static contentKeySessionWithKeySystemStorageDirectoryAtURL(keySystem: string, storageURL: NSURL): AVContentKeySession;

	static pendingExpiredSessionReportsWithAppIdentifierStorageDirectoryAtURL(appIdentifier: NSData, storageURL: NSURL): NSArray<NSData>;

	static removePendingExpiredSessionReportsWithAppIdentifierStorageDirectoryAtURL(expiredSessionReports: NSArray<NSData> | NSData[], appIdentifier: NSData, storageURL: NSURL): void;

	readonly contentKeyRecipients: NSArray<AVContentKeyRecipient>;

	readonly contentProtectionSessionIdentifier: NSData | null;

	readonly delegate: AVContentKeySessionDelegate | null;

	readonly delegateQueue: NSObject & OS_dispatch_queue | null;

	readonly keySystem: string;

	readonly storageURL: NSURL | null;

	/**
	 * @since 27.0
	 */
	supportsAdvisoryKeys: boolean;

	addContentKeyRecipient(recipient: AVContentKeyRecipient): void;

	expire(): void;

	/**
	 * @since 12.2
	 */
	invalidateAllPersistableContentKeysForAppOptionsCompletionHandler(appIdentifier: NSData, options: NSDictionary<string, any> | null, handler: (p1: NSData | null, p2: NSError | null) => void): void;

	/**
	 * @since 12.2
	 */
	invalidatePersistableContentKeyOptionsCompletionHandler(persistableContentKeyData: NSData, options: NSDictionary<string, any> | null, handler: (p1: NSData | null, p2: NSError | null) => void): void;

	/**
	 * @since 11.0
	 */
	makeSecureTokenForExpirationDateOfPersistableContentKeyCompletionHandler(persistableContentKeyData: NSData, handler: (p1: NSData | null, p2: NSError | null) => void): void;

	processContentKeyRequestWithIdentifierInitializationDataOptions(identifier: any | null, initializationData: NSData | null, options: NSDictionary<string, any> | null): void;

	removeContentKeyRecipient(recipient: AVContentKeyRecipient): void;

	renewExpiringResponseDataForContentKeyRequest(contentKeyRequest: AVContentKeyRequest): void;

	setDelegateQueue(delegate: AVContentKeySessionDelegate | null, delegateQueue: NSObject & OS_dispatch_queue | null): void;
}

export namespace AVContentKeySession {
	/** The initializer token objects AVContentKeySession answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.3
 */
export interface AVContentKeySessionDelegate extends NSObjectProtocol {

	contentKeySessionContentKeyRequestDidFailWithError?(session: AVContentKeySession, keyRequest: AVContentKeyRequest, err: NSError): void;

	/**
	 * @since 12.0
	 */
	contentKeySessionContentKeyRequestDidSucceed?(session: AVContentKeySession, keyRequest: AVContentKeyRequest): void;

	contentKeySessionContentProtectionSessionIdentifierDidChange?(session: AVContentKeySession): void;

	/**
	 * @since 12.0
	 */
	contentKeySessionDidGenerateExpiredSessionReport?(session: AVContentKeySession): void;

	contentKeySessionDidProvideContentKeyRequest(session: AVContentKeySession, keyRequest: AVContentKeyRequest): void;

	/**
	 * @since 17.4
	 */
	contentKeySessionDidProvideContentKeyRequestsForInitializationData?(session: AVContentKeySession, keyRequests: NSArray<AVContentKeyRequest> | AVContentKeyRequest[], initializationData: NSData | null): void;

	contentKeySessionDidProvidePersistableContentKeyRequest?(session: AVContentKeySession, keyRequest: AVPersistableContentKeyRequest): void;

	contentKeySessionDidProvideRenewingContentKeyRequest?(session: AVContentKeySession, keyRequest: AVContentKeyRequest): void;

	/**
	 * @since 11.0
	 */
	contentKeySessionDidUpdatePersistableContentKeyForContentKeyIdentifier?(session: AVContentKeySession, persistableContentKey: NSData, keyIdentifier: any): void;

	/**
	 * @since 17.4
	 */
	contentKeySessionExternalProtectionStatusDidChangeForContentKey?(session: AVContentKeySession, contentKey: AVContentKey): void;

	contentKeySessionShouldRetryContentKeyRequestReason?(session: AVContentKeySession, keyRequest: AVContentKeyRequest, retryReason: string): boolean;
}
export var AVContentKeySessionDelegate: {

	prototype: AVContentKeySessionDelegate;
};

/**
 * @since 12.2
 */
export var AVContentKeySessionServerPlaybackContextOptionProtocolVersions: string;

/**
 * @since 12.2
 */
export var AVContentKeySessionServerPlaybackContextOptionServerChallenge: string;

/**
 * @since 14.5
 */
export class AVContentKeySpecifier extends NSObject {

	static contentKeySpecifierForKeySystemIdentifierOptions(keySystem: string, contentKeyIdentifier: any, options: NSDictionary<string, any>): AVContentKeySpecifier;

	readonly identifier: any;

	readonly keySystem: string;

	readonly options: NSDictionary<string, any>;

	constructor(); // inherited from NSObject

	constructor(o: { forKeySystem: string; identifier: any; options: NSDictionary<string, any>; });

	constructor(args: interop.Args<{}, AVContentKeySpecifier.Initializers>);

	initForKeySystemIdentifierOptions(keySystem: string, contentKeyIdentifier: any, options: NSDictionary<string, any>): this;
}

export namespace AVContentKeySpecifier {
	/** The initializer token objects AVContentKeySpecifier answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { forKeySystem: string; identifier: any; options: NSDictionary<string, any>; };
}

/**
 * @since 13.0
 */
export var AVContentKeySystemAuthorizationToken: string;

/**
 * @since 11.0
 */
export var AVContentKeySystemClearKey: string;

/**
 * @since 10.3
 */
export var AVContentKeySystemFairPlayStreaming: string;

/**
 * @since 15.0
 */
export class AVCoordinatedPlaybackParticipant extends NSObject {

	readonly identifier: NSUUID;

	readonly readyToPlay: boolean;

	readonly suspensionReasons: NSArray<string>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCoordinatedPlaybackParticipant.Initializers>);
}

export namespace AVCoordinatedPlaybackParticipant {
	/** The initializer token objects AVCoordinatedPlaybackParticipant answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export class AVCoordinatedPlaybackSuspension extends NSObject {

	readonly beginDate: Date;

	readonly reason: string;

	end(): void;

	endProposingNewTime(time: CMTime): void;
}

export namespace AVCoordinatedPlaybackSuspension {
	/** The initializer token objects AVCoordinatedPlaybackSuspension answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export var AVCoordinatedPlaybackSuspensionReasonAudioSessionInterrupted: string;

/**
 * @since 15.0
 */
export var AVCoordinatedPlaybackSuspensionReasonCoordinatedPlaybackNotPossible: string;

/**
 * @since 15.0
 */
export var AVCoordinatedPlaybackSuspensionReasonPlayingInterstitial: string;

/**
 * @since 15.0
 */
export var AVCoordinatedPlaybackSuspensionReasonStallRecovery: string;

/**
 * @since 15.0
 */
export var AVCoordinatedPlaybackSuspensionReasonUserActionRequired: string;

/**
 * @since 15.0
 */
export var AVCoordinatedPlaybackSuspensionReasonUserIsChangingCurrentTime: string;

/**
 * @since 4.0
 */
export var AVCoreAnimationBeginTimeAtZero: number;

/**
 * @since 26.0
 */
export class AVCustomMediaSelectionScheme extends NSObject implements NSCopying {

	readonly availableLanguages: NSArray<string>;

	readonly selectors: NSArray<AVMediaPresentationSelector>;

	readonly shouldOfferLanguageSelection: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVCustomMediaSelectionScheme.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	mediaPresentationSettingsForSelectorComplementaryToLanguageSettings(selector: AVMediaPresentationSelector, language: string | null, settings: NSArray<AVMediaPresentationSetting> | AVMediaPresentationSetting[]): NSArray<AVMediaPresentationSetting>;
}

export namespace AVCustomMediaSelectionScheme {
	/** The initializer token objects AVCustomMediaSelectionScheme answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class AVDateRangeMetadataGroup extends AVMetadataGroup implements NSCopying, NSMutableCopying {

	readonly endDate: Date | null;

	readonly startDate: Date;

	constructor(); // inherited from NSObject

	constructor(o: { items: NSArray<AVMetadataItem> | AVMetadataItem[]; startDate: Date; endDate: Date | null; });

	constructor(args: interop.Args<{}, AVDateRangeMetadataGroup.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithItemsStartDateEndDate(items: NSArray<AVMetadataItem> | AVMetadataItem[], startDate: Date, endDate: Date | null): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVDateRangeMetadataGroup {
	/** The initializer token objects AVDateRangeMetadataGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { items: NSArray<AVMetadataItem> | AVMetadataItem[]; startDate: Date; endDate: Date | null; };
}

/**
 * @since 15.0
 */
export class AVDelegatingPlaybackCoordinator extends AVPlaybackCoordinator {

	readonly currentItemIdentifier: string | null;

	readonly playbackControlDelegate: AVPlaybackCoordinatorPlaybackControlDelegate | null;

	constructor(o: { playbackControlDelegate: AVPlaybackCoordinatorPlaybackControlDelegate; });

	constructor(args: interop.Args<{}, AVDelegatingPlaybackCoordinator.Initializers>);

	coordinateRateChangeToRateOptions(rate: number, options: AVDelegatingPlaybackCoordinatorRateChangeOptions): void;

	coordinateSeekToTimeOptions(time: CMTime, options: AVDelegatingPlaybackCoordinatorSeekOptions): void;

	initWithPlaybackControlDelegate(playbackControlDelegate: AVPlaybackCoordinatorPlaybackControlDelegate): this;

	reapplyCurrentItemStateToPlaybackControlDelegate(): void;

	transitionToItemWithIdentifierProposingInitialTimingBasedOnTimebase(itemIdentifier: string | null, snapshotTimebase: any | null): void;
}

export namespace AVDelegatingPlaybackCoordinator {
	/** The initializer token objects AVDelegatingPlaybackCoordinator answers to, for [interop.initializer.args]. */
	type Initializers = { playbackControlDelegate: AVPlaybackCoordinatorPlaybackControlDelegate; };
}

/**
 * @since 15.0
 */
export class AVDelegatingPlaybackCoordinatorBufferingCommand extends AVDelegatingPlaybackCoordinatorPlaybackControlCommand {

	readonly anticipatedPlaybackRate: number;

	readonly completionDueDate: Date | null;
}

export namespace AVDelegatingPlaybackCoordinatorBufferingCommand {
	/** The initializer token objects AVDelegatingPlaybackCoordinatorBufferingCommand answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class AVDelegatingPlaybackCoordinatorPauseCommand extends AVDelegatingPlaybackCoordinatorPlaybackControlCommand {

	readonly anticipatedPlaybackRate: number;

	readonly shouldBufferInAnticipationOfPlayback: boolean;
}

export namespace AVDelegatingPlaybackCoordinatorPauseCommand {
	/** The initializer token objects AVDelegatingPlaybackCoordinatorPauseCommand answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class AVDelegatingPlaybackCoordinatorPlayCommand extends AVDelegatingPlaybackCoordinatorPlaybackControlCommand {

	readonly hostClockTime: CMTime;

	readonly itemTime: CMTime;

	readonly rate: number;
}

export namespace AVDelegatingPlaybackCoordinatorPlayCommand {
	/** The initializer token objects AVDelegatingPlaybackCoordinatorPlayCommand answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class AVDelegatingPlaybackCoordinatorPlaybackControlCommand extends NSObject {

	readonly expectedCurrentItemIdentifier: string;

	readonly originator: AVCoordinatedPlaybackParticipant | null;
}

export namespace AVDelegatingPlaybackCoordinatorPlaybackControlCommand {
	/** The initializer token objects AVDelegatingPlaybackCoordinatorPlaybackControlCommand answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum AVDelegatingPlaybackCoordinatorRateChangeOptions {

	PlayImmediately = 1
}

/**
 * @since 15.0
 */
export class AVDelegatingPlaybackCoordinatorSeekCommand extends AVDelegatingPlaybackCoordinatorPlaybackControlCommand {

	readonly anticipatedPlaybackRate: number;

	readonly completionDueDate: Date | null;

	readonly itemTime: CMTime;

	readonly shouldBufferInAnticipationOfPlayback: boolean;
}

export namespace AVDelegatingPlaybackCoordinatorSeekCommand {
	/** The initializer token objects AVDelegatingPlaybackCoordinatorSeekCommand answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum AVDelegatingPlaybackCoordinatorSeekOptions {

	ResumeImmediately = 1
}

/**
 * @since 11.0
 */
export class AVDepthData extends NSObject {

	static depthDataFromDictionaryRepresentationError(imageSourceAuxDataInfoDictionary: NSDictionary<any, any>, error?: interop.Reference<NSError>): AVDepthData;

	readonly availableDepthDataTypes: NSArray<number>;

	readonly cameraCalibrationData: AVCameraCalibrationData | null;

	readonly depthDataAccuracy: AVDepthDataAccuracy;

	readonly depthDataFiltered: boolean;

	readonly depthDataMap: any;

	readonly depthDataQuality: AVDepthDataQuality;

	readonly depthDataType: number;

	depthDataByApplyingExifOrientation(exifOrientation: CGImagePropertyOrientation): this;

	depthDataByConvertingToDepthDataType(depthDataType: number): this;

	depthDataByReplacingDepthDataMapWithPixelBufferError(pixelBuffer: any, error?: interop.Reference<NSError>): this;

	dictionaryRepresentationForAuxiliaryDataType(outAuxDataType: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): NSDictionary<any, any> | null;
}

export namespace AVDepthData {
	/** The initializer token objects AVDepthData answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export const enum AVDepthDataAccuracy {

	Relative = 0,

	Absolute = 1
}

/**
 * @since 11.0
 */
export const enum AVDepthDataQuality {

	Low = 0,

	High = 1
}

export interface AVEdgeWidths {
	left: number;
	top: number;
	right: number;
	bottom: number;
}
export var AVEdgeWidths: interop.StructType<AVEdgeWidths>;

export const enum AVError {

	Unknown = -11800,

	OutOfMemory = -11801,

	SessionNotRunning = -11803,

	DeviceAlreadyUsedByAnotherSession = -11804,

	NoDataCaptured = -11805,

	SessionConfigurationChanged = -11806,

	DiskFull = -11807,

	DeviceWasDisconnected = -11808,

	MediaChanged = -11809,

	MaximumDurationReached = -11810,

	MaximumFileSizeReached = -11811,

	MediaDiscontinuity = -11812,

	MaximumNumberOfSamplesForFileFormatReached = -11813,

	DeviceNotConnected = -11814,

	DeviceInUseByAnotherApplication = -11815,

	DeviceLockedForConfigurationByAnotherProcess = -11817,

	SessionWasInterrupted = -11818,

	MediaServicesWereReset = -11819,

	ExportFailed = -11820,

	DecodeFailed = -11821,

	InvalidSourceMedia = -11822,

	FileAlreadyExists = -11823,

	CompositionTrackSegmentsNotContiguous = -11824,

	InvalidCompositionTrackSegmentDuration = -11825,

	InvalidCompositionTrackSegmentSourceStartTime = -11826,

	InvalidCompositionTrackSegmentSourceDuration = -11827,

	FileFormatNotRecognized = -11828,

	FileFailedToParse = -11829,

	MaximumStillImageCaptureRequestsExceeded = -11830,

	ContentIsProtected = -11831,

	NoImageAtTime = -11832,

	DecoderNotFound = -11833,

	EncoderNotFound = -11834,

	ContentIsNotAuthorized = -11835,

	ApplicationIsNotAuthorized = -11836,

	DeviceIsNotAvailableInBackground = -11837,

	OperationNotSupportedForAsset = -11838,

	DecoderTemporarilyUnavailable = -11839,

	EncoderTemporarilyUnavailable = -11840,

	InvalidVideoComposition = -11841,

	ReferenceForbiddenByReferencePolicy = -11842,

	InvalidOutputURLPathExtension = -11843,

	ScreenCaptureFailed = -11844,

	DisplayWasDisabled = -11845,

	TorchLevelUnavailable = -11846,

	OperationInterrupted = -11847,

	IncompatibleAsset = -11848,

	FailedToLoadMediaData = -11849,

	ServerIncorrectlyConfigured = -11850,

	ApplicationIsNotAuthorizedToUseDevice = -11852,

	FailedToParse = -11853,

	FileTypeDoesNotSupportSampleReferences = -11854,

	UndecodableMediaData = -11855,

	AirPlayControllerRequiresInternet = -11856,

	AirPlayReceiverRequiresInternet = -11857,

	VideoCompositorFailed = -11858,

	RecordingAlreadyInProgress = -11859,

	CreateContentKeyRequestFailed = -11860,

	UnsupportedOutputSettings = -11861,

	OperationNotAllowed = -11862,

	ContentIsUnavailable = -11863,

	FormatUnsupported = -11864,

	MalformedDepth = -11865,

	ContentNotUpdated = -11866,

	NoLongerPlayable = -11867,

	NoCompatibleAlternatesForExternalDisplay = -11868,

	NoSourceTrack = -11869,

	ExternalPlaybackNotSupportedForAsset = -11870,

	OperationNotSupportedForPreset = -11871,

	SessionHardwareCostOverage = -11872,

	UnsupportedDeviceActiveFormat = -11873,

	IncorrectlyConfigured = -11875,

	SegmentStartedWithNonSyncSample = -11876,

	RosettaNotInstalled = -11877,

	OperationCancelled = -11878,

	ContentKeyRequestCancelled = -11879,

	InvalidSampleCursor = -11880,

	FailedToLoadSampleData = -11881,

	AirPlayReceiverTemporarilyUnavailable = -11882,

	EncodeFailed = -11883,

	SandboxExtensionDenied = -11884,

	ToneMappingFailed = -11885,

	MediaExtensionDisabled = -11886,

	MediaExtensionConflict = -11887,

	ContentKeyRequestPlaybackDestinationDoesNotSupportDeviceIdentifierRandomization = -11888,

	ContentKeyInvalid = -11889,

	NoSmartFramingsEnabled = -11890,

	AutoWhiteBalanceNotLocked = -11891,

	FollowExternalSyncDeviceTimedOut = -11892,

	FollowExternalSyncFailed = -11894,

	ExternalSyncDeviceFrequencyHigherThanSpecified = -11895,

	ExternalSyncDeviceFrequencyLowerThanSpecified = -11896,

	NotEnoughSpaceForProVideoStorageReplenishment = -11897
}

/**
 * @since 4.0
 */
export var AVErrorDeviceKey: string;

/**
 * @since 4.0
 */
export var AVErrorFileSizeKey: string;

/**
 * @since 8.0
 */
export var AVErrorFileTypeKey: string;

/**
 * @since 4.3
 */
export var AVErrorMediaSubTypeKey: string;

/**
 * @since 4.3
 */
export var AVErrorMediaTypeKey: string;

/**
 * @since 4.0
 */
export var AVErrorPIDKey: string;

/**
 * @since 8.0
 */
export var AVErrorPersistentTrackIDKey: string;

/**
 * @since 8.0
 */
export var AVErrorPresentationTimeStampKey: string;

/**
 * @since 4.0
 */
export var AVErrorRecordingSuccessfullyFinishedKey: string;

/**
 * @since 4.0
 */
export var AVErrorTimeKey: string;

/**
 * @since 18.0
 */
export class AVExposureBiasRange extends NSObject {

	readonly maxExposureBias: number;

	readonly minExposureBias: number;

	containsExposureBias(exposureBias: number): boolean;
}

export namespace AVExposureBiasRange {
	/** The initializer token objects AVExposureBiasRange answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.4
 */
export const enum AVExternalContentProtectionStatus {

	Pending = 0,

	Sufficient = 1,

	Insufficient = 2
}

/**
 * @since 17.0
 */
export class AVExternalStorageDevice extends NSObject {

	static requestAccessWithCompletionHandler(handler: (p1: boolean) => void): void;

	readonly connected: boolean;

	readonly displayName: string | null;

	readonly freeSize: number;

	/**
	 * @since 17.0
	 * @deprecated 27.0
	 */
	readonly notRecommendedForCaptureUse: boolean;

	/**
	 * @since 27.0
	 */
	readonly reasonsNotRecommendedForCaptureUse: NSSet<string>;

	readonly totalSize: number;

	readonly uuid: NSUUID | null;

	static readonly authorizationStatus: AVAuthorizationStatus;

	nextAvailableURLsWithPathExtensionsError(extensionArray: NSArray<string> | string[], error?: interop.Reference<NSError>): NSArray<NSURL> | null;
}

export namespace AVExternalStorageDevice {
	/** The initializer token objects AVExternalStorageDevice answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class AVExternalStorageDeviceDiscoverySession extends NSObject {

	readonly externalStorageDevices: NSArray<AVExternalStorageDevice>;

	static readonly sharedSession: AVExternalStorageDeviceDiscoverySession | null;

	static readonly supported: boolean;
}

export namespace AVExternalStorageDeviceDiscoverySession {
	/** The initializer token objects AVExternalStorageDeviceDiscoverySession answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27.0
 */
export var AVExternalStorageDeviceReasonNotRecommendedForCaptureUseEncrypted: string;

/**
 * @since 27.0
 */
export var AVExternalStorageDeviceReasonNotRecommendedForCaptureUseSlowWritingSpeed: string;

/**
 * @since 27.0
 */
export var AVExternalStorageDeviceReasonNotRecommendedForCaptureUseUnknownWritingSpeed: string;

/**
 * @since 27.0
 */
export var AVExternalStorageDeviceReasonNotRecommendedForCaptureUseUnsupportedFileSystem: string;

/**
 * @since 26.0
 */
export class AVExternalSyncDevice extends NSObject {

	readonly clock: any | null;

	readonly productID: number;

	signalCompensationDelay: CMTime;

	/**
	 * @since 27.0
	 */
	readonly signalCompensationDelaySupported: boolean;

	readonly status: AVExternalSyncDeviceStatus;

	readonly uuid: NSUUID;

	readonly vendorID: number;
}

export namespace AVExternalSyncDevice {
	/** The initializer token objects AVExternalSyncDevice answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export interface AVExternalSyncDeviceDelegate extends NSObjectProtocol {

	externalSyncDeviceFailedWithError?(device: AVExternalSyncDevice, error: NSError | null): void;

	externalSyncDeviceStatusDidChange?(device: AVExternalSyncDevice): void;
}
export var AVExternalSyncDeviceDelegate: {

	prototype: AVExternalSyncDeviceDelegate;
};

/**
 * @since 26.0
 */
export class AVExternalSyncDeviceDiscoverySession extends NSObject {

	readonly devices: NSArray<AVExternalSyncDevice>;

	static readonly sharedSession: AVExternalSyncDeviceDiscoverySession | null;

	static readonly supported: boolean;
}

export namespace AVExternalSyncDeviceDiscoverySession {
	/** The initializer token objects AVExternalSyncDeviceDiscoverySession answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export const enum AVExternalSyncDeviceStatus {

	Unavailable = 0,

	Ready = 1,

	Calibrating = 2,

	ActiveSync = 3,

	FreeRunSync = 4
}

/**
 * @since 4.0
 */
export var AVFileType3GPP: string;

/**
 * @since 4.0
 */
export var AVFileType3GPP2: string;

/**
 * @since 7.0
 */
export var AVFileTypeAC3: string;

/**
 * @since 17.0
 */
export var AVFileTypeAHAP: string;

/**
 * @since 4.0
 */
export var AVFileTypeAIFC: string;

/**
 * @since 4.0
 */
export var AVFileTypeAIFF: string;

/**
 * @since 4.0
 */
export var AVFileTypeAMR: string;

/**
 * @since 11.0
 */
export var AVFileTypeAVCI: string;

/**
 * @since 4.0
 */
export var AVFileTypeAppleM4A: string;

/**
 * @since 4.0
 */
export var AVFileTypeAppleM4V: string;

/**
 * @since 18.0
 */
export var AVFileTypeAppleiTT: string;

/**
 * @since 4.0
 */
export var AVFileTypeCoreAudioFormat: string;

/**
 * @since 26.0
 */
export var AVFileTypeDICOM: string;

/**
 * @since 11.0
 */
export var AVFileTypeDNG: string;

/**
 * @since 9.0
 */
export var AVFileTypeEnhancedAC3: string;

/**
 * @since 11.0
 */
export var AVFileTypeHEIC: string;

/**
 * @since 11.0
 */
export var AVFileTypeHEIF: string;

/**
 * @since 11.0
 */
export var AVFileTypeJPEG: string;

/**
 * @since 4.0
 */
export var AVFileTypeMPEG4: string;

/**
 * @since 7.0
 */
export var AVFileTypeMPEGLayer3: string;

/**
 * @since 14.0
 */
export var AVFileTypeProfileMPEG4AppleHLS: string;

/**
 * @since 14.0
 */
export var AVFileTypeProfileMPEG4CMAFCompliant: string;

/**
 * @since 26.0
 */
export var AVFileTypeQuickTimeAudio: string;

/**
 * @since 4.0
 */
export var AVFileTypeQuickTimeMovie: string;

/**
 * @since 18.0
 */
export var AVFileTypeSCC: string;

/**
 * @since 7.0
 */
export var AVFileTypeSunAU: string;

/**
 * @since 11.0
 */
export var AVFileTypeTIFF: string;

/**
 * @since 4.0
 */
export var AVFileTypeWAVE: string;

/**
 * @since 4.0
 */
export var AVFoundationErrorDomain: string;

export interface AVFragmentMinding {

	/**
	 * @since 12.0
	 */
	associatedWithFragmentMinder: boolean;
}
export var AVFragmentMinding: {

	prototype: AVFragmentMinding;
};

/**
 * @since 12.0
 */
export class AVFragmentedAsset extends AVURLAsset implements AVFragmentMinding {

	static URLAssetWithURLOptions(URL: NSURL, options: NSDictionary<string, any> | null): AVFragmentedAsset; // inherited from AVURLAsset

	static assetWithURL(URL: NSURL): AVFragmentedAsset; // inherited from AVAsset

	static fragmentedAssetWithURLOptions(URL: NSURL, options: NSDictionary<string, any> | null): AVFragmentedAsset;

	static objectWithItemProviderDataTypeIdentifierError(data: NSData, typeIdentifier: string, error?: interop.Reference<NSError>): AVFragmentedAsset; // inherited from NSItemProviderReading

	/**
	 * @since 12.0
	 */
	readonly associatedWithFragmentMinder: boolean; // inherited from AVFragmentMinding

	constructor(o: { URL: NSURL; options: NSDictionary<string, any> | null; }); // inherited from AVURLAsset

	constructor(args: interop.Args<{}, AVFragmentedAsset.Initializers>);

	/**
	 * @since 15.0
	 */
	loadTrackWithTrackIDCompletionHandler(trackID: number, completionHandler: (p1: AVFragmentedAssetTrack, p2: NSError | null) => void): void;

	/**
	 * @since 4.0
	 * @deprecated 18.0
	 */
	trackWithTrackID(trackID: number): AVFragmentedAssetTrack | null;
}

export namespace AVFragmentedAsset {
	/** The initializer token objects AVFragmentedAsset answers to, for [interop.initializer.args]. */
	type Initializers = { URL: NSURL; options: NSDictionary<string, any> | null; };
}

/**
 * @since 12.0
 */
export class AVFragmentedAssetMinder extends NSObject {

	static fragmentedAssetMinderWithAssetMindingInterval(asset: AVAsset & AVFragmentMinding, mindingInterval: number): AVFragmentedAssetMinder;

	readonly assets: NSArray<AVAsset & AVFragmentMinding>;

	mindingInterval: number;

	constructor(); // inherited from NSObject

	constructor(o: { asset: AVAsset & AVFragmentMinding; mindingInterval: number; });

	constructor(args: interop.Args<{}, AVFragmentedAssetMinder.Initializers>);

	addFragmentedAsset(asset: AVAsset & AVFragmentMinding): void;

	initWithAssetMindingInterval(asset: AVAsset & AVFragmentMinding, mindingInterval: number): this;

	removeFragmentedAsset(asset: AVAsset & AVFragmentMinding): void;
}

export namespace AVFragmentedAssetMinder {
	/** The initializer token objects AVFragmentedAssetMinder answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { asset: AVAsset & AVFragmentMinding; mindingInterval: number; };
}

/**
 * @since 12.0
 */
export class AVFragmentedAssetTrack extends AVAssetTrack {
}

export namespace AVFragmentedAssetTrack {
	/** The initializer token objects AVFragmentedAssetTrack answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class AVFragmentedMovie extends AVMovie implements AVFragmentMinding {

	static assetWithURL(URL: NSURL): AVFragmentedMovie; // inherited from AVAsset

	/**
	 * @since 13.0
	 */
	static movieWithDataOptions(data: NSData, options: NSDictionary<string, any> | null): AVFragmentedMovie; // inherited from AVMovie

	static movieWithURLOptions(URL: NSURL, options: NSDictionary<string, any> | null): AVFragmentedMovie; // inherited from AVMovie

	/**
	 * @since 12.0
	 */
	readonly associatedWithFragmentMinder: boolean; // inherited from AVFragmentMinding

	constructor(); // inherited from NSObject

	/**
	 * @since 13.0
	 */
	constructor(o: { data: NSData; options: NSDictionary<string, any> | null; }); // inherited from AVMovie

	constructor(o: { URL: NSURL; options: NSDictionary<string, any> | null; }); // inherited from AVMovie

	constructor(args: interop.Args<{}, AVFragmentedMovie.Initializers>);

	/**
	 * @since 15.0
	 */
	loadTrackWithTrackIDCompletionHandler(trackID: number, completionHandler: (p1: AVFragmentedMovieTrack, p2: NSError | null) => void): void;

	/**
	 * @since 4.0
	 * @deprecated 18.0
	 */
	trackWithTrackID(trackID: number): AVFragmentedMovieTrack | null;
}

export namespace AVFragmentedMovie {
	/** The initializer token objects AVFragmentedMovie answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { data: NSData; options: NSDictionary<string, any> | null; } | { URL: NSURL; options: NSDictionary<string, any> | null; };
}

/**
 * @since 13.0
 */
export var AVFragmentedMovieContainsMovieFragmentsDidChangeNotification: string;

/**
 * @since 13.0
 */
export var AVFragmentedMovieDurationDidChangeNotification: string;

/**
 * @since 13.0
 */
export class AVFragmentedMovieMinder extends AVFragmentedAssetMinder {

	static fragmentedAssetMinderWithAssetMindingInterval(asset: AVAsset & AVFragmentMinding, mindingInterval: number): AVFragmentedMovieMinder; // inherited from AVFragmentedAssetMinder

	static fragmentedMovieMinderWithMovieMindingInterval(movie: AVFragmentedMovie, mindingInterval: number): AVFragmentedMovieMinder;

	readonly movies: NSArray<AVFragmentedMovie>;

	constructor(); // inherited from NSObject

	constructor(o: { asset: AVAsset & AVFragmentMinding; mindingInterval: number; }); // inherited from AVFragmentedAssetMinder

	constructor(o: { movie: AVFragmentedMovie; mindingInterval: number; });

	constructor(args: interop.Args<{}, AVFragmentedMovieMinder.Initializers>);

	addFragmentedMovie(movie: AVFragmentedMovie): void;

	initWithMovieMindingInterval(movie: AVFragmentedMovie, mindingInterval: number): this;

	removeFragmentedMovie(movie: AVFragmentedMovie): void;
}

export namespace AVFragmentedMovieMinder {
	/** The initializer token objects AVFragmentedMovieMinder answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { asset: AVAsset & AVFragmentMinding; mindingInterval: number; } | { movie: AVFragmentedMovie; mindingInterval: number; };
}

/**
 * @since 13.0
 */
export class AVFragmentedMovieTrack extends AVMovieTrack {
}

export namespace AVFragmentedMovieTrack {
	/** The initializer token objects AVFragmentedMovieTrack answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export var AVFragmentedMovieTrackSegmentsDidChangeNotification: string;

/**
 * @since 13.0
 */
export var AVFragmentedMovieTrackTimeRangeDidChangeNotification: string;

/**
 * @since 13.0
 */
export var AVFragmentedMovieWasDefragmentedNotification: string;

/**
 * @since 7.0
 */
export class AVFrameRateRange extends NSObject {

	readonly maxFrameDuration: CMTime;

	readonly maxFrameRate: number;

	readonly minFrameDuration: CMTime;

	readonly minFrameRate: number;
}

export namespace AVFrameRateRange {
	/** The initializer token objects AVFrameRateRange answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum AVKeyValueStatus {

	Unknown = 0,

	Loading = 1,

	Loaded = 2,

	Failed = 3,

	Cancelled = 4
}

/**
 * @since 4.0
 */
export var AVLayerVideoGravityResize: string;

/**
 * @since 4.0
 */
export var AVLayerVideoGravityResizeAspect: string;

/**
 * @since 4.0
 */
export var AVLayerVideoGravityResizeAspectFill: string;

/**
 * @since 4.0
 */
export function AVMakeRectWithAspectRatioInsideRect(aspectRatio: CGSize, boundingRect: CGRect): CGRect;

/**
 * @since 4.0
 */
export var AVMediaCharacteristicAudible: string;

/**
 * @since 17.0
 */
export var AVMediaCharacteristicCarriesVideoStereoMetadata: string;

/**
 * @since 13.0
 */
export var AVMediaCharacteristicContainsAlphaChannel: string;

/**
 * @since 14.0
 */
export var AVMediaCharacteristicContainsHDRVideo: string;

/**
 * @since 5.0
 */
export var AVMediaCharacteristicContainsOnlyForcedSubtitles: string;

/**
 * @since 17.0
 */
export var AVMediaCharacteristicContainsStereoMultiviewVideo: string;

/**
 * @since 5.0
 */
export var AVMediaCharacteristicDescribesMusicAndSoundForAccessibility: string;

/**
 * @since 5.0
 */
export var AVMediaCharacteristicDescribesVideoForAccessibility: string;

/**
 * @since 9.0
 */
export var AVMediaCharacteristicDubbedTranslation: string;

/**
 * @since 6.0
 */
export var AVMediaCharacteristicEasyToRead: string;

/**
 * @since 17.0
 */
export var AVMediaCharacteristicEnhancesSpeechIntelligibility: string;

/**
 * @since 4.0
 */
export var AVMediaCharacteristicFrameBased: string;

/**
 * @since 17.0
 */
export var AVMediaCharacteristicIndicatesHorizontalFieldOfView: string;

/**
 * @since 26.0
 */
export var AVMediaCharacteristicIndicatesNonRectilinearProjection: string;

/**
 * @since 5.0
 */
export var AVMediaCharacteristicIsAuxiliaryContent: string;

/**
 * @since 5.0
 */
export var AVMediaCharacteristicIsMainProgramContent: string;

/**
 * @since 12.0
 */
export var AVMediaCharacteristicIsOriginalContent: string;

/**
 * @since 9.0
 */
export var AVMediaCharacteristicLanguageTranslation: string;

/**
 * @since 4.0
 */
export var AVMediaCharacteristicLegible: string;

/**
 * @since 26.0
 */
export var AVMediaCharacteristicMachineGenerated: string;

export var AVMediaCharacteristicSignLanguageInterpretationForAccessibility: string;

/**
 * @since 17.0
 */
export var AVMediaCharacteristicTactileMinimal: string;

/**
 * @since 5.0
 */
export var AVMediaCharacteristicTranscribesSpokenDialogForAccessibility: string;

/**
 * @since 10.0
 */
export var AVMediaCharacteristicUsesWideGamutColorSpace: string;

/**
 * @since 4.0
 */
export var AVMediaCharacteristicVisual: string;

/**
 * @since 9.0
 */
export var AVMediaCharacteristicVoiceOverTranslation: string;

/**
 * @since 13.0
 */
export class AVMediaDataStorage extends NSObject {

	constructor(o: { URL: NSURL; options: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, AVMediaDataStorage.Initializers>);

	URL(): NSURL | null;

	initWithURLOptions(URL: NSURL, options: NSDictionary<string, any> | null): this;
}

export namespace AVMediaDataStorage {
	/** The initializer token objects AVMediaDataStorage answers to, for [interop.initializer.args]. */
	type Initializers = { URL: NSURL; options: NSDictionary<string, any> | null; };
}

/**
 * @since 26.0
 */
export class AVMediaPresentationSelector extends NSObject implements NSCopying {

	readonly identifier: string;

	readonly settings: NSArray<AVMediaPresentationSetting>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMediaPresentationSelector.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	displayNameForLocaleIdentifier(localeIdentifier: string): string;
}

export namespace AVMediaPresentationSelector {
	/** The initializer token objects AVMediaPresentationSelector answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export class AVMediaPresentationSetting extends NSObject implements NSCopying {

	readonly mediaCharacteristic: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMediaPresentationSetting.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	displayNameForLocaleIdentifier(localeIdentifier: string): string;
}

export namespace AVMediaPresentationSetting {
	/** The initializer token objects AVMediaPresentationSetting answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class AVMediaSelection extends NSObject implements NSCopying, NSMutableCopying {

	readonly asset: AVAsset | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMediaSelection.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	mediaSelectionCriteriaCanBeAppliedAutomaticallyToMediaSelectionGroup(mediaSelectionGroup: AVMediaSelectionGroup): boolean;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	selectedMediaOptionInMediaSelectionGroup(mediaSelectionGroup: AVMediaSelectionGroup): AVMediaSelectionOption | null;
}

export namespace AVMediaSelection {
	/** The initializer token objects AVMediaSelection answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 */
export class AVMediaSelectionGroup extends NSObject implements NSCopying {

	/**
	 * @since 6.0
	 */
	static mediaSelectionOptionsFromArrayFilteredAndSortedAccordingToPreferredLanguages(mediaSelectionOptions: NSArray<AVMediaSelectionOption> | AVMediaSelectionOption[], preferredLanguages: NSArray<string> | string[]): NSArray<AVMediaSelectionOption>;

	static mediaSelectionOptionsFromArrayWithLocale(mediaSelectionOptions: NSArray<AVMediaSelectionOption> | AVMediaSelectionOption[], locale: NSLocale): NSArray<AVMediaSelectionOption>;

	static mediaSelectionOptionsFromArrayWithMediaCharacteristics(mediaSelectionOptions: NSArray<AVMediaSelectionOption> | AVMediaSelectionOption[], mediaCharacteristics: NSArray<string> | string[]): NSArray<AVMediaSelectionOption>;

	static mediaSelectionOptionsFromArrayWithoutMediaCharacteristics(mediaSelectionOptions: NSArray<AVMediaSelectionOption> | AVMediaSelectionOption[], mediaCharacteristics: NSArray<string> | string[]): NSArray<AVMediaSelectionOption>;

	static playableMediaSelectionOptionsFromArray(mediaSelectionOptions: NSArray<AVMediaSelectionOption> | AVMediaSelectionOption[]): NSArray<AVMediaSelectionOption>;

	readonly allowsEmptySelection: boolean;

	/**
	 * @since 26.0
	 */
	readonly customMediaSelectionScheme: AVCustomMediaSelectionScheme | null;

	/**
	 * @since 8.0
	 */
	readonly defaultOption: AVMediaSelectionOption | null;

	readonly options: NSArray<AVMediaSelectionOption>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMediaSelectionGroup.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	mediaSelectionOptionWithPropertyList(plist: any): AVMediaSelectionOption | null;
}

export namespace AVMediaSelectionGroup {
	/** The initializer token objects AVMediaSelectionGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 */
export class AVMediaSelectionOption extends NSObject implements NSCopying {

	readonly availableMetadataFormats: NSArray<string>;

	readonly commonMetadata: NSArray<AVMetadataItem>;

	/**
	 * @since 7.0
	 */
	readonly displayName: string;

	/**
	 * @since 7.0
	 */
	readonly extendedLanguageTag: string | null;

	readonly locale: NSLocale | null;

	readonly mediaSubTypes: NSArray<number>;

	readonly mediaType: string;

	readonly playable: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMediaSelectionOption.Initializers>);

	associatedMediaSelectionOptionInMediaSelectionGroup(mediaSelectionGroup: AVMediaSelectionGroup): AVMediaSelectionOption | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 7.0
	 */
	displayNameWithLocale(locale: NSLocale): string;

	hasMediaCharacteristic(mediaCharacteristic: string): boolean;

	metadataForFormat(format: string): NSArray<AVMetadataItem>;

	propertyList(): any;
}

export namespace AVMediaSelectionOption {
	/** The initializer token objects AVMediaSelectionOption answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export var AVMediaTypeAudio: string;

/**
 * @since 14.0
 */
export var AVMediaTypeAuxiliaryPicture: string;

/**
 * @since 4.0
 */
export var AVMediaTypeClosedCaption: string;

/**
 * @since 11.0
 */
export var AVMediaTypeDepthData: string;

/**
 * @since 10.0
 */
export var AVMediaTypeHaptic: string;

/**
 * @since 6.0
 */
export var AVMediaTypeMetadata: string;

/**
 * @since 9.0
 */
export var AVMediaTypeMetadataObject: string;

/**
 * @since 4.0
 */
export var AVMediaTypeMuxed: string;

/**
 * @since 4.0
 */
export var AVMediaTypeSubtitle: string;

/**
 * @since 4.0
 */
export var AVMediaTypeText: string;

/**
 * @since 4.0
 */
export var AVMediaTypeTimecode: string;

/**
 * @since 4.0
 */
export var AVMediaTypeVideo: string;

/**
 * @since 7.0
 */
export var AVMetadata3GPUserDataKeyAlbumAndTrack: string;

/**
 * @since 4.0
 */
export var AVMetadata3GPUserDataKeyAuthor: string;

/**
 * @since 7.0
 */
export var AVMetadata3GPUserDataKeyCollection: string;

/**
 * @since 4.0
 */
export var AVMetadata3GPUserDataKeyCopyright: string;

/**
 * @since 4.0
 */
export var AVMetadata3GPUserDataKeyDescription: string;

/**
 * @since 4.0
 */
export var AVMetadata3GPUserDataKeyGenre: string;

/**
 * @since 7.0
 */
export var AVMetadata3GPUserDataKeyKeywordList: string;

/**
 * @since 4.0
 */
export var AVMetadata3GPUserDataKeyLocation: string;

/**
 * @since 7.0
 */
export var AVMetadata3GPUserDataKeyMediaClassification: string;

/**
 * @since 7.0
 */
export var AVMetadata3GPUserDataKeyMediaRating: string;

/**
 * @since 4.0
 */
export var AVMetadata3GPUserDataKeyPerformer: string;

/**
 * @since 4.0
 */
export var AVMetadata3GPUserDataKeyRecordingYear: string;

/**
 * @since 7.0
 */
export var AVMetadata3GPUserDataKeyThumbnail: string;

/**
 * @since 4.0
 */
export var AVMetadata3GPUserDataKeyTitle: string;

/**
 * @since 7.0
 */
export var AVMetadata3GPUserDataKeyUserRating: string;

/**
 * @since 13.0
 */
export class AVMetadataBodyObject extends AVMetadataObject implements NSCopying {

	readonly bodyID: number;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVMetadataBodyObject {
	/** The initializer token objects AVMetadataBodyObject answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class AVMetadataCatBodyObject extends AVMetadataBodyObject implements NSCopying {
}

export namespace AVMetadataCatBodyObject {
	/** The initializer token objects AVMetadataCatBodyObject answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export class AVMetadataCatHeadObject extends AVMetadataObject implements NSCopying {

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVMetadataCatHeadObject {
	/** The initializer token objects AVMetadataCatHeadObject answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27.0
 */
export class AVMetadataCinematicVideoMetadataObject extends AVMetadataObject implements NSCopying {

	readonly timedMetadataGroup: AVTimedMetadataGroup | null;

	static readonly cinematicVideoMetadataFormatDescription: any | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVMetadataCinematicVideoMetadataObject {
	/** The initializer token objects AVMetadataCinematicVideoMetadataObject answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export var AVMetadataCommonIdentifierAccessibilityDescription: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierAlbumName: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierArtist: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierArtwork: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierAssetIdentifier: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierAuthor: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierContributor: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierCopyrights: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierCreationDate: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierCreator: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierDescription: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierFormat: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierLanguage: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierLastModifiedDate: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierLocation: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierMake: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierModel: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierPublisher: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierRelation: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierSoftware: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierSource: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierSubject: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierTitle: string;

/**
 * @since 8.0
 */
export var AVMetadataCommonIdentifierType: string;

/**
 * @since 14.0
 */
export var AVMetadataCommonKeyAccessibilityDescription: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyAlbumName: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyArtist: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyArtwork: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyAuthor: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyContributor: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyCopyrights: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyCreationDate: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyCreator: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyDescription: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyFormat: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyIdentifier: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyLanguage: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyLastModifiedDate: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyLocation: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyMake: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyModel: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyPublisher: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyRelation: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeySoftware: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeySource: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeySubject: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyTitle: string;

/**
 * @since 4.0
 */
export var AVMetadataCommonKeyType: string;

/**
 * @since 13.0
 */
export class AVMetadataDogBodyObject extends AVMetadataBodyObject implements NSCopying {
}

export namespace AVMetadataDogBodyObject {
	/** The initializer token objects AVMetadataDogBodyObject answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export class AVMetadataDogHeadObject extends AVMetadataObject implements NSCopying {

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVMetadataDogHeadObject {
	/** The initializer token objects AVMetadataDogHeadObject answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export var AVMetadataExtraAttributeBaseURIKey: string;

/**
 * @since 9.0
 */
export var AVMetadataExtraAttributeInfoKey: string;

/**
 * @since 8.0
 */
export var AVMetadataExtraAttributeValueURIKey: string;

/**
 * @since 6.0
 */
export class AVMetadataFaceObject extends AVMetadataObject implements NSCopying {

	readonly faceID: number;

	readonly hasRollAngle: boolean;

	readonly hasYawAngle: boolean;

	readonly rollAngle: number;

	readonly yawAngle: number;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVMetadataFaceObject {
	/** The initializer token objects AVMetadataFaceObject answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27.0
 */
export class AVMetadataFocusTrackedObject extends AVMetadataObject implements NSCopying {

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVMetadataFocusTrackedObject {
	/** The initializer token objects AVMetadataFocusTrackedObject answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export var AVMetadataFormatHLSMetadata: string;

/**
 * @since 4.0
 */
export var AVMetadataFormatID3Metadata: string;

/**
 * @since 7.0
 */
export var AVMetadataFormatISOUserData: string;

/**
 * @since 4.0
 */
export var AVMetadataFormatQuickTimeMetadata: string;

/**
 * @since 4.0
 */
export var AVMetadataFormatQuickTimeUserData: string;

/**
 * @since 11.0
 */
export var AVMetadataFormatUnknown: string;

/**
 * @since 4.0
 */
export var AVMetadataFormatiTunesMetadata: string;

/**
 * @since 9.0
 */
export class AVMetadataGroup extends NSObject {

	/**
	 * @since 9.3
	 */
	readonly classifyingLabel: string | null;

	readonly items: NSArray<AVMetadataItem>;

	/**
	 * @since 9.3
	 */
	readonly uniqueID: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMetadataGroup.Initializers>);
}

export namespace AVMetadataGroup {
	/** The initializer token objects AVMetadataGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class AVMetadataHumanBodyObject extends AVMetadataBodyObject implements NSCopying {
}

export namespace AVMetadataHumanBodyObject {
	/** The initializer token objects AVMetadataHumanBodyObject answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class AVMetadataHumanFullBodyObject extends AVMetadataBodyObject implements NSCopying {
}

export namespace AVMetadataHumanFullBodyObject {
	/** The initializer token objects AVMetadataHumanFullBodyObject answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyAlbumSortOrder: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyAlbumTitle: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyAttachedPicture: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyAudioEncryption: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyAudioSeekPointIndex: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyBand: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyBeatsPerMinute: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyComments: string;

/**
 * @since 9.0
 */
export var AVMetadataID3MetadataKeyCommercial: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyCommercialInformation: string;

/**
 * @since 4.0
 * @deprecated 9.0
 */
export var AVMetadataID3MetadataKeyCommerical: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyComposer: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyConductor: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyContentGroupDescription: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyContentType: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyCopyright: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyCopyrightInformation: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyDate: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyEncodedBy: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyEncodedWith: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyEncodingTime: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyEncryption: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyEqualization: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyEqualization2: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyEventTimingCodes: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyFileOwner: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyFileType: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyGeneralEncapsulatedObject: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyGroupIdentifier: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyInitialKey: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyInternationalStandardRecordingCode: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyInternetRadioStationName: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyInternetRadioStationOwner: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyInvolvedPeopleList_v23: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyInvolvedPeopleList_v24: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyLanguage: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyLeadPerformer: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyLength: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyLink: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyLyricist: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyMPEGLocationLookupTable: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyMediaType: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyModifiedBy: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyMood: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyMusicCDIdentifier: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyMusicianCreditsList: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyOfficialArtistWebpage: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyOfficialAudioFileWebpage: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyOfficialAudioSourceWebpage: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyOfficialInternetRadioStationHomepage: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyOfficialPublisherWebpage: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyOriginalAlbumTitle: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyOriginalArtist: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyOriginalFilename: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyOriginalLyricist: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyOriginalReleaseTime: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyOriginalReleaseYear: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyOwnership: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyPartOfASet: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyPayment: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyPerformerSortOrder: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyPlayCounter: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyPlaylistDelay: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyPopularimeter: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyPositionSynchronization: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyPrivate: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyProducedNotice: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyPublisher: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyRecommendedBufferSize: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyRecordingDates: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyRecordingTime: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyRelativeVolumeAdjustment: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyRelativeVolumeAdjustment2: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyReleaseTime: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyReverb: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeySeek: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeySetSubtitle: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeySignature: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeySize: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeySubTitle: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeySynchronizedLyric: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeySynchronizedTempoCodes: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyTaggingTime: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyTermsOfUse: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyTime: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyTitleDescription: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyTitleSortOrder: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyTrackNumber: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyUniqueFileIdentifier: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyUnsynchronizedLyric: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyUserText: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyUserURL: string;

/**
 * @since 4.0
 */
export var AVMetadataID3MetadataKeyYear: string;

/**
 * @since 14.0
 */
export var AVMetadataISOUserDataKeyAccessibilityDescription: string;

/**
 * @since 4.0
 */
export var AVMetadataISOUserDataKeyCopyright: string;

/**
 * @since 10.0
 */
export var AVMetadataISOUserDataKeyDate: string;

/**
 * @since 8.0
 */
export var AVMetadataISOUserDataKeyTaggedCharacteristic: string;

/**
 * @since 8.0
 */
export var AVMetadataIcyMetadataKeyStreamTitle: string;

/**
 * @since 8.0
 */
export var AVMetadataIcyMetadataKeyStreamURL: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifier3GPUserDataAlbumAndTrack: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifier3GPUserDataAuthor: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifier3GPUserDataCollection: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifier3GPUserDataCopyright: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifier3GPUserDataDescription: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifier3GPUserDataGenre: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifier3GPUserDataKeywordList: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifier3GPUserDataLocation: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifier3GPUserDataMediaClassification: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifier3GPUserDataMediaRating: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifier3GPUserDataPerformer: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifier3GPUserDataRecordingYear: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifier3GPUserDataThumbnail: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifier3GPUserDataTitle: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifier3GPUserDataUserRating: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataAlbumSortOrder: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataAlbumTitle: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataAttachedPicture: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataAudioEncryption: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataAudioSeekPointIndex: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataBand: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataBeatsPerMinute: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataComments: string;

/**
 * @since 9.0
 */
export var AVMetadataIdentifierID3MetadataCommercial: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataCommercialInformation: string;

/**
 * @since 8.0
 * @deprecated 9.0
 */
export var AVMetadataIdentifierID3MetadataCommerical: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataComposer: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataConductor: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataContentGroupDescription: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataContentType: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataCopyright: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataCopyrightInformation: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataDate: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataEncodedBy: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataEncodedWith: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataEncodingTime: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataEncryption: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataEqualization: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataEqualization2: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataEventTimingCodes: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataFileOwner: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataFileType: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataGeneralEncapsulatedObject: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataGroupIdentifier: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataInitialKey: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataInternationalStandardRecordingCode: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataInternetRadioStationName: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataInternetRadioStationOwner: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataInvolvedPeopleList_v23: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataInvolvedPeopleList_v24: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataLanguage: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataLeadPerformer: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataLength: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataLink: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataLyricist: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataMPEGLocationLookupTable: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataMediaType: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataModifiedBy: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataMood: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataMusicCDIdentifier: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataMusicianCreditsList: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataOfficialArtistWebpage: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataOfficialAudioFileWebpage: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataOfficialAudioSourceWebpage: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataOfficialInternetRadioStationHomepage: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataOfficialPublisherWebpage: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataOriginalAlbumTitle: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataOriginalArtist: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataOriginalFilename: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataOriginalLyricist: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataOriginalReleaseTime: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataOriginalReleaseYear: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataOwnership: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataPartOfASet: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataPayment: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataPerformerSortOrder: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataPlayCounter: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataPlaylistDelay: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataPopularimeter: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataPositionSynchronization: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataPrivate: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataProducedNotice: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataPublisher: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataRecommendedBufferSize: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataRecordingDates: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataRecordingTime: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataRelativeVolumeAdjustment: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataRelativeVolumeAdjustment2: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataReleaseTime: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataReverb: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataSeek: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataSetSubtitle: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataSignature: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataSize: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataSubTitle: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataSynchronizedLyric: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataSynchronizedTempoCodes: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataTaggingTime: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataTermsOfUse: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataTime: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataTitleDescription: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataTitleSortOrder: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataTrackNumber: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataUniqueFileIdentifier: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataUnsynchronizedLyric: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataUserText: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataUserURL: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierID3MetadataYear: string;

/**
 * @since 14.0
 */
export var AVMetadataIdentifierISOUserDataAccessibilityDescription: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierISOUserDataCopyright: string;

/**
 * @since 10.0
 */
export var AVMetadataIdentifierISOUserDataDate: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierISOUserDataTaggedCharacteristic: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierIcyMetadataStreamTitle: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierIcyMetadataStreamURL: string;

/**
 * @since 26.0
 */
export var AVMetadataIdentifierQuickTimeMetadataAIMEData: string;

/**
 * @since 14.0
 */
export var AVMetadataIdentifierQuickTimeMetadataAccessibilityDescription: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataAlbum: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataArranger: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataArtist: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataArtwork: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataAuthor: string;

/**
 * @since 13.0
 */
export var AVMetadataIdentifierQuickTimeMetadataAutoLivePhoto: string;

/**
 * @since 26.0
 */
export var AVMetadataIdentifierQuickTimeMetadataCameraFocalLength35mmEquivalent: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataCameraFrameReadoutTime: string;

/**
 * @since 26.0
 */
export var AVMetadataIdentifierQuickTimeMetadataCameraISOSensitivity: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataCameraIdentifier: string;

/**
 * @since 26.0
 */
export var AVMetadataIdentifierQuickTimeMetadataCameraLensIrisFNumber: string;

/**
 * @since 26.0
 */
export var AVMetadataIdentifierQuickTimeMetadataCameraLensModel: string;

/**
 * @since 26.0
 */
export var AVMetadataIdentifierQuickTimeMetadataCameraShutterSpeedAngle: string;

/**
 * @since 26.0
 */
export var AVMetadataIdentifierQuickTimeMetadataCameraShutterSpeedTime: string;

/**
 * @since 26.0
 */
export var AVMetadataIdentifierQuickTimeMetadataCameraWhiteBalance: string;

/**
 * @since 26.0
 */
export var AVMetadataIdentifierQuickTimeMetadataCinematicVideoIntent: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataCollectionUser: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataComment: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataComposer: string;

/**
 * @since 9.0
 */
export var AVMetadataIdentifierQuickTimeMetadataContentIdentifier: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataCopyright: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataCreationDate: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataCredits: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataDescription: string;

/**
 * @since 13.0
 */
export var AVMetadataIdentifierQuickTimeMetadataDetectedCatBody: string;

/**
 * @since 13.0
 */
export var AVMetadataIdentifierQuickTimeMetadataDetectedDogBody: string;

/**
 * @since 9.0
 */
export var AVMetadataIdentifierQuickTimeMetadataDetectedFace: string;

/**
 * @since 13.0
 */
export var AVMetadataIdentifierQuickTimeMetadataDetectedHumanBody: string;

/**
 * @since 13.0
 */
export var AVMetadataIdentifierQuickTimeMetadataDetectedSalientObject: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataDirectionFacing: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataDirectionMotion: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataDirector: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataDisplayName: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataEncodedBy: string;

/**
 * @since 18.0
 */
export var AVMetadataIdentifierQuickTimeMetadataFullFrameRatePlaybackIntent: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataGenre: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataInformation: string;

/**
 * @since 15.0
 */
export var AVMetadataIdentifierQuickTimeMetadataIsMontage: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataKeywords: string;

/**
 * @since 13.0
 */
export var AVMetadataIdentifierQuickTimeMetadataLivePhotoVitalityScore: string;

/**
 * @since 13.0
 */
export var AVMetadataIdentifierQuickTimeMetadataLivePhotoVitalityScoringVersion: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataLocationBody: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataLocationDate: string;

/**
 * @since 14.0
 */
export var AVMetadataIdentifierQuickTimeMetadataLocationHorizontalAccuracyInMeters: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataLocationISO6709: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataLocationName: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataLocationNote: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataLocationRole: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataMake: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataModel: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataOriginalArtist: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataPerformer: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataPhonogramRights: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataPreferredAffineTransform: string;

/**
 * @since 26.0
 */
export var AVMetadataIdentifierQuickTimeMetadataPresentationImmersiveMedia: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataProducer: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataPublisher: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataRatingUser: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataSoftware: string;

/**
 * @since 13.0
 */
export var AVMetadataIdentifierQuickTimeMetadataSpatialOverCaptureQualityScore: string;

/**
 * @since 13.0
 */
export var AVMetadataIdentifierQuickTimeMetadataSpatialOverCaptureQualityScoringVersion: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataTitle: string;

/**
 * @since 9.0
 */
export var AVMetadataIdentifierQuickTimeMetadataVideoOrientation: string;

/**
 * @since 26.0
 */
export var AVMetadataIdentifierQuickTimeMetadataWhiteBalanceByCCTColorMatrices: string;

/**
 * @since 26.0
 */
export var AVMetadataIdentifierQuickTimeMetadataWhiteBalanceByCCTWhiteBalanceFactors: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataYear: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeMetadataiXML: string;

/**
 * @since 14.0
 */
export var AVMetadataIdentifierQuickTimeUserDataAccessibilityDescription: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataAlbum: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataArranger: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataArtist: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataAuthor: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataChapter: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataComment: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataComposer: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataCopyright: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataCreationDate: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataCredits: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataDescription: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataDirector: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataDisclaimer: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataEncodedBy: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataFullName: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataGenre: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataHostComputer: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataInformation: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataKeywords: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataLocationISO6709: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataMake: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataModel: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataOriginalArtist: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataOriginalFormat: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataOriginalSource: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataPerformers: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataPhonogramRights: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataProducer: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataProduct: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataPublisher: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataSoftware: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataSpecialPlaybackRequirements: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataTaggedCharacteristic: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataTrack: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataTrackName: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataURLLink: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataWarning: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifierQuickTimeUserDataWriter: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataAccountKind: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataAcknowledgement: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataAlbum: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataAlbumArtist: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataAppleID: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataArranger: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataArtDirector: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataArtist: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataArtistID: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataAuthor: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataBeatsPerMin: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataComposer: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataConductor: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataContentRating: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataCopyright: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataCoverArt: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataCredits: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataDescription: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataDirector: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataDiscCompilation: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataDiscNumber: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataEQ: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataEncodedBy: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataEncodingTool: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataExecProducer: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataGenreID: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataGrouping: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataLinerNotes: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataLyrics: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataOnlineExtras: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataOriginalArtist: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataPerformer: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataPhonogramRights: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataPlaylistID: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataPredefinedGenre: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataProducer: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataPublisher: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataRecordCompany: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataReleaseDate: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataSoloist: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataSongID: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataSongName: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataSoundEngineer: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataThanks: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataTrackNumber: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataTrackSubTitle: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataUserComment: string;

/**
 * @since 8.0
 */
export var AVMetadataIdentifieriTunesMetadataUserGenre: string;

/**
 * @since 4.0
 */
export class AVMetadataItem extends NSObject implements AVAsynchronousKeyValueLoading, NSCopying, NSMutableCopying {

	/**
	 * @since 8.0
	 */
	static identifierForKeyKeySpace(key: any, keySpace: string): string | null;

	/**
	 * @since 8.0
	 */
	static keyForIdentifier(identifier: string): any | null;

	/**
	 * @since 8.0
	 */
	static keySpaceForIdentifier(identifier: string): string | null;

	/**
	 * @since 9.0
	 */
	static metadataItemWithPropertiesOfMetadataItemValueLoadingHandler(metadataItem: AVMetadataItem, handler: (p1: AVMetadataItemValueRequest) => void): AVMetadataItem;

	/**
	 * @since 6.0
	 */
	static metadataItemsFromArrayFilteredAndSortedAccordingToPreferredLanguages(metadataItems: NSArray<AVMetadataItem> | AVMetadataItem[], preferredLanguages: NSArray<string> | string[]): NSArray<AVMetadataItem>;

	/**
	 * @since 8.0
	 */
	static metadataItemsFromArrayFilteredByIdentifier(metadataItems: NSArray<AVMetadataItem> | AVMetadataItem[], identifier: string): NSArray<AVMetadataItem>;

	/**
	 * @since 7.0
	 */
	static metadataItemsFromArrayFilteredByMetadataItemFilter(metadataItems: NSArray<AVMetadataItem> | AVMetadataItem[], metadataItemFilter: AVMetadataItemFilter): NSArray<AVMetadataItem>;

	static metadataItemsFromArrayWithKeyKeySpace(metadataItems: NSArray<AVMetadataItem> | AVMetadataItem[], key: any | null, keySpace: string | null): NSArray<AVMetadataItem>;

	static metadataItemsFromArrayWithLocale(metadataItems: NSArray<AVMetadataItem> | AVMetadataItem[], locale: NSLocale): NSArray<AVMetadataItem>;

	readonly commonKey: string | null;

	/**
	 * @since 8.0
	 */
	readonly dataType: string | null;

	readonly dataValue: NSData | null;

	readonly dateValue: Date | null;

	/**
	 * @since 4.2
	 */
	readonly duration: CMTime;

	/**
	 * @since 8.0
	 */
	readonly extendedLanguageTag: string | null;

	readonly extraAttributes: NSDictionary<string, any> | null;

	/**
	 * @since 8.0
	 */
	readonly identifier: string | null;

	readonly key: any | null;

	readonly keySpace: string | null;

	readonly locale: NSLocale | null;

	readonly numberValue: number | null;

	/**
	 * @since 9.0
	 */
	readonly startDate: Date | null;

	readonly stringValue: string | null;

	readonly time: CMTime;

	readonly value: any | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMetadataItem.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	loadValuesAsynchronouslyForKeysCompletionHandler(keys: NSArray<string> | string[], handler: () => void | null): void;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	statusOfValueForKeyError(key: string, error?: interop.Reference<NSError>): AVKeyValueStatus;
}

export namespace AVMetadataItem {
	/** The initializer token objects AVMetadataItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export class AVMetadataItemFilter extends NSObject {

	static metadataItemFilterForSharing(): AVMetadataItemFilter;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMetadataItemFilter.Initializers>);
}

export namespace AVMetadataItemFilter {
	/** The initializer token objects AVMetadataItemFilter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class AVMetadataItemValueRequest extends NSObject {

	readonly metadataItem: AVMetadataItem | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMetadataItemValueRequest.Initializers>);

	respondWithError(error: NSError): void;

	respondWithValue(value: any): void;
}

export namespace AVMetadataItemValueRequest {
	/** The initializer token objects AVMetadataItemValueRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export var AVMetadataKeySpaceAudioFile: string;

/**
 * @since 4.0
 */
export var AVMetadataKeySpaceCommon: string;

/**
 * @since 9.3
 */
export var AVMetadataKeySpaceHLSDateRange: string;

/**
 * @since 4.0
 */
export var AVMetadataKeySpaceID3: string;

/**
 * @since 7.0
 */
export var AVMetadataKeySpaceISOUserData: string;

/**
 * @since 8.0
 */
export var AVMetadataKeySpaceIcy: string;

/**
 * @since 4.0
 */
export var AVMetadataKeySpaceQuickTimeMetadata: string;

/**
 * @since 4.0
 */
export var AVMetadataKeySpaceQuickTimeUserData: string;

/**
 * @since 4.0
 */
export var AVMetadataKeySpaceiTunes: string;

/**
 * @since 7.0
 */
export class AVMetadataMachineReadableCodeObject extends AVMetadataObject {

	readonly corners: NSArray<NSDictionary<any, any>>;

	/**
	 * @since 11.0
	 */
	readonly descriptor: CIBarcodeDescriptor | null;

	readonly stringValue: string | null;
}

export namespace AVMetadataMachineReadableCodeObject {
	/** The initializer token objects AVMetadataMachineReadableCodeObject answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 6.0
 */
export class AVMetadataObject extends NSObject {

	readonly bounds: CGRect;

	/**
	 * @since 26.0
	 */
	readonly cinematicVideoFocusMode: AVCaptureCinematicVideoFocusMode;

	readonly duration: CMTime;

	/**
	 * @since 26.0
	 */
	readonly fixedFocus: boolean;

	/**
	 * @since 26.0
	 */
	readonly groupID: number;

	/**
	 * @since 26.0
	 */
	readonly objectID: number;

	readonly time: CMTime;

	readonly type: string;
}

export namespace AVMetadataObject {
	/** The initializer token objects AVMetadataObject answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 7.0
 */
export var AVMetadataObjectTypeAztecCode: string;

/**
 * @since 13.0
 */
export var AVMetadataObjectTypeCatBody: string;

/**
 * @since 26.0
 */
export var AVMetadataObjectTypeCatHead: string;

/**
 * @since 27.0
 */
export var AVMetadataObjectTypeCinematicVideoMetadata: string;

/**
 * @since 15.4
 */
export var AVMetadataObjectTypeCodabarCode: string;

/**
 * @since 7.0
 */
export var AVMetadataObjectTypeCode128Code: string;

/**
 * @since 7.0
 */
export var AVMetadataObjectTypeCode39Code: string;

/**
 * @since 7.0
 */
export var AVMetadataObjectTypeCode39Mod43Code: string;

/**
 * @since 7.0
 */
export var AVMetadataObjectTypeCode93Code: string;

/**
 * @since 8.0
 */
export var AVMetadataObjectTypeDataMatrixCode: string;

/**
 * @since 13.0
 */
export var AVMetadataObjectTypeDogBody: string;

/**
 * @since 26.0
 */
export var AVMetadataObjectTypeDogHead: string;

/**
 * @since 7.0
 */
export var AVMetadataObjectTypeEAN13Code: string;

/**
 * @since 7.0
 */
export var AVMetadataObjectTypeEAN8Code: string;

/**
 * @since 6.0
 */
export var AVMetadataObjectTypeFace: string;

/**
 * @since 27.0
 */
export var AVMetadataObjectTypeFocusTrackedObject: string;

/**
 * @since 15.4
 */
export var AVMetadataObjectTypeGS1DataBarCode: string;

/**
 * @since 15.4
 */
export var AVMetadataObjectTypeGS1DataBarExpandedCode: string;

/**
 * @since 15.4
 */
export var AVMetadataObjectTypeGS1DataBarLimitedCode: string;

/**
 * @since 13.0
 */
export var AVMetadataObjectTypeHumanBody: string;

/**
 * @since 17.0
 */
export var AVMetadataObjectTypeHumanFullBody: string;

/**
 * @since 8.0
 */
export var AVMetadataObjectTypeITF14Code: string;

/**
 * @since 8.0
 */
export var AVMetadataObjectTypeInterleaved2of5Code: string;

/**
 * @since 15.4
 */
export var AVMetadataObjectTypeMicroPDF417Code: string;

/**
 * @since 15.4
 */
export var AVMetadataObjectTypeMicroQRCode: string;

/**
 * @since 7.0
 */
export var AVMetadataObjectTypePDF417Code: string;

/**
 * @since 7.0
 */
export var AVMetadataObjectTypeQRCode: string;

/**
 * @since 13.0
 */
export var AVMetadataObjectTypeSalientObject: string;

/**
 * @since 7.0
 */
export var AVMetadataObjectTypeUPCECode: string;

/**
 * @since 14.0
 */
export var AVMetadataQuickTimeMetadataKeyAccessibilityDescription: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyAlbum: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyArranger: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyArtist: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyArtwork: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyAuthor: string;

/**
 * @since 26.0
 */
export var AVMetadataQuickTimeMetadataKeyCameraFocalLength35mmEquivalent: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyCameraFrameReadoutTime: string;

/**
 * @since 26.0
 */
export var AVMetadataQuickTimeMetadataKeyCameraISOSensitivity: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyCameraIdentifier: string;

/**
 * @since 26.0
 */
export var AVMetadataQuickTimeMetadataKeyCameraLensIrisFNumber: string;

/**
 * @since 26.0
 */
export var AVMetadataQuickTimeMetadataKeyCameraLensModel: string;

/**
 * @since 26.0
 */
export var AVMetadataQuickTimeMetadataKeyCameraShutterSpeedAngle: string;

/**
 * @since 26.0
 */
export var AVMetadataQuickTimeMetadataKeyCameraShutterSpeedTime: string;

/**
 * @since 26.0
 */
export var AVMetadataQuickTimeMetadataKeyCameraWhiteBalance: string;

/**
 * @since 26.0
 */
export var AVMetadataQuickTimeMetadataKeyCinematicVideoIntent: string;

/**
 * @since 4.3
 */
export var AVMetadataQuickTimeMetadataKeyCollectionUser: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyComment: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyComposer: string;

/**
 * @since 9.0
 */
export var AVMetadataQuickTimeMetadataKeyContentIdentifier: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyCopyright: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyCreationDate: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyCredits: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyDescription: string;

/**
 * @since 4.3
 */
export var AVMetadataQuickTimeMetadataKeyDirectionFacing: string;

/**
 * @since 4.3
 */
export var AVMetadataQuickTimeMetadataKeyDirectionMotion: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyDirector: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyDisplayName: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyEncodedBy: string;

/**
 * @since 18.0
 */
export var AVMetadataQuickTimeMetadataKeyFullFrameRatePlaybackIntent: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyGenre: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyInformation: string;

/**
 * @since 15.0
 */
export var AVMetadataQuickTimeMetadataKeyIsMontage: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyKeywords: string;

/**
 * @since 4.3
 */
export var AVMetadataQuickTimeMetadataKeyLocationBody: string;

/**
 * @since 4.3
 */
export var AVMetadataQuickTimeMetadataKeyLocationDate: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyLocationISO6709: string;

/**
 * @since 4.3
 */
export var AVMetadataQuickTimeMetadataKeyLocationName: string;

/**
 * @since 4.3
 */
export var AVMetadataQuickTimeMetadataKeyLocationNote: string;

/**
 * @since 4.3
 */
export var AVMetadataQuickTimeMetadataKeyLocationRole: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyMake: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyModel: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyOriginalArtist: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyPerformer: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyPhonogramRights: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyProducer: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyPublisher: string;

/**
 * @since 4.3
 */
export var AVMetadataQuickTimeMetadataKeyRatingUser: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeySoftware: string;

/**
 * @since 4.3
 */
export var AVMetadataQuickTimeMetadataKeyTitle: string;

/**
 * @since 26.0
 */
export var AVMetadataQuickTimeMetadataKeyWhiteBalanceByCCTColorMatrices: string;

/**
 * @since 26.0
 */
export var AVMetadataQuickTimeMetadataKeyWhiteBalanceByCCTWhiteBalanceFactors: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyYear: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeMetadataKeyiXML: string;

/**
 * @since 14.0
 */
export var AVMetadataQuickTimeUserDataKeyAccessibilityDescription: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyAlbum: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyArranger: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyArtist: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyAuthor: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyChapter: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyComment: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyComposer: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyCopyright: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyCreationDate: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyCredits: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyDescription: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyDirector: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyDisclaimer: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyEncodedBy: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyFullName: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyGenre: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyHostComputer: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyInformation: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyKeywords: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyLocationISO6709: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyMake: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyModel: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyOriginalArtist: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyOriginalFormat: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyOriginalSource: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyPerformers: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyPhonogramRights: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyProducer: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyProduct: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyPublisher: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeySoftware: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeySpecialPlaybackRequirements: string;

/**
 * @since 5.0
 */
export var AVMetadataQuickTimeUserDataKeyTaggedCharacteristic: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyTrack: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyTrackName: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyURLLink: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyWarning: string;

/**
 * @since 4.0
 */
export var AVMetadataQuickTimeUserDataKeyWriter: string;

/**
 * @since 13.0
 */
export class AVMetadataSalientObject extends AVMetadataObject implements NSCopying {

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVMetadataSalientObject {
	/** The initializer token objects AVMetadataSalientObject answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyAccountKind: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyAcknowledgement: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyAlbum: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyAlbumArtist: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyAppleID: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyArranger: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyArtDirector: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyArtist: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyArtistID: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyAuthor: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyBeatsPerMin: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyComposer: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyConductor: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyContentRating: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyCopyright: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyCoverArt: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyCredits: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyDescription: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyDirector: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyDiscCompilation: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyDiscNumber: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyEQ: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyEncodedBy: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyEncodingTool: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyExecProducer: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyGenreID: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyGrouping: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyLinerNotes: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyLyrics: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyOnlineExtras: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyOriginalArtist: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyPerformer: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyPhonogramRights: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyPlaylistID: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyPredefinedGenre: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyProducer: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyPublisher: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyRecordCompany: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyReleaseDate: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeySoloist: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeySongID: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeySongName: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeySoundEngineer: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyThanks: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyTrackNumber: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyTrackSubTitle: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyUserComment: string;

/**
 * @since 4.0
 */
export var AVMetadataiTunesMetadataKeyUserGenre: string;

/**
 * @since 18
 */
export class AVMetricContentKeyRequestEvent extends AVMetricEvent {

	readonly contentKeySpecifier: AVContentKeySpecifier;

	readonly isClientInitiated: boolean;

	readonly mediaResourceRequestEvent: AVMetricMediaResourceRequestEvent | null;

	readonly mediaType: string;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricContentKeyRequestEvent.Initializers>);
}

export namespace AVMetricContentKeyRequestEvent {
	/** The initializer token objects AVMetricContentKeyRequestEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 26
 */
export class AVMetricDownloadSummaryEvent extends AVMetricEvent {

	readonly bytesDownloadedCount: number;

	readonly downloadDuration: number;

	readonly errorEvent: AVMetricErrorEvent | null;

	readonly mediaResourceRequestCount: number;

	readonly recoverableErrorCount: number;

	readonly variants: NSArray<AVAssetVariant>;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricDownloadSummaryEvent.Initializers>);
}

export namespace AVMetricDownloadSummaryEvent {
	/** The initializer token objects AVMetricDownloadSummaryEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18
 */
export class AVMetricErrorEvent extends AVMetricEvent {

	readonly didRecover: boolean;

	readonly error: NSError;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricErrorEvent.Initializers>);
}

export namespace AVMetricErrorEvent {
	/** The initializer token objects AVMetricErrorEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18
 */
export class AVMetricEvent extends NSObject implements NSSecureCoding {

	readonly date: Date;

	readonly mediaTime: CMTime;

	readonly sessionID: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricEvent.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace AVMetricEvent {
	/** The initializer token objects AVMetricEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18
 */
export class AVMetricEventStream extends NSObject {

	static eventStream(): AVMetricEventStream;

	addPublisher(publisher: AVMetricEventStreamPublisher): boolean;

	setSubscriberQueue(subscriber: AVMetricEventStreamSubscriber, queue: NSObject & OS_dispatch_queue | null): boolean;

	subscribeToAllMetricEvents(): void;

	subscribeToMetricEvent(metricEventClass: typeof NSObject): void;

	subscribeToMetricEvents(metricEventClasses: NSArray<typeof NSObject> | typeof NSObject[]): void;
}

export namespace AVMetricEventStream {
	/** The initializer token objects AVMetricEventStream answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18
 */
export interface AVMetricEventStreamPublisher {
}
export var AVMetricEventStreamPublisher: {

	prototype: AVMetricEventStreamPublisher;
};

/**
 * @since 18
 */
export interface AVMetricEventStreamSubscriber {

	publisherDidReceiveEvent(publisher: AVMetricEventStreamPublisher, event: AVMetricEvent): void;
}
export var AVMetricEventStreamSubscriber: {

	prototype: AVMetricEventStreamSubscriber;
};

/**
 * @since 18
 */
export class AVMetricHLSMediaSegmentRequestEvent extends AVMetricEvent {

	readonly byteRange: NSRange;

	readonly indexFileURL: NSURL;

	readonly isMapSegment: boolean;

	readonly mediaResourceRequestEvent: AVMetricMediaResourceRequestEvent | null;

	readonly mediaType: string;

	readonly segmentDuration: number;

	readonly url: NSURL | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricHLSMediaSegmentRequestEvent.Initializers>);
}

export namespace AVMetricHLSMediaSegmentRequestEvent {
	/** The initializer token objects AVMetricHLSMediaSegmentRequestEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18
 */
export class AVMetricHLSPlaylistRequestEvent extends AVMetricEvent {

	readonly isMultivariantPlaylist: boolean;

	readonly mediaResourceRequestEvent: AVMetricMediaResourceRequestEvent | null;

	readonly mediaType: string;

	readonly url: NSURL | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricHLSPlaylistRequestEvent.Initializers>);
}

export namespace AVMetricHLSPlaylistRequestEvent {
	/** The initializer token objects AVMetricHLSPlaylistRequestEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export class AVMetricMediaRendition extends NSObject implements NSSecureCoding {

	readonly URL: NSURL | null;

	readonly stableID: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricMediaRendition.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace AVMetricMediaRendition {
	/** The initializer token objects AVMetricMediaRendition answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18
 */
export class AVMetricMediaResourceRequestEvent extends AVMetricEvent {

	readonly byteRange: NSRange;

	readonly errorEvent: AVMetricErrorEvent | null;

	readonly networkTransactionMetrics: NSURLSessionTaskMetrics | null;

	readonly readFromCache: boolean;

	readonly requestEndTime: Date;

	readonly requestStartTime: Date;

	readonly responseEndTime: Date;

	readonly responseStartTime: Date;

	readonly serverAddress: string | null;

	readonly url: NSURL | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricMediaResourceRequestEvent.Initializers>);
}

export namespace AVMetricMediaResourceRequestEvent {
	/** The initializer token objects AVMetricMediaResourceRequestEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

export const enum AVMetricPlaybackMode {

	Local = 0,

	AirPlayVideo = 1
}

/**
 * @since 27.0
 */
export class AVMetricPlaybackModeSwitchEvent extends AVMetricEvent {

	readonly mode: AVMetricPlaybackMode;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricPlaybackModeSwitchEvent.Initializers>);
}

export namespace AVMetricPlaybackModeSwitchEvent {
	/** The initializer token objects AVMetricPlaybackModeSwitchEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18
 */
export class AVMetricPlayerItemInitialLikelyToKeepUpEvent extends AVMetricPlayerItemLikelyToKeepUpEvent {

	readonly contentKeyRequestEvents: NSArray<AVMetricContentKeyRequestEvent>;

	readonly mediaSegmentRequestEvents: NSArray<AVMetricHLSMediaSegmentRequestEvent>;

	readonly playlistRequestEvents: NSArray<AVMetricHLSPlaylistRequestEvent>;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricPlayerItemInitialLikelyToKeepUpEvent.Initializers>);
}

export namespace AVMetricPlayerItemInitialLikelyToKeepUpEvent {
	/** The initializer token objects AVMetricPlayerItemInitialLikelyToKeepUpEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18
 */
export class AVMetricPlayerItemLikelyToKeepUpEvent extends AVMetricEvent {

	readonly loadedTimeRanges: NSArray<NSValue>;

	readonly timeTaken: number;

	readonly variant: AVAssetVariant | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricPlayerItemLikelyToKeepUpEvent.Initializers>);
}

export namespace AVMetricPlayerItemLikelyToKeepUpEvent {
	/** The initializer token objects AVMetricPlayerItemLikelyToKeepUpEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18
 */
export class AVMetricPlayerItemPlaybackSummaryEvent extends AVMetricEvent {

	readonly errorEvent: AVMetricErrorEvent | null;

	readonly mediaResourceRequestCount: number;

	readonly playbackDuration: number;

	readonly recoverableErrorCount: number;

	readonly stallCount: number;

	readonly timeSpentInInitialStartup: number;

	readonly timeSpentRecoveringFromStall: number;

	readonly timeWeightedAverageBitrate: number;

	readonly timeWeightedPeakBitrate: number;

	readonly variantSwitchCount: number;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricPlayerItemPlaybackSummaryEvent.Initializers>);
}

export namespace AVMetricPlayerItemPlaybackSummaryEvent {
	/** The initializer token objects AVMetricPlayerItemPlaybackSummaryEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18
 */
export class AVMetricPlayerItemRateChangeEvent extends AVMetricEvent {

	readonly previousRate: number;

	readonly rate: number;

	readonly variant: AVAssetVariant | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricPlayerItemRateChangeEvent.Initializers>);
}

export namespace AVMetricPlayerItemRateChangeEvent {
	/** The initializer token objects AVMetricPlayerItemRateChangeEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18
 */
export class AVMetricPlayerItemSeekDidCompleteEvent extends AVMetricPlayerItemRateChangeEvent {

	readonly didSeekInBuffer: boolean;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricPlayerItemSeekDidCompleteEvent.Initializers>);
}

export namespace AVMetricPlayerItemSeekDidCompleteEvent {
	/** The initializer token objects AVMetricPlayerItemSeekDidCompleteEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18
 */
export class AVMetricPlayerItemSeekEvent extends AVMetricPlayerItemRateChangeEvent {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricPlayerItemSeekEvent.Initializers>);
}

export namespace AVMetricPlayerItemSeekEvent {
	/** The initializer token objects AVMetricPlayerItemSeekEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18
 */
export class AVMetricPlayerItemStallEvent extends AVMetricPlayerItemRateChangeEvent {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricPlayerItemStallEvent.Initializers>);
}

export namespace AVMetricPlayerItemStallEvent {
	/** The initializer token objects AVMetricPlayerItemStallEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18
 */
export class AVMetricPlayerItemVariantSwitchEvent extends AVMetricEvent {

	/**
	 * @since 26.0
	 */
	readonly audioRendition: AVMetricMediaRendition;

	readonly didSucceed: boolean;

	readonly fromVariant: AVAssetVariant | null;

	readonly loadedTimeRanges: NSArray<NSValue>;

	/**
	 * @since 26.0
	 */
	readonly subtitleRendition: AVMetricMediaRendition;

	readonly toVariant: AVAssetVariant;

	/**
	 * @since 26.0
	 */
	readonly videoRendition: AVMetricMediaRendition;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricPlayerItemVariantSwitchEvent.Initializers>);
}

export namespace AVMetricPlayerItemVariantSwitchEvent {
	/** The initializer token objects AVMetricPlayerItemVariantSwitchEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18
 */
export class AVMetricPlayerItemVariantSwitchStartEvent extends AVMetricEvent {

	/**
	 * @since 26.0
	 */
	readonly audioRendition: AVMetricMediaRendition;

	readonly fromVariant: AVAssetVariant | null;

	readonly loadedTimeRanges: NSArray<NSValue>;

	/**
	 * @since 26.0
	 */
	readonly subtitleRendition: AVMetricMediaRendition;

	readonly toVariant: AVAssetVariant;

	/**
	 * @since 26.0
	 */
	readonly videoRendition: AVMetricMediaRendition;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMetricPlayerItemVariantSwitchStartEvent.Initializers>);
}

export namespace AVMetricPlayerItemVariantSwitchStartEvent {
	/** The initializer token objects AVMetricPlayerItemVariantSwitchStartEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class AVMovie extends AVAsset implements NSCopying, NSMutableCopying {

	static assetWithURL(URL: NSURL): AVMovie; // inherited from AVAsset

	static movieTypes(): NSArray<string>;

	/**
	 * @since 13.0
	 */
	static movieWithDataOptions(data: NSData, options: NSDictionary<string, any> | null): AVMovie;

	static movieWithURLOptions(URL: NSURL, options: NSDictionary<string, any> | null): AVMovie;

	readonly URL: NSURL | null;

	readonly canContainMovieFragments: boolean;

	/**
	 * @since 13.0
	 */
	readonly containsMovieFragments: boolean;

	/**
	 * @since 13.0
	 */
	readonly data: NSData | null;

	/**
	 * @since 13.0
	 */
	readonly defaultMediaDataStorage: AVMediaDataStorage | null;

	constructor(); // inherited from NSObject

	/**
	 * @since 13.0
	 */
	constructor(o: { data: NSData; options: NSDictionary<string, any> | null; });

	constructor(o: { URL: NSURL; options: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, AVMovie.Initializers>);

	/**
	 * @since 13.0
	 */
	initWithDataOptions(data: NSData, options: NSDictionary<string, any> | null): this;

	initWithURLOptions(URL: NSURL, options: NSDictionary<string, any> | null): this;

	/**
	 * @since 13.0
	 */
	isCompatibleWithFileType(fileType: string): boolean;

	/**
	 * @since 15.0
	 */
	loadTrackWithTrackIDCompletionHandler(trackID: number, completionHandler: (p1: AVMovieTrack, p2: NSError | null) => void): void;

	/**
	 * @since 13.0
	 */
	movieHeaderWithFileTypeError(fileType: string, error?: interop.Reference<NSError>): NSData | null;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 4.0
	 * @deprecated 18.0
	 */
	trackWithTrackID(trackID: number): AVMovieTrack | null;

	/**
	 * @since 13.0
	 */
	writeMovieHeaderToURLFileTypeOptionsError(URL: NSURL, fileType: string, options: AVMovieWritingOptions, error?: interop.Reference<NSError>): boolean;
}

export namespace AVMovie {
	/** The initializer token objects AVMovie answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { data: NSData; options: NSDictionary<string, any> | null; } | { URL: NSURL; options: NSDictionary<string, any> | null; };
}

/**
 * @since 13.0
 */
export var AVMovieReferenceRestrictionsKey: string;

/**
 * @since 13.0
 * @deprecated 27.0
 */
export var AVMovieShouldSupportAliasDataReferencesKey: string;

/**
 * @since 13.0
 */
export class AVMovieTrack extends AVAssetTrack {

	/**
	 * @since 13.0
	 */
	readonly alternateGroupID: number;

	/**
	 * @since 13.0
	 */
	readonly mediaDataStorage: AVMediaDataStorage | null;

	/**
	 * @since 13.0
	 */
	readonly mediaDecodeTimeRange: CMTimeRange;

	/**
	 * @since 13.0
	 */
	readonly mediaPresentationTimeRange: CMTimeRange;
}

export namespace AVMovieTrack {
	/** The initializer token objects AVMovieTrack answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export const enum AVMovieWritingOptions {

	AddMovieHeaderToDestination = 0,

	TruncateDestinationToMovieHeaderOnly = 1
}

/**
 * @since 11.0
 */
export class AVMutableAssetDownloadStorageManagementPolicy extends AVAssetDownloadStorageManagementPolicy {

	expirationDate: Date;

	priority: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMutableAssetDownloadStorageManagementPolicy.Initializers>);
}

export namespace AVMutableAssetDownloadStorageManagementPolicy {
	/** The initializer token objects AVMutableAssetDownloadStorageManagementPolicy answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export class AVMutableAudioMix extends AVAudioMix {

	static audioMix(): AVMutableAudioMix;

	inputParameters: NSArray<AVAudioMixInputParameters>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMutableAudioMix.Initializers>);
}

export namespace AVMutableAudioMix {
	/** The initializer token objects AVMutableAudioMix answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export class AVMutableAudioMixInputParameters extends AVAudioMixInputParameters {

	static audioMixInputParameters(): AVMutableAudioMixInputParameters;

	static audioMixInputParametersWithTrack(track: AVAssetTrack | null): AVMutableAudioMixInputParameters;

	/**
	 * @since 6.0
	 */
	audioTapProcessor: any | null;

	/**
	 * @since 7.0
	 */
	audioTimePitchAlgorithm: string | null;

	trackID: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMutableAudioMixInputParameters.Initializers>);

	setVolumeAtTime(volume: number, time: CMTime): void;

	setVolumeRampFromStartVolumeToEndVolumeTimeRange(startVolume: number, endVolume: number, timeRange: CMTimeRange): void;
}

export namespace AVMutableAudioMixInputParameters {
	/** The initializer token objects AVMutableAudioMixInputParameters answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export class AVMutableCaption extends AVCaption {

	animation: AVCaptionAnimation;

	region: AVCaptionRegion;

	text: string;

	textAlignment: AVCaptionTextAlignment;

	timeRange: CMTimeRange;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { text: string; timeRange: CMTimeRange; }); // inherited from AVCaption

	constructor(args: interop.Args<{}, AVMutableCaption.Initializers>);

	removeBackgroundColorInRange(range: NSRange): void;

	removeDecorationInRange(range: NSRange): void;

	removeFontStyleInRange(range: NSRange): void;

	removeFontWeightInRange(range: NSRange): void;

	removeRubyInRange(range: NSRange): void;

	removeTextColorInRange(range: NSRange): void;

	removeTextCombineInRange(range: NSRange): void;

	setBackgroundColorInRange(color: any, range: NSRange): void;

	setDecorationInRange(decoration: AVCaptionDecoration, range: NSRange): void;

	setFontStyleInRange(fontStyle: AVCaptionFontStyle, range: NSRange): void;

	setFontWeightInRange(fontWeight: AVCaptionFontWeight, range: NSRange): void;

	setRubyInRange(ruby: AVCaptionRuby, range: NSRange): void;

	setTextColorInRange(color: any, range: NSRange): void;

	setTextCombineInRange(textCombine: AVCaptionTextCombine, range: NSRange): void;
}

export namespace AVMutableCaption {
	/** The initializer token objects AVMutableCaption answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { text: string; timeRange: CMTimeRange; };
}

/**
 * @since 18.0
 */
export class AVMutableCaptionRegion extends AVCaptionRegion {

	/**
	 * @since 18.0
	 */
	displayAlignment: AVCaptionRegionDisplayAlignment;

	origin: AVCaptionPoint;

	scroll: AVCaptionRegionScroll;

	size: AVCaptionSize;

	/**
	 * @since 18.0
	 */
	writingMode: AVCaptionRegionWritingMode;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { identifier: string; });

	constructor(args: interop.Args<{}, AVMutableCaptionRegion.Initializers>);

	initWithIdentifier(identifier: string): this;
}

export namespace AVMutableCaptionRegion {
	/** The initializer token objects AVMutableCaptionRegion answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { identifier: string; };
}

/**
 * @since 4.0
 */
export class AVMutableComposition extends AVComposition {

	static assetWithURL(URL: NSURL): AVMutableComposition; // inherited from AVAsset

	static composition(): AVMutableComposition;

	/**
	 * @since 9.0
	 */
	static compositionWithURLAssetInitializationOptions(URLAssetInitializationOptions: NSDictionary<string, any> | null): AVMutableComposition;

	naturalSize: CGSize;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMutableComposition.Initializers>);

	addMutableTrackWithMediaTypePreferredTrackID(mediaType: string, preferredTrackID: number): AVMutableCompositionTrack | null;

	insertEmptyTimeRange(timeRange: CMTimeRange): void;

	insertTimeRangeOfAssetAtTimeCompletionHandler(timeRange: CMTimeRange, asset: AVAsset, startTime: CMTime, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 4.0
	 * @deprecated 18.0
	 */
	insertTimeRangeOfAssetAtTimeError(timeRange: CMTimeRange, asset: AVAsset, startTime: CMTime, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 15.0
	 */
	loadTrackWithTrackIDCompletionHandler(trackID: number, completionHandler: (p1: AVMutableCompositionTrack, p2: NSError | null) => void): void;

	mutableTrackCompatibleWithTrack(track: AVAssetTrack): AVMutableCompositionTrack | null;

	removeTimeRange(timeRange: CMTimeRange): void;

	removeTrack(track: AVCompositionTrack): void;

	scaleTimeRangeToDuration(timeRange: CMTimeRange, duration: CMTime): void;

	trackWithTrackID(trackID: number): AVMutableCompositionTrack | null;
}

export namespace AVMutableComposition {
	/** The initializer token objects AVMutableComposition answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export class AVMutableCompositionTrack extends AVCompositionTrack {

	/**
	 * @since 13.0
	 */
	enabled: boolean;

	extendedLanguageTag: string | null;

	languageCode: string | null;

	naturalTimeScale: number;

	preferredTransform: CGAffineTransform;

	preferredVolume: number;

	segments: NSArray<AVCompositionTrackSegment>;

	/**
	 * @since 12.0
	 */
	addTrackAssociationToTrackType(compositionTrack: AVCompositionTrack, trackAssociationType: string): void;

	insertEmptyTimeRange(timeRange: CMTimeRange): void;

	insertTimeRangeOfTrackAtTimeError(timeRange: CMTimeRange, track: AVAssetTrack, startTime: CMTime, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 5.0
	 */
	insertTimeRangesOfTracksAtTimeError(timeRanges: NSArray<NSValue> | NSValue[], tracks: NSArray<AVAssetTrack> | AVAssetTrack[], startTime: CMTime, error?: interop.Reference<NSError>): boolean;

	removeTimeRange(timeRange: CMTimeRange): void;

	/**
	 * @since 12.0
	 */
	removeTrackAssociationToTrackType(compositionTrack: AVCompositionTrack, trackAssociationType: string): void;

	/**
	 * @since 13.0
	 */
	replaceFormatDescriptionWithFormatDescription(originalFormatDescription: any, replacementFormatDescription: any | null): void;

	scaleTimeRangeToDuration(timeRange: CMTimeRange, duration: CMTime): void;

	validateTrackSegmentsError(trackSegments: NSArray<AVCompositionTrackSegment> | AVCompositionTrackSegment[], error?: interop.Reference<NSError>): boolean;
}

export namespace AVMutableCompositionTrack {
	/** The initializer token objects AVMutableCompositionTrack answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 9.0
 */
export class AVMutableDateRangeMetadataGroup extends AVDateRangeMetadataGroup {

	endDate: Date | null;

	items: NSArray<AVMetadataItem>;

	startDate: Date;

	constructor(); // inherited from NSObject

	constructor(o: { items: NSArray<AVMetadataItem> | AVMetadataItem[]; startDate: Date; endDate: Date | null; }); // inherited from AVDateRangeMetadataGroup

	constructor(args: interop.Args<{}, AVMutableDateRangeMetadataGroup.Initializers>);
}

export namespace AVMutableDateRangeMetadataGroup {
	/** The initializer token objects AVMutableDateRangeMetadataGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { items: NSArray<AVMetadataItem> | AVMetadataItem[]; startDate: Date; endDate: Date | null; };
}

/**
 * @since 9.0
 */
export class AVMutableMediaSelection extends AVMediaSelection {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMutableMediaSelection.Initializers>);

	selectMediaOptionInMediaSelectionGroup(mediaSelectionOption: AVMediaSelectionOption | null, mediaSelectionGroup: AVMediaSelectionGroup): void;
}

export namespace AVMutableMediaSelection {
	/** The initializer token objects AVMutableMediaSelection answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export class AVMutableMetadataItem extends AVMetadataItem {

	static metadataItem(): AVMutableMetadataItem;

	/**
	 * @since 8.0
	 */
	dataType: string | null;

	/**
	 * @since 4.2
	 */
	duration: CMTime;

	/**
	 * @since 8.0
	 */
	extendedLanguageTag: string | null;

	extraAttributes: NSDictionary<string, any> | null;

	/**
	 * @since 8.0
	 */
	identifier: string | null;

	key: any | null;

	keySpace: string | null;

	locale: NSLocale | null;

	/**
	 * @since 9.0
	 */
	startDate: Date | null;

	time: CMTime;

	value: any | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMutableMetadataItem.Initializers>);
}

export namespace AVMutableMetadataItem {
	/** The initializer token objects AVMutableMetadataItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class AVMutableMovie extends AVMovie {

	static assetWithURL(URL: NSURL): AVMutableMovie; // inherited from AVAsset

	/**
	 * @since 13.0
	 */
	static movieWithDataOptions(data: NSData, options: NSDictionary<string, any> | null): AVMutableMovie; // inherited from AVMovie

	/**
	 * @since 13.0
	 */
	static movieWithDataOptionsError(data: NSData, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): AVMutableMovie;

	static movieWithSettingsFromMovieOptionsError(movie: AVMovie | null, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): AVMutableMovie;

	static movieWithURLOptions(URL: NSURL, options: NSDictionary<string, any> | null): AVMutableMovie; // inherited from AVMovie

	static movieWithURLOptionsError(URL: NSURL, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): AVMutableMovie;

	defaultMediaDataStorage: AVMediaDataStorage | null;

	interleavingPeriod: CMTime;

	metadata: NSArray<AVMetadataItem>;

	modified: boolean;

	preferredRate: number;

	preferredTransform: CGAffineTransform;

	preferredVolume: number;

	timescale: number;

	constructor(); // inherited from NSObject

	/**
	 * @since 13.0
	 */
	constructor(o: { data: NSData; options: NSDictionary<string, any> | null; }); // inherited from AVMovie

	constructor(o: { settingsFromMovie: AVMovie | null; options: NSDictionary<string, any> | null; });

	constructor(o: { URL: NSURL; options: NSDictionary<string, any> | null; }); // inherited from AVMovie

	constructor(args: interop.Args<{}, AVMutableMovie.Initializers>);

	addMutableTrackWithMediaTypeCopySettingsFromTrackOptions(mediaType: string, track: AVAssetTrack | null, options: NSDictionary<string, any> | null): AVMutableMovieTrack | null;

	addMutableTracksCopyingSettingsFromTracksOptions(existingTracks: NSArray<AVAssetTrack> | AVAssetTrack[], options: NSDictionary<string, any> | null): NSArray<AVMutableMovieTrack>;

	initWithDataOptionsError(data: NSData, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): this;

	initWithSettingsFromMovieOptionsError(movie: AVMovie | null, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): this;

	initWithURLOptionsError(URL: NSURL, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): this;

	insertEmptyTimeRange(timeRange: CMTimeRange): void;

	insertTimeRangeOfAssetAtTimeCopySampleDataError(timeRange: CMTimeRange, asset: AVAsset, startTime: CMTime, copySampleData: boolean, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 15.0
	 */
	loadTrackWithTrackIDCompletionHandler(trackID: number, completionHandler: (p1: AVMutableMovieTrack, p2: NSError | null) => void): void;

	mutableTrackCompatibleWithTrack(track: AVAssetTrack): AVMutableMovieTrack | null;

	removeTimeRange(timeRange: CMTimeRange): void;

	removeTrack(track: AVMovieTrack): void;

	scaleTimeRangeToDuration(timeRange: CMTimeRange, duration: CMTime): void;

	trackWithTrackID(trackID: number): AVMutableMovieTrack | null;
}

export namespace AVMutableMovie {
	/** The initializer token objects AVMutableMovie answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { data: NSData; options: NSDictionary<string, any> | null; } | { settingsFromMovie: AVMovie | null; options: NSDictionary<string, any> | null; } | { URL: NSURL; options: NSDictionary<string, any> | null; };
}

/**
 * @since 13.0
 */
export class AVMutableMovieTrack extends AVMovieTrack {

	alternateGroupID: number;

	cleanApertureDimensions: CGSize;

	enabled: boolean;

	encodedPixelsDimensions: CGSize;

	extendedLanguageTag: string | null;

	readonly hasProtectedContent: boolean;

	languageCode: string | null;

	layer: number;

	mediaDataStorage: AVMediaDataStorage | null;

	metadata: NSArray<AVMetadataItem>;

	modified: boolean;

	naturalSize: CGSize;

	preferredMediaChunkAlignment: number;

	preferredMediaChunkDuration: CMTime;

	preferredMediaChunkSize: number;

	preferredTransform: CGAffineTransform;

	preferredVolume: number;

	productionApertureDimensions: CGSize;

	sampleReferenceBaseURL: NSURL | null;

	timescale: number;

	addTrackAssociationToTrackType(movieTrack: AVMovieTrack, trackAssociationType: string): void;

	/**
	 * @since 13.0
	 */
	appendSampleBufferDecodeTimePresentationTimeError(sampleBuffer: any, outDecodeTime: interop.Pointer | interop.Reference<CMTime> | ArrayBufferLike | ArrayBufferView | null, outPresentationTime: interop.Pointer | interop.Reference<CMTime> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): boolean;

	insertEmptyTimeRange(timeRange: CMTimeRange): void;

	/**
	 * @since 13.0
	 */
	insertMediaTimeRangeIntoTimeRange(mediaTimeRange: CMTimeRange, trackTimeRange: CMTimeRange): boolean;

	insertTimeRangeOfTrackAtTimeCopySampleDataError(timeRange: CMTimeRange, track: AVAssetTrack, startTime: CMTime, copySampleData: boolean, error?: interop.Reference<NSError>): boolean;

	removeTimeRange(timeRange: CMTimeRange): void;

	removeTrackAssociationToTrackType(movieTrack: AVMovieTrack, trackAssociationType: string): void;

	/**
	 * @since 13.0
	 */
	replaceFormatDescriptionWithFormatDescription(formatDescription: any, newFormatDescription: any): void;

	scaleTimeRangeToDuration(timeRange: CMTimeRange, duration: CMTime): void;
}

export namespace AVMutableMovieTrack {
	/** The initializer token objects AVMutableMovieTrack answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.3
 */
export class AVMutableTimedMetadataGroup extends AVTimedMetadataGroup {

	items: NSArray<AVMetadataItem>;

	timeRange: CMTimeRange;

	constructor(); // inherited from NSObject

	constructor(o: { items: NSArray<AVMetadataItem> | AVMetadataItem[]; timeRange: CMTimeRange; }); // inherited from AVTimedMetadataGroup

	/**
	 * @since 8.0
	 */
	constructor(o: { sampleBuffer: any; }); // inherited from AVTimedMetadataGroup

	constructor(args: interop.Args<{}, AVMutableTimedMetadataGroup.Initializers>);
}

export namespace AVMutableTimedMetadataGroup {
	/** The initializer token objects AVMutableTimedMetadataGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { items: NSArray<AVMetadataItem> | AVMetadataItem[]; timeRange: CMTimeRange; } | { sampleBuffer: any; };
}

/**
 * @since 4.0
 */
export class AVMutableVideoComposition extends AVVideoComposition {

	static videoComposition(): AVMutableVideoComposition;

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	static videoCompositionWithAssetApplyingCIFiltersWithHandler(asset: AVAsset, applier: (p1: AVAsynchronousCIImageFilteringRequest) => void): AVMutableVideoComposition;

	/**
	 * @since 16.0
	 */
	static videoCompositionWithAssetApplyingCIFiltersWithHandlerCompletionHandler(asset: AVAsset, applier: (p1: AVAsynchronousCIImageFilteringRequest) => void, completionHandler: (p1: AVMutableVideoComposition | null, p2: NSError | null) => void): void;

	/**
	 * @since 13.0
	 * @deprecated 18.0
	 */
	static videoCompositionWithPropertiesOfAssetPrototypeInstruction(asset: AVAsset, prototypeInstruction: AVVideoCompositionInstruction): AVMutableVideoComposition;

	/**
	 * @since 16.0
	 */
	static videoCompositionWithPropertiesOfAssetPrototypeInstructionCompletionHandler(asset: AVAsset, prototypeInstruction: AVVideoCompositionInstruction, completionHandler: (p1: AVMutableVideoComposition | null, p2: NSError | null) => void): void;

	animationTool: AVVideoCompositionCoreAnimationTool | null;

	/**
	 * @since 10.0
	 */
	colorPrimaries: string | null;

	/**
	 * @since 10.0
	 */
	colorTransferFunction: string | null;

	/**
	 * @since 10.0
	 */
	colorYCbCrMatrix: string | null;

	/**
	 * @since 7.0
	 */
	customVideoCompositorClass: typeof NSObject | null;

	frameDuration: CMTime;

	instructions: NSArray<AVVideoCompositionInstructionProtocol>;

	/**
	 * @since 26.0
	 */
	outputBufferDescription: NSArray<any> | null;

	/**
	 * @since 17.0
	 */
	perFrameHDRDisplayMetadataPolicy: string;

	/**
	 * @since 4.0
	 */
	renderScale: number;

	renderSize: CGSize;

	/**
	 * @since 15.0
	 */
	sourceSampleDataTrackIDs: NSArray<number>;

	/**
	 * @since 11.0
	 */
	sourceTrackIDForFrameTiming: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVMutableVideoComposition.Initializers>);
}

export namespace AVMutableVideoComposition {
	/** The initializer token objects AVMutableVideoComposition answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export class AVMutableVideoCompositionInstruction extends AVVideoCompositionInstruction {

	static videoCompositionInstruction(): AVMutableVideoCompositionInstruction;

	backgroundColor: any | null;

	enablePostProcessing: boolean;

	layerInstructions: NSArray<AVVideoCompositionLayerInstruction>;

	/**
	 * @since 15.0
	 */
	requiredSourceSampleDataTrackIDs: NSArray<number>;

	timeRange: CMTimeRange;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMutableVideoCompositionInstruction.Initializers>);
}

export namespace AVMutableVideoCompositionInstruction {
	/** The initializer token objects AVMutableVideoCompositionInstruction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 4.0
 */
export class AVMutableVideoCompositionLayerInstruction extends AVVideoCompositionLayerInstruction {

	static videoCompositionLayerInstruction(): AVMutableVideoCompositionLayerInstruction;

	static videoCompositionLayerInstructionWithAssetTrack(track: AVAssetTrack): AVMutableVideoCompositionLayerInstruction;

	trackID: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVMutableVideoCompositionLayerInstruction.Initializers>);

	/**
	 * @since 7.0
	 */
	setCropRectangleAtTime(cropRectangle: CGRect, time: CMTime): void;

	/**
	 * @since 7.0
	 */
	setCropRectangleRampFromStartCropRectangleToEndCropRectangleTimeRange(startCropRectangle: CGRect, endCropRectangle: CGRect, timeRange: CMTimeRange): void;

	setOpacityAtTime(opacity: number, time: CMTime): void;

	setOpacityRampFromStartOpacityToEndOpacityTimeRange(startOpacity: number, endOpacity: number, timeRange: CMTimeRange): void;

	setTransformAtTime(transform: CGAffineTransform, time: CMTime): void;

	setTransformRampFromStartTransformToEndTransformTimeRange(startTransform: CGAffineTransform, endTransform: CGAffineTransform, timeRange: CMTimeRange): void;
}

export namespace AVMutableVideoCompositionLayerInstruction {
	/** The initializer token objects AVMutableVideoCompositionLayerInstruction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 7.0
 */
export class AVOutputSettingsAssistant extends NSObject {

	/**
	 * @since 7.0
	 */
	static availableOutputSettingsPresets(): NSArray<string>;

	static outputSettingsAssistantWithPreset(presetIdentifier: string): AVOutputSettingsAssistant;

	readonly audioSettings: NSDictionary<string, any> | null;

	readonly outputFileType: string;

	sourceAudioFormat: any | null;

	sourceVideoAverageFrameDuration: CMTime;

	sourceVideoFormat: any | null;

	/**
	 * @since 7.0
	 */
	sourceVideoMinFrameDuration: CMTime;

	readonly videoSettings: NSDictionary<string, any> | null;
}

export namespace AVOutputSettingsAssistant {
	/** The initializer token objects AVOutputSettingsAssistant answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 7.0
 */
export var AVOutputSettingsPreset1280x720: string;

/**
 * @since 7.0
 */
export var AVOutputSettingsPreset1920x1080: string;

/**
 * @since 9.0
 */
export var AVOutputSettingsPreset3840x2160: string;

/**
 * @since 7.0
 */
export var AVOutputSettingsPreset640x480: string;

/**
 * @since 7.0
 */
export var AVOutputSettingsPreset960x540: string;

/**
 * @since 11.0
 */
export var AVOutputSettingsPresetHEVC1920x1080: string;

/**
 * @since 13.0
 */
export var AVOutputSettingsPresetHEVC1920x1080WithAlpha: string;

/**
 * @since 11.0
 */
export var AVOutputSettingsPresetHEVC3840x2160: string;

/**
 * @since 13.0
 */
export var AVOutputSettingsPresetHEVC3840x2160WithAlpha: string;

/**
 * @since 26.0
 */
export var AVOutputSettingsPresetHEVC4320x2160: string;

/**
 * @since 26.0
 */
export var AVOutputSettingsPresetHEVC7680x4320: string;

/**
 * @since 17.0
 */
export var AVOutputSettingsPresetMVHEVC1440x1440: string;

/**
 * @since 26.0
 */
export var AVOutputSettingsPresetMVHEVC4320x4320: string;

/**
 * @since 26.0
 */
export var AVOutputSettingsPresetMVHEVC7680x7680: string;

/**
 * @since 17.0
 */
export var AVOutputSettingsPresetMVHEVC960x960: string;

/**
 * @since 10.3
 */
export class AVPersistableContentKeyRequest extends AVContentKeyRequest {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVPersistableContentKeyRequest.Initializers>);

	persistableContentKeyFromKeyVendorResponseOptionsError(keyVendorResponse: NSData, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): NSData | null;
}

export namespace AVPersistableContentKeyRequest {
	/** The initializer token objects AVPersistableContentKeyRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface AVPixelAspectRatio {
	horizontalSpacing: number;
	verticalSpacing: number;
}
export var AVPixelAspectRatio: interop.StructType<AVPixelAspectRatio>;

/**
 * @since 27.0
 */
export class AVPlannedSegmentConfiguration extends NSObject {

	readonly duration: CMTime;

	constructor(o: { duration: CMTime; });

	constructor(args: interop.Args<{}, AVPlannedSegmentConfiguration.Initializers>);

	initWithDuration(duration: CMTime): this;
}

export namespace AVPlannedSegmentConfiguration {
	/** The initializer token objects AVPlannedSegmentConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { duration: CMTime; };
}

/**
 * @since 27.0
 */
export class AVPlannedSegmentWritingRequest extends NSObject {

	readonly assemblyTrackID: number;

	readonly clientStateToRestore: NSData | null;

	readonly progress: number;

	readonly segmentFileOutputURL: NSURL;

	readonly timeRange: CMTimeRange;

	cancel(): void;

	finish(): void;

	finishWithClientState(segmentEndingClientState: NSData | null): void;

	finishWithError(error: NSError | null): void;
}

export namespace AVPlannedSegmentWritingRequest {
	/** The initializer token objects AVPlannedSegmentWritingRequest answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export interface AVPlannedVideoSegmentBoundaryGuidelines {
	minimumFrameCount: number;
	minimumDuration: CMTime;
}
export var AVPlannedVideoSegmentBoundaryGuidelines: interop.StructType<AVPlannedVideoSegmentBoundaryGuidelines>;

/**
 * @since 27.0
 */
export class AVPlannedVideoSegmentConfiguration extends AVPlannedSegmentConfiguration {

	readonly frameCount: number;

	constructor(o: { duration: CMTime; }); // inherited from AVPlannedSegmentConfiguration

	constructor(o: { numberOfFrames: number; duration: CMTime; });

	constructor(args: interop.Args<{}, AVPlannedVideoSegmentConfiguration.Initializers>);

	initWithNumberOfFramesDuration(frameCount: number, duration: CMTime): this;
}

export namespace AVPlannedVideoSegmentConfiguration {
	/** The initializer token objects AVPlannedVideoSegmentConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { duration: CMTime; } | { numberOfFrames: number; duration: CMTime; };
}

/**
 * @since 27.0
 */
export class AVPlannedVideoSegmentWritingRequest extends AVPlannedSegmentWritingRequest {

	readonly frameCount: number;

	createResumableCompressionSessionWithAllocatorWidthHeightCodecTypeEncoderSpecificationSourceImageBufferAttributesCompressedDataAllocatorOutputCallbackOutputCallbackRefConReturningError(allocator: any | null, width: number, height: number, codecType: number, encoderSpecification: NSDictionary<any, any> | null, sourceImageBufferAttributes: NSDictionary<any, any> | null, compressedDataAllocator: any | null, outputCallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: VTEncodeInfoFlags, p5: any | null) => void> | null, outputCallbackRefCon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): any | null;

	resumableAssetWriterInputWithMediaTypeOutputSettingsSourceFormatHintReturningError(mediaType: string, outputSettings: NSDictionary<string, any> | null, sourceFormatHint: any | null, error?: interop.Reference<NSError>): AVAssetWriterInput | null;
}

export namespace AVPlannedVideoSegmentWritingRequest {
	/** The initializer token objects AVPlannedVideoSegmentWritingRequest answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export class AVPlaybackCoordinationMedium extends NSObject {

	readonly connectedPlaybackCoordinators: NSArray<AVPlayerPlaybackCoordinator>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVPlaybackCoordinationMedium.Initializers>);
}

export namespace AVPlaybackCoordinationMedium {
	/** The initializer token objects AVPlaybackCoordinationMedium answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export class AVPlaybackCoordinator extends NSObject {

	readonly otherParticipants: NSArray<AVCoordinatedPlaybackParticipant>;

	pauseSnapsToMediaTimeOfOriginator: boolean;

	readonly suspensionReasons: NSArray<string>;

	suspensionReasonsThatTriggerWaiting: NSArray<string>;

	beginSuspensionForReason(suspensionReason: string): AVCoordinatedPlaybackSuspension;

	expectedItemTimeAtHostTime(hostClockTime: CMTime): CMTime;

	participantLimitForWaitingOutSuspensionsWithReason(reason: string): number;

	setParticipantLimitForWaitingOutSuspensionsWithReason(participantLimit: number, reason: string): void;
}

export namespace AVPlaybackCoordinator {
	/** The initializer token objects AVPlaybackCoordinator answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export var AVPlaybackCoordinatorOtherParticipantsDidChangeNotification: string;

/**
 * @since 15.0
 */
export interface AVPlaybackCoordinatorPlaybackControlDelegate extends NSObjectProtocol {

	playbackCoordinatorDidIssueBufferingCommandCompletionHandler(coordinator: AVDelegatingPlaybackCoordinator, bufferingCommand: AVDelegatingPlaybackCoordinatorBufferingCommand, completionHandler: () => void): void;

	playbackCoordinatorDidIssuePauseCommandCompletionHandler(coordinator: AVDelegatingPlaybackCoordinator, pauseCommand: AVDelegatingPlaybackCoordinatorPauseCommand, completionHandler: () => void): void;

	playbackCoordinatorDidIssuePlayCommandCompletionHandler(coordinator: AVDelegatingPlaybackCoordinator, playCommand: AVDelegatingPlaybackCoordinatorPlayCommand, completionHandler: () => void): void;

	playbackCoordinatorDidIssueSeekCommandCompletionHandler(coordinator: AVDelegatingPlaybackCoordinator, seekCommand: AVDelegatingPlaybackCoordinatorSeekCommand, completionHandler: () => void): void;
}
export var AVPlaybackCoordinatorPlaybackControlDelegate: {

	prototype: AVPlaybackCoordinatorPlaybackControlDelegate;
};

/**
 * @since 15.0
 */
export var AVPlaybackCoordinatorSuspensionReasonsDidChangeNotification: string;

/**
 * @since 4.0
 */
export class AVPlayer extends NSObject implements AVRoutingPlaybackParticipant {

	static playerWithPlayerItem(item: AVPlayerItem | null): AVPlayer;

	static playerWithURL(URL: NSURL): AVPlayer;

	actionAtItemEnd: AVPlayerActionAtItemEnd;

	/**
	 * @since 5.0
	 * @deprecated 6.0
	 */
	readonly airPlayVideoActive: boolean;

	/**
	 * @since 5.0
	 * @deprecated 6.0
	 */
	allowsAirPlayVideo: boolean;

	/**
	 * @since 26.4
	 */
	allowsCaptureOfClearKeyVideo: boolean;

	/**
	 * @since 6.0
	 */
	allowsExternalPlayback: boolean;

	/**
	 * @since 7.0
	 */
	appliesMediaSelectionCriteriaAutomatically: boolean;

	/**
	 * @since 26.0
	 */
	readonly audioOutputSuppressedDueToNonMixableAudioRoute: boolean;

	/**
	 * @since 15.0
	 */
	audiovisualBackgroundPlaybackPolicy: AVPlayerAudiovisualBackgroundPlaybackPolicy;

	/**
	 * @since 10.0
	 */
	automaticallyWaitsToMinimizeStalling: boolean;

	/**
	 * @since 4.0
	 * @deprecated 11.0
	 */
	closedCaptionDisplayEnabled: boolean;

	readonly currentItem: AVPlayerItem | null;

	/**
	 * @since 16.0
	 */
	defaultRate: number;

	/**
	 * @since 27.0
	 */
	readonly disconnectedFromSystemAudio: boolean;

	readonly error: NSError | null;

	/**
	 * @since 6.0
	 */
	readonly externalPlaybackActive: boolean;

	/**
	 * @since 6.0
	 */
	externalPlaybackVideoGravity: string;

	/**
	 * @since 6.0
	 * @deprecated 18.0
	 */
	masterClock: any | null;

	/**
	 * @since 7.0
	 */
	muted: boolean;

	/**
	 * @since 26.0
	 */
	networkResourcePriority: AVPlayerNetworkResourcePriority;

	/**
	 * @since 6.0
	 */
	readonly outputObscuredDueToInsufficientExternalProtection: boolean;

	/**
	 * @since 15.0
	 */
	readonly playbackCoordinator: AVPlayerPlaybackCoordinator;

	/**
	 * @since 12.0
	 */
	preventsDisplaySleepDuringVideoPlayback: boolean;

	rate: number;

	/**
	 * @since 10.0
	 */
	readonly reasonForWaitingToPlay: string | null;

	/**
	 * @since 15.0
	 */
	sourceClock: any | null;

	readonly status: AVPlayerStatus;

	/**
	 * @since 10.0
	 */
	readonly timeControlStatus: AVPlayerTimeControlStatus;

	/**
	 * @since 5.0
	 * @deprecated 6.0
	 */
	usesAirPlayVideoWhileAirPlayScreenIsActive: boolean;

	/**
	 * @since 6.0
	 */
	usesExternalPlaybackWhileExternalScreenIsActive: boolean;

	videoOutput: AVPlayerVideoOutput | null;

	/**
	 * @since 7.0
	 */
	volume: number;

	/**
	 * @since 11.2
	 * @deprecated 26.0
	 */
	static readonly availableHDRModes: AVPlayerHDRMode;

	/**
	 * @since 13.4
	 */
	static readonly eligibleForHDRPlayback: boolean;

	/**
	 * @since 26.0
	 */
	static observationEnabled: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { playerItem: AVPlayerItem | null; });

	constructor(o: { URL: NSURL; });

	constructor(args: interop.Args<{}, AVPlayer.Initializers>);

	addBoundaryTimeObserverForTimesQueueUsingBlock(times: NSArray<NSValue> | NSValue[], queue: NSObject & OS_dispatch_queue | null, block: () => void): any;

	addPeriodicTimeObserverForIntervalQueueUsingBlock(interval: CMTime, queue: NSObject & OS_dispatch_queue | null, block: (p1: CMTime) => void): any;

	/**
	 * @since 6.0
	 */
	cancelPendingPrerolls(): void;

	currentTime(): CMTime;

	initWithPlayerItem(item: AVPlayerItem | null): this;

	initWithURL(URL: NSURL): this;

	/**
	 * @since 7.0
	 */
	mediaSelectionCriteriaForMediaCharacteristic(mediaCharacteristic: string): AVPlayerMediaSelectionCriteria | null;

	pause(): void;

	play(): void;

	/**
	 * @since 10.0
	 */
	playImmediatelyAtRate(rate: number): void;

	/**
	 * @since 6.0
	 */
	prerollAtRateCompletionHandler(rate: number, completionHandler: (p1: boolean) => void | null): void;

	removeTimeObserver(observer: any): void;

	replaceCurrentItemWithPlayerItem(item: AVPlayerItem | null): void;

	seekToDate(date: Date): void;

	/**
	 * @since 5.0
	 */
	seekToDateCompletionHandler(date: Date, completionHandler: (p1: boolean) => void): void;

	seekToTime(time: CMTime): void;

	/**
	 * @since 5.0
	 */
	seekToTimeCompletionHandler(time: CMTime, completionHandler: (p1: boolean) => void): void;

	seekToTimeToleranceBeforeToleranceAfter(time: CMTime, toleranceBefore: CMTime, toleranceAfter: CMTime): void;

	/**
	 * @since 5.0
	 */
	seekToTimeToleranceBeforeToleranceAfterCompletionHandler(time: CMTime, toleranceBefore: CMTime, toleranceAfter: CMTime, completionHandler: (p1: boolean) => void): void;

	/**
	 * @since 27.0
	 */
	setDisconnectedFromSystemAudioCompletionHandler(disconnected: boolean, completionHandler: () => void | null): void;

	/**
	 * @since 7.0
	 */
	setMediaSelectionCriteriaForMediaCharacteristic(criteria: AVPlayerMediaSelectionCriteria | null, mediaCharacteristic: string): void;

	/**
	 * @since 6.0
	 */
	setRateTimeAtHostTime(rate: number, itemTime: CMTime, hostClockTime: CMTime): void;
}

export namespace AVPlayer {
	/** The initializer token objects AVPlayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { playerItem: AVPlayerItem | null; } | { URL: NSURL; };
}

export const enum AVPlayerActionAtItemEnd {

	Advance = 0,

	Pause = 1,

	None = 2
}

/**
 * @since 15.0
 */
export const enum AVPlayerAudiovisualBackgroundPlaybackPolicy {

	Automatic = 1,

	Pauses = 2,

	ContinuesIfPossible = 3
}

/**
 * @since 11.2
 * @deprecated 26.0
 */
export var AVPlayerAvailableHDRModesDidChangeNotification: string;

/**
 * @since 13.4
 */
export var AVPlayerEligibleForHDRPlaybackDidChangeNotification: string;

/**
 * @since 11.2
 * @deprecated 26.0
 */
export const enum AVPlayerHDRMode {

	HLG = 1,

	HDR10 = 2,

	DolbyVision = 4
}

/**
 * @since 18.0
 */
export var AVPlayerIntegratedTimelineSnapshotsOutOfSyncNotification: string;

/**
 * @since 18.0
 */
export var AVPlayerIntegratedTimelineSnapshotsOutOfSyncReasonCurrentSegmentChanged: string;

/**
 * @since 18.0
 */
export var AVPlayerIntegratedTimelineSnapshotsOutOfSyncReasonKey: string;

/**
 * @since 18.0
 */
export var AVPlayerIntegratedTimelineSnapshotsOutOfSyncReasonLoadedTimeRangesChanged: string;

/**
 * @since 18.0
 */
export var AVPlayerIntegratedTimelineSnapshotsOutOfSyncReasonSegmentsChanged: string;

/**
 * @since 15.0
 */
export class AVPlayerInterstitialEvent extends NSObject implements NSCopying {

	/**
	 * @since 16.0
	 */
	static interstitialEventWithPrimaryItemDate(primaryItem: AVPlayerItem, date: Date): AVPlayerInterstitialEvent;

	/**
	 * @since 15.0
	 * @deprecated 18.0
	 */
	static interstitialEventWithPrimaryItemIdentifierDateTemplateItemsRestrictionsResumptionOffsetPlayoutLimitUserDefinedAttributes(primaryItem: AVPlayerItem, identifier: string | null, date: Date, templateItems: NSArray<AVPlayerItem> | AVPlayerItem[], restrictions: AVPlayerInterstitialEventRestrictions, resumptionOffset: CMTime, playoutLimit: CMTime, userDefinedAttributes: NSDictionary<any, any> | null): AVPlayerInterstitialEvent;

	/**
	 * @since 15.0
	 * @deprecated 18.0
	 */
	static interstitialEventWithPrimaryItemIdentifierTimeTemplateItemsRestrictionsResumptionOffsetPlayoutLimitUserDefinedAttributes(primaryItem: AVPlayerItem, identifier: string | null, time: CMTime, templateItems: NSArray<AVPlayerItem> | AVPlayerItem[], restrictions: AVPlayerInterstitialEventRestrictions, resumptionOffset: CMTime, playoutLimit: CMTime, userDefinedAttributes: NSDictionary<any, any> | null): AVPlayerInterstitialEvent;

	/**
	 * @since 16.0
	 */
	static interstitialEventWithPrimaryItemTime(primaryItem: AVPlayerItem, time: CMTime): AVPlayerInterstitialEvent;

	/**
	 * @since 16.0
	 */
	alignsResumptionWithPrimarySegmentBoundary: boolean;

	/**
	 * @since 16.0
	 */
	alignsStartWithPrimarySegmentBoundary: boolean;

	/**
	 * @since 16.4
	 */
	readonly assetListResponse: NSDictionary<any, any> | null;

	/**
	 * @since 18.0
	 */
	contentMayVary: boolean;

	/**
	 * @since 16.0
	 */
	cue: string;

	/**
	 * @since 16.0
	 */
	date: Date | null;

	/**
	 * @since 16.0
	 */
	identifier: string;

	/**
	 * @since 18.0
	 */
	plannedDuration: CMTime;

	/**
	 * @since 16.0
	 */
	playoutLimit: CMTime;

	/**
	 * @since 16.0
	 */
	primaryItem: AVPlayerItem | null;

	/**
	 * @since 16.0
	 */
	restrictions: AVPlayerInterstitialEventRestrictions;

	/**
	 * @since 16.0
	 */
	resumptionOffset: CMTime;

	/**
	 * @since 26.4
	 */
	readonly scheduleIdentifier: string | null;

	/**
	 * @since 26.0
	 */
	skipControlLocalizedLabelBundleKey: string | null;

	/**
	 * @since 26.0
	 */
	skipControlTimeRange: CMTimeRange;

	/**
	 * @since 18.0
	 */
	supplementsPrimaryContent: boolean;

	/**
	 * @since 16.0
	 */
	templateItems: NSArray<AVPlayerItem>;

	/**
	 * @since 16.0
	 */
	time: CMTime;

	/**
	 * @since 18.0
	 */
	timelineOccupancy: AVPlayerInterstitialEventTimelineOccupancy;

	/**
	 * @since 16.0
	 */
	userDefinedAttributes: NSDictionary<any, any>;

	/**
	 * @since 16.0
	 */
	willPlayOnce: boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVPlayerInterstitialEvent {
	/** The initializer token objects AVPlayerInterstitialEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 16.4
 */
export const enum AVPlayerInterstitialEventAssetListResponseStatus {

	Available = 0,

	Cleared = 1,

	Unavailable = 2
}

/**
 * @since 15.0
 */
export class AVPlayerInterstitialEventController extends AVPlayerInterstitialEventMonitor {

	static interstitialEventControllerWithPrimaryPlayer(primaryPlayer: AVPlayer): AVPlayerInterstitialEventController;

	static interstitialEventMonitorWithPrimaryPlayer(primaryPlayer: AVPlayer): AVPlayerInterstitialEventController; // inherited from AVPlayerInterstitialEventMonitor

	events: NSArray<AVPlayerInterstitialEvent>;

	/**
	 * @since 26.0
	 */
	localizedStringsBundle: NSBundle | null;

	/**
	 * @since 26.0
	 */
	localizedStringsTableName: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { primaryPlayer: AVPlayer; }); // inherited from AVPlayerInterstitialEventMonitor

	constructor(args: interop.Args<{}, AVPlayerInterstitialEventController.Initializers>);

	cancelCurrentEventWithResumptionOffset(resumptionOffset: CMTime): void;

	/**
	 * @since 26.0
	 */
	skipCurrentEvent(): void;
}

export namespace AVPlayerInterstitialEventController {
	/** The initializer token objects AVPlayerInterstitialEventController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { primaryPlayer: AVPlayer; };
}

/**
 * @since 16.0
 */
export var AVPlayerInterstitialEventJoinCue: string;

/**
 * @since 16.0
 */
export var AVPlayerInterstitialEventLeaveCue: string;

/**
 * @since 15.0
 */
export class AVPlayerInterstitialEventMonitor extends NSObject {

	static interstitialEventMonitorWithPrimaryPlayer(primaryPlayer: AVPlayer): AVPlayerInterstitialEventMonitor;

	readonly currentEvent: AVPlayerInterstitialEvent | null;

	/**
	 * @since 26.0
	 */
	readonly currentEventSkipControlLabel: string | null;

	/**
	 * @since 26.0
	 */
	readonly currentEventSkippableState: AVPlayerInterstitialEventSkippableEventState;

	readonly events: NSArray<AVPlayerInterstitialEvent>;

	readonly interstitialPlayer: AVQueuePlayer;

	readonly primaryPlayer: AVPlayer | null;

	constructor(); // inherited from NSObject

	constructor(o: { primaryPlayer: AVPlayer; });

	constructor(args: interop.Args<{}, AVPlayerInterstitialEventMonitor.Initializers>);

	initWithPrimaryPlayer(primaryPlayer: AVPlayer): this;
}

export namespace AVPlayerInterstitialEventMonitor {
	/** The initializer token objects AVPlayerInterstitialEventMonitor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { primaryPlayer: AVPlayer; };
}

/**
 * @since 16.4
 */
export var AVPlayerInterstitialEventMonitorAssetListResponseStatusDidChangeErrorKey: string;

/**
 * @since 16.4
 */
export var AVPlayerInterstitialEventMonitorAssetListResponseStatusDidChangeEventKey: string;

/**
 * @since 16.4
 */
export var AVPlayerInterstitialEventMonitorAssetListResponseStatusDidChangeNotification: string;

/**
 * @since 16.4
 */
export var AVPlayerInterstitialEventMonitorAssetListResponseStatusDidChangeStatusKey: string;

/**
 * @since 15.0
 */
export var AVPlayerInterstitialEventMonitorCurrentEventDidChangeNotification: string;

/**
 * @since 26.0
 */
export var AVPlayerInterstitialEventMonitorCurrentEventSkippableStateDidChangeEventKey: string;

/**
 * @since 26.0
 */
export var AVPlayerInterstitialEventMonitorCurrentEventSkippableStateDidChangeNotification: string;

/**
 * @since 26.0
 */
export var AVPlayerInterstitialEventMonitorCurrentEventSkippableStateDidChangeSkipControlLabelKey: string;

/**
 * @since 26.0
 */
export var AVPlayerInterstitialEventMonitorCurrentEventSkippableStateDidChangeStateKey: string;

/**
 * @since 26.0
 */
export var AVPlayerInterstitialEventMonitorCurrentEventSkippedEventKey: string;

/**
 * @since 26.0
 */
export var AVPlayerInterstitialEventMonitorCurrentEventSkippedNotification: string;

/**
 * @since 15.0
 */
export var AVPlayerInterstitialEventMonitorEventsDidChangeNotification: string;

/**
 * @since 26.0
 */
export var AVPlayerInterstitialEventMonitorInterstitialEventDidFinishDidPlayEntireEventKey: string;

/**
 * @since 26.0
 */
export var AVPlayerInterstitialEventMonitorInterstitialEventDidFinishEventKey: string;

/**
 * @since 26.0
 */
export var AVPlayerInterstitialEventMonitorInterstitialEventDidFinishNotification: string;

/**
 * @since 26.0
 */
export var AVPlayerInterstitialEventMonitorInterstitialEventDidFinishPlayoutTimeKey: string;

/**
 * @since 26.0
 */
export var AVPlayerInterstitialEventMonitorInterstitialEventWasUnscheduledErrorKey: string;

/**
 * @since 26.0
 */
export var AVPlayerInterstitialEventMonitorInterstitialEventWasUnscheduledEventKey: string;

/**
 * @since 26.0
 */
export var AVPlayerInterstitialEventMonitorInterstitialEventWasUnscheduledNotification: string;

/**
 * @since 26.4
 */
export var AVPlayerInterstitialEventMonitorScheduleRequestCompletedNotification: string;

/**
 * @since 26.4
 */
export var AVPlayerInterstitialEventMonitorScheduleRequestErrorKey: string;

/**
 * @since 26.4
 */
export var AVPlayerInterstitialEventMonitorScheduleRequestIdentifierKey: string;

/**
 * @since 26.4
 */
export var AVPlayerInterstitialEventMonitorScheduleRequestResponseKey: string;

/**
 * @since 16.0
 */
export var AVPlayerInterstitialEventNoCue: string;

/**
 * @since 15.0
 */
export const enum AVPlayerInterstitialEventRestrictions {

	None = 0,

	ConstrainsSeekingForwardInPrimaryContent = 1,

	RequiresPlaybackAtPreferredRateForAdvancement = 4,

	DefaultPolicy = 0
}

/**
 * @since 26.0
 */
export const enum AVPlayerInterstitialEventSkippableEventState {

	NotSkippable = 0,

	NotYetEligible = 1,

	Eligible = 2,

	NoLongerEligible = 3
}

/**
 * @since 18.0
 */
export const enum AVPlayerInterstitialEventTimelineOccupancy {

	SinglePoint = 0,

	Fill = 1
}

/**
 * @since 4.0
 */
export class AVPlayerItem extends NSObject implements AVMetricEventStreamPublisher, NSCopying {

	static playerItemWithAsset(asset: AVAsset): AVPlayerItem;

	/**
	 * @since 7.0
	 */
	static playerItemWithAssetAutomaticallyLoadedAssetKeys(asset: AVAsset, automaticallyLoadedAssetKeys: NSArray<string> | string[] | null): AVPlayerItem;

	static playerItemWithURL(URL: NSURL): AVPlayerItem;

	/**
	 * @since 14.0
	 */
	allowedAudioSpatializationFormats: AVAudioSpatializationFormats;

	/**
	 * @since 14.0
	 */
	appliesPerFrameHDRDisplayMetadata: boolean;

	readonly asset: AVAsset;

	audioMix: AVAudioMix | null;

	/**
	 * @since 13.0
	 * @deprecated 18.0
	 */
	audioSpatializationAllowed: boolean;

	/**
	 * @since 7.0
	 */
	audioTimePitchAlgorithm: string;

	/**
	 * @since 15.0
	 */
	automaticallyHandlesInterstitialEvents: boolean;

	/**
	 * @since 7.0
	 */
	readonly automaticallyLoadedAssetKeys: NSArray<string>;

	/**
	 * @since 13.0
	 */
	automaticallyPreservesTimeOffsetFromLive: boolean;

	/**
	 * @since 5.0
	 */
	readonly canPlayFastForward: boolean;

	/**
	 * @since 5.0
	 */
	readonly canPlayFastReverse: boolean;

	/**
	 * @since 6.0
	 */
	readonly canPlayReverse: boolean;

	/**
	 * @since 6.0
	 */
	readonly canPlaySlowForward: boolean;

	/**
	 * @since 6.0
	 */
	readonly canPlaySlowReverse: boolean;

	/**
	 * @since 6.0
	 */
	readonly canStepBackward: boolean;

	/**
	 * @since 6.0
	 */
	readonly canStepForward: boolean;

	/**
	 * @since 9.0
	 */
	canUseNetworkResourcesForLiveStreamingWhilePaused: boolean;

	/**
	 * @since 13.0
	 */
	configuredTimeOffsetFromLive: CMTime;

	/**
	 * @since 9.0
	 */
	readonly currentMediaSelection: AVMediaSelection;

	/**
	 * @since 7.0
	 */
	readonly customVideoCompositor: AVVideoCompositing | null;

	/**
	 * @since 4.3
	 */
	readonly duration: CMTime;

	readonly error: NSError | null;

	forwardPlaybackEndTime: CMTime;

	/**
	 * @since 18.0
	 */
	readonly integratedTimeline: AVPlayerItemIntegratedTimeline;

	/**
	 * @since 26.4
	 */
	readonly interstitialEventIdentifier: string | null;

	readonly loadedTimeRanges: NSArray<NSValue>;

	/**
	 * @since 9.3
	 */
	readonly mediaDataCollectors: NSArray<AVPlayerItemMediaDataCollector>;

	/**
	 * @since 6.0
	 */
	readonly outputs: NSArray<AVPlayerItemOutput>;

	readonly playbackBufferEmpty: boolean;

	readonly playbackBufferFull: boolean;

	readonly playbackLikelyToKeepUp: boolean;

	/**
	 * @since 26.0
	 */
	preferredCustomMediaSelectionSchemes: NSArray<AVCustomMediaSelectionScheme>;

	/**
	 * @since 10.0
	 */
	preferredForwardBufferDuration: number;

	/**
	 * @since 11.0
	 */
	preferredMaximumResolution: CGSize;

	/**
	 * @since 15.0
	 */
	preferredMaximumResolutionForExpensiveNetworks: CGSize;

	/**
	 * @since 8.0
	 */
	preferredPeakBitRate: number;

	/**
	 * @since 15.0
	 */
	preferredPeakBitRateForExpensiveNetworks: number;

	readonly presentationSize: CGSize;

	/**
	 * @since 13.0
	 */
	readonly recommendedTimeOffsetFromLive: CMTime;

	reversePlaybackEndTime: CMTime;

	readonly seekableTimeRanges: NSArray<NSValue>;

	/**
	 * @since 6.0
	 */
	seekingWaitsForVideoCompositionRendering: boolean;

	/**
	 * @since 14.0
	 */
	startsOnFirstEligibleVariant: boolean;

	readonly status: AVPlayerItemStatus;

	/**
	 * @since 15.0
	 */
	readonly templatePlayerItem: AVPlayerItem | null;

	/**
	 * @since 6.0
	 */
	textStyleRules: NSArray<AVTextStyleRule> | null;

	/**
	 * @since 6.0
	 */
	readonly timebase: any | null;

	/**
	 * @since 4.0
	 * @deprecated 13.0
	 */
	readonly timedMetadata: NSArray<AVMetadataItem> | null;

	readonly tracks: NSArray<AVPlayerItemTrack>;

	/**
	 * @since 14.5
	 */
	variantPreferences: AVVariantPreferences;

	/**
	 * @since 11.0
	 */
	videoApertureMode: string;

	/**
	 * @since 4.0
	 */
	videoComposition: AVVideoComposition | null;

	constructor(o: { asset: AVAsset; });

	/**
	 * @since 7.0
	 */
	constructor(o: { asset: AVAsset; automaticallyLoadedAssetKeys: NSArray<string> | string[] | null; });

	constructor(o: { URL: NSURL; });

	constructor(args: interop.Args<{}, AVPlayerItem.Initializers>);

	/**
	 * @since 4.3
	 * @deprecated 27.0
	 */
	accessLog(): AVPlayerItemAccessLog | null;

	/**
	 * @since 9.3
	 */
	addMediaDataCollector(collector: AVPlayerItemMediaDataCollector): void;

	/**
	 * @since 6.0
	 */
	addOutput(output: AVPlayerItemOutput): void;

	/**
	 * @since 5.0
	 */
	cancelPendingSeeks(): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	currentDate(): Date | null;

	currentTime(): CMTime;

	/**
	 * @since 26.0
	 */
	effectiveMediaPresentationSettingsForMediaSelectionGroup(mediaSelectionGroup: AVMediaSelectionGroup): NSDictionary<AVMediaPresentationSelector, any>;

	/**
	 * @since 4.3
	 * @deprecated 27.0
	 */
	errorLog(): AVPlayerItemErrorLog | null;

	/**
	 * @since 27
	 */
	fetchAccessLogWithCompletionHandler(completionHandler: (p1: AVPlayerItemAccessLog | null) => void): void;

	/**
	 * @since 27
	 */
	fetchErrorLogWithCompletionHandler(completionHandler: (p1: AVPlayerItemErrorLog | null) => void): void;

	initWithAsset(asset: AVAsset): this;

	/**
	 * @since 7.0
	 */
	initWithAssetAutomaticallyLoadedAssetKeys(asset: AVAsset, automaticallyLoadedAssetKeys: NSArray<string> | string[] | null): this;

	initWithURL(URL: NSURL): this;

	/**
	 * @since 9.3
	 */
	removeMediaDataCollector(collector: AVPlayerItemMediaDataCollector): void;

	/**
	 * @since 6.0
	 */
	removeOutput(output: AVPlayerItemOutput): void;

	/**
	 * @since 4.0
	 * @deprecated 11.0
	 */
	seekToDate(date: Date): boolean;

	/**
	 * @since 6.0
	 */
	seekToDateCompletionHandler(date: Date, completionHandler: (p1: boolean) => void | null): boolean;

	/**
	 * @since 4.0
	 * @deprecated 11.0
	 */
	seekToTime(time: CMTime): void;

	/**
	 * @since 5.0
	 */
	seekToTimeCompletionHandler(time: CMTime, completionHandler: (p1: boolean) => void | null): void;

	/**
	 * @since 4.0
	 * @deprecated 11.0
	 */
	seekToTimeToleranceBeforeToleranceAfter(time: CMTime, toleranceBefore: CMTime, toleranceAfter: CMTime): void;

	/**
	 * @since 5.0
	 */
	seekToTimeToleranceBeforeToleranceAfterCompletionHandler(time: CMTime, toleranceBefore: CMTime, toleranceAfter: CMTime, completionHandler: (p1: boolean) => void | null): void;

	/**
	 * @since 7.0
	 */
	selectMediaOptionAutomaticallyInMediaSelectionGroup(mediaSelectionGroup: AVMediaSelectionGroup): void;

	/**
	 * @since 5.0
	 */
	selectMediaOptionInMediaSelectionGroup(mediaSelectionOption: AVMediaSelectionOption | null, mediaSelectionGroup: AVMediaSelectionGroup): void;

	/**
	 * @since 26.0
	 */
	selectMediaPresentationLanguageForMediaSelectionGroup(language: string, mediaSelectionGroup: AVMediaSelectionGroup): void;

	/**
	 * @since 26.0
	 */
	selectMediaPresentationSettingForMediaSelectionGroup(mediaPresentationSetting: AVMediaPresentationSetting, mediaSelectionGroup: AVMediaSelectionGroup): void;

	/**
	 * @since 27.0
	 */
	selectableMediaSelectionOptionsInMediaSelectionGroup(mediaSelectionGroup: AVMediaSelectionGroup): NSArray<AVMediaSelectionOption>;

	/**
	 * @since 5.0
	 * @deprecated 11.0
	 */
	selectedMediaOptionInMediaSelectionGroup(mediaSelectionGroup: AVMediaSelectionGroup): AVMediaSelectionOption | null;

	/**
	 * @since 26.0
	 */
	selectedMediaPresentationLanguageForMediaSelectionGroup(mediaSelectionGroup: AVMediaSelectionGroup): string | null;

	/**
	 * @since 26.0
	 */
	selectedMediaPresentationSettingsForMediaSelectionGroup(mediaSelectionGroup: AVMediaSelectionGroup): NSDictionary<AVMediaPresentationSelector, any>;

	stepByCount(stepCount: number): void;
}

export namespace AVPlayerItem {
	/** The initializer token objects AVPlayerItem answers to, for [interop.initializer.args]. */
	type Initializers = { asset: AVAsset; } | { asset: AVAsset; automaticallyLoadedAssetKeys: NSArray<string> | string[] | null; } | { URL: NSURL; };
}

/**
 * @since 4.3
 */
export class AVPlayerItemAccessLog extends NSObject implements NSCopying {

	readonly events: NSArray<AVPlayerItemAccessLogEvent>;

	readonly extendedLogDataStringEncoding: number;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	extendedLogData(): NSData | null;
}

export namespace AVPlayerItemAccessLog {
	/** The initializer token objects AVPlayerItemAccessLog answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.3
 */
export class AVPlayerItemAccessLogEvent extends NSObject implements NSCopying {

	readonly URI: string | null;

	/**
	 * @since 10.0
	 */
	readonly averageAudioBitrate: number;

	/**
	 * @since 10.0
	 */
	readonly averageVideoBitrate: number;

	/**
	 * @since 7.0
	 */
	readonly downloadOverdue: number;

	readonly durationWatched: number;

	/**
	 * @since 10.0
	 */
	readonly indicatedAverageBitrate: number;

	readonly indicatedBitrate: number;

	/**
	 * @since 7.0
	 */
	readonly mediaRequestsWWAN: number;

	readonly numberOfBytesTransferred: number;

	readonly numberOfDroppedVideoFrames: number;

	/**
	 * @since 6.0
	 */
	readonly numberOfMediaRequests: number;

	/**
	 * @since 4.3
	 * @deprecated 7.0
	 */
	readonly numberOfSegmentsDownloaded: number;

	readonly numberOfServerAddressChanges: number;

	readonly numberOfStalls: number;

	readonly observedBitrate: number;

	/**
	 * @since 7.0
	 */
	readonly observedBitrateStandardDeviation: number;

	/**
	 * @since 7.0
	 * @deprecated 15.0
	 */
	readonly observedMaxBitrate: number;

	/**
	 * @since 7.0
	 * @deprecated 15.0
	 */
	readonly observedMinBitrate: number;

	readonly playbackSessionID: string | null;

	readonly playbackStartDate: Date | null;

	readonly playbackStartOffset: number;

	/**
	 * @since 7.0
	 */
	readonly playbackType: string | null;

	readonly segmentsDownloadedDuration: number;

	readonly serverAddress: string | null;

	/**
	 * @since 7.0
	 */
	readonly startupTime: number;

	/**
	 * @since 7.0
	 */
	readonly switchBitrate: number;

	/**
	 * @since 7.0
	 */
	readonly transferDuration: number;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVPlayerItemAccessLogEvent {
	/** The initializer token objects AVPlayerItemAccessLogEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.0
 */
export var AVPlayerItemDidPlayToEndTimeNotification: string;

/**
 * @since 4.3
 */
export class AVPlayerItemErrorLog extends NSObject implements NSCopying {

	readonly events: NSArray<AVPlayerItemErrorLogEvent>;

	readonly extendedLogDataStringEncoding: number;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	extendedLogData(): NSData | null;
}

export namespace AVPlayerItemErrorLog {
	/** The initializer token objects AVPlayerItemErrorLog answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.3
 */
export class AVPlayerItemErrorLogEvent extends NSObject implements NSCopying {

	readonly URI: string | null;

	/**
	 * @since 17.5
	 */
	readonly allHTTPResponseHeaderFields: NSDictionary<string, string> | null;

	readonly date: Date | null;

	readonly errorComment: string | null;

	readonly errorDomain: string;

	readonly errorStatusCode: number;

	readonly playbackSessionID: string | null;

	readonly serverAddress: string | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVPlayerItemErrorLogEvent {
	/** The initializer token objects AVPlayerItemErrorLogEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.3
 */
export var AVPlayerItemFailedToPlayToEndTimeErrorKey: string;

/**
 * @since 4.3
 */
export var AVPlayerItemFailedToPlayToEndTimeNotification: string;

/**
 * @since 18.0
 */
export class AVPlayerItemIntegratedTimeline extends NSObject {

	readonly currentDate: Date | null;

	readonly currentSnapshot: AVPlayerItemIntegratedTimelineSnapshot;

	readonly currentTime: CMTime;

	addBoundaryTimeObserverForSegmentOffsetsIntoSegmentQueueUsingBlock(segment: AVPlayerItemSegment, offsetsIntoSegment: NSArray<any> | any[], queue: NSObject & OS_dispatch_queue | null, block: (p1: boolean) => void): AVPlayerItemIntegratedTimelineObserver;

	addPeriodicTimeObserverForIntervalQueueUsingBlock(interval: CMTime, queue: NSObject & OS_dispatch_queue | null, block: (p1: CMTime) => void): AVPlayerItemIntegratedTimelineObserver;

	removeTimeObserver(observer: AVPlayerItemIntegratedTimelineObserver): void;

	seekToDateCompletionHandler(date: Date, completionHandler: (p1: boolean) => void | null): void;

	seekToTimeToleranceBeforeToleranceAfterCompletionHandler(time: CMTime, toleranceBefore: CMTime, toleranceAfter: CMTime, completionHandler: (p1: boolean) => void | null): void;
}

export namespace AVPlayerItemIntegratedTimeline {
	/** The initializer token objects AVPlayerItemIntegratedTimeline answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export interface AVPlayerItemIntegratedTimelineObserver extends NSObjectProtocol {
}
export var AVPlayerItemIntegratedTimelineObserver: {

	prototype: AVPlayerItemIntegratedTimelineObserver;
};

/**
 * @since 18.0
 */
export class AVPlayerItemIntegratedTimelineSnapshot extends NSObject {

	readonly currentDate: Date | null;

	readonly currentSegment: AVPlayerItemSegment | null;

	readonly currentTime: CMTime;

	readonly duration: CMTime;

	readonly segments: NSArray<AVPlayerItemSegment>;

	mapTimeToSegmentAtSegmentOffset(time: CMTime, timeSegmentOut: interop.Pointer | interop.Reference<AVPlayerItemSegment> | ArrayBufferLike | ArrayBufferView | null, segmentOffsetOut: interop.Pointer | interop.Reference<CMTime> | ArrayBufferLike | ArrayBufferView): void;
}

export namespace AVPlayerItemIntegratedTimelineSnapshot {
	/** The initializer token objects AVPlayerItemIntegratedTimelineSnapshot answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 7.0
 */
export class AVPlayerItemLegibleOutput extends AVPlayerItemOutput {

	advanceIntervalForDelegateInvocation: number;

	readonly delegate: AVPlayerItemLegibleOutputPushDelegate | null;

	readonly delegateQueue: NSObject & OS_dispatch_queue | null;

	textStylingResolution: string;

	constructor(); // inherited from NSObject

	constructor(o: { mediaSubtypesForNativeRepresentation: NSArray<number> | number[]; });

	constructor(args: interop.Args<{}, AVPlayerItemLegibleOutput.Initializers>);

	initWithMediaSubtypesForNativeRepresentation(subtypes: NSArray<number> | number[]): this;

	setDelegateQueue(delegate: AVPlayerItemLegibleOutputPushDelegate | null, delegateQueue: NSObject & OS_dispatch_queue | null): void;
}

export namespace AVPlayerItemLegibleOutput {
	/** The initializer token objects AVPlayerItemLegibleOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { mediaSubtypesForNativeRepresentation: NSArray<number> | number[]; };
}

export interface AVPlayerItemLegibleOutputPushDelegate extends AVPlayerItemOutputPushDelegate {

	/**
	 * @since 7.0
	 */
	legibleOutputDidOutputAttributedStringsNativeSampleBuffersForItemTime?(output: AVPlayerItemLegibleOutput, strings: NSArray<NSAttributedString> | NSAttributedString[], nativeSamples: NSArray<any> | any[], itemTime: CMTime): void;
}
export var AVPlayerItemLegibleOutputPushDelegate: {

	prototype: AVPlayerItemLegibleOutputPushDelegate;
};

/**
 * @since 7.0
 */
export var AVPlayerItemLegibleOutputTextStylingResolutionDefault: string;

/**
 * @since 7.0
 */
export var AVPlayerItemLegibleOutputTextStylingResolutionSourceAndRulesOnly: string;

/**
 * @since 9.3
 */
export class AVPlayerItemMediaDataCollector extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVPlayerItemMediaDataCollector.Initializers>);
}

export namespace AVPlayerItemMediaDataCollector {
	/** The initializer token objects AVPlayerItemMediaDataCollector answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export var AVPlayerItemMediaSelectionDidChangeNotification: string;

/**
 * @since 9.3
 */
export class AVPlayerItemMetadataCollector extends AVPlayerItemMediaDataCollector {

	readonly delegate: AVPlayerItemMetadataCollectorPushDelegate | null;

	readonly delegateQueue: NSObject & OS_dispatch_queue | null;

	constructor(); // inherited from NSObject

	constructor(o: { identifiers: NSArray<string> | string[] | null; classifyingLabels: NSArray<string> | string[] | null; });

	constructor(args: interop.Args<{}, AVPlayerItemMetadataCollector.Initializers>);

	initWithIdentifiersClassifyingLabels(identifiers: NSArray<string> | string[] | null, classifyingLabels: NSArray<string> | string[] | null): this;

	setDelegateQueue(delegate: AVPlayerItemMetadataCollectorPushDelegate | null, delegateQueue: NSObject & OS_dispatch_queue | null): void;
}

export namespace AVPlayerItemMetadataCollector {
	/** The initializer token objects AVPlayerItemMetadataCollector answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { identifiers: NSArray<string> | string[] | null; classifyingLabels: NSArray<string> | string[] | null; };
}

export interface AVPlayerItemMetadataCollectorPushDelegate extends NSObjectProtocol {

	metadataCollectorDidCollectDateRangeMetadataGroupsIndexesOfNewGroupsIndexesOfModifiedGroups(metadataCollector: AVPlayerItemMetadataCollector, metadataGroups: NSArray<AVDateRangeMetadataGroup> | AVDateRangeMetadataGroup[], indexesOfNewGroups: NSIndexSet, indexesOfModifiedGroups: NSIndexSet): void;
}
export var AVPlayerItemMetadataCollectorPushDelegate: {

	prototype: AVPlayerItemMetadataCollectorPushDelegate;
};

/**
 * @since 8.0
 */
export class AVPlayerItemMetadataOutput extends AVPlayerItemOutput {

	advanceIntervalForDelegateInvocation: number;

	readonly delegate: AVPlayerItemMetadataOutputPushDelegate | null;

	readonly delegateQueue: NSObject & OS_dispatch_queue | null;

	constructor(); // inherited from NSObject

	constructor(o: { identifiers: NSArray<string> | string[] | null; });

	constructor(args: interop.Args<{}, AVPlayerItemMetadataOutput.Initializers>);

	initWithIdentifiers(identifiers: NSArray<string> | string[] | null): this;

	setDelegateQueue(delegate: AVPlayerItemMetadataOutputPushDelegate | null, delegateQueue: NSObject & OS_dispatch_queue | null): void;
}

export namespace AVPlayerItemMetadataOutput {
	/** The initializer token objects AVPlayerItemMetadataOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { identifiers: NSArray<string> | string[] | null; };
}

export interface AVPlayerItemMetadataOutputPushDelegate extends AVPlayerItemOutputPushDelegate {

	/**
	 * @since 8.0
	 */
	metadataOutputDidOutputTimedMetadataGroupsFromPlayerItemTrack?(output: AVPlayerItemMetadataOutput, groups: NSArray<AVTimedMetadataGroup> | AVTimedMetadataGroup[], track: AVPlayerItemTrack | null): void;
}
export var AVPlayerItemMetadataOutputPushDelegate: {

	prototype: AVPlayerItemMetadataOutputPushDelegate;
};

/**
 * @since 6.0
 */
export var AVPlayerItemNewAccessLogEntryNotification: string;

/**
 * @since 6.0
 */
export var AVPlayerItemNewErrorLogEntryNotification: string;

/**
 * @since 6.0
 */
export class AVPlayerItemOutput extends NSObject {

	/**
	 * @since 6.0
	 */
	suppressesPlayerRendering: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVPlayerItemOutput.Initializers>);

	itemTimeForHostTime(hostTimeInSeconds: number): CMTime;

	itemTimeForMachAbsoluteTime(machAbsoluteTime: number): CMTime;
}

export namespace AVPlayerItemOutput {
	/** The initializer token objects AVPlayerItemOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface AVPlayerItemOutputPullDelegate extends NSObjectProtocol {

	/**
	 * @since 6.0
	 */
	outputMediaDataWillChange?(sender: AVPlayerItemOutput): void;

	/**
	 * @since 6.0
	 */
	outputSequenceWasFlushed?(output: AVPlayerItemOutput): void;
}
export var AVPlayerItemOutputPullDelegate: {

	prototype: AVPlayerItemOutputPullDelegate;
};

export interface AVPlayerItemOutputPushDelegate extends NSObjectProtocol {

	outputSequenceWasFlushed?(output: AVPlayerItemOutput): void;
}
export var AVPlayerItemOutputPushDelegate: {

	prototype: AVPlayerItemOutputPushDelegate;
};

/**
 * @since 6.0
 */
export var AVPlayerItemPlaybackStalledNotification: string;

/**
 * @since 13.0
 */
export var AVPlayerItemRecommendedTimeOffsetFromLiveDidChangeNotification: string;

/**
 * @since 18.0
 */
export class AVPlayerItemRenderedLegibleOutput extends AVPlayerItemOutput {

	advanceIntervalForDelegateInvocation: number;

	readonly delegate: AVPlayerItemRenderedLegibleOutputPushDelegate | null;

	readonly delegateQueue: NSObject & OS_dispatch_queue | null;

	videoDisplaySize: CGSize;

	constructor(o: { videoDisplaySize: CGSize; });

	constructor(args: interop.Args<{}, AVPlayerItemRenderedLegibleOutput.Initializers>);

	initWithVideoDisplaySize(videoDisplaySize: CGSize): this;

	setDelegateQueue(delegate: AVPlayerItemRenderedLegibleOutputPushDelegate | null, delegateQueue: NSObject & OS_dispatch_queue | null): void;
}

export namespace AVPlayerItemRenderedLegibleOutput {
	/** The initializer token objects AVPlayerItemRenderedLegibleOutput answers to, for [interop.initializer.args]. */
	type Initializers = { videoDisplaySize: CGSize; };
}

/**
 * @since 18.0
 */
export interface AVPlayerItemRenderedLegibleOutputPushDelegate extends AVPlayerItemOutputPushDelegate {

	/**
	 * @since 18.0
	 */
	renderedLegibleOutputDidOutputRenderedCaptionImagesForItemTime?(output: AVPlayerItemRenderedLegibleOutput, captionImages: NSArray<AVRenderedCaptionImage> | AVRenderedCaptionImage[], itemTime: CMTime): void;
}
export var AVPlayerItemRenderedLegibleOutputPushDelegate: {

	prototype: AVPlayerItemRenderedLegibleOutputPushDelegate;
};

/**
 * @since 27
 */
export class AVPlayerItemSampleBufferOutput extends AVPlayerItemOutput {

	readonly delegate: AVPlayerItemSampleBufferOutputDelegate | null;

	readonly delegateQueue: NSObject & OS_dispatch_queue | null;

	constructor(); // inherited from NSObject

	constructor(o: { configuration: AVPlayerItemSampleBufferOutputConfiguration | null; });

	constructor(args: interop.Args<{}, AVPlayerItemSampleBufferOutput.Initializers>);

	copyNextSampleBuffer(): any | null;

	initWithConfiguration(configuration: AVPlayerItemSampleBufferOutputConfiguration | null): this;

	setDelegateQueue(delegate: AVPlayerItemSampleBufferOutputDelegate | null, delegateQueue: NSObject & OS_dispatch_queue | null): void;
}

export namespace AVPlayerItemSampleBufferOutput {
	/** The initializer token objects AVPlayerItemSampleBufferOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { configuration: AVPlayerItemSampleBufferOutputConfiguration | null; };
}

/**
 * @since 27
 */
export class AVPlayerItemSampleBufferOutputAudioConfiguration extends AVPlayerItemSampleBufferOutputConfiguration {

	requestedAudioFormat: any | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVPlayerItemSampleBufferOutputAudioConfiguration.Initializers>);
}

export namespace AVPlayerItemSampleBufferOutputAudioConfiguration {
	/** The initializer token objects AVPlayerItemSampleBufferOutputAudioConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 27
 */
export class AVPlayerItemSampleBufferOutputConfiguration extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVPlayerItemSampleBufferOutputConfiguration.Initializers>);
}

export namespace AVPlayerItemSampleBufferOutputConfiguration {
	/** The initializer token objects AVPlayerItemSampleBufferOutputConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 27
 */
export interface AVPlayerItemSampleBufferOutputDelegate extends NSObjectProtocol {

	outputMediaDataAvailable?(output: AVPlayerItemSampleBufferOutput): void;

	outputSequenceWasRestarted?(output: AVPlayerItemSampleBufferOutput): void;
}
export var AVPlayerItemSampleBufferOutputDelegate: {

	prototype: AVPlayerItemSampleBufferOutputDelegate;
};

/**
 * @since 18.0
 */
export class AVPlayerItemSegment extends NSObject {

	readonly interstitialEvent: AVPlayerInterstitialEvent | null;

	readonly loadedTimeRanges: NSArray<NSValue>;

	readonly segmentType: AVPlayerItemSegmentType;

	readonly startDate: Date | null;

	readonly timeMapping: CMTimeMapping;
}

export namespace AVPlayerItemSegment {
	/** The initializer token objects AVPlayerItemSegment answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export const enum AVPlayerItemSegmentType {

	Primary = 0,

	Interstitial = 1
}

export const enum AVPlayerItemStatus {

	Unknown = 0,

	ReadyToPlay = 1,

	Failed = 2
}

/**
 * @since 5.0
 */
export var AVPlayerItemTimeJumpedNotification: string;

/**
 * @since 15.0
 */
export var AVPlayerItemTimeJumpedOriginatingParticipantKey: string;

/**
 * @since 4.0
 */
export class AVPlayerItemTrack extends NSObject {

	readonly assetTrack: AVAssetTrack | null;

	/**
	 * @since 7.0
	 */
	readonly currentVideoFrameRate: number;

	enabled: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVPlayerItemTrack.Initializers>);
}

export namespace AVPlayerItemTrack {
	/** The initializer token objects AVPlayerItemTrack answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 6.0
 */
export class AVPlayerItemVideoOutput extends AVPlayerItemOutput {

	readonly delegate: AVPlayerItemOutputPullDelegate | null;

	readonly delegateQueue: NSObject & OS_dispatch_queue | null;

	constructor(); // inherited from NSObject

	/**
	 * @since 10.0
	 */
	constructor(o: { outputSettings: NSDictionary<string, any> | null; });

	constructor(o: { pixelBufferAttributes: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, AVPlayerItemVideoOutput.Initializers>);

	copyPixelBufferForItemTimeItemTimeForDisplay(itemTime: CMTime, outItemTimeForDisplay: interop.Pointer | interop.Reference<CMTime> | ArrayBufferLike | ArrayBufferView | null): any | null;

	hasNewPixelBufferForItemTime(itemTime: CMTime): boolean;

	/**
	 * @since 10.0
	 */
	initWithOutputSettings(outputSettings: NSDictionary<string, any> | null): this;

	initWithPixelBufferAttributes(pixelBufferAttributes: NSDictionary<string, any> | null): this;

	requestNotificationOfMediaDataChangeWithAdvanceInterval(interval: number): void;

	setDelegateQueue(delegate: AVPlayerItemOutputPullDelegate | null, delegateQueue: NSObject & OS_dispatch_queue | null): void;
}

export namespace AVPlayerItemVideoOutput {
	/** The initializer token objects AVPlayerItemVideoOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { outputSettings: NSDictionary<string, any> | null; } | { pixelBufferAttributes: NSDictionary<string, any> | null; };
}

/**
 * @since 4.0
 */
export class AVPlayerLayer extends CALayer {

	static layer(): AVPlayerLayer; // inherited from CALayer

	static playerLayerWithPlayer(player: AVPlayer | null): AVPlayerLayer;

	/**
	 * @since 9.0
	 */
	pixelBufferAttributes: NSDictionary<string, any> | null;

	player: AVPlayer | null;

	readonly readyForDisplay: boolean;

	videoGravity: string;

	/**
	 * @since 7.0
	 */
	readonly videoRect: CGRect;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { layer: any; }); // inherited from CALayer

	constructor(args: interop.Args<{}, AVPlayerLayer.Initializers>);

	/**
	 * @since 16.0
	 */
	copyDisplayedPixelBuffer(): any | null;

	/**
	 * @since 26.4
	 */
	setCaptionPreviewProfileIDPositionText(profileID: string, position: CGPoint, text: string | null): void;

	/**
	 * @since 26.4
	 */
	stopShowingCaptionPreview(): void;
}

export namespace AVPlayerLayer {
	/** The initializer token objects AVPlayerLayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { layer: any; };
}

/**
 * @since 10.0
 */
export class AVPlayerLooper extends NSObject {

	static playerLooperWithPlayerTemplateItem(player: AVQueuePlayer, itemToLoop: AVPlayerItem): AVPlayerLooper;

	static playerLooperWithPlayerTemplateItemTimeRange(player: AVQueuePlayer, itemToLoop: AVPlayerItem, loopRange: CMTimeRange): AVPlayerLooper;

	readonly error: NSError | null;

	readonly loopCount: number;

	readonly loopingPlayerItems: NSArray<AVPlayerItem>;

	readonly status: AVPlayerLooperStatus;

	constructor(o: { player: AVQueuePlayer; templateItem: AVPlayerItem; timeRange: CMTimeRange; });

	/**
	 * @since 17.0
	 */
	constructor(o: { player: AVQueuePlayer; templateItem: AVPlayerItem; timeRange: CMTimeRange; existingItemsOrdering: AVPlayerLooperItemOrdering; });

	constructor(args: interop.Args<{}, AVPlayerLooper.Initializers>);

	disableLooping(): void;

	initWithPlayerTemplateItemTimeRange(player: AVQueuePlayer, itemToLoop: AVPlayerItem, loopRange: CMTimeRange): this;

	/**
	 * @since 17.0
	 */
	initWithPlayerTemplateItemTimeRangeExistingItemsOrdering(player: AVQueuePlayer, itemToLoop: AVPlayerItem, loopRange: CMTimeRange, itemOrdering: AVPlayerLooperItemOrdering): this;
}

export namespace AVPlayerLooper {
	/** The initializer token objects AVPlayerLooper answers to, for [interop.initializer.args]. */
	type Initializers = { player: AVQueuePlayer; templateItem: AVPlayerItem; timeRange: CMTimeRange; } | { player: AVQueuePlayer; templateItem: AVPlayerItem; timeRange: CMTimeRange; existingItemsOrdering: AVPlayerLooperItemOrdering; };
}

/**
 * @since 17.0
 */
export const enum AVPlayerLooperItemOrdering {

	LoopingItemsPrecedeExistingItems = 0,

	LoopingItemsFollowExistingItems = 1
}

export const enum AVPlayerLooperStatus {

	Unknown = 0,

	Ready = 1,

	Failed = 2,

	Cancelled = 3
}

/**
 * @since 7.0
 */
export class AVPlayerMediaSelectionCriteria extends NSObject {

	readonly preferredLanguages: NSArray<string> | null;

	readonly preferredMediaCharacteristics: NSArray<string> | null;

	/**
	 * @since 12.0
	 */
	readonly principalMediaCharacteristics: NSArray<string> | null;

	constructor(); // inherited from NSObject

	constructor(o: { preferredLanguages: NSArray<string> | string[] | null; preferredMediaCharacteristics: NSArray<string> | string[] | null; });

	/**
	 * @since 12.0
	 */
	constructor(o: { principalMediaCharacteristics: NSArray<string> | string[] | null; preferredLanguages: NSArray<string> | string[] | null; preferredMediaCharacteristics: NSArray<string> | string[] | null; });

	constructor(args: interop.Args<{}, AVPlayerMediaSelectionCriteria.Initializers>);

	initWithPreferredLanguagesPreferredMediaCharacteristics(preferredLanguages: NSArray<string> | string[] | null, preferredMediaCharacteristics: NSArray<string> | string[] | null): this;

	/**
	 * @since 12.0
	 */
	initWithPrincipalMediaCharacteristicsPreferredLanguagesPreferredMediaCharacteristics(principalMediaCharacteristics: NSArray<string> | string[] | null, preferredLanguages: NSArray<string> | string[] | null, preferredMediaCharacteristics: NSArray<string> | string[] | null): this;
}

export namespace AVPlayerMediaSelectionCriteria {
	/** The initializer token objects AVPlayerMediaSelectionCriteria answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { preferredLanguages: NSArray<string> | string[] | null; preferredMediaCharacteristics: NSArray<string> | string[] | null; } | { principalMediaCharacteristics: NSArray<string> | string[] | null; preferredLanguages: NSArray<string> | string[] | null; preferredMediaCharacteristics: NSArray<string> | string[] | null; };
}

/**
 * @since 26.0
 */
export const enum AVPlayerNetworkResourcePriority {

	Default = 0,

	Low = 1,

	High = 2
}

/**
 * @since 15.0
 */
export class AVPlayerPlaybackCoordinator extends AVPlaybackCoordinator {

	delegate: AVPlayerPlaybackCoordinatorDelegate | null;

	/**
	 * @since 26.0
	 */
	readonly playbackCoordinationMedium: AVPlaybackCoordinationMedium | null;

	readonly player: AVPlayer | null;

	/**
	 * @since 26.0
	 */
	coordinateUsingCoordinationMediumError(coordinationMedium: AVPlaybackCoordinationMedium | null, error?: interop.Reference<NSError>): boolean;
}

export namespace AVPlayerPlaybackCoordinator {
	/** The initializer token objects AVPlayerPlaybackCoordinator answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export interface AVPlayerPlaybackCoordinatorDelegate extends NSObjectProtocol {

	playbackCoordinatorIdentifierForPlayerItem?(coordinator: AVPlayerPlaybackCoordinator, playerItem: AVPlayerItem): string;

	/**
	 * @since 15.4
	 */
	playbackCoordinatorInterstitialTimeRangesForPlayerItem?(coordinator: AVPlayerPlaybackCoordinator, playerItem: AVPlayerItem): NSArray<NSValue>;
}
export var AVPlayerPlaybackCoordinatorDelegate: {

	prototype: AVPlayerPlaybackCoordinatorDelegate;
};

/**
 * @since 15.0
 */
export var AVPlayerRateDidChangeNotification: string;

/**
 * @since 15.0
 */
export var AVPlayerRateDidChangeOriginatingParticipantKey: string;

/**
 * @since 15.0
 */
export var AVPlayerRateDidChangeReasonAppBackgrounded: string;

/**
 * @since 15.0
 */
export var AVPlayerRateDidChangeReasonAudioSessionInterrupted: string;

/**
 * @since 15.0
 */
export var AVPlayerRateDidChangeReasonKey: string;

/**
 * @since 26.4
 */
export var AVPlayerRateDidChangeReasonPlayheadReachedLiveEdge: string;

/**
 * @since 26.4
 */
export var AVPlayerRateDidChangeReasonReversePlaybackReachedStartOfSeekableRange: string;

/**
 * @since 15.0
 */
export var AVPlayerRateDidChangeReasonSetRateCalled: string;

/**
 * @since 15.0
 */
export var AVPlayerRateDidChangeReasonSetRateFailed: string;

export const enum AVPlayerStatus {

	Unknown = 0,

	ReadyToPlay = 1,

	Failed = 2
}

/**
 * @since 10.0
 */
export const enum AVPlayerTimeControlStatus {

	Paused = 0,

	WaitingToPlayAtSpecifiedRate = 1,

	Playing = 2
}

/**
 * @since 17.2
 */
export class AVPlayerVideoOutput extends NSObject {

	constructor(o: { specification: AVVideoOutputSpecification; });

	constructor(args: interop.Args<{}, AVPlayerVideoOutput.Initializers>);

	copyTaggedBufferGroupForHostTimePresentationTimeStampActiveConfiguration(hostTime: CMTime, presentationTimeStampOut: interop.Pointer | interop.Reference<CMTime> | ArrayBufferLike | ArrayBufferView | null, activeConfigurationOut: interop.Pointer | interop.Reference<AVPlayerVideoOutputConfiguration | null> | ArrayBufferLike | ArrayBufferView | null): any | null;

	initWithSpecification(specification: AVVideoOutputSpecification): this;
}

export namespace AVPlayerVideoOutput {
	/** The initializer token objects AVPlayerVideoOutput answers to, for [interop.initializer.args]. */
	type Initializers = { specification: AVVideoOutputSpecification; };
}

/**
 * @since 17.2
 */
export class AVPlayerVideoOutputConfiguration extends NSObject {

	readonly activationTime: CMTime;

	readonly dataChannelDescriptions: NSArray<any>;

	/**
	 * @since 18.0
	 */
	readonly preferredTransform: CGAffineTransform;

	readonly sourcePlayerItem: AVPlayerItem | null;
}

export namespace AVPlayerVideoOutputConfiguration {
	/** The initializer token objects AVPlayerVideoOutputConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export var AVPlayerWaitingDuringInterstitialEventReason: string;

/**
 * @since 15.0
 */
export var AVPlayerWaitingForCoordinatedPlaybackReason: string;

/**
 * @since 10.0
 */
export var AVPlayerWaitingToMinimizeStallsReason: string;

/**
 * @since 10.0
 */
export var AVPlayerWaitingWhileEvaluatingBufferingRateReason: string;

/**
 * @since 10.0
 */
export var AVPlayerWaitingWithNoItemToPlayReason: string;

/**
 * @since 12.0
 */
export class AVPortraitEffectsMatte extends NSObject {

	static portraitEffectsMatteFromDictionaryRepresentationError(imageSourceAuxDataInfoDictionary: NSDictionary<any, any>, error?: interop.Reference<NSError>): AVPortraitEffectsMatte;

	readonly mattingImage: any;

	readonly pixelFormatType: number;

	dictionaryRepresentationForAuxiliaryDataType(outAuxDataType: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): NSDictionary<any, any> | null;

	portraitEffectsMatteByApplyingExifOrientation(exifOrientation: CGImagePropertyOrientation): this;

	portraitEffectsMatteByReplacingPortraitEffectsMatteWithPixelBufferError(pixelBuffer: any, error?: interop.Reference<NSError>): this;
}

export namespace AVPortraitEffectsMatte {
	/** The initializer token objects AVPortraitEffectsMatte answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27.0
 */
export class AVProVideoStorage extends NSObject {

	readonly busyReasons: NSSet<string>;

	readonly initialCapacity: number;

	readonly remainingCapacity: number;

	static readonly sharedStorage: AVProVideoStorage | null;

	static readonly supported: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVProVideoStorage.Initializers>);

	openSettings(): void;

	replenishCapacityWithCompletionHandler(completionHandler: (p1: number, p2: NSError | null) => void | null): void;
}

export namespace AVProVideoStorage {
	/** The initializer token objects AVProVideoStorage answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 27.0
 */
export var AVProVideoStorageBusyReasonAdjustingCapacity: string;

/**
 * @since 27.0
 */
export var AVProVideoStorageBusyReasonCapturing: string;

/**
 * @since 27.0
 */
export var AVProVideoStorageBusyReasonReplenishing: string;

/**
 * @since 4.1
 */
export class AVQueuePlayer extends AVPlayer {

	static playerWithPlayerItem(item: AVPlayerItem | null): AVQueuePlayer; // inherited from AVPlayer

	static playerWithURL(URL: NSURL): AVQueuePlayer; // inherited from AVPlayer

	static queuePlayerWithItems(items: NSArray<AVPlayerItem> | AVPlayerItem[]): AVQueuePlayer;

	constructor(); // inherited from NSObject

	constructor(o: { items: NSArray<AVPlayerItem> | AVPlayerItem[]; });

	constructor(o: { playerItem: AVPlayerItem | null; }); // inherited from AVPlayer

	constructor(o: { URL: NSURL; }); // inherited from AVPlayer

	constructor(args: interop.Args<{}, AVQueuePlayer.Initializers>);

	advanceToNextItem(): void;

	canInsertItemAfterItem(item: AVPlayerItem, afterItem: AVPlayerItem | null): boolean;

	initWithItems(items: NSArray<AVPlayerItem> | AVPlayerItem[]): this;

	insertItemAfterItem(item: AVPlayerItem, afterItem: AVPlayerItem | null): void;

	items(): NSArray<AVPlayerItem>;

	removeAllItems(): void;

	removeItem(item: AVPlayerItem): void;
}

export namespace AVQueuePlayer {
	/** The initializer token objects AVQueuePlayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { items: NSArray<AVPlayerItem> | AVPlayerItem[]; } | { playerItem: AVPlayerItem | null; } | { URL: NSURL; };
}

/**
 * @since 11.0
 */
export interface AVQueuedSampleBufferRendering extends NSObjectProtocol {

	/**
	 * @since 14.5
	 */
	hasSufficientMediaDataForReliablePlaybackStart: boolean;

	/**
	 * @since 11.0
	 */
	readyForMoreMediaData: boolean;

	timebase: any;

	/**
	 * @since 11.0
	 */
	enqueueSampleBuffer(sampleBuffer: any): void;

	/**
	 * @since 11.0
	 */
	flush(): void;

	/**
	 * @since 11.0
	 */
	requestMediaDataWhenReadyOnQueueUsingBlock(queue: NSObject & OS_dispatch_queue, block: () => void): void;

	/**
	 * @since 11.0
	 */
	stopRequestingMediaData(): void;
}
export var AVQueuedSampleBufferRendering: {

	prototype: AVQueuedSampleBufferRendering;
};

/**
 * @since 8.0
 */
export const enum AVQueuedSampleBufferRenderingStatus {

	Unknown = 0,

	Rendering = 1,

	Failed = 2
}

/**
 * @since 18.0
 */
export class AVRenderedCaptionImage extends NSObject {

	readonly pixelBuffer: any;

	readonly position: CGPoint;
}

export namespace AVRenderedCaptionImage {
	/** The initializer token objects AVRenderedCaptionImage answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export class AVRouteDetector extends NSObject {

	/**
	 * @since 16.0
	 * @deprecated 27.0
	 */
	detectsCustomRoutes: boolean;

	readonly multipleRoutesDetected: boolean;

	routeDetectionEnabled: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVRouteDetector.Initializers>);
}

export namespace AVRouteDetector {
	/** The initializer token objects AVRouteDetector answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export var AVRouteDetectorMultipleRoutesDetectedDidChangeNotification: string;

/**
 * @since 14.5
 */
export function AVSampleBufferAttachContentKey(sbuf: any, contentKey: AVContentKey, outError: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 11.0
 */
export class AVSampleBufferAudioRenderer extends NSObject implements AVQueuedSampleBufferRendering {

	/**
	 * @since 15.0
	 */
	allowedAudioSpatializationFormats: AVAudioSpatializationFormats;

	audioTimePitchAlgorithm: string;

	/**
	 * @since 11.0
	 */
	readonly error: NSError | null;

	muted: boolean;

	/**
	 * @since 11.0
	 */
	readonly status: AVQueuedSampleBufferRenderingStatus;

	volume: number;

	/**
	 * @since 14.5
	 */
	readonly hasSufficientMediaDataForReliablePlaybackStart: boolean; // inherited from AVQueuedSampleBufferRendering

	/**
	 * @since 11.0
	 */
	readonly readyForMoreMediaData: boolean; // inherited from AVQueuedSampleBufferRendering

	readonly timebase: any; // inherited from AVQueuedSampleBufferRendering

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVSampleBufferAudioRenderer.Initializers>);

	/**
	 * @since 11.0
	 */
	enqueueSampleBuffer(sampleBuffer: any): void;

	/**
	 * @since 11.0
	 */
	flush(): void;

	/**
	 * @since 11.0
	 */
	flushFromSourceTimeCompletionHandler(time: CMTime, completionHandler: (p1: boolean) => void): void;

	/**
	 * @since 11.0
	 */
	requestMediaDataWhenReadyOnQueueUsingBlock(queue: NSObject & OS_dispatch_queue, block: () => void): void;

	/**
	 * @since 11.0
	 */
	stopRequestingMediaData(): void;
}

export namespace AVSampleBufferAudioRenderer {
	/** The initializer token objects AVSampleBufferAudioRenderer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export var AVSampleBufferAudioRendererFlushTimeKey: string;

/**
 * @since 15.0
 */
export var AVSampleBufferAudioRendererOutputConfigurationDidChangeNotification: string;

/**
 * @since 11.0
 */
export var AVSampleBufferAudioRendererWasFlushedAutomaticallyNotification: string;

/**
 * @since 8.0
 */
export class AVSampleBufferDisplayLayer extends CALayer implements AVQueuedSampleBufferRendering {

	static layer(): AVSampleBufferDisplayLayer; // inherited from CALayer

	controlTimebase: any | null;

	/**
	 * @since 8.0
	 * @deprecated 18.0
	 */
	readonly error: NSError | null;

	/**
	 * @since 14.5
	 */
	readonly outputObscuredDueToInsufficientExternalProtection: boolean;

	/**
	 * @since 13.0
	 */
	preventsCapture: boolean;

	/**
	 * @since 13.0
	 */
	preventsDisplaySleepDuringVideoPlayback: boolean;

	/**
	 * @since 17.4
	 */
	readonly readyForDisplay: boolean;

	/**
	 * @since 14.0
	 * @deprecated 18.0
	 */
	readonly requiresFlushToResumeDecoding: boolean;

	/**
	 * @since 17.0
	 */
	readonly sampleBufferRenderer: AVSampleBufferVideoRenderer;

	/**
	 * @since 8.0
	 * @deprecated 18.0
	 */
	readonly status: AVQueuedSampleBufferRenderingStatus;

	videoGravity: string;

	/**
	 * @since 14.5
	 */
	readonly hasSufficientMediaDataForReliablePlaybackStart: boolean; // inherited from AVQueuedSampleBufferRendering

	/**
	 * @since 11.0
	 */
	readonly readyForMoreMediaData: boolean; // inherited from AVQueuedSampleBufferRendering

	readonly timebase: any; // inherited from AVQueuedSampleBufferRendering

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { layer: any; }); // inherited from CALayer

	constructor(args: interop.Args<{}, AVSampleBufferDisplayLayer.Initializers>);

	/**
	 * @since 11.0
	 */
	enqueueSampleBuffer(sampleBuffer: any): void;

	/**
	 * @since 11.0
	 */
	flush(): void;

	/**
	 * @since 8.0
	 * @deprecated 18.0
	 */
	flushAndRemoveImage(): void;

	/**
	 * @since 11.0
	 */
	requestMediaDataWhenReadyOnQueueUsingBlock(queue: NSObject & OS_dispatch_queue, block: () => void): void;

	/**
	 * @since 11.0
	 */
	stopRequestingMediaData(): void;
}

export namespace AVSampleBufferDisplayLayer {
	/** The initializer token objects AVSampleBufferDisplayLayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { layer: any; };
}

/**
 * @since 8.0
 */
export var AVSampleBufferDisplayLayerFailedToDecodeNotification: string;

/**
 * @since 8.0
 */
export var AVSampleBufferDisplayLayerFailedToDecodeNotificationErrorKey: string;

/**
 * @since 14.5
 */
export var AVSampleBufferDisplayLayerOutputObscuredDueToInsufficientExternalProtectionDidChangeNotification: string;

/**
 * @since 17.4
 */
export var AVSampleBufferDisplayLayerReadyForDisplayDidChangeNotification: string;

/**
 * @since 14.0
 */
export var AVSampleBufferDisplayLayerRequiresFlushToResumeDecodingDidChangeNotification: string;

/**
 * @since 16.0
 */
export class AVSampleBufferGenerator extends NSObject {

	static notifyOfDataReadyForSampleBufferCompletionHandler(sbuf: any, completionHandler: (p1: boolean, p2: NSError | null) => void): void;

	constructor(o: { asset: AVAsset; timebase: any | null; });

	constructor(args: interop.Args<{}, AVSampleBufferGenerator.Initializers>);

	/**
	 * @since 16.0
	 */
	createSampleBufferForRequestAddingToBatchError(request: AVSampleBufferRequest, batch: AVSampleBufferGeneratorBatch, error?: interop.Reference<NSError>): any | null;

	/**
	 * @since 16.0
	 */
	createSampleBufferForRequestError(request: AVSampleBufferRequest, error?: interop.Reference<NSError>): any | null;

	initWithAssetTimebase(asset: AVAsset, timebase: any | null): this;

	/**
	 * @since 16.0
	 */
	makeBatch(): AVSampleBufferGeneratorBatch;
}

export namespace AVSampleBufferGenerator {
	/** The initializer token objects AVSampleBufferGenerator answers to, for [interop.initializer.args]. */
	type Initializers = { asset: AVAsset; timebase: any | null; };
}

/**
 * @since 16.0
 */
export class AVSampleBufferGeneratorBatch extends NSObject {

	cancel(): void;

	makeDataReadyWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;
}

export namespace AVSampleBufferGeneratorBatch {
	/** The initializer token objects AVSampleBufferGeneratorBatch answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export class AVSampleBufferRenderSynchronizer extends NSObject {

	/**
	 * @since 14.5
	 */
	delaysRateChangeUntilHasSufficientMediaData: boolean;

	rate: number;

	readonly renderers: NSArray<AVQueuedSampleBufferRendering>;

	readonly timebase: any;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVSampleBufferRenderSynchronizer.Initializers>);

	addBoundaryTimeObserverForTimesQueueUsingBlock(times: NSArray<NSValue> | NSValue[], queue: NSObject & OS_dispatch_queue | null, block: () => void): any;

	addPeriodicTimeObserverForIntervalQueueUsingBlock(interval: CMTime, queue: NSObject & OS_dispatch_queue | null, block: (p1: CMTime) => void): any;

	addRenderer(renderer: AVQueuedSampleBufferRendering): void;

	/**
	 * @since 12.0
	 */
	currentTime(): CMTime;

	removeRendererAtTimeCompletionHandler(renderer: AVQueuedSampleBufferRendering, time: CMTime, completionHandler: (p1: boolean) => void | null): void;

	removeTimeObserver(observer: any): void;

	setRateTime(rate: number, time: CMTime): void;

	/**
	 * @since 14.5
	 */
	setRateTimeAtHostTime(rate: number, time: CMTime, hostTime: CMTime): void;
}

export namespace AVSampleBufferRenderSynchronizer {
	/** The initializer token objects AVSampleBufferRenderSynchronizer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.0
 */
export var AVSampleBufferRenderSynchronizerRateDidChangeNotification: string;

/**
 * @since 16.0
 */
export class AVSampleBufferRequest extends NSObject {

	direction: AVSampleBufferRequestDirection;

	limitCursor: AVSampleCursor | null;

	maxSampleCount: number;

	mode: AVSampleBufferRequestMode;

	overrideTime: CMTime;

	preferredMinSampleCount: number;

	readonly startCursor: AVSampleCursor;

	constructor(o: { startCursor: AVSampleCursor; });

	constructor(args: interop.Args<{}, AVSampleBufferRequest.Initializers>);

	initWithStartCursor(startCursor: AVSampleCursor): this;
}

export namespace AVSampleBufferRequest {
	/** The initializer token objects AVSampleBufferRequest answers to, for [interop.initializer.args]. */
	type Initializers = { startCursor: AVSampleCursor; };
}

export const enum AVSampleBufferRequestDirection {

	Forward = 1,

	None = 0,

	Reverse = -1
}

export const enum AVSampleBufferRequestMode {

	Immediate = 0,

	Scheduled = 1,

	Opportunistic = 2
}

/**
 * @since 17.0
 */
export class AVSampleBufferVideoRenderer extends NSObject implements AVQueuedSampleBufferRendering {

	/**
	 * @since 17.0
	 */
	readonly error: NSError | null;

	/**
	 * @since 26.0
	 */
	readonly recommendedPixelBufferAttributes: NSDictionary<string, any>;

	/**
	 * @since 17.0
	 */
	readonly requiresFlushToResumeDecoding: boolean;

	/**
	 * @since 17.0
	 */
	readonly status: AVQueuedSampleBufferRenderingStatus;

	/**
	 * @since 14.5
	 */
	readonly hasSufficientMediaDataForReliablePlaybackStart: boolean; // inherited from AVQueuedSampleBufferRendering

	/**
	 * @since 11.0
	 */
	readonly readyForMoreMediaData: boolean; // inherited from AVQueuedSampleBufferRendering

	readonly timebase: any; // inherited from AVQueuedSampleBufferRendering

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVSampleBufferVideoRenderer.Initializers>);

	/**
	 * @since 17.4
	 */
	copyDisplayedPixelBuffer(): any | null;

	/**
	 * @since 11.0
	 */
	enqueueSampleBuffer(sampleBuffer: any): void;

	/**
	 * @since 17.4
	 */
	expectMinimumUpcomingSampleBufferPresentationTime(minimumUpcomingPresentationTime: CMTime): void;

	/**
	 * @since 17.4
	 */
	expectMonotonicallyIncreasingUpcomingSampleBufferPresentationTimes(): void;

	/**
	 * @since 11.0
	 */
	flush(): void;

	/**
	 * @since 17.0
	 */
	flushWithRemovalOfDisplayedImageCompletionHandler(removeDisplayedImage: boolean, handler: () => void | null): void;

	/**
	 * @since 17.4
	 */
	loadVideoPerformanceMetricsWithCompletionHandler(completionHandler: (p1: AVVideoPerformanceMetrics) => void): void;

	/**
	 * @since 11.0
	 */
	requestMediaDataWhenReadyOnQueueUsingBlock(queue: NSObject & OS_dispatch_queue, block: () => void): void;

	/**
	 * @since 17.4
	 */
	resetUpcomingSampleBufferPresentationTimeExpectations(): void;

	/**
	 * @since 11.0
	 */
	stopRequestingMediaData(): void;
}

export namespace AVSampleBufferVideoRenderer {
	/** The initializer token objects AVSampleBufferVideoRenderer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.0
 */
export var AVSampleBufferVideoRendererDidFailToDecodeNotification: string;

/**
 * @since 17.0
 */
export var AVSampleBufferVideoRendererDidFailToDecodeNotificationErrorKey: string;

/**
 * @since 17.0
 */
export var AVSampleBufferVideoRendererRequiresFlushToResumeDecodingDidChangeNotification: string;

/**
 * @since 27.0
 */
export var AVSampleBufferVideoRendererRequiresFlushToResumeDecodingDidChangeNotificationRequiresFlushKey: string;

/**
 * @since 16.0
 */
export class AVSampleCursor extends NSObject implements NSCopying {

	readonly currentChunkInfo: AVSampleCursorChunkInfo;

	readonly currentChunkStorageRange: AVSampleCursorStorageRange;

	readonly currentChunkStorageURL: NSURL | null;

	/**
	 * @since 16.0
	 */
	readonly currentSampleAudioDependencyInfo: AVSampleCursorAudioDependencyInfo;

	/**
	 * @since 16.0
	 */
	readonly currentSampleDependencyAttachments: NSDictionary<any, any> | null;

	readonly currentSampleDependencyInfo: AVSampleCursorDependencyInfo;

	readonly currentSampleDuration: CMTime;

	readonly currentSampleIndexInChunk: number;

	readonly currentSampleStorageRange: AVSampleCursorStorageRange;

	readonly currentSampleSyncInfo: AVSampleCursorSyncInfo;

	readonly decodeTimeStamp: CMTime;

	readonly presentationTimeStamp: CMTime;

	/**
	 * @since 16.0
	 */
	readonly samplesRequiredForDecoderRefresh: number;

	comparePositionInDecodeOrderWithPositionOfCursor(cursor: AVSampleCursor): NSComparisonResult;

	copyCurrentSampleFormatDescription(): any;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	samplesWithEarlierDecodeTimeStampsMayHaveLaterPresentationTimeStampsThanCursor(cursor: AVSampleCursor): boolean;

	samplesWithLaterDecodeTimeStampsMayHaveEarlierPresentationTimeStampsThanCursor(cursor: AVSampleCursor): boolean;

	stepByDecodeTimeWasPinned(deltaDecodeTime: CMTime, outWasPinned: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): CMTime;

	stepByPresentationTimeWasPinned(deltaPresentationTime: CMTime, outWasPinned: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): CMTime;

	stepInDecodeOrderByCount(stepCount: number): number;

	stepInPresentationOrderByCount(stepCount: number): number;
}

export namespace AVSampleCursor {
	/** The initializer token objects AVSampleCursor answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export interface AVSampleCursorAudioDependencyInfo {
	audioSampleIsIndependentlyDecodable: boolean;
	audioSamplePacketRefreshCount: number;
}
export var AVSampleCursorAudioDependencyInfo: interop.StructType<AVSampleCursorAudioDependencyInfo>;

export interface AVSampleCursorChunkInfo {
	chunkSampleCount: number;
	chunkHasUniformSampleSizes: boolean;
	chunkHasUniformSampleDurations: boolean;
	chunkHasUniformFormatDescriptions: boolean;
}
export var AVSampleCursorChunkInfo: interop.StructType<AVSampleCursorChunkInfo>;

export interface AVSampleCursorDependencyInfo {
	sampleIndicatesWhetherItHasDependentSamples: boolean;
	sampleHasDependentSamples: boolean;
	sampleIndicatesWhetherItDependsOnOthers: boolean;
	sampleDependsOnOthers: boolean;
	sampleIndicatesWhetherItHasRedundantCoding: boolean;
	sampleHasRedundantCoding: boolean;
}
export var AVSampleCursorDependencyInfo: interop.StructType<AVSampleCursorDependencyInfo>;

export interface AVSampleCursorStorageRange {
	offset: number;
	length: number;
}
export var AVSampleCursorStorageRange: interop.StructType<AVSampleCursorStorageRange>;

export interface AVSampleCursorSyncInfo {
	sampleIsFullSync: boolean;
	sampleIsPartialSync: boolean;
	sampleIsDroppable: boolean;
}
export var AVSampleCursorSyncInfo: interop.StructType<AVSampleCursorSyncInfo>;

/**
 * @since 13.0
 */
export class AVSemanticSegmentationMatte extends NSObject {

	static semanticSegmentationMatteFromImageSourceAuxiliaryDataTypeDictionaryRepresentationError(imageSourceAuxiliaryDataType: string, imageSourceAuxiliaryDataInfoDictionary: NSDictionary<any, any>, error?: interop.Reference<NSError>): AVSemanticSegmentationMatte;

	readonly matteType: string;

	readonly mattingImage: any;

	readonly pixelFormatType: number;

	dictionaryRepresentationForAuxiliaryDataType(outAuxDataType: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): NSDictionary<any, any> | null;

	semanticSegmentationMatteByApplyingExifOrientation(exifOrientation: CGImagePropertyOrientation): this;

	semanticSegmentationMatteByReplacingSemanticSegmentationMatteWithPixelBufferError(pixelBuffer: any, error?: interop.Reference<NSError>): this;
}

export namespace AVSemanticSegmentationMatte {
	/** The initializer token objects AVSemanticSegmentationMatte answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.1
 */
export var AVSemanticSegmentationMatteTypeGlasses: string;

/**
 * @since 13.0
 */
export var AVSemanticSegmentationMatteTypeHair: string;

/**
 * @since 13.0
 */
export var AVSemanticSegmentationMatteTypeSkin: string;

/**
 * @since 13.0
 */
export var AVSemanticSegmentationMatteTypeTeeth: string;

/**
 * @since 18.0
 */
export var AVSpatialCaptureDiscomfortReasonNotEnoughLight: string;

/**
 * @since 18.0
 */
export var AVSpatialCaptureDiscomfortReasonSubjectTooClose: string;

/**
 * @since 26.0
 */
export class AVSpatialVideoConfiguration extends NSObject {

	cameraCalibrationDataLensCollection: NSArray<NSDictionary<string, any>> | null;

	cameraSystemBaseline: number | null;

	disparityAdjustment: number | null;

	horizontalFieldOfView: number | null;

	constructor(); // inherited from NSObject

	constructor(o: { formatDescription: any; });

	constructor(args: interop.Args<{}, AVSpatialVideoConfiguration.Initializers>);

	initWithFormatDescription(formatDescription: any): this;
}

export namespace AVSpatialVideoConfiguration {
	/** The initializer token objects AVSpatialVideoConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { formatDescription: any; };
}

/**
 * @since 9.0
 */
export var AVStreamingKeyDeliveryContentKeyType: string;

/**
 * @since 9.0
 */
export var AVStreamingKeyDeliveryPersistentContentKeyType: string;

/**
 * @since 4.0
 */
export class AVSynchronizedLayer extends CALayer {

	static layer(): AVSynchronizedLayer; // inherited from CALayer

	static synchronizedLayerWithPlayerItem(playerItem: AVPlayerItem): AVSynchronizedLayer;

	playerItem: AVPlayerItem | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { layer: any; }); // inherited from CALayer

	constructor(args: interop.Args<{}, AVSynchronizedLayer.Initializers>);
}

export namespace AVSynchronizedLayer {
	/** The initializer token objects AVSynchronizedLayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { layer: any; };
}

/**
 * @since 6.0
 */
export class AVTextStyleRule extends NSObject implements NSCopying {

	static propertyListForTextStyleRules(textStyleRules: NSArray<AVTextStyleRule> | AVTextStyleRule[]): any;

	static textStyleRuleWithTextMarkupAttributes(textMarkupAttributes: NSDictionary<string, any>): AVTextStyleRule | null;

	static textStyleRuleWithTextMarkupAttributesTextSelector(textMarkupAttributes: NSDictionary<string, any>, textSelector: string | null): AVTextStyleRule | null;

	static textStyleRulesFromPropertyList(plist: any): NSArray<AVTextStyleRule> | null;

	readonly textMarkupAttributes: NSDictionary<string, any>;

	readonly textSelector: string | null;

	constructor(o: { textMarkupAttributes: NSDictionary<string, any>; });

	constructor(o: { textMarkupAttributes: NSDictionary<string, any>; textSelector: string | null; });

	constructor(args: interop.Args<{}, AVTextStyleRule.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithTextMarkupAttributes(textMarkupAttributes: NSDictionary<string, any>): this;

	initWithTextMarkupAttributesTextSelector(textMarkupAttributes: NSDictionary<string, any>, textSelector: string | null): this;
}

export namespace AVTextStyleRule {
	/** The initializer token objects AVTextStyleRule answers to, for [interop.initializer.args]. */
	type Initializers = { textMarkupAttributes: NSDictionary<string, any>; } | { textMarkupAttributes: NSDictionary<string, any>; textSelector: string | null; };
}

/**
 * @since 4.3
 */
export class AVTimedMetadataGroup extends AVMetadataGroup implements NSCopying, NSMutableCopying {

	readonly timeRange: CMTimeRange;

	constructor(); // inherited from NSObject

	constructor(o: { items: NSArray<AVMetadataItem> | AVMetadataItem[]; timeRange: CMTimeRange; });

	/**
	 * @since 8.0
	 */
	constructor(o: { sampleBuffer: any; });

	constructor(args: interop.Args<{}, AVTimedMetadataGroup.Initializers>);

	/**
	 * @since 8.0
	 */
	copyFormatDescription(): any | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithItemsTimeRange(items: NSArray<AVMetadataItem> | AVMetadataItem[], timeRange: CMTimeRange): this;

	/**
	 * @since 8.0
	 */
	initWithSampleBuffer(sampleBuffer: any): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVTimedMetadataGroup {
	/** The initializer token objects AVTimedMetadataGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { items: NSArray<AVMetadataItem> | AVMetadataItem[]; timeRange: CMTimeRange; } | { sampleBuffer: any; };
}

/**
 * @since 7.0
 */
export var AVTrackAssociationTypeAudioFallback: string;

/**
 * @since 7.0
 */
export var AVTrackAssociationTypeChapterList: string;

/**
 * @since 7.0
 */
export var AVTrackAssociationTypeForcedSubtitlesOnly: string;

/**
 * @since 8.0
 */
export var AVTrackAssociationTypeMetadataReferent: string;

/**
 * @since 26.0
 */
export var AVTrackAssociationTypeRenderMetadataSource: string;

/**
 * @since 7.0
 */
export var AVTrackAssociationTypeSelectionFollower: string;

/**
 * @since 7.0
 */
export var AVTrackAssociationTypeTimecode: string;

/**
 * @since 4.0
 */
export class AVURLAsset extends AVAsset implements AVContentKeyRecipient, NSItemProviderReading, NSItemProviderWriting {

	static URLAssetWithURLOptions(URL: NSURL, options: NSDictionary<string, any> | null): AVURLAsset;

	static assetWithURL(URL: NSURL): AVURLAsset; // inherited from AVAsset

	/**
	 * @since 5.0
	 */
	static audiovisualMIMETypes(): NSArray<string>;

	/**
	 * @since 5.0
	 * @deprecated 27.0
	 */
	static audiovisualTypes(): NSArray<string>;

	/**
	 * @since 5.0
	 */
	static isPlayableExtendedMIMEType(extendedMIMEType: string): boolean;

	static itemProviderVisibilityForRepresentationWithTypeIdentifier(typeIdentifier: string): NSItemProviderRepresentationVisibility;

	static objectWithItemProviderDataTypeIdentifierError(data: NSData, typeIdentifier: string, error?: interop.Reference<NSError>): AVURLAsset;

	readonly URL: NSURL;

	/**
	 * @since 10.0
	 */
	readonly assetCache: AVAssetCache | null;

	/**
	 * @since 16.0
	 */
	readonly httpSessionIdentifier: NSUUID;

	/**
	 * @since 6.0
	 */
	readonly resourceLoader: AVAssetResourceLoader;

	/**
	 * @since 15.0
	 */
	readonly variants: NSArray<AVAssetVariant>;

	/**
	 * @since 26.0
	 */
	static readonly audiovisualContentTypes: NSArray<UTType>;

	readonly mayRequireContentKeysForMediaDataProcessing: boolean; // inherited from AVContentKeyRecipient

	readonly writableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderWriting

	static readonly readableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderReading

	static readonly writableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderWriting

	constructor(o: { URL: NSURL; options: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, AVURLAsset.Initializers>);

	/**
	 * @since 4.0
	 * @deprecated 18.0
	 */
	compatibleTrackForCompositionTrack(compositionTrack: AVCompositionTrack): AVAssetTrack | null;

	/**
	 * @since 14.5
	 */
	contentKeySessionDidProvideContentKey(contentKeySession: AVContentKeySession, contentKey: AVContentKey): void;

	/**
	 * @since 15.0
	 */
	findCompatibleTrackForCompositionTrackCompletionHandler(compositionTrack: AVCompositionTrack, completionHandler: (p1: AVAssetTrack, p2: NSError | null) => void): void;

	initWithURLOptions(URL: NSURL, options: NSDictionary<string, any> | null): this;

	itemProviderVisibilityForRepresentationWithTypeIdentifier(typeIdentifier: string): NSItemProviderRepresentationVisibility;

	loadDataWithTypeIdentifierForItemProviderCompletionHandler(typeIdentifier: string, completionHandler: (p1: NSData | null, p2: NSError | null) => void): NSProgress | null;
}

export namespace AVURLAsset {
	/** The initializer token objects AVURLAsset answers to, for [interop.initializer.args]. */
	type Initializers = { URL: NSURL; options: NSDictionary<string, any> | null; };
}

/**
 * @since 10.0
 */
export var AVURLAssetAllowsCellularAccessKey: string;

/**
 * @since 13.0
 */
export var AVURLAssetAllowsConstrainedNetworkAccessKey: string;

/**
 * @since 13.0
 */
export var AVURLAssetAllowsExpensiveNetworkAccessKey: string;

/**
 * @since 8.0
 */
export var AVURLAssetHTTPCookiesKey: string;

/**
 * @since 16.0
 */
export var AVURLAssetHTTPUserAgentKey: string;

/**
 * @since 17.0
 */
export var AVURLAssetOverrideMIMETypeKey: string;

/**
 * @since 4.0
 */
export var AVURLAssetPreferPreciseDurationAndTimingKey: string;

/**
 * @since 16.0
 */
export var AVURLAssetPrimarySessionIdentifierKey: string;

/**
 * @since 5.0
 */
export var AVURLAssetReferenceRestrictionsKey: string;

/**
 * @since 26.0
 */
export var AVURLAssetShouldParseExternalSphericalTagsKey: string;

/**
 * @since 15.0
 */
export var AVURLAssetURLRequestAttributionKey: string;

/**
 * @since 14.5
 */
export const enum AVVariantPreferences {

	None = 0,

	ScalabilityToLosslessAudio = 1
}

/**
 * @since 7.0
 */
export var AVVideoAllowFrameReorderingKey: string;

/**
 * @since 10.0
 */
export var AVVideoAllowWideColorKey: string;

/**
 * @since 11.0
 */
export var AVVideoApertureModeCleanAperture: string;

/**
 * @since 11.0
 */
export var AVVideoApertureModeEncodedPixels: string;

/**
 * @since 11.0
 */
export var AVVideoApertureModeProductionAperture: string;

/**
 * @since 14.3
 */
export var AVVideoAppleProRAWBitDepthKey: string;

/**
 * @since 4.0
 */
export var AVVideoAverageBitRateKey: string;

/**
 * @since 7.0
 */
export var AVVideoAverageNonDroppableFrameRateKey: string;

/**
 * @since 4.0
 */
export var AVVideoCleanApertureHeightKey: string;

/**
 * @since 4.0
 */
export var AVVideoCleanApertureHorizontalOffsetKey: string;

/**
 * @since 4.0
 */
export var AVVideoCleanApertureKey: string;

/**
 * @since 4.0
 */
export var AVVideoCleanApertureVerticalOffsetKey: string;

/**
 * @since 4.0
 */
export var AVVideoCleanApertureWidthKey: string;

/**
 * @since 4.0
 * @deprecated 11.0
 */
export var AVVideoCodecH264: string;

/**
 * @since 11.0
 * @deprecated 11.0
 */
export var AVVideoCodecHEVC: string;

/**
 * @since 4.0
 * @deprecated 11.0
 */
export var AVVideoCodecJPEG: string;

/**
 * @since 4.0
 */
export var AVVideoCodecKey: string;

/**
 * @since 11.0
 */
export var AVVideoCodecTypeAppleProRes422: string;

/**
 * @since 13.0
 */
export var AVVideoCodecTypeAppleProRes422HQ: string;

/**
 * @since 13.0
 */
export var AVVideoCodecTypeAppleProRes422LT: string;

/**
 * @since 13.0
 */
export var AVVideoCodecTypeAppleProRes422Proxy: string;

/**
 * @since 11.0
 */
export var AVVideoCodecTypeAppleProRes4444: string;

/**
 * @since 18.0
 */
export var AVVideoCodecTypeAppleProRes4444XQ: string;

/**
 * @since 26.0
 */
export var AVVideoCodecTypeAppleProResRAW: string;

/**
 * @since 26.0
 */
export var AVVideoCodecTypeAppleProResRAWHQ: string;

/**
 * @since 11.0
 */
export var AVVideoCodecTypeH264: string;

/**
 * @since 11.0
 */
export var AVVideoCodecTypeHEVC: string;

/**
 * @since 13.0
 */
export var AVVideoCodecTypeHEVCWithAlpha: string;

/**
 * @since 11.0
 */
export var AVVideoCodecTypeJPEG: string;

/**
 * @since 18.0
 */
export var AVVideoCodecTypeJPEGXL: string;

/**
 * @since 10.0
 */
export var AVVideoColorPrimariesKey: string;

/**
 * @since 11.0
 */
export var AVVideoColorPrimaries_ITU_R_2020: string;

/**
 * @since 10.0
 */
export var AVVideoColorPrimaries_ITU_R_709_2: string;

/**
 * @since 10.0
 */
export var AVVideoColorPrimaries_P3_D65: string;

/**
 * @since 10.0
 */
export var AVVideoColorPrimaries_SMPTE_C: string;

/**
 * @since 10.0
 */
export var AVVideoColorPropertiesKey: string;

/**
 * @since 7.0
 */
export interface AVVideoCompositing extends NSObjectProtocol {

	/**
	 * @since 15.0
	 */
	canConformColorOfSourceFrames?: boolean;

	requiredPixelBufferAttributesForRenderContext: NSDictionary<string, any>;

	sourcePixelBufferAttributes: NSDictionary<string, any> | null;

	/**
	 * @since 14.0
	 */
	supportsHDRSourceFrames?: boolean;

	/**
	 * @since 26.0
	 */
	supportsSourceTaggedBuffers?: boolean;

	/**
	 * @since 10.0
	 */
	supportsWideColorSourceFrames?: boolean;

	/**
	 * @since 13.0
	 */
	anticipateRenderingUsingHint?(renderHint: AVVideoCompositionRenderHint): void;

	cancelAllPendingVideoCompositionRequests?(): void;

	/**
	 * @since 13.0
	 */
	prerollForRenderingUsingHint?(renderHint: AVVideoCompositionRenderHint): void;

	renderContextChanged(newRenderContext: AVVideoCompositionRenderContext): void;

	startVideoCompositionRequest(asyncVideoCompositionRequest: AVAsynchronousVideoCompositionRequest): void;
}
export var AVVideoCompositing: {

	prototype: AVVideoCompositing;
};

/**
 * @since 4.0
 */
export class AVVideoComposition extends NSObject implements NSCopying, NSMutableCopying {

	/**
	 * @since 9.0
	 * @deprecated 18.0
	 */
	static videoCompositionWithAssetApplyingCIFiltersWithHandler(asset: AVAsset, applier: (p1: AVAsynchronousCIImageFilteringRequest) => void): AVVideoComposition;

	/**
	 * @since 16.0
	 */
	static videoCompositionWithAssetApplyingCIFiltersWithHandlerCompletionHandler(asset: AVAsset, applier: (p1: AVAsynchronousCIImageFilteringRequest) => void, completionHandler: (p1: AVVideoComposition | null, p2: NSError | null) => void): void;

	/**
	 * @since 6.0
	 * @deprecated 18.0
	 */
	static videoCompositionWithPropertiesOfAsset(asset: AVAsset): AVVideoComposition;

	/**
	 * @since 16.0
	 */
	static videoCompositionWithPropertiesOfAssetCompletionHandler(asset: AVAsset, completionHandler: (p1: AVVideoComposition | null, p2: NSError | null) => void): void;

	readonly animationTool: AVVideoCompositionCoreAnimationTool | null;

	/**
	 * @since 10.0
	 */
	readonly colorPrimaries: string | null;

	/**
	 * @since 10.0
	 */
	readonly colorTransferFunction: string | null;

	/**
	 * @since 10.0
	 */
	readonly colorYCbCrMatrix: string | null;

	/**
	 * @since 7.0
	 */
	readonly customVideoCompositorClass: typeof NSObject | null;

	readonly frameDuration: CMTime;

	readonly instructions: NSArray<AVVideoCompositionInstructionProtocol>;

	/**
	 * @since 26.0
	 */
	readonly outputBufferDescription: NSArray<any> | null;

	/**
	 * @since 17.0
	 */
	readonly perFrameHDRDisplayMetadataPolicy: string;

	/**
	 * @since 4.0
	 */
	readonly renderScale: number;

	readonly renderSize: CGSize;

	/**
	 * @since 15.0
	 */
	readonly sourceSampleDataTrackIDs: NSArray<number>;

	/**
	 * @since 11.0
	 */
	readonly sourceTrackIDForFrameTiming: number;

	/**
	 * @since 26.0
	 */
	readonly spatialVideoConfigurations: NSArray<AVSpatialVideoConfiguration>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVVideoComposition.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 16.0
	 * @deprecated 18.0
	 */
	determineValidityForAssetTimeRangeValidationDelegateCompletionHandler(asset: AVAsset | null, timeRange: CMTimeRange, validationDelegate: AVVideoCompositionValidationHandling | null, completionHandler: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 5.0
	 * @deprecated 18.0
	 */
	isValidForAssetTimeRangeValidationDelegate(asset: AVAsset | null, timeRange: CMTimeRange, validationDelegate: AVVideoCompositionValidationHandling | null): boolean;

	/**
	 * @since 18.0
	 */
	isValidForTracksAssetDurationTimeRangeValidationDelegate(tracks: NSArray<AVAssetTrack> | AVAssetTrack[], duration: CMTime, timeRange: CMTimeRange, validationDelegate: AVVideoCompositionValidationHandling | null): boolean;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVVideoComposition {
	/** The initializer token objects AVVideoComposition answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export class AVVideoCompositionCoreAnimationTool extends NSObject {

	static videoCompositionCoreAnimationToolWithAdditionalLayerAsTrackID(layer: CALayer, trackID: number): AVVideoCompositionCoreAnimationTool;

	static videoCompositionCoreAnimationToolWithPostProcessingAsVideoLayerInLayer(videoLayer: CALayer, animationLayer: CALayer): AVVideoCompositionCoreAnimationTool;

	/**
	 * @since 7.0
	 */
	static videoCompositionCoreAnimationToolWithPostProcessingAsVideoLayersInLayer(videoLayers: NSArray<CALayer> | CALayer[], animationLayer: CALayer): AVVideoCompositionCoreAnimationTool;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVVideoCompositionCoreAnimationTool.Initializers>);
}

export namespace AVVideoCompositionCoreAnimationTool {
	/** The initializer token objects AVVideoCompositionCoreAnimationTool answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export class AVVideoCompositionInstruction extends NSObject implements AVVideoCompositionInstructionProtocol, NSCopying, NSMutableCopying, NSSecureCoding {

	readonly backgroundColor: any | null;

	readonly layerInstructions: NSArray<AVVideoCompositionLayerInstruction>;

	readonly containsTweening: boolean; // inherited from AVVideoCompositionInstructionProtocol

	readonly enablePostProcessing: boolean; // inherited from AVVideoCompositionInstructionProtocol

	readonly passthroughTrackID: number; // inherited from AVVideoCompositionInstructionProtocol

	/**
	 * @since 15.0
	 */
	readonly requiredSourceSampleDataTrackIDs: NSArray<number>; // inherited from AVVideoCompositionInstructionProtocol

	readonly requiredSourceTrackIDs: NSArray<NSValue> | null; // inherited from AVVideoCompositionInstructionProtocol

	readonly timeRange: CMTimeRange; // inherited from AVVideoCompositionInstructionProtocol

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVVideoCompositionInstruction.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVVideoCompositionInstruction {
	/** The initializer token objects AVVideoCompositionInstruction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 7.0
 */
export interface AVVideoCompositionInstructionProtocol extends NSObjectProtocol {

	containsTweening: boolean;

	enablePostProcessing: boolean;

	passthroughTrackID: number;

	/**
	 * @since 15.0
	 */
	requiredSourceSampleDataTrackIDs?: NSArray<number>;

	requiredSourceTrackIDs: NSArray<NSValue> | null;

	timeRange: CMTimeRange;
}
export var AVVideoCompositionInstructionProtocol: {

	prototype: AVVideoCompositionInstructionProtocol;
};

/**
 * @since 4.0
 */
export class AVVideoCompositionLayerInstruction extends NSObject implements NSCopying, NSMutableCopying, NSSecureCoding {

	readonly trackID: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AVVideoCompositionLayerInstruction.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 7.0
	 */
	getCropRectangleRampForTimeStartCropRectangleEndCropRectangleTimeRange(time: CMTime, startCropRectangle: interop.Pointer | interop.Reference<CGRect> | ArrayBufferLike | ArrayBufferView | null, endCropRectangle: interop.Pointer | interop.Reference<CGRect> | ArrayBufferLike | ArrayBufferView | null, timeRange: interop.Pointer | interop.Reference<CMTimeRange> | ArrayBufferLike | ArrayBufferView | null): boolean;

	getOpacityRampForTimeStartOpacityEndOpacityTimeRange(time: CMTime, startOpacity: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, endOpacity: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, timeRange: interop.Pointer | interop.Reference<CMTimeRange> | ArrayBufferLike | ArrayBufferView | null): boolean;

	getTransformRampForTimeStartTransformEndTransformTimeRange(time: CMTime, startTransform: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, endTransform: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, timeRange: interop.Pointer | interop.Reference<CMTimeRange> | ArrayBufferLike | ArrayBufferView | null): boolean;

	initWithCoder(coder: NSCoder): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AVVideoCompositionLayerInstruction {
	/** The initializer token objects AVVideoCompositionLayerInstruction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export var AVVideoCompositionPerFrameHDRDisplayMetadataPolicyGenerate: string;

/**
 * @since 17.0
 */
export var AVVideoCompositionPerFrameHDRDisplayMetadataPolicyPropagate: string;

/**
 * @since 7.0
 */
export class AVVideoCompositionRenderContext extends NSObject {

	readonly edgeWidths: AVEdgeWidths;

	readonly highQualityRendering: boolean;

	readonly pixelAspectRatio: AVPixelAspectRatio;

	readonly renderScale: number;

	readonly renderTransform: CGAffineTransform;

	readonly size: CGSize;

	readonly videoComposition: AVVideoComposition;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVVideoCompositionRenderContext.Initializers>);

	newPixelBuffer(): any | null;
}

export namespace AVVideoCompositionRenderContext {
	/** The initializer token objects AVVideoCompositionRenderContext answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class AVVideoCompositionRenderHint extends NSObject {

	readonly endCompositionTime: CMTime;

	readonly startCompositionTime: CMTime;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AVVideoCompositionRenderHint.Initializers>);
}

export namespace AVVideoCompositionRenderHint {
	/** The initializer token objects AVVideoCompositionRenderHint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 */
export interface AVVideoCompositionValidationHandling extends NSObjectProtocol {

	/**
	 * @since 5.0
	 */
	videoCompositionShouldContinueValidatingAfterFindingEmptyTimeRange?(videoComposition: AVVideoComposition, timeRange: CMTimeRange): boolean;

	/**
	 * @since 5.0
	 */
	videoCompositionShouldContinueValidatingAfterFindingInvalidTimeRangeInInstruction?(videoComposition: AVVideoComposition, videoCompositionInstruction: AVVideoCompositionInstructionProtocol): boolean;

	/**
	 * @since 5.0
	 */
	videoCompositionShouldContinueValidatingAfterFindingInvalidTrackIDInInstructionLayerInstructionAsset?(videoComposition: AVVideoComposition, videoCompositionInstruction: AVVideoCompositionInstructionProtocol, layerInstruction: AVVideoCompositionLayerInstruction, asset: AVAsset): boolean;

	/**
	 * @since 5.0
	 */
	videoCompositionShouldContinueValidatingAfterFindingInvalidValueForKey?(videoComposition: AVVideoComposition, key: string): boolean;
}
export var AVVideoCompositionValidationHandling: {

	prototype: AVVideoCompositionValidationHandling;
};

/**
 * @since 4.0
 */
export var AVVideoCompressionPropertiesKey: string;

/**
 * @since 17.0
 */
export var AVVideoDecompressionPropertiesKey: string;

/**
 * @since 7.0
 */
export var AVVideoExpectedSourceFrameRateKey: string;

/**
 * @since 7.0
 */
export var AVVideoH264EntropyModeCABAC: string;

/**
 * @since 7.0
 */
export var AVVideoH264EntropyModeCAVLC: string;

/**
 * @since 7.0
 */
export var AVVideoH264EntropyModeKey: string;

/**
 * @since 4.0
 */
export var AVVideoHeightKey: string;

/**
 * @since 27
 */
export var AVVideoLogTransferFunctionKey: string;

/**
 * @since 27
 */
export var AVVideoLogTransferFunction_AppleLog: string;

/**
 * @since 27
 */
export var AVVideoLogTransferFunction_AppleLog2: string;

/**
 * @since 7.0
 */
export var AVVideoMaxKeyFrameIntervalDurationKey: string;

/**
 * @since 4.0
 */
export var AVVideoMaxKeyFrameIntervalKey: string;

/**
 * @since 17.2
 */
export class AVVideoOutputSpecification extends NSObject implements NSCopying {

	/**
	 * @since 18.0
	 */
	defaultOutputSettings: NSDictionary<string, any> | null;

	/**
	 * @since 17.2
	 * @deprecated 27.0
	 */
	defaultPixelBufferAttributes: NSDictionary<string, any> | null;

	readonly preferredTagCollections: NSArray<any>;

	constructor(o: { tagCollections: NSArray<any> | any[]; });

	constructor(args: interop.Args<{}, AVVideoOutputSpecification.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithTagCollections(tagCollections: NSArray<any> | any[]): this;

	/**
	 * @since 17.2
	 * @deprecated 27.0
	 */
	setOutputPixelBufferAttributesForTagCollection(pixelBufferAttributes: NSDictionary<string, any> | null, tagCollection: any): void;

	/**
	 * @since 18.0
	 */
	setOutputSettingsForTagCollection(outputSettings: NSDictionary<string, any> | null, tagCollection: any): void;
}

export namespace AVVideoOutputSpecification {
	/** The initializer token objects AVVideoOutputSpecification answers to, for [interop.initializer.args]. */
	type Initializers = { tagCollections: NSArray<any> | any[]; };
}

/**
 * @since 17.4
 */
export class AVVideoPerformanceMetrics extends NSObject {

	readonly numberOfCorruptedFrames: number;

	readonly numberOfDroppedFrames: number;

	readonly numberOfFramesDisplayedUsingOptimizedCompositing: number;

	readonly totalAccumulatedFrameDelay: number;

	readonly totalNumberOfFrames: number;
}

export namespace AVVideoPerformanceMetrics {
	/** The initializer token objects AVVideoPerformanceMetrics answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.0
 */
export var AVVideoPixelAspectRatioHorizontalSpacingKey: string;

/**
 * @since 4.0
 */
export var AVVideoPixelAspectRatioKey: string;

/**
 * @since 4.0
 */
export var AVVideoPixelAspectRatioVerticalSpacingKey: string;

/**
 * @since 4.0
 */
export var AVVideoProfileLevelH264Baseline30: string;

/**
 * @since 4.0
 */
export var AVVideoProfileLevelH264Baseline31: string;

/**
 * @since 5.0
 */
export var AVVideoProfileLevelH264Baseline41: string;

/**
 * @since 7.0
 */
export var AVVideoProfileLevelH264BaselineAutoLevel: string;

/**
 * @since 6.0
 */
export var AVVideoProfileLevelH264High40: string;

/**
 * @since 6.0
 */
export var AVVideoProfileLevelH264High41: string;

/**
 * @since 7.0
 */
export var AVVideoProfileLevelH264HighAutoLevel: string;

/**
 * @since 4.0
 */
export var AVVideoProfileLevelH264Main30: string;

/**
 * @since 4.0
 */
export var AVVideoProfileLevelH264Main31: string;

/**
 * @since 5.0
 */
export var AVVideoProfileLevelH264Main32: string;

/**
 * @since 5.0
 */
export var AVVideoProfileLevelH264Main41: string;

/**
 * @since 7.0
 */
export var AVVideoProfileLevelH264MainAutoLevel: string;

/**
 * @since 4.0
 */
export var AVVideoProfileLevelKey: string;

/**
 * @since 5.0
 */
export var AVVideoQualityKey: string;

/**
 * @since 15.0
 */
export var AVVideoRangeHLG: string;

/**
 * @since 15.0
 */
export var AVVideoRangePQ: string;

/**
 * @since 15.0
 */
export var AVVideoRangeSDR: string;

/**
 * @since 5.0
 */
export var AVVideoScalingModeFit: string;

/**
 * @since 5.0
 */
export var AVVideoScalingModeKey: string;

/**
 * @since 5.0
 */
export var AVVideoScalingModeResize: string;

/**
 * @since 5.0
 */
export var AVVideoScalingModeResizeAspect: string;

/**
 * @since 5.0
 */
export var AVVideoScalingModeResizeAspectFill: string;

/**
 * @since 10.0
 */
export var AVVideoTransferFunctionKey: string;

/**
 * @since 18.0
 */
export var AVVideoTransferFunction_IEC_sRGB: string;

/**
 * @since 11.0
 */
export var AVVideoTransferFunction_ITU_R_2100_HLG: string;

/**
 * @since 10.0
 */
export var AVVideoTransferFunction_ITU_R_709_2: string;

/**
 * @since 16.0
 */
export var AVVideoTransferFunction_Linear: string;

/**
 * @since 11.0
 */
export var AVVideoTransferFunction_SMPTE_ST_2084_PQ: string;

/**
 * @since 4.0
 */
export var AVVideoWidthKey: string;

/**
 * @since 10.0
 */
export var AVVideoYCbCrMatrixKey: string;

/**
 * @since 11.0
 */
export var AVVideoYCbCrMatrix_ITU_R_2020: string;

/**
 * @since 10.0
 */
export var AVVideoYCbCrMatrix_ITU_R_601_4: string;

/**
 * @since 10.0
 */
export var AVVideoYCbCrMatrix_ITU_R_709_2: string;

/**
 * @since 17.2
 */
export class AVZoomRange extends NSObject {

	readonly maxZoomFactor: number;

	readonly minZoomFactor: number;

	containsZoomFactor(zoomFactor: number): boolean;
}

export namespace AVZoomRange {
	/** The initializer token objects AVZoomRange answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.2
 */
export function CMTagCollectionCreateWithVideoOutputPreset(allocator: any | null, preset: CMTagCollectionVideoOutputPreset, newCollectionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 17.2
 */
export const enum CMTagCollectionVideoOutputPreset {

	kCMTagCollectionVideoOutputPreset_Monoscopic = 0,

	kCMTagCollectionVideoOutputPreset_Stereoscopic = 1
}
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { CMTime, CMTimeMapping, CMTimeRange, CMVideoDimensions } from "ns:native/ios/CoreMedia";

export interface NSCoder {

	/**
	 * @since 4.0
	 */
	decodeCMTimeForKey(key: string): CMTime;

	/**
	 * @since 4.0
	 */
	decodeCMTimeMappingForKey(key: string): CMTimeMapping;

	/**
	 * @since 4.0
	 */
	decodeCMTimeRangeForKey(key: string): CMTimeRange;

	/**
	 * @since 4.0
	 */
	encodeCMTimeForKey(time: CMTime, key: string): void;

	/**
	 * @since 4.0
	 */
	encodeCMTimeMappingForKey(timeMapping: CMTimeMapping, key: string): void;

	/**
	 * @since 4.0
	 */
	encodeCMTimeRangeForKey(timeRange: CMTimeRange, key: string): void;
}

export interface NSValue {

	/**
	 * @since 4.0
	 */
	readonly CMTimeMappingValue: CMTimeMapping;

	/**
	 * @since 4.0
	 */
	readonly CMTimeRangeValue: CMTimeRange;

	/**
	 * @since 4.0
	 */
	readonly CMTimeValue: CMTime;

	/**
	 * @since 16.0
	 */
	readonly CMVideoDimensionsValue: CMVideoDimensions;
}

export namespace NSValue {

	/**
	 * @since 4.0
	 */
	function valueWithCMTime(time: CMTime): NSValue;

	/**
	 * @since 4.0
	 */
	function valueWithCMTimeMapping(timeMapping: CMTimeMapping): NSValue;

	/**
	 * @since 4.0
	 */
	function valueWithCMTimeRange(timeRange: CMTimeRange): NSValue;

	/**
	 * @since 16.0
	 */
	function valueWithCMVideoDimensions(dimensions: CMVideoDimensions): NSValue;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AVFoundation": typeof import("ns:native/ios/AVFoundation");
	}
}

/// <reference path="./ns!AVFoundation.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreImage.d.ts" />
/// <reference path="./ns!CoreLocation.d.ts" />
/// <reference path="./ns!CoreMedia.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ImageIO.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!UniformTypeIdentifiers.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!_LocationEssentials.d.ts" />
declare module "ns:native/ios/Photos" {
import type * as interop from "ns:interop";
import { AVAsset, AVAssetExportSession, AVAudioMix, AVPlayerItem } from "ns:native/ios/AVFoundation";
import { CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { CIImage } from "ns:native/ios/CoreImage";
import { CMTime } from "ns:native/ios/CoreMedia";
import { NSArray, NSCoder, NSCopying, NSData, NSDictionary, NSEnumerationOptions, NSError, NSFastEnumeration, NSIndexSet, NSItemProviderReading, NSPredicate, NSRange, NSSecureCoding, NSSet, NSSortDescriptor, NSURL, NSURLRequest } from "ns:native/ios/Foundation";
import { CGImagePropertyOrientation } from "ns:native/ios/ImageIO";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIImage, UIImageOrientation } from "ns:native/ios/UIKit";
import { UTType } from "ns:native/ios/UniformTypeIdentifiers";
import { CLLocation } from "ns:native/ios/_LocationEssentials";
export * from "ns:native/ios/AVFoundation";
export * from "ns:native/ios/CoreImage";
export * from "ns:native/ios/CoreLocation";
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
 * @since 14
 */
export const enum PHAccessLevel {

	AddOnly = 1,

	ReadWrite = 2
}

/**
 * @since 8
 */
export class PHAdjustmentData extends NSObject {

	/**
	 * @since 8
	 */
	readonly data: NSData;

	/**
	 * @since 8
	 */
	readonly formatIdentifier: string;

	/**
	 * @since 8
	 */
	readonly formatVersion: string;

	constructor(); // inherited from NSObject

	/**
	 * @since 8
	 */
	constructor(o: { formatIdentifier: string; formatVersion: string; data: NSData; });

	constructor(args: interop.Args<{}, PHAdjustmentData.Initializers>);

	/**
	 * @since 8
	 */
	initWithFormatIdentifierFormatVersionData(formatIdentifier: string, formatVersion: string, data: NSData): this;
}

export namespace PHAdjustmentData {
	/** The initializer token objects PHAdjustmentData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { formatIdentifier: string; formatVersion: string; data: NSData; };
}

/**
 * @since 8
 */
export class PHAsset extends PHObject {

	/**
	 * @since 8
	 */
	static fetchAssetsInAssetCollectionOptions(assetCollection: PHAssetCollection, options: PHFetchOptions | null): PHFetchResult<PHAsset>;

	/**
	 * @since 8
	 * @deprecated 11
	 */
	static fetchAssetsWithALAssetURLsOptions(assetURLs: NSArray<NSURL> | NSURL[], options: PHFetchOptions | null): PHFetchResult<PHAsset>;

	/**
	 * @since 8
	 */
	static fetchAssetsWithBurstIdentifierOptions(burstIdentifier: string, options: PHFetchOptions | null): PHFetchResult<PHAsset>;

	/**
	 * @since 8
	 */
	static fetchAssetsWithLocalIdentifiersOptions(identifiers: NSArray<string> | string[], options: PHFetchOptions | null): PHFetchResult<PHAsset>;

	/**
	 * @since 8
	 */
	static fetchAssetsWithMediaTypeOptions(mediaType: PHAssetMediaType, options: PHFetchOptions | null): PHFetchResult<PHAsset>;

	/**
	 * @since 8
	 */
	static fetchAssetsWithOptions(options: PHFetchOptions | null): PHFetchResult<PHAsset>;

	/**
	 * @since 8
	 */
	static fetchKeyAssetsInAssetCollectionOptions(assetCollection: PHAssetCollection, options: PHFetchOptions | null): PHFetchResult<PHAsset> | null;

	/**
	 * @since 26.0
	 */
	readonly addedDate: Date | null;

	/**
	 * @since 15
	 */
	readonly adjustmentFormatIdentifier: string | null;

	/**
	 * @since 18
	 */
	readonly adjustmentTimestamp: Date | null;

	/**
	 * @since 18
	 */
	readonly adjustmentsState: PHAssetAdjustmentsState;

	/**
	 * @since 8
	 */
	readonly burstIdentifier: string | null;

	/**
	 * @since 8
	 */
	readonly burstSelectionTypes: PHAssetBurstSelectionType;

	/**
	 * @since 26.0
	 */
	readonly contentType: UTType;

	/**
	 * @since 8
	 */
	readonly creationDate: Date | null;

	/**
	 * @since 8
	 */
	readonly duration: number;

	/**
	 * @since 27
	 */
	readonly extendedMetadata: PHAssetExtendedMetadata;

	/**
	 * @since 8
	 */
	readonly favorite: boolean;

	/**
	 * @since 15
	 */
	readonly hasAdjustments: boolean;

	/**
	 * @since 8
	 */
	readonly hidden: boolean;

	/**
	 * @since 8
	 */
	readonly location: CLLocation | null;

	/**
	 * @since 8
	 */
	readonly mediaSubtypes: PHAssetMediaSubtype;

	/**
	 * @since 8
	 */
	readonly mediaType: PHAssetMediaType;

	/**
	 * @since 8
	 */
	readonly modificationDate: Date | null;

	/**
	 * @since 27
	 */
	readonly originalResourceChoice: PHOriginalResourceChoice;

	/**
	 * @since 8
	 */
	readonly pixelHeight: number;

	/**
	 * @since 8
	 */
	readonly pixelWidth: number;

	/**
	 * @since 11
	 */
	readonly playbackStyle: PHAssetPlaybackStyle;

	/**
	 * @since 11
	 */
	readonly playbackVariation: PHAssetPlaybackVariation;

	/**
	 * @since 27
	 */
	readonly rating: PHAssetRating;

	/**
	 * @since 8
	 */
	readonly representsBurst: boolean;

	/**
	 * @since 9
	 */
	readonly sourceType: PHAssetSourceType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHAsset.Initializers>);

	/**
	 * @since 8
	 */
	canPerformEditOperation(editOperation: PHAssetEditOperation): boolean;

	/**
	 * @since 8
	 */
	cancelContentEditingInputRequest(requestID: number): void;

	/**
	 * @since 8
	 */
	requestContentEditingInputWithOptionsCompletionHandler(options: PHContentEditingInputRequestOptions | null, completionHandler: (p1: PHContentEditingInput | null, p2: NSDictionary<any, any>) => void): number;
}

export namespace PHAsset {
	/** The initializer token objects PHAsset answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18
 */
export const enum PHAssetAdjustmentsState {

	None = 0,

	UserAdjusted = 2,

	CameraAutoAdjusted = 3
}

/**
 * @since 8
 */
export const enum PHAssetBurstSelectionType {

	None = 0,

	AutoPick = 1,

	UserPick = 2
}

/**
 * @since 8
 */
export class PHAssetChangeRequest extends PHChangeRequest {

	/**
	 * @since 8
	 */
	static changeRequestForAsset(asset: PHAsset): PHAssetChangeRequest;

	/**
	 * @since 8
	 */
	static creationRequestForAssetFromImage(image: UIImage): PHAssetChangeRequest;

	/**
	 * @since 8
	 */
	static creationRequestForAssetFromImageAtFileURL(fileURL: NSURL): PHAssetChangeRequest;

	/**
	 * @since 8
	 */
	static creationRequestForAssetFromVideoAtFileURL(fileURL: NSURL): PHAssetChangeRequest;

	/**
	 * @since 8
	 */
	static deleteAssets(assets: NSFastEnumeration): void;

	/**
	 * @since 27
	 */
	caption: string | null;

	/**
	 * @since 8
	 */
	contentEditingOutput: PHContentEditingOutput | null;

	/**
	 * @since 8
	 */
	creationDate: Date | null;

	/**
	 * @since 8
	 */
	favorite: boolean;

	/**
	 * @since 8
	 */
	hidden: boolean;

	/**
	 * @since 8
	 */
	location: CLLocation | null;

	/**
	 * @since 8
	 */
	readonly placeholderForCreatedAsset: PHObjectPlaceholder | null;

	/**
	 * @since 27
	 */
	rating: PHAssetRating;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHAssetChangeRequest.Initializers>);

	/**
	 * @since 27
	 */
	addKeyword(keyword: string): void;

	/**
	 * @since 27
	 */
	removeKeyword(keyword: string): void;

	/**
	 * @since 8
	 */
	revertAssetContentToOriginal(): void;

	/**
	 * @since 27
	 */
	revertAssetContentToOriginalResourceChoice(choice: PHOriginalResourceChoice): void;

	/**
	 * @since 27
	 */
	setLivePhotoVideoPlaybackEnabled(enabled: boolean): void;
}

export namespace PHAssetChangeRequest {
	/** The initializer token objects PHAssetChangeRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8
 */
export class PHAssetCollection extends PHCollection {

	/**
	 * @since 8
	 */
	static fetchAssetCollectionsContainingAssetWithTypeOptions(asset: PHAsset, type: PHAssetCollectionType, options: PHFetchOptions | null): PHFetchResult<PHAssetCollection>;

	/**
	 * @since 8
	 * @deprecated 16
	 */
	static fetchAssetCollectionsWithALAssetGroupURLsOptions(assetGroupURLs: NSArray<NSURL> | NSURL[], options: PHFetchOptions | null): PHFetchResult<PHAssetCollection>;

	/**
	 * @since 8
	 */
	static fetchAssetCollectionsWithLocalIdentifiersOptions(identifiers: NSArray<string> | string[], options: PHFetchOptions | null): PHFetchResult<PHAssetCollection>;

	/**
	 * @since 8
	 */
	static fetchAssetCollectionsWithTypeSubtypeOptions(type: PHAssetCollectionType, subtype: PHAssetCollectionSubtype, options: PHFetchOptions | null): PHFetchResult<PHAssetCollection>;

	/**
	 * @since 8
	 * @deprecated 13
	 */
	static fetchMomentsInMomentListOptions(momentList: PHCollectionList, options: PHFetchOptions | null): PHFetchResult<PHAssetCollection>;

	/**
	 * @since 8
	 * @deprecated 13
	 */
	static fetchMomentsWithOptions(options: PHFetchOptions | null): PHFetchResult<PHAssetCollection>;

	/**
	 * @since 8
	 */
	static transientAssetCollectionWithAssetFetchResultTitle(fetchResult: PHFetchResult<PHAsset>, title: string | null): PHAssetCollection;

	/**
	 * @since 8
	 */
	static transientAssetCollectionWithAssetsTitle(assets: NSArray<PHAsset> | PHAsset[], title: string | null): PHAssetCollection;

	/**
	 * @since 8
	 */
	readonly approximateLocation: CLLocation | null;

	/**
	 * @since 8
	 */
	readonly assetCollectionSubtype: PHAssetCollectionSubtype;

	/**
	 * @since 8
	 */
	readonly assetCollectionType: PHAssetCollectionType;

	/**
	 * @since 8
	 */
	readonly endDate: Date | null;

	/**
	 * @since 8
	 */
	readonly estimatedAssetCount: number;

	/**
	 * @since 8
	 */
	readonly localizedLocationNames: NSArray<string>;

	/**
	 * @since 8
	 */
	readonly startDate: Date | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHAssetCollection.Initializers>);
}

export namespace PHAssetCollection {
	/** The initializer token objects PHAssetCollection answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8
 */
export class PHAssetCollectionChangeRequest extends PHChangeRequest {

	/**
	 * @since 8
	 */
	static changeRequestForAssetCollection(assetCollection: PHAssetCollection): PHAssetCollectionChangeRequest;

	/**
	 * @since 8
	 */
	static changeRequestForAssetCollectionAssets(assetCollection: PHAssetCollection, assets: PHFetchResult<PHAsset> | null): PHAssetCollectionChangeRequest;

	/**
	 * @since 8
	 */
	static creationRequestForAssetCollectionWithTitle(title: string): PHAssetCollectionChangeRequest;

	/**
	 * @since 8
	 */
	static deleteAssetCollections(assetCollections: NSFastEnumeration): void;

	/**
	 * @since 8
	 */
	readonly placeholderForCreatedAssetCollection: PHObjectPlaceholder;

	/**
	 * @since 8
	 */
	title: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHAssetCollectionChangeRequest.Initializers>);

	/**
	 * @since 8
	 */
	addAssets(assets: NSFastEnumeration): void;

	/**
	 * @since 8
	 */
	insertAssetsAtIndexes(assets: NSFastEnumeration, indexes: NSIndexSet): void;

	/**
	 * @since 8
	 */
	moveAssetsAtIndexesToIndex(fromIndexes: NSIndexSet, toIndex: number): void;

	/**
	 * @since 8
	 */
	removeAssets(assets: NSFastEnumeration): void;

	/**
	 * @since 8
	 */
	removeAssetsAtIndexes(indexes: NSIndexSet): void;

	/**
	 * @since 8
	 */
	replaceAssetsAtIndexesWithAssets(indexes: NSIndexSet, assets: NSFastEnumeration): void;
}

export namespace PHAssetCollectionChangeRequest {
	/** The initializer token objects PHAssetCollectionChangeRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8
 */
export const enum PHAssetCollectionSubtype {

	AlbumRegular = 2,

	AlbumSyncedEvent = 3,

	AlbumSyncedFaces = 4,

	AlbumSyncedAlbum = 5,

	AlbumImported = 6,

	AlbumMyPhotoStream = 100,

	AlbumCloudShared = 101,

	SmartAlbumGeneric = 200,

	SmartAlbumPanoramas = 201,

	SmartAlbumVideos = 202,

	SmartAlbumFavorites = 203,

	SmartAlbumTimelapses = 204,

	SmartAlbumAllHidden = 205,

	SmartAlbumRecentlyAdded = 206,

	SmartAlbumBursts = 207,

	SmartAlbumSlomoVideos = 208,

	SmartAlbumUserLibrary = 209,

	SmartAlbumSelfPortraits = 210,

	SmartAlbumScreenshots = 211,

	SmartAlbumDepthEffect = 212,

	SmartAlbumLivePhotos = 213,

	SmartAlbumAnimated = 214,

	SmartAlbumLongExposures = 215,

	SmartAlbumUnableToUpload = 216,

	SmartAlbumRAW = 217,

	SmartAlbumCinematic = 218,

	SmartAlbumSpatial = 219,

	SmartAlbumScreenRecordings = 220,

	Any = 9223372036854775807
}

/**
 * @since 8
 */
export const enum PHAssetCollectionType {

	Album = 1,

	SmartAlbum = 2,

	Moment = 3
}

/**
 * @since 9
 */
export class PHAssetCreationRequest extends PHAssetChangeRequest {

	/**
	 * @since 8
	 */
	static changeRequestForAsset(asset: PHAsset): PHAssetCreationRequest; // inherited from PHAssetChangeRequest

	/**
	 * @since 9
	 */
	static creationRequestForAsset(): PHAssetCreationRequest;

	/**
	 * @since 8
	 */
	static creationRequestForAssetFromImage(image: UIImage): PHAssetCreationRequest; // inherited from PHAssetChangeRequest

	/**
	 * @since 8
	 */
	static creationRequestForAssetFromImageAtFileURL(fileURL: NSURL): PHAssetCreationRequest; // inherited from PHAssetChangeRequest

	/**
	 * @since 8
	 */
	static creationRequestForAssetFromVideoAtFileURL(fileURL: NSURL): PHAssetCreationRequest; // inherited from PHAssetChangeRequest

	/**
	 * @since 9
	 */
	static supportsAssetResourceTypes(types: NSArray<number> | number[]): boolean;

	/**
	 * @since 27
	 */
	originalResourceChoice: PHOriginalResourceChoice;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHAssetCreationRequest.Initializers>);

	/**
	 * @since 9
	 */
	addResourceWithTypeDataOptions(type: PHAssetResourceType, data: NSData, options: PHAssetResourceCreationOptions | null): void;

	/**
	 * @since 9
	 */
	addResourceWithTypeFileURLOptions(type: PHAssetResourceType, fileURL: NSURL, options: PHAssetResourceCreationOptions | null): void;
}

export namespace PHAssetCreationRequest {
	/** The initializer token objects PHAssetCreationRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8
 */
export const enum PHAssetEditOperation {

	Delete = 1,

	Content = 2,

	Properties = 3
}

/**
 * @since 27
 */
export class PHAssetExtendedMetadata extends NSObject {

	readonly caption: string | null;

	readonly keywords: NSArray<string>;

	readonly originalFilename: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHAssetExtendedMetadata.Initializers>);
}

export namespace PHAssetExtendedMetadata {
	/** The initializer token objects PHAssetExtendedMetadata answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8
 */
export const enum PHAssetMediaSubtype {

	None = 0,

	PhotoPanorama = 1,

	PhotoHDR = 2,

	PhotoScreenshot = 4,

	PhotoLive = 8,

	PhotoDepthEffect = 16,

	PhotoAnimation = 64,

	SpatialMedia = 1024,

	VideoStreamed = 65536,

	VideoHighFrameRate = 131072,

	VideoTimelapse = 262144,

	VideoScreenRecording = 524288,

	VideoCinematic = 2097152
}

/**
 * @since 8
 */
export const enum PHAssetMediaType {

	Unknown = 0,

	Image = 1,

	Video = 2,

	Audio = 3
}

/**
 * @since 11
 */
export const enum PHAssetPlaybackStyle {

	Unsupported = 0,

	Image = 1,

	ImageAnimated = 2,

	LivePhoto = 3,

	Video = 4,

	VideoLooping = 5
}

/**
 * @since 11
 */
export const enum PHAssetPlaybackVariation {

	None = 0,

	Autoloop = 1,

	Mirror = 2,

	LongExposure = 3
}

/**
 * @since 27
 */
export const enum PHAssetRating {

	Unset = 0,

	One = 1,

	Two = 2,

	Three = 3,

	Four = 4,

	Five = 5
}

/**
 * @since 9
 */
export class PHAssetResource extends NSObject {

	/**
	 * @since 27
	 */
	static assetResourceForUploadJob(job: PHAssetResourceUploadJob): PHAssetResource | null;

	/**
	 * @since 9
	 */
	static assetResourcesForAsset(asset: PHAsset): NSArray<PHAssetResource>;

	/**
	 * @since 9.1
	 */
	static assetResourcesForLivePhoto(livePhoto: PHLivePhoto): NSArray<PHAssetResource>;

	/**
	 * @since 9
	 */
	readonly assetLocalIdentifier: string;

	/**
	 * @since 26.0
	 */
	readonly contentType: UTType;

	/**
	 * @since 27
	 */
	readonly dataSize: number | null;

	/**
	 * @since 27
	 */
	readonly filename: string | null;

	/**
	 * @since 9
	 * @deprecated 27
	 */
	readonly originalFilename: string;

	/**
	 * @since 16
	 */
	readonly pixelHeight: number;

	/**
	 * @since 16
	 */
	readonly pixelWidth: number;

	/**
	 * @since 9
	 */
	readonly type: PHAssetResourceType;

	/**
	 * @since 9
	 * @deprecated 100000
	 */
	readonly uniformTypeIdentifier: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHAssetResource.Initializers>);
}

export namespace PHAssetResource {
	/** The initializer token objects PHAssetResource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9
 */
export class PHAssetResourceCreationOptions extends NSObject implements NSCopying {

	/**
	 * @since 26.0
	 */
	contentType: UTType | null;

	/**
	 * @since 9
	 */
	originalFilename: string | null;

	/**
	 * @since 9
	 */
	shouldMoveFile: boolean;

	/**
	 * @since 9
	 * @deprecated 100000
	 */
	uniformTypeIdentifier: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHAssetResourceCreationOptions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace PHAssetResourceCreationOptions {
	/** The initializer token objects PHAssetResourceCreationOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9
 */
export class PHAssetResourceManager extends NSObject {

	/**
	 * @since 9
	 */
	static defaultManager(): PHAssetResourceManager;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHAssetResourceManager.Initializers>);

	/**
	 * @since 9
	 */
	cancelDataRequest(requestID: number): void;

	/**
	 * @since 9
	 */
	requestDataForAssetResourceOptionsDataReceivedHandlerCompletionHandler(resource: PHAssetResource, options: PHAssetResourceRequestOptions | null, handler: (p1: NSData) => void, completionHandler: (p1: NSError | null) => void): number;

	/**
	 * @since 9
	 */
	writeDataForAssetResourceToFileOptionsCompletionHandler(resource: PHAssetResource, fileURL: NSURL, options: PHAssetResourceRequestOptions | null, completionHandler: (p1: NSError | null) => void): void;
}

export namespace PHAssetResourceManager {
	/** The initializer token objects PHAssetResourceManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9
 */
export class PHAssetResourceRequestOptions extends NSObject implements NSCopying {

	/**
	 * @since 9
	 */
	networkAccessAllowed: boolean;

	/**
	 * @since 9
	 */
	progressHandler: (p1: number) => void | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHAssetResourceRequestOptions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace PHAssetResourceRequestOptions {
	/** The initializer token objects PHAssetResourceRequestOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9
 */
export const enum PHAssetResourceType {

	Photo = 1,

	Video = 2,

	Audio = 3,

	AlternatePhoto = 4,

	FullSizePhoto = 5,

	FullSizeVideo = 6,

	AdjustmentData = 7,

	AdjustmentBasePhoto = 8,

	PairedVideo = 9,

	FullSizePairedVideo = 10,

	AdjustmentBasePairedVideo = 11,

	AdjustmentBaseVideo = 12,

	PhotoProxy = 19
}

/**
 * @since 26.1
 */
export class PHAssetResourceUploadJob extends PHObject {

	static fetchJobsWithActionOptions(action: PHAssetResourceUploadJobAction, options: PHFetchOptions | null): PHFetchResult<PHAssetResourceUploadJob>;

	readonly destination: NSURLRequest;

	/**
	 * @since 26.4
	 */
	readonly error: NSError | null;

	/**
	 * @since 26.1
	 * @deprecated 100000
	 */
	readonly resource: PHAssetResource;

	/**
	 * @since 26.4
	 */
	readonly responseHeaderFields: NSDictionary<string, string> | null;

	readonly state: PHAssetResourceUploadJobState;

	readonly type: PHAssetResourceUploadJobType;

	static readonly jobLimit: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHAssetResourceUploadJob.Initializers>);
}

export namespace PHAssetResourceUploadJob {
	/** The initializer token objects PHAssetResourceUploadJob answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.1
 */
export const enum PHAssetResourceUploadJobAction {

	Acknowledge = 1,

	Retry = 2,

	Process = 3
}

/**
 * @since 26.1
 */
export class PHAssetResourceUploadJobChangeRequest extends PHChangeRequest {

	static changeRequestForUploadJob(job: PHAssetResourceUploadJob): PHAssetResourceUploadJobChangeRequest;

	/**
	 * @since 26.1
	 * @deprecated 26.4
	 */
	static createJobWithDestinationResource(destination: NSURLRequest, resource: PHAssetResource): void;

	/**
	 * @since 26.4
	 */
	static creationRequestForDownloadJobWithResource(resource: PHAssetResource): PHAssetResourceUploadJobChangeRequest;

	/**
	 * @since 26.4
	 */
	static creationRequestForJobWithDestinationResource(destination: NSURLRequest, resource: PHAssetResource): PHAssetResourceUploadJobChangeRequest;

	readonly placeholderForCreatedAssetResourceUploadJob: PHObjectPlaceholder | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHAssetResourceUploadJobChangeRequest.Initializers>);

	acknowledge(): void;

	/**
	 * @since 26.4
	 */
	cancel(): void;

	retryWithDestination(destination: NSURLRequest | null): void;
}

export namespace PHAssetResourceUploadJobChangeRequest {
	/** The initializer token objects PHAssetResourceUploadJobChangeRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 27.0
 */
export class PHAssetResourceUploadJobOptions extends NSObject implements NSCopying {

	preventsExpensiveNetworkAccess: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHAssetResourceUploadJobOptions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace PHAssetResourceUploadJobOptions {
	/** The initializer token objects PHAssetResourceUploadJobOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.1
 */
export const enum PHAssetResourceUploadJobState {

	Registered = 1,

	Pending = 2,

	Failed = 3,

	Succeeded = 4,

	Cancelled = 5
}

/**
 * @since 26.4
 */
export const enum PHAssetResourceUploadJobType {

	Upload = 0,

	DownloadOnly = 1
}

/**
 * @since 9
 */
export const enum PHAssetSourceType {

	None = 0,

	UserLibrary = 1,

	CloudShared = 2,

	iTunesSynced = 4
}

/**
 * @since 8
 */
export const enum PHAuthorizationStatus {

	NotDetermined = 0,

	Restricted = 1,

	Denied = 2,

	Authorized = 3,

	Limited = 4
}

/**
 * @since 8
 */
export class PHCachingImageManager extends PHImageManager {

	/**
	 * @since 8
	 * @deprecated 26.0
	 */
	allowsCachingHighQualityImages: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHCachingImageManager.Initializers>);

	/**
	 * @since 8
	 */
	startCachingImagesForAssetsTargetSizeContentModeOptions(assets: NSArray<PHAsset> | PHAsset[], targetSize: CGSize, contentMode: PHImageContentMode, options: PHImageRequestOptions | null): void;

	/**
	 * @since 8
	 */
	stopCachingImagesForAllAssets(): void;

	/**
	 * @since 8
	 */
	stopCachingImagesForAssetsTargetSizeContentModeOptions(assets: NSArray<PHAsset> | PHAsset[], targetSize: CGSize, contentMode: PHImageContentMode, options: PHImageRequestOptions | null): void;
}

export namespace PHCachingImageManager {
	/** The initializer token objects PHCachingImageManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8
 */
export class PHChange extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHChange.Initializers>);

	/**
	 * @since 8
	 */
	changeDetailsForFetchResult(object: PHFetchResult<any>): PHFetchResultChangeDetails<any> | null;

	/**
	 * @since 8
	 */
	changeDetailsForObject(object: PHObject): PHObjectChangeDetails<any> | null;
}

export namespace PHChange {
	/** The initializer token objects PHChange answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13
 */
export class PHChangeRequest extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHChangeRequest.Initializers>);
}

export namespace PHChangeRequest {
	/** The initializer token objects PHChangeRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15
 */
export class PHCloudIdentifier extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 18.2
	 */
	readonly archivalStringValue: string;

	/**
	 * @since 13
	 * @deprecated 27
	 */
	readonly stringValue: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	/**
	 * @since 18.2
	 */
	constructor(o: { archivalStringValue: string; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 13
	 * @deprecated 27
	 */
	constructor(o: { stringValue: string; });

	constructor(args: interop.Args<{}, PHCloudIdentifier.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 18.2
	 */
	initWithArchivalStringValue(archivalString: string): this;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 13
	 * @deprecated 27
	 */
	initWithStringValue(stringValue: string): this;
}

export namespace PHCloudIdentifier {
	/** The initializer token objects PHCloudIdentifier answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { archivalStringValue: string; } | { coder: NSCoder; } | { stringValue: string; };
}

/**
 * @since 15
 */
export class PHCloudIdentifierMapping extends NSObject {

	/**
	 * @since 15
	 */
	readonly cloudIdentifier: PHCloudIdentifier | null;

	/**
	 * @since 15
	 */
	readonly error: NSError | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHCloudIdentifierMapping.Initializers>);
}

export namespace PHCloudIdentifierMapping {
	/** The initializer token objects PHCloudIdentifierMapping answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8
 */
export class PHCollection extends PHObject {

	/**
	 * @since 8
	 */
	static fetchCollectionsInCollectionListOptions(collectionList: PHCollectionList, options: PHFetchOptions | null): PHFetchResult<PHCollection>;

	/**
	 * @since 8
	 */
	static fetchTopLevelUserCollectionsWithOptions(options: PHFetchOptions | null): PHFetchResult<PHCollection>;

	/**
	 * @since 8
	 */
	readonly canContainAssets: boolean;

	/**
	 * @since 8
	 */
	readonly canContainCollections: boolean;

	/**
	 * @since 8
	 */
	readonly localizedTitle: string | null;

	/**
	 * @since 26
	 */
	readonly modificationDate: Date | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHCollection.Initializers>);

	/**
	 * @since 8
	 */
	canPerformEditOperation(anOperation: PHCollectionEditOperation): boolean;
}

export namespace PHCollection {
	/** The initializer token objects PHCollection answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8
 */
export const enum PHCollectionEditOperation {

	DeleteContent = 1,

	RemoveContent = 2,

	AddContent = 3,

	CreateContent = 4,

	RearrangeContent = 5,

	Delete = 6,

	Rename = 7
}

/**
 * @since 8
 */
export class PHCollectionList extends PHCollection {

	/**
	 * @since 8
	 */
	static fetchCollectionListsContainingCollectionOptions(collection: PHCollection, options: PHFetchOptions | null): PHFetchResult<PHCollectionList>;

	/**
	 * @since 8
	 */
	static fetchCollectionListsWithLocalIdentifiersOptions(identifiers: NSArray<string> | string[], options: PHFetchOptions | null): PHFetchResult<PHCollectionList>;

	/**
	 * @since 8
	 */
	static fetchCollectionListsWithTypeSubtypeOptions(collectionListType: PHCollectionListType, subtype: PHCollectionListSubtype, options: PHFetchOptions | null): PHFetchResult<PHCollectionList>;

	/**
	 * @since 8
	 * @deprecated 13
	 */
	static fetchMomentListsWithSubtypeContainingMomentOptions(momentListSubtype: PHCollectionListSubtype, moment: PHAssetCollection, options: PHFetchOptions | null): PHFetchResult<PHCollectionList>;

	/**
	 * @since 8
	 * @deprecated 13
	 */
	static fetchMomentListsWithSubtypeOptions(momentListSubtype: PHCollectionListSubtype, options: PHFetchOptions | null): PHFetchResult<PHCollectionList>;

	/**
	 * @since 8
	 */
	static transientCollectionListWithCollectionsFetchResultTitle(fetchResult: PHFetchResult<PHCollection>, title: string | null): PHCollectionList;

	/**
	 * @since 8
	 */
	static transientCollectionListWithCollectionsTitle(collections: NSArray<PHCollection> | PHCollection[], title: string | null): PHCollectionList;

	/**
	 * @since 8
	 */
	readonly collectionListSubtype: PHCollectionListSubtype;

	/**
	 * @since 8
	 */
	readonly collectionListType: PHCollectionListType;

	/**
	 * @since 8
	 */
	readonly endDate: Date | null;

	/**
	 * @since 8
	 */
	readonly localizedLocationNames: NSArray<string>;

	/**
	 * @since 8
	 */
	readonly startDate: Date | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHCollectionList.Initializers>);
}

export namespace PHCollectionList {
	/** The initializer token objects PHCollectionList answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8
 */
export class PHCollectionListChangeRequest extends PHChangeRequest {

	/**
	 * @since 8
	 */
	static changeRequestForCollectionList(collectionList: PHCollectionList): PHCollectionListChangeRequest;

	/**
	 * @since 8
	 */
	static changeRequestForCollectionListChildCollections(collectionList: PHCollectionList, childCollections: PHFetchResult<PHCollection>): PHCollectionListChangeRequest;

	/**
	 * @since 14.2
	 */
	static changeRequestForTopLevelCollectionListUserCollections(childCollections: PHFetchResult<PHCollection>): PHCollectionListChangeRequest;

	/**
	 * @since 8
	 */
	static creationRequestForCollectionListWithTitle(title: string): PHCollectionListChangeRequest;

	/**
	 * @since 8
	 */
	static deleteCollectionLists(collectionLists: NSFastEnumeration): void;

	/**
	 * @since 8
	 */
	readonly placeholderForCreatedCollectionList: PHObjectPlaceholder;

	/**
	 * @since 8
	 */
	title: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHCollectionListChangeRequest.Initializers>);

	/**
	 * @since 8
	 */
	addChildCollections(collections: NSFastEnumeration): void;

	/**
	 * @since 8
	 */
	insertChildCollectionsAtIndexes(collections: NSFastEnumeration, indexes: NSIndexSet): void;

	/**
	 * @since 8
	 */
	moveChildCollectionsAtIndexesToIndex(indexes: NSIndexSet, toIndex: number): void;

	/**
	 * @since 8
	 */
	removeChildCollections(collections: NSFastEnumeration): void;

	/**
	 * @since 8
	 */
	removeChildCollectionsAtIndexes(indexes: NSIndexSet): void;

	/**
	 * @since 8
	 */
	replaceChildCollectionsAtIndexesWithChildCollections(indexes: NSIndexSet, collections: NSFastEnumeration): void;
}

export namespace PHCollectionListChangeRequest {
	/** The initializer token objects PHCollectionListChangeRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8
 */
export const enum PHCollectionListSubtype {

	MomentListCluster = 1,

	MomentListYear = 2,

	RegularFolder = 100,

	RootFolder = 101,

	SmartFolderEvents = 200,

	SmartFolderFaces = 201,

	Any = 9223372036854775807
}

/**
 * @since 8
 */
export const enum PHCollectionListType {

	MomentList = 1,

	Folder = 2,

	SmartFolder = 3
}

/**
 * @since 8
 */
export class PHContentEditingInput extends NSObject {

	/**
	 * @since 8
	 */
	readonly adjustmentData: PHAdjustmentData | null;

	/**
	 * @since 9
	 */
	readonly audiovisualAsset: AVAsset | null;

	/**
	 * @since 8
	 * @deprecated 9
	 */
	readonly avAsset: AVAsset | null;

	/**
	 * @since 26.0
	 */
	readonly contentType: UTType | null;

	/**
	 * @since 8
	 */
	readonly creationDate: Date | null;

	/**
	 * @since 8
	 */
	readonly displaySizeImage: UIImage | null;

	/**
	 * @since 8
	 */
	readonly fullSizeImageOrientation: number;

	/**
	 * @since 8
	 */
	readonly fullSizeImageURL: NSURL | null;

	/**
	 * @since 10
	 */
	readonly livePhoto: PHLivePhoto | null;

	/**
	 * @since 8
	 */
	readonly location: CLLocation | null;

	/**
	 * @since 8
	 */
	readonly mediaSubtypes: PHAssetMediaSubtype;

	/**
	 * @since 8
	 */
	readonly mediaType: PHAssetMediaType;

	/**
	 * @since 11
	 */
	readonly playbackStyle: PHAssetPlaybackStyle;

	/**
	 * @since 8
	 * @deprecated 100000
	 */
	readonly uniformTypeIdentifier: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHContentEditingInput.Initializers>);
}

export namespace PHContentEditingInput {
	/** The initializer token objects PHContentEditingInput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8
 */
export var PHContentEditingInputCancelledKey: string;

/**
 * @since 8
 */
export var PHContentEditingInputErrorKey: string;

/**
 * @since 8
 */
export class PHContentEditingInputRequestOptions extends NSObject {

	/**
	 * @since 8
	 */
	canHandleAdjustmentData: (p1: PHAdjustmentData) => boolean;

	/**
	 * @since 8
	 */
	networkAccessAllowed: boolean;

	/**
	 * @since 27
	 */
	originalResourceChoice: PHOriginalResourceChoice;

	/**
	 * @since 8
	 */
	progressHandler: (p1: number, p2: interop.Pointer | interop.Reference<boolean> | null) => void | null;

	/**
	 * @since 27
	 */
	skipsDisplaySizeImage: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHContentEditingInputRequestOptions.Initializers>);
}

export namespace PHContentEditingInputRequestOptions {
	/** The initializer token objects PHContentEditingInputRequestOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8
 */
export var PHContentEditingInputResultIsInCloudKey: string;

/**
 * @since 8
 */
export class PHContentEditingOutput extends NSObject {

	/**
	 * @since 8
	 */
	adjustmentData: PHAdjustmentData | null;

	/**
	 * @since 17
	 */
	readonly defaultRenderedContentType: UTType | null;

	/**
	 * @since 8
	 */
	readonly renderedContentURL: NSURL;

	/**
	 * @since 17
	 */
	readonly supportedRenderedContentTypes: NSArray<UTType>;

	constructor(); // inherited from NSObject

	/**
	 * @since 8
	 */
	constructor(o: { contentEditingInput: PHContentEditingInput; });

	/**
	 * @since 8
	 */
	constructor(o: { placeholderForCreatedAsset: PHObjectPlaceholder; });

	constructor(args: interop.Args<{}, PHContentEditingOutput.Initializers>);

	/**
	 * @since 8
	 */
	initWithContentEditingInput(contentEditingInput: PHContentEditingInput): this;

	/**
	 * @since 8
	 */
	initWithPlaceholderForCreatedAsset(placeholderForCreatedAsset: PHObjectPlaceholder): this;

	/**
	 * @since 17
	 */
	renderedContentURLForTypeError(type: UTType, error?: interop.Reference<NSError>): NSURL | null;
}

export namespace PHContentEditingOutput {
	/** The initializer token objects PHContentEditingOutput answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { contentEditingInput: PHContentEditingInput; } | { placeholderForCreatedAsset: PHObjectPlaceholder; };
}

/**
 * @since 8
 */
export class PHFetchOptions extends NSObject implements NSCopying {

	/**
	 * @since 9
	 */
	fetchLimit: number;

	/**
	 * @since 8
	 */
	includeAllBurstAssets: boolean;

	/**
	 * @since 9
	 */
	includeAssetSourceTypes: PHAssetSourceType;

	/**
	 * @since 8
	 */
	includeHiddenAssets: boolean;

	/**
	 * @since 8
	 */
	predicate: NSPredicate | null;

	/**
	 * @since 27
	 */
	prefetchAssetExtendedMetadata: boolean;

	/**
	 * @since 8
	 */
	sortDescriptors: NSArray<NSSortDescriptor> | null;

	/**
	 * @since 8
	 */
	wantsIncrementalChangeDetails: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHFetchOptions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace PHFetchOptions {
	/** The initializer token objects PHFetchOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8
 */
export class PHFetchResult<ObjectType> extends NSObject implements NSCopying, NSFastEnumeration {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ObjectType>(): PHFetchResult<ObjectType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ObjectType>(): PHFetchResult<ObjectType>; // inherited from NSObject

	/**
	 * @since 8
	 */
	readonly count: number;

	/**
	 * @since 8
	 */
	readonly firstObject: any | null;

	/**
	 * @since 8
	 */
	readonly lastObject: any | null;
	[index: number]: any;
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHFetchResult.Initializers<ObjectType>>);

	/**
	 * @since 8
	 */
	containsObject(anObject: any): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 8
	 */
	countOfAssetsWithMediaType(mediaType: PHAssetMediaType): number;

	/**
	 * @since 8
	 */
	enumerateObjectsAtIndexesOptionsUsingBlock(s: NSIndexSet, opts: NSEnumerationOptions, block: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 8
	 */
	enumerateObjectsUsingBlock(block: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 8
	 */
	enumerateObjectsWithOptionsUsingBlock(opts: NSEnumerationOptions, block: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 8
	 */
	indexOfObject(anObject: any): number;

	/**
	 * @since 8
	 */
	indexOfObjectInRange(anObject: any, range: NSRange): number;

	/**
	 * @since 8
	 */
	objectAtIndex(index: number): any;

	/**
	 * @since 8
	 */
	objectAtIndexedSubscript(idx: number): any;

	/**
	 * @since 8
	 */
	objectsAtIndexes(indexes: NSIndexSet): NSArray<any>;
}

export namespace PHFetchResult {
	/** The initializer token objects PHFetchResult answers to, for [interop.initializer.args]. */
	type Initializers<ObjectType> = Record<string, never>;
}

/**
 * @since 8
 */
export class PHFetchResultChangeDetails<ObjectType> extends NSObject {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ObjectType>(): PHFetchResultChangeDetails<ObjectType>; // inherited from NSObject

	/**
	 * @since 8
	 */
	static changeDetailsFromFetchResultToFetchResultChangedObjects<ObjectType>(fromResult: PHFetchResult<PHObject>, toResult: PHFetchResult<PHObject>, changedObjects: NSArray<PHObject> | PHObject[]): PHFetchResultChangeDetails<ObjectType>;

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ObjectType>(): PHFetchResultChangeDetails<ObjectType>; // inherited from NSObject

	/**
	 * @since 8
	 */
	readonly changedIndexes: NSIndexSet | null;

	/**
	 * @since 8
	 */
	readonly changedObjects: NSArray<PHObject>;

	/**
	 * @since 8
	 */
	readonly fetchResultAfterChanges: PHFetchResult<PHObject>;

	/**
	 * @since 8
	 */
	readonly fetchResultBeforeChanges: PHFetchResult<PHObject>;

	/**
	 * @since 8
	 */
	readonly hasIncrementalChanges: boolean;

	/**
	 * @since 8
	 */
	readonly hasMoves: boolean;

	/**
	 * @since 8
	 */
	readonly insertedIndexes: NSIndexSet | null;

	/**
	 * @since 8
	 */
	readonly insertedObjects: NSArray<PHObject>;

	/**
	 * @since 8
	 */
	readonly removedIndexes: NSIndexSet | null;

	/**
	 * @since 8
	 */
	readonly removedObjects: NSArray<PHObject>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHFetchResultChangeDetails.Initializers<ObjectType>>);

	/**
	 * @since 8
	 */
	enumerateMovesWithBlock(handler: (p1: number, p2: number) => void): void;
}

export namespace PHFetchResultChangeDetails {
	/** The initializer token objects PHFetchResultChangeDetails answers to, for [interop.initializer.args]. */
	type Initializers<ObjectType> = Record<string, never>;
}

/**
 * @since 8
 */
export var PHImageCancelledKey: string;

/**
 * @since 8
 */
export const enum PHImageContentMode {

	AspectFit = 0,

	AspectFill = 1,

	Default = 0
}

/**
 * @since 8
 */
export var PHImageErrorKey: string;

/**
 * @since 8
 */
export class PHImageManager extends NSObject {

	/**
	 * @since 8
	 */
	static defaultManager(): PHImageManager;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHImageManager.Initializers>);

	/**
	 * @since 8
	 */
	cancelImageRequest(requestID: number): void;

	/**
	 * @since 8
	 */
	requestAVAssetForVideoOptionsResultHandler(asset: PHAsset, options: PHVideoRequestOptions | null, resultHandler: (p1: AVAsset | null, p2: AVAudioMix | null, p3: NSDictionary<any, any> | null) => void): number;

	/**
	 * @since 8
	 */
	requestExportSessionForVideoOptionsExportPresetResultHandler(asset: PHAsset, options: PHVideoRequestOptions | null, exportPreset: string, resultHandler: (p1: AVAssetExportSession | null, p2: NSDictionary<any, any> | null) => void): number;

	/**
	 * @since 13
	 */
	requestImageDataAndOrientationForAssetOptionsResultHandler(asset: PHAsset, options: PHImageRequestOptions | null, resultHandler: (p1: NSData | null, p2: string | null, p3: CGImagePropertyOrientation, p4: NSDictionary<any, any> | null) => void): number;

	/**
	 * @since 8
	 * @deprecated 13
	 */
	requestImageDataForAssetOptionsResultHandler(asset: PHAsset, options: PHImageRequestOptions | null, resultHandler: (p1: NSData | null, p2: string | null, p3: UIImageOrientation, p4: NSDictionary<any, any> | null) => void): number;

	/**
	 * @since 8
	 */
	requestImageForAssetTargetSizeContentModeOptionsResultHandler(asset: PHAsset, targetSize: CGSize, contentMode: PHImageContentMode, options: PHImageRequestOptions | null, resultHandler: (p1: UIImage | null, p2: NSDictionary<any, any> | null) => void): number;

	/**
	 * @since 9.1
	 */
	requestLivePhotoForAssetTargetSizeContentModeOptionsResultHandler(asset: PHAsset, targetSize: CGSize, contentMode: PHImageContentMode, options: PHLivePhotoRequestOptions | null, resultHandler: (p1: PHLivePhoto | null, p2: NSDictionary<any, any> | null) => void): number;

	/**
	 * @since 8
	 */
	requestPlayerItemForVideoOptionsResultHandler(asset: PHAsset, options: PHVideoRequestOptions | null, resultHandler: (p1: AVPlayerItem | null, p2: NSDictionary<any, any> | null) => void): number;
}

export namespace PHImageManager {
	/** The initializer token objects PHImageManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8
 */
export var PHImageManagerMaximumSize: CGSize;

/**
 * @since 8
 */
export class PHImageRequestOptions extends NSObject implements NSCopying {

	/**
	 * @since 17
	 */
	allowSecondaryDegradedImage: boolean;

	/**
	 * @since 8
	 */
	deliveryMode: PHImageRequestOptionsDeliveryMode;

	/**
	 * @since 8
	 */
	networkAccessAllowed: boolean;

	/**
	 * @since 8
	 */
	normalizedCropRect: CGRect;

	/**
	 * @since 17
	 */
	preferHDR: boolean;

	/**
	 * @since 8
	 */
	progressHandler: (p1: number, p2: NSError | null, p3: interop.Pointer | interop.Reference<boolean> | null, p4: NSDictionary<any, any> | null) => void | null;

	/**
	 * @since 8
	 */
	resizeMode: PHImageRequestOptionsResizeMode;

	/**
	 * @since 8
	 */
	synchronous: boolean;

	/**
	 * @since 17
	 */
	targetHDRHeadroom: number;

	/**
	 * @since 8
	 */
	version: PHImageRequestOptionsVersion;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHImageRequestOptions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace PHImageRequestOptions {
	/** The initializer token objects PHImageRequestOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8
 */
export const enum PHImageRequestOptionsDeliveryMode {

	Opportunistic = 0,

	HighQualityFormat = 1,

	FastFormat = 2
}

/**
 * @since 8
 */
export const enum PHImageRequestOptionsResizeMode {

	None = 0,

	Fast = 1,

	Exact = 2
}

/**
 * @since 8
 */
export const enum PHImageRequestOptionsVersion {

	Current = 0,

	Unadjusted = 1,

	Original = 2
}

/**
 * @since 8
 */
export var PHImageResultIsDegradedKey: string;

/**
 * @since 8
 */
export var PHImageResultIsInCloudKey: string;

/**
 * @since 8
 */
export var PHImageResultRequestIDKey: string;

/**
 * @since 9
 */
export var PHInvalidAssetResourceDataRequestID: number;

/**
 * @since 8
 */
export var PHInvalidImageRequestID: number;

/**
 * @since 9.1
 */
export class PHLivePhoto extends NSObject implements NSCopying, NSItemProviderReading, NSSecureCoding {

	/**
	 * @since 9.1
	 */
	static cancelLivePhotoRequestWithRequestID(requestID: number): void;

	static objectWithItemProviderDataTypeIdentifierError(data: NSData, typeIdentifier: string, error?: interop.Reference<NSError>): PHLivePhoto;

	/**
	 * @since 9.1
	 */
	static requestLivePhotoWithResourceFileURLsPlaceholderImageTargetSizeContentModeResultHandler(fileURLs: NSArray<NSURL> | NSURL[], image: UIImage | null, targetSize: CGSize, contentMode: PHImageContentMode, resultHandler: (p1: PHLivePhoto | null, p2: NSDictionary<any, any>) => void): number;

	/**
	 * @since 9.1
	 */
	readonly size: CGSize;

	static readonly readableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderReading

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, PHLivePhoto.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace PHLivePhoto {
	/** The initializer token objects PHLivePhoto answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10
 */
export class PHLivePhotoEditingContext extends NSObject {

	/**
	 * @since 10
	 */
	audioVolume: number;

	/**
	 * @since 10
	 */
	readonly duration: CMTime;

	/**
	 * @since 10
	 */
	frameProcessor: (p1: PHLivePhotoFrame, p2: interop.Pointer | interop.Reference<NSError | null> | null) => CIImage | null | null;

	/**
	 * @since 10
	 */
	readonly fullSizeImage: CIImage;

	/**
	 * @since 10
	 */
	readonly orientation: CGImagePropertyOrientation;

	/**
	 * @since 10
	 */
	readonly photoTime: CMTime;

	/**
	 * @since 10
	 */
	constructor(o: { livePhotoEditingInput: PHContentEditingInput; });

	constructor(args: interop.Args<{}, PHLivePhotoEditingContext.Initializers>);

	/**
	 * @since 10
	 */
	cancel(): void;

	/**
	 * @since 10
	 */
	initWithLivePhotoEditingInput(livePhotoInput: PHContentEditingInput): this;

	/**
	 * @since 10
	 */
	prepareLivePhotoForPlaybackWithTargetSizeOptionsCompletionHandler(targetSize: CGSize, options: NSDictionary<string, any> | null, handler: (p1: PHLivePhoto | null, p2: NSError | null) => void): void;

	/**
	 * @since 10
	 */
	saveLivePhotoToOutputOptionsCompletionHandler(output: PHContentEditingOutput, options: NSDictionary<string, any> | null, handler: (p1: boolean, p2: NSError | null) => void): void;
}

export namespace PHLivePhotoEditingContext {
	/** The initializer token objects PHLivePhotoEditingContext answers to, for [interop.initializer.args]. */
	type Initializers = { livePhotoEditingInput: PHContentEditingInput; };
}

/**
 * @since 10
 */
export interface PHLivePhotoFrame {

	/**
	 * @since 10
	 */
	image: CIImage;

	/**
	 * @since 10
	 */
	renderScale: number;

	/**
	 * @since 10
	 */
	time: CMTime;

	/**
	 * @since 10
	 */
	type: PHLivePhotoFrameType;
}
export var PHLivePhotoFrame: {

	prototype: PHLivePhotoFrame;
};

/**
 * @since 10
 */
export const enum PHLivePhotoFrameType {

	Photo = 0,

	Video = 1
}

/**
 * @since 9.1
 */
export var PHLivePhotoInfoCancelledKey: string;

/**
 * @since 9.1
 */
export var PHLivePhotoInfoErrorKey: string;

/**
 * @since 9.1
 */
export var PHLivePhotoInfoIsDegradedKey: string;

/**
 * @since 9.1
 */
export var PHLivePhotoRequestIDInvalid: number;

/**
 * @since 9.1
 */
export class PHLivePhotoRequestOptions extends NSObject implements NSCopying {

	/**
	 * @since 9.1
	 */
	deliveryMode: PHImageRequestOptionsDeliveryMode;

	/**
	 * @since 9.1
	 */
	networkAccessAllowed: boolean;

	/**
	 * @since 17
	 */
	preferHDR: boolean;

	/**
	 * @since 9.1
	 */
	progressHandler: (p1: number, p2: NSError | null, p3: interop.Pointer | interop.Reference<boolean> | null, p4: NSDictionary<any, any> | null) => void | null;

	/**
	 * @since 9.1
	 */
	version: PHImageRequestOptionsVersion;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHLivePhotoRequestOptions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace PHLivePhotoRequestOptions {
	/** The initializer token objects PHLivePhotoRequestOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11
 */
export var PHLivePhotoShouldRenderAtPlaybackTime: string;

/**
 * @since 15
 */
export class PHLocalIdentifierMapping extends NSObject {

	/**
	 * @since 15
	 */
	readonly error: NSError | null;

	/**
	 * @since 15
	 */
	readonly localIdentifier: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHLocalIdentifierMapping.Initializers>);
}

export namespace PHLocalIdentifierMapping {
	/** The initializer token objects PHLocalIdentifierMapping answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15
 */
export var PHLocalIdentifiersErrorKey: string;

/**
 * @since 8
 */
export class PHObject extends NSObject implements NSCopying {

	/**
	 * @since 8
	 */
	readonly localIdentifier: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHObject.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace PHObject {
	/** The initializer token objects PHObject answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8
 */
export class PHObjectChangeDetails<ObjectType> extends NSObject {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ObjectType>(): PHObjectChangeDetails<ObjectType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ObjectType>(): PHObjectChangeDetails<ObjectType>; // inherited from NSObject

	/**
	 * @since 8
	 */
	readonly assetContentChanged: boolean;

	/**
	 * @since 8
	 */
	readonly objectAfterChanges: PHObject | null;

	/**
	 * @since 8
	 */
	readonly objectBeforeChanges: PHObject;

	/**
	 * @since 8
	 */
	readonly objectWasDeleted: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHObjectChangeDetails.Initializers<ObjectType>>);
}

export namespace PHObjectChangeDetails {
	/** The initializer token objects PHObjectChangeDetails answers to, for [interop.initializer.args]. */
	type Initializers<ObjectType> = Record<string, never>;
}

/**
 * @since 8
 */
export class PHObjectPlaceholder extends PHObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHObjectPlaceholder.Initializers>);
}

export namespace PHObjectPlaceholder {
	/** The initializer token objects PHObjectPlaceholder answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16
 */
export const enum PHObjectType {

	Asset = 1,

	AssetCollection = 2,

	CollectionList = 3
}

/**
 * @since 27
 */
export const enum PHOriginalResourceChoice {

	Compressed = 0,

	Raw = 1
}

/**
 * @since 16
 */
export class PHPersistentChange extends NSObject {

	readonly changeToken: PHPersistentChangeToken;

	changeDetailsForObjectTypeError(objectType: PHObjectType, error?: interop.Reference<NSError>): PHPersistentObjectChangeDetails | null;
}

export namespace PHPersistentChange {
	/** The initializer token objects PHPersistentChange answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 16
 */
export class PHPersistentChangeFetchResult extends NSObject {

	enumerateChangesWithBlock(block: (p1: PHPersistentChange, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;
}

export namespace PHPersistentChangeFetchResult {
	/** The initializer token objects PHPersistentChangeFetchResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 16
 */
export class PHPersistentChangeToken extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, PHPersistentChangeToken.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace PHPersistentChangeToken {
	/** The initializer token objects PHPersistentChangeToken answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 16
 */
export class PHPersistentObjectChangeDetails extends NSObject {

	readonly deletedLocalIdentifiers: NSSet<string>;

	readonly insertedLocalIdentifiers: NSSet<string>;

	readonly objectType: PHObjectType;

	readonly updatedLocalIdentifiers: NSSet<string>;
}

export namespace PHPersistentObjectChangeDetails {
	/** The initializer token objects PHPersistentObjectChangeDetails answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8
 */
export class PHPhotoLibrary extends NSObject {

	/**
	 * @since 8
	 * @deprecated 100000
	 */
	static authorizationStatus(): PHAuthorizationStatus;

	/**
	 * @since 14
	 */
	static authorizationStatusForAccessLevel(accessLevel: PHAccessLevel): PHAuthorizationStatus;

	/**
	 * @since 8
	 * @deprecated 100000
	 */
	static requestAuthorization(handler: (p1: PHAuthorizationStatus) => void): void;

	/**
	 * @since 14
	 */
	static requestAuthorizationForAccessLevelHandler(accessLevel: PHAccessLevel, handler: (p1: PHAuthorizationStatus) => void): void;

	/**
	 * @since 8
	 */
	static sharedPhotoLibrary(): PHPhotoLibrary;

	/**
	 * @since 16
	 */
	readonly currentChangeToken: PHPersistentChangeToken;

	/**
	 * @since 13
	 */
	readonly unavailabilityReason: NSError | null;

	/**
	 * @since 26.1
	 */
	readonly uploadJobExtensionEnabled: boolean;

	/**
	 * @since 27.0
	 */
	readonly uploadJobExtensionOptions: PHAssetResourceUploadJobOptions | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHPhotoLibrary.Initializers>);

	/**
	 * @since 15
	 */
	cloudIdentifierMappingsForLocalIdentifiers(localIdentifiers: NSArray<string> | string[]): NSDictionary<string, PHCloudIdentifierMapping>;

	/**
	 * @since 27.0
	 */
	disableUploadJobExtensionWithError(error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 27.0
	 */
	enableUploadJobExtensionWithOptionsError(options: PHAssetResourceUploadJobOptions | null, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 16
	 */
	fetchPersistentChangesSinceTokenError(token: PHPersistentChangeToken, error?: interop.Reference<NSError>): PHPersistentChangeFetchResult | null;

	/**
	 * @since 15
	 */
	localIdentifierMappingsForCloudIdentifiers(cloudIdentifiers: NSArray<PHCloudIdentifier> | PHCloudIdentifier[]): NSDictionary<PHCloudIdentifier, PHLocalIdentifierMapping>;

	/**
	 * @since 27
	 */
	localIdentifierMappingsForSyncedCloudIdentifiers(cloudIdentifiers: NSArray<PHCloudIdentifier> | PHCloudIdentifier[]): NSDictionary<PHCloudIdentifier, PHLocalIdentifierMapping>;

	/**
	 * @since 8
	 */
	performChangesAndWaitError(changeBlock: () => void, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 8
	 */
	performChangesCompletionHandler(changeBlock: () => void, completionHandler: (p1: boolean, p2: NSError | null) => void | null): void;

	/**
	 * @since 13
	 */
	registerAvailabilityObserver(observer: PHPhotoLibraryAvailabilityObserver): void;

	/**
	 * @since 8
	 */
	registerChangeObserver(observer: PHPhotoLibraryChangeObserver): void;

	/**
	 * @since 27
	 */
	registerPersistentChangesObserver(observer: PHPhotoLibraryPersistentChangesObserver): void;

	/**
	 * @since 26.1
	 * @deprecated 27.0
	 */
	setUploadJobExtensionEnabledError(enable: boolean, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 27.0
	 */
	setUploadJobExtensionOptionsError(options: PHAssetResourceUploadJobOptions, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 13
	 */
	unregisterAvailabilityObserver(observer: PHPhotoLibraryAvailabilityObserver): void;

	/**
	 * @since 8
	 */
	unregisterChangeObserver(observer: PHPhotoLibraryChangeObserver): void;

	/**
	 * @since 27
	 */
	unregisterPersistentChangesObserver(observer: PHPhotoLibraryPersistentChangesObserver): void;
}

export namespace PHPhotoLibrary {
	/** The initializer token objects PHPhotoLibrary answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13
 */
export interface PHPhotoLibraryAvailabilityObserver extends NSObjectProtocol {

	/**
	 * @since 13
	 */
	photoLibraryDidBecomeUnavailable(photoLibrary: PHPhotoLibrary): void;
}
export var PHPhotoLibraryAvailabilityObserver: {

	prototype: PHPhotoLibraryAvailabilityObserver;
};

/**
 * @since 8
 */
export interface PHPhotoLibraryChangeObserver extends NSObjectProtocol {

	/**
	 * @since 8
	 */
	photoLibraryDidChange(changeInstance: PHChange): void;
}
export var PHPhotoLibraryChangeObserver: {

	prototype: PHPhotoLibraryChangeObserver;
};

/**
 * @since 27
 */
export interface PHPhotoLibraryPersistentChangesObserver extends NSObjectProtocol {

	/**
	 * @since 8
	 */
	photoLibraryPersistentChangesDidUpdate(photoLibrary: PHPhotoLibrary): void;
}
export var PHPhotoLibraryPersistentChangesObserver: {

	prototype: PHPhotoLibraryPersistentChangesObserver;
};

/**
 * @since 13
 */
export const enum PHPhotosError {

	InternalError = -1,

	UserCancelled = 3072,

	LibraryVolumeOffline = 3114,

	RelinquishingLibraryBundleToWriter = 3142,

	SwitchingSystemPhotoLibrary = 3143,

	NetworkAccessRequired = 3164,

	NetworkError = 3169,

	IdentifierNotFound = 3201,

	MultipleIdentifiersFound = 3202,

	ChangeNotSupported = 3300,

	OperationInterrupted = 3301,

	InvalidResource = 3302,

	MissingResource = 3303,

	NotEnoughSpace = 3305,

	RequestNotSupportedForAsset = 3306,

	LimitExceeded = 3307,

	AccessRestricted = 3310,

	AccessUserDenied = 3311,

	LibraryInFileProviderSyncRoot = 5423,

	PersistentChangeTokenExpired = 3105,

	PersistentChangeDetailsUnavailable = 3210,

	Invalid = -1
}

/**
 * @since 13
 */
export var PHPhotosErrorDomain: string;

/**
 * @since 8
 */
export class PHVideoRequestOptions extends NSObject implements NSCopying {

	/**
	 * @since 8
	 */
	deliveryMode: PHVideoRequestOptionsDeliveryMode;

	/**
	 * @since 8
	 */
	networkAccessAllowed: boolean;

	/**
	 * @since 8
	 */
	progressHandler: (p1: number, p2: NSError | null, p3: interop.Pointer | interop.Reference<boolean> | null, p4: NSDictionary<any, any> | null) => void | null;

	/**
	 * @since 8
	 */
	version: PHVideoRequestOptionsVersion;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHVideoRequestOptions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace PHVideoRequestOptions {
	/** The initializer token objects PHVideoRequestOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8
 */
export const enum PHVideoRequestOptionsDeliveryMode {

	Automatic = 0,

	HighQualityFormat = 1,

	MediumQualityFormat = 2,

	FastFormat = 3
}

/**
 * @since 8
 */
export const enum PHVideoRequestOptionsVersion {

	Current = 0,

	Original = 1
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/Photos": typeof import("ns:native/ios/Photos");
	}
}

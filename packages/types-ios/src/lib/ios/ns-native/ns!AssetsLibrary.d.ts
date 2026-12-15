/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreGraphics.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/AssetsLibrary" {
import type * as interop from "ns:interop";
import { CGSize } from "ns:native/ios/CoreFoundation";
import { NSData, NSDictionary, NSEnumerationOptions, NSError, NSIndexSet, NSURL } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/CoreGraphics";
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
 * @since 4
 * @deprecated 9
 */
export class ALAsset extends NSObject {

	/**
	 * @since 5
	 * @deprecated 9
	 */
	readonly editable: boolean;

	/**
	 * @since 5
	 * @deprecated 9
	 */
	readonly originalAsset: ALAsset;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ALAsset.Initializers>);

	/**
	 * @since 5
	 * @deprecated 9
	 */
	aspectRatioThumbnail(): any;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	defaultRepresentation(): ALAssetRepresentation;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	representationForUTI(representationUTI: string): ALAssetRepresentation;

	/**
	 * @since 5
	 * @deprecated 9
	 */
	setImageDataMetadataCompletionBlock(imageData: NSData, metadata: NSDictionary<any, any>, completionBlock: (p1: NSURL, p2: NSError) => void): void;

	/**
	 * @since 5
	 * @deprecated 9
	 */
	setVideoAtPathCompletionBlock(videoPathURL: NSURL, completionBlock: (p1: NSURL, p2: NSError) => void): void;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	thumbnail(): any;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	valueForProperty(property: string): any;

	/**
	 * @since 5
	 * @deprecated 9
	 */
	writeModifiedImageDataToSavedPhotosAlbumMetadataCompletionBlock(imageData: NSData, metadata: NSDictionary<any, any>, completionBlock: (p1: NSURL, p2: NSError) => void): void;

	/**
	 * @since 5
	 * @deprecated 9
	 */
	writeModifiedVideoAtPathToSavedPhotosAlbumCompletionBlock(videoPathURL: NSURL, completionBlock: (p1: NSURL, p2: NSError) => void): void;
}

export namespace ALAsset {
	/** The initializer token objects ALAsset answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 6
 * @deprecated 9
 */
export var ALAssetLibraryDeletedAssetGroupsKey: string;

/**
 * @since 6
 * @deprecated 9
 */
export var ALAssetLibraryInsertedAssetGroupsKey: string;

/**
 * @since 6
 * @deprecated 9
 */
export var ALAssetLibraryUpdatedAssetGroupsKey: string;

/**
 * @since 6
 * @deprecated 9
 */
export var ALAssetLibraryUpdatedAssetsKey: string;

/**
 * @since 4
 * @deprecated 9
 */
export const enum ALAssetOrientation {

	Up = 0,

	Down = 1,

	Left = 2,

	Right = 3,

	UpMirrored = 4,

	DownMirrored = 5,

	LeftMirrored = 6,

	RightMirrored = 7
}

/**
 * @since 4
 * @deprecated 9
 */
export var ALAssetPropertyAssetURL: string;

/**
 * @since 4
 * @deprecated 9
 */
export var ALAssetPropertyDate: string;

/**
 * @since 4
 * @deprecated 9
 */
export var ALAssetPropertyDuration: string;

/**
 * @since 4
 * @deprecated 9
 */
export var ALAssetPropertyLocation: string;

/**
 * @since 4
 * @deprecated 9
 */
export var ALAssetPropertyOrientation: string;

/**
 * @since 4
 * @deprecated 9
 */
export var ALAssetPropertyRepresentations: string;

/**
 * @since 4
 * @deprecated 9
 */
export var ALAssetPropertyType: string;

/**
 * @since 4
 * @deprecated 9
 */
export var ALAssetPropertyURLs: string;

/**
 * @since 4
 * @deprecated 9
 */
export class ALAssetRepresentation extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ALAssetRepresentation.Initializers>);

	/**
	 * @since 4
	 * @deprecated 9
	 */
	CGImageWithOptions(options: NSDictionary<any, any>): any;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	UTI(): string;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	dimensions(): CGSize;

	/**
	 * @since 5
	 * @deprecated 9
	 */
	filename(): string;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	fullResolutionImage(): any;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	fullScreenImage(): any;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	getBytesFromOffsetLengthError(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, offset: number, length: number, error?: interop.Reference<NSError>): number;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	metadata(): NSDictionary<any, any>;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	orientation(): ALAssetOrientation;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	scale(): number;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	size(): number;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	url(): NSURL;
}

export namespace ALAssetRepresentation {
	/** The initializer token objects ALAssetRepresentation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4
 * @deprecated 9
 */
export var ALAssetTypePhoto: string;

/**
 * @since 4
 * @deprecated 9
 */
export var ALAssetTypeUnknown: string;

/**
 * @since 4
 * @deprecated 9
 */
export var ALAssetTypeVideo: string;

/**
 * @since 4
 * @deprecated 9
 */
export class ALAssetsFilter extends NSObject {

	static allAssets(): ALAssetsFilter;

	static allPhotos(): ALAssetsFilter;

	static allVideos(): ALAssetsFilter;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ALAssetsFilter.Initializers>);
}

export namespace ALAssetsFilter {
	/** The initializer token objects ALAssetsFilter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4
 * @deprecated 9
 */
export class ALAssetsGroup extends NSObject {

	/**
	 * @since 5
	 * @deprecated 9
	 */
	readonly editable: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ALAssetsGroup.Initializers>);

	/**
	 * @since 5
	 * @deprecated 9
	 */
	addAsset(asset: ALAsset): boolean;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	enumerateAssetsAtIndexesOptionsUsingBlock(indexSet: NSIndexSet, options: NSEnumerationOptions, enumerationBlock: (p1: ALAsset, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	enumerateAssetsUsingBlock(enumerationBlock: (p1: ALAsset, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	enumerateAssetsWithOptionsUsingBlock(options: NSEnumerationOptions, enumerationBlock: (p1: ALAsset, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	numberOfAssets(): number;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	posterImage(): any;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	setAssetsFilter(filter: ALAssetsFilter): void;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	valueForProperty(property: string): any;
}

export namespace ALAssetsGroup {
	/** The initializer token objects ALAssetsGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const ALAssetsGroupAlbum: number;

export const ALAssetsGroupAll: number;

export const ALAssetsGroupEvent: number;

export const ALAssetsGroupFaces: number;

export const ALAssetsGroupLibrary: number;

export const ALAssetsGroupPhotoStream: number;

/**
 * @since 4
 * @deprecated 9
 */
export var ALAssetsGroupPropertyName: string;

/**
 * @since 4
 * @deprecated 9
 */
export var ALAssetsGroupPropertyPersistentID: string;

/**
 * @since 4
 * @deprecated 9
 */
export var ALAssetsGroupPropertyType: string;

/**
 * @since 5
 * @deprecated 9
 */
export var ALAssetsGroupPropertyURL: string;

export const ALAssetsGroupSavedPhotos: number;

/**
 * @since 4
 * @deprecated 9
 */
export class ALAssetsLibrary extends NSObject {

	/**
	 * @since 6
	 * @deprecated 9
	 */
	static authorizationStatus(): ALAuthorizationStatus;

	/**
	 * @since 6
	 * @deprecated 9
	 */
	static disableSharedPhotoStreamsSupport(): void;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ALAssetsLibrary.Initializers>);

	/**
	 * @since 5
	 * @deprecated 9
	 */
	addAssetsGroupAlbumWithNameResultBlockFailureBlock(name: string, resultBlock: (p1: ALAssetsGroup) => void, failureBlock: (p1: NSError) => void): void;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	assetForURLResultBlockFailureBlock(assetURL: NSURL, resultBlock: (p1: ALAsset) => void, failureBlock: (p1: NSError) => void): void;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	enumerateGroupsWithTypesUsingBlockFailureBlock(types: number, enumerationBlock: (p1: ALAssetsGroup, p2: interop.Pointer | interop.Reference<boolean> | null) => void, failureBlock: (p1: NSError) => void): void;

	/**
	 * @since 5
	 * @deprecated 9
	 */
	groupForURLResultBlockFailureBlock(groupURL: NSURL, resultBlock: (p1: ALAssetsGroup) => void, failureBlock: (p1: NSError) => void): void;

	/**
	 * @since 5
	 * @deprecated 9
	 */
	videoAtPathIsCompatibleWithSavedPhotosAlbum(videoPathURL: NSURL): boolean;

	/**
	 * @since 4.1
	 * @deprecated 9
	 */
	writeImageDataToSavedPhotosAlbumMetadataCompletionBlock(imageData: NSData, metadata: NSDictionary<any, any>, completionBlock: (p1: NSURL, p2: NSError) => void): void;

	/**
	 * @since 4.1
	 * @deprecated 9
	 */
	writeImageToSavedPhotosAlbumMetadataCompletionBlock(imageRef: any, metadata: NSDictionary<any, any>, completionBlock: (p1: NSURL, p2: NSError) => void): void;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	writeImageToSavedPhotosAlbumOrientationCompletionBlock(imageRef: any, orientation: ALAssetOrientation, completionBlock: (p1: NSURL, p2: NSError) => void): void;

	/**
	 * @since 4
	 * @deprecated 9
	 */
	writeVideoAtPathToSavedPhotosAlbumCompletionBlock(videoPathURL: NSURL, completionBlock: (p1: NSURL, p2: NSError) => void): void;
}

export namespace ALAssetsLibrary {
	/** The initializer token objects ALAssetsLibrary answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const ALAssetsLibraryAccessGloballyDeniedError: number;

export const ALAssetsLibraryAccessUserDeniedError: number;

/**
 * @since 4
 * @deprecated 9
 */
export var ALAssetsLibraryChangedNotification: string;

export const ALAssetsLibraryDataUnavailableError: number;

/**
 * @since 4
 * @deprecated 9
 */
export var ALAssetsLibraryErrorDomain: string;

export const ALAssetsLibraryUnknownError: number;

export const ALAssetsLibraryWriteBusyError: number;

export const ALAssetsLibraryWriteDataEncodingError: number;

export const ALAssetsLibraryWriteDiskSpaceError: number;

export const ALAssetsLibraryWriteFailedError: number;

export const ALAssetsLibraryWriteIncompatibleDataError: number;

export const ALAssetsLibraryWriteInvalidDataError: number;

/**
 * @since 6
 * @deprecated 9
 */
export const enum ALAuthorizationStatus {

	NotDetermined = 0,

	Restricted = 1,

	Denied = 2,

	Authorized = 3
}

/**
 * @since 4
 * @deprecated 9
 */
export var ALErrorInvalidProperty: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AssetsLibrary": typeof import("ns:native/ios/AssetsLibrary");
	}
}

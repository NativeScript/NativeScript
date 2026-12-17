/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!Photos.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/PhotosUI" {
import type * as interop from "ns:interop";
import { CGRect } from "ns:native/ios/CoreFoundation";
import { NSArray, NSCoder, NSCopying, NSError, NSItemProvider, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { PHAdjustmentData, PHAssetPlaybackStyle, PHContentEditingInput, PHContentEditingOutput, PHLivePhoto, PHPhotoLibrary } from "ns:native/ios/Photos";
import { NSDirectionalRectEdge, UIGestureRecognizer, UIImage, UIPhotoSearchSuggestion, UITouch, UITraitCollection, UIView, UIViewController } from "ns:native/ios/UIKit";
export * from "ns:native/ios/Photos";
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
 * @since 8
 */
export interface PHContentEditingController extends NSObjectProtocol {

	/**
	 * @since 8
	 */
	shouldShowCancelConfirmation: boolean;

	/**
	 * @since 8
	 */
	canHandleAdjustmentData(adjustmentData: PHAdjustmentData): boolean;

	/**
	 * @since 8
	 */
	cancelContentEditing(): void;

	/**
	 * @since 8
	 */
	finishContentEditingWithCompletionHandler(completionHandler: (p1: PHContentEditingOutput | null) => void): void;

	/**
	 * @since 8
	 */
	startContentEditingWithInputPlaceholderImage(contentEditingInput: PHContentEditingInput, placeholderImage: UIImage): void;
}
export var PHContentEditingController: {

	prototype: PHContentEditingController;
};

/**
 * @since 9.1
 */
export const enum PHLivePhotoBadgeOptions {

	OverContent = 1,

	LiveOff = 2
}

/**
 * @since 9.1
 */
export class PHLivePhotoView extends UIView {

	static appearance(): PHLivePhotoView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): PHLivePhotoView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): PHLivePhotoView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): PHLivePhotoView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): PHLivePhotoView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): PHLivePhotoView; // inherited from UIAppearance

	/**
	 * @since 9.1
	 */
	static livePhotoBadgeImageWithOptions(badgeOptions: PHLivePhotoBadgeOptions): UIImage;

	/**
	 * @since 17
	 */
	contentsRect: CGRect;

	/**
	 * @since 9.1
	 */
	delegate: PHLivePhotoViewDelegate | null;

	/**
	 * @since 9.1
	 */
	livePhoto: PHLivePhoto | null;

	/**
	 * @since 9.1
	 */
	muted: boolean;

	/**
	 * @since 9.1
	 */
	readonly playbackGestureRecognizer: UIGestureRecognizer;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, PHLivePhotoView.Initializers>);

	/**
	 * @since 9.1
	 */
	startPlaybackWithStyle(playbackStyle: PHLivePhotoViewPlaybackStyle): void;

	/**
	 * @since 9.1
	 */
	stopPlayback(): void;
}

export namespace PHLivePhotoView {
	/** The initializer token objects PHLivePhotoView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 9.1
 */
export interface PHLivePhotoViewDelegate extends NSObjectProtocol {

	/**
	 * @since 9.1
	 */
	livePhotoViewCanBeginPlaybackWithStyle?(livePhotoView: PHLivePhotoView, playbackStyle: PHLivePhotoViewPlaybackStyle): boolean;

	/**
	 * @since 9.1
	 */
	livePhotoViewDidEndPlaybackWithStyle?(livePhotoView: PHLivePhotoView, playbackStyle: PHLivePhotoViewPlaybackStyle): void;

	/**
	 * @since 9.1
	 */
	livePhotoViewExtraMinimumTouchDurationForTouchWithStyle?(livePhotoView: PHLivePhotoView, touch: UITouch, playbackStyle: PHLivePhotoViewPlaybackStyle): number;

	/**
	 * @since 9.1
	 */
	livePhotoViewWillBeginPlaybackWithStyle?(livePhotoView: PHLivePhotoView, playbackStyle: PHLivePhotoViewPlaybackStyle): void;
}
export var PHLivePhotoViewDelegate: {

	prototype: PHLivePhotoViewDelegate;
};

/**
 * @since 9.1
 */
export const enum PHLivePhotoViewPlaybackStyle {

	Undefined = 0,

	Full = 1,

	Hint = 2
}

/**
 * @since 17
 */
export const enum PHPickerCapabilities {

	None = 0,

	Search = 1,

	StagingArea = 2,

	CollectionNavigation = 4,

	SelectionActions = 8,

	SensitivityAnalysisIntervention = 16
}

/**
 * @since 14
 */
export class PHPickerConfiguration extends NSObject implements NSCopying {

	/**
	 * @since 17
	 */
	disabledCapabilities: PHPickerCapabilities;

	/**
	 * @since 17
	 */
	edgesWithoutContentMargins: NSDirectionalRectEdge;

	/**
	 * @since 14
	 */
	filter: PHPickerFilter | null;

	/**
	 * @since 27
	 */
	metadataOptions: PHPickerMetadataOptions;

	/**
	 * @since 17
	 */
	mode: PHPickerMode;

	/**
	 * @since 14
	 */
	preferredAssetRepresentationMode: PHPickerConfigurationAssetRepresentationMode;

	/**
	 * @since 15
	 */
	preselectedAssetIdentifiers: NSArray<string>;

	/**
	 * @since 27
	 */
	searchText: PHPickerSearchText | null;

	/**
	 * @since 15
	 */
	selection: PHPickerConfigurationSelection;

	/**
	 * @since 14
	 */
	selectionLimit: number;

	constructor(); // inherited from NSObject

	/**
	 * @since 14
	 */
	constructor(o: { photoLibrary: PHPhotoLibrary; });

	constructor(args: interop.Args<{}, PHPickerConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 14
	 */
	initWithPhotoLibrary(photoLibrary: PHPhotoLibrary): this;
}

export namespace PHPickerConfiguration {
	/** The initializer token objects PHPickerConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { photoLibrary: PHPhotoLibrary; };
}

/**
 * @since 14
 */
export const enum PHPickerConfigurationAssetRepresentationMode {

	Automatic = 0,

	Current = 1,

	Compatible = 2
}

/**
 * @since 15
 */
export const enum PHPickerConfigurationSelection {

	Default = 0,

	Ordered = 1,

	Continuous = 2,

	ContinuousAndOrdered = 3
}

/**
 * @since 14
 */
export class PHPickerFilter extends NSObject implements NSCopying {

	/**
	 * @since 15
	 */
	static allFilterMatchingSubfilters(subfilters: NSArray<PHPickerFilter> | PHPickerFilter[]): PHPickerFilter;

	/**
	 * @since 14
	 */
	static anyFilterMatchingSubfilters(subfilters: NSArray<PHPickerFilter> | PHPickerFilter[]): PHPickerFilter;

	/**
	 * @since 15
	 */
	static notFilterOfSubfilter(subfilter: PHPickerFilter): PHPickerFilter;

	/**
	 * @since 15
	 */
	static playbackStyleFilter(playbackStyle: PHAssetPlaybackStyle): PHPickerFilter;

	/**
	 * @since 16
	 */
	static readonly burstsFilter: PHPickerFilter;

	/**
	 * @since 16
	 */
	static readonly cinematicVideosFilter: PHPickerFilter;

	/**
	 * @since 16
	 */
	static readonly depthEffectPhotosFilter: PHPickerFilter;

	/**
	 * @since 14
	 */
	static readonly imagesFilter: PHPickerFilter;

	/**
	 * @since 14
	 */
	static readonly livePhotosFilter: PHPickerFilter;

	/**
	 * @since 15
	 */
	static readonly panoramasFilter: PHPickerFilter;

	/**
	 * @since 15
	 */
	static readonly screenRecordingsFilter: PHPickerFilter;

	/**
	 * @since 15
	 */
	static readonly screenshotsFilter: PHPickerFilter;

	/**
	 * @since 15
	 */
	static readonly slomoVideosFilter: PHPickerFilter;

	/**
	 * @since 18
	 */
	static readonly spatialMediaFilter: PHPickerFilter;

	/**
	 * @since 15
	 */
	static readonly timelapseVideosFilter: PHPickerFilter;

	/**
	 * @since 14
	 */
	static readonly videosFilter: PHPickerFilter;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace PHPickerFilter {
	/** The initializer token objects PHPickerFilter answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27
 */
export const enum PHPickerMetadataOptions {

	None = 0,

	RemoveLocation = 1,

	RemoveCaptions = 2
}

/**
 * @since 17
 */
export const enum PHPickerMode {

	Default = 0,

	Compact = 1
}

/**
 * @since 14
 */
export class PHPickerResult extends NSObject {

	/**
	 * @since 14
	 */
	readonly assetIdentifier: string | null;

	/**
	 * @since 14
	 */
	readonly itemProvider: NSItemProvider;
}

export namespace PHPickerResult {
	/** The initializer token objects PHPickerResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27
 */
export class PHPickerSearchText extends NSObject implements NSCopying {

	/**
	 * @since 27
	 */
	constructor(o: { photoSearchSuggestion: UIPhotoSearchSuggestion; });

	/**
	 * @since 27
	 */
	constructor(o: { string: string; });

	constructor(args: interop.Args<{}, PHPickerSearchText.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 27
	 */
	initWithPhotoSearchSuggestion(suggestion: UIPhotoSearchSuggestion): this;

	/**
	 * @since 27
	 */
	initWithString(string: string): this;
}

export namespace PHPickerSearchText {
	/** The initializer token objects PHPickerSearchText answers to, for [interop.initializer.args]. */
	type Initializers = { photoSearchSuggestion: UIPhotoSearchSuggestion; } | { string: string; };
}

/**
 * @since 17
 */
export class PHPickerUpdateConfiguration extends NSObject implements NSCopying {

	/**
	 * @since 17
	 */
	edgesWithoutContentMargins: NSDirectionalRectEdge;

	/**
	 * @since 27
	 */
	searchText: PHPickerSearchText | null;

	/**
	 * @since 17
	 */
	selectionLimit: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PHPickerUpdateConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace PHPickerUpdateConfiguration {
	/** The initializer token objects PHPickerUpdateConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14
 */
export class PHPickerViewController extends UIViewController {

	/**
	 * @since 14
	 */
	readonly configuration: PHPickerConfiguration;

	/**
	 * @since 14
	 */
	delegate: PHPickerViewControllerDelegate | null;

	/**
	 * @since 14
	 */
	constructor(o: { configuration: PHPickerConfiguration; });

	constructor(args: interop.Args<{}, PHPickerViewController.Initializers>);

	/**
	 * @since 16
	 */
	deselectAssetsWithIdentifiers(identifiers: NSArray<string> | string[]): void;

	/**
	 * @since 14
	 */
	initWithConfiguration(configuration: PHPickerConfiguration): this;

	/**
	 * @since 16
	 */
	moveAssetWithIdentifierAfterAssetWithIdentifier(identifier: string, afterIdentifier: string | null): void;

	/**
	 * @since 17
	 */
	scrollToInitialPosition(): void;

	/**
	 * @since 17
	 */
	updatePickerUsingConfiguration(configuration: PHPickerUpdateConfiguration): void;

	/**
	 * @since 17
	 */
	zoomIn(): void;

	/**
	 * @since 17
	 */
	zoomOut(): void;
}

export namespace PHPickerViewController {
	/** The initializer token objects PHPickerViewController answers to, for [interop.initializer.args]. */
	type Initializers = { configuration: PHPickerConfiguration; };
}

/**
 * @since 14
 */
export interface PHPickerViewControllerDelegate extends NSObjectProtocol {

	/**
	 * @since 14
	 */
	pickerDidFinishPicking(picker: PHPickerViewController, results: NSArray<PHPickerResult> | PHPickerResult[]): void;
}
export var PHPickerViewControllerDelegate: {

	prototype: PHPickerViewControllerDelegate;
};

/**
 * @since 27
 */
export class PHSharedAlbumCreationConfiguration extends NSObject {

	/**
	 * @since 27
	 */
	defaultPolicy: PHSharedAlbumCreationSharingPolicy;

	/**
	 * @since 27
	 */
	defaultTitle: string | null;

	/**
	 * @since 27
	 */
	readonly photoLibrary: PHPhotoLibrary;

	/**
	 * @since 27
	 */
	constructor(o: { photoLibrary: PHPhotoLibrary; });

	constructor(args: interop.Args<{}, PHSharedAlbumCreationConfiguration.Initializers>);

	/**
	 * @since 27
	 */
	initWithPhotoLibrary(photoLibrary: PHPhotoLibrary): this;
}

export namespace PHSharedAlbumCreationConfiguration {
	/** The initializer token objects PHSharedAlbumCreationConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { photoLibrary: PHPhotoLibrary; };
}

/**
 * @since 27
 */
export class PHSharedAlbumCreationResult extends NSObject {

	/**
	 * @since 27
	 */
	readonly albumIdentifier: string;

	/**
	 * @since 27
	 */
	readonly albumURL: NSURL;
}

export namespace PHSharedAlbumCreationResult {
	/** The initializer token objects PHSharedAlbumCreationResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 27
 */
export const enum PHSharedAlbumCreationSharingPolicy {

	Private = 0,

	Public = 1
}

/**
 * @since 27
 */
export class PHSharedAlbumCreationViewController extends UIViewController {

	/**
	 * @since 27
	 */
	readonly creationResult: PHSharedAlbumCreationResult | null;

	/**
	 * @since 27
	 */
	delegate: PHSharedAlbumCreationViewControllerDelegate | null;

	/**
	 * @since 27
	 */
	constructor(o: { configuration: PHSharedAlbumCreationConfiguration; });

	constructor(args: interop.Args<{}, PHSharedAlbumCreationViewController.Initializers>);

	/**
	 * @since 27
	 */
	initWithConfiguration(configuration: PHSharedAlbumCreationConfiguration): this;
}

export namespace PHSharedAlbumCreationViewController {
	/** The initializer token objects PHSharedAlbumCreationViewController answers to, for [interop.initializer.args]. */
	type Initializers = { configuration: PHSharedAlbumCreationConfiguration; };
}

/**
 * @since 27
 */
export interface PHSharedAlbumCreationViewControllerDelegate extends NSObjectProtocol {

	/**
	 * @since 27
	 */
	sharedAlbumCreationViewControllerDidCompleteWithError(creationViewController: PHSharedAlbumCreationViewController, error: NSError | null): void;
}
export var PHSharedAlbumCreationViewControllerDelegate: {

	prototype: PHSharedAlbumCreationViewControllerDelegate;
};

/**
 * @since 27
 */
export class PHSharedAlbumCustomizationViewController extends UIViewController {

	/**
	 * @since 27
	 */
	readonly albumIdentifier: string;

	/**
	 * @since 27
	 */
	delegate: PHSharedAlbumCustomizationViewControllerDelegate | null;

	/**
	 * @since 27
	 */
	constructor(o: { albumIdentifier: string; photoLibrary: PHPhotoLibrary; });

	constructor(args: interop.Args<{}, PHSharedAlbumCustomizationViewController.Initializers>);

	/**
	 * @since 27
	 */
	initWithAlbumIdentifierPhotoLibrary(albumIdentifier: string, photoLibrary: PHPhotoLibrary): this;
}

export namespace PHSharedAlbumCustomizationViewController {
	/** The initializer token objects PHSharedAlbumCustomizationViewController answers to, for [interop.initializer.args]. */
	type Initializers = { albumIdentifier: string; photoLibrary: PHPhotoLibrary; };
}

/**
 * @since 27
 */
export interface PHSharedAlbumCustomizationViewControllerDelegate extends NSObjectProtocol {

	/**
	 * @since 27
	 */
	sharedAlbumCustomizationViewControllerDidCompleteWithError(customizationViewController: PHSharedAlbumCustomizationViewController, error: NSError | null): void;
}
export var PHSharedAlbumCustomizationViewControllerDelegate: {

	prototype: PHSharedAlbumCustomizationViewControllerDelegate;
};

/**
 * @since 27
 */
export class PHSharedAlbumPostingViewController extends UIViewController {

	/**
	 * @since 27
	 */
	readonly albumIdentifier: string | null;

	/**
	 * @since 27
	 */
	delegate: PHSharedAlbumPostingViewControllerDelegate | null;

	/**
	 * @since 27
	 */
	constructor(o: { items: NSArray<PHPickerResult> | PHPickerResult[]; defaultAlbumIdentifier: string | null; photoLibrary: PHPhotoLibrary; });

	constructor(args: interop.Args<{}, PHSharedAlbumPostingViewController.Initializers>);

	/**
	 * @since 27
	 */
	initWithItemsDefaultAlbumIdentifierPhotoLibrary(items: NSArray<PHPickerResult> | PHPickerResult[], defaultAlbumIdentifier: string | null, photoLibrary: PHPhotoLibrary): this;
}

export namespace PHSharedAlbumPostingViewController {
	/** The initializer token objects PHSharedAlbumPostingViewController answers to, for [interop.initializer.args]. */
	type Initializers = { items: NSArray<PHPickerResult> | PHPickerResult[]; defaultAlbumIdentifier: string | null; photoLibrary: PHPhotoLibrary; };
}

/**
 * @since 27
 */
export interface PHSharedAlbumPostingViewControllerDelegate extends NSObjectProtocol {

	/**
	 * @since 27
	 */
	sharedAlbumPostingViewControllerDidCompleteWithError(postingViewController: PHSharedAlbumPostingViewController, error: NSError | null): void;
}
export var PHSharedAlbumPostingViewControllerDelegate: {

	prototype: PHSharedAlbumPostingViewControllerDelegate;
};
}

declare module "ns:native/ios/Photos" {
import type * as interop from "ns:interop";
import { NSArray } from "ns:native/ios/Foundation";
import { UIViewController } from "ns:native/ios/UIKit";

export interface PHPhotoLibrary {

	/**
	 * @since 14
	 */
	presentLimitedLibraryPickerFromViewController(controller: UIViewController): void;

	/**
	 * @since 15
	 */
	presentLimitedLibraryPickerFromViewControllerCompletionHandler(controller: UIViewController, completionHandler: (p1: NSArray<string>) => void): void;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/PhotosUI": typeof import("ns:native/ios/PhotosUI");
	}
}

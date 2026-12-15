/// <reference path="./ns!AVFoundation.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreMedia.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/MediaPlayer" {
import type * as interop from "ns:interop";
import { AVPlayer } from "ns:native/ios/AVFoundation";
import { CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { CMTimeRange } from "ns:native/ios/CoreMedia";
import { NSArray, NSBundle, NSCoder, NSCoding, NSCopying, NSData, NSDictionary, NSError, NSIndexPath, NSRange, NSSecureCoding, NSSet, NSURL, NSUUID } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIControlState, UIImage, UITraitCollection, UIView, UIViewController } from "ns:native/ios/UIKit";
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
 * @since 16.0
 */
export class MPAdTimeRange extends NSObject implements NSCopying {

	timeRange: CMTimeRange;

	constructor(o: { timeRange: CMTimeRange; });

	constructor(args: interop.Args<{}, MPAdTimeRange.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithTimeRange(timeRange: CMTimeRange): this;
}

export namespace MPAdTimeRange {
	/** The initializer token objects MPAdTimeRange answers to, for [interop.initializer.args]. */
	type Initializers = { timeRange: CMTimeRange; };
}

/**
 * @since 9.0
 */
export class MPChangeLanguageOptionCommandEvent extends MPRemoteCommandEvent {

	readonly languageOption: MPNowPlayingInfoLanguageOption;

	readonly setting: MPChangeLanguageOptionSetting;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MPChangeLanguageOptionCommandEvent.Initializers>);
}

export namespace MPChangeLanguageOptionCommandEvent {
	/** The initializer token objects MPChangeLanguageOptionCommandEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.3
 */
export const enum MPChangeLanguageOptionSetting {

	None = 0,

	NowPlayingItemOnly = 1,

	Permanent = 2
}

/**
 * @since 9.0
 */
export class MPChangePlaybackPositionCommand extends MPRemoteCommand {
}

export namespace MPChangePlaybackPositionCommand {
	/** The initializer token objects MPChangePlaybackPositionCommand answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export class MPChangePlaybackPositionCommandEvent extends MPRemoteCommandEvent {

	readonly positionTime: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MPChangePlaybackPositionCommandEvent.Initializers>);
}

export namespace MPChangePlaybackPositionCommandEvent {
	/** The initializer token objects MPChangePlaybackPositionCommandEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.1
 */
export class MPChangePlaybackRateCommand extends MPRemoteCommand {

	supportedPlaybackRates: NSArray<number>;
}

export namespace MPChangePlaybackRateCommand {
	/** The initializer token objects MPChangePlaybackRateCommand answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 7.1
 */
export class MPChangePlaybackRateCommandEvent extends MPRemoteCommandEvent {

	readonly playbackRate: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MPChangePlaybackRateCommandEvent.Initializers>);
}

export namespace MPChangePlaybackRateCommandEvent {
	/** The initializer token objects MPChangePlaybackRateCommandEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MPChangeRepeatModeCommand extends MPRemoteCommand {

	currentRepeatType: MPRepeatType;
}

export namespace MPChangeRepeatModeCommand {
	/** The initializer token objects MPChangeRepeatModeCommand answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export class MPChangeRepeatModeCommandEvent extends MPRemoteCommandEvent {

	readonly preservesRepeatMode: boolean;

	readonly repeatType: MPRepeatType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MPChangeRepeatModeCommandEvent.Initializers>);
}

export namespace MPChangeRepeatModeCommandEvent {
	/** The initializer token objects MPChangeRepeatModeCommandEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class MPChangeShuffleModeCommand extends MPRemoteCommand {

	currentShuffleType: MPShuffleType;
}

export namespace MPChangeShuffleModeCommand {
	/** The initializer token objects MPChangeShuffleModeCommand answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 */
export class MPChangeShuffleModeCommandEvent extends MPRemoteCommandEvent {

	readonly preservesShuffleMode: boolean;

	readonly shuffleType: MPShuffleType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MPChangeShuffleModeCommandEvent.Initializers>);
}

export namespace MPChangeShuffleModeCommandEvent {
	/** The initializer token objects MPChangeShuffleModeCommandEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.1
 */
export class MPContentItem extends NSObject {

	artwork: MPMediaItemArtwork | null;

	container: boolean;

	/**
	 * @since 10.0
	 */
	explicitContent: boolean;

	readonly identifier: string;

	playable: boolean;

	playbackProgress: number;

	/**
	 * @since 10.0
	 */
	streamingContent: boolean;

	subtitle: string | null;

	title: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { identifier: string; });

	constructor(args: interop.Args<{}, MPContentItem.Initializers>);

	initWithIdentifier(identifier: string): this;
}

export namespace MPContentItem {
	/** The initializer token objects MPContentItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { identifier: string; };
}

/**
 * @since 9.3
 */
export const enum MPErrorCode {

	Unknown = 0,

	PermissionDenied = 1,

	CloudServiceCapabilityMissing = 2,

	NetworkConnectionFailed = 3,

	NotFound = 4,

	NotSupported = 5,

	Cancelled = 6,

	RequestTimedOut = 7
}

/**
 * @since 9.3
 */
export var MPErrorDomain: string;

/**
 * @since 7.1
 */
export class MPFeedbackCommand extends MPRemoteCommand {

	active: boolean;

	/**
	 * @since 8.0
	 */
	localizedShortTitle: string;

	localizedTitle: string;
}

export namespace MPFeedbackCommand {
	/** The initializer token objects MPFeedbackCommand answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 7.1
 */
export class MPFeedbackCommandEvent extends MPRemoteCommandEvent {

	readonly negative: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MPFeedbackCommandEvent.Initializers>);
}

export namespace MPFeedbackCommandEvent {
	/** The initializer token objects MPFeedbackCommandEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export var MPLanguageOptionCharacteristicContainsOnlyForcedSubtitles: string;

/**
 * @since 9.0
 */
export var MPLanguageOptionCharacteristicDescribesMusicAndSound: string;

/**
 * @since 9.0
 */
export var MPLanguageOptionCharacteristicDescribesVideo: string;

/**
 * @since 9.0
 */
export var MPLanguageOptionCharacteristicDubbedTranslation: string;

/**
 * @since 9.0
 */
export var MPLanguageOptionCharacteristicEasyToRead: string;

/**
 * @since 9.0
 */
export var MPLanguageOptionCharacteristicIsAuxiliaryContent: string;

/**
 * @since 9.0
 */
export var MPLanguageOptionCharacteristicIsMainProgramContent: string;

/**
 * @since 9.0
 */
export var MPLanguageOptionCharacteristicLanguageTranslation: string;

/**
 * @since 9.0
 */
export var MPLanguageOptionCharacteristicTranscribesSpokenDialog: string;

/**
 * @since 9.0
 */
export var MPLanguageOptionCharacteristicVoiceOverTranslation: string;

/**
 * @since 4.2
 */
export class MPMediaEntity extends NSObject implements NSSecureCoding {

	static canFilterByProperty(property: string): boolean;

	/**
	 * @since 7.0
	 */
	readonly persistentID: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MPMediaEntity.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 4.0
	 */
	enumerateValuesForPropertiesUsingBlock(properties: NSSet<string>, block: (p1: string, p2: any, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 8.0
	 */
	objectForKeyedSubscript(key: any): any | null;

	valueForProperty(property: string): any | null;
}

export namespace MPMediaEntity {
	/** The initializer token objects MPMediaEntity answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 4.2
 */
export var MPMediaEntityPropertyPersistentID: string;

/**
 * @since 3.0
 */
export const enum MPMediaGrouping {

	Title = 0,

	Album = 1,

	Artist = 2,

	AlbumArtist = 3,

	Composer = 4,

	Genre = 5,

	Playlist = 6,

	PodcastTitle = 7
}

/**
 * @since 3.0
 */
export class MPMediaItem extends MPMediaEntity {

	/**
	 * @since 4.2
	 */
	static persistentIDPropertyForGroupingType(groupingType: MPMediaGrouping): string;

	/**
	 * @since 4.2
	 */
	static titlePropertyForGroupingType(groupingType: MPMediaGrouping): string;

	/**
	 * @since 7.0
	 */
	readonly albumArtist: string | null;

	/**
	 * @since 8.0
	 */
	readonly albumArtistPersistentID: number;

	/**
	 * @since 8.0
	 */
	readonly albumPersistentID: number;

	/**
	 * @since 7.0
	 */
	readonly albumTitle: string | null;

	/**
	 * @since 8.0
	 */
	readonly albumTrackCount: number;

	/**
	 * @since 7.0
	 */
	readonly albumTrackNumber: number;

	/**
	 * @since 7.0
	 */
	readonly artist: string | null;

	/**
	 * @since 8.0
	 */
	readonly artistPersistentID: number;

	/**
	 * @since 7.0
	 */
	readonly artwork: MPMediaItemArtwork | null;

	/**
	 * @since 8.0
	 */
	readonly assetURL: NSURL | null;

	/**
	 * @since 8.0
	 */
	readonly beatsPerMinute: number;

	/**
	 * @since 7.0
	 */
	readonly bookmarkTime: number;

	/**
	 * @since 8.0
	 */
	readonly cloudItem: boolean;

	/**
	 * @since 8.0
	 */
	readonly comments: string | null;

	/**
	 * @since 8.0
	 */
	readonly compilation: boolean;

	/**
	 * @since 7.0
	 */
	readonly composer: string | null;

	/**
	 * @since 8.0
	 */
	readonly composerPersistentID: number;

	/**
	 * @since 10.0
	 */
	readonly dateAdded: Date;

	/**
	 * @since 8.0
	 */
	readonly discCount: number;

	/**
	 * @since 7.0
	 */
	readonly discNumber: number;

	/**
	 * @since 10.0
	 */
	readonly explicitItem: boolean;

	/**
	 * @since 7.0
	 */
	readonly genre: string | null;

	/**
	 * @since 8.0
	 */
	readonly genrePersistentID: number;

	/**
	 * @since 7.0
	 */
	readonly lastPlayedDate: Date | null;

	/**
	 * @since 8.0
	 */
	readonly lyrics: string | null;

	/**
	 * @since 7.0
	 */
	readonly mediaType: MPMediaType;

	/**
	 * @since 7.0
	 */
	readonly playCount: number;

	/**
	 * @since 7.0
	 */
	readonly playbackDuration: number;

	/**
	 * @since 10.3
	 */
	readonly playbackStoreID: string;

	/**
	 * @since 8.0
	 */
	readonly podcastPersistentID: number;

	/**
	 * @since 7.0
	 */
	readonly podcastTitle: string | null;

	/**
	 * @since 10.3
	 */
	readonly preorder: boolean;

	/**
	 * @since 9.2
	 */
	readonly protectedAsset: boolean;

	/**
	 * @since 7.0
	 */
	readonly rating: number;

	/**
	 * @since 7.0
	 */
	readonly releaseDate: Date | null;

	/**
	 * @since 7.0
	 */
	readonly skipCount: number;

	/**
	 * @since 7.0
	 */
	readonly title: string | null;

	/**
	 * @since 8.0
	 */
	readonly userGrouping: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MPMediaItem.Initializers>);
}

export namespace MPMediaItem {
	/** The initializer token objects MPMediaItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 19.0
 */
export class MPMediaItemAnimatedArtwork extends NSObject {

	/**
	 * @since 19.0
	 */
	constructor(o: { artworkID: string; previewImageRequestHandler: (p1: CGSize, p2: (p1: UIImage | null) => void) => void; videoAssetFileURLRequestHandler: (p1: CGSize, p2: (p1: NSURL | null) => void) => void; });

	constructor(args: interop.Args<{}, MPMediaItemAnimatedArtwork.Initializers>);

	/**
	 * @since 19.0
	 */
	initWithArtworkIDPreviewImageRequestHandlerVideoAssetFileURLRequestHandler(artworkID: string, previewImageRequestHandler: (p1: CGSize, p2: (p1: UIImage | null) => void) => void, videoAssetFileURLRequestHandler: (p1: CGSize, p2: (p1: NSURL | null) => void) => void): this;
}

export namespace MPMediaItemAnimatedArtwork {
	/** The initializer token objects MPMediaItemAnimatedArtwork answers to, for [interop.initializer.args]. */
	type Initializers = { artworkID: string; previewImageRequestHandler: (p1: CGSize, p2: (p1: UIImage | null) => void) => void; videoAssetFileURLRequestHandler: (p1: CGSize, p2: (p1: NSURL | null) => void) => void; };
}

/**
 * @since 3.0
 */
export class MPMediaItemArtwork extends NSObject {

	readonly bounds: CGRect;

	/**
	 * @since 3.0
	 * @deprecated 10.0
	 */
	readonly imageCropRect: CGRect;

	/**
	 * @since 10.0
	 */
	constructor(o: { boundsSize: CGSize; requestHandler: (p1: CGSize) => UIImage; });

	/**
	 * @since 5.0
	 * @deprecated 10.0
	 */
	constructor(o: { image: UIImage; });

	constructor(args: interop.Args<{}, MPMediaItemArtwork.Initializers>);

	imageWithSize(size: CGSize): UIImage | null;

	/**
	 * @since 10.0
	 */
	initWithBoundsSizeRequestHandler(boundsSize: CGSize, requestHandler: (p1: CGSize) => UIImage): this;

	/**
	 * @since 5.0
	 * @deprecated 10.0
	 */
	initWithImage(image: UIImage): this;
}

export namespace MPMediaItemArtwork {
	/** The initializer token objects MPMediaItemArtwork answers to, for [interop.initializer.args]. */
	type Initializers = { boundsSize: CGSize; requestHandler: (p1: CGSize) => UIImage; } | { image: UIImage; };
}

/**
 * @since 3.0
 */
export class MPMediaItemCollection extends MPMediaEntity {

	static collectionWithItems(items: NSArray<MPMediaItem> | MPMediaItem[]): MPMediaItemCollection;

	readonly count: number;

	readonly items: NSArray<MPMediaItem>;

	readonly mediaTypes: MPMediaType;

	readonly representativeItem: MPMediaItem | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { items: NSArray<MPMediaItem> | MPMediaItem[]; });

	constructor(args: interop.Args<{}, MPMediaItemCollection.Initializers>);

	initWithItems(items: NSArray<MPMediaItem> | MPMediaItem[]): this;
}

export namespace MPMediaItemCollection {
	/** The initializer token objects MPMediaItemCollection answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { items: NSArray<MPMediaItem> | MPMediaItem[]; };
}

/**
 * @since 3.0
 */
export var MPMediaItemPropertyAlbumArtist: string;

/**
 * @since 4.2
 */
export var MPMediaItemPropertyAlbumArtistPersistentID: string;

/**
 * @since 4.2
 */
export var MPMediaItemPropertyAlbumPersistentID: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyAlbumTitle: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyAlbumTrackCount: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyAlbumTrackNumber: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyArtist: string;

/**
 * @since 4.2
 */
export var MPMediaItemPropertyArtistPersistentID: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyArtwork: string;

/**
 * @since 4.0
 */
export var MPMediaItemPropertyAssetURL: string;

/**
 * @since 4.0
 */
export var MPMediaItemPropertyBeatsPerMinute: string;

/**
 * @since 6.0
 */
export var MPMediaItemPropertyBookmarkTime: string;

/**
 * @since 4.0
 */
export var MPMediaItemPropertyComments: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyComposer: string;

/**
 * @since 4.2
 */
export var MPMediaItemPropertyComposerPersistentID: string;

/**
 * @since 10.0
 */
export var MPMediaItemPropertyDateAdded: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyDiscCount: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyDiscNumber: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyGenre: string;

/**
 * @since 4.2
 */
export var MPMediaItemPropertyGenrePersistentID: string;

/**
 * @since 9.2
 */
export var MPMediaItemPropertyHasProtectedAsset: string;

/**
 * @since 6.0
 */
export var MPMediaItemPropertyIsCloudItem: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyIsCompilation: string;

/**
 * @since 7.0
 */
export var MPMediaItemPropertyIsExplicit: string;

/**
 * @since 14.5
 */
export var MPMediaItemPropertyIsPreorder: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyLastPlayedDate: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyLyrics: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyMediaType: string;

/**
 * @since 4.2
 */
export var MPMediaItemPropertyPersistentID: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyPlayCount: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyPlaybackDuration: string;

/**
 * @since 10.3
 */
export var MPMediaItemPropertyPlaybackStoreID: string;

/**
 * @since 4.2
 */
export var MPMediaItemPropertyPodcastPersistentID: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyPodcastTitle: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyRating: string;

/**
 * @since 4.0
 */
export var MPMediaItemPropertyReleaseDate: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertySkipCount: string;

/**
 * @since 3.0
 */
export var MPMediaItemPropertyTitle: string;

/**
 * @since 4.0
 */
export var MPMediaItemPropertyUserGrouping: string;

/**
 * @since 3.0
 */
export class MPMediaLibrary extends NSObject implements NSSecureCoding {

	/**
	 * @since 9.3
	 */
	static authorizationStatus(): MPMediaLibraryAuthorizationStatus;

	static defaultMediaLibrary(): MPMediaLibrary;

	/**
	 * @since 9.3
	 */
	static requestAuthorization(completionHandler: (p1: MPMediaLibraryAuthorizationStatus) => void): void;

	readonly lastModifiedDate: Date;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MPMediaLibrary.Initializers>);

	/**
	 * @since 9.3
	 */
	addItemWithProductIDCompletionHandler(productID: string, completionHandler: (p1: NSArray<MPMediaEntity>, p2: NSError | null) => void | null): void;

	beginGeneratingLibraryChangeNotifications(): void;

	encodeWithCoder(coder: NSCoder): void;

	endGeneratingLibraryChangeNotifications(): void;

	/**
	 * @since 9.3
	 */
	getPlaylistWithUUIDCreationMetadataCompletionHandler(uuid: NSUUID, creationMetadata: MPMediaPlaylistCreationMetadata | null, completionHandler: (p1: MPMediaPlaylist | null, p2: NSError | null) => void): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MPMediaLibrary {
	/** The initializer token objects MPMediaLibrary answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.3
 */
export const enum MPMediaLibraryAuthorizationStatus {

	NotDetermined = 0,

	Denied = 1,

	Restricted = 2,

	Authorized = 3
}

export var MPMediaLibraryDidChangeNotification: string;

/**
 * @since 3.0
 */
export class MPMediaPickerController extends UIViewController {

	allowsPickingMultipleItems: boolean;

	delegate: MPMediaPickerControllerDelegate | null;

	readonly mediaTypes: MPMediaType;

	prompt: string | null;

	/**
	 * @since 6.0
	 */
	showsCloudItems: boolean;

	/**
	 * @since 9.2
	 */
	showsItemsWithProtectedAssets: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { mediaTypes: MPMediaType; });

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, MPMediaPickerController.Initializers>);

	initWithMediaTypes(mediaTypes: MPMediaType): this;
}

export namespace MPMediaPickerController {
	/** The initializer token objects MPMediaPickerController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { mediaTypes: MPMediaType; } | { nibName: string | null; bundle: NSBundle | null; };
}

export interface MPMediaPickerControllerDelegate extends NSObjectProtocol {

	mediaPickerDidCancel?(mediaPicker: MPMediaPickerController): void;

	mediaPickerDidPickMediaItems?(mediaPicker: MPMediaPickerController, mediaItemCollection: MPMediaItemCollection): void;
}
export var MPMediaPickerControllerDelegate: {

	prototype: MPMediaPickerControllerDelegate;
};

/**
 * @since 3.0
 */
export interface MPMediaPlayback {

	currentPlaybackRate: number;

	currentPlaybackTime: number;

	isPreparedToPlay: boolean;

	beginSeekingBackward(): void;

	beginSeekingForward(): void;

	endSeeking(): void;

	pause(): void;

	play(): void;

	prepareToPlay(): void;

	stop(): void;
}
export var MPMediaPlayback: {

	prototype: MPMediaPlayback;
};

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMediaPlaybackIsPreparedToPlayDidChangeNotification: string;

/**
 * @since 3.0
 */
export class MPMediaPlaylist extends MPMediaItemCollection {

	/**
	 * @since 9.3
	 */
	readonly authorDisplayName: string | null;

	/**
	 * @since 14.0
	 */
	readonly cloudGlobalID: string | null;

	/**
	 * @since 9.3
	 */
	readonly descriptionText: string | null;

	/**
	 * @since 7.0
	 */
	readonly name: string | null;

	/**
	 * @since 7.0
	 */
	readonly playlistAttributes: MPMediaPlaylistAttribute;

	/**
	 * @since 8.0
	 */
	readonly seedItems: NSArray<MPMediaItem> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { items: NSArray<MPMediaItem> | MPMediaItem[]; }); // inherited from MPMediaItemCollection

	constructor(args: interop.Args<{}, MPMediaPlaylist.Initializers>);

	/**
	 * @since 9.3
	 */
	addItemWithProductIDCompletionHandler(productID: string, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 9.3
	 */
	addMediaItemsCompletionHandler(mediaItems: NSArray<MPMediaItem> | MPMediaItem[], completionHandler: (p1: NSError | null) => void | null): void;
}

export namespace MPMediaPlaylist {
	/** The initializer token objects MPMediaPlaylist answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { items: NSArray<MPMediaItem> | MPMediaItem[]; };
}

/**
 * @since 3.0
 */
export const enum MPMediaPlaylistAttribute {

	None = 0,

	OnTheGo = 1,

	Smart = 2,

	Genius = 4
}

/**
 * @since 9.3
 */
export class MPMediaPlaylistCreationMetadata extends NSObject {

	authorDisplayName: string;

	descriptionText: string;

	readonly name: string;

	constructor(o: { name: string; });

	constructor(args: interop.Args<{}, MPMediaPlaylistCreationMetadata.Initializers>);

	initWithName(name: string): this;
}

export namespace MPMediaPlaylistCreationMetadata {
	/** The initializer token objects MPMediaPlaylistCreationMetadata answers to, for [interop.initializer.args]. */
	type Initializers = { name: string; };
}

/**
 * @since 9.3
 */
export var MPMediaPlaylistPropertyAuthorDisplayName: string;

/**
 * @since 9.0
 */
export var MPMediaPlaylistPropertyCloudGlobalID: string;

/**
 * @since 9.3
 */
export var MPMediaPlaylistPropertyDescriptionText: string;

export var MPMediaPlaylistPropertyName: string;

export var MPMediaPlaylistPropertyPersistentID: string;

export var MPMediaPlaylistPropertyPlaylistAttributes: string;

export var MPMediaPlaylistPropertySeedItems: string;

/**
 * @since 3.0
 */
export class MPMediaPredicate extends NSObject implements NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MPMediaPredicate.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MPMediaPredicate {
	/** The initializer token objects MPMediaPredicate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 3.0
 */
export const enum MPMediaPredicateComparison {

	EqualTo = 0,

	Contains = 1
}

/**
 * @since 3.0
 */
export class MPMediaPropertyPredicate extends MPMediaPredicate {

	static predicateWithValueForProperty(value: any | null, property: string): MPMediaPropertyPredicate;

	static predicateWithValueForPropertyComparisonType(value: any | null, property: string, comparisonType: MPMediaPredicateComparison): MPMediaPropertyPredicate;

	readonly comparisonType: MPMediaPredicateComparison;

	readonly property: string;

	readonly value: any | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MPMediaPropertyPredicate.Initializers>);
}

export namespace MPMediaPropertyPredicate {
	/** The initializer token objects MPMediaPropertyPredicate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 3.0
 */
export class MPMediaQuery extends NSObject implements NSCopying, NSSecureCoding {

	static albumsQuery(): MPMediaQuery;

	static artistsQuery(): MPMediaQuery;

	static audiobooksQuery(): MPMediaQuery;

	static compilationsQuery(): MPMediaQuery;

	static composersQuery(): MPMediaQuery;

	static genresQuery(): MPMediaQuery;

	static playlistsQuery(): MPMediaQuery;

	static podcastsQuery(): MPMediaQuery;

	static songsQuery(): MPMediaQuery;

	/**
	 * @since 4.2
	 */
	readonly collectionSections: NSArray<MPMediaQuerySection> | null;

	readonly collections: NSArray<MPMediaItemCollection> | null;

	filterPredicates: NSSet<MPMediaPredicate> | null;

	groupingType: MPMediaGrouping;

	/**
	 * @since 4.2
	 */
	readonly itemSections: NSArray<MPMediaQuerySection> | null;

	readonly items: NSArray<MPMediaItem> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { filterPredicates: NSSet<MPMediaPredicate> | null; });

	constructor(args: interop.Args<{}, MPMediaQuery.Initializers>);

	addFilterPredicate(predicate: MPMediaPredicate): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithFilterPredicates(filterPredicates: NSSet<MPMediaPredicate> | null): this;

	removeFilterPredicate(predicate: MPMediaPredicate): void;
}

export namespace MPMediaQuery {
	/** The initializer token objects MPMediaQuery answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { filterPredicates: NSSet<MPMediaPredicate> | null; };
}

/**
 * @since 4.2
 */
export class MPMediaQuerySection extends NSObject implements NSCopying, NSSecureCoding {

	readonly range: NSRange;

	readonly title: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, MPMediaQuerySection.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace MPMediaQuerySection {
	/** The initializer token objects MPMediaQuerySection answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 3.0
 */
export const enum MPMediaType {

	Music = 1,

	Podcast = 2,

	AudioBook = 4,

	AudioITunesU = 8,

	AnyAudio = 255,

	Movie = 256,

	TVShow = 512,

	VideoPodcast = 1024,

	MusicVideo = 2048,

	VideoITunesU = 4096,

	HomeVideo = 8192,

	AnyVideo = 65280,

	Any = -1
}

/**
 * @since 4.3
 * @deprecated 9.0
 */
export class MPMovieAccessLog extends NSObject implements NSCopying {

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly events: NSArray<any>;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly extendedLogData: NSData;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly extendedLogDataStringEncoding: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MPMovieAccessLog.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MPMovieAccessLog {
	/** The initializer token objects MPMovieAccessLog answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.3
 * @deprecated 9.0
 */
export class MPMovieAccessLogEvent extends NSObject implements NSCopying {

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly URI: string;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly durationWatched: number;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly indicatedBitrate: number;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly numberOfBytesTransferred: number;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly numberOfDroppedVideoFrames: number;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly numberOfSegmentsDownloaded: number;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly numberOfServerAddressChanges: number;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly numberOfStalls: number;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly observedBitrate: number;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly playbackSessionID: string;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly playbackStartDate: Date;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly playbackStartOffset: number;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly segmentsDownloadedDuration: number;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly serverAddress: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MPMovieAccessLogEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MPMovieAccessLogEvent {
	/** The initializer token objects MPMovieAccessLogEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 3.2
 * @deprecated 9.0
 */
export const enum MPMovieControlStyle {

	None = 0,

	Embedded = 1,

	Fullscreen = 2,

	Default = 1
}

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMovieDurationAvailableNotification: string;

/**
 * @since 4.3
 * @deprecated 9.0
 */
export class MPMovieErrorLog extends NSObject implements NSCopying {

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly events: NSArray<any>;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly extendedLogData: NSData;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly extendedLogDataStringEncoding: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MPMovieErrorLog.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MPMovieErrorLog {
	/** The initializer token objects MPMovieErrorLog answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.3
 * @deprecated 9.0
 */
export class MPMovieErrorLogEvent extends NSObject implements NSCopying {

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly URI: string;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly date: Date;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly errorComment: string;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly errorDomain: string;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly errorStatusCode: number;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly playbackSessionID: string;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly serverAddress: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MPMovieErrorLogEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MPMovieErrorLogEvent {
	/** The initializer token objects MPMovieErrorLogEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 3.2
 * @deprecated 9.0
 */
export const enum MPMovieFinishReason {

	PlaybackEnded = 0,

	PlaybackError = 1,

	UserExited = 2
}

/**
 * @since 3.2
 * @deprecated 9.0
 */
export const enum MPMovieLoadState {

	Unknown = 0,

	Playable = 1,

	PlaythroughOK = 2,

	Stalled = 4
}

/**
 * @since 3.2
 * @deprecated 9.0
 */
export const enum MPMovieMediaTypeMask {

	None = 0,

	Video = 1,

	Audio = 2
}

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMovieMediaTypesAvailableNotification: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMovieNaturalSizeAvailableNotification: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export const enum MPMoviePlaybackState {

	Stopped = 0,

	Playing = 1,

	Paused = 2,

	Interrupted = 3,

	SeekingForward = 4,

	SeekingBackward = 5
}

/**
 * @since 3.2
 * @deprecated 9.0
 */
export class MPMoviePlayerController extends NSObject implements MPMediaPlayback {

	/**
	 * @since 4.3
	 * @deprecated 9.0
	 */
	readonly accessLog: MPMovieAccessLog;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly airPlayVideoActive: boolean;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	allowsAirPlay: boolean;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly backgroundView: UIView;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	contentURL: NSURL;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	controlStyle: MPMovieControlStyle;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly duration: number;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	endPlaybackTime: number;

	/**
	 * @since 4.3
	 * @deprecated 9.0
	 */
	readonly errorLog: MPMovieErrorLog;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	fullscreen: boolean;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	initialPlaybackTime: number;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly loadState: MPMovieLoadState;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly movieMediaTypes: MPMovieMediaTypeMask;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	movieSourceType: MPMovieSourceType;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly naturalSize: CGSize;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly playableDuration: number;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly playbackState: MPMoviePlaybackState;

	/**
	 * @since 6.0
	 */
	readonly readyForDisplay: boolean;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	repeatMode: MPMovieRepeatMode;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	scalingMode: MPMovieScalingMode;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	shouldAutoplay: boolean;

	/**
	 * @since 4.0
	 * @deprecated 9.0
	 */
	readonly timedMetadata: NSArray<any>;

	/**
	 * @since 6.0
	 * @deprecated 9.0
	 */
	useApplicationAudioSession: boolean;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly view: UIView;

	currentPlaybackRate: number; // inherited from MPMediaPlayback

	currentPlaybackTime: number; // inherited from MPMediaPlayback

	readonly isPreparedToPlay: boolean; // inherited from MPMediaPlayback

	constructor(); // inherited from NSObject

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	constructor(o: { contentURL: NSURL; });

	constructor(args: interop.Args<{}, MPMoviePlayerController.Initializers>);

	beginSeekingBackward(): void;

	beginSeekingForward(): void;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	cancelAllThumbnailImageRequests(): void;

	endSeeking(): void;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	initWithContentURL(url: NSURL): this;

	pause(): void;

	play(): void;

	prepareToPlay(): void;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	requestThumbnailImagesAtTimesTimeOption(playbackTimes: NSArray<any> | any[], option: MPMovieTimeOption): void;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	setFullscreenAnimated(fullscreen: boolean, animated: boolean): void;

	stop(): void;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	thumbnailImageAtTimeTimeOption(playbackTime: number, option: MPMovieTimeOption): UIImage;
}

export namespace MPMoviePlayerController {
	/** The initializer token objects MPMoviePlayerController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { contentURL: NSURL; };
}

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMoviePlayerDidEnterFullscreenNotification: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMoviePlayerDidExitFullscreenNotification: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMoviePlayerFullscreenAnimationCurveUserInfoKey: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMoviePlayerFullscreenAnimationDurationUserInfoKey: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMoviePlayerIsAirPlayVideoActiveDidChangeNotification: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMoviePlayerLoadStateDidChangeNotification: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMoviePlayerNowPlayingMovieDidChangeNotification: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMoviePlayerPlaybackDidFinishNotification: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMoviePlayerPlaybackDidFinishReasonUserInfoKey: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMoviePlayerPlaybackStateDidChangeNotification: string;

/**
 * @since 6.0
 * @deprecated 9.0
 */
export var MPMoviePlayerReadyForDisplayDidChangeNotification: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMoviePlayerScalingModeDidChangeNotification: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMoviePlayerThumbnailErrorKey: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMoviePlayerThumbnailImageKey: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMoviePlayerThumbnailImageRequestDidFinishNotification: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMoviePlayerThumbnailTimeKey: string;

/**
 * @since 4.0
 * @deprecated 9.0
 */
export var MPMoviePlayerTimedMetadataKeyDataType: string;

/**
 * @since 4.0
 * @deprecated 9.0
 */
export var MPMoviePlayerTimedMetadataKeyInfo: string;

/**
 * @since 4.0
 * @deprecated 9.0
 */
export var MPMoviePlayerTimedMetadataKeyLanguageCode: string;

/**
 * @since 4.0
 * @deprecated 9.0
 */
export var MPMoviePlayerTimedMetadataKeyMIMEType: string;

/**
 * @since 4.0
 * @deprecated 9.0
 */
export var MPMoviePlayerTimedMetadataKeyName: string;

/**
 * @since 4.0
 * @deprecated 9.0
 */
export var MPMoviePlayerTimedMetadataUpdatedNotification: string;

/**
 * @since 4.0
 * @deprecated 9.0
 */
export var MPMoviePlayerTimedMetadataUserInfoKey: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export class MPMoviePlayerViewController extends UIViewController {

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly moviePlayer: MPMoviePlayerController;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	constructor(o: { contentURL: NSURL; });

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, MPMoviePlayerViewController.Initializers>);

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	initWithContentURL(contentURL: NSURL): this;
}

export namespace MPMoviePlayerViewController {
	/** The initializer token objects MPMoviePlayerViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { contentURL: NSURL; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMoviePlayerWillEnterFullscreenNotification: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMoviePlayerWillExitFullscreenNotification: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export const enum MPMovieRepeatMode {

	None = 0,

	One = 1
}

/**
 * @since 3.2
 * @deprecated 9.0
 */
export const enum MPMovieScalingMode {

	None = 0,

	AspectFit = 1,

	AspectFill = 2,

	Fill = 3
}

/**
 * @since 3.2
 * @deprecated 9.0
 */
export const enum MPMovieSourceType {

	Unknown = 0,

	File = 1,

	Streaming = 2
}

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var MPMovieSourceTypeAvailableNotification: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export const enum MPMovieTimeOption {

	NearestKeyFrame = 0,

	Exact = 1
}

/**
 * @since 3.0
 */
export const enum MPMusicPlaybackState {

	Stopped = 0,

	Playing = 1,

	Paused = 2,

	Interrupted = 3,

	SeekingForward = 4,

	SeekingBackward = 5
}

/**
 * @since 10.3
 */
export class MPMusicPlayerApplicationController extends MPMusicPlayerController {

	performQueueTransactionCompletionHandler(queueTransaction: (p1: MPMusicPlayerControllerMutableQueue) => void, completionHandler: (p1: MPMusicPlayerControllerQueue, p2: NSError | null) => void): void;
}

export namespace MPMusicPlayerApplicationController {
	/** The initializer token objects MPMusicPlayerApplicationController answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 3.0
 */
export class MPMusicPlayerController extends NSObject implements MPMediaPlayback {

	/**
	 * @since 5.0
	 */
	readonly indexOfNowPlayingItem: number;

	nowPlayingItem: MPMediaItem | null;

	readonly playbackState: MPMusicPlaybackState;

	repeatMode: MPMusicRepeatMode;

	shuffleMode: MPMusicShuffleMode;

	/**
	 * @since 3.0
	 * @deprecated 7.0
	 */
	volume: number;

	static readonly applicationMusicPlayer: MPMusicPlayerController;

	/**
	 * @since 10.3
	 */
	static readonly applicationQueuePlayer: MPMusicPlayerApplicationController;

	/**
	 * @since 3.0
	 * @deprecated 8.0
	 */
	static readonly iPodMusicPlayer: MPMusicPlayerController;

	static readonly systemMusicPlayer: MPMusicPlayerController & MPSystemMusicPlayerController;

	currentPlaybackRate: number; // inherited from MPMediaPlayback

	currentPlaybackTime: number; // inherited from MPMediaPlayback

	readonly isPreparedToPlay: boolean; // inherited from MPMediaPlayback

	/**
	 * @since 10.3
	 */
	appendQueueDescriptor(descriptor: MPMusicPlayerQueueDescriptor): void;

	beginGeneratingPlaybackNotifications(): void;

	beginSeekingBackward(): void;

	beginSeekingForward(): void;

	endGeneratingPlaybackNotifications(): void;

	endSeeking(): void;

	pause(): void;

	play(): void;

	prepareToPlay(): void;

	/**
	 * @since 10.1
	 */
	prepareToPlayWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 10.3
	 */
	prependQueueDescriptor(descriptor: MPMusicPlayerQueueDescriptor): void;

	/**
	 * @since 10.1
	 */
	setQueueWithDescriptor(descriptor: MPMusicPlayerQueueDescriptor): void;

	setQueueWithItemCollection(itemCollection: MPMediaItemCollection): void;

	setQueueWithQuery(query: MPMediaQuery): void;

	/**
	 * @since 9.3
	 */
	setQueueWithStoreIDs(storeIDs: NSArray<string> | string[]): void;

	skipToBeginning(): void;

	skipToNextItem(): void;

	skipToPreviousItem(): void;

	stop(): void;
}

export namespace MPMusicPlayerController {
	/** The initializer token objects MPMusicPlayerController answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.3
 */
export class MPMusicPlayerControllerMutableQueue extends MPMusicPlayerControllerQueue {

	insertQueueDescriptorAfterItem(queueDescriptor: MPMusicPlayerQueueDescriptor, afterItem: MPMediaItem | null): void;

	removeItem(item: MPMediaItem): void;
}

export namespace MPMusicPlayerControllerMutableQueue {
	/** The initializer token objects MPMusicPlayerControllerMutableQueue answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 3.0
 */
export var MPMusicPlayerControllerNowPlayingItemDidChangeNotification: string;

/**
 * @since 3.0
 */
export var MPMusicPlayerControllerPlaybackStateDidChangeNotification: string;

/**
 * @since 10.3
 */
export class MPMusicPlayerControllerQueue extends NSObject {

	readonly items: NSArray<MPMediaItem>;
}

export namespace MPMusicPlayerControllerQueue {
	/** The initializer token objects MPMusicPlayerControllerQueue answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.3
 */
export var MPMusicPlayerControllerQueueDidChangeNotification: string;

/**
 * @since 3.0
 */
export var MPMusicPlayerControllerVolumeDidChangeNotification: string;

/**
 * @since 10.1
 */
export class MPMusicPlayerMediaItemQueueDescriptor extends MPMusicPlayerQueueDescriptor {

	readonly itemCollection: MPMediaItemCollection;

	readonly query: MPMediaQuery;

	startItem: MPMediaItem | null;

	constructor(o: { itemCollection: MPMediaItemCollection; });

	constructor(o: { query: MPMediaQuery; });

	constructor(args: interop.Args<{}, MPMusicPlayerMediaItemQueueDescriptor.Initializers>);

	initWithItemCollection(itemCollection: MPMediaItemCollection): this;

	initWithQuery(query: MPMediaQuery): this;

	setEndTimeForItem(endTime: number, mediaItem: MPMediaItem): void;

	setStartTimeForItem(startTime: number, mediaItem: MPMediaItem): void;
}

export namespace MPMusicPlayerMediaItemQueueDescriptor {
	/** The initializer token objects MPMusicPlayerMediaItemQueueDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { itemCollection: MPMediaItemCollection; } | { query: MPMediaQuery; };
}

/**
 * @since 11.0
 */
export class MPMusicPlayerPlayParameters extends NSObject {

	readonly dictionary: NSDictionary<string, any>;

	constructor(); // inherited from NSObject

	constructor(o: { dictionary: NSDictionary<string, any>; });

	constructor(args: interop.Args<{}, MPMusicPlayerPlayParameters.Initializers>);

	initWithDictionary(dictionary: NSDictionary<string, any>): this;
}

export namespace MPMusicPlayerPlayParameters {
	/** The initializer token objects MPMusicPlayerPlayParameters answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { dictionary: NSDictionary<string, any>; };
}

/**
 * @since 11.0
 */
export class MPMusicPlayerPlayParametersQueueDescriptor extends MPMusicPlayerQueueDescriptor {

	playParametersQueue: NSArray<MPMusicPlayerPlayParameters>;

	startItemPlayParameters: MPMusicPlayerPlayParameters | null;

	constructor(o: { playParametersQueue: NSArray<MPMusicPlayerPlayParameters> | MPMusicPlayerPlayParameters[]; });

	constructor(args: interop.Args<{}, MPMusicPlayerPlayParametersQueueDescriptor.Initializers>);

	initWithPlayParametersQueue(playParametersQueue: NSArray<MPMusicPlayerPlayParameters> | MPMusicPlayerPlayParameters[]): this;

	setEndTimeForItemWithPlayParameters(endTime: number, playParameters: MPMusicPlayerPlayParameters): void;

	setStartTimeForItemWithPlayParameters(startTime: number, playParameters: MPMusicPlayerPlayParameters): void;
}

export namespace MPMusicPlayerPlayParametersQueueDescriptor {
	/** The initializer token objects MPMusicPlayerPlayParametersQueueDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { playParametersQueue: NSArray<MPMusicPlayerPlayParameters> | MPMusicPlayerPlayParameters[]; };
}

/**
 * @since 10.1
 */
export class MPMusicPlayerQueueDescriptor extends NSObject {
}

export namespace MPMusicPlayerQueueDescriptor {
	/** The initializer token objects MPMusicPlayerQueueDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.1
 */
export class MPMusicPlayerStoreQueueDescriptor extends MPMusicPlayerQueueDescriptor {

	startItemID: string | null;

	storeIDs: NSArray<string> | null;

	constructor(o: { storeIDs: NSArray<string> | string[]; });

	constructor(args: interop.Args<{}, MPMusicPlayerStoreQueueDescriptor.Initializers>);

	initWithStoreIDs(storeIDs: NSArray<string> | string[]): this;

	setEndTimeForItemWithStoreID(endTime: number, storeID: string): void;

	setStartTimeForItemWithStoreID(startTime: number, storeID: string): void;
}

export namespace MPMusicPlayerStoreQueueDescriptor {
	/** The initializer token objects MPMusicPlayerStoreQueueDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { storeIDs: NSArray<string> | string[]; };
}

/**
 * @since 3.0
 */
export const enum MPMusicRepeatMode {

	Default = 0,

	None = 1,

	One = 2,

	All = 3
}

/**
 * @since 3.0
 */
export const enum MPMusicShuffleMode {

	Default = 0,

	Off = 1,

	Songs = 2,

	Albums = 3
}

/**
 * @since 5.0
 */
export class MPNowPlayingInfoCenter extends NSObject {

	static defaultCenter(): MPNowPlayingInfoCenter;

	nowPlayingInfo: NSDictionary<string, any> | null;

	/**
	 * @since 13.0
	 */
	playbackState: MPNowPlayingPlaybackState;

	/**
	 * @since 19.0
	 */
	static readonly supportedAnimatedArtworkKeys: NSArray<string>;
}

export namespace MPNowPlayingInfoCenter {
	/** The initializer token objects MPNowPlayingInfoCenter answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 9.3
 */
export var MPNowPlayingInfoCollectionIdentifier: string;

/**
 * @since 9.0
 */
export class MPNowPlayingInfoLanguageOption extends NSObject {

	readonly displayName: string | null;

	readonly identifier: string | null;

	readonly languageOptionCharacteristics: NSArray<string> | null;

	readonly languageOptionType: MPNowPlayingInfoLanguageOptionType;

	readonly languageTag: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { type: MPNowPlayingInfoLanguageOptionType; languageTag: string; characteristics: NSArray<string> | string[] | null; displayName: string; identifier: string; });

	constructor(args: interop.Args<{}, MPNowPlayingInfoLanguageOption.Initializers>);

	initWithTypeLanguageTagCharacteristicsDisplayNameIdentifier(languageOptionType: MPNowPlayingInfoLanguageOptionType, languageTag: string, languageOptionCharacteristics: NSArray<string> | string[] | null, displayName: string, identifier: string): this;

	isAutomaticAudibleLanguageOption(): boolean;

	isAutomaticLegibleLanguageOption(): boolean;
}

export namespace MPNowPlayingInfoLanguageOption {
	/** The initializer token objects MPNowPlayingInfoLanguageOption answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { type: MPNowPlayingInfoLanguageOptionType; languageTag: string; characteristics: NSArray<string> | string[] | null; displayName: string; identifier: string; };
}

/**
 * @since 9.0
 */
export class MPNowPlayingInfoLanguageOptionGroup extends NSObject {

	readonly allowEmptySelection: boolean;

	readonly defaultLanguageOption: MPNowPlayingInfoLanguageOption | null;

	readonly languageOptions: NSArray<MPNowPlayingInfoLanguageOption>;

	constructor(); // inherited from NSObject

	constructor(o: { languageOptions: NSArray<MPNowPlayingInfoLanguageOption> | MPNowPlayingInfoLanguageOption[]; defaultLanguageOption: MPNowPlayingInfoLanguageOption | null; allowEmptySelection: boolean; });

	constructor(args: interop.Args<{}, MPNowPlayingInfoLanguageOptionGroup.Initializers>);

	initWithLanguageOptionsDefaultLanguageOptionAllowEmptySelection(languageOptions: NSArray<MPNowPlayingInfoLanguageOption> | MPNowPlayingInfoLanguageOption[], defaultLanguageOption: MPNowPlayingInfoLanguageOption | null, allowEmptySelection: boolean): this;
}

export namespace MPNowPlayingInfoLanguageOptionGroup {
	/** The initializer token objects MPNowPlayingInfoLanguageOptionGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { languageOptions: NSArray<MPNowPlayingInfoLanguageOption> | MPNowPlayingInfoLanguageOption[]; defaultLanguageOption: MPNowPlayingInfoLanguageOption | null; allowEmptySelection: boolean; };
}

/**
 * @since 9.0
 */
export const enum MPNowPlayingInfoLanguageOptionType {

	Audible = 0,

	Legible = 1
}

/**
 * @since 10.0
 */
export const enum MPNowPlayingInfoMediaType {

	None = 0,

	Audio = 1,

	Video = 2
}

/**
 * @since 19.0
 */
export var MPNowPlayingInfoProperty1x1AnimatedArtwork: string;

/**
 * @since 19.0
 */
export var MPNowPlayingInfoProperty3x4AnimatedArtwork: string;

/**
 * @since 16.0
 */
export var MPNowPlayingInfoPropertyAdTimeRanges: string;

/**
 * @since 27.0
 */
export var MPNowPlayingInfoPropertyAppEntityIdentifiers: string;

/**
 * @since 10.3
 */
export var MPNowPlayingInfoPropertyAssetURL: string;

/**
 * @since 9.0
 */
export var MPNowPlayingInfoPropertyAvailableLanguageOptions: string;

/**
 * @since 5.0
 */
export var MPNowPlayingInfoPropertyChapterCount: string;

/**
 * @since 5.0
 */
export var MPNowPlayingInfoPropertyChapterNumber: string;

/**
 * @since 16.0
 */
export var MPNowPlayingInfoPropertyCreditsStartTime: string;

/**
 * @since 9.0
 */
export var MPNowPlayingInfoPropertyCurrentLanguageOptions: string;

/**
 * @since 11.1
 */
export var MPNowPlayingInfoPropertyCurrentPlaybackDate: string;

/**
 * @since 8.0
 */
export var MPNowPlayingInfoPropertyDefaultPlaybackRate: string;

/**
 * @since 5.0
 */
export var MPNowPlayingInfoPropertyElapsedPlaybackTime: string;

/**
 * @since 18.0
 */
export var MPNowPlayingInfoPropertyExcludeFromSuggestions: string;

/**
 * @since 10.0
 */
export var MPNowPlayingInfoPropertyExternalContentIdentifier: string;

/**
 * @since 10.0
 */
export var MPNowPlayingInfoPropertyExternalUserProfileIdentifier: string;

/**
 * @since 18.0
 */
export var MPNowPlayingInfoPropertyInternationalStandardRecordingCode: string;

/**
 * @since 10.0
 */
export var MPNowPlayingInfoPropertyIsLiveStream: string;

/**
 * @since 10.0
 */
export var MPNowPlayingInfoPropertyMediaType: string;

/**
 * @since 10.0
 */
export var MPNowPlayingInfoPropertyPlaybackProgress: string;

/**
 * @since 5.0
 */
export var MPNowPlayingInfoPropertyPlaybackQueueCount: string;

/**
 * @since 5.0
 */
export var MPNowPlayingInfoPropertyPlaybackQueueIndex: string;

/**
 * @since 5.0
 */
export var MPNowPlayingInfoPropertyPlaybackRate: string;

/**
 * @since 11.0
 */
export var MPNowPlayingInfoPropertyServiceIdentifier: string;

/**
 * @since 11.0
 */
export const enum MPNowPlayingPlaybackState {

	Unknown = 0,

	Playing = 1,

	Paused = 2,

	Stopped = 3,

	Interrupted = 4
}

/**
 * @since 16.0
 */
export class MPNowPlayingSession extends NSObject {

	readonly active: boolean;

	/**
	 * @since 16.0
	 */
	automaticallyPublishesNowPlayingInfo: boolean;

	readonly canBecomeActive: boolean;

	delegate: MPNowPlayingSessionDelegate | null;

	readonly nowPlayingInfoCenter: MPNowPlayingInfoCenter;

	readonly players: NSArray<AVPlayer>;

	readonly remoteCommandCenter: MPRemoteCommandCenter;

	constructor(o: { players: NSArray<AVPlayer> | AVPlayer[]; });

	constructor(args: interop.Args<{}, MPNowPlayingSession.Initializers>);

	addPlayer(player: AVPlayer): void;

	becomeActiveIfPossibleWithCompletion(completion: (p1: boolean) => void | null): void;

	initWithPlayers(players: NSArray<AVPlayer> | AVPlayer[]): this;

	removePlayer(player: AVPlayer): void;
}

export namespace MPNowPlayingSession {
	/** The initializer token objects MPNowPlayingSession answers to, for [interop.initializer.args]. */
	type Initializers = { players: NSArray<AVPlayer> | AVPlayer[]; };
}

/**
 * @since 16.0
 */
export interface MPNowPlayingSessionDelegate extends NSObjectProtocol {

	nowPlayingSessionDidChangeActive?(nowPlayingSession: MPNowPlayingSession): void;

	nowPlayingSessionDidChangeCanBecomeActive?(nowPlayingSession: MPNowPlayingSession): void;
}
export var MPNowPlayingSessionDelegate: {

	prototype: MPNowPlayingSessionDelegate;
};

/**
 * @since 7.1
 * @deprecated 14.0
 */
export interface MPPlayableContentDataSource extends NSObjectProtocol {

	beginLoadingChildItemsAtIndexPathCompletionHandler?(indexPath: NSIndexPath, completionHandler: (p1: NSError | null) => void): void;

	childItemsDisplayPlaybackProgressAtIndexPath?(indexPath: NSIndexPath): boolean;

	contentItemAtIndexPath(indexPath: NSIndexPath): MPContentItem | null;

	/**
	 * @since 10.0
	 * @deprecated 14.0
	 */
	contentItemForIdentifierCompletionHandler?(identifier: string, completionHandler: (p1: MPContentItem | null, p2: NSError | null) => void): void;

	numberOfChildItemsAtIndexPath(indexPath: NSIndexPath): number;
}
export var MPPlayableContentDataSource: {

	prototype: MPPlayableContentDataSource;
};

/**
 * @since 7.1
 * @deprecated 14.0
 */
export interface MPPlayableContentDelegate extends NSObjectProtocol {

	/**
	 * @since 8.4
	 * @deprecated 14.0
	 */
	playableContentManagerDidUpdateContext?(contentManager: MPPlayableContentManager, context: MPPlayableContentManagerContext): void;

	/**
	 * @since 9.0
	 * @deprecated 9.3
	 */
	playableContentManagerInitializePlaybackQueueWithCompletionHandler?(contentManager: MPPlayableContentManager, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 9.3
	 * @deprecated 12.0
	 */
	playableContentManagerInitializePlaybackQueueWithContentItemsCompletionHandler?(contentManager: MPPlayableContentManager, contentItems: NSArray<any> | any[] | null, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 7.1
	 * @deprecated 14.0
	 */
	playableContentManagerInitiatePlaybackOfContentItemAtIndexPathCompletionHandler?(contentManager: MPPlayableContentManager, indexPath: NSIndexPath, completionHandler: (p1: NSError | null) => void): void;
}
export var MPPlayableContentDelegate: {

	prototype: MPPlayableContentDelegate;
};

/**
 * @since 7.1
 * @deprecated 14.0
 */
export class MPPlayableContentManager extends NSObject {

	static sharedContentManager(): MPPlayableContentManager;

	/**
	 * @since 8.4
	 * @deprecated 14.0
	 */
	readonly context: MPPlayableContentManagerContext;

	dataSource: MPPlayableContentDataSource | null;

	delegate: MPPlayableContentDelegate | null;

	/**
	 * @since 10.0
	 * @deprecated 14.0
	 */
	nowPlayingIdentifiers: NSArray<string>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MPPlayableContentManager.Initializers>);

	beginUpdates(): void;

	endUpdates(): void;

	reloadData(): void;
}

export namespace MPPlayableContentManager {
	/** The initializer token objects MPPlayableContentManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.4
 * @deprecated 14.0
 */
export class MPPlayableContentManagerContext extends NSObject {

	/**
	 * @since 8.4
	 * @deprecated 9.0
	 */
	readonly contentLimitsEnabled: boolean;

	readonly contentLimitsEnforced: boolean;

	readonly endpointAvailable: boolean;

	readonly enforcedContentItemsCount: number;

	readonly enforcedContentTreeDepth: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MPPlayableContentManagerContext.Initializers>);
}

export namespace MPPlayableContentManagerContext {
	/** The initializer token objects MPPlayableContentManagerContext answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.1
 */
export class MPRatingCommand extends MPRemoteCommand {

	maximumRating: number;

	minimumRating: number;
}

export namespace MPRatingCommand {
	/** The initializer token objects MPRatingCommand answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 7.1
 */
export class MPRatingCommandEvent extends MPRemoteCommandEvent {

	readonly rating: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MPRatingCommandEvent.Initializers>);
}

export namespace MPRatingCommandEvent {
	/** The initializer token objects MPRatingCommandEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.1
 */
export class MPRemoteCommand extends NSObject {

	enabled: boolean;

	addTargetAction(target: any, action: string): void;

	addTargetWithHandler(handler: (p1: MPRemoteCommandEvent) => MPRemoteCommandHandlerStatus): any;

	removeTarget(target: any | null): void;

	removeTargetAction(target: any, action: string | null): void;
}

export namespace MPRemoteCommand {
	/** The initializer token objects MPRemoteCommand answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 7.1
 */
export class MPRemoteCommandCenter extends NSObject {

	static sharedCommandCenter(): MPRemoteCommandCenter;

	readonly bookmarkCommand: MPFeedbackCommand;

	/**
	 * @since 9.1
	 */
	readonly changePlaybackPositionCommand: MPChangePlaybackPositionCommand;

	readonly changePlaybackRateCommand: MPChangePlaybackRateCommand;

	readonly changeRepeatModeCommand: MPChangeRepeatModeCommand;

	readonly changeShuffleModeCommand: MPChangeShuffleModeCommand;

	/**
	 * @since 9.0
	 */
	readonly disableLanguageOptionCommand: MPRemoteCommand;

	readonly dislikeCommand: MPFeedbackCommand;

	/**
	 * @since 9.0
	 */
	readonly enableLanguageOptionCommand: MPRemoteCommand;

	readonly likeCommand: MPFeedbackCommand;

	readonly nextTrackCommand: MPRemoteCommand;

	readonly pauseCommand: MPRemoteCommand;

	readonly playCommand: MPRemoteCommand;

	readonly previousTrackCommand: MPRemoteCommand;

	readonly ratingCommand: MPRatingCommand;

	readonly seekBackwardCommand: MPRemoteCommand;

	readonly seekForwardCommand: MPRemoteCommand;

	readonly skipBackwardCommand: MPSkipIntervalCommand;

	readonly skipForwardCommand: MPSkipIntervalCommand;

	readonly stopCommand: MPRemoteCommand;

	readonly togglePlayPauseCommand: MPRemoteCommand;
}

export namespace MPRemoteCommandCenter {
	/** The initializer token objects MPRemoteCommandCenter answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 7.1
 */
export class MPRemoteCommandEvent extends NSObject {

	readonly command: MPRemoteCommand;

	readonly timestamp: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MPRemoteCommandEvent.Initializers>);
}

export namespace MPRemoteCommandEvent {
	/** The initializer token objects MPRemoteCommandEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.1
 */
export const enum MPRemoteCommandHandlerStatus {

	Success = 0,

	NoSuchContent = 100,

	NoActionableNowPlayingItem = 110,

	DeviceNotFound = 120,

	CommandFailed = 200
}

/**
 * @since 3.0
 */
export const enum MPRepeatType {

	Off = 0,

	One = 1,

	All = 2
}

/**
 * @since 7.1
 */
export class MPSeekCommandEvent extends MPRemoteCommandEvent {

	readonly type: MPSeekCommandEventType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MPSeekCommandEvent.Initializers>);
}

export namespace MPSeekCommandEvent {
	/** The initializer token objects MPSeekCommandEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.1
 */
export const enum MPSeekCommandEventType {

	BeginSeeking = 0,

	EndSeeking = 1
}

/**
 * @since 3.0
 */
export const enum MPShuffleType {

	Off = 0,

	Items = 1,

	Collections = 2
}

/**
 * @since 7.1
 */
export class MPSkipIntervalCommand extends MPRemoteCommand {

	preferredIntervals: NSArray<number>;
}

export namespace MPSkipIntervalCommand {
	/** The initializer token objects MPSkipIntervalCommand answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 7.1
 */
export class MPSkipIntervalCommandEvent extends MPRemoteCommandEvent {

	readonly interval: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MPSkipIntervalCommandEvent.Initializers>);
}

export namespace MPSkipIntervalCommandEvent {
	/** The initializer token objects MPSkipIntervalCommandEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface MPSystemMusicPlayerController extends NSObjectProtocol {

	/**
	 * @since 11.0
	 */
	openToPlayQueueDescriptor(queueDescriptor: MPMusicPlayerQueueDescriptor): void;
}
export var MPSystemMusicPlayerController: {

	prototype: MPSystemMusicPlayerController;
};

/**
 * @since 4.0
 * @deprecated 9.0
 */
export class MPTimedMetadata extends NSObject {

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly allMetadata: NSDictionary<any, any>;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly key: string;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly keyspace: string;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly timestamp: number;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	readonly value: any;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MPTimedMetadata.Initializers>);
}

export namespace MPTimedMetadata {
	/** The initializer token objects MPTimedMetadata answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 2.0
 * @deprecated 11.3
 */
export function MPVolumeSettingsAlertHide(): void;

/**
 * @since 2.0
 * @deprecated 11.3
 */
export function MPVolumeSettingsAlertIsVisible(): boolean;

/**
 * @since 2.0
 * @deprecated 11.3
 */
export function MPVolumeSettingsAlertShow(): void;

/**
 * @since 2.0
 */
export class MPVolumeView extends UIView implements NSCoding {

	static appearance(): MPVolumeView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MPVolumeView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MPVolumeView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MPVolumeView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MPVolumeView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MPVolumeView; // inherited from UIAppearance

	/**
	 * @since 4.2
	 * @deprecated 13.0
	 */
	showsRouteButton: boolean;

	/**
	 * @since 4.2
	 */
	showsVolumeSlider: boolean;

	/**
	 * @since 7.0
	 * @deprecated 17.0
	 */
	volumeWarningSliderImage: UIImage | null;

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	readonly wirelessRouteActive: boolean;

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	readonly wirelessRoutesAvailable: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, MPVolumeView.Initializers>);

	/**
	 * @since 6.0
	 */
	maximumVolumeSliderImageForState(state: UIControlState): UIImage | null;

	/**
	 * @since 6.0
	 */
	minimumVolumeSliderImageForState(state: UIControlState): UIImage | null;

	/**
	 * @since 6.0
	 * @deprecated 13.0
	 */
	routeButtonImageForState(state: UIControlState): UIImage | null;

	/**
	 * @since 6.0
	 * @deprecated 13.0
	 */
	routeButtonRectForBounds(bounds: CGRect): CGRect;

	/**
	 * @since 6.0
	 */
	setMaximumVolumeSliderImageForState(image: UIImage | null, state: UIControlState): void;

	/**
	 * @since 6.0
	 */
	setMinimumVolumeSliderImageForState(image: UIImage | null, state: UIControlState): void;

	/**
	 * @since 6.0
	 * @deprecated 13.0
	 */
	setRouteButtonImageForState(image: UIImage | null, state: UIControlState): void;

	/**
	 * @since 6.0
	 */
	setVolumeThumbImageForState(image: UIImage | null, state: UIControlState): void;

	/**
	 * @since 6.0
	 */
	volumeSliderRectForBounds(bounds: CGRect): CGRect;

	/**
	 * @since 6.0
	 */
	volumeThumbImageForState(state: UIControlState): UIImage | null;

	/**
	 * @since 6.0
	 */
	volumeThumbRectForBoundsVolumeSliderRectValue(bounds: CGRect, rect: CGRect, value: number): CGRect;
}

export namespace MPVolumeView {
	/** The initializer token objects MPVolumeView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 7.0
 * @deprecated 13.0
 */
export var MPVolumeViewWirelessRouteActiveDidChangeNotification: string;

/**
 * @since 7.0
 * @deprecated 13.0
 */
export var MPVolumeViewWirelessRoutesAvailableDidChangeNotification: string;
}

declare module "ns:native/ios/AVFoundation" {
import type * as interop from "ns:interop";
import { NSDictionary } from "ns:native/ios/Foundation";
import { MPNowPlayingInfoLanguageOption, MPNowPlayingInfoLanguageOptionGroup } from "ns:native/ios/MediaPlayer";

export interface AVMediaSelectionGroup {

	makeNowPlayingInfoLanguageOptionGroup(): MPNowPlayingInfoLanguageOptionGroup;
}

export interface AVMediaSelectionOption {

	makeNowPlayingInfoLanguageOption(): MPNowPlayingInfoLanguageOption | null;
}

export interface AVPlayerItem {

	/**
	 * @since 16.0
	 */
	nowPlayingInfo: NSDictionary<string, any> | null;
}
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";

export interface NSUserActivity {

	/**
	 * @since 10.1
	 */
	externalMediaContentIdentifier: string | null;
}
}

declare module "ns:native/ios/UIKit" {
import type * as interop from "ns:interop";
import { MPMoviePlayerViewController } from "ns:native/ios/MediaPlayer";

export interface UIViewController {

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	dismissMoviePlayerViewControllerAnimated(): void;

	/**
	 * @since 3.2
	 * @deprecated 9.0
	 */
	presentMoviePlayerViewControllerAnimated(moviePlayerViewController: MPMoviePlayerViewController): void;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/MediaPlayer": typeof import("ns:native/ios/MediaPlayer");
	}
}

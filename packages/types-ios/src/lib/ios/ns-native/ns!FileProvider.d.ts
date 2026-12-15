/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreGraphics.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UniformTypeIdentifiers.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/FileProvider" {
import type * as interop from "ns:interop";
import { CGSize } from "ns:native/ios/CoreFoundation";
import { NSArray, NSCoder, NSComparisonResult, NSData, NSDictionary, NSError, NSFileProviderService, NSPersonNameComponents, NSProgress, NSSecureCoding, NSURL, NSURLSessionTask, NSXPCListenerEndpoint } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UTType } from "ns:native/ios/UniformTypeIdentifiers";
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
 * @since 11.0
 */
export interface NSFileProviderChangeObserver extends NSObjectProtocol {

	/**
	 * @since 16.0
	 */
	suggestedBatchSize?: number;

	didDeleteItemsWithIdentifiers(deletedItemIdentifiers: NSArray<string> | string[]): void;

	didUpdateItems(updatedItems: NSArray<NSFileProviderItem> | NSFileProviderItem[]): void;

	finishEnumeratingChangesUpToSyncAnchorMoreComing(anchor: NSData, moreComing: boolean): void;

	finishEnumeratingWithError(error: NSError): void;
}
export var NSFileProviderChangeObserver: {

	prototype: NSFileProviderChangeObserver;
};

export const enum NSFileProviderContentPolicy {

	Inherited = 0,

	DownloadLazily = 1,

	DownloadLazilyAndEvictOnRemoteUpdate = 2,

	DownloadEagerlyAndKeepDownloaded = 3
}

/**
 * @since 16.0
 */
export const enum NSFileProviderCreateItemOptions {

	MayAlreadyExist = 1,

	DeletionConflicted = 2
}

/**
 * @since 16.0
 */
export interface NSFileProviderCustomAction extends NSObjectProtocol {

	performActionWithIdentifierOnItemsWithIdentifiersCompletionHandler(actionIdentifier: string, itemIdentifiers: NSArray<string> | string[], completionHandler: (p1: NSError | null) => void): NSProgress;
}
export var NSFileProviderCustomAction: {

	prototype: NSFileProviderCustomAction;
};

/**
 * @since 16.0
 */
export const enum NSFileProviderDeleteItemOptions {

	Recursive = 1
}

/**
 * @since 11.0
 */
export class NSFileProviderDomain extends NSObject {

	/**
	 * @since 16.0
	 */
	readonly backingStoreIdentity: NSData | null;

	readonly displayName: string;

	readonly identifier: string;

	/**
	 * @since 11.0
	 */
	readonly pathRelativeToDocumentStorage: string;

	/**
	 * @since 16.0
	 */
	readonly replicated: boolean;

	/**
	 * @since 18.0
	 */
	supportsSyncingTrash: boolean;

	/**
	 * @since 16.0
	 */
	testingModes: NSFileProviderDomainTestingModes;

	/**
	 * @since 16.0
	 */
	readonly userEnabled: boolean;

	constructor(); // inherited from NSObject

	/**
	 * @since 16.0
	 */
	constructor(o: { identifier: string; displayName: string; });

	/**
	 * @since 11.0
	 */
	constructor(o: { identifier: string; displayName: string; pathRelativeToDocumentStorage: string; });

	constructor(args: interop.Args<{}, NSFileProviderDomain.Initializers>);

	/**
	 * @since 16.0
	 */
	initWithIdentifierDisplayName(identifier: string, displayName: string): this;

	/**
	 * @since 11.0
	 */
	initWithIdentifierDisplayNamePathRelativeToDocumentStorage(identifier: string, displayName: string, pathRelativeToDocumentStorage: string): this;
}

export namespace NSFileProviderDomain {
	/** The initializer token objects NSFileProviderDomain answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { identifier: string; displayName: string; } | { identifier: string; displayName: string; pathRelativeToDocumentStorage: string; };
}

/**
 * @since 16.0
 */
export var NSFileProviderDomainDidChange: string;

/**
 * @since 16.0
 */
export const enum NSFileProviderDomainRemovalMode {

	RemoveAll = 0,

	PreserveDirtyUserData = 1,

	PreserveDownloadedUserData = 2
}

/**
 * @since 16.0
 */
export interface NSFileProviderDomainState extends NSObjectProtocol {

	domainVersion: NSFileProviderDomainVersion;

	userInfo: NSDictionary<any, any>;
}
export var NSFileProviderDomainState: {

	prototype: NSFileProviderDomainState;
};

export const enum NSFileProviderDomainTestingModes {

	AlwaysEnabled = 1,

	Interactive = 2
}

/**
 * @since 16.0
 */
export class NSFileProviderDomainVersion extends NSObject implements NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSFileProviderDomainVersion.Initializers>);

	compare(otherVersion: NSFileProviderDomainVersion): NSComparisonResult;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	next(): NSFileProviderDomainVersion;
}

export namespace NSFileProviderDomainVersion {
	/** The initializer token objects NSFileProviderDomainVersion answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export interface NSFileProviderEnumerating extends NSObjectProtocol {

	enumeratorForContainerItemIdentifierRequestError(containerItemIdentifier: string, request: NSFileProviderRequest, error?: interop.Reference<NSError>): NSFileProviderEnumerator | null;
}
export var NSFileProviderEnumerating: {

	prototype: NSFileProviderEnumerating;
};

/**
 * @since 11.0
 */
export interface NSFileProviderEnumerationObserver extends NSObjectProtocol {

	/**
	 * @since 16.0
	 */
	suggestedPageSize?: number;

	didEnumerateItems(updatedItems: NSArray<NSFileProviderItem> | NSFileProviderItem[]): void;

	finishEnumeratingUpToPage(nextPage: NSData | null): void;

	finishEnumeratingWithError(error: NSError): void;
}
export var NSFileProviderEnumerationObserver: {

	prototype: NSFileProviderEnumerationObserver;
};

/**
 * @since 11.0
 */
export interface NSFileProviderEnumerator extends NSObjectProtocol {

	currentSyncAnchorWithCompletionHandler?(completionHandler: (p1: NSData | null) => void): void;

	enumerateChangesForObserverFromSyncAnchor?(observer: NSFileProviderChangeObserver, syncAnchor: NSData): void;

	enumerateItemsForObserverStartingAtPage(observer: NSFileProviderEnumerationObserver, page: NSData): void;

	invalidate(): void;
}
export var NSFileProviderEnumerator: {

	prototype: NSFileProviderEnumerator;
};

/**
 * @since 11.0
 */
export const enum NSFileProviderErrorCode {

	NotAuthenticated = -1000,

	FilenameCollision = -1001,

	SyncAnchorExpired = -1002,

	PageExpired = -1002,

	InsufficientQuota = -1003,

	ServerUnreachable = -1004,

	NoSuchItem = -1005,

	DeletionRejected = -1006,

	DirectoryNotEmpty = -1007,

	ProviderNotFound = -2001,

	ProviderTranslocated = -2002,

	OlderExtensionVersionRunning = -2003,

	NewerExtensionVersionFound = -2004,

	CannotSynchronize = -2005,

	NonEvictableChildren = -2006,

	UnsyncedEdits = -2007,

	NonEvictable = -2008,

	VersionNoLongerAvailable = -2009,

	ExcludedFromSync = -2010,

	DomainDisabled = -2011,

	ProviderDomainTemporarilyUnavailable = -2012,

	ProviderDomainNotFound = -2013,

	ApplicationExtensionNotFound = -2014,

	LocalVersionConflictingWithServer = -2015
}

/**
 * @since 8.0
 * @deprecated 13.0
 */
export var NSFileProviderErrorCollidingItemKey: string;

/**
 * @since 11.0
 */
export var NSFileProviderErrorDomain: string;

/**
 * @since 13.0
 */
export var NSFileProviderErrorItemKey: string;

/**
 * @since 11.0
 */
export var NSFileProviderErrorNonExistentItemIdentifierKey: string;

/**
 * @since 8.0
 */
export class NSFileProviderExtension extends NSObject {

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	static placeholderURLForURL(url: NSURL): NSURL;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	static writePlaceholderAtURLWithMetadataError(placeholderURL: NSURL, metadata: NSDictionary<string, any>, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	readonly documentStorageURL: NSURL;

	readonly domain: NSFileProviderDomain | null;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	readonly providerIdentifier: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSFileProviderExtension.Initializers>);

	URLForItemWithPersistentIdentifier(identifier: string): NSURL | null;

	createDirectoryWithNameInParentItemIdentifierCompletionHandler(directoryName: string, parentItemIdentifier: string, completionHandler: (p1: NSFileProviderItem | null, p2: NSError | null) => void): void;

	deleteItemWithIdentifierCompletionHandler(itemIdentifier: string, completionHandler: (p1: NSError | null) => void): void;

	enumeratorForContainerItemIdentifierError(containerItemIdentifier: string, error?: interop.Reference<NSError>): NSFileProviderEnumerator | null;

	/**
	 * @since 11.0
	 */
	fetchThumbnailsForItemIdentifiersRequestedSizePerThumbnailCompletionHandlerCompletionHandler(itemIdentifiers: NSArray<string> | string[], size: CGSize, perThumbnailCompletionHandler: (p1: string, p2: NSData | null, p3: NSError | null) => void, completionHandler: (p1: NSError | null) => void): NSProgress;

	importDocumentAtURLToParentItemIdentifierCompletionHandler(fileURL: NSURL, parentItemIdentifier: string, completionHandler: (p1: NSFileProviderItem | null, p2: NSError | null) => void): void;

	itemChangedAtURL(url: NSURL): void;

	/**
	 * @since 11.0
	 */
	itemForIdentifierError(identifier: string, error?: interop.Reference<NSError>): NSFileProviderItem | null;

	persistentIdentifierForItemAtURL(url: NSURL): string | null;

	providePlaceholderAtURLCompletionHandler(url: NSURL, completionHandler: (p1: NSError | null) => void): void;

	renameItemWithIdentifierToNameCompletionHandler(itemIdentifier: string, itemName: string, completionHandler: (p1: NSFileProviderItem | null, p2: NSError | null) => void): void;

	reparentItemWithIdentifierToParentItemWithIdentifierNewNameCompletionHandler(itemIdentifier: string, parentItemIdentifier: string, newName: string | null, completionHandler: (p1: NSFileProviderItem | null, p2: NSError | null) => void): void;

	setFavoriteRankForItemIdentifierCompletionHandler(favoriteRank: number | null, itemIdentifier: string, completionHandler: (p1: NSFileProviderItem | null, p2: NSError | null) => void): void;

	setLastUsedDateForItemIdentifierCompletionHandler(lastUsedDate: Date | null, itemIdentifier: string, completionHandler: (p1: NSFileProviderItem | null, p2: NSError | null) => void): void;

	setTagDataForItemIdentifierCompletionHandler(tagData: NSData | null, itemIdentifier: string, completionHandler: (p1: NSFileProviderItem | null, p2: NSError | null) => void): void;

	startProvidingItemAtURLCompletionHandler(url: NSURL, completionHandler: (p1: NSError | null) => void): void;

	stopProvidingItemAtURL(url: NSURL): void;

	/**
	 * @since 11.0
	 */
	supportedServiceSourcesForItemIdentifierError(itemIdentifier: string, error?: interop.Reference<NSError>): NSArray<NSFileProviderServiceSource> | null;

	trashItemWithIdentifierCompletionHandler(itemIdentifier: string, completionHandler: (p1: NSFileProviderItem | null, p2: NSError | null) => void): void;

	untrashItemWithIdentifierToParentItemIdentifierCompletionHandler(itemIdentifier: string, parentItemIdentifier: string | null, completionHandler: (p1: NSFileProviderItem | null, p2: NSError | null) => void): void;
}

export namespace NSFileProviderExtension {
	/** The initializer token objects NSFileProviderExtension answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export var NSFileProviderFavoriteRankUnranked: number;

export const enum NSFileProviderFileSystemFlags {

	UserExecutable = 1,

	UserReadable = 2,

	UserWritable = 4,

	Hidden = 8,

	PathExtensionHidden = 16
}

/**
 * @since 16.0
 */
export interface NSFileProviderIncrementalContentFetching extends NSObjectProtocol {

	fetchContentsForItemWithIdentifierVersionUsingExistingContentsAtURLExistingVersionRequestCompletionHandler(itemIdentifier: string, requestedVersion: NSFileProviderItemVersion | null, existingContents: NSURL, existingVersion: NSFileProviderItemVersion, request: NSFileProviderRequest, completionHandler: (p1: NSURL | null, p2: NSFileProviderItem | null, p3: NSError | null) => void): NSProgress;
}
export var NSFileProviderIncrementalContentFetching: {

	prototype: NSFileProviderIncrementalContentFetching;
};

/**
 * @since 11.0
 */
export var NSFileProviderInitialPageSortedByDate: NSData;

/**
 * @since 11.0
 */
export var NSFileProviderInitialPageSortedByName: NSData;

/**
 * @since 11.0
 */
export interface NSFileProviderItem extends NSObjectProtocol {

	capabilities?: NSFileProviderItemCapabilities;

	childItemCount?: number | null;

	contentModificationDate?: Date | null;

	/**
	 * @since 16.0
	 */
	contentPolicy?: NSFileProviderContentPolicy;

	/**
	 * @since 14.0
	 */
	contentType?: UTType;

	creationDate?: Date | null;

	documentSize?: number | null;

	downloaded?: boolean;

	downloading?: boolean;

	downloadingError?: NSError | null;

	/**
	 * @since 16.0
	 */
	extendedAttributes?: NSDictionary<string, NSData>;

	/**
	 * @since 11.0
	 */
	favoriteRank?: number | null;

	/**
	 * @since 16.0
	 */
	fileSystemFlags?: NSFileProviderFileSystemFlags;

	filename: string;

	itemIdentifier: string;

	/**
	 * @since 16.0
	 */
	itemVersion?: NSFileProviderItemVersion;

	lastUsedDate?: Date | null;

	mostRecentEditorNameComponents?: NSPersonNameComponents | null;

	mostRecentVersionDownloaded?: boolean;

	/**
	 * @since 27
	 */
	namespacePolicy?: NSFileProviderNamespacePolicy;

	ownerNameComponents?: NSPersonNameComponents | null;

	parentItemIdentifier: string;

	shared?: boolean;

	sharedByCurrentUser?: boolean;

	/**
	 * @since 16.0
	 */
	symlinkTargetPath?: string | null;

	tagData?: NSData | null;

	/**
	 * @since 11.0
	 */
	trashed?: boolean;

	/**
	 * @since 16.0
	 */
	typeAndCreator?: NSFileProviderTypeAndCreator;

	/**
	 * @since 11.0
	 * @deprecated 15.0
	 */
	typeIdentifier?: string;

	uploaded?: boolean;

	uploading?: boolean;

	uploadingError?: NSError | null;

	userInfo?: NSDictionary<any, any> | null;

	/**
	 * @since 11.0
	 */
	versionIdentifier?: NSData | null;
}
export var NSFileProviderItem: {

	prototype: NSFileProviderItem;
};

export const enum NSFileProviderItemCapabilities {

	AllowsReading = 1,

	AllowsWriting = 2,

	AllowsReparenting = 4,

	AllowsRenaming = 8,

	AllowsTrashing = 16,

	AllowsDeleting = 32,

	AllowsEvicting = 64,

	AllowsExcludingFromSync = 128,

	AllowsAddingSubItems = 2,

	AllowsContentEnumerating = 1,

	AllowsAll = 63
}

/**
 * @since 16.0
 */
export interface NSFileProviderItemDecorating extends NSFileProviderItem {

	decorations: NSArray<string> | null;
}
export var NSFileProviderItemDecorating: {

	prototype: NSFileProviderItemDecorating;
};

/**
 * @since 16.0
 */
export const enum NSFileProviderItemFields {

	Contents = 1,

	Filename = 2,

	ParentItemIdentifier = 4,

	LastUsedDate = 8,

	TagData = 16,

	FavoriteRank = 32,

	CreationDate = 64,

	ContentModificationDate = 128,

	FileSystemFlags = 256,

	ExtendedAttributes = 512,

	TypeAndCreator = 1024
}

/**
 * @since 16.0
 */
export class NSFileProviderItemVersion extends NSObject {

	readonly contentVersion: NSData;

	readonly metadataVersion: NSData;

	/**
	 * @since 16.0
	 */
	static readonly beforeFirstSyncComponent: NSData;

	constructor(); // inherited from NSObject

	constructor(o: { contentVersion: NSData; metadataVersion: NSData; });

	constructor(args: interop.Args<{}, NSFileProviderItemVersion.Initializers>);

	initWithContentVersionMetadataVersion(contentVersion: NSData, metadataVersion: NSData): this;
}

export namespace NSFileProviderItemVersion {
	/** The initializer token objects NSFileProviderItemVersion answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { contentVersion: NSData; metadataVersion: NSData; };
}

export const enum NSFileProviderKnownFolders {

	Desktop = 1,

	Documents = 2
}

/**
 * @since 11.0
 */
export class NSFileProviderManager extends NSObject {

	static addDomainCompletionHandler(domain: NSFileProviderDomain, completionHandler: (p1: NSError | null) => void): void;

	static getDomainsWithCompletionHandler(completionHandler: (p1: NSArray<NSFileProviderDomain>, p2: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	static getIdentifierForUserVisibleFileAtURLCompletionHandler(url: NSURL, completionHandler: (p1: string | null, p2: string | null, p3: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	static importDomainFromDirectoryAtURLCompletionHandler(domain: NSFileProviderDomain, url: NSURL, completionHandler: (p1: NSError | null) => void): void;

	static managerForDomain(domain: NSFileProviderDomain): NSFileProviderManager;

	/**
	 * @since 11.0
	 */
	static placeholderURLForURL(url: NSURL): NSURL;

	static removeAllDomainsWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	static removeDomainCompletionHandler(domain: NSFileProviderDomain, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	static removeDomainModeCompletionHandler(domain: NSFileProviderDomain, mode: NSFileProviderDomainRemovalMode, completionHandler: (p1: NSURL, p2: NSError | null) => void): void;

	/**
	 * @since 11.0
	 */
	static writePlaceholderAtURLWithMetadataError(placeholderURL: NSURL, metadata: NSFileProviderItem, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 11.0
	 */
	readonly documentStorageURL: NSURL;

	/**
	 * @since 11.0
	 */
	readonly providerIdentifier: string;

	static readonly defaultManager: NSFileProviderManager;

	/**
	 * @since 16.0
	 */
	enumeratorForMaterializedItems(): NSFileProviderEnumerator;

	/**
	 * @since 16.0
	 */
	enumeratorForPendingItems(): NSFileProviderPendingSetEnumerator;

	/**
	 * @since 16.0
	 */
	evictItemWithIdentifierCompletionHandler(itemIdentifier: string, completionHandler: (p1: NSError | null) => void): void;

	getServiceWithNameItemIdentifierCompletionHandler(serviceName: string, itemIdentifier: string, completionHandler: (p1: NSFileProviderService, p2: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	getUserVisibleURLForItemIdentifierCompletionHandler(itemIdentifier: string, completionHandler: (p1: NSURL | null, p2: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	globalProgressForKind(kind: string): NSProgress;

	/**
	 * @since 16.0
	 */
	listAvailableTestingOperationsWithError(error?: interop.Reference<NSError>): NSArray<NSFileProviderTestingOperation> | null;

	registerURLSessionTaskForItemWithIdentifierCompletionHandler(task: NSURLSessionTask, identifier: string, completion: (p1: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	reimportItemsBelowItemWithIdentifierCompletionHandler(itemIdentifier: string, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	requestModificationOfFieldsForItemWithIdentifierOptionsCompletionHandler(fields: NSFileProviderItemFields, itemIdentifier: string, options: NSFileProviderModifyItemOptions, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	runTestingOperationsError(operations: NSArray<NSFileProviderTestingOperation> | NSFileProviderTestingOperation[], error?: interop.Reference<NSError>): NSDictionary<NSFileProviderTestingOperation, NSError> | null;

	signalEnumeratorForContainerItemIdentifierCompletionHandler(containerItemIdentifier: string, completion: (p1: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	signalErrorResolvedCompletionHandler(error: NSError, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	temporaryDirectoryURLWithError(error?: interop.Reference<NSError>): NSURL | null;

	/**
	 * @since 16.0
	 */
	waitForChangesOnItemsBelowItemWithIdentifierCompletionHandler(itemIdentifier: string, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	waitForStabilizationWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;
}

export namespace NSFileProviderManager {
	/** The initializer token objects NSFileProviderManager answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 16.0
 */
export var NSFileProviderMaterializedSetDidChange: string;

/**
 * @since 16.0
 */
export const enum NSFileProviderModifyItemOptions {

	MayAlreadyExist = 1,

	FailOnConflict = 2,

	IsImmediateUploadRequestByPresentingApplication = 4
}

export const enum NSFileProviderNamespacePolicy {

	Inherited = 0,

	MaterializeLazily = 1,

	MaterializeEagerly = 2
}

/**
 * @since 16.0
 */
export var NSFileProviderPendingSetDidChange: string;

/**
 * @since 16.0
 */
export interface NSFileProviderPendingSetEnumerator extends NSFileProviderEnumerator {

	domainVersion: NSFileProviderDomainVersion | null;

	/**
	 * @since 16.0
	 */
	maximumSizeReached: boolean;

	refreshInterval: number;
}
export var NSFileProviderPendingSetEnumerator: {

	prototype: NSFileProviderPendingSetEnumerator;
};

/**
 * @since 16.0
 */
export interface NSFileProviderReplicatedExtension extends NSFileProviderEnumerating, NSObjectProtocol {

	createItemBasedOnTemplateFieldsContentsOptionsRequestCompletionHandler(itemTemplate: NSFileProviderItem, fields: NSFileProviderItemFields, url: NSURL | null, options: NSFileProviderCreateItemOptions, request: NSFileProviderRequest, completionHandler: (p1: NSFileProviderItem | null, p2: NSFileProviderItemFields, p3: boolean, p4: NSError | null) => void): NSProgress;

	deleteItemWithIdentifierBaseVersionOptionsRequestCompletionHandler(identifier: string, version: NSFileProviderItemVersion, options: NSFileProviderDeleteItemOptions, request: NSFileProviderRequest, completionHandler: (p1: NSError | null) => void): NSProgress;

	fetchContentsForItemWithIdentifierVersionRequestCompletionHandler(itemIdentifier: string, requestedVersion: NSFileProviderItemVersion | null, request: NSFileProviderRequest, completionHandler: (p1: NSURL | null, p2: NSFileProviderItem | null, p3: NSError | null) => void): NSProgress;

	importDidFinishWithCompletionHandler?(completionHandler: () => void): void;

	initWithDomain?(domain: NSFileProviderDomain): NSFileProviderReplicatedExtension;

	invalidate(): void;

	itemForIdentifierRequestCompletionHandler(identifier: string, request: NSFileProviderRequest, completionHandler: (p1: NSFileProviderItem | null, p2: NSError | null) => void): NSProgress;

	materializedItemsDidChangeWithCompletionHandler?(completionHandler: () => void): void;

	modifyItemBaseVersionChangedFieldsContentsOptionsRequestCompletionHandler(item: NSFileProviderItem, version: NSFileProviderItemVersion, changedFields: NSFileProviderItemFields, newContents: NSURL | null, options: NSFileProviderModifyItemOptions, request: NSFileProviderRequest, completionHandler: (p1: NSFileProviderItem | null, p2: NSFileProviderItemFields, p3: boolean, p4: NSError | null) => void): NSProgress;

	/**
	 * @since 16.0
	 */
	pendingItemsDidChangeWithCompletionHandler?(completionHandler: () => void): void;
}
export var NSFileProviderReplicatedExtension: {

	prototype: NSFileProviderReplicatedExtension;
};

/**
 * @since 16.0
 */
export class NSFileProviderRequest extends NSObject {

	/**
	 * @since 16.0
	 */
	readonly domainVersion: NSFileProviderDomainVersion | null;

	readonly isFileViewerRequest: boolean;

	readonly isSystemRequest: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSFileProviderRequest.Initializers>);
}

export namespace NSFileProviderRequest {
	/** The initializer token objects NSFileProviderRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export var NSFileProviderRootContainerItemIdentifier: string;

/**
 * @since 11.0
 */
export interface NSFileProviderServiceSource {

	/**
	 * @since 16.0
	 */
	restricted?: boolean;

	serviceName: string;

	makeListenerEndpointAndReturnError(error?: interop.Reference<NSError>): NSXPCListenerEndpoint | null;
}
export var NSFileProviderServiceSource: {

	prototype: NSFileProviderServiceSource;
};

/**
 * @since 16.0
 */
export interface NSFileProviderServicing extends NSObjectProtocol {

	supportedServiceSourcesForItemIdentifierCompletionHandler(itemIdentifier: string, completionHandler: (p1: NSArray<NSFileProviderServiceSource> | null, p2: NSError | null) => void): NSProgress;
}
export var NSFileProviderServicing: {

	prototype: NSFileProviderServicing;
};

/**
 * @since 16.0
 */
export interface NSFileProviderTestingChildrenEnumeration extends NSFileProviderTestingOperation {

	itemIdentifier: string;

	side: NSFileProviderTestingOperationSide;
}
export var NSFileProviderTestingChildrenEnumeration: {

	prototype: NSFileProviderTestingChildrenEnumeration;
};

/**
 * @since 16.0
 */
export interface NSFileProviderTestingCollisionResolution extends NSFileProviderTestingOperation {

	renamedItem: NSFileProviderItem;

	side: NSFileProviderTestingOperationSide;
}
export var NSFileProviderTestingCollisionResolution: {

	prototype: NSFileProviderTestingCollisionResolution;
};

/**
 * @since 16.0
 */
export interface NSFileProviderTestingContentFetch extends NSFileProviderTestingOperation {

	itemIdentifier: string;

	side: NSFileProviderTestingOperationSide;
}
export var NSFileProviderTestingContentFetch: {

	prototype: NSFileProviderTestingContentFetch;
};

/**
 * @since 16.0
 */
export interface NSFileProviderTestingCreation extends NSFileProviderTestingOperation {

	domainVersion: NSFileProviderDomainVersion | null;

	sourceItem: NSFileProviderItem;

	targetSide: NSFileProviderTestingOperationSide;
}
export var NSFileProviderTestingCreation: {

	prototype: NSFileProviderTestingCreation;
};

/**
 * @since 16.0
 */
export interface NSFileProviderTestingDeletion extends NSFileProviderTestingOperation {

	domainVersion: NSFileProviderDomainVersion | null;

	sourceItemIdentifier: string;

	targetItemBaseVersion: NSFileProviderItemVersion;

	targetItemIdentifier: string;

	targetSide: NSFileProviderTestingOperationSide;
}
export var NSFileProviderTestingDeletion: {

	prototype: NSFileProviderTestingDeletion;
};

/**
 * @since 16.0
 */
export interface NSFileProviderTestingIngestion extends NSFileProviderTestingOperation {

	item: NSFileProviderItem | null;

	itemIdentifier: string;

	side: NSFileProviderTestingOperationSide;
}
export var NSFileProviderTestingIngestion: {

	prototype: NSFileProviderTestingIngestion;
};

/**
 * @since 16.0
 */
export interface NSFileProviderTestingLookup extends NSFileProviderTestingOperation {

	itemIdentifier: string;

	side: NSFileProviderTestingOperationSide;
}
export var NSFileProviderTestingLookup: {

	prototype: NSFileProviderTestingLookup;
};

/**
 * @since 16.0
 */
export interface NSFileProviderTestingModification extends NSFileProviderTestingOperation {

	changedFields: NSFileProviderItemFields;

	domainVersion: NSFileProviderDomainVersion | null;

	sourceItem: NSFileProviderItem;

	targetItemBaseVersion: NSFileProviderItemVersion;

	targetItemIdentifier: string;

	targetSide: NSFileProviderTestingOperationSide;
}
export var NSFileProviderTestingModification: {

	prototype: NSFileProviderTestingModification;
};

/**
 * @since 16.0
 */
export interface NSFileProviderTestingOperation extends NSObjectProtocol {

	type: NSFileProviderTestingOperationType;

	asChildrenEnumeration(): NSFileProviderTestingChildrenEnumeration | null;

	asCollisionResolution(): NSFileProviderTestingCollisionResolution | null;

	asContentFetch(): NSFileProviderTestingContentFetch | null;

	asCreation(): NSFileProviderTestingCreation | null;

	asDeletion(): NSFileProviderTestingDeletion | null;

	asIngestion(): NSFileProviderTestingIngestion | null;

	asLookup(): NSFileProviderTestingLookup | null;

	asModification(): NSFileProviderTestingModification | null;
}
export var NSFileProviderTestingOperation: {

	prototype: NSFileProviderTestingOperation;
};

/**
 * @since 16.0
 */
export const enum NSFileProviderTestingOperationSide {

	Disk = 0,

	FileProvider = 1
}

/**
 * @since 16.0
 */
export const enum NSFileProviderTestingOperationType {

	Ingestion = 0,

	Lookup = 1,

	Creation = 2,

	Modification = 3,

	Deletion = 4,

	ContentFetch = 5,

	ChildrenEnumeration = 6,

	CollisionResolution = 7
}

/**
 * @since 16.0
 */
export interface NSFileProviderThumbnailing extends NSObjectProtocol {

	fetchThumbnailsForItemIdentifiersRequestedSizePerThumbnailCompletionHandlerCompletionHandler(itemIdentifiers: NSArray<string> | string[], size: CGSize, perThumbnailCompletionHandler: (p1: string, p2: NSData | null, p3: NSError | null) => void, completionHandler: (p1: NSError | null) => void): NSProgress;
}
export var NSFileProviderThumbnailing: {

	prototype: NSFileProviderThumbnailing;
};

/**
 * @since 16.0
 */
export var NSFileProviderTrashContainerItemIdentifier: string;

export interface NSFileProviderTypeAndCreator {
	type: number;
	creator: number;
}
export var NSFileProviderTypeAndCreator: interop.StructType<NSFileProviderTypeAndCreator>;

/**
 * @since 26.0
 */
export var NSFileProviderUserInfoExperimentIDKey: string;

/**
 * @since 11.0
 */
export var NSFileProviderWorkingSetContainerItemIdentifier: string;
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { NSFileProviderItem } from "ns:native/ios/FileProvider";

export namespace NSError {

	/**
	 * @since 11.0
	 */
	function fileProviderErrorForCollisionWithItem(existingItem: NSFileProviderItem): NSError;

	/**
	 * @since 11.0
	 */
	function fileProviderErrorForNonExistentItemWithIdentifier(itemIdentifier: string): NSError;

	/**
	 * @since 16.0
	 */
	function fileProviderErrorForRejectedDeletionOfItem(updatedVersion: NSFileProviderItem): NSError;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/FileProvider": typeof import("ns:native/ios/FileProvider");
	}
}

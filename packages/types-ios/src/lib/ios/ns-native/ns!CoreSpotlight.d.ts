/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UniformTypeIdentifiers.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CoreSpotlight" {
import type * as interop from "ns:interop";
import { NSArray, NSAttributedString, NSCoder, NSComparisonResult, NSCopying, NSData, NSDictionary, NSError, NSExtensionContext, NSExtensionRequestHandling, NSSecureCoding, NSString, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UTType } from "ns:native/ios/UniformTypeIdentifiers";
export * from "ns:native/ios/UniformTypeIdentifiers";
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
 * @since 15.0
 */
export var CSActionIdentifier: string;

/**
 * @since 9.0
 */
export class CSCustomAttributeKey extends NSObject implements NSCopying, NSSecureCoding {

	readonly keyName: string;

	readonly multiValued: boolean;

	readonly searchable: boolean;

	readonly searchableByDefault: boolean;

	readonly unique: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { keyName: string; });

	constructor(o: { keyName: string; searchable: boolean; searchableByDefault: boolean; unique: boolean; multiValued: boolean; });

	constructor(args: interop.Args<{}, CSCustomAttributeKey.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithKeyName(keyName: string): this;

	initWithKeyNameSearchableSearchableByDefaultUniqueMultiValued(keyName: string, searchable: boolean, searchableByDefault: boolean, unique: boolean, multiValued: boolean): this;
}

export namespace CSCustomAttributeKey {
	/** The initializer token objects CSCustomAttributeKey answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { keyName: string; } | { keyName: string; searchable: boolean; searchableByDefault: boolean; unique: boolean; multiValued: boolean; };
}

/**
 * @since 15.0
 */
export class CSImportExtension extends NSObject implements NSExtensionRequestHandling {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CSImportExtension.Initializers>);

	beginRequestWithExtensionContext(context: NSExtensionContext): void;

	updateAttributesForFileAtURLError(attributes: CSSearchableItemAttributeSet, contentURL: NSURL, error?: interop.Reference<NSError>): boolean;
}

export namespace CSImportExtension {
	/** The initializer token objects CSImportExtension answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export const enum CSIndexErrorCode {

	UnknownError = -1,

	IndexUnavailableError = -1000,

	InvalidItemError = -1001,

	InvalidClientStateError = -1002,

	RemoteConnectionError = -1003,

	QuotaExceeded = -1004,

	IndexingUnsupported = -1005,

	MismatchedClientState = -1006
}

/**
 * @since 9.0
 */
export var CSIndexErrorDomain: string;

/**
 * @since 9.0
 */
export class CSIndexExtensionRequestHandler extends NSObject implements CSSearchableIndexDelegate, NSExtensionRequestHandling {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CSIndexExtensionRequestHandler.Initializers>);

	beginRequestWithExtensionContext(context: NSExtensionContext): void;

	/**
	 * @since 11.0
	 */
	dataForSearchableIndexItemIdentifierTypeIdentifierError(searchableIndex: CSSearchableIndex, itemIdentifier: string, typeIdentifier: string, error?: interop.Reference<NSError>): NSData | null;

	/**
	 * @since 11.0
	 */
	fileURLForSearchableIndexItemIdentifierTypeIdentifierInPlaceError(searchableIndex: CSSearchableIndex, itemIdentifier: string, typeIdentifier: string, inPlace: boolean, error?: interop.Reference<NSError>): NSURL | null;

	searchableIndexDidFinishThrottle(searchableIndex: CSSearchableIndex): void;

	searchableIndexDidThrottle(searchableIndex: CSSearchableIndex): void;

	searchableIndexReindexAllSearchableItemsWithAcknowledgementHandler(searchableIndex: CSSearchableIndex, acknowledgementHandler: () => void): void;

	searchableIndexReindexSearchableItemsWithIdentifiersAcknowledgementHandler(searchableIndex: CSSearchableIndex, identifiers: NSArray<string> | string[], acknowledgementHandler: () => void): void;

	/**
	 * @since 18.4
	 */
	searchableItemsDidUpdate(items: NSArray<CSSearchableItem> | CSSearchableItem[]): void;

	/**
	 * @since 27.0
	 */
	searchableItemsForIdentifiersProtectionClassSearchableItemsHandler(identifiers: NSArray<string> | string[], protectionClass: string, searchableItemsHandler: (p1: NSArray<CSSearchableItem>) => void): void;

	/**
	 * @since 18.4
	 */
	searchableItemsForIdentifiersSearchableItemsHandler(identifiers: NSArray<string> | string[], searchableItemsHandler: (p1: NSArray<CSSearchableItem>) => void): void;
}

export namespace CSIndexExtensionRequestHandler {
	/** The initializer token objects CSIndexExtensionRequestHandler answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class CSLocalizedString extends NSString {

	static objectWithItemProviderDataTypeIdentifierError(data: NSData, typeIdentifier: string, error?: interop.Reference<NSError>): CSLocalizedString; // inherited from NSItemProviderReading

	static string(): CSLocalizedString; // inherited from NSString

	static stringWithCStringEncoding(cString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, enc: number): CSLocalizedString; // inherited from NSString

	static stringWithCharactersLength(characters: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView, length: number): CSLocalizedString; // inherited from NSString

	static stringWithContentsOfFileEncodingError(path: string, enc: number, error?: interop.Reference<NSError>): CSLocalizedString; // inherited from NSString

	static stringWithContentsOfFileUsedEncodingError(path: string, enc: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): CSLocalizedString; // inherited from NSString

	static stringWithContentsOfURLEncodingError(url: NSURL, enc: number, error?: interop.Reference<NSError>): CSLocalizedString; // inherited from NSString

	static stringWithContentsOfURLUsedEncodingError(url: NSURL, enc: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): CSLocalizedString; // inherited from NSString

	static stringWithString(string: string): CSLocalizedString; // inherited from NSString

	static stringWithUTF8String(nullTerminatedCString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): CSLocalizedString; // inherited from NSString

	constructor(); // inherited from NSObject

	constructor(o: { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; }); // inherited from NSString

	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null; }); // inherited from NSString

	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; freeWhenDone: boolean; }); // inherited from NSString

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSString

	constructor(o: { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; encoding: number; }); // inherited from NSString

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; }); // inherited from NSString

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { CStringNoCopy: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; freeWhenDone: boolean; }); // inherited from NSString

	constructor(o: { characters: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; }); // inherited from NSString

	constructor(o: { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; deallocator: (p1: interop.Pointer | interop.Reference<string> | null, p2: number) => void | null; }); // inherited from NSString

	constructor(o: { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; freeWhenDone: boolean; }); // inherited from NSString

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { contentsOfFile: string; }); // inherited from NSString

	constructor(o: { contentsOfFile: string; encoding: number; }); // inherited from NSString

	constructor(o: { contentsOfFile: string; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSString

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { contentsOfURL: NSURL; }); // inherited from NSString

	constructor(o: { contentsOfURL: NSURL; encoding: number; }); // inherited from NSString

	constructor(o: { contentsOfURL: NSURL; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSString

	constructor(o: { data: NSData; encoding: number; }); // inherited from NSString

	constructor(o: { localizedStrings: NSDictionary<any, any>; });

	constructor(o: { string: string; }); // inherited from NSString

	constructor(o: { UTF8String: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSString

	constructor(args: interop.Args<{}, CSLocalizedString.Initializers>);

	initWithLocalizedStrings(localizedStrings: NSDictionary<any, any>): this;

	localizedString(): string;
}

export namespace CSLocalizedString {
	/** The initializer token objects CSLocalizedString answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; freeWhenDone: boolean; } | { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; } | { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; encoding: number; } | { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; } | { CStringNoCopy: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; freeWhenDone: boolean; } | { characters: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; } | { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; deallocator: (p1: interop.Pointer | interop.Reference<string> | null, p2: number) => void | null; } | { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; freeWhenDone: boolean; } | { coder: NSCoder; } | { contentsOfFile: string; } | { contentsOfFile: string; encoding: number; } | { contentsOfFile: string; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; } | { contentsOfURL: NSURL; } | { contentsOfURL: NSURL; encoding: number; } | { contentsOfURL: NSURL; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; } | { data: NSData; encoding: number; } | { localizedStrings: NSDictionary<any, any>; } | { string: string; } | { UTF8String: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; };
}

/**
 * @since 9.0
 */
export var CSMailboxArchive: string;

/**
 * @since 9.0
 */
export var CSMailboxDrafts: string;

/**
 * @since 9.0
 */
export var CSMailboxInbox: string;

/**
 * @since 9.0
 */
export var CSMailboxJunk: string;

/**
 * @since 9.0
 */
export var CSMailboxSent: string;

/**
 * @since 9.0
 */
export var CSMailboxTrash: string;

/**
 * @since 9.0
 */
export class CSPerson extends NSObject implements NSCopying, NSSecureCoding {

	contactIdentifier: string | null;

	readonly displayName: string | null;

	readonly handleIdentifier: string;

	readonly handles: NSArray<string>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { displayName: string | null; handles: NSArray<string> | string[]; handleIdentifier: string; });

	constructor(args: interop.Args<{}, CSPerson.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithDisplayNameHandlesHandleIdentifier(displayName: string | null, handles: NSArray<string> | string[], handleIdentifier: string): this;
}

export namespace CSPerson {
	/** The initializer token objects CSPerson answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { displayName: string | null; handles: NSArray<string> | string[]; handleIdentifier: string; };
}

/**
 * @since 10.0
 */
export var CSQueryContinuationActionType: string;

/**
 * @since 10.0
 */
export class CSSearchQuery extends NSObject {

	readonly cancelled: boolean;

	completionHandler: (p1: NSError | null) => void | null;

	readonly foundItemCount: number;

	foundItemsHandler: (p1: NSArray<CSSearchableItem>) => void | null;

	protectionClasses: NSArray<string>;

	/**
	 * @since 10.0
	 * @deprecated 16.0
	 */
	constructor(o: { queryString: string; attributes: NSArray<string> | string[] | null; });

	/**
	 * @since 16.0
	 */
	constructor(o: { queryString: string; queryContext: CSSearchQueryContext | null; });

	constructor(args: interop.Args<{}, CSSearchQuery.Initializers>);

	cancel(): void;

	/**
	 * @since 10.0
	 * @deprecated 16.0
	 */
	initWithQueryStringAttributes(queryString: string, attributes: NSArray<string> | string[] | null): this;

	/**
	 * @since 16.0
	 */
	initWithQueryStringQueryContext(queryString: string, queryContext: CSSearchQueryContext | null): this;

	start(): void;
}

export namespace CSSearchQuery {
	/** The initializer token objects CSSearchQuery answers to, for [interop.initializer.args]. */
	type Initializers = { queryString: string; attributes: NSArray<string> | string[] | null; } | { queryString: string; queryContext: CSSearchQueryContext | null; };
}

/**
 * @since 16.0
 */
export class CSSearchQueryContext extends NSObject implements NSCopying, NSSecureCoding {

	fetchAttributes: NSArray<string>;

	filterQueries: NSArray<string>;

	keyboardLanguage: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CSSearchQueryContext.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CSSearchQueryContext {
	/** The initializer token objects CSSearchQueryContext answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum CSSearchQueryErrorCode {

	Unknown = -2000,

	IndexUnreachable = -2001,

	InvalidQuery = -2002,

	Cancelled = -2003
}

/**
 * @since 10.0
 */
export var CSSearchQueryErrorDomain: string;

/**
 * @since 10.0
 */
export var CSSearchQueryString: string;

/**
 * @since 9.0
 */
export class CSSearchableIndex extends NSObject {

	static defaultSearchableIndex(): CSSearchableIndex;

	static isIndexingAvailable(): boolean;

	indexDelegate: CSSearchableIndexDelegate | null;

	/**
	 * @since 27.0
	 */
	readonly protectionClass: string;

	constructor(); // inherited from NSObject

	constructor(o: { name: string; });

	constructor(o: { name: string; protectionClass: string | null; });

	constructor(args: interop.Args<{}, CSSearchableIndex.Initializers>);

	beginIndexBatch(): void;

	deleteAllSearchableItemsWithCompletionHandler(completionHandler: (p1: NSError | null) => void | null): void;

	deleteSearchableItemsWithDomainIdentifiersCompletionHandler(domainIdentifiers: NSArray<string> | string[], completionHandler: (p1: NSError | null) => void | null): void;

	deleteSearchableItemsWithIdentifiersCompletionHandler(identifiers: NSArray<string> | string[], completionHandler: (p1: NSError | null) => void | null): void;

	endIndexBatchWithClientStateCompletionHandler(clientState: NSData, completionHandler: (p1: NSError | null) => void | null): void;

	/**
	 * @since 18.0
	 */
	endIndexBatchWithExpectedClientStateNewClientStateCompletionHandler(expectedClientState: NSData | null, newClientState: NSData, completionHandler: (p1: NSError | null) => void | null): void;

	fetchLastClientStateWithCompletionHandler(completionHandler: (p1: NSData | null, p2: NSError | null) => void): void;

	indexSearchableItemsCompletionHandler(items: NSArray<CSSearchableItem> | CSSearchableItem[], completionHandler: (p1: NSError | null) => void | null): void;

	initWithName(name: string): this;

	initWithNameProtectionClass(name: string, protectionClass: string | null): this;
}

export namespace CSSearchableIndex {
	/** The initializer token objects CSSearchableIndex answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { name: string; } | { name: string; protectionClass: string | null; };
}

/**
 * @since 9.0
 */
export interface CSSearchableIndexDelegate extends NSObjectProtocol {

	/**
	 * @since 11.0
	 */
	dataForSearchableIndexItemIdentifierTypeIdentifierError?(searchableIndex: CSSearchableIndex, itemIdentifier: string, typeIdentifier: string, error?: interop.Reference<NSError>): NSData | null;

	/**
	 * @since 11.0
	 */
	fileURLForSearchableIndexItemIdentifierTypeIdentifierInPlaceError?(searchableIndex: CSSearchableIndex, itemIdentifier: string, typeIdentifier: string, inPlace: boolean, error?: interop.Reference<NSError>): NSURL | null;

	searchableIndexDidFinishThrottle?(searchableIndex: CSSearchableIndex): void;

	searchableIndexDidThrottle?(searchableIndex: CSSearchableIndex): void;

	searchableIndexReindexAllSearchableItemsWithAcknowledgementHandler(searchableIndex: CSSearchableIndex, acknowledgementHandler: () => void): void;

	searchableIndexReindexSearchableItemsWithIdentifiersAcknowledgementHandler(searchableIndex: CSSearchableIndex, identifiers: NSArray<string> | string[], acknowledgementHandler: () => void): void;

	/**
	 * @since 18.4
	 */
	searchableItemsDidUpdate?(items: NSArray<CSSearchableItem> | CSSearchableItem[]): void;

	/**
	 * @since 27.0
	 */
	searchableItemsForIdentifiersProtectionClassSearchableItemsHandler?(identifiers: NSArray<string> | string[], protectionClass: string, searchableItemsHandler: (p1: NSArray<CSSearchableItem>) => void): void;

	/**
	 * @since 18.4
	 */
	searchableItemsForIdentifiersSearchableItemsHandler?(identifiers: NSArray<string> | string[], searchableItemsHandler: (p1: NSArray<CSSearchableItem>) => void): void;
}
export var CSSearchableIndexDelegate: {

	prototype: CSSearchableIndexDelegate;
};

/**
 * @since 27.0
 */
export class CSSearchableIndexDescription extends NSObject implements NSCopying, NSSecureCoding {

	readonly protectionClass: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CSSearchableIndexDescription.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CSSearchableIndexDescription {
	/** The initializer token objects CSSearchableIndexDescription answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class CSSearchableItem extends NSObject implements NSCopying, NSSecureCoding {

	attributeSet: CSSearchableItemAttributeSet;

	domainIdentifier: string | null;

	expirationDate: Date;

	isUpdate: boolean;

	uniqueIdentifier: string;

	/**
	 * @since 18.4
	 */
	updateListenerOptions: CSSearchableItemUpdateListenerOptions;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { uniqueIdentifier: string | null; domainIdentifier: string | null; attributeSet: CSSearchableItemAttributeSet; });

	constructor(args: interop.Args<{}, CSSearchableItem.Initializers>);

	/**
	 * @since 16.0
	 */
	compareByRank(other: CSSearchableItem): NSComparisonResult;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithUniqueIdentifierDomainIdentifierAttributeSet(uniqueIdentifier: string | null, domainIdentifier: string | null, attributeSet: CSSearchableItemAttributeSet): this;
}

export namespace CSSearchableItem {
	/** The initializer token objects CSSearchableItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { uniqueIdentifier: string | null; domainIdentifier: string | null; attributeSet: CSSearchableItemAttributeSet; };
}

/**
 * @since 9.0
 */
export var CSSearchableItemActionType: string;

/**
 * @since 9.0
 */
export var CSSearchableItemActivityIdentifier: string;

/**
 * @since 9.0
 */
export class CSSearchableItemAttributeSet extends NSObject implements NSCopying, NSSecureCoding {

	EXIFGPSVersion: string | null;

	EXIFVersion: string | null;

	GPSAreaInformation: string | null;

	GPSDOP: number | null;

	GPSDateStamp: Date | null;

	GPSDestBearing: number | null;

	GPSDestDistance: number | null;

	GPSDestLatitude: number | null;

	GPSDestLongitude: number | null;

	GPSDifferental: number | null;

	GPSMapDatum: string | null;

	GPSMeasureMode: string | null;

	GPSProcessingMethod: string | null;

	GPSStatus: string | null;

	GPSTrack: number | null;

	HTMLContentData: NSData | null;

	ISOSpeed: number | null;

	URL: NSURL | null;

	accountHandles: NSArray<string> | null;

	accountIdentifier: string | null;

	acquisitionMake: string | null;

	acquisitionModel: string | null;

	/**
	 * @since 15.0
	 */
	actionIdentifiers: NSArray<string>;

	addedDate: Date | null;

	additionalRecipients: NSArray<CSPerson> | null;

	album: string | null;

	allDay: number | null;

	alternateNames: NSArray<string> | null;

	altitude: number | null;

	aperture: number | null;

	artist: string | null;

	audiences: NSArray<string> | null;

	audioBitRate: number | null;

	audioChannelCount: number | null;

	audioEncodingApplication: string | null;

	audioSampleRate: number | null;

	audioTrackNumber: number | null;

	authorAddresses: NSArray<string> | null;

	authorEmailAddresses: NSArray<string> | null;

	authorNames: NSArray<string> | null;

	authors: NSArray<CSPerson> | null;

	bitsPerSample: number | null;

	cameraOwner: string | null;

	city: string | null;

	codecs: NSArray<string> | null;

	colorSpace: string | null;

	comment: string | null;

	completionDate: Date | null;

	composer: string | null;

	contactKeywords: NSArray<string> | null;

	containerDisplayName: string | null;

	containerIdentifier: string | null;

	containerOrder: number | null;

	containerTitle: string | null;

	contentCreationDate: Date | null;

	contentDescription: string | null;

	contentModificationDate: Date | null;

	contentRating: number | null;

	contentSources: NSArray<string> | null;

	contentType: string | null;

	contentTypeTree: NSArray<string> | null;

	contentURL: NSURL | null;

	contributors: NSArray<string> | null;

	copyright: string | null;

	country: string | null;

	coverage: NSArray<string> | null;

	creator: string | null;

	/**
	 * @since 15.0
	 */
	darkThumbnailURL: NSURL | null;

	deliveryType: number | null;

	director: string | null;

	displayName: string | null;

	/**
	 * @since 10.0
	 */
	domainIdentifier: string | null;

	downloadedDate: Date | null;

	dueDate: Date | null;

	duration: number | null;

	editors: NSArray<string> | null;

	emailAddresses: NSArray<string> | null;

	emailHeaders: NSDictionary<string, NSArray<any>> | null;

	encodingApplications: NSArray<string> | null;

	endDate: Date | null;

	exposureMode: number | null;

	exposureProgram: string | null;

	exposureTime: number | null;

	exposureTimeString: string | null;

	fNumber: number | null;

	fileSize: number | null;

	flashOn: number | null;

	focalLength: number | null;

	focalLength35mm: number | null;

	fontNames: NSArray<string> | null;

	/**
	 * @since 10.0
	 */
	fullyFormattedAddress: string | null;

	generalMIDISequence: number | null;

	genre: string | null;

	hasAlphaChannel: number | null;

	headline: string | null;

	hiddenAdditionalRecipients: NSArray<CSPerson> | null;

	identifier: string | null;

	imageDirection: number | null;

	importantDates: NSArray<Date> | null;

	information: string | null;

	instantMessageAddresses: NSArray<string> | null;

	instructions: string | null;

	/**
	 * @since 18.4
	 */
	readonly isPriority: number | null;

	keySignature: string | null;

	keywords: NSArray<string> | null;

	kind: string | null;

	languages: NSArray<string> | null;

	lastUsedDate: Date | null;

	latitude: number | null;

	layerNames: NSArray<string> | null;

	lensModel: string | null;

	likelyJunk: number;

	local: number | null;

	longitude: number | null;

	lyricist: string | null;

	mailboxIdentifiers: NSArray<string> | null;

	maxAperture: number | null;

	mediaTypes: NSArray<string> | null;

	metadataModificationDate: Date | null;

	meteringMode: string | null;

	musicalGenre: string | null;

	musicalInstrumentCategory: string | null;

	musicalInstrumentName: string | null;

	namedLocation: string | null;

	organizations: NSArray<string> | null;

	orientation: number | null;

	originalFormat: string | null;

	originalSource: string | null;

	pageCount: number | null;

	pageHeight: number | null;

	pageWidth: number | null;

	participants: NSArray<string> | null;

	path: string | null;

	performers: NSArray<string> | null;

	phoneNumbers: NSArray<string> | null;

	pixelCount: number | null;

	pixelHeight: number | null;

	pixelWidth: number | null;

	playCount: number | null;

	/**
	 * @since 10.0
	 */
	postalCode: string | null;

	primaryRecipients: NSArray<CSPerson> | null;

	producer: string | null;

	profileName: string | null;

	projects: NSArray<string> | null;

	/**
	 * @since 11.0
	 */
	providerDataTypeIdentifiers: NSArray<string> | null;

	/**
	 * @since 11.0
	 */
	providerFileTypeIdentifiers: NSArray<string> | null;

	/**
	 * @since 11.0
	 */
	providerInPlaceFileTypeIdentifiers: NSArray<string> | null;

	publishers: NSArray<string> | null;

	/**
	 * @since 11.0
	 */
	rankingHint: number | null;

	rating: number | null;

	ratingDescription: string | null;

	recipientAddresses: NSArray<string> | null;

	recipientEmailAddresses: NSArray<string> | null;

	recipientNames: NSArray<string> | null;

	recordingDate: Date | null;

	redEyeOn: number | null;

	relatedUniqueIdentifier: string | null;

	resolutionHeightDPI: number | null;

	resolutionWidthDPI: number | null;

	rights: string | null;

	role: string | null;

	securityMethod: string | null;

	/**
	 * @since 15.0
	 */
	sharedItemContentType: UTType | null;

	speed: number | null;

	startDate: Date | null;

	stateOrProvince: string | null;

	streamable: number | null;

	/**
	 * @since 10.0
	 */
	subThoroughfare: string | null;

	subject: string | null;

	supportsNavigation: number | null;

	supportsPhoneCall: number | null;

	tempo: number | null;

	textContent: string | null;

	/**
	 * @since 18.4
	 */
	readonly textContentSummary: string | null;

	theme: string | null;

	/**
	 * @since 10.0
	 */
	thoroughfare: string | null;

	thumbnailData: NSData | null;

	thumbnailURL: NSURL | null;

	timeSignature: string | null;

	timestamp: Date | null;

	title: string | null;

	totalBitRate: number | null;

	/**
	 * @since 18.4
	 */
	transcribedTextContent: string | null;

	/**
	 * @since 11.0
	 */
	userCreated: number | null;

	/**
	 * @since 11.0
	 */
	userCurated: number | null;

	/**
	 * @since 11.0
	 */
	userOwned: number | null;

	version: string | null;

	videoBitRate: number | null;

	/**
	 * @since 10.0
	 */
	weakRelatedUniqueIdentifier: string | null;

	whiteBalance: number | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 14.0
	 */
	constructor(o: { contentType: UTType; });

	/**
	 * @since 9.0
	 * @deprecated 100000
	 */
	constructor(o: { itemContentType: string; });

	constructor(args: interop.Args<{}, CSSearchableItemAttributeSet.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 14.0
	 */
	initWithContentType(contentType: UTType): this;

	/**
	 * @since 9.0
	 * @deprecated 100000
	 */
	initWithItemContentType(itemContentType: string): this;

	setValueForCustomKey(value: NSSecureCoding | null, key: CSCustomAttributeKey): void;

	valueForCustomKey(key: CSCustomAttributeKey): NSSecureCoding | null;
}

export namespace CSSearchableItemAttributeSet {
	/** The initializer token objects CSSearchableItemAttributeSet answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { contentType: UTType; } | { itemContentType: string; };
}

/**
 * @since 18.4
 */
export const enum CSSearchableItemUpdateListenerOptions {

	Default = 0,

	Summarization = 2,

	Priority = 4
}

/**
 * @since 16.0
 */
export class CSSuggestion extends NSObject implements NSCopying, NSSecureCoding {

	readonly localizedAttributedSuggestion: NSAttributedString;

	readonly suggestionKind: CSSuggestionKind;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CSSuggestion.Initializers>);

	compare(other: CSSuggestion): NSComparisonResult;

	compareByRank(other: CSSuggestion): NSComparisonResult;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CSSuggestion {
	/** The initializer token objects CSSuggestion answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export var CSSuggestionHighlightAttributeName: string;

export const enum CSSuggestionKind {

	None = 0,

	Custom = 1,

	Default = 2
}

export const enum CSUserInteraction {

	Select = 0,

	Default = 0,

	Focus = 1
}

/**
 * @since 16.0
 */
export class CSUserQuery extends CSSearchQuery {

	/**
	 * @since 18.0
	 */
	static prepare(): void;

	/**
	 * @since 18.0
	 */
	static prepareProtectionClasses(protectionClasses: NSArray<string> | string[]): void;

	readonly foundSuggestionCount: number;

	foundSuggestionsHandler: (p1: NSArray<CSSuggestion>) => void | null;

	/**
	 * @since 10.0
	 * @deprecated 16.0
	 */
	constructor(o: { queryString: string; attributes: NSArray<string> | string[] | null; }); // inherited from CSSearchQuery

	/**
	 * @since 16.0
	 */
	constructor(o: { queryString: string; queryContext: CSSearchQueryContext | null; }); // inherited from CSSearchQuery

	constructor(o: { userQueryString: string | null; userQueryContext: CSUserQueryContext | null; });

	constructor(args: interop.Args<{}, CSUserQuery.Initializers>);

	initWithUserQueryStringUserQueryContext(userQueryString: string | null, userQueryContext: CSUserQueryContext | null): this;

	/**
	 * @since 18.0
	 */
	userEngagedWithItemVisibleItemsUserInteractionType(item: CSSearchableItem, visibleItems: NSArray<CSSearchableItem> | CSSearchableItem[], userInteractionType: CSUserInteraction): void;

	/**
	 * @since 18.0
	 */
	userEngagedWithSuggestionVisibleSuggestionsUserInteractionType(suggestion: CSSuggestion, visibleSuggestions: NSArray<CSSuggestion> | CSSuggestion[], userInteractionType: CSUserInteraction): void;
}

export namespace CSUserQuery {
	/** The initializer token objects CSUserQuery answers to, for [interop.initializer.args]. */
	type Initializers = { queryString: string; attributes: NSArray<string> | string[] | null; } | { queryString: string; queryContext: CSSearchQueryContext | null; } | { userQueryString: string | null; userQueryContext: CSUserQueryContext | null; };
}

/**
 * @since 16.0
 */
export class CSUserQueryContext extends CSSearchQueryContext {

	static userQueryContext(): CSUserQueryContext;

	static userQueryContextWithCurrentSuggestion(currentSuggestion: CSSuggestion | null): CSUserQueryContext;

	/**
	 * @since 18.0
	 */
	disableSemanticSearch: boolean;

	enableRankedResults: boolean;

	/**
	 * @since 18.0
	 */
	maxRankedResultCount: number;

	maxResultCount: number;

	maxSuggestionCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CSUserQueryContext.Initializers>);
}

export namespace CSUserQueryContext {
	/** The initializer token objects CSUserQueryContext answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export var CoreSpotlightVersionNumber: number;

export var CoreSpotlightVersionString: interop.Reference<number>;
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { CSSearchableItemAttributeSet } from "ns:native/ios/CoreSpotlight";

export interface NSUserActivity {

	contentAttributeSet: CSSearchableItemAttributeSet | null;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreSpotlight": typeof import("ns:native/ios/CoreSpotlight");
	}
}

/// <reference path="./ns!AVFAudio.d.ts" />
/// <reference path="./ns!AVFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UniformTypeIdentifiers.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/ShazamKit" {
import type * as interop from "ns:interop";
import { AVAudioPCMBuffer, AVAudioTime } from "ns:native/ios/AVFAudio";
import { AVAsset } from "ns:native/ios/AVFoundation";
import { NSArray, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSSecureCoding, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/AVFoundation";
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
 * @since 15.0
 */
export class SHCatalog extends NSObject {

	readonly maximumQuerySignatureDuration: number;

	readonly minimumQuerySignatureDuration: number;
}

export namespace SHCatalog {
	/** The initializer token objects SHCatalog answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class SHCustomCatalog extends SHCatalog {

	/**
	 * @since 18.0
	 */
	readonly dataRepresentation: NSData;

	constructor(); // inherited from NSObject

	/**
	 * @since 18.0
	 */
	constructor(o: { dataRepresentation: NSData; });

	constructor(args: interop.Args<{}, SHCustomCatalog.Initializers>);

	addCustomCatalogFromURLError(customCatalogURL: NSURL, error?: interop.Reference<NSError>): boolean;

	addReferenceSignatureRepresentingMediaItemsError(signature: SHSignature, mediaItems: NSArray<SHMediaItem> | SHMediaItem[], error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 18.0
	 */
	initWithDataRepresentationError(dataRepresentation: NSData, error?: interop.Reference<NSError>): this;

	/**
	 * @since 15.0
	 * @deprecated 18.0
	 */
	writeToURLError(destinationURL: NSURL, error?: interop.Reference<NSError>): boolean;
}

export namespace SHCustomCatalog {
	/** The initializer token objects SHCustomCatalog answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { dataRepresentation: NSData; };
}

export const enum SHErrorCode {

	InvalidAudioFormat = 100,

	AudioDiscontinuity = 101,

	SignatureInvalid = 200,

	SignatureDurationInvalid = 201,

	MatchAttemptFailed = 202,

	CustomCatalogInvalid = 300,

	CustomCatalogInvalidURL = 301,

	MediaLibrarySyncFailed = 400,

	InternalError = 500,

	MediaItemFetchFailed = 600
}

/**
 * @since 15.0
 */
export var SHErrorDomain: string;

/**
 * @since 15.0
 */
export class SHMatch extends NSObject implements NSSecureCoding {

	readonly mediaItems: NSArray<SHMatchedMediaItem>;

	readonly querySignature: SHSignature;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SHMatch.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SHMatch {
	/** The initializer token objects SHMatch answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export class SHMatchedMediaItem extends SHMediaItem implements NSSecureCoding {

	static mediaItemWithProperties(properties: NSDictionary<string, any>): SHMatchedMediaItem; // inherited from SHMediaItem

	/**
	 * @since 18.4
	 */
	readonly confidence: number;

	readonly frequencySkew: number;

	readonly matchOffset: number;

	readonly predictedCurrentMatchOffset: number;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SHMatchedMediaItem.Initializers>);
}

export namespace SHMatchedMediaItem {
	/** The initializer token objects SHMatchedMediaItem answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export class SHMediaItem extends NSObject implements NSCopying, NSSecureCoding {

	static fetchMediaItemWithShazamIDCompletionHandler(shazamID: string, completionHandler: (p1: SHMediaItem | null, p2: NSError | null) => void): void;

	static mediaItemWithProperties(properties: NSDictionary<string, any>): SHMediaItem;

	readonly appleMusicID: string | null;

	readonly appleMusicURL: NSURL | null;

	readonly artist: string | null;

	readonly artworkURL: NSURL | null;

	/**
	 * @since 17.0
	 */
	readonly creationDate: Date | null;

	readonly explicitContent: boolean;

	/**
	 * @since 16.0
	 */
	readonly frequencySkewRanges: NSArray<SHRange>;

	readonly genres: NSArray<string>;

	readonly isrc: string | null;

	readonly shazamID: string | null;

	readonly subtitle: string | null;

	/**
	 * @since 16.0
	 */
	readonly timeRanges: NSArray<SHRange>;

	readonly title: string | null;

	readonly videoURL: NSURL | null;

	readonly webURL: NSURL | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SHMediaItem.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	objectForKeyedSubscript(key: string): any;

	valueForProperty(property: string): any;
}

export namespace SHMediaItem {
	/** The initializer token objects SHMediaItem answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export var SHMediaItemAppleMusicID: string;

/**
 * @since 15.0
 */
export var SHMediaItemAppleMusicURL: string;

/**
 * @since 15.0
 */
export var SHMediaItemArtist: string;

/**
 * @since 15.0
 */
export var SHMediaItemArtworkURL: string;

/**
 * @since 18.4
 */
export var SHMediaItemConfidence: string;

/**
 * @since 17.0
 */
export var SHMediaItemCreationDate: string;

/**
 * @since 15.0
 */
export var SHMediaItemExplicitContent: string;

/**
 * @since 15.0
 */
export var SHMediaItemFrequencySkew: string;

/**
 * @since 16.0
 */
export var SHMediaItemFrequencySkewRanges: string;

/**
 * @since 15.0
 */
export var SHMediaItemGenres: string;

/**
 * @since 15.0
 */
export var SHMediaItemISRC: string;

/**
 * @since 15.0
 */
export var SHMediaItemMatchOffset: string;

/**
 * @since 15.0
 */
export var SHMediaItemShazamID: string;

/**
 * @since 15.0
 */
export var SHMediaItemSubtitle: string;

/**
 * @since 16.0
 */
export var SHMediaItemTimeRanges: string;

/**
 * @since 15.0
 */
export var SHMediaItemTitle: string;

/**
 * @since 15.0
 */
export var SHMediaItemVideoURL: string;

/**
 * @since 15.0
 */
export var SHMediaItemWebURL: string;

/**
 * @since 15.0
 * @deprecated 18.0
 */
export class SHMediaLibrary extends NSObject {

	static readonly defaultLibrary: SHMediaLibrary;

	addMediaItemsCompletionHandler(mediaItems: NSArray<SHMediaItem> | SHMediaItem[], completionHandler: (p1: NSError | null) => void): void;
}

export namespace SHMediaLibrary {
	/** The initializer token objects SHMediaLibrary answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 16.0
 */
export class SHRange extends NSObject implements NSCopying, NSSecureCoding {

	static rangeWithLowerBoundUpperBound(lowerBound: number, upperBound: number): SHRange;

	readonly lowerBound: number;

	readonly upperBound: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { lowerBound: number; upperBound: number; });

	constructor(args: interop.Args<{}, SHRange.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithLowerBoundUpperBound(lowerBound: number, upperBound: number): this;
}

export namespace SHRange {
	/** The initializer token objects SHRange answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { lowerBound: number; upperBound: number; };
}

/**
 * @since 15.0
 */
export class SHSession extends NSObject {

	readonly catalog: SHCatalog;

	delegate: SHSessionDelegate | null;

	constructor(); // inherited from NSObject

	constructor(o: { catalog: SHCatalog; });

	constructor(args: interop.Args<{}, SHSession.Initializers>);

	initWithCatalog(catalog: SHCatalog): this;

	matchSignature(signature: SHSignature): void;

	matchStreamingBufferAtTime(buffer: AVAudioPCMBuffer, time: AVAudioTime | null): void;
}

export namespace SHSession {
	/** The initializer token objects SHSession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { catalog: SHCatalog; };
}

/**
 * @since 15.0
 */
export interface SHSessionDelegate extends NSObjectProtocol {

	sessionDidFindMatch?(session: SHSession, match: SHMatch): void;

	sessionDidNotFindMatchForSignatureError?(session: SHSession, signature: SHSignature, error: NSError | null): void;
}
export var SHSessionDelegate: {

	prototype: SHSessionDelegate;
};

/**
 * @since 15.0
 */
export class SHSignature extends NSObject implements NSCopying, NSSecureCoding {

	static signatureWithDataRepresentationError(dataRepresentation: NSData, error?: interop.Reference<NSError>): SHSignature | null;

	readonly dataRepresentation: NSData;

	readonly duration: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { dataRepresentation: NSData; });

	constructor(args: interop.Args<{}, SHSignature.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithDataRepresentationError(dataRepresentation: NSData, error?: interop.Reference<NSError>): this;
}

export namespace SHSignature {
	/** The initializer token objects SHSignature answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { dataRepresentation: NSData; };
}

/**
 * @since 15.0
 */
export class SHSignatureGenerator extends NSObject {

	/**
	 * @since 16.0
	 */
	static generateSignatureFromAssetCompletionHandler(asset: AVAsset, completionHandler: (p1: SHSignature | null, p2: NSError | null) => void): void;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SHSignatureGenerator.Initializers>);

	appendBufferAtTimeError(buffer: AVAudioPCMBuffer, time: AVAudioTime | null, error?: interop.Reference<NSError>): boolean;

	signature(): SHSignature;
}

export namespace SHSignatureGenerator {
	/** The initializer token objects SHSignatureGenerator answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}
}

declare module "ns:native/ios/UniformTypeIdentifiers" {
import type * as interop from "ns:interop";

export namespace UTType {

	const SHCustomCatalogContentType: UTType;

	const SHSignatureContentType: UTType;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ShazamKit": typeof import("ns:native/ios/ShazamKit");
	}
}

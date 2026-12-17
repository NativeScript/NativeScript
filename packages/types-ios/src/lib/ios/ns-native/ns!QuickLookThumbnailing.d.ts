/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreGraphics.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!UniformTypeIdentifiers.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/QuickLookThumbnailing" {
import type * as interop from "ns:interop";
import { CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { NSCoder, NSCopying, NSError, NSSecureCoding, NSURL } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UIImage } from "ns:native/ios/UIKit";
import { UTType } from "ns:native/ios/UniformTypeIdentifiers";
export * from "ns:native/ios/CoreGraphics";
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
 * @since 11.0
 */
export class QLFileThumbnailRequest extends NSObject {

	readonly fileURL: NSURL;

	readonly maximumSize: CGSize;

	readonly minimumSize: CGSize;

	readonly scale: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, QLFileThumbnailRequest.Initializers>);
}

export namespace QLFileThumbnailRequest {
	/** The initializer token objects QLFileThumbnailRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export const enum QLThumbnailError {

	GenerationFailed = 0,

	SavingToURLFailed = 1,

	NoCachedThumbnail = 2,

	NoCloudThumbnail = 3,

	RequestInvalid = 4,

	RequestCancelled = 5
}

/**
 * @since 13.0
 */
export var QLThumbnailErrorDomain: string;

/**
 * @since 13.0
 */
export class QLThumbnailGenerationRequest extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 14.0
	 */
	contentType: UTType;

	iconMode: boolean;

	minimumDimension: number;

	readonly representationTypes: QLThumbnailGenerationRequestRepresentationTypes;

	readonly scale: number;

	readonly size: CGSize;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { fileAtURL: NSURL; size: CGSize; scale: number; representationTypes: QLThumbnailGenerationRequestRepresentationTypes; });

	constructor(args: interop.Args<{}, QLThumbnailGenerationRequest.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithFileAtURLSizeScaleRepresentationTypes(url: NSURL, size: CGSize, scale: number, representationTypes: QLThumbnailGenerationRequestRepresentationTypes): this;
}

export namespace QLThumbnailGenerationRequest {
	/** The initializer token objects QLThumbnailGenerationRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { fileAtURL: NSURL; size: CGSize; scale: number; representationTypes: QLThumbnailGenerationRequestRepresentationTypes; };
}

/**
 * @since 13.0
 */
export const enum QLThumbnailGenerationRequestRepresentationTypes {

	Icon = 1,

	LowQualityThumbnail = 2,

	Thumbnail = 4,

	All = -1
}

/**
 * @since 13.0
 */
export class QLThumbnailGenerator extends NSObject {

	static readonly sharedGenerator: QLThumbnailGenerator;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, QLThumbnailGenerator.Initializers>);

	cancelRequest(request: QLThumbnailGenerationRequest): void;

	generateBestRepresentationForRequestCompletionHandler(request: QLThumbnailGenerationRequest, completionHandler: (p1: QLThumbnailRepresentation | null, p2: NSError | null) => void): void;

	generateRepresentationsForRequestUpdateHandler(request: QLThumbnailGenerationRequest, updateHandler: (p1: QLThumbnailRepresentation | null, p2: QLThumbnailRepresentationType, p3: NSError | null) => void | null): void;

	saveBestRepresentationForRequestToFileAtURLAsContentTypeCompletionHandler(request: QLThumbnailGenerationRequest, fileURL: NSURL, contentType: UTType, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 14.0
	 * @deprecated 18.0
	 */
	saveBestRepresentationForRequestToFileAtURLWithContentTypeCompletionHandler(request: QLThumbnailGenerationRequest, fileURL: NSURL, contentType: string, completionHandler: (p1: NSError | null) => void): void;
}

export namespace QLThumbnailGenerator {
	/** The initializer token objects QLThumbnailGenerator answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class QLThumbnailProvider extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, QLThumbnailProvider.Initializers>);

	provideThumbnailForFileRequestCompletionHandler(request: QLFileThumbnailRequest, handler: (p1: QLThumbnailReply | null, p2: NSError | null) => void): void;
}

export namespace QLThumbnailProvider {
	/** The initializer token objects QLThumbnailProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class QLThumbnailReply extends NSObject {

	static replyWithContextSizeCurrentContextDrawingBlock(contextSize: CGSize, drawingBlock: () => boolean): QLThumbnailReply;

	static replyWithContextSizeDrawingBlock(contextSize: CGSize, drawingBlock: (p1: any) => boolean): QLThumbnailReply;

	static replyWithImageFileURL(fileURL: NSURL): QLThumbnailReply;

	/**
	 * @since 15.0
	 */
	extensionBadge: string;
}

export namespace QLThumbnailReply {
	/** The initializer token objects QLThumbnailReply answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class QLThumbnailRepresentation extends NSObject {

	readonly CGImage: any;

	readonly UIImage: UIImage;

	/**
	 * @since 15.0
	 */
	readonly contentRect: CGRect;

	readonly type: QLThumbnailRepresentationType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, QLThumbnailRepresentation.Initializers>);
}

export namespace QLThumbnailRepresentation {
	/** The initializer token objects QLThumbnailRepresentation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export const enum QLThumbnailRepresentationType {

	Icon = 0,

	LowQualityThumbnail = 1,

	Thumbnail = 2
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/QuickLookThumbnailing": typeof import("ns:native/ios/QuickLookThumbnailing");
	}
}

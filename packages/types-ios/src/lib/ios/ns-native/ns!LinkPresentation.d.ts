/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/LinkPresentation" {
import type * as interop from "ns:interop";
import { CGRect } from "ns:native/ios/CoreFoundation";
import { NSArray, NSCoder, NSCopying, NSError, NSItemProvider, NSSecureCoding, NSURL, NSURLRequest } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UITraitCollection, UIView } from "ns:native/ios/UIKit";
export * from "ns:native/ios/UIKit";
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
 * @since 13.0
 */
export const enum LPErrorCode {

	Unknown = 1,

	MetadataFetchFailed = 2,

	MetadataFetchCancelled = 3,

	MetadataFetchTimedOut = 4,

	MetadataFetchNotAllowed = 5
}

/**
 * @since 13.0
 */
export var LPErrorDomain: string;

/**
 * @since 13.0
 */
export class LPLinkMetadata extends NSObject implements NSCopying, NSSecureCoding {

	URL: NSURL | null;

	iconProvider: NSItemProvider | null;

	imageProvider: NSItemProvider | null;

	originalURL: NSURL | null;

	remoteVideoURL: NSURL | null;

	title: string | null;

	videoProvider: NSItemProvider | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, LPLinkMetadata.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace LPLinkMetadata {
	/** The initializer token objects LPLinkMetadata answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class LPLinkView extends UIView {

	static appearance(): LPLinkView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): LPLinkView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): LPLinkView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): LPLinkView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): LPLinkView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): LPLinkView; // inherited from UIAppearance

	metadata: LPLinkMetadata;

	constructor(); // inherited from NSObject

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(o: { metadata: LPLinkMetadata; });

	constructor(o: { URL: NSURL; });

	constructor(args: interop.Args<{}, LPLinkView.Initializers>);

	initWithMetadata(metadata: LPLinkMetadata): this;

	initWithURL(URL: NSURL): this;
}

export namespace LPLinkView {
	/** The initializer token objects LPLinkView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { frame: CGRect; } | { metadata: LPLinkMetadata; } | { URL: NSURL; };
}

/**
 * @since 13.0
 */
export class LPMetadataProvider extends NSObject {

	shouldFetchSubresources: boolean;

	timeout: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, LPMetadataProvider.Initializers>);

	cancel(): void;

	/**
	 * @since 15.0
	 */
	startFetchingMetadataForRequestCompletionHandler(request: NSURLRequest, completionHandler: (p1: LPLinkMetadata | null, p2: NSError | null) => void): void;

	startFetchingMetadataForURLCompletionHandler(URL: NSURL, completionHandler: (p1: LPLinkMetadata | null, p2: NSError | null) => void): void;
}

export namespace LPMetadataProvider {
	/** The initializer token objects LPMetadataProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/LinkPresentation": typeof import("ns:native/ios/LinkPresentation");
	}
}

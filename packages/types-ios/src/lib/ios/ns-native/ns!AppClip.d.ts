/// <reference path="./ns!CoreLocation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/AppClip" {
import type * as interop from "ns:interop";
import { CLRegion } from "ns:native/ios/CoreLocation";
import { NSCoder, NSCopying, NSError, NSSecureCoding, NSURL } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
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
 * @since 14.0
 */
export class APActivationPayload extends NSObject implements NSCopying, NSSecureCoding {

	readonly URL: NSURL | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, APActivationPayload.Initializers>);

	confirmAcquiredInRegionCompletionHandler(region: CLRegion, completionHandler: (p1: boolean, p2: NSError | null) => void): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace APActivationPayload {
	/** The initializer token objects APActivationPayload answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export const enum APActivationPayloadErrorCode {

	Disallowed = 1,

	DoesNotMatch = 2
}

/**
 * @since 14.0
 */
export var APActivationPayloadErrorDomain: string;
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { APActivationPayload } from "ns:native/ios/AppClip";

export interface NSUserActivity {

	/**
	 * @since 14.0
	 */
	readonly appClipActivationPayload: APActivationPayload | null;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AppClip": typeof import("ns:native/ios/AppClip");
	}
}

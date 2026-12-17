/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/iAd" {
import type * as interop from "ns:interop";
import { NSDictionary, NSError } from "ns:native/ios/Foundation";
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
 * @since 7.1
 * @deprecated 14.5
 */
export class ADClient extends NSObject {

	/**
	 * @since 7.1
	 * @deprecated 14.5
	 */
	static sharedClient(): ADClient;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ADClient.Initializers>);

	/**
	 * @since 9.0
	 * @deprecated 14.5
	 */
	requestAttributionDetailsWithBlock(completionHandler: (p1: NSDictionary<string, NSObject> | null, p2: NSError | null) => void): void;
}

export namespace ADClient {
	/** The initializer token objects ADClient answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.1
 * @deprecated 15.0
 */
export const enum ADClientError {

	Unknown = 0,

	TrackingRestrictedOrDenied = 1,

	LimitAdTracking = 1,

	MissingData = 2,

	CorruptResponse = 3,

	RequestClientError = 4,

	RequestServerError = 5,

	RequestNetworkError = 6,

	UnsupportedPlatform = 7
}

/**
 * @since 7.1
 * @deprecated 15.0
 */
export var ADClientErrorDomain: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/iAd": typeof import("ns:native/ios/iAd");
	}
}

/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/AdServices" {
import type * as interop from "ns:interop";
import { NSError } from "ns:native/ios/Foundation";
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
 * @since 14.3
 */
export class AAAttribution extends NSObject {

	static attributionTokenWithError(error?: interop.Reference<NSError>): string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AAAttribution.Initializers>);
}

export namespace AAAttribution {
	/** The initializer token objects AAAttribution answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.3
 */
export const enum AAAttributionErrorCode {

	NetworkError = 1,

	InternalError = 2,

	PlatformNotSupported = 3
}

/**
 * @since 14.3
 */
export var AAAttributionErrorDomain: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AdServices": typeof import("ns:native/ios/AdServices");
	}
}

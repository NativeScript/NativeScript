/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/AdSupport" {
import type * as interop from "ns:interop";
import { NSUUID } from "ns:native/ios/Foundation";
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
 * @since 6
 */
export class ASIdentifierManager extends NSObject {

	static sharedManager(): ASIdentifierManager;

	readonly advertisingIdentifier: NSUUID;

	/**
	 * @since 6
	 * @deprecated 14
	 */
	readonly advertisingTrackingEnabled: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ASIdentifierManager.Initializers>);
}

export namespace ASIdentifierManager {
	/** The initializer token objects ASIdentifierManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AdSupport": typeof import("ns:native/ios/AdSupport");
	}
}

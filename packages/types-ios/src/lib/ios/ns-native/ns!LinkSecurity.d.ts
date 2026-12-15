/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/LinkSecurity" {
import type * as interop from "ns:interop";
import { NSArray, NSURL } from "ns:native/ios/Foundation";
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
 * @since 27.0
 */
export class LSLinkSecurityManager extends NSObject {

	readonly hasFlaggedURLs: boolean;

	static readonly sharedManager: LSLinkSecurityManager;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, LSLinkSecurityManager.Initializers>);

	addFlaggedURL(url: NSURL): void;

	addFlaggedURLs(urls: NSArray<NSURL> | NSURL[]): void;

	checkIsFlaggedURLCompletion(url: NSURL, completion: (p1: boolean) => void): void;
}

export namespace LSLinkSecurityManager {
	/** The initializer token objects LSLinkSecurityManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/LinkSecurity": typeof import("ns:native/ios/LinkSecurity");
	}
}

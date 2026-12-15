/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/ScreenTime" {
import type * as interop from "ns:interop";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSDateInterval, NSError, NSSet, NSURL } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UIViewController } from "ns:native/ios/UIKit";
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
 * @since 14.0
 */
export class STScreenTimeConfiguration extends NSObject {

	readonly enforcesChildRestrictions: boolean;
}

export namespace STScreenTimeConfiguration {
	/** The initializer token objects STScreenTimeConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export class STScreenTimeConfigurationObserver extends NSObject {

	readonly configuration: STScreenTimeConfiguration | null;

	constructor(o: { updateQueue: NSObject & OS_dispatch_queue; });

	constructor(args: interop.Args<{}, STScreenTimeConfigurationObserver.Initializers>);

	initWithUpdateQueue(updateQueue: NSObject & OS_dispatch_queue): this;

	startObserving(): void;

	stopObserving(): void;
}

export namespace STScreenTimeConfigurationObserver {
	/** The initializer token objects STScreenTimeConfigurationObserver answers to, for [interop.initializer.args]. */
	type Initializers = { updateQueue: NSObject & OS_dispatch_queue; };
}

/**
 * @since 14.0
 */
export class STWebHistory extends NSObject {

	constructor(); // inherited from NSObject

	constructor(o: { bundleIdentifier: string; });

	/**
	 * @since 18.4
	 */
	constructor(o: { bundleIdentifier: string; profileIdentifier: string | null; });

	/**
	 * @since 18.4
	 */
	constructor(o: { profileIdentifier: string | null; });

	constructor(args: interop.Args<{}, STWebHistory.Initializers>);

	deleteAllHistory(): void;

	deleteHistoryDuringInterval(interval: NSDateInterval): void;

	deleteHistoryForURL(url: NSURL): void;

	/**
	 * @since 18.4
	 */
	fetchAllHistoryWithCompletionHandler(completionHandler: (p1: NSSet<NSURL> | null, p2: NSError | null) => void): void;

	/**
	 * @since 18.4
	 */
	fetchHistoryDuringIntervalCompletionHandler(interval: NSDateInterval, completionHandler: (p1: NSSet<NSURL> | null, p2: NSError | null) => void): void;

	initWithBundleIdentifierError(bundleIdentifier: string, error?: interop.Reference<NSError>): this;

	/**
	 * @since 18.4
	 */
	initWithBundleIdentifierProfileIdentifierError(bundleIdentifier: string, profileIdentifier: string | null, error?: interop.Reference<NSError>): this;

	/**
	 * @since 18.4
	 */
	initWithProfileIdentifier(profileIdentifier: string | null): this;
}

export namespace STWebHistory {
	/** The initializer token objects STWebHistory answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bundleIdentifier: string; } | { bundleIdentifier: string; profileIdentifier: string | null; } | { profileIdentifier: string | null; };
}

/**
 * @since 14.0
 */
export class STWebpageController extends UIViewController {

	URL: NSURL | null;

	readonly URLIsBlocked: boolean;

	URLIsPictureInPicture: boolean;

	URLIsPlayingVideo: boolean;

	/**
	 * @since 18.4
	 */
	profileIdentifier: string | null;

	suppressUsageRecording: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, STWebpageController.Initializers>);

	setBundleIdentifierError(bundleIdentifier: string, error?: interop.Reference<NSError>): boolean;
}

export namespace STWebpageController {
	/** The initializer token objects STWebpageController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ScreenTime": typeof import("ns:native/ios/ScreenTime");
	}
}

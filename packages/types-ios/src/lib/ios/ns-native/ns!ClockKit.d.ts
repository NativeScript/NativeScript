/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/ClockKit" {
import type * as interop from "ns:interop";
import { NSError, NSURL } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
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
export class CLKWatchFaceLibrary extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CLKWatchFaceLibrary.Initializers>);

	addWatchFaceAtURLCompletionHandler(fileURL: NSURL, handler: (p1: NSError | null) => void): void;
}

export namespace CLKWatchFaceLibrary {
	/** The initializer token objects CLKWatchFaceLibrary answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export const enum CLKWatchFaceLibraryErrorCode {

	NotFileURL = 1,

	InvalidFile = 2,

	PermissionDenied = 3,

	FaceNotAvailable = 4,

	NoURL = 5
}

/**
 * @since 14.0
 */
export var CLKWatchFaceLibraryErrorDomain: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ClockKit": typeof import("ns:native/ios/ClockKit");
	}
}

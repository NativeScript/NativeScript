/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/FocusEngine" {
import type * as interop from "ns:interop";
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
 * @since 11.0
 */
export var UIFocusDidUpdateNotification: string;

/**
 * @since 11.0
 */
export var UIFocusMovementDidFailNotification: string;

/**
 * @since 11.0
 */
export var UIFocusUpdateAnimationCoordinatorKey: string;

/**
 * @since 11.0
 */
export var UIFocusUpdateContextKey: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/FocusEngine": typeof import("ns:native/ios/FocusEngine");
	}
}

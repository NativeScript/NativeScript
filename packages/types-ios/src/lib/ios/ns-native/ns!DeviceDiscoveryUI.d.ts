/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Network.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/DeviceDiscoveryUI" {
import type * as interop from "ns:interop";
import { UIViewController } from "ns:native/ios/UIKit";
export * from "ns:native/ios/Network";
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
 * @since 26.0
 */
export class DDDevicePickerViewController extends UIViewController {
}

export namespace DDDevicePickerViewController {
	/** The initializer token objects DDDevicePickerViewController answers to, for [interop.initializer.args]. */
	type Initializers = never;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/DeviceDiscoveryUI": typeof import("ns:native/ios/DeviceDiscoveryUI");
	}
}

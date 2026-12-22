/// <reference path="./ns!AudioToolbox.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/AudioUnit" {
import type * as interop from "ns:interop";
export * from "ns:native/ios/AudioToolbox";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/AudioUnit": typeof import("ns:native/ios/AudioUnit");
	}
}

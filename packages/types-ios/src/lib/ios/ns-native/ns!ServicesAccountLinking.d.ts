/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/ServicesAccountLinking" {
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

export const enum SALRegistrationError {

	NotEligible = 0,

	Failed = 1,

	RateLimited = 2
}

export interface SALResellerAccount {
	_reserved: interop.Pointer | interop.Reference<any> | null;
}
export var SALResellerAccount: interop.StructType<SALResellerAccount>;

export var ServicesAccountLinkingVersionNumber: number;

export var ServicesAccountLinkingVersionString: interop.Reference<number>;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ServicesAccountLinking": typeof import("ns:native/ios/ServicesAccountLinking");
	}
}

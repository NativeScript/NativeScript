/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!LocalAuthentication.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/LocalAuthenticationEmbeddedUI" {
import type * as interop from "ns:interop";
export * from "ns:native/ios/LocalAuthentication";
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
}

declare module "ns:native/ios/LocalAuthentication" {
import type * as interop from "ns:interop";
import { NSError } from "ns:native/ios/Foundation";
import { UIWindow } from "ns:native/ios/UIKit";

export interface LARight {

	authorizeWithLocalizedReasonInPresentationContextCompletion(localizedReason: string, presentationContext: UIWindow, handler: (p1: NSError | null) => void): void;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/LocalAuthenticationEmbeddedUI": typeof import("ns:native/ios/LocalAuthenticationEmbeddedUI");
	}
}

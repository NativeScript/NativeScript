/// <reference path="./ns!_DarwinFoundation1.d.ts" />
declare module "ns:native/ios/ExtensionFoundation" {
import type * as interop from "ns:interop";
export * from "ns:native/ios/_DarwinFoundation1";
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ExtensionFoundation": typeof import("ns:native/ios/ExtensionFoundation");
	}
}

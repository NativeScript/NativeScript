/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/StateReporting" {
import type * as interop from "ns:interop";
import { NSDictionary } from "ns:native/ios/Foundation";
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
export class SRStateReporter extends NSObject {

	static reporterForDomain(domain: string): SRStateReporter;

	readonly domain: string;

	reportTransitionToStateLabelStableMetadataVolatileMetadata(stateLabel: string | null, stableMetadata: NSDictionary<string, NSObject> | null, volatileMetadata: NSDictionary<string, NSObject> | null): void;

	reportVolatileMetadataUpdate(updatedMetadata: NSDictionary<string, NSObject> | null): void;
}

export namespace SRStateReporter {
	/** The initializer token objects SRStateReporter answers to, for [interop.initializer.args]. */
	type Initializers = never;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/StateReporting": typeof import("ns:native/ios/StateReporting");
	}
}

/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
declare module "ns:native/ios/DeviceCheck" {
import type * as interop from "ns:interop";
import { NSData, NSError } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";

/**
 * @since 14.0
 */
export class DCAppAttestService extends NSObject {

	readonly supported: boolean;

	static readonly sharedService: DCAppAttestService;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, DCAppAttestService.Initializers>);

	attestKeyClientDataHashCompletionHandler(keyId: string, clientDataHash: NSData, completionHandler: (p1: NSData | null, p2: NSError | null) => void): void;

	generateAssertionClientDataHashCompletionHandler(keyId: string, clientDataHash: NSData, completionHandler: (p1: NSData | null, p2: NSError | null) => void): void;

	generateKeyWithCompletionHandler(completionHandler: (p1: string | null, p2: NSError | null) => void): void;
}

export namespace DCAppAttestService {
	/** The initializer token objects DCAppAttestService answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class DCDevice extends NSObject {

	readonly supported: boolean;

	static readonly currentDevice: DCDevice;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, DCDevice.Initializers>);

	generateTokenWithCompletionHandler(completion: (p1: NSData | null, p2: NSError | null) => void): void;
}

export namespace DCDevice {
	/** The initializer token objects DCDevice answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export const enum DCError {

	UnknownSystemFailure = 0,

	FeatureUnsupported = 1,

	InvalidInput = 2,

	InvalidKey = 3,

	ServerUnavailable = 4
}

/**
 * @since 11.0
 */
export var DCErrorDomain: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/DeviceCheck": typeof import("ns:native/ios/DeviceCheck");
	}
}

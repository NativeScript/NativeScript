/// <reference path="./ns!CoreLocation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!_LocationEssentials.d.ts" />
declare module "ns:native/ios/SafetyKit" {
import type * as interop from "ns:interop";
import { NSCoder, NSCopying, NSError, NSSecureCoding } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { CLLocation } from "ns:native/ios/_LocationEssentials";
export * from "ns:native/ios/CoreLocation";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

export const enum SAAuthorizationStatus {

	NotDetermined = 0,

	Denied = 1,

	Authorized = 2
}

/**
 * @since 16.0
 */
export interface SACrashDetectionDelegate extends NSObjectProtocol {

	crashDetectionManagerDidDetectEvent?(crashDetectionManager: SACrashDetectionManager, event: SACrashDetectionEvent): void;
}
export var SACrashDetectionDelegate: {

	prototype: SACrashDetectionDelegate;
};

/**
 * @since 16.0
 */
export class SACrashDetectionEvent extends NSObject implements NSCopying, NSSecureCoding {

	readonly date: Date;

	readonly location: CLLocation | null;

	readonly response: SACrashDetectionEventResponse;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SACrashDetectionEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SACrashDetectionEvent {
	/** The initializer token objects SACrashDetectionEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export const enum SACrashDetectionEventResponse {

	Attempted = 0,

	Disabled = 1
}

/**
 * @since 16.0
 */
export class SACrashDetectionManager extends NSObject {

	readonly authorizationStatus: SAAuthorizationStatus;

	delegate: SACrashDetectionDelegate | null;

	static readonly available: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SACrashDetectionManager.Initializers>);

	requestAuthorizationWithCompletionHandler(handler: (p1: SAAuthorizationStatus, p2: NSError | null) => void): void;
}

export namespace SACrashDetectionManager {
	/** The initializer token objects SACrashDetectionManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export interface SAEmergencyResponseDelegate extends NSObjectProtocol {

	emergencyResponseManagerDidUpdateVoiceCallStatus?(emergencyResponseManager: SAEmergencyResponseManager, voiceCallStatus: SAEmergencyResponseManagerVoiceCallStatus): void;
}
export var SAEmergencyResponseDelegate: {

	prototype: SAEmergencyResponseDelegate;
};

/**
 * @since 16.0
 */
export class SAEmergencyResponseManager extends NSObject {

	delegate: SAEmergencyResponseDelegate | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SAEmergencyResponseManager.Initializers>);

	dialVoiceCallToPhoneNumberCompletionHandler(phoneNumber: string, handler: (p1: boolean, p2: NSError | null) => void): void;
}

export namespace SAEmergencyResponseManager {
	/** The initializer token objects SAEmergencyResponseManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export const enum SAEmergencyResponseManagerVoiceCallStatus {

	Dialing = 0,

	Active = 1,

	Disconnected = 2,

	Failed = 3
}

/**
 * @since 16.0
 */
export const enum SAErrorCode {

	NotAuthorized = 1,

	NotAllowed = 2,

	InvalidArgument = 3,

	OperationFailed = 4
}

/**
 * @since 16.0
 */
export var SAErrorDomain: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/SafetyKit": typeof import("ns:native/ios/SafetyKit");
	}
}

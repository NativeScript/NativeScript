/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CoreTelephony" {
import type * as interop from "ns:interop";
import { NSArray, NSCoder, NSData, NSDateComponents, NSDictionary, NSError, NSSecureCoding, NSSet } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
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
 * @since 4.0
 * @deprecated 10.0
 */
export class CTCall extends NSObject {

	/**
	 * @since 4.0
	 * @deprecated 10.0
	 */
	readonly callID: string;

	/**
	 * @since 4.0
	 * @deprecated 10.0
	 */
	readonly callState: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CTCall.Initializers>);
}

export namespace CTCall {
	/** The initializer token objects CTCall answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 * @deprecated 10.0
 */
export class CTCallCenter extends NSObject {

	/**
	 * @since 4.0
	 * @deprecated 10.0
	 */
	callEventHandler: (p1: CTCall) => void | null;

	/**
	 * @since 4.0
	 * @deprecated 10.0
	 */
	readonly currentCalls: NSSet<CTCall> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CTCallCenter.Initializers>);
}

export namespace CTCallCenter {
	/** The initializer token objects CTCallCenter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 * @deprecated 10.0
 */
export var CTCallStateConnected: string;

/**
 * @since 4.0
 * @deprecated 10.0
 */
export var CTCallStateDialing: string;

/**
 * @since 4.0
 * @deprecated 10.0
 */
export var CTCallStateDisconnected: string;

/**
 * @since 4.0
 * @deprecated 10.0
 */
export var CTCallStateIncoming: string;

/**
 * @since 4.0
 * @deprecated 16.0
 */
export class CTCarrier extends NSObject {

	/**
	 * @since 4.0
	 * @deprecated 16.0
	 */
	readonly allowsVOIP: boolean;

	/**
	 * @since 4.0
	 * @deprecated 16.0
	 */
	readonly carrierName: string | null;

	/**
	 * @since 4.0
	 * @deprecated 16.0
	 */
	readonly isoCountryCode: string | null;

	/**
	 * @since 4.0
	 * @deprecated 16.0
	 */
	readonly mobileCountryCode: string | null;

	/**
	 * @since 4.0
	 * @deprecated 16.0
	 */
	readonly mobileNetworkCode: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CTCarrier.Initializers>);
}

export namespace CTCarrier {
	/** The initializer token objects CTCarrier answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class CTCellularData extends NSObject {

	/**
	 * @since 9.0
	 */
	cellularDataRestrictionDidUpdateNotifier: (p1: CTCellularDataRestrictedState) => void | null;

	/**
	 * @since 9.0
	 */
	readonly restrictedState: CTCellularDataRestrictedState;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CTCellularData.Initializers>);
}

export namespace CTCellularData {
	/** The initializer token objects CTCellularData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum CTCellularDataRestrictedState {

	kCTCellularDataRestrictedStateUnknown = 0,

	kCTCellularDataRestricted = 1,

	kCTCellularDataNotRestricted = 2
}

/**
 * @since 26.0
 */
export const enum CTCellularPlanCapability {

	DataOnly = 0,

	DataAndVoice = 1
}

/**
 * @since 26.4
 */
export class CTCellularPlanLifecycleProperties extends NSObject implements NSSecureCoding {

	/**
	 * @since 26.0
	 */
	expirationDate: NSDateComponents;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CTCellularPlanLifecycleProperties.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CTCellularPlanLifecycleProperties {
	/** The initializer token objects CTCellularPlanLifecycleProperties answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export class CTCellularPlanProperties extends NSObject implements NSSecureCoding {

	/**
	 * @since 26.0
	 */
	associatedIccid: string | null;

	/**
	 * @since 26.4
	 */
	lifecycleProperties: CTCellularPlanLifecycleProperties | null;

	/**
	 * @since 26.0
	 */
	simCapability: CTCellularPlanCapability;

	/**
	 * @since 26.0
	 */
	supportedRegionCodes: NSArray<string>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CTCellularPlanProperties.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CTCellularPlanProperties {
	/** The initializer token objects CTCellularPlanProperties answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export class CTCellularPlanProvisioning extends NSObject {

	/**
	 * @since 16.0
	 */
	readonly supportsEmbeddedSIM: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CTCellularPlanProvisioning.Initializers>);

	/**
	 * @since 12.0
	 */
	addPlanWithCompletionHandler(request: CTCellularPlanProvisioningRequest, completionHandler: (p1: CTCellularPlanProvisioningAddPlanResult) => void): void;

	/**
	 * @since 26.0
	 */
	addPlanWithRequestPropertiesCompletionHandler(request: CTCellularPlanProvisioningRequest, properties: CTCellularPlanProperties | null, completionHandler: (p1: CTCellularPlanProvisioningAddPlanResult) => void): void;

	/**
	 * @since 12.0
	 */
	supportsCellularPlan(): boolean;

	/**
	 * @since 26.0
	 */
	updateCellularPlanPropertiesCompletionHandler(properties: CTCellularPlanProperties, completionHandler: (p1: NSError | null) => void): void;
}

export namespace CTCellularPlanProvisioning {
	/** The initializer token objects CTCellularPlanProvisioning answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.0
 */
export const enum CTCellularPlanProvisioningAddPlanResult {

	Unknown = 0,

	Fail = 1,

	Success = 2,

	Cancel = 3
}

/**
 * @since 12.0
 */
export class CTCellularPlanProvisioningRequest extends NSObject implements NSSecureCoding {

	/**
	 * @since 12.0
	 */
	EID: string | null;

	/**
	 * @since 12.0
	 */
	ICCID: string | null;

	/**
	 * @since 12.0
	 */
	OID: string | null;

	/**
	 * @since 12.0
	 */
	address: string;

	/**
	 * @since 12.0
	 */
	confirmationCode: string | null;

	/**
	 * @since 12.0
	 */
	matchingID: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CTCellularPlanProvisioningRequest.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CTCellularPlanProvisioningRequest {
	/** The initializer token objects CTCellularPlanProvisioningRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 19.0
 */
export class CTCellularPlanStatus extends NSObject {

	/**
	 * @since 26.0
	 */
	static checkValidityOfTokenCompletionHandler(token: string, completionHandler: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 27.0
	 */
	static getAuthorizationStatusForPhoneNumberCompletion(phoneNumber: string, completionHandler: (p1: CTCellularPlanStatusAuthorization, p2: NSError | null) => void): void;

	/**
	 * @since 27.0
	 */
	static getStatusHintForPhoneNumberCompletion(phoneNumber: string, completionHandler: (p1: CTCellularPlanStatusAvailability, p2: CTCellularPlanStatusAvailabilityConfidence, p3: NSError | null) => void): void;

	/**
	 * @since 26.0
	 */
	static getTokenWithCompletion(completionHandler: (p1: string | null, p2: NSError | null) => void): void;

	/**
	 * @since 27.0
	 */
	static requestAuthorizationForPhoneNumberCompletion(phoneNumber: string, completionHandler: (p1: CTCellularPlanStatusAuthorization, p2: NSError | null) => void): void;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CTCellularPlanStatus.Initializers>);
}

export namespace CTCellularPlanStatus {
	/** The initializer token objects CTCellularPlanStatus answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 27.0
 */
export const enum CTCellularPlanStatusAuthorization {

	NotAuthorized = 0,

	Authorized = 1,

	Restricted = 2,

	NotSupported = 3
}

/**
 * @since 27.0
 */
export const enum CTCellularPlanStatusAvailability {

	Unavailable = 0,

	Available = 1
}

/**
 * @since 27.0
 */
export const enum CTCellularPlanStatusAvailabilityConfidence {

	Low = 0,

	High = 1
}

export interface CTError {
	domain: number;
	error: number;
}
export var CTError: interop.StructType<CTError>;

/**
 * @since 27.0
 */
export class CTQuickSwitchManager extends NSObject {

	static registerForLaunchOnQuickSwitchStateEvents(completionHandler: (p1: NSError | null) => void): void;

	static unregisterForLaunchOnQuickSwitchStateEvents(completionHandler: (p1: NSError | null) => void): void;

	delegate: CTQuickSwitchManagerDelegate | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CTQuickSwitchManager.Initializers>);

	getDeviceState(completionHandler: (p1: CTQuickSwitchState, p2: NSError | null) => void): void;

	getPhoneNumberStateForSuffixCompletion(phoneNumberSuffix: string, completionHandler: (p1: CTQuickSwitchState, p2: NSError | null) => void): void;
}

export namespace CTQuickSwitchManager {
	/** The initializer token objects CTQuickSwitchManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 27.0
 */
export interface CTQuickSwitchManagerDelegate extends NSObjectProtocol {

	quickSwitchManagerDidChangeToState?(quickSwitchManager: CTQuickSwitchManager, state: CTQuickSwitchState): void;
}
export var CTQuickSwitchManagerDelegate: {

	prototype: CTQuickSwitchManagerDelegate;
};

/**
 * @since 27.0
 */
export const enum CTQuickSwitchState {

	Failed = 0,

	NotEnrolled = 1,

	Active = 2,

	Passive = 3
}

/**
 * @since 7.0
 */
export var CTRadioAccessTechnologyCDMA1x: string;

/**
 * @since 7.0
 */
export var CTRadioAccessTechnologyCDMAEVDORev0: string;

/**
 * @since 7.0
 */
export var CTRadioAccessTechnologyCDMAEVDORevA: string;

/**
 * @since 7.0
 */
export var CTRadioAccessTechnologyCDMAEVDORevB: string;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export var CTRadioAccessTechnologyDidChangeNotification: string;

/**
 * @since 7.0
 */
export var CTRadioAccessTechnologyEdge: string;

/**
 * @since 7.0
 */
export var CTRadioAccessTechnologyGPRS: string;

/**
 * @since 7.0
 */
export var CTRadioAccessTechnologyHSDPA: string;

/**
 * @since 7.0
 */
export var CTRadioAccessTechnologyHSUPA: string;

/**
 * @since 7.0
 */
export var CTRadioAccessTechnologyLTE: string;

/**
 * @since 14.1
 */
export var CTRadioAccessTechnologyNR: string;

/**
 * @since 14.1
 */
export var CTRadioAccessTechnologyNRNSA: string;

/**
 * @since 7.0
 */
export var CTRadioAccessTechnologyWCDMA: string;

/**
 * @since 7.0
 */
export var CTRadioAccessTechnologyeHRPD: string;

/**
 * @since 12.0
 */
export var CTServiceRadioAccessTechnologyDidChangeNotification: string;

/**
 * @since 7.0
 */
export class CTSubscriber extends NSObject {

	/**
	 * @since 18.0
	 */
	readonly SIMInserted: boolean;

	/**
	 * @since 7.0
	 */
	readonly carrierToken: NSData | null;

	/**
	 * @since 12.1
	 */
	delegate: CTSubscriberDelegate | null;

	/**
	 * @since 12.1
	 */
	readonly identifier: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CTSubscriber.Initializers>);

	/**
	 * @since 6.0
	 */
	refreshCarrierToken(): boolean;
}

export namespace CTSubscriber {
	/** The initializer token objects CTSubscriber answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.1
 */
export interface CTSubscriberDelegate {

	subscriberTokenRefreshed(subscriber: CTSubscriber): void;
}
export var CTSubscriberDelegate: {

	prototype: CTSubscriberDelegate;
};

/**
 * @since 6.0
 */
export class CTSubscriberInfo extends NSObject {

	/**
	 * @since 6.0
	 * @deprecated 12.1
	 */
	static subscriber(): CTSubscriber;

	/**
	 * @since 12.1
	 */
	static subscribers(): NSArray<CTSubscriber>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CTSubscriberInfo.Initializers>);
}

export namespace CTSubscriberInfo {
	/** The initializer token objects CTSubscriberInfo answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 * @deprecated 12.1
 */
export var CTSubscriberTokenRefreshed: string;

/**
 * @since 4.0
 */
export class CTTelephonyNetworkInfo extends NSObject {

	/**
	 * @since 7.0
	 * @deprecated 12.0
	 */
	readonly currentRadioAccessTechnology: string | null;

	/**
	 * @since 13.0
	 */
	readonly dataServiceIdentifier: string | null;

	/**
	 * @since 13.0
	 */
	delegate: CTTelephonyNetworkInfoDelegate | null;

	/**
	 * @since 12.0
	 */
	readonly serviceCurrentRadioAccessTechnology: NSDictionary<string, string> | null;

	/**
	 * @since 12.0
	 * @deprecated 16.0
	 */
	readonly serviceSubscriberCellularProviders: NSDictionary<string, CTCarrier> | null;

	/**
	 * @since 12.0
	 * @deprecated 16.0
	 */
	serviceSubscriberCellularProvidersDidUpdateNotifier: (p1: string) => void | null;

	/**
	 * @since 4.0
	 * @deprecated 12.0
	 */
	readonly subscriberCellularProvider: CTCarrier | null;

	/**
	 * @since 4.0
	 * @deprecated 12.0
	 */
	subscriberCellularProviderDidUpdateNotifier: (p1: CTCarrier) => void | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CTTelephonyNetworkInfo.Initializers>);
}

export namespace CTTelephonyNetworkInfo {
	/** The initializer token objects CTTelephonyNetworkInfo answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export interface CTTelephonyNetworkInfoDelegate extends NSObjectProtocol {

	dataServiceIdentifierDidChange?(identifier: string): void;
}
export var CTTelephonyNetworkInfoDelegate: {

	prototype: CTTelephonyNetworkInfoDelegate;
};

export const kCTErrorDomainMach: number;

export const kCTErrorDomainNoError: number;

export const kCTErrorDomainPOSIX: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreTelephony": typeof import("ns:native/ios/CoreTelephony");
	}
}

/// <reference path="./ns!ARKit.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!simd.d.ts" />
declare module "ns:native/ios/NearbyInteraction" {
import type * as interop from "ns:interop";
import { ARSession } from "ns:native/ios/ARKit";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSCoder, NSCopying, NSData, NSError, NSSecureCoding, NSUUID } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { simd_float4x4 } from "ns:native/ios/simd";
export * from "ns:native/ios/Foundation";
export * from "ns:native/ios/simd";
export { __tg_promote } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction2 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction3 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction4 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction5 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction6 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction7 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction8 } from "ns:native/ios/_DarwinFoundation2";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { posix_memalign } from "ns:native/ios/_Builtin_intrinsics";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

/**
 * @since 16.0
 */
export class NIAlgorithmConvergence extends NSObject implements NSCopying, NSSecureCoding {

	readonly reasons: NSArray<string>;

	readonly status: NIAlgorithmConvergenceStatus;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NIAlgorithmConvergence.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NIAlgorithmConvergence {
	/** The initializer token objects NIAlgorithmConvergence answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

export const enum NIAlgorithmConvergenceStatus {

	Unknown = 0,

	NotConverged = 1,

	Converged = 2
}

/**
 * @since 16.0
 */
export function NIAlgorithmConvergenceStatusReasonDescription(reason: string): string;

/**
 * @since 16.0
 */
export var NIAlgorithmConvergenceStatusReasonInsufficientHorizontalSweep: string;

/**
 * @since 16.0
 */
export var NIAlgorithmConvergenceStatusReasonInsufficientLighting: string;

/**
 * @since 16.0
 */
export var NIAlgorithmConvergenceStatusReasonInsufficientMovement: string;

/**
 * @since 16.0
 */
export var NIAlgorithmConvergenceStatusReasonInsufficientVerticalSweep: string;

/**
 * @since 14.0
 */
export class NIConfiguration extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NIConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NIConfiguration {
	/** The initializer token objects NIConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export class NIDLTDOAConfiguration extends NIConfiguration {

	/**
	 * @since 27.0
	 */
	discoveryMethod: NIDLTDOADiscoveryMethod;

	networkIdentifier: number;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { networkIdentifier: number; });

	/**
	 * @since 27.0
	 */
	constructor(o: { networkIdentifier: number; discoveryMethod: NIDLTDOADiscoveryMethod; });

	constructor(args: interop.Args<{}, NIDLTDOAConfiguration.Initializers>);

	initWithNetworkIdentifier(networkIdentifier: number): this;

	/**
	 * @since 27.0
	 */
	initWithNetworkIdentifierDiscoveryMethod(networkIdentifier: number, discoveryMethod: NIDLTDOADiscoveryMethod): this;
}

export namespace NIDLTDOAConfiguration {
	/** The initializer token objects NIDLTDOAConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { networkIdentifier: number; } | { networkIdentifier: number; discoveryMethod: NIDLTDOADiscoveryMethod; };
}

export const enum NIDLTDOACoordinatesType {

	Geodetic = 0,

	Relative = 1
}

export const enum NIDLTDOADiscoveryMethod {

	WiFi = 0,

	BluetoothLowEnergy = 1
}

/**
 * @since 26.0
 */
export class NIDLTDOAMeasurement extends NSObject implements NSCopying, NSSecureCoding {

	readonly address: number;

	readonly carrierFrequencyOffset: number;

	/**
	 * @since 27.0
	 */
	readonly clusterInitiatorAddress: number;

	readonly coordinates: interop.Reference<number>;

	readonly coordinatesType: NIDLTDOACoordinatesType;

	/**
	 * @since 27.0
	 */
	readonly floorElevation: NIDLTDOAMeasurementFloorElevation | null;

	readonly measurementType: NIDLTDOAMeasurementType;

	/**
	 * @since 27.0
	 */
	readonly rawReceiveTime: number;

	/**
	 * @since 27.0
	 */
	readonly rawTransmitTime: number;

	readonly receiveTime: number;

	/**
	 * @since 27.0
	 */
	readonly responderClockFrequencyOffset: number | null;

	readonly signalStrength: number;

	readonly transmitTime: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NIDLTDOAMeasurement.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NIDLTDOAMeasurement {
	/** The initializer token objects NIDLTDOAMeasurement answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 27.0
 */
export class NIDLTDOAMeasurementFloorElevation extends NSObject implements NSCopying {

	readonly floorNumber: number;

	readonly height: number;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace NIDLTDOAMeasurementFloorElevation {
	/** The initializer token objects NIDLTDOAMeasurementFloorElevation answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum NIDLTDOAMeasurementType {

	Poll = 0,

	Response = 1,

	Final = 2
}

/**
 * @since 16.0
 */
export interface NIDeviceCapability {

	/**
	 * @since 27.0
	 */
	supportsBluetoothChannelSounding: boolean;

	supportsCameraAssistance: boolean;

	/**
	 * @since 26.0
	 */
	supportsDLTDOAMeasurement: boolean;

	supportsDirectionMeasurement: boolean;

	/**
	 * @since 17.0
	 */
	supportsExtendedDistanceMeasurement: boolean;

	supportsPreciseDistanceMeasurement: boolean;
}
export var NIDeviceCapability: {

	prototype: NIDeviceCapability;
};

/**
 * @since 14.0
 */
export class NIDiscoveryToken extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 17.0
	 */
	readonly deviceCapabilities: NIDeviceCapability;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NIDiscoveryToken.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NIDiscoveryToken {
	/** The initializer token objects NIDiscoveryToken answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

export const enum NIErrorCode {

	UnsupportedPlatform = -5889,

	InvalidConfiguration = -5888,

	SessionFailed = -5887,

	ResourceUsageTimeout = -5886,

	ActiveSessionsLimitExceeded = -5885,

	UserDidNotAllow = -5884,

	InvalidARConfiguration = -5883,

	AccessoryPeerDeviceUnavailable = -5882,

	IncompatiblePeerDevice = -5881,

	ActiveExtendedDistanceSessionsLimitExceeded = -5880
}

/**
 * @since 14.0
 */
export var NIErrorDomain: string;

export const enum NIMotionActivityState {

	Unknown = 0,

	Stationary = 1,

	Moving = 2
}

/**
 * @since 15.0
 */
export class NINearbyAccessoryConfiguration extends NIConfiguration {

	readonly accessoryDiscoveryToken: NIDiscoveryToken;

	/**
	 * @since 16.0
	 */
	cameraAssistanceEnabled: boolean;

	/**
	 * @since 16.0
	 */
	constructor(o: { accessoryData: NSData; bluetoothPeerIdentifier: NSUUID; });

	/**
	 * @since 27.0
	 */
	constructor(o: { bluetoothChannelSoundingIdentifier: NSUUID; previousBluetoothIdentifier: NSUUID | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { data: NSData; });

	constructor(args: interop.Args<{}, NINearbyAccessoryConfiguration.Initializers>);

	/**
	 * @since 16.0
	 */
	initWithAccessoryDataBluetoothPeerIdentifierError(accessoryData: NSData, identifier: NSUUID, error?: interop.Reference<NSError>): this;

	/**
	 * @since 27.0
	 */
	initWithBluetoothChannelSoundingIdentifierPreviousBluetoothIdentifier(bluetoothIdentifier: NSUUID, previousBluetoothIdentifier: NSUUID | null): this;

	initWithDataError(data: NSData, error?: interop.Reference<NSError>): this;
}

export namespace NINearbyAccessoryConfiguration {
	/** The initializer token objects NINearbyAccessoryConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { accessoryData: NSData; bluetoothPeerIdentifier: NSUUID; } | { bluetoothChannelSoundingIdentifier: NSUUID; previousBluetoothIdentifier: NSUUID | null; } | { coder: NSCoder; } | { data: NSData; };
}

/**
 * @since 14.0
 */
export class NINearbyObject extends NSObject implements NSCopying, NSSecureCoding {

	readonly direction: interop.Reference<number>;

	readonly discoveryToken: NIDiscoveryToken;

	readonly distance: number;

	/**
	 * @since 16.0
	 */
	readonly horizontalAngle: number;

	/**
	 * @since 16.0
	 */
	readonly verticalDirectionEstimate: NINearbyObjectVerticalDirectionEstimate;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NINearbyObject.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NINearbyObject {
	/** The initializer token objects NINearbyObject answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export var NINearbyObjectAngleNotAvailable: number;

/**
 * @since 14.0
 */
export var NINearbyObjectDirectionNotAvailable: interop.Reference<number>;

/**
 * @since 14.0
 */
export var NINearbyObjectDistanceNotAvailable: number;

export const enum NINearbyObjectRemovalReason {

	Timeout = 0,

	PeerEnded = 1
}

export const enum NINearbyObjectVerticalDirectionEstimate {

	Unknown = 0,

	Same = 1,

	Above = 2,

	Below = 3,

	AboveOrBelow = 4
}

/**
 * @since 16.0
 */
export var NINearbyObjectWorldTransformNotAvailable: simd_float4x4;

/**
 * @since 14.0
 */
export class NINearbyPeerConfiguration extends NIConfiguration {

	/**
	 * @since 16.0
	 */
	cameraAssistanceEnabled: boolean;

	/**
	 * @since 17.0
	 */
	extendedDistanceMeasurementEnabled: boolean;

	readonly peerDiscoveryToken: NIDiscoveryToken;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { peerToken: NIDiscoveryToken; });

	constructor(args: interop.Args<{}, NINearbyPeerConfiguration.Initializers>);

	initWithPeerToken(peerToken: NIDiscoveryToken): this;
}

export namespace NINearbyPeerConfiguration {
	/** The initializer token objects NINearbyPeerConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { peerToken: NIDiscoveryToken; };
}

/**
 * @since 14.0
 */
export class NISession extends NSObject {

	readonly configuration: NIConfiguration | null;

	delegate: NISessionDelegate | null;

	delegateQueue: NSObject & OS_dispatch_queue | null;

	readonly discoveryToken: NIDiscoveryToken | null;

	/**
	 * @since 16.0
	 */
	static readonly deviceCapabilities: NIDeviceCapability;

	/**
	 * @since 14.0
	 * @deprecated 16.0
	 */
	static readonly supported: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NISession.Initializers>);

	invalidate(): void;

	pause(): void;

	runWithConfiguration(configuration: NIConfiguration): void;

	/**
	 * @since 16.0
	 */
	setARSession(session: ARSession): void;

	/**
	 * @since 27.0
	 */
	updateMotionStateForObjectWithToken(motionState: NIMotionActivityState, token: NIDiscoveryToken): void;

	/**
	 * @since 16.0
	 */
	worldTransformForObject(object: NINearbyObject): simd_float4x4;
}

export namespace NISession {
	/** The initializer token objects NISession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export interface NISessionDelegate extends NSObjectProtocol {

	/**
	 * @since 15.0
	 */
	sessionDidGenerateShareableConfigurationDataForObject?(session: NISession, shareableConfigurationData: NSData, object: NINearbyObject): void;

	sessionDidInvalidateWithError?(session: NISession, error: NSError): void;

	sessionDidRemoveNearbyObjectsWithReason?(session: NISession, nearbyObjects: NSArray<NINearbyObject> | NINearbyObject[], reason: NINearbyObjectRemovalReason): void;

	/**
	 * @since 16.0
	 */
	sessionDidStartRunning?(session: NISession): void;

	/**
	 * @since 16.0
	 */
	sessionDidUpdateAlgorithmConvergenceForObject?(session: NISession, convergence: NIAlgorithmConvergence, object: NINearbyObject | null): void;

	/**
	 * @since 26.0
	 */
	sessionDidUpdateDLTDOAMeasurements?(session: NISession, measurements: NSArray<NIDLTDOAMeasurement> | NIDLTDOAMeasurement[]): void;

	sessionDidUpdateNearbyObjects?(session: NISession, nearbyObjects: NSArray<NINearbyObject> | NINearbyObject[]): void;

	sessionSuspensionEnded?(session: NISession): void;

	sessionWasSuspended?(session: NISession): void;
}
export var NISessionDelegate: {

	prototype: NISessionDelegate;
};
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/NearbyInteraction": typeof import("ns:native/ios/NearbyInteraction");
	}
}

/// <reference path="./ns!Contacts.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!_LocationEssentials.d.ts" />
declare module "ns:native/ios/CoreLocation" {
import type * as interop from "ns:interop";
import { CNPostalAddress } from "ns:native/ios/Contacts";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSLocale, NSMutableDictionary, NSSecureCoding, NSSet, NSTimeZone, NSUUID } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { CLLocation, CLLocationCoordinate2D } from "ns:native/ios/_LocationEssentials";
export * from "ns:native/ios/_LocationEssentials";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

export const enum CLAccuracyAuthorization {

	FullAccuracy = 0,

	ReducedAccuracy = 1
}

export const enum CLActivityType {

	Other = 1,

	AutomotiveNavigation = 2,

	Fitness = 3,

	OtherNavigation = 4,

	Airborne = 5,

	Maritime = 6
}

export const enum CLAuthorizationStatus {

	kCLAuthorizationStatusNotDetermined = 0,

	kCLAuthorizationStatusRestricted = 1,

	kCLAuthorizationStatusDenied = 2,

	kCLAuthorizationStatusAuthorizedAlways = 3,

	kCLAuthorizationStatusAuthorizedWhenInUse = 4,

	kCLAuthorizationStatusAuthorized = 3
}

/**
 * @since 17.0
 */
export class CLBackgroundActivitySession extends NSObject {

	/**
	 * @since 17.0
	 */
	static backgroundActivitySession(): CLBackgroundActivitySession;

	/**
	 * @since 18.0
	 */
	static backgroundActivitySessionWithQueueHandler(queue: NSObject & OS_dispatch_queue, handler: (p1: CLBackgroundActivitySessionDiagnostic) => void): CLBackgroundActivitySession;

	/**
	 * @since 17.0
	 */
	invalidate(): void;
}

export namespace CLBackgroundActivitySession {
	/** The initializer token objects CLBackgroundActivitySession answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class CLBackgroundActivitySessionDiagnostic extends NSObject {

	readonly authorizationDenied: boolean;

	readonly authorizationDeniedGlobally: boolean;

	/**
	 * @since 18.0
	 */
	readonly authorizationRequestInProgress: boolean;

	readonly authorizationRestricted: boolean;

	readonly insufficientlyInUse: boolean;

	/**
	 * @since 18.0
	 */
	readonly serviceSessionRequired: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CLBackgroundActivitySessionDiagnostic.Initializers>);
}

export namespace CLBackgroundActivitySessionDiagnostic {
	/** The initializer token objects CLBackgroundActivitySessionDiagnostic answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export class CLBeacon extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 13.0
	 */
	readonly UUID: NSUUID;

	readonly accuracy: number;

	readonly major: number;

	readonly minor: number;

	readonly proximity: CLProximity;

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	readonly proximityUUID: NSUUID;

	readonly rssi: number;

	/**
	 * @since 13.0
	 */
	readonly timestamp: Date;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CLBeacon.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CLBeacon {
	/** The initializer token objects CLBeacon answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class CLBeaconIdentityCondition extends CLCondition implements NSCopying, NSSecureCoding {

	readonly UUID: NSUUID;

	readonly major: number | null;

	readonly minor: number | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { UUID: NSUUID; });

	constructor(o: { UUID: NSUUID; major: number; });

	constructor(o: { UUID: NSUUID; major: number; minor: number; });

	constructor(args: interop.Args<{}, CLBeaconIdentityCondition.Initializers>);

	initWithUUID(uuid: NSUUID): this;

	initWithUUIDMajor(uuid: NSUUID, major: number): this;

	initWithUUIDMajorMinor(uuid: NSUUID, major: number, minor: number): this;
}

export namespace CLBeaconIdentityCondition {
	/** The initializer token objects CLBeaconIdentityCondition answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { UUID: NSUUID; } | { UUID: NSUUID; major: number; } | { UUID: NSUUID; major: number; minor: number; };
}

/**
 * @since 13.0
 * @deprecated 100000
 */
export class CLBeaconIdentityConstraint extends CLBeaconIdentityCondition implements NSCopying, NSSecureCoding {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { UUID: NSUUID; }); // inherited from CLBeaconIdentityCondition

	constructor(o: { UUID: NSUUID; major: number; }); // inherited from CLBeaconIdentityCondition

	constructor(o: { UUID: NSUUID; major: number; minor: number; }); // inherited from CLBeaconIdentityCondition

	constructor(args: interop.Args<{}, CLBeaconIdentityConstraint.Initializers>);
}

export namespace CLBeaconIdentityConstraint {
	/** The initializer token objects CLBeaconIdentityConstraint answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { UUID: NSUUID; } | { UUID: NSUUID; major: number; } | { UUID: NSUUID; major: number; minor: number; };
}

/**
 * @since 7.0
 * @deprecated 100000
 */
export class CLBeaconRegion extends CLRegion {

	/**
	 * @since 13.0
	 */
	readonly UUID: NSUUID;

	/**
	 * @since 13.0
	 */
	readonly beaconIdentityConstraint: CLBeaconIdentityConstraint;

	readonly major: number | null;

	readonly minor: number | null;

	notifyEntryStateOnDisplay: boolean;

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	readonly proximityUUID: NSUUID;

	constructor(); // inherited from NSObject

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	constructor(o: { circularRegionWithCenter: CLLocationCoordinate2D; radius: number; identifier: string; }); // inherited from CLRegion

	/**
	 * @since 13.0
	 */
	constructor(o: { beaconIdentityConstraint: CLBeaconIdentityConstraint; identifier: string; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	constructor(o: { proximityUUID: NSUUID; identifier: string; });

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	constructor(o: { proximityUUID: NSUUID; major: number; identifier: string; });

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	constructor(o: { proximityUUID: NSUUID; major: number; minor: number; identifier: string; });

	/**
	 * @since 13.0
	 */
	constructor(o: { UUID: NSUUID; identifier: string; });

	/**
	 * @since 13.0
	 */
	constructor(o: { UUID: NSUUID; major: number; identifier: string; });

	/**
	 * @since 13.0
	 */
	constructor(o: { UUID: NSUUID; major: number; minor: number; identifier: string; });

	constructor(args: interop.Args<{}, CLBeaconRegion.Initializers>);

	/**
	 * @since 13.0
	 */
	initWithBeaconIdentityConstraintIdentifier(beaconIdentityConstraint: CLBeaconIdentityConstraint, identifier: string): this;

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	initWithProximityUUIDIdentifier(proximityUUID: NSUUID, identifier: string): this;

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	initWithProximityUUIDMajorIdentifier(proximityUUID: NSUUID, major: number, identifier: string): this;

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	initWithProximityUUIDMajorMinorIdentifier(proximityUUID: NSUUID, major: number, minor: number, identifier: string): this;

	/**
	 * @since 13.0
	 */
	initWithUUIDIdentifier(uuid: NSUUID, identifier: string): this;

	/**
	 * @since 13.0
	 */
	initWithUUIDMajorIdentifier(uuid: NSUUID, major: number, identifier: string): this;

	/**
	 * @since 13.0
	 */
	initWithUUIDMajorMinorIdentifier(uuid: NSUUID, major: number, minor: number, identifier: string): this;

	peripheralDataWithMeasuredPower(measuredPower: number | null): NSMutableDictionary<string, any>;
}

export namespace CLBeaconRegion {
	/** The initializer token objects CLBeaconRegion answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { circularRegionWithCenter: CLLocationCoordinate2D; radius: number; identifier: string; } | { beaconIdentityConstraint: CLBeaconIdentityConstraint; identifier: string; } | { coder: NSCoder; } | { proximityUUID: NSUUID; identifier: string; } | { proximityUUID: NSUUID; major: number; identifier: string; } | { proximityUUID: NSUUID; major: number; minor: number; identifier: string; } | { UUID: NSUUID; identifier: string; } | { UUID: NSUUID; major: number; identifier: string; } | { UUID: NSUUID; major: number; minor: number; identifier: string; };
}

/**
 * @since 27.0
 */
export interface CLBodyIdentifiable extends NSObjectProtocol {
}
export var CLBodyIdentifiable: {

	prototype: CLBodyIdentifiable;
};

/**
 * @since 17.0
 */
export class CLCircularGeographicCondition extends CLCondition implements NSSecureCoding {

	readonly center: CLLocationCoordinate2D;

	readonly radius: number;

	constructor(o: { center: CLLocationCoordinate2D; radius: number; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CLCircularGeographicCondition.Initializers>);

	initWithCenterRadius(center: CLLocationCoordinate2D, radius: number): this;
}

export namespace CLCircularGeographicCondition {
	/** The initializer token objects CLCircularGeographicCondition answers to, for [interop.initializer.args]. */
	type Initializers = { center: CLLocationCoordinate2D; radius: number; } | { coder: NSCoder; };
}

/**
 * @since 7.0
 * @deprecated 100000
 */
export class CLCircularRegion extends CLRegion {

	constructor(); // inherited from NSObject

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	constructor(o: { circularRegionWithCenter: CLLocationCoordinate2D; radius: number; identifier: string; }); // inherited from CLRegion

	constructor(o: { center: CLLocationCoordinate2D; radius: number; identifier: string; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CLCircularRegion.Initializers>);

	initWithCenterRadiusIdentifier(center: CLLocationCoordinate2D, radius: number, identifier: string): this;
}

export namespace CLCircularRegion {
	/** The initializer token objects CLCircularRegion answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { circularRegionWithCenter: CLLocationCoordinate2D; radius: number; identifier: string; } | { center: CLLocationCoordinate2D; radius: number; identifier: string; } | { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class CLCondition extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CLCondition.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CLCondition {
	/** The initializer token objects CLCondition answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

export const enum CLDeviceOrientation {

	Unknown = 0,

	Portrait = 1,

	PortraitUpsideDown = 2,

	LandscapeLeft = 3,

	LandscapeRight = 4,

	FaceUp = 5,

	FaceDown = 6
}

export const enum CLError {

	kCLErrorLocationUnknown = 0,

	kCLErrorDenied = 1,

	kCLErrorNetwork = 2,

	kCLErrorHeadingFailure = 3,

	kCLErrorRegionMonitoringDenied = 4,

	kCLErrorRegionMonitoringFailure = 5,

	kCLErrorRegionMonitoringSetupDelayed = 6,

	kCLErrorRegionMonitoringResponseDelayed = 7,

	kCLErrorGeocodeFoundNoResult = 8,

	kCLErrorGeocodeFoundPartialResult = 9,

	kCLErrorGeocodeCanceled = 10,

	kCLErrorDeferredFailed = 11,

	kCLErrorDeferredNotUpdatingLocation = 12,

	kCLErrorDeferredAccuracyTooLow = 13,

	kCLErrorDeferredDistanceFiltered = 14,

	kCLErrorDeferredCanceled = 15,

	kCLErrorRangingUnavailable = 16,

	kCLErrorRangingFailure = 17,

	kCLErrorPromptDeclined = 18,

	kCLErrorHistoricalLocationError = 19
}

/**
 * @since 5.0
 * @deprecated 26.0
 */
export class CLGeocoder extends NSObject {

	readonly geocoding: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CLGeocoder.Initializers>);

	/**
	 * @since 5.0
	 * @deprecated 26.0
	 */
	cancelGeocode(): void;

	/**
	 * @since 5.0
	 * @deprecated 11.0
	 */
	geocodeAddressDictionaryCompletionHandler(addressDictionary: NSDictionary<any, any>, completionHandler: (p1: NSArray<CLPlacemark> | null, p2: NSError | null) => void): void;

	/**
	 * @since 5.0
	 * @deprecated 26.0
	 */
	geocodeAddressStringCompletionHandler(addressString: string, completionHandler: (p1: NSArray<CLPlacemark> | null, p2: NSError | null) => void): void;

	geocodeAddressStringInRegionCompletionHandler(addressString: string, region: CLRegion | null, completionHandler: (p1: NSArray<CLPlacemark> | null, p2: NSError | null) => void): void;

	/**
	 * @since 11.0
	 * @deprecated 26.0
	 */
	geocodeAddressStringInRegionPreferredLocaleCompletionHandler(addressString: string, region: CLRegion | null, locale: NSLocale | null, completionHandler: (p1: NSArray<CLPlacemark> | null, p2: NSError | null) => void): void;

	/**
	 * @since 11.0
	 * @deprecated 26.0
	 */
	geocodePostalAddressCompletionHandler(postalAddress: CNPostalAddress, completionHandler: (p1: NSArray<CLPlacemark> | null, p2: NSError | null) => void): void;

	/**
	 * @since 11.0
	 * @deprecated 26.0
	 */
	geocodePostalAddressPreferredLocaleCompletionHandler(postalAddress: CNPostalAddress, locale: NSLocale | null, completionHandler: (p1: NSArray<CLPlacemark> | null, p2: NSError | null) => void): void;

	/**
	 * @since 5.0
	 * @deprecated 26.0
	 */
	reverseGeocodeLocationCompletionHandler(location: CLLocation, completionHandler: (p1: NSArray<CLPlacemark> | null, p2: NSError | null) => void): void;

	/**
	 * @since 11.0
	 * @deprecated 26.0
	 */
	reverseGeocodeLocationPreferredLocaleCompletionHandler(location: CLLocation, locale: NSLocale | null, completionHandler: (p1: NSArray<CLPlacemark> | null, p2: NSError | null) => void): void;
}

export namespace CLGeocoder {
	/** The initializer token objects CLGeocoder answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 3.0
 */
export class CLHeading extends NSObject implements NSCopying, NSSecureCoding {

	readonly headingAccuracy: number;

	readonly magneticHeading: number;

	readonly timestamp: Date;

	readonly trueHeading: number;

	readonly x: number;

	readonly y: number;

	readonly z: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CLHeading.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CLHeading {
	/** The initializer token objects CLHeading answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum CLLiveUpdateConfiguration {

	Default = 0,

	AutomotiveNavigation = 1,

	OtherNavigation = 2,

	Fitness = 3,

	Airborne = 4,

	Maritime = 5
}

/**
 * @since 2.0
 */
export class CLLocationManager extends NSObject {

	/**
	 * @since 4.2
	 * @deprecated 14.0
	 */
	static authorizationStatus(): CLAuthorizationStatus;

	/**
	 * @since 6.0
	 * @deprecated 13.0
	 */
	static deferredLocationUpdatesAvailable(): boolean;

	/**
	 * @since 4.0
	 */
	static headingAvailable(): boolean;

	/**
	 * @since 7.0
	 */
	static isMonitoringAvailableForClass(regionClass: typeof NSObject): boolean;

	/**
	 * @since 7.0
	 */
	static isRangingAvailable(): boolean;

	/**
	 * @since 4.0
	 */
	static locationServicesEnabled(): boolean;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	static regionMonitoringAvailable(): boolean;

	/**
	 * @since 4.0
	 * @deprecated 6.0
	 */
	static regionMonitoringEnabled(): boolean;

	/**
	 * @since 4.0
	 */
	static significantLocationChangeMonitoringAvailable(): boolean;

	/**
	 * @since 14.0
	 */
	readonly accuracyAuthorization: CLAccuracyAuthorization;

	/**
	 * @since 6.0
	 */
	activityType: CLActivityType;

	/**
	 * @since 9.0
	 */
	allowsBackgroundLocationUpdates: boolean;

	/**
	 * @since 14.0
	 */
	readonly authorizationStatus: CLAuthorizationStatus;

	/**
	 * @since 14.0
	 */
	readonly authorizedForWidgetUpdates: boolean;

	delegate: CLLocationManagerDelegate | null;

	desiredAccuracy: number;

	distanceFilter: number;

	/**
	 * @since 4.0
	 */
	readonly heading: CLHeading | null;

	/**
	 * @since 3.0
	 * @deprecated 4.0
	 */
	readonly headingAvailable: boolean;

	/**
	 * @since 27.0
	 */
	headingBody: CLBodyIdentifiable | null;

	/**
	 * @since 3.0
	 */
	headingFilter: number;

	/**
	 * @since 4.0
	 * @deprecated 27.0
	 */
	headingOrientation: CLDeviceOrientation;

	readonly location: CLLocation | null;

	/**
	 * @since 2.0
	 * @deprecated 4.0
	 */
	readonly locationServicesEnabled: boolean;

	/**
	 * @since 4.0
	 */
	readonly maximumRegionMonitoringDistance: number;

	/**
	 * @since 4.0
	 */
	readonly monitoredRegions: NSSet<CLRegion>;

	/**
	 * @since 6.0
	 */
	pausesLocationUpdatesAutomatically: boolean;

	/**
	 * @since 3.2
	 * @deprecated 6.0
	 */
	purpose: string | null;

	/**
	 * @since 13.0
	 */
	readonly rangedBeaconConstraints: NSSet<CLBeaconIdentityConstraint>;

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	readonly rangedRegions: NSSet<CLRegion>;

	/**
	 * @since 11.0
	 */
	showsBackgroundLocationIndicator: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CLLocationManager.Initializers>);

	/**
	 * @since 6.0
	 * @deprecated 13.0
	 */
	allowDeferredLocationUpdatesUntilTraveledTimeout(distance: number, timeout: number): void;

	/**
	 * @since 6.0
	 * @deprecated 13.0
	 */
	disallowDeferredLocationUpdates(): void;

	/**
	 * @since 3.0
	 */
	dismissHeadingCalibrationDisplay(): void;

	/**
	 * @since 8.0
	 */
	requestAlwaysAuthorization(): void;

	/**
	 * @since 9.0
	 */
	requestLocation(): void;

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	requestStateForRegion(region: CLRegion): void;

	/**
	 * @since 14.0
	 */
	requestTemporaryFullAccuracyAuthorizationWithPurposeKey(purposeKey: string): void;

	/**
	 * @since 14.0
	 */
	requestTemporaryFullAccuracyAuthorizationWithPurposeKeyCompletion(purposeKey: string, completion: (p1: NSError | null) => void | null): void;

	/**
	 * @since 8.0
	 */
	requestWhenInUseAuthorization(): void;

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	startMonitoringForRegion(region: CLRegion): void;

	/**
	 * @since 4.0
	 * @deprecated 6.0
	 */
	startMonitoringForRegionDesiredAccuracy(region: CLRegion, accuracy: number): void;

	/**
	 * @since 15.0
	 */
	startMonitoringLocationPushesWithCompletion(completion: (p1: NSData | null, p2: NSError | null) => void | null): void;

	/**
	 * @since 4.0
	 */
	startMonitoringSignificantLocationChanges(): void;

	/**
	 * @since 8.0
	 */
	startMonitoringVisits(): void;

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	startRangingBeaconsInRegion(region: CLBeaconRegion): void;

	/**
	 * @since 13.0
	 */
	startRangingBeaconsSatisfyingConstraint(constraint: CLBeaconIdentityConstraint): void;

	/**
	 * @since 3.0
	 */
	startUpdatingHeading(): void;

	startUpdatingLocation(): void;

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	stopMonitoringForRegion(region: CLRegion): void;

	/**
	 * @since 15.0
	 */
	stopMonitoringLocationPushes(): void;

	/**
	 * @since 4.0
	 */
	stopMonitoringSignificantLocationChanges(): void;

	/**
	 * @since 8.0
	 */
	stopMonitoringVisits(): void;

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	stopRangingBeaconsInRegion(region: CLBeaconRegion): void;

	/**
	 * @since 13.0
	 */
	stopRangingBeaconsSatisfyingConstraint(constraint: CLBeaconIdentityConstraint): void;

	/**
	 * @since 3.0
	 */
	stopUpdatingHeading(): void;

	stopUpdatingLocation(): void;
}

export namespace CLLocationManager {
	/** The initializer token objects CLLocationManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface CLLocationManagerDelegate extends NSObjectProtocol {

	/**
	 * @since 14.0
	 */
	locationManagerDidChangeAuthorization?(manager: CLLocationManager): void;

	/**
	 * @since 4.2
	 * @deprecated 14.0
	 */
	locationManagerDidChangeAuthorizationStatus?(manager: CLLocationManager, status: CLAuthorizationStatus): void;

	/**
	 * @since 7.0
	 */
	locationManagerDidDetermineStateForRegion?(manager: CLLocationManager, state: CLRegionState, region: CLRegion): void;

	/**
	 * @since 4.0
	 */
	locationManagerDidEnterRegion?(manager: CLLocationManager, region: CLRegion): void;

	/**
	 * @since 4.0
	 */
	locationManagerDidExitRegion?(manager: CLLocationManager, region: CLRegion): void;

	/**
	 * @since 13.0
	 */
	locationManagerDidFailRangingBeaconsForConstraintError?(manager: CLLocationManager, beaconConstraint: CLBeaconIdentityConstraint, error: NSError): void;

	locationManagerDidFailWithError?(manager: CLLocationManager, error: NSError): void;

	/**
	 * @since 6.0
	 */
	locationManagerDidFinishDeferredUpdatesWithError?(manager: CLLocationManager, error: NSError | null): void;

	/**
	 * @since 6.0
	 */
	locationManagerDidPauseLocationUpdates?(manager: CLLocationManager): void;

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	locationManagerDidRangeBeaconsInRegion?(manager: CLLocationManager, beacons: NSArray<CLBeacon> | CLBeacon[], region: CLBeaconRegion): void;

	/**
	 * @since 13.0
	 */
	locationManagerDidRangeBeaconsSatisfyingConstraint?(manager: CLLocationManager, beacons: NSArray<CLBeacon> | CLBeacon[], beaconConstraint: CLBeaconIdentityConstraint): void;

	/**
	 * @since 6.0
	 */
	locationManagerDidResumeLocationUpdates?(manager: CLLocationManager): void;

	/**
	 * @since 5.0
	 */
	locationManagerDidStartMonitoringForRegion?(manager: CLLocationManager, region: CLRegion): void;

	/**
	 * @since 3.0
	 */
	locationManagerDidUpdateHeading?(manager: CLLocationManager, newHeading: CLHeading): void;

	/**
	 * @since 6.0
	 */
	locationManagerDidUpdateLocations?(manager: CLLocationManager, locations: NSArray<CLLocation> | CLLocation[]): void;

	/**
	 * @since 2.0
	 * @deprecated 6.0
	 */
	locationManagerDidUpdateToLocationFromLocation?(manager: CLLocationManager, newLocation: CLLocation, oldLocation: CLLocation): void;

	/**
	 * @since 8.0
	 */
	locationManagerDidVisit?(manager: CLLocationManager, visit: CLVisit): void;

	/**
	 * @since 4.0
	 */
	locationManagerMonitoringDidFailForRegionWithError?(manager: CLLocationManager, region: CLRegion | null, error: NSError): void;

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	locationManagerRangingBeaconsDidFailForRegionWithError?(manager: CLLocationManager, region: CLBeaconRegion, error: NSError): void;

	/**
	 * @since 3.0
	 */
	locationManagerShouldDisplayHeadingCalibration?(manager: CLLocationManager): boolean;
}
export var CLLocationManagerDelegate: {

	prototype: CLLocationManagerDelegate;
};

/**
 * @since 15.0
 */
export const enum CLLocationPushServiceError {

	Unknown = 0,

	MissingPushExtension = 1,

	MissingPushServerEnvironment = 2,

	MissingEntitlement = 3,

	UnsupportedPlatform = 4
}

/**
 * @since 15.0
 */
export var CLLocationPushServiceErrorDomain: string;

/**
 * @since 15.0
 */
export interface CLLocationPushServiceExtension extends NSObjectProtocol {

	didReceiveLocationPushPayloadCompletion(payload: NSDictionary<string, any>, completion: () => void): void;

	serviceExtensionWillTerminate?(): void;
}
export var CLLocationPushServiceExtension: {

	prototype: CLLocationPushServiceExtension;
};

/**
 * @since 17.0
 */
export class CLLocationUpdater extends NSObject {

	/**
	 * @since 17.0
	 */
	static liveUpdaterWithConfigurationQueueHandler(configuration: CLLiveUpdateConfiguration, queue: NSObject & OS_dispatch_queue, handler: (p1: CLUpdate | null) => void): CLLocationUpdater;

	/**
	 * @since 17.0
	 */
	static liveUpdaterWithQueueHandler(queue: NSObject & OS_dispatch_queue, handler: (p1: CLUpdate | null) => void): CLLocationUpdater;

	/**
	 * @since 17.0
	 */
	invalidate(): void;

	/**
	 * @since 17.0
	 */
	pause(): void;

	/**
	 * @since 17.0
	 */
	resume(): void;
}

export namespace CLLocationUpdater {
	/** The initializer token objects CLLocationUpdater answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CLMonitor extends NSObject {

	static requestMonitorWithConfigurationCompletion(config: CLMonitorConfiguration, completionHandler: (p1: CLMonitor) => void): void;

	readonly monitoredIdentifiers: NSArray<string>;

	readonly name: string;

	addConditionForMonitoringIdentifier(condition: CLCondition, identifier: string): void;

	addConditionForMonitoringIdentifierAssumedState(condition: CLCondition, identifier: string, state: CLMonitoringState): void;

	monitoringRecordForIdentifier(identifier: string): CLMonitoringRecord | null;

	removeConditionFromMonitoringWithIdentifier(identifier: string): void;
}

export namespace CLMonitor {
	/** The initializer token objects CLMonitor answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class CLMonitorConfiguration extends NSObject {

	static configWithMonitorNameQueueEventHandler(name: string, queue: NSObject & OS_dispatch_queue, eventHandler: (p1: CLMonitor, p2: CLMonitoringEvent) => void): CLMonitorConfiguration;

	readonly eventHandler: (p1: CLMonitor, p2: CLMonitoringEvent) => void;

	readonly name: string;

	readonly queue: NSObject & OS_dispatch_queue;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CLMonitorConfiguration.Initializers>);
}

export namespace CLMonitorConfiguration {
	/** The initializer token objects CLMonitorConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.0
 */
export class CLMonitoringEvent extends NSObject implements NSSecureCoding {

	/**
	 * @since 18.0
	 */
	readonly accuracyLimited: boolean;

	/**
	 * @since 18.0
	 */
	readonly authorizationDenied: boolean;

	/**
	 * @since 18.0
	 */
	readonly authorizationDeniedGlobally: boolean;

	/**
	 * @since 18.0
	 */
	readonly authorizationRequestInProgress: boolean;

	/**
	 * @since 18.0
	 */
	readonly authorizationRestricted: boolean;

	/**
	 * @since 18.0
	 */
	readonly conditionLimitExceeded: boolean;

	/**
	 * @since 18.0
	 */
	readonly conditionUnsupported: boolean;

	readonly date: Date;

	readonly identifier: string;

	/**
	 * @since 18.0
	 */
	readonly insufficientlyInUse: boolean;

	/**
	 * @since 18.0
	 */
	readonly persistenceUnavailable: boolean;

	readonly refinement: CLCondition | null;

	/**
	 * @since 18.0
	 */
	readonly serviceSessionRequired: boolean;

	readonly state: CLMonitoringState;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CLMonitoringEvent.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CLMonitoringEvent {
	/** The initializer token objects CLMonitoringEvent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class CLMonitoringRecord extends NSObject implements NSSecureCoding {

	readonly condition: CLCondition;

	readonly lastEvent: CLMonitoringEvent;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CLMonitoringRecord.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CLMonitoringRecord {
	/** The initializer token objects CLMonitoringRecord answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

export const enum CLMonitoringState {

	Unknown = 0,

	Satisfied = 1,

	Unsatisfied = 2,

	Unmonitored = 3
}

/**
 * @since 5.0
 * @deprecated 100000
 */
export class CLPlacemark extends NSObject implements NSCopying, NSSecureCoding {

	readonly ISOcountryCode: string | null;

	/**
	 * @since 5.0
	 * @deprecated 11.0
	 */
	readonly addressDictionary: NSDictionary<any, any> | null;

	readonly administrativeArea: string | null;

	readonly areasOfInterest: NSArray<string> | null;

	readonly country: string | null;

	readonly inlandWater: string | null;

	readonly locality: string | null;

	readonly location: CLLocation | null;

	readonly name: string | null;

	readonly ocean: string | null;

	/**
	 * @since 11.0
	 * @deprecated 100000
	 */
	readonly postalAddress: CNPostalAddress | null;

	readonly postalCode: string | null;

	readonly region: CLRegion | null;

	readonly subAdministrativeArea: string | null;

	readonly subLocality: string | null;

	readonly subThoroughfare: string | null;

	readonly thoroughfare: string | null;

	/**
	 * @since 9.0
	 */
	readonly timeZone: NSTimeZone | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { placemark: CLPlacemark; });

	constructor(args: interop.Args<{}, CLPlacemark.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithPlacemark(placemark: CLPlacemark): this;
}

export namespace CLPlacemark {
	/** The initializer token objects CLPlacemark answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { placemark: CLPlacemark; };
}

/**
 * @since 7.0
 */
export const enum CLProximity {

	Unknown = 0,

	Immediate = 1,

	Near = 2,

	Far = 3
}

/**
 * @since 4.0
 */
export class CLRegion extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	readonly center: CLLocationCoordinate2D;

	/**
	 * @since 4.0
	 */
	readonly identifier: string;

	/**
	 * @since 7.0
	 */
	notifyOnEntry: boolean;

	/**
	 * @since 7.0
	 */
	notifyOnExit: boolean;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	readonly radius: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	constructor(o: { circularRegionWithCenter: CLLocationCoordinate2D; radius: number; identifier: string; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CLRegion.Initializers>);

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	containsCoordinate(coordinate: CLLocationCoordinate2D): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	initCircularRegionWithCenterRadiusIdentifier(center: CLLocationCoordinate2D, radius: number, identifier: string): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace CLRegion {
	/** The initializer token objects CLRegion answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { circularRegionWithCenter: CLLocationCoordinate2D; radius: number; identifier: string; } | { coder: NSCoder; };
}

/**
 * @since 7.0
 */
export const enum CLRegionState {

	Unknown = 0,

	Inside = 1,

	Outside = 2
}

/**
 * @since 18.0
 */
export class CLServiceSession extends NSObject {

	/**
	 * @since 18.0
	 */
	static sessionRequiringAuthorization(authorizationRequirement: CLServiceSessionAuthorizationRequirement): CLServiceSession;

	/**
	 * @since 18.0
	 */
	static sessionRequiringAuthorizationFullAccuracyPurposeKey(authorizationRequirement: CLServiceSessionAuthorizationRequirement, purposeKey: string): CLServiceSession;

	/**
	 * @since 18.0
	 */
	static sessionRequiringAuthorizationFullAccuracyPurposeKeyQueueHandler(authorizationRequirement: CLServiceSessionAuthorizationRequirement, purposeKey: string, queue: NSObject & OS_dispatch_queue, handler: (p1: CLServiceSessionDiagnostic) => void): CLServiceSession;

	/**
	 * @since 18.0
	 */
	static sessionRequiringAuthorizationQueueHandler(authorizationRequirement: CLServiceSessionAuthorizationRequirement, queue: NSObject & OS_dispatch_queue, handler: (p1: CLServiceSessionDiagnostic) => void): CLServiceSession;

	/**
	 * @since 18.0
	 */
	invalidate(): void;
}

export namespace CLServiceSession {
	/** The initializer token objects CLServiceSession answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum CLServiceSessionAuthorizationRequirement {

	None = 0,

	WhenInUse = 1,

	Always = 2
}

/**
 * @since 18.0
 */
export class CLServiceSessionDiagnostic extends NSObject {

	readonly alwaysAuthorizationDenied: boolean;

	readonly authorizationDenied: boolean;

	readonly authorizationDeniedGlobally: boolean;

	readonly authorizationRequestInProgress: boolean;

	readonly authorizationRestricted: boolean;

	readonly fullAccuracyDenied: boolean;

	readonly insufficientlyInUse: boolean;

	readonly serviceSessionRequired: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CLServiceSessionDiagnostic.Initializers>);
}

export namespace CLServiceSessionDiagnostic {
	/** The initializer token objects CLServiceSessionDiagnostic answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.0
 */
export class CLUpdate extends NSObject {

	/**
	 * @since 18.0
	 */
	readonly accuracyLimited: boolean;

	/**
	 * @since 18.0
	 */
	readonly authorizationDenied: boolean;

	/**
	 * @since 18.0
	 */
	readonly authorizationDeniedGlobally: boolean;

	/**
	 * @since 18.0
	 */
	readonly authorizationRequestInProgress: boolean;

	/**
	 * @since 18.0
	 */
	readonly authorizationRestricted: boolean;

	/**
	 * @since 18.0
	 */
	readonly insufficientlyInUse: boolean;

	/**
	 * @since 17.0
	 * @deprecated 17.0
	 */
	readonly isStationary: boolean;

	/**
	 * @since 17.0
	 */
	readonly location: CLLocation | null;

	/**
	 * @since 18.0
	 */
	readonly locationUnavailable: boolean;

	/**
	 * @since 18.0
	 */
	readonly serviceSessionRequired: boolean;

	/**
	 * @since 18.0
	 */
	readonly stationary: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CLUpdate.Initializers>);
}

export namespace CLUpdate {
	/** The initializer token objects CLUpdate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export class CLVisit extends NSObject implements NSCopying, NSSecureCoding {

	readonly arrivalDate: Date;

	readonly coordinate: CLLocationCoordinate2D;

	readonly departureDate: Date;

	readonly horizontalAccuracy: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CLVisit.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CLVisit {
	/** The initializer token objects CLVisit answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export var kCLErrorDomain: string;

/**
 * @since 5.0
 */
export var kCLErrorUserInfoAlternateRegionKey: string;

export var kCLHeadingFilterNone: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreLocation": typeof import("ns:native/ios/CoreLocation");
	}
}

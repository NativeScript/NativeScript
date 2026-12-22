/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/_LocationEssentials" {
import type * as interop from "ns:interop";
import { NSCoder, NSCopying, NSSecureCoding } from "ns:native/ios/Foundation";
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
 * @since 8.0
 */
export class CLFloor extends NSObject implements NSCopying, NSSecureCoding {

	readonly level: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CLFloor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CLFloor {
	/** The initializer token objects CLFloor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 2.0
 */
export class CLLocation extends NSObject implements NSCopying, NSSecureCoding {

	readonly altitude: number;

	readonly coordinate: CLLocationCoordinate2D;

	/**
	 * @since 2.2
	 */
	readonly course: number;

	/**
	 * @since 13.4
	 */
	readonly courseAccuracy: number;

	/**
	 * @since 15
	 */
	readonly ellipsoidalAltitude: number;

	/**
	 * @since 8.0
	 */
	readonly floor: CLFloor | null;

	readonly horizontalAccuracy: number;

	/**
	 * @since 15.0
	 */
	readonly sourceInformation: CLLocationSourceInformation | null;

	/**
	 * @since 2.2
	 */
	readonly speed: number;

	/**
	 * @since 10.0
	 */
	readonly speedAccuracy: number;

	readonly timestamp: Date;

	readonly verticalAccuracy: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 13.4
	 */
	constructor(o: { coordinate: CLLocationCoordinate2D; altitude: number; horizontalAccuracy: number; verticalAccuracy: number; course: number; courseAccuracy: number; speed: number; speedAccuracy: number; timestamp: Date; });

	/**
	 * @since 15.0
	 */
	constructor(o: { coordinate: CLLocationCoordinate2D; altitude: number; horizontalAccuracy: number; verticalAccuracy: number; course: number; courseAccuracy: number; speed: number; speedAccuracy: number; timestamp: Date; sourceInfo: CLLocationSourceInformation; });

	/**
	 * @since 4.2
	 */
	constructor(o: { coordinate: CLLocationCoordinate2D; altitude: number; horizontalAccuracy: number; verticalAccuracy: number; course: number; speed: number; timestamp: Date; });

	constructor(o: { coordinate: CLLocationCoordinate2D; altitude: number; horizontalAccuracy: number; verticalAccuracy: number; timestamp: Date; });

	constructor(o: { latitude: number; longitude: number; });

	constructor(args: interop.Args<{}, CLLocation.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 3.2
	 */
	distanceFromLocation(location: CLLocation): number;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 2.0
	 * @deprecated 3.2
	 */
	getDistanceFrom(location: CLLocation): number;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 13.4
	 */
	initWithCoordinateAltitudeHorizontalAccuracyVerticalAccuracyCourseCourseAccuracySpeedSpeedAccuracyTimestamp(coordinate: CLLocationCoordinate2D, altitude: number, hAccuracy: number, vAccuracy: number, course: number, courseAccuracy: number, speed: number, speedAccuracy: number, timestamp: Date): this;

	/**
	 * @since 15.0
	 */
	initWithCoordinateAltitudeHorizontalAccuracyVerticalAccuracyCourseCourseAccuracySpeedSpeedAccuracyTimestampSourceInfo(coordinate: CLLocationCoordinate2D, altitude: number, hAccuracy: number, vAccuracy: number, course: number, courseAccuracy: number, speed: number, speedAccuracy: number, timestamp: Date, sourceInfo: CLLocationSourceInformation): this;

	/**
	 * @since 4.2
	 */
	initWithCoordinateAltitudeHorizontalAccuracyVerticalAccuracyCourseSpeedTimestamp(coordinate: CLLocationCoordinate2D, altitude: number, hAccuracy: number, vAccuracy: number, course: number, speed: number, timestamp: Date): this;

	initWithCoordinateAltitudeHorizontalAccuracyVerticalAccuracyTimestamp(coordinate: CLLocationCoordinate2D, altitude: number, hAccuracy: number, vAccuracy: number, timestamp: Date): this;

	initWithLatitudeLongitude(latitude: number, longitude: number): this;
}

export namespace CLLocation {
	/** The initializer token objects CLLocation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { coordinate: CLLocationCoordinate2D; altitude: number; horizontalAccuracy: number; verticalAccuracy: number; course: number; courseAccuracy: number; speed: number; speedAccuracy: number; timestamp: Date; } | { coordinate: CLLocationCoordinate2D; altitude: number; horizontalAccuracy: number; verticalAccuracy: number; course: number; courseAccuracy: number; speed: number; speedAccuracy: number; timestamp: Date; sourceInfo: CLLocationSourceInformation; } | { coordinate: CLLocationCoordinate2D; altitude: number; horizontalAccuracy: number; verticalAccuracy: number; course: number; speed: number; timestamp: Date; } | { coordinate: CLLocationCoordinate2D; altitude: number; horizontalAccuracy: number; verticalAccuracy: number; timestamp: Date; } | { latitude: number; longitude: number; };
}

export interface CLLocationCoordinate2D {
	latitude: number;
	longitude: number;
}
export var CLLocationCoordinate2D: interop.StructType<CLLocationCoordinate2D>;

/**
 * @since 4.0
 */
export function CLLocationCoordinate2DIsValid(coord: CLLocationCoordinate2D): boolean;

/**
 * @since 4.0
 */
export function CLLocationCoordinate2DMake(latitude: number, longitude: number): CLLocationCoordinate2D;

/**
 * @since 6.0
 */
export var CLLocationDistanceMax: number;

/**
 * @since 15.0
 */
export class CLLocationSourceInformation extends NSObject implements NSCopying, NSSecureCoding {

	readonly isProducedByAccessory: boolean;

	readonly isSimulatedBySoftware: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { softwareSimulationState: boolean; andExternalAccessoryState: boolean; });

	constructor(args: interop.Args<{}, CLLocationSourceInformation.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSoftwareSimulationStateAndExternalAccessoryState(isSoftware: boolean, isAccessory: boolean): this;
}

export namespace CLLocationSourceInformation {
	/** The initializer token objects CLLocationSourceInformation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { softwareSimulationState: boolean; andExternalAccessoryState: boolean; };
}

/**
 * @since 6.0
 */
export var CLTimeIntervalMax: number;

export var kCLDistanceFilterNone: number;

export var kCLLocationAccuracyBest: number;

/**
 * @since 4.0
 */
export var kCLLocationAccuracyBestForNavigation: number;

export var kCLLocationAccuracyHundredMeters: number;

export var kCLLocationAccuracyKilometer: number;

export var kCLLocationAccuracyNearestTenMeters: number;

/**
 * @since 14.0
 */
export var kCLLocationAccuracyReduced: number;

export var kCLLocationAccuracyThreeKilometers: number;

/**
 * @since 4.0
 */
export var kCLLocationCoordinate2DInvalid: CLLocationCoordinate2D;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/_LocationEssentials": typeof import("ns:native/ios/_LocationEssentials");
	}
}

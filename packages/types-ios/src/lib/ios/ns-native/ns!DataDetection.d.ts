/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/DataDetection" {
import type * as interop from "ns:interop";
import { NSTimeZone, NSURL } from "ns:native/ios/Foundation";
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
 * @since 15.0
 */
export class DDMatch extends NSObject {

	readonly matchedString: string;
}

export namespace DDMatch {
	/** The initializer token objects DDMatch answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class DDMatchCalendarEvent extends DDMatch {

	readonly allDay: boolean;

	readonly endDate: Date | null;

	readonly endTimeZone: NSTimeZone | null;

	readonly startDate: Date | null;

	readonly startTimeZone: NSTimeZone | null;
}

export namespace DDMatchCalendarEvent {
	/** The initializer token objects DDMatchCalendarEvent answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class DDMatchEmailAddress extends DDMatch {

	readonly emailAddress: string;

	readonly label: string | null;
}

export namespace DDMatchEmailAddress {
	/** The initializer token objects DDMatchEmailAddress answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class DDMatchFlightNumber extends DDMatch {

	readonly airline: string;

	readonly flightNumber: string;
}

export namespace DDMatchFlightNumber {
	/** The initializer token objects DDMatchFlightNumber answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class DDMatchLink extends DDMatch {

	readonly URL: NSURL;
}

export namespace DDMatchLink {
	/** The initializer token objects DDMatchLink answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class DDMatchMoneyAmount extends DDMatch {

	readonly amount: number;

	readonly currency: string;
}

export namespace DDMatchMoneyAmount {
	/** The initializer token objects DDMatchMoneyAmount answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class DDMatchPhoneNumber extends DDMatch {

	readonly label: string | null;

	readonly phoneNumber: string;
}

export namespace DDMatchPhoneNumber {
	/** The initializer token objects DDMatchPhoneNumber answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class DDMatchPostalAddress extends DDMatch {

	readonly city: string | null;

	readonly country: string | null;

	readonly postalCode: string | null;

	readonly state: string | null;

	readonly street: string | null;
}

export namespace DDMatchPostalAddress {
	/** The initializer token objects DDMatchPostalAddress answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class DDMatchShipmentTrackingNumber extends DDMatch {

	readonly carrier: string;

	readonly trackingNumber: string;
}

export namespace DDMatchShipmentTrackingNumber {
	/** The initializer token objects DDMatchShipmentTrackingNumber answers to, for [interop.initializer.args]. */
	type Initializers = never;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/DataDetection": typeof import("ns:native/ios/DataDetection");
	}
}

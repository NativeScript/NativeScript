/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
declare module "ns:native/ios/OSLog" {
import type * as interop from "ns:interop";
import { NSArray, NSCoder, NSData, NSEnumerator, NSError, NSPredicate, NSSecureCoding, NSURL } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";

/**
 * @since 15.0
 */
export class OSLogEntry extends NSObject implements NSSecureCoding {

	/**
	 * @since 15.0
	 */
	readonly composedMessage: string;

	/**
	 * @since 15.0
	 */
	readonly date: Date;

	/**
	 * @since 15.0
	 */
	readonly storeCategory: OSLogEntryStoreCategory;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, OSLogEntry.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace OSLogEntry {
	/** The initializer token objects OSLogEntry answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export class OSLogEntryActivity extends OSLogEntry implements OSLogEntryFromProcess {

	/**
	 * @since 15.0
	 */
	readonly parentActivityIdentifier: number;

	/**
	 * @since 15.0
	 */
	readonly activityIdentifier: number; // inherited from OSLogEntryFromProcess

	/**
	 * @since 15.0
	 */
	readonly process: string; // inherited from OSLogEntryFromProcess

	/**
	 * @since 15.0
	 */
	readonly processIdentifier: number; // inherited from OSLogEntryFromProcess

	/**
	 * @since 15.0
	 */
	readonly sender: string; // inherited from OSLogEntryFromProcess

	/**
	 * @since 15.0
	 */
	readonly threadIdentifier: number; // inherited from OSLogEntryFromProcess

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, OSLogEntryActivity.Initializers>);
}

export namespace OSLogEntryActivity {
	/** The initializer token objects OSLogEntryActivity answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export class OSLogEntryBoundary extends OSLogEntry {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, OSLogEntryBoundary.Initializers>);
}

export namespace OSLogEntryBoundary {
	/** The initializer token objects OSLogEntryBoundary answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export interface OSLogEntryFromProcess {

	/**
	 * @since 15.0
	 */
	activityIdentifier: number;

	/**
	 * @since 15.0
	 */
	process: string;

	/**
	 * @since 15.0
	 */
	processIdentifier: number;

	/**
	 * @since 15.0
	 */
	sender: string;

	/**
	 * @since 15.0
	 */
	threadIdentifier: number;
}
export var OSLogEntryFromProcess: {

	prototype: OSLogEntryFromProcess;
};

/**
 * @since 15.0
 */
export class OSLogEntryLog extends OSLogEntry implements OSLogEntryFromProcess, OSLogEntryWithPayload {

	/**
	 * @since 15.0
	 */
	readonly level: OSLogEntryLogLevel;

	/**
	 * @since 15.0
	 */
	readonly activityIdentifier: number; // inherited from OSLogEntryFromProcess

	/**
	 * @since 15.0
	 */
	readonly category: string; // inherited from OSLogEntryWithPayload

	/**
	 * @since 15.0
	 */
	readonly components: NSArray<OSLogMessageComponent>; // inherited from OSLogEntryWithPayload

	/**
	 * @since 15.0
	 */
	readonly formatString: string; // inherited from OSLogEntryWithPayload

	/**
	 * @since 15.0
	 */
	readonly process: string; // inherited from OSLogEntryFromProcess

	/**
	 * @since 15.0
	 */
	readonly processIdentifier: number; // inherited from OSLogEntryFromProcess

	/**
	 * @since 15.0
	 */
	readonly sender: string; // inherited from OSLogEntryFromProcess

	/**
	 * @since 15.0
	 */
	readonly subsystem: string; // inherited from OSLogEntryWithPayload

	/**
	 * @since 15.0
	 */
	readonly threadIdentifier: number; // inherited from OSLogEntryFromProcess

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, OSLogEntryLog.Initializers>);
}

export namespace OSLogEntryLog {
	/** The initializer token objects OSLogEntryLog answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export const enum OSLogEntryLogLevel {

	Undefined = 0,

	Debug = 1,

	Info = 2,

	Notice = 3,

	Error = 4,

	Fault = 5
}

/**
 * @since 15.0
 */
export class OSLogEntrySignpost extends OSLogEntry implements OSLogEntryFromProcess, OSLogEntryWithPayload {

	/**
	 * @since 15.0
	 */
	readonly signpostIdentifier: number;

	/**
	 * @since 15.0
	 */
	readonly signpostName: string;

	/**
	 * @since 15.0
	 */
	readonly signpostType: OSLogEntrySignpostType;

	/**
	 * @since 15.0
	 */
	readonly activityIdentifier: number; // inherited from OSLogEntryFromProcess

	/**
	 * @since 15.0
	 */
	readonly category: string; // inherited from OSLogEntryWithPayload

	/**
	 * @since 15.0
	 */
	readonly components: NSArray<OSLogMessageComponent>; // inherited from OSLogEntryWithPayload

	/**
	 * @since 15.0
	 */
	readonly formatString: string; // inherited from OSLogEntryWithPayload

	/**
	 * @since 15.0
	 */
	readonly process: string; // inherited from OSLogEntryFromProcess

	/**
	 * @since 15.0
	 */
	readonly processIdentifier: number; // inherited from OSLogEntryFromProcess

	/**
	 * @since 15.0
	 */
	readonly sender: string; // inherited from OSLogEntryFromProcess

	/**
	 * @since 15.0
	 */
	readonly subsystem: string; // inherited from OSLogEntryWithPayload

	/**
	 * @since 15.0
	 */
	readonly threadIdentifier: number; // inherited from OSLogEntryFromProcess

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, OSLogEntrySignpost.Initializers>);
}

export namespace OSLogEntrySignpost {
	/** The initializer token objects OSLogEntrySignpost answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export const enum OSLogEntrySignpostType {

	Undefined = 0,

	IntervalBegin = 1,

	IntervalEnd = 2,

	Event = 3
}

/**
 * @since 15.0
 */
export const enum OSLogEntryStoreCategory {

	Undefined = 0,

	Metadata = 1,

	ShortTerm = 2,

	LongTermAuto = 3,

	LongTerm1 = 4,

	LongTerm3 = 5,

	LongTerm7 = 6,

	LongTerm14 = 7,

	LongTerm30 = 8
}

/**
 * @since 15.0
 */
export interface OSLogEntryWithPayload {

	/**
	 * @since 15.0
	 */
	category: string;

	/**
	 * @since 15.0
	 */
	components: NSArray<OSLogMessageComponent>;

	/**
	 * @since 15.0
	 */
	formatString: string;

	/**
	 * @since 15.0
	 */
	subsystem: string;
}
export var OSLogEntryWithPayload: {

	prototype: OSLogEntryWithPayload;
};

/**
 * @since 15.0
 */
export class OSLogEnumerator extends NSEnumerator<NSObject> {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, OSLogEnumerator.Initializers>);
}

export namespace OSLogEnumerator {
	/** The initializer token objects OSLogEnumerator answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export const enum OSLogEnumeratorOptions {

	Reverse = 1
}

/**
 * @since 15.0
 */
export class OSLogMessageComponent extends NSObject implements NSSecureCoding {

	/**
	 * @since 15.0
	 */
	readonly argumentCategory: OSLogMessageComponentArgumentCategory;

	/**
	 * @since 15.0
	 */
	readonly argumentDataValue: NSData | null;

	/**
	 * @since 15.0
	 */
	readonly argumentDoubleValue: number;

	/**
	 * @since 15.0
	 */
	readonly argumentInt64Value: number;

	/**
	 * @since 15.0
	 */
	readonly argumentNumberValue: number | null;

	/**
	 * @since 15.0
	 */
	readonly argumentStringValue: string | null;

	/**
	 * @since 15.0
	 */
	readonly argumentUInt64Value: number;

	/**
	 * @since 15.0
	 */
	readonly formatSubstring: string;

	/**
	 * @since 15.0
	 */
	readonly placeholder: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, OSLogMessageComponent.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace OSLogMessageComponent {
	/** The initializer token objects OSLogMessageComponent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export const enum OSLogMessageComponentArgumentCategory {

	Undefined = 0,

	Data = 1,

	Double = 2,

	Int64 = 3,

	String = 4,

	UInt64 = 5
}

/**
 * @since 15.0
 */
export class OSLogPosition extends NSObject {
}

export namespace OSLogPosition {
	/** The initializer token objects OSLogPosition answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class OSLogStore extends NSObject {

	/**
	 * @since 15.0
	 */
	static storeWithScopeError(scope: OSLogStoreScope, error?: interop.Reference<NSError>): OSLogStore;

	/**
	 * @since 15.0
	 */
	static storeWithURLError(url: NSURL, error?: interop.Reference<NSError>): OSLogStore;

	/**
	 * @since 15.0
	 */
	entriesEnumeratorAndReturnError(error?: interop.Reference<NSError>): OSLogEnumerator | null;

	/**
	 * @since 15.0
	 */
	entriesEnumeratorWithOptionsPositionPredicateError(options: OSLogEnumeratorOptions, position: OSLogPosition | null, predicate: NSPredicate | null, error?: interop.Reference<NSError>): OSLogEnumerator | null;

	/**
	 * @since 15.0
	 */
	positionWithDate(date: Date): OSLogPosition;

	/**
	 * @since 15.0
	 */
	positionWithTimeIntervalSinceEnd(seconds: number): OSLogPosition;

	/**
	 * @since 15.0
	 */
	positionWithTimeIntervalSinceLatestBoot(seconds: number): OSLogPosition;
}

export namespace OSLogStore {
	/** The initializer token objects OSLogStore answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export const enum OSLogStoreScope {

	System = 0,

	CurrentProcessIdentifier = 1
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/OSLog": typeof import("ns:native/ios/OSLog");
	}
}

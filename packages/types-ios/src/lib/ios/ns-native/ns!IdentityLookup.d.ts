/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/IdentityLookup" {
import type * as interop from "ns:interop";
import { NSArray, NSCoder, NSData, NSDictionary, NSError, NSExtensionContext, NSHTTPURLResponse, NSSecureCoding } from "ns:native/ios/Foundation";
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
 * @since 12.0
 */
export class ILCallClassificationRequest extends ILClassificationRequest implements NSSecureCoding {

	readonly callCommunications: NSArray<ILCallCommunication>;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ILCallClassificationRequest.Initializers>);
}

export namespace ILCallClassificationRequest {
	/** The initializer token objects ILCallClassificationRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export class ILCallCommunication extends ILCommunication {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ILCallCommunication.Initializers>);

	isEqualToCallCommunication(communication: ILCallCommunication): boolean;
}

export namespace ILCallCommunication {
	/** The initializer token objects ILCallCommunication answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export const enum ILClassificationAction {

	None = 0,

	ReportNotJunk = 1,

	ReportJunk = 2,

	ReportJunkAndBlockSender = 3
}

/**
 * @since 12.0
 */
export class ILClassificationRequest extends NSObject implements NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ILClassificationRequest.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ILClassificationRequest {
	/** The initializer token objects ILClassificationRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export class ILClassificationResponse extends NSObject implements NSSecureCoding {

	readonly action: ILClassificationAction;

	userInfo: NSDictionary<string, any> | null;

	/**
	 * @since 12.1
	 */
	userString: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { classificationAction: ILClassificationAction; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ILClassificationResponse.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithClassificationAction(action: ILClassificationAction): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace ILClassificationResponse {
	/** The initializer token objects ILClassificationResponse answers to, for [interop.initializer.args]. */
	type Initializers = { classificationAction: ILClassificationAction; } | { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export class ILCommunication extends NSObject implements NSSecureCoding {

	readonly dateReceived: Date;

	readonly sender: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ILCommunication.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	isEqualToCommunication(communication: ILCommunication): boolean;
}

export namespace ILCommunication {
	/** The initializer token objects ILCommunication answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export class ILMessageClassificationRequest extends ILClassificationRequest implements NSSecureCoding {

	readonly messageCommunications: NSArray<ILMessageCommunication>;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ILMessageClassificationRequest.Initializers>);
}

export namespace ILMessageClassificationRequest {
	/** The initializer token objects ILMessageClassificationRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export class ILMessageCommunication extends ILCommunication {

	readonly messageBody: string | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ILMessageCommunication.Initializers>);

	isEqualToMessageCommunication(communication: ILMessageCommunication): boolean;
}

export namespace ILMessageCommunication {
	/** The initializer token objects ILMessageCommunication answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export const enum ILMessageFilterAction {

	None = 0,

	Allow = 1,

	Junk = 2,

	Filter = 2,

	Promotion = 3,

	Transaction = 4
}

/**
 * @since 16.0
 */
export interface ILMessageFilterCapabilitiesQueryHandling extends NSObjectProtocol {

	handleCapabilitiesQueryRequestContextCompletion(capabilitiesQueryRequest: ILMessageFilterCapabilitiesQueryRequest, context: ILMessageFilterExtensionContext, completion: (p1: ILMessageFilterCapabilitiesQueryResponse) => void): void;
}
export var ILMessageFilterCapabilitiesQueryHandling: {

	prototype: ILMessageFilterCapabilitiesQueryHandling;
};

/**
 * @since 16.0
 */
export class ILMessageFilterCapabilitiesQueryRequest extends NSObject implements NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ILMessageFilterCapabilitiesQueryRequest.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ILMessageFilterCapabilitiesQueryRequest {
	/** The initializer token objects ILMessageFilterCapabilitiesQueryRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export class ILMessageFilterCapabilitiesQueryResponse extends NSObject implements NSSecureCoding {

	promotionalSubActions: NSArray<number>;

	transactionalSubActions: NSArray<number>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ILMessageFilterCapabilitiesQueryResponse.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ILMessageFilterCapabilitiesQueryResponse {
	/** The initializer token objects ILMessageFilterCapabilitiesQueryResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export const enum ILMessageFilterError {

	System = 1,

	InvalidNetworkURL = 2,

	NetworkURLUnauthorized = 3,

	NetworkRequestFailed = 4,

	RedundantNetworkDeferral = 5
}

/**
 * @since 11.0
 */
export var ILMessageFilterErrorDomain: string;

/**
 * @since 11.0
 */
export class ILMessageFilterExtension extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ILMessageFilterExtension.Initializers>);
}

export namespace ILMessageFilterExtension {
	/** The initializer token objects ILMessageFilterExtension answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class ILMessageFilterExtensionContext extends NSExtensionContext {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ILMessageFilterExtensionContext.Initializers>);

	deferQueryRequestToNetworkWithCompletion(completion: (p1: ILNetworkResponse | null, p2: NSError | null) => void): void;
}

export namespace ILMessageFilterExtensionContext {
	/** The initializer token objects ILMessageFilterExtensionContext answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export interface ILMessageFilterQueryHandling extends NSObjectProtocol {

	handleQueryRequestContextCompletion(queryRequest: ILMessageFilterQueryRequest, context: ILMessageFilterExtensionContext, completion: (p1: ILMessageFilterQueryResponse) => void): void;
}
export var ILMessageFilterQueryHandling: {

	prototype: ILMessageFilterQueryHandling;
};

/**
 * @since 11.0
 */
export class ILMessageFilterQueryRequest extends NSObject implements NSSecureCoding {

	readonly messageBody: string | null;

	/**
	 * @since 16.0
	 */
	readonly receiverISOCountryCode: string | null;

	readonly sender: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ILMessageFilterQueryRequest.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ILMessageFilterQueryRequest {
	/** The initializer token objects ILMessageFilterQueryRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class ILMessageFilterQueryResponse extends NSObject implements NSSecureCoding {

	action: ILMessageFilterAction;

	/**
	 * @since 16.0
	 */
	subAction: ILMessageFilterSubAction;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ILMessageFilterQueryResponse.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ILMessageFilterQueryResponse {
	/** The initializer token objects ILMessageFilterQueryResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 16.0
 */
export const enum ILMessageFilterSubAction {

	None = 0,

	TransactionalOthers = 10000,

	TransactionalFinance = 10001,

	TransactionalOrders = 10002,

	TransactionalReminders = 10003,

	TransactionalHealth = 10004,

	TransactionalWeather = 10005,

	TransactionalCarrier = 10006,

	TransactionalRewards = 10007,

	TransactionalPublicServices = 10008,

	PromotionalOthers = 20000,

	PromotionalOffers = 20001,

	PromotionalCoupons = 20002
}

/**
 * @since 11.0
 */
export class ILNetworkResponse extends NSObject implements NSSecureCoding {

	readonly data: NSData;

	readonly urlResponse: NSHTTPURLResponse;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ILNetworkResponse.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ILNetworkResponse {
	/** The initializer token objects ILNetworkResponse answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/IdentityLookup": typeof import("ns:native/ios/IdentityLookup");
	}
}

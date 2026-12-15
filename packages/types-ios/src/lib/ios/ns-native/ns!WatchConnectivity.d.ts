/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/WatchConnectivity" {
import type * as interop from "ns:interop";
import { NSArray, NSCoder, NSData, NSDictionary, NSError, NSProgress, NSSecureCoding, NSURL } from "ns:native/ios/Foundation";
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
 * @since 9.0
 */
export const enum WCErrorCode {

	GenericError = 7001,

	SessionNotSupported = 7002,

	SessionMissingDelegate = 7003,

	SessionNotActivated = 7004,

	DeviceNotPaired = 7005,

	WatchAppNotInstalled = 7006,

	NotReachable = 7007,

	InvalidParameter = 7008,

	PayloadTooLarge = 7009,

	PayloadUnsupportedTypes = 7010,

	MessageReplyFailed = 7011,

	MessageReplyTimedOut = 7012,

	FileAccessDenied = 7013,

	DeliveryFailed = 7014,

	InsufficientSpace = 7015,

	SessionInactive = 7016,

	TransferTimedOut = 7017,

	CompanionAppNotInstalled = 7018,

	WatchOnlyApp = 7019
}

/**
 * @since 9.0
 */
export var WCErrorDomain: string;

/**
 * @since 9.0
 */
export class WCSession extends NSObject {

	static isSupported(): boolean;

	/**
	 * @since 9.3
	 */
	readonly activationState: WCSessionActivationState;

	readonly applicationContext: NSDictionary<string, any>;

	readonly complicationEnabled: boolean;

	delegate: WCSessionDelegate | null;

	/**
	 * @since 10.0
	 */
	readonly hasContentPending: boolean;

	readonly outstandingFileTransfers: NSArray<WCSessionFileTransfer>;

	readonly outstandingUserInfoTransfers: NSArray<WCSessionUserInfoTransfer>;

	readonly paired: boolean;

	readonly reachable: boolean;

	readonly receivedApplicationContext: NSDictionary<string, any>;

	/**
	 * @since 10.0
	 */
	readonly remainingComplicationUserInfoTransfers: number;

	readonly watchAppInstalled: boolean;

	readonly watchDirectoryURL: NSURL | null;

	static readonly defaultSession: WCSession;

	activateSession(): void;

	sendMessageDataReplyHandlerErrorHandler(data: NSData, replyHandler: (p1: NSData) => void | null, errorHandler: (p1: NSError) => void | null): void;

	sendMessageReplyHandlerErrorHandler(message: NSDictionary<string, any>, replyHandler: (p1: NSDictionary<string, any>) => void | null, errorHandler: (p1: NSError) => void | null): void;

	transferCurrentComplicationUserInfo(userInfo: NSDictionary<string, any>): WCSessionUserInfoTransfer;

	transferFileMetadata(file: NSURL, metadata: NSDictionary<string, any> | null): WCSessionFileTransfer;

	transferUserInfo(userInfo: NSDictionary<string, any>): WCSessionUserInfoTransfer;

	updateApplicationContextError(applicationContext: NSDictionary<string, any>, error?: interop.Reference<NSError>): boolean;
}

export namespace WCSession {
	/** The initializer token objects WCSession answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 9.3
 */
export const enum WCSessionActivationState {

	NotActivated = 0,

	Inactive = 1,

	Activated = 2
}

export interface WCSessionDelegate extends NSObjectProtocol {

	/**
	 * @since 9.3
	 */
	sessionActivationDidCompleteWithStateError(session: WCSession, activationState: WCSessionActivationState, error: NSError | null): void;

	/**
	 * @since 9.3
	 */
	sessionDidBecomeInactive(session: WCSession): void;

	/**
	 * @since 9.3
	 */
	sessionDidDeactivate(session: WCSession): void;

	sessionDidFinishFileTransferError?(session: WCSession, fileTransfer: WCSessionFileTransfer, error: NSError | null): void;

	sessionDidFinishUserInfoTransferError?(session: WCSession, userInfoTransfer: WCSessionUserInfoTransfer, error: NSError | null): void;

	sessionDidReceiveApplicationContext?(session: WCSession, applicationContext: NSDictionary<string, any>): void;

	sessionDidReceiveFile?(session: WCSession, file: WCSessionFile): void;

	sessionDidReceiveMessage?(session: WCSession, message: NSDictionary<string, any>): void;

	sessionDidReceiveMessageData?(session: WCSession, messageData: NSData): void;

	sessionDidReceiveMessageDataReplyHandler?(session: WCSession, messageData: NSData, replyHandler: (p1: NSData) => void): void;

	sessionDidReceiveMessageReplyHandler?(session: WCSession, message: NSDictionary<string, any>, replyHandler: (p1: NSDictionary<string, any>) => void): void;

	sessionDidReceiveUserInfo?(session: WCSession, userInfo: NSDictionary<string, any>): void;

	sessionReachabilityDidChange?(session: WCSession): void;

	sessionWatchStateDidChange?(session: WCSession): void;
}
export var WCSessionDelegate: {

	prototype: WCSessionDelegate;
};

/**
 * @since 9.0
 */
export class WCSessionFile extends NSObject {

	readonly fileURL: NSURL;

	readonly metadata: NSDictionary<string, any> | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WCSessionFile.Initializers>);
}

export namespace WCSessionFile {
	/** The initializer token objects WCSessionFile answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class WCSessionFileTransfer extends NSObject {

	readonly file: WCSessionFile;

	/**
	 * @since 12.0
	 */
	readonly progress: NSProgress;

	readonly transferring: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, WCSessionFileTransfer.Initializers>);

	cancel(): void;
}

export namespace WCSessionFileTransfer {
	/** The initializer token objects WCSessionFileTransfer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class WCSessionUserInfoTransfer extends NSObject implements NSSecureCoding {

	readonly currentComplicationInfo: boolean;

	readonly transferring: boolean;

	readonly userInfo: NSDictionary<string, any>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, WCSessionUserInfoTransfer.Initializers>);

	cancel(): void;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace WCSessionUserInfoTransfer {
	/** The initializer token objects WCSessionUserInfoTransfer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/WatchConnectivity": typeof import("ns:native/ios/WatchConnectivity");
	}
}

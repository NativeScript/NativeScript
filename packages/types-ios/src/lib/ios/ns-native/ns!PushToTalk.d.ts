/// <reference path="./ns!AVFAudio.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/PushToTalk" {
import type * as interop from "ns:interop";
import { AVAudioSession } from "ns:native/ios/AVFAudio";
import { NSData, NSDictionary, NSError, NSUUID } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIImage } from "ns:native/ios/UIKit";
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
 * @since 16.0
 */
export class PTChannelDescriptor extends NSObject {

	readonly image: UIImage | null;

	readonly name: string;

	constructor(o: { name: string; image: UIImage | null; });

	constructor(args: interop.Args<{}, PTChannelDescriptor.Initializers>);

	initWithNameImage(name: string, image: UIImage | null): this;
}

export namespace PTChannelDescriptor {
	/** The initializer token objects PTChannelDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { name: string; image: UIImage | null; };
}

/**
 * @since 16.0
 */
export const enum PTChannelError {

	Unknown = 0,

	ChannelNotFound = 1,

	ChannelLimitReached = 2,

	CallActive = 3,

	TransmissionInProgress = 4,

	TransmissionNotFound = 5,

	AppNotForeground = 6,

	DeviceManagementRestriction = 7,

	ScreenTimeRestriction = 8,

	TransmissionNotAllowed = 9
}

/**
 * @since 16.0
 */
export var PTChannelErrorDomain: string;

/**
 * @since 16.0
 */
export const enum PTChannelJoinReason {

	DeveloperRequest = 0,

	ChannelRestoration = 1
}

/**
 * @since 16.0
 */
export const enum PTChannelLeaveReason {

	Unknown = 0,

	UserRequest = 1,

	DeveloperRequest = 2,

	SystemPolicy = 3
}

/**
 * @since 16.0
 */
export class PTChannelManager extends NSObject {

	static channelManagerWithDelegateRestorationDelegateCompletionHandler(delegate: PTChannelManagerDelegate, restorationDelegate: PTChannelRestorationDelegate, completionHandler: (p1: PTChannelManager | null, p2: NSError | null) => void): void;

	readonly activeChannelUUID: NSUUID | null;

	leaveChannelWithUUID(channelUUID: NSUUID): void;

	requestBeginTransmittingWithChannelUUID(channelUUID: NSUUID): void;

	requestJoinChannelWithUUIDDescriptor(channelUUID: NSUUID, descriptor: PTChannelDescriptor): void;

	/**
	 * @since 17.0
	 */
	setAccessoryButtonEventsEnabledForChannelUUIDCompletionHandler(enabled: boolean, channelUUID: NSUUID, completionHandler: (p1: NSError | null) => void | null): void;

	setActiveRemoteParticipantForChannelUUIDCompletionHandler(participant: PTParticipant | null, channelUUID: NSUUID, completionHandler: (p1: NSError | null) => void | null): void;

	setChannelDescriptorForChannelUUIDCompletionHandler(channelDescriptor: PTChannelDescriptor, channelUUID: NSUUID, completionHandler: (p1: NSError | null) => void | null): void;

	setServiceStatusForChannelUUIDCompletionHandler(status: PTServiceStatus, channelUUID: NSUUID, completionHandler: (p1: NSError | null) => void | null): void;

	setTransmissionModeForChannelUUIDCompletionHandler(transmissionMode: PTTransmissionMode, channelUUID: NSUUID, completionHandler: (p1: NSError | null) => void | null): void;

	stopTransmittingWithChannelUUID(channelUUID: NSUUID): void;
}

export namespace PTChannelManager {
	/** The initializer token objects PTChannelManager answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 16.0
 */
export interface PTChannelManagerDelegate extends NSObjectProtocol {

	channelManagerChannelUUIDDidBeginTransmittingFromSource(channelManager: PTChannelManager, channelUUID: NSUUID, source: PTChannelTransmitRequestSource): void;

	channelManagerChannelUUIDDidEndTransmittingFromSource(channelManager: PTChannelManager, channelUUID: NSUUID, source: PTChannelTransmitRequestSource): void;

	channelManagerDidActivateAudioSession(channelManager: PTChannelManager, audioSession: AVAudioSession): void;

	channelManagerDidDeactivateAudioSession(channelManager: PTChannelManager, audioSession: AVAudioSession): void;

	channelManagerDidJoinChannelWithUUIDReason(channelManager: PTChannelManager, channelUUID: NSUUID, reason: PTChannelJoinReason): void;

	channelManagerDidLeaveChannelWithUUIDReason(channelManager: PTChannelManager, channelUUID: NSUUID, reason: PTChannelLeaveReason): void;

	channelManagerFailedToBeginTransmittingInChannelWithUUIDError?(channelManager: PTChannelManager, channelUUID: NSUUID, error: NSError): void;

	channelManagerFailedToJoinChannelWithUUIDError?(channelManager: PTChannelManager, channelUUID: NSUUID, error: NSError): void;

	channelManagerFailedToLeaveChannelWithUUIDError?(channelManager: PTChannelManager, channelUUID: NSUUID, error: NSError): void;

	channelManagerFailedToStopTransmittingInChannelWithUUIDError?(channelManager: PTChannelManager, channelUUID: NSUUID, error: NSError): void;

	channelManagerReceivedEphemeralPushToken(channelManager: PTChannelManager, pushToken: NSData): void;

	incomingPushResultForChannelManagerChannelUUIDPushPayload(channelManager: PTChannelManager, channelUUID: NSUUID, pushPayload: NSDictionary<string, any>): PTPushResult;

	/**
	 * @since 17.2
	 */
	incomingServiceUpdatePushForChannelManagerChannelUUIDPushPayloadIsHighPriorityRemainingHighPriorityBudgetWithCompletionHandler?(channelManager: PTChannelManager, channelUUID: NSUUID, pushPayload: NSDictionary<string, any>, isHighPriority: boolean, remainingHighPriorityBudget: number, completion: () => void): void;
}
export var PTChannelManagerDelegate: {

	prototype: PTChannelManagerDelegate;
};

/**
 * @since 16.0
 */
export interface PTChannelRestorationDelegate extends NSObjectProtocol {

	channelDescriptorForRestoredChannelUUID(channelUUID: NSUUID): PTChannelDescriptor;
}
export var PTChannelRestorationDelegate: {

	prototype: PTChannelRestorationDelegate;
};

/**
 * @since 16.0
 */
export const enum PTChannelTransmitRequestSource {

	Unknown = 0,

	UserRequest = 1,

	DeveloperRequest = 2,

	HandsfreeButton = 3
}

/**
 * @since 16.0
 */
export const enum PTInstantiationError {

	Unknown = 0,

	InvalidPlatform = 1,

	MissingBackgroundMode = 2,

	MissingPushServerEnvironment = 3,

	MissingEntitlement = 4,

	InstantiationAlreadyInProgress = 5
}

/**
 * @since 16.0
 */
export var PTInstantiationErrorDomain: string;

/**
 * @since 16.0
 */
export class PTParticipant extends NSObject {

	readonly image: UIImage | null;

	readonly name: string;

	constructor(o: { name: string; image: UIImage | null; });

	constructor(args: interop.Args<{}, PTParticipant.Initializers>);

	initWithNameImage(name: string, image: UIImage | null): this;
}

export namespace PTParticipant {
	/** The initializer token objects PTParticipant answers to, for [interop.initializer.args]. */
	type Initializers = { name: string; image: UIImage | null; };
}

/**
 * @since 16.0
 */
export class PTPushResult extends NSObject {

	static pushResultForActiveRemoteParticipant(participant: PTParticipant): PTPushResult;

	static readonly leaveChannelPushResult: PTPushResult;
}

export namespace PTPushResult {
	/** The initializer token objects PTPushResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 16.0
 */
export const enum PTServiceStatus {

	Ready = 0,

	Connecting = 1,

	Unavailable = 2
}

/**
 * @since 16.0
 */
export const enum PTTransmissionMode {

	FullDuplex = 0,

	HalfDuplex = 1,

	ListenOnly = 2
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/PushToTalk": typeof import("ns:native/ios/PushToTalk");
	}
}

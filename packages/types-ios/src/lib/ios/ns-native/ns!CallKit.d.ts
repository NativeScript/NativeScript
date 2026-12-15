/// <reference path="./ns!AVFAudio.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CallKit" {
import type * as interop from "ns:interop";
import { AVAudioSession } from "ns:native/ios/AVFAudio";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSExtensionContext, NSExtensionRequestHandling, NSSecureCoding, NSSet, NSUUID } from "ns:native/ios/Foundation";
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
 * @since 10.0
 */
export class CXAction extends NSObject implements NSCopying, NSSecureCoding {

	readonly UUID: NSUUID;

	readonly complete: boolean;

	readonly timeoutDate: Date;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CXAction.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	fail(): void;

	fulfill(): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CXAction {
	/** The initializer token objects CXAction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class CXAnswerCallAction extends CXCallAction {

	constructor(o: { callUUID: NSUUID; }); // inherited from CXCallAction

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CXAnswerCallAction.Initializers>);

	fulfillWithDateConnected(dateConnected: Date): void;
}

export namespace CXAnswerCallAction {
	/** The initializer token objects CXAnswerCallAction answers to, for [interop.initializer.args]. */
	type Initializers = { callUUID: NSUUID; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class CXCall extends NSObject {

	readonly UUID: NSUUID;

	readonly hasConnected: boolean;

	readonly hasEnded: boolean;

	readonly onHold: boolean;

	readonly outgoing: boolean;

	isEqualToCall(call: CXCall): boolean;
}

export namespace CXCall {
	/** The initializer token objects CXCall answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class CXCallAction extends CXAction {

	readonly callUUID: NSUUID;

	constructor(o: { callUUID: NSUUID; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CXCallAction.Initializers>);

	initWithCallUUID(callUUID: NSUUID): this;
}

export namespace CXCallAction {
	/** The initializer token objects CXCallAction answers to, for [interop.initializer.args]. */
	type Initializers = { callUUID: NSUUID; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class CXCallController extends NSObject {

	readonly callObserver: CXCallObserver;

	constructor(); // inherited from NSObject

	constructor(o: { queue: NSObject & OS_dispatch_queue; });

	constructor(args: interop.Args<{}, CXCallController.Initializers>);

	initWithQueue(queue: NSObject & OS_dispatch_queue): this;

	requestTransactionCompletion(transaction: CXTransaction, completion: (p1: NSError | null) => void): void;

	/**
	 * @since 11.0
	 */
	requestTransactionWithActionCompletion(action: CXAction, completion: (p1: NSError | null) => void): void;

	/**
	 * @since 11.0
	 */
	requestTransactionWithActionsCompletion(actions: NSArray<CXAction> | CXAction[], completion: (p1: NSError | null) => void): void;
}

export namespace CXCallController {
	/** The initializer token objects CXCallController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { queue: NSObject & OS_dispatch_queue; };
}

/**
 * @since 10.0
 */
export const enum CXCallDirectoryEnabledStatus {

	Unknown = 0,

	Disabled = 1,

	Enabled = 2
}

/**
 * @since 10.0
 */
export class CXCallDirectoryExtensionContext extends NSExtensionContext {

	delegate: CXCallDirectoryExtensionContextDelegate | null;

	/**
	 * @since 11.0
	 */
	readonly incremental: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CXCallDirectoryExtensionContext.Initializers>);

	addBlockingEntryWithNextSequentialPhoneNumber(phoneNumber: number): void;

	addIdentificationEntryWithNextSequentialPhoneNumberLabel(phoneNumber: number, label: string): void;

	completeRequestWithCompletionHandler(completion: (p1: boolean) => void | null): void;

	/**
	 * @since 11.0
	 */
	removeAllBlockingEntries(): void;

	/**
	 * @since 11.0
	 */
	removeAllIdentificationEntries(): void;

	/**
	 * @since 11.0
	 */
	removeBlockingEntryWithPhoneNumber(phoneNumber: number): void;

	/**
	 * @since 11.0
	 */
	removeIdentificationEntryWithPhoneNumber(phoneNumber: number): void;
}

export namespace CXCallDirectoryExtensionContext {
	/** The initializer token objects CXCallDirectoryExtensionContext answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export interface CXCallDirectoryExtensionContextDelegate extends NSObjectProtocol {

	requestFailedForExtensionContextWithError(extensionContext: CXCallDirectoryExtensionContext, error: NSError): void;
}
export var CXCallDirectoryExtensionContextDelegate: {

	prototype: CXCallDirectoryExtensionContextDelegate;
};

/**
 * @since 10.0
 */
export class CXCallDirectoryManager extends NSObject {

	static readonly sharedInstance: CXCallDirectoryManager;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CXCallDirectoryManager.Initializers>);

	getEnabledStatusForExtensionWithIdentifierCompletionHandler(identifier: string, completion: (p1: CXCallDirectoryEnabledStatus, p2: NSError | null) => void): void;

	/**
	 * @since 13.4
	 */
	openSettingsWithCompletionHandler(completion: (p1: NSError | null) => void | null): void;

	reloadExtensionWithIdentifierCompletionHandler(identifier: string, completion: (p1: NSError | null) => void | null): void;
}

export namespace CXCallDirectoryManager {
	/** The initializer token objects CXCallDirectoryManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export var CXCallDirectoryPhoneNumberMax: number;

/**
 * @since 10.0
 */
export class CXCallDirectoryProvider extends NSObject implements NSExtensionRequestHandling {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CXCallDirectoryProvider.Initializers>);

	beginRequestWithExtensionContext(context: CXCallDirectoryExtensionContext): void;
}

export namespace CXCallDirectoryProvider {
	/** The initializer token objects CXCallDirectoryProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export const enum CXCallEndedReason {

	Failed = 1,

	RemoteEnded = 2,

	Unanswered = 3,

	AnsweredElsewhere = 4,

	DeclinedElsewhere = 5
}

/**
 * @since 10.0
 */
export class CXCallObserver extends NSObject {

	readonly calls: NSArray<CXCall>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CXCallObserver.Initializers>);

	setDelegateQueue(delegate: CXCallObserverDelegate | null, queue: NSObject & OS_dispatch_queue | null): void;
}

export namespace CXCallObserver {
	/** The initializer token objects CXCallObserver answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export interface CXCallObserverDelegate extends NSObjectProtocol {

	callObserverCallChanged(callObserver: CXCallObserver, call: CXCall): void;
}
export var CXCallObserverDelegate: {

	prototype: CXCallObserverDelegate;
};

/**
 * @since 10.0
 */
export class CXCallUpdate extends NSObject implements NSCopying {

	hasVideo: boolean;

	localizedCallerName: string | null;

	remoteHandle: CXHandle | null;

	supportsDTMF: boolean;

	supportsGrouping: boolean;

	supportsHolding: boolean;

	supportsUngrouping: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CXCallUpdate.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace CXCallUpdate {
	/** The initializer token objects CXCallUpdate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class CXEndCallAction extends CXCallAction {

	constructor(o: { callUUID: NSUUID; }); // inherited from CXCallAction

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CXEndCallAction.Initializers>);

	fulfillWithDateEnded(dateEnded: Date): void;
}

export namespace CXEndCallAction {
	/** The initializer token objects CXEndCallAction answers to, for [interop.initializer.args]. */
	type Initializers = { callUUID: NSUUID; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum CXErrorCode {

	UnknownError = 0,

	Unentitled = 1,

	InvalidArgument = 2,

	MissingVoIPBackgroundMode = 3
}

/**
 * @since 10.0
 */
export const enum CXErrorCodeCallDirectoryManagerError {

	Unknown = 0,

	NoExtensionFound = 1,

	LoadingInterrupted = 2,

	EntriesOutOfOrder = 3,

	DuplicateEntries = 4,

	MaximumEntriesExceeded = 5,

	ExtensionDisabled = 6,

	CurrentlyLoading = 7,

	UnexpectedIncrementalRemoval = 8
}

/**
 * @since 10.0
 */
export const enum CXErrorCodeIncomingCallError {

	Unknown = 0,

	Unentitled = 1,

	CallUUIDAlreadyExists = 2,

	FilteredByDoNotDisturb = 3,

	FilteredByBlockList = 4,

	FilteredDuringRestrictedSharingMode = 5,

	CallIsProtected = 6,

	FilteredBySensitiveParticipants = 7
}

/**
 * @since 14.5
 */
export const enum CXErrorCodeNotificationServiceExtensionError {

	Unknown = 0,

	InvalidClientProcess = 1,

	MissingNotificationFilteringEntitlement = 2
}

/**
 * @since 10.0
 */
export const enum CXErrorCodeRequestTransactionError {

	Unknown = 0,

	Unentitled = 1,

	UnknownCallProvider = 2,

	EmptyTransaction = 3,

	UnknownCallUUID = 4,

	CallUUIDAlreadyExists = 5,

	InvalidAction = 6,

	MaximumCallGroupsReached = 7,

	CallIsProtected = 8
}

/**
 * @since 10.0
 */
export var CXErrorDomain: string;

/**
 * @since 10.0
 */
export var CXErrorDomainCallDirectoryManager: string;

/**
 * @since 10.0
 */
export var CXErrorDomainIncomingCall: string;

/**
 * @since 14.5
 */
export var CXErrorDomainNotificationServiceExtension: string;

/**
 * @since 10.0
 */
export var CXErrorDomainRequestTransaction: string;

/**
 * @since 10.0
 */
export class CXHandle extends NSObject implements NSCopying, NSSecureCoding {

	readonly type: CXHandleType;

	readonly value: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { type: CXHandleType; value: string; });

	constructor(args: interop.Args<{}, CXHandle.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTypeValue(type: CXHandleType, value: string): this;

	isEqualToHandle(handle: CXHandle): boolean;
}

export namespace CXHandle {
	/** The initializer token objects CXHandle answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { type: CXHandleType; value: string; };
}

/**
 * @since 10.0
 */
export const enum CXHandleType {

	Generic = 1,

	PhoneNumber = 2,

	EmailAddress = 3
}

/**
 * @since 10.0
 */
export class CXPlayDTMFCallAction extends CXCallAction {

	digits: string;

	type: CXPlayDTMFCallActionType;

	constructor(o: { callUUID: NSUUID; digits: string; type: CXPlayDTMFCallActionType; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CXPlayDTMFCallAction.Initializers>);

	initWithCallUUIDDigitsType(callUUID: NSUUID, digits: string, type: CXPlayDTMFCallActionType): this;
}

export namespace CXPlayDTMFCallAction {
	/** The initializer token objects CXPlayDTMFCallAction answers to, for [interop.initializer.args]. */
	type Initializers = { callUUID: NSUUID; digits: string; type: CXPlayDTMFCallActionType; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum CXPlayDTMFCallActionType {

	SingleTone = 1,

	SoftPause = 2,

	HardPause = 3
}

/**
 * @since 10.0
 */
export class CXProvider extends NSObject {

	/**
	 * @since 14.5
	 */
	static reportNewIncomingVoIPPushPayloadCompletion(dictionaryPayload: NSDictionary<any, any>, completion: (p1: NSError | null) => void | null): void;

	configuration: CXProviderConfiguration;

	readonly pendingTransactions: NSArray<CXTransaction>;

	constructor(o: { configuration: CXProviderConfiguration; });

	constructor(args: interop.Args<{}, CXProvider.Initializers>);

	initWithConfiguration(configuration: CXProviderConfiguration): this;

	invalidate(): void;

	pendingCallActionsOfClassWithCallUUID(callActionClass: typeof NSObject, callUUID: NSUUID): NSArray<CXCallAction>;

	reportCallWithUUIDEndedAtDateReason(UUID: NSUUID, dateEnded: Date | null, endedReason: CXCallEndedReason): void;

	reportCallWithUUIDUpdated(UUID: NSUUID, update: CXCallUpdate): void;

	reportNewIncomingCallWithUUIDUpdateCompletion(UUID: NSUUID, update: CXCallUpdate, completion: (p1: NSError | null) => void): void;

	reportOutgoingCallWithUUIDConnectedAtDate(UUID: NSUUID, dateConnected: Date | null): void;

	reportOutgoingCallWithUUIDStartedConnectingAtDate(UUID: NSUUID, dateStartedConnecting: Date | null): void;

	setDelegateQueue(delegate: CXProviderDelegate | null, queue: NSObject & OS_dispatch_queue | null): void;
}

export namespace CXProvider {
	/** The initializer token objects CXProvider answers to, for [interop.initializer.args]. */
	type Initializers = { configuration: CXProviderConfiguration; };
}

/**
 * @since 10.0
 */
export class CXProviderConfiguration extends NSObject implements NSCopying {

	iconTemplateImageData: NSData | null;

	/**
	 * @since 11.0
	 */
	includesCallsInRecents: boolean;

	/**
	 * @since 10.0
	 * @deprecated 14.0
	 */
	readonly localizedName: string | null;

	maximumCallGroups: number;

	maximumCallsPerCallGroup: number;

	ringtoneSound: string | null;

	supportedHandleTypes: NSSet<number>;

	/**
	 * @since 26.0
	 */
	supportsAudioTranslation: boolean;

	supportsVideo: boolean;

	constructor(); // inherited from NSObject

	/**
	 * @since 10.0
	 * @deprecated 14.0
	 */
	constructor(o: { localizedName: string; });

	constructor(args: interop.Args<{}, CXProviderConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 10.0
	 * @deprecated 14.0
	 */
	initWithLocalizedName(localizedName: string): this;
}

export namespace CXProviderConfiguration {
	/** The initializer token objects CXProviderConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { localizedName: string; };
}

/**
 * @since 10.0
 */
export interface CXProviderDelegate extends NSObjectProtocol {

	providerDidActivateAudioSession?(provider: CXProvider, audioSession: AVAudioSession): void;

	providerDidBegin?(provider: CXProvider): void;

	providerDidDeactivateAudioSession?(provider: CXProvider, audioSession: AVAudioSession): void;

	providerDidReset(provider: CXProvider): void;

	providerExecuteTransaction?(provider: CXProvider, transaction: CXTransaction): boolean;

	providerPerformAnswerCallAction?(provider: CXProvider, action: CXAnswerCallAction): void;

	providerPerformEndCallAction?(provider: CXProvider, action: CXEndCallAction): void;

	providerPerformPlayDTMFCallAction?(provider: CXProvider, action: CXPlayDTMFCallAction): void;

	providerPerformSetGroupCallAction?(provider: CXProvider, action: CXSetGroupCallAction): void;

	providerPerformSetHeldCallAction?(provider: CXProvider, action: CXSetHeldCallAction): void;

	providerPerformSetMutedCallAction?(provider: CXProvider, action: CXSetMutedCallAction): void;

	providerPerformSetTranslatingCallAction?(provider: CXProvider, action: CXSetTranslatingCallAction): void;

	providerPerformStartCallAction?(provider: CXProvider, action: CXStartCallAction): void;

	providerTimedOutPerformingAction?(provider: CXProvider, action: CXAction): void;
}
export var CXProviderDelegate: {

	prototype: CXProviderDelegate;
};

/**
 * @since 10.0
 */
export class CXSetGroupCallAction extends CXCallAction {

	callUUIDToGroupWith: NSUUID | null;

	constructor(o: { callUUID: NSUUID; callUUIDToGroupWith: NSUUID | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CXSetGroupCallAction.Initializers>);

	initWithCallUUIDCallUUIDToGroupWith(callUUID: NSUUID, callUUIDToGroupWith: NSUUID | null): this;
}

export namespace CXSetGroupCallAction {
	/** The initializer token objects CXSetGroupCallAction answers to, for [interop.initializer.args]. */
	type Initializers = { callUUID: NSUUID; callUUIDToGroupWith: NSUUID | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class CXSetHeldCallAction extends CXCallAction {

	onHold: boolean;

	constructor(o: { callUUID: NSUUID; onHold: boolean; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CXSetHeldCallAction.Initializers>);

	initWithCallUUIDOnHold(callUUID: NSUUID, onHold: boolean): this;
}

export namespace CXSetHeldCallAction {
	/** The initializer token objects CXSetHeldCallAction answers to, for [interop.initializer.args]. */
	type Initializers = { callUUID: NSUUID; onHold: boolean; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class CXSetMutedCallAction extends CXCallAction {

	muted: boolean;

	constructor(o: { callUUID: NSUUID; muted: boolean; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CXSetMutedCallAction.Initializers>);

	initWithCallUUIDMuted(callUUID: NSUUID, muted: boolean): this;
}

export namespace CXSetMutedCallAction {
	/** The initializer token objects CXSetMutedCallAction answers to, for [interop.initializer.args]. */
	type Initializers = { callUUID: NSUUID; muted: boolean; } | { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export class CXSetTranslatingCallAction extends CXCallAction implements NSSecureCoding {

	readonly isTranslating: boolean;

	readonly localLanguage: string;

	readonly remoteLanguage: string;

	constructor(o: { callUUID: NSUUID; isTranslating: boolean; localLanguage: string; remoteLanguage: string; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CXSetTranslatingCallAction.Initializers>);

	fulfillUsingTranslationEngine(translationEngine: CXTranslationEngine): void;

	initWithCallUUIDIsTranslatingLocalLanguageRemoteLanguage(uuid: NSUUID, isTranslating: boolean, localLanguage: string, remoteLanguage: string): this;
}

export namespace CXSetTranslatingCallAction {
	/** The initializer token objects CXSetTranslatingCallAction answers to, for [interop.initializer.args]. */
	type Initializers = { callUUID: NSUUID; isTranslating: boolean; localLanguage: string; remoteLanguage: string; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class CXStartCallAction extends CXCallAction {

	contactIdentifier: string | null;

	handle: CXHandle;

	video: boolean;

	constructor(o: { callUUID: NSUUID; handle: CXHandle; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CXStartCallAction.Initializers>);

	fulfillWithDateStarted(dateStarted: Date): void;

	initWithCallUUIDHandle(callUUID: NSUUID, handle: CXHandle): this;
}

export namespace CXStartCallAction {
	/** The initializer token objects CXStartCallAction answers to, for [interop.initializer.args]. */
	type Initializers = { callUUID: NSUUID; handle: CXHandle; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class CXTransaction extends NSObject implements NSCopying, NSSecureCoding {

	readonly UUID: NSUUID;

	readonly actions: NSArray<CXAction>;

	readonly complete: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { action: CXAction; });

	constructor(o: { actions: NSArray<CXAction> | CXAction[]; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CXTransaction.Initializers>);

	addAction(action: CXAction): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithAction(action: CXAction): this;

	initWithActions(actions: NSArray<CXAction> | CXAction[]): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace CXTransaction {
	/** The initializer token objects CXTransaction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { action: CXAction; } | { actions: NSArray<CXAction> | CXAction[]; } | { coder: NSCoder; };
}

export const enum CXTranslationEngine {

	Default = 0,

	Custom = 1
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CallKit": typeof import("ns:native/ios/CallKit");
	}
}

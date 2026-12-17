/// <reference path="./ns!Contacts.d.ts" />
/// <reference path="./ns!CoreGraphics.d.ts" />
/// <reference path="./ns!CoreLocation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!EventKit.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!MapKit.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UserNotifications.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!_LocationEssentials.d.ts" />
declare module "ns:native/ios/Intents" {
import type * as interop from "ns:interop";
import { CLPlacemark, CLRegion } from "ns:native/ios/CoreLocation";
import { EKRecurrenceRule } from "ns:native/ios/EventKit";
import { NSArray, NSCoder, NSCopying, NSData, NSDateComponents, NSDateInterval, NSDecimalNumber, NSDictionary, NSError, NSMeasurement, NSOrderedSet, NSPersonNameComponents, NSRange, NSSecureCoding, NSSet, NSURL, NSUUID, NSUnitEnergy, NSUnitLength, NSUnitMass, NSUnitPower, NSUnitSpeed, NSUnitTemperature, NSUnitVolume, NSUserActivity } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UNNotificationContentProviding } from "ns:native/ios/UserNotifications";
import { CLLocation } from "ns:native/ios/_LocationEssentials";
export * from "ns:native/ios/CoreGraphics";
export * from "ns:native/ios/CoreLocation";
export * from "ns:native/ios/UserNotifications";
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
 * @since 10.3
 */
export const enum INAccountType {

	Unknown = 0,

	Checking = 1,

	Credit = 2,

	Debit = 3,

	Investment = 4,

	Mortgage = 5,

	Prepaid = 6,

	Saving = 7
}

/**
 * @since 11.0
 */
export class INAccountTypeResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithAccountTypeToConfirm(accountTypeToConfirm: INAccountType): INAccountTypeResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INAccountTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 11.0
	 * @deprecated 11.0
	 */
	static confirmationRequiredWithValueToConfirm(valueToConfirm: INAccountType): INAccountTypeResolutionResult;

	static needsValue(): INAccountTypeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INAccountTypeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedAccountType(resolvedAccountType: INAccountType): INAccountTypeResolutionResult;

	/**
	 * @since 11.0
	 * @deprecated 11.0
	 */
	static successWithResolvedValue(resolvedValue: INAccountType): INAccountTypeResolutionResult;

	static unsupported(): INAccountTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INAccountTypeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INAccountTypeResolutionResult {
	/** The initializer token objects INAccountTypeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.3
 */
export class INActivateCarSignalIntent extends INIntent {

	readonly carName: INSpeakableString | null;

	readonly signals: INCarSignalOptions;

	constructor(); // inherited from NSObject

	constructor(o: { carName: INSpeakableString | null; signals: INCarSignalOptions; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INActivateCarSignalIntent.Initializers>);

	initWithCarNameSignals(carName: INSpeakableString | null, signals: INCarSignalOptions): this;
}

export namespace INActivateCarSignalIntent {
	/** The initializer token objects INActivateCarSignalIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { carName: INSpeakableString | null; signals: INCarSignalOptions; } | { coder: NSCoder; };
}

/**
 * @since 10.3
 */
export interface INActivateCarSignalIntentHandling extends NSObjectProtocol {

	confirmActivateCarSignalCompletion?(intent: INActivateCarSignalIntent, completion: (p1: INActivateCarSignalIntentResponse) => void): void;

	handleActivateCarSignalCompletion(intent: INActivateCarSignalIntent, completion: (p1: INActivateCarSignalIntentResponse) => void): void;

	resolveCarNameForActivateCarSignalWithCompletion?(intent: INActivateCarSignalIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;

	resolveSignalsForActivateCarSignalWithCompletion?(intent: INActivateCarSignalIntent, completion: (p1: INCarSignalOptionsResolutionResult) => void): void;
}
export var INActivateCarSignalIntentHandling: {

	prototype: INActivateCarSignalIntentHandling;
};

/**
 * @since 10.3
 */
export class INActivateCarSignalIntentResponse extends INIntentResponse {

	readonly code: INActivateCarSignalIntentResponseCode;

	signals: INCarSignalOptions;

	constructor(o: { code: INActivateCarSignalIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INActivateCarSignalIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INActivateCarSignalIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INActivateCarSignalIntentResponse {
	/** The initializer token objects INActivateCarSignalIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INActivateCarSignalIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.3
 */
export const enum INActivateCarSignalIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 13.0
 */
export class INAddMediaIntent extends INIntent {

	readonly mediaDestination: INMediaDestination | null;

	readonly mediaItems: NSArray<INMediaItem> | null;

	readonly mediaSearch: INMediaSearch | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { mediaItems: NSArray<INMediaItem> | INMediaItem[] | null; mediaSearch: INMediaSearch | null; mediaDestination: INMediaDestination | null; });

	constructor(args: interop.Args<{}, INAddMediaIntent.Initializers>);

	initWithMediaItemsMediaSearchMediaDestination(mediaItems: NSArray<INMediaItem> | INMediaItem[] | null, mediaSearch: INMediaSearch | null, mediaDestination: INMediaDestination | null): this;
}

export namespace INAddMediaIntent {
	/** The initializer token objects INAddMediaIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { mediaItems: NSArray<INMediaItem> | INMediaItem[] | null; mediaSearch: INMediaSearch | null; mediaDestination: INMediaDestination | null; };
}

/**
 * @since 13.0
 */
export interface INAddMediaIntentHandling extends NSObjectProtocol {

	confirmAddMediaCompletion?(intent: INAddMediaIntent, completion: (p1: INAddMediaIntentResponse) => void): void;

	handleAddMediaCompletion(intent: INAddMediaIntent, completion: (p1: INAddMediaIntentResponse) => void): void;

	resolveMediaDestinationForAddMediaWithCompletion?(intent: INAddMediaIntent, completion: (p1: INAddMediaMediaDestinationResolutionResult) => void): void;

	resolveMediaItemsForAddMediaWithCompletion?(intent: INAddMediaIntent, completion: (p1: NSArray<INAddMediaMediaItemResolutionResult>) => void): void;
}
export var INAddMediaIntentHandling: {

	prototype: INAddMediaIntentHandling;
};

/**
 * @since 13.0
 */
export class INAddMediaIntentResponse extends INIntentResponse {

	readonly code: INAddMediaIntentResponseCode;

	constructor(o: { code: INAddMediaIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INAddMediaIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INAddMediaIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INAddMediaIntentResponse {
	/** The initializer token objects INAddMediaIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INAddMediaIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export const enum INAddMediaIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	HandleInApp = 4,

	Failure = 5,

	FailureRequiringAppLaunch = 6
}

/**
 * @since 13.0
 */
export class INAddMediaMediaDestinationResolutionResult extends INMediaDestinationResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INAddMediaMediaDestinationResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithMediaDestinationToConfirm(mediaDestinationToConfirm: INMediaDestination | null): INAddMediaMediaDestinationResolutionResult; // inherited from INMediaDestinationResolutionResult

	static disambiguationWithMediaDestinationsToDisambiguate(mediaDestinationsToDisambiguate: NSArray<INMediaDestination> | INMediaDestination[]): INAddMediaMediaDestinationResolutionResult; // inherited from INMediaDestinationResolutionResult

	static needsValue(): INAddMediaMediaDestinationResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INAddMediaMediaDestinationResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedMediaDestination(resolvedMediaDestination: INMediaDestination): INAddMediaMediaDestinationResolutionResult; // inherited from INMediaDestinationResolutionResult

	static unsupported(): INAddMediaMediaDestinationResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INAddMediaMediaDestinationUnsupportedReason): INAddMediaMediaDestinationResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INAddMediaMediaDestinationResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { mediaDestinationResolutionResult: INMediaDestinationResolutionResult; });

	constructor(args: interop.Args<{}, INAddMediaMediaDestinationResolutionResult.Initializers>);

	initWithMediaDestinationResolutionResult(mediaDestinationResolutionResult: INMediaDestinationResolutionResult): this;
}

export namespace INAddMediaMediaDestinationResolutionResult {
	/** The initializer token objects INAddMediaMediaDestinationResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { mediaDestinationResolutionResult: INMediaDestinationResolutionResult; };
}

/**
 * @since 13.0
 */
export const enum INAddMediaMediaDestinationUnsupportedReason {

	PlaylistNameNotFound = 1,

	PlaylistNotEditable = 2
}

/**
 * @since 13.0
 */
export class INAddMediaMediaItemResolutionResult extends INMediaItemResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INAddMediaMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithMediaItemToConfirm(mediaItemToConfirm: INMediaItem | null): INAddMediaMediaItemResolutionResult; // inherited from INMediaItemResolutionResult

	static disambiguationWithMediaItemsToDisambiguate(mediaItemsToDisambiguate: NSArray<INMediaItem> | INMediaItem[]): INAddMediaMediaItemResolutionResult; // inherited from INMediaItemResolutionResult

	static needsValue(): INAddMediaMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INAddMediaMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedMediaItem(resolvedMediaItem: INMediaItem): INAddMediaMediaItemResolutionResult; // inherited from INMediaItemResolutionResult

	static unsupported(): INAddMediaMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INAddMediaMediaItemUnsupportedReason): INAddMediaMediaItemResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INAddMediaMediaItemResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { mediaItemResolutionResult: INMediaItemResolutionResult; });

	constructor(args: interop.Args<{}, INAddMediaMediaItemResolutionResult.Initializers>);

	initWithMediaItemResolutionResult(mediaItemResolutionResult: INMediaItemResolutionResult): this;
}

export namespace INAddMediaMediaItemResolutionResult {
	/** The initializer token objects INAddMediaMediaItemResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { mediaItemResolutionResult: INMediaItemResolutionResult; };
}

/**
 * @since 13.0
 */
export const enum INAddMediaMediaItemUnsupportedReason {

	LoginRequired = 1,

	SubscriptionRequired = 2,

	UnsupportedMediaType = 3,

	ExplicitContentSettings = 4,

	CellularDataSettings = 5,

	RestrictedContent = 6,

	ServiceUnavailable = 7,

	RegionRestriction = 8
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INAddTasksIntent extends INIntent {

	/**
	 * @since 13.0
	 */
	readonly priority: INTaskPriority;

	readonly spatialEventTrigger: INSpatialEventTrigger | null;

	readonly targetTaskList: INTaskList | null;

	readonly taskTitles: NSArray<INSpeakableString> | null;

	readonly temporalEventTrigger: INTemporalEventTrigger | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 11.0
	 * @deprecated 13.0
	 */
	constructor(o: { targetTaskList: INTaskList | null; taskTitles: NSArray<INSpeakableString> | INSpeakableString[] | null; spatialEventTrigger: INSpatialEventTrigger | null; temporalEventTrigger: INTemporalEventTrigger | null; });

	/**
	 * @since 13.0
	 */
	constructor(o: { targetTaskList: INTaskList | null; taskTitles: NSArray<INSpeakableString> | INSpeakableString[] | null; spatialEventTrigger: INSpatialEventTrigger | null; temporalEventTrigger: INTemporalEventTrigger | null; priority: INTaskPriority; });

	constructor(args: interop.Args<{}, INAddTasksIntent.Initializers>);

	/**
	 * @since 11.0
	 * @deprecated 13.0
	 */
	initWithTargetTaskListTaskTitlesSpatialEventTriggerTemporalEventTrigger(targetTaskList: INTaskList | null, taskTitles: NSArray<INSpeakableString> | INSpeakableString[] | null, spatialEventTrigger: INSpatialEventTrigger | null, temporalEventTrigger: INTemporalEventTrigger | null): this;

	/**
	 * @since 13.0
	 */
	initWithTargetTaskListTaskTitlesSpatialEventTriggerTemporalEventTriggerPriority(targetTaskList: INTaskList | null, taskTitles: NSArray<INSpeakableString> | INSpeakableString[] | null, spatialEventTrigger: INSpatialEventTrigger | null, temporalEventTrigger: INTemporalEventTrigger | null, priority: INTaskPriority): this;
}

export namespace INAddTasksIntent {
	/** The initializer token objects INAddTasksIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { targetTaskList: INTaskList | null; taskTitles: NSArray<INSpeakableString> | INSpeakableString[] | null; spatialEventTrigger: INSpatialEventTrigger | null; temporalEventTrigger: INTemporalEventTrigger | null; } | { targetTaskList: INTaskList | null; taskTitles: NSArray<INSpeakableString> | INSpeakableString[] | null; spatialEventTrigger: INSpatialEventTrigger | null; temporalEventTrigger: INTemporalEventTrigger | null; priority: INTaskPriority; };
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export interface INAddTasksIntentHandling extends NSObjectProtocol {

	confirmAddTasksCompletion?(intent: INAddTasksIntent, completion: (p1: INAddTasksIntentResponse) => void): void;

	handleAddTasksCompletion(intent: INAddTasksIntent, completion: (p1: INAddTasksIntentResponse) => void): void;

	/**
	 * @since 13.0
	 */
	resolvePriorityForAddTasksWithCompletion?(intent: INAddTasksIntent, completion: (p1: INTaskPriorityResolutionResult) => void): void;

	resolveSpatialEventTriggerForAddTasksWithCompletion?(intent: INAddTasksIntent, completion: (p1: INSpatialEventTriggerResolutionResult) => void): void;

	/**
	 * @since 13.0
	 */
	resolveTargetTaskListForAddTasksCompletion?(intent: INAddTasksIntent, completion: (p1: INAddTasksTargetTaskListResolutionResult) => void): void;

	resolveTargetTaskListForAddTasksWithCompletion?(intent: INAddTasksIntent, completion: (p1: INTaskListResolutionResult) => void): void;

	resolveTaskTitlesForAddTasksWithCompletion?(intent: INAddTasksIntent, completion: (p1: NSArray<INSpeakableStringResolutionResult>) => void): void;

	/**
	 * @since 13.0
	 */
	resolveTemporalEventTriggerForAddTasksCompletion?(intent: INAddTasksIntent, completion: (p1: INAddTasksTemporalEventTriggerResolutionResult) => void): void;

	resolveTemporalEventTriggerForAddTasksWithCompletion?(intent: INAddTasksIntent, completion: (p1: INTemporalEventTriggerResolutionResult) => void): void;
}
export var INAddTasksIntentHandling: {

	prototype: INAddTasksIntentHandling;
};

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INAddTasksIntentResponse extends INIntentResponse {

	addedTasks: NSArray<INTask> | null;

	readonly code: INAddTasksIntentResponseCode;

	modifiedTaskList: INTaskList | null;

	constructor(o: { code: INAddTasksIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INAddTasksIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INAddTasksIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INAddTasksIntentResponse {
	/** The initializer token objects INAddTasksIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INAddTasksIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export const enum INAddTasksIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 13.0
 * @deprecated 27.0
 */
export const enum INAddTasksTargetTaskListConfirmationReason {

	ListShouldBeCreated = 1
}

/**
 * @since 13.0
 * @deprecated 27.0
 */
export class INAddTasksTargetTaskListResolutionResult extends INTaskListResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INAddTasksTargetTaskListResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithTaskListToConfirm(taskListToConfirm: INTaskList | null): INAddTasksTargetTaskListResolutionResult; // inherited from INTaskListResolutionResult

	static confirmationRequiredWithTaskListToConfirmForReason(taskListToConfirm: INTaskList | null, reason: INAddTasksTargetTaskListConfirmationReason): INAddTasksTargetTaskListResolutionResult;

	static disambiguationWithTaskListsToDisambiguate(taskListsToDisambiguate: NSArray<INTaskList> | INTaskList[]): INAddTasksTargetTaskListResolutionResult; // inherited from INTaskListResolutionResult

	static needsValue(): INAddTasksTargetTaskListResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INAddTasksTargetTaskListResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedTaskList(resolvedTaskList: INTaskList): INAddTasksTargetTaskListResolutionResult; // inherited from INTaskListResolutionResult

	static unsupported(): INAddTasksTargetTaskListResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INAddTasksTargetTaskListResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { taskListResolutionResult: INTaskListResolutionResult; });

	constructor(args: interop.Args<{}, INAddTasksTargetTaskListResolutionResult.Initializers>);

	initWithTaskListResolutionResult(taskListResolutionResult: INTaskListResolutionResult): this;
}

export namespace INAddTasksTargetTaskListResolutionResult {
	/** The initializer token objects INAddTasksTargetTaskListResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { taskListResolutionResult: INTaskListResolutionResult; };
}

/**
 * @since 13.0
 * @deprecated 27.0
 */
export class INAddTasksTemporalEventTriggerResolutionResult extends INTemporalEventTriggerResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INAddTasksTemporalEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithTemporalEventTriggerToConfirm(temporalEventTriggerToConfirm: INTemporalEventTrigger | null): INAddTasksTemporalEventTriggerResolutionResult; // inherited from INTemporalEventTriggerResolutionResult

	static disambiguationWithTemporalEventTriggersToDisambiguate(temporalEventTriggersToDisambiguate: NSArray<INTemporalEventTrigger> | INTemporalEventTrigger[]): INAddTasksTemporalEventTriggerResolutionResult; // inherited from INTemporalEventTriggerResolutionResult

	static needsValue(): INAddTasksTemporalEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INAddTasksTemporalEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedTemporalEventTrigger(resolvedTemporalEventTrigger: INTemporalEventTrigger): INAddTasksTemporalEventTriggerResolutionResult; // inherited from INTemporalEventTriggerResolutionResult

	static unsupported(): INAddTasksTemporalEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INAddTasksTemporalEventTriggerUnsupportedReason): INAddTasksTemporalEventTriggerResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INAddTasksTemporalEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { temporalEventTriggerResolutionResult: INTemporalEventTriggerResolutionResult; });

	constructor(args: interop.Args<{}, INAddTasksTemporalEventTriggerResolutionResult.Initializers>);

	initWithTemporalEventTriggerResolutionResult(temporalEventTriggerResolutionResult: INTemporalEventTriggerResolutionResult): this;
}

export namespace INAddTasksTemporalEventTriggerResolutionResult {
	/** The initializer token objects INAddTasksTemporalEventTriggerResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { temporalEventTriggerResolutionResult: INTemporalEventTriggerResolutionResult; };
}

/**
 * @since 13.0
 * @deprecated 27.0
 */
export const enum INAddTasksTemporalEventTriggerUnsupportedReason {

	TimeInPast = 1,

	InvalidRecurrence = 2
}

/**
 * @since 13.0
 */
export class INAirline extends NSObject implements NSCopying, NSSecureCoding {

	readonly iataCode: string | null;

	readonly icaoCode: string | null;

	readonly name: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { name: string | null; iataCode: string | null; icaoCode: string | null; });

	constructor(args: interop.Args<{}, INAirline.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithNameIataCodeIcaoCode(name: string | null, iataCode: string | null, icaoCode: string | null): this;
}

export namespace INAirline {
	/** The initializer token objects INAirline answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { name: string | null; iataCode: string | null; icaoCode: string | null; };
}

/**
 * @since 13.0
 */
export class INAirport extends NSObject implements NSCopying, NSSecureCoding {

	readonly iataCode: string | null;

	readonly icaoCode: string | null;

	readonly name: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { name: string | null; iataCode: string | null; icaoCode: string | null; });

	constructor(args: interop.Args<{}, INAirport.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithNameIataCodeIcaoCode(name: string | null, iataCode: string | null, icaoCode: string | null): this;
}

export namespace INAirport {
	/** The initializer token objects INAirport answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { name: string | null; iataCode: string | null; icaoCode: string | null; };
}

/**
 * @since 13.0
 */
export class INAirportGate extends NSObject implements NSCopying, NSSecureCoding {

	readonly airport: INAirport;

	readonly gate: string | null;

	readonly terminal: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { airport: INAirport; terminal: string | null; gate: string | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INAirportGate.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithAirportTerminalGate(airport: INAirport, terminal: string | null, gate: string | null): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace INAirportGate {
	/** The initializer token objects INAirportGate answers to, for [interop.initializer.args]. */
	type Initializers = { airport: INAirport; terminal: string | null; gate: string | null; } | { coder: NSCoder; };
}

/**
 * @since 10.3
 */
export const enum INAmountType {

	Unknown = 0,

	MinimumDue = 1,

	AmountDue = 2,

	CurrentBalance = 3,

	MaximumTransferAmount = 4,

	MinimumTransferAmount = 5,

	StatementBalance = 6
}

/**
 * @since 16.2
 */
export class INAnswerCallIntent extends INIntent {

	readonly audioRoute: INCallAudioRoute;

	readonly callIdentifier: string | null;

	constructor(); // inherited from NSObject

	/**
	 * @since 16.2
	 */
	constructor(o: { audioRoute: INCallAudioRoute; callIdentifier: string | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INAnswerCallIntent.Initializers>);

	/**
	 * @since 16.2
	 */
	initWithAudioRouteCallIdentifier(audioRoute: INCallAudioRoute, callIdentifier: string | null): this;
}

export namespace INAnswerCallIntent {
	/** The initializer token objects INAnswerCallIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioRoute: INCallAudioRoute; callIdentifier: string | null; } | { coder: NSCoder; };
}

/**
 * @since 16.2
 */
export interface INAnswerCallIntentHandling extends NSObjectProtocol {

	confirmAnswerCallCompletion?(intent: INAnswerCallIntent, completion: (p1: INAnswerCallIntentResponse) => void): void;

	handleAnswerCallCompletion(intent: INAnswerCallIntent, completion: (p1: INAnswerCallIntentResponse) => void): void;
}
export var INAnswerCallIntentHandling: {

	prototype: INAnswerCallIntentHandling;
};

/**
 * @since 16.2
 */
export var INAnswerCallIntentIdentifier: string;

/**
 * @since 16.2
 */
export class INAnswerCallIntentResponse extends INIntentResponse {

	callRecords: NSArray<INCallRecord> | null;

	readonly code: INAnswerCallIntentResponseCode;

	constructor(o: { code: INAnswerCallIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INAnswerCallIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INAnswerCallIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INAnswerCallIntentResponse {
	/** The initializer token objects INAnswerCallIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INAnswerCallIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 16.2
 */
export const enum INAnswerCallIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	ContinueInApp = 2,

	InProgress = 3,

	Success = 4,

	Failure = 5,

	FailureRequiringAppLaunch = 6
}

/**
 * @since 11.0
 * @deprecated 15.0
 */
export class INAppendToNoteIntent extends INIntent {

	readonly content: INNoteContent | null;

	readonly targetNote: INNote | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { targetNote: INNote | null; content: INNoteContent | null; });

	constructor(args: interop.Args<{}, INAppendToNoteIntent.Initializers>);

	initWithTargetNoteContent(targetNote: INNote | null, content: INNoteContent | null): this;
}

export namespace INAppendToNoteIntent {
	/** The initializer token objects INAppendToNoteIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { targetNote: INNote | null; content: INNoteContent | null; };
}

/**
 * @since 11.0
 * @deprecated 15.0
 */
export interface INAppendToNoteIntentHandling extends NSObjectProtocol {

	confirmAppendToNoteCompletion?(intent: INAppendToNoteIntent, completion: (p1: INAppendToNoteIntentResponse) => void): void;

	handleAppendToNoteCompletion(intent: INAppendToNoteIntent, completion: (p1: INAppendToNoteIntentResponse) => void): void;

	resolveContentForAppendToNoteWithCompletion?(intent: INAppendToNoteIntent, completion: (p1: INNoteContentResolutionResult) => void): void;

	resolveTargetNoteForAppendToNoteWithCompletion?(intent: INAppendToNoteIntent, completion: (p1: INNoteResolutionResult) => void): void;
}
export var INAppendToNoteIntentHandling: {

	prototype: INAppendToNoteIntentHandling;
};

/**
 * @since 11.0
 * @deprecated 15.0
 */
export class INAppendToNoteIntentResponse extends INIntentResponse {

	readonly code: INAppendToNoteIntentResponseCode;

	note: INNote | null;

	constructor(o: { code: INAppendToNoteIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INAppendToNoteIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INAppendToNoteIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INAppendToNoteIntentResponse {
	/** The initializer token objects INAppendToNoteIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INAppendToNoteIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 * @deprecated 15.0
 */
export const enum INAppendToNoteIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureCannotUpdatePasswordProtectedNote = 6
}

/**
 * @since 11.0
 */
export class INBalanceAmount extends NSObject implements NSCopying, NSSecureCoding {

	readonly amount: NSDecimalNumber | null;

	readonly balanceType: INBalanceType;

	readonly currencyCode: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { amount: NSDecimalNumber; balanceType: INBalanceType; });

	constructor(o: { amount: NSDecimalNumber; currencyCode: string; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INBalanceAmount.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithAmountBalanceType(amount: NSDecimalNumber, balanceType: INBalanceType): this;

	initWithAmountCurrencyCode(amount: NSDecimalNumber, currencyCode: string): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace INBalanceAmount {
	/** The initializer token objects INBalanceAmount answers to, for [interop.initializer.args]. */
	type Initializers = { amount: NSDecimalNumber; balanceType: INBalanceType; } | { amount: NSDecimalNumber; currencyCode: string; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export const enum INBalanceType {

	Unknown = 0,

	Money = 1,

	Points = 2,

	Miles = 3
}

/**
 * @since 11.0
 */
export class INBalanceTypeResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithBalanceTypeToConfirm(balanceTypeToConfirm: INBalanceType): INBalanceTypeResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INBalanceTypeResolutionResult; // inherited from INIntentResolutionResult

	static needsValue(): INBalanceTypeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INBalanceTypeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedBalanceType(resolvedBalanceType: INBalanceType): INBalanceTypeResolutionResult;

	static unsupported(): INBalanceTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INBalanceTypeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INBalanceTypeResolutionResult {
	/** The initializer token objects INBalanceTypeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.3
 * @deprecated 15.0
 */
export class INBillDetails extends NSObject implements NSCopying, NSSecureCoding {

	amountDue: INCurrencyAmount | null;

	billPayee: INBillPayee | null;

	billType: INBillType;

	dueDate: NSDateComponents | null;

	lateFee: INCurrencyAmount | null;

	minimumDue: INCurrencyAmount | null;

	paymentDate: NSDateComponents | null;

	paymentStatus: INPaymentStatus;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { billType: INBillType; paymentStatus: INPaymentStatus; billPayee: INBillPayee | null; amountDue: INCurrencyAmount | null; minimumDue: INCurrencyAmount | null; lateFee: INCurrencyAmount | null; dueDate: NSDateComponents | null; paymentDate: NSDateComponents | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INBillDetails.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithBillTypePaymentStatusBillPayeeAmountDueMinimumDueLateFeeDueDatePaymentDate(billType: INBillType, paymentStatus: INPaymentStatus, billPayee: INBillPayee | null, amountDue: INCurrencyAmount | null, minimumDue: INCurrencyAmount | null, lateFee: INCurrencyAmount | null, dueDate: NSDateComponents | null, paymentDate: NSDateComponents | null): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace INBillDetails {
	/** The initializer token objects INBillDetails answers to, for [interop.initializer.args]. */
	type Initializers = { billType: INBillType; paymentStatus: INPaymentStatus; billPayee: INBillPayee | null; amountDue: INCurrencyAmount | null; minimumDue: INCurrencyAmount | null; lateFee: INCurrencyAmount | null; dueDate: NSDateComponents | null; paymentDate: NSDateComponents | null; } | { coder: NSCoder; };
}

/**
 * @since 10.3
 * @deprecated 15.0
 */
export class INBillPayee extends NSObject implements NSCopying, NSSecureCoding {

	readonly accountNumber: string | null;

	readonly nickname: INSpeakableString | null;

	readonly organizationName: INSpeakableString | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nickname: INSpeakableString; number: string | null; organizationName: INSpeakableString | null; });

	constructor(args: interop.Args<{}, INBillPayee.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithNicknameNumberOrganizationName(nickname: INSpeakableString, number: string | null, organizationName: INSpeakableString | null): this;
}

export namespace INBillPayee {
	/** The initializer token objects INBillPayee answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { nickname: INSpeakableString; number: string | null; organizationName: INSpeakableString | null; };
}

/**
 * @since 10.3
 * @deprecated 15.0
 */
export class INBillPayeeResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithBillPayeeToConfirm(billPayeeToConfirm: INBillPayee | null): INBillPayeeResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INBillPayeeResolutionResult; // inherited from INIntentResolutionResult

	static disambiguationWithBillPayeesToDisambiguate(billPayeesToDisambiguate: NSArray<INBillPayee> | INBillPayee[]): INBillPayeeResolutionResult;

	static needsValue(): INBillPayeeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INBillPayeeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedBillPayee(resolvedBillPayee: INBillPayee): INBillPayeeResolutionResult;

	static unsupported(): INBillPayeeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INBillPayeeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INBillPayeeResolutionResult {
	/** The initializer token objects INBillPayeeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.3
 * @deprecated 15.0
 */
export const enum INBillType {

	Unknown = 0,

	AutoInsurance = 1,

	Cable = 2,

	CarLease = 3,

	CarLoan = 4,

	CreditCard = 5,

	Electricity = 6,

	Gas = 7,

	GarbageAndRecycling = 8,

	HealthInsurance = 9,

	HomeInsurance = 10,

	Internet = 11,

	LifeInsurance = 12,

	Mortgage = 13,

	MusicStreaming = 14,

	Phone = 15,

	Rent = 16,

	Sewer = 17,

	StudentLoan = 18,

	TrafficTicket = 19,

	Tuition = 20,

	Utilities = 21,

	Water = 22
}

/**
 * @since 10.3
 * @deprecated 15.0
 */
export class INBillTypeResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithBillTypeToConfirm(billTypeToConfirm: INBillType): INBillTypeResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INBillTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 10.3
	 * @deprecated 11.0
	 */
	static confirmationRequiredWithValueToConfirm(valueToConfirm: INBillType): INBillTypeResolutionResult;

	static needsValue(): INBillTypeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INBillTypeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedBillType(resolvedBillType: INBillType): INBillTypeResolutionResult;

	/**
	 * @since 10.3
	 * @deprecated 11.0
	 */
	static successWithResolvedValue(resolvedValue: INBillType): INBillTypeResolutionResult;

	static unsupported(): INBillTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INBillTypeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INBillTypeResolutionResult {
	/** The initializer token objects INBillTypeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export class INBoatReservation extends INReservation implements NSCopying, NSSecureCoding {

	readonly boatTrip: INBoatTrip | null;

	readonly reservedSeat: INSeat | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; URL: NSURL | null; reservedSeat: INSeat | null; boatTrip: INBoatTrip | null; });

	constructor(args: interop.Args<{}, INBoatReservation.Initializers>);

	initWithItemReferenceReservationNumberBookingTimeReservationStatusReservationHolderNameActionsURLReservedSeatBoatTrip(itemReference: INSpeakableString, reservationNumber: string | null, bookingTime: Date | null, reservationStatus: INReservationStatus, reservationHolderName: string | null, actions: NSArray<INReservationAction> | INReservationAction[] | null, URL: NSURL | null, reservedSeat: INSeat | null, boatTrip: INBoatTrip | null): this;
}

export namespace INBoatReservation {
	/** The initializer token objects INBoatReservation answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; URL: NSURL | null; reservedSeat: INSeat | null; boatTrip: INBoatTrip | null; };
}

/**
 * @since 14.0
 */
export class INBoatTrip extends NSObject implements NSCopying, NSSecureCoding {

	readonly arrivalBoatTerminalLocation: CLPlacemark;

	readonly boatName: string | null;

	readonly boatNumber: string | null;

	readonly departureBoatTerminalLocation: CLPlacemark;

	readonly provider: string | null;

	readonly tripDuration: INDateComponentsRange;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { provider: string | null; boatName: string | null; boatNumber: string | null; tripDuration: INDateComponentsRange; departureBoatTerminalLocation: CLPlacemark; arrivalBoatTerminalLocation: CLPlacemark; });

	constructor(args: interop.Args<{}, INBoatTrip.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithProviderBoatNameBoatNumberTripDurationDepartureBoatTerminalLocationArrivalBoatTerminalLocation(provider: string | null, boatName: string | null, boatNumber: string | null, tripDuration: INDateComponentsRange, departureBoatTerminalLocation: CLPlacemark, arrivalBoatTerminalLocation: CLPlacemark): this;
}

export namespace INBoatTrip {
	/** The initializer token objects INBoatTrip answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { provider: string | null; boatName: string | null; boatNumber: string | null; tripDuration: INDateComponentsRange; departureBoatTerminalLocation: CLPlacemark; arrivalBoatTerminalLocation: CLPlacemark; };
}

/**
 * @since 10.0
 */
export class INBookRestaurantReservationIntent extends INIntent implements NSCopying {

	bookingDateComponents: NSDateComponents;

	bookingIdentifier: string | null;

	guest: INRestaurantGuest | null;

	guestProvidedSpecialRequestText: string | null;

	partySize: number;

	restaurant: INRestaurant;

	selectedOffer: INRestaurantOffer | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 11.0
	 */
	constructor(o: { restaurant: INRestaurant; bookingDateComponents: NSDateComponents; partySize: number; bookingIdentifier: string | null; guest: INRestaurantGuest | null; selectedOffer: INRestaurantOffer | null; guestProvidedSpecialRequestText: string | null; });

	constructor(args: interop.Args<{}, INBookRestaurantReservationIntent.Initializers>);

	/**
	 * @since 11.0
	 */
	initWithRestaurantBookingDateComponentsPartySizeBookingIdentifierGuestSelectedOfferGuestProvidedSpecialRequestText(restaurant: INRestaurant, bookingDateComponents: NSDateComponents, partySize: number, bookingIdentifier: string | null, guest: INRestaurantGuest | null, selectedOffer: INRestaurantOffer | null, guestProvidedSpecialRequestText: string | null): this;
}

export namespace INBookRestaurantReservationIntent {
	/** The initializer token objects INBookRestaurantReservationIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { restaurant: INRestaurant; bookingDateComponents: NSDateComponents; partySize: number; bookingIdentifier: string | null; guest: INRestaurantGuest | null; selectedOffer: INRestaurantOffer | null; guestProvidedSpecialRequestText: string | null; };
}

export const enum INBookRestaurantReservationIntentCode {

	Success = 0,

	Denied = 1,

	Failure = 2,

	FailureRequiringAppLaunch = 3,

	FailureRequiringAppLaunchMustVerifyCredentials = 4,

	FailureRequiringAppLaunchServiceTemporarilyUnavailable = 5
}

/**
 * @since 10.0
 */
export interface INBookRestaurantReservationIntentHandling extends NSObjectProtocol {

	confirmBookRestaurantReservationCompletion?(intent: INBookRestaurantReservationIntent, completion: (p1: INBookRestaurantReservationIntentResponse) => void): void;

	handleBookRestaurantReservationCompletion(intent: INBookRestaurantReservationIntent, completion: (p1: INBookRestaurantReservationIntentResponse) => void): void;

	resolveBookingDateComponentsForBookRestaurantReservationWithCompletion?(intent: INBookRestaurantReservationIntent, completion: (p1: INDateComponentsResolutionResult) => void): void;

	resolveGuestForBookRestaurantReservationWithCompletion?(intent: INBookRestaurantReservationIntent, completion: (p1: INRestaurantGuestResolutionResult) => void): void;

	resolveGuestProvidedSpecialRequestTextForBookRestaurantReservationWithCompletion?(intent: INBookRestaurantReservationIntent, completion: (p1: INStringResolutionResult) => void): void;

	resolvePartySizeForBookRestaurantReservationWithCompletion?(intent: INBookRestaurantReservationIntent, completion: (p1: INIntegerResolutionResult) => void): void;

	resolveRestaurantForBookRestaurantReservationWithCompletion?(intent: INBookRestaurantReservationIntent, completion: (p1: INRestaurantResolutionResult) => void): void;
}
export var INBookRestaurantReservationIntentHandling: {

	prototype: INBookRestaurantReservationIntentHandling;
};

/**
 * @since 10.0
 */
export class INBookRestaurantReservationIntentResponse extends INIntentResponse {

	readonly code: INBookRestaurantReservationIntentCode;

	userBooking: INRestaurantReservationUserBooking | null;

	constructor(); // inherited from NSObject

	constructor(o: { code: INBookRestaurantReservationIntentCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INBookRestaurantReservationIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INBookRestaurantReservationIntentCode, userActivity: NSUserActivity | null): this;
}

export namespace INBookRestaurantReservationIntentResponse {
	/** The initializer token objects INBookRestaurantReservationIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { code: INBookRestaurantReservationIntentCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class INBooleanResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INBooleanResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithValueToConfirm(valueToConfirm: number | null): INBooleanResolutionResult;

	static needsValue(): INBooleanResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INBooleanResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedValue(resolvedValue: boolean): INBooleanResolutionResult;

	static unsupported(): INBooleanResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INBooleanResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INBooleanResolutionResult {
	/** The initializer token objects INBooleanResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export class INBusReservation extends INReservation implements NSCopying, NSSecureCoding {

	readonly busTrip: INBusTrip;

	readonly reservedSeat: INSeat | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; URL: NSURL | null; reservedSeat: INSeat | null; busTrip: INBusTrip | null; });

	constructor(args: interop.Args<{}, INBusReservation.Initializers>);

	initWithItemReferenceReservationNumberBookingTimeReservationStatusReservationHolderNameActionsURLReservedSeatBusTrip(itemReference: INSpeakableString, reservationNumber: string | null, bookingTime: Date | null, reservationStatus: INReservationStatus, reservationHolderName: string | null, actions: NSArray<INReservationAction> | INReservationAction[] | null, URL: NSURL | null, reservedSeat: INSeat | null, busTrip: INBusTrip | null): this;
}

export namespace INBusReservation {
	/** The initializer token objects INBusReservation answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; URL: NSURL | null; reservedSeat: INSeat | null; busTrip: INBusTrip | null; };
}

/**
 * @since 14.0
 */
export class INBusTrip extends NSObject implements NSCopying, NSSecureCoding {

	readonly arrivalBusStopLocation: CLPlacemark;

	readonly arrivalPlatform: string | null;

	readonly busName: string | null;

	readonly busNumber: string | null;

	readonly departureBusStopLocation: CLPlacemark;

	readonly departurePlatform: string | null;

	readonly provider: string | null;

	readonly tripDuration: INDateComponentsRange;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { provider: string | null; busName: string | null; busNumber: string | null; tripDuration: INDateComponentsRange; departureBusStopLocation: CLPlacemark; departurePlatform: string | null; arrivalBusStopLocation: CLPlacemark; arrivalPlatform: string | null; });

	constructor(args: interop.Args<{}, INBusTrip.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithProviderBusNameBusNumberTripDurationDepartureBusStopLocationDeparturePlatformArrivalBusStopLocationArrivalPlatform(provider: string | null, busName: string | null, busNumber: string | null, tripDuration: INDateComponentsRange, departureBusStopLocation: CLPlacemark, departurePlatform: string | null, arrivalBusStopLocation: CLPlacemark, arrivalPlatform: string | null): this;
}

export namespace INBusTrip {
	/** The initializer token objects INBusTrip answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { provider: string | null; busName: string | null; busNumber: string | null; tripDuration: INDateComponentsRange; departureBusStopLocation: CLPlacemark; departurePlatform: string | null; arrivalBusStopLocation: CLPlacemark; arrivalPlatform: string | null; };
}

/**
 * @since 13.0
 */
export const enum INCallAudioRoute {

	Unknown = 0,

	SpeakerphoneAudioRoute = 1,

	BluetoothAudioRoute = 2
}

/**
 * @since 10.0
 */
export const enum INCallCapability {

	Unknown = 0,

	AudioCall = 1,

	VideoCall = 2
}

/**
 * @since 10.0
 */
export const enum INCallCapabilityOptions {

	AudioCall = 1,

	VideoCall = 2
}

/**
 * @since 13.0
 */
export class INCallCapabilityResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithCallCapabilityToConfirm(callCapabilityToConfirm: INCallCapability): INCallCapabilityResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INCallCapabilityResolutionResult; // inherited from INIntentResolutionResult

	static needsValue(): INCallCapabilityResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INCallCapabilityResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedCallCapability(resolvedCallCapability: INCallCapability): INCallCapabilityResolutionResult;

	static unsupported(): INCallCapabilityResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INCallCapabilityResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INCallCapabilityResolutionResult {
	/** The initializer token objects INCallCapabilityResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export const enum INCallDestinationType {

	Unknown = 0,

	Normal = 1,

	Emergency = 2,

	Voicemail = 3,

	Redial = 4,

	CallBack = 5,

	NormalDestination = 1,

	EmergencyDestination = 2,

	VoicemailDestination = 3,

	RedialDestination = 4
}

/**
 * @since 11.0
 */
export class INCallDestinationTypeResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithCallDestinationTypeToConfirm(callDestinationTypeToConfirm: INCallDestinationType): INCallDestinationTypeResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INCallDestinationTypeResolutionResult; // inherited from INIntentResolutionResult

	static needsValue(): INCallDestinationTypeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INCallDestinationTypeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedCallDestinationType(resolvedCallDestinationType: INCallDestinationType): INCallDestinationTypeResolutionResult;

	static unsupported(): INCallDestinationTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INCallDestinationTypeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INCallDestinationTypeResolutionResult {
	/** The initializer token objects INCallDestinationTypeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.5
 */
export class INCallGroup extends NSObject implements NSCopying, NSSecureCoding {

	readonly groupId: string | null;

	readonly groupName: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { groupName: string | null; groupId: string | null; });

	constructor(args: interop.Args<{}, INCallGroup.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithGroupNameGroupId(groupName: string | null, groupId: string | null): this;
}

export namespace INCallGroup {
	/** The initializer token objects INCallGroup answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { groupName: string | null; groupId: string | null; };
}

/**
 * @since 11.0
 */
export class INCallRecord extends NSObject implements NSCopying, NSSecureCoding {

	readonly callCapability: INCallCapability;

	readonly callDuration: number | null;

	readonly callRecordType: INCallRecordType;

	/**
	 * @since 11.0
	 * @deprecated 14.5
	 */
	readonly caller: INPerson | null;

	readonly dateCreated: Date | null;

	readonly identifier: string;

	/**
	 * @since 14.5
	 */
	readonly isCallerIdBlocked: number | null;

	/**
	 * @since 13.0
	 */
	readonly numberOfCalls: number | null;

	/**
	 * @since 14.5
	 */
	readonly participants: NSArray<INPerson> | null;

	readonly unseen: number | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { identifier: string; dateCreated: Date | null; callRecordType: INCallRecordType; callCapability: INCallCapability; callDuration: number | null; unseen: number | null; });

	/**
	 * @since 13.0
	 */
	constructor(o: { identifier: string; dateCreated: Date | null; callRecordType: INCallRecordType; callCapability: INCallCapability; callDuration: number | null; unseen: number | null; numberOfCalls: number | null; });

	/**
	 * @since 14.5
	 */
	constructor(o: { identifier: string; dateCreated: Date | null; callRecordType: INCallRecordType; callCapability: INCallCapability; callDuration: number | null; unseen: number | null; participants: NSArray<INPerson> | INPerson[] | null; numberOfCalls: number | null; isCallerIdBlocked: number | null; });

	/**
	 * @since 11.0
	 * @deprecated 14.5
	 */
	constructor(o: { identifier: string; dateCreated: Date | null; caller: INPerson | null; callRecordType: INCallRecordType; callCapability: INCallCapability; callDuration: number | null; unseen: number | null; });

	/**
	 * @since 13.0
	 * @deprecated 14.5
	 */
	constructor(o: { identifier: string; dateCreated: Date | null; caller: INPerson | null; callRecordType: INCallRecordType; callCapability: INCallCapability; callDuration: number | null; unseen: number | null; numberOfCalls: number | null; });

	constructor(args: interop.Args<{}, INCallRecord.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithIdentifierDateCreatedCallRecordTypeCallCapabilityCallDurationUnseen(identifier: string, dateCreated: Date | null, callRecordType: INCallRecordType, callCapability: INCallCapability, callDuration: number | null, unseen: number | null): this;

	/**
	 * @since 13.0
	 */
	initWithIdentifierDateCreatedCallRecordTypeCallCapabilityCallDurationUnseenNumberOfCalls(identifier: string, dateCreated: Date | null, callRecordType: INCallRecordType, callCapability: INCallCapability, callDuration: number | null, unseen: number | null, numberOfCalls: number | null): this;

	/**
	 * @since 14.5
	 */
	initWithIdentifierDateCreatedCallRecordTypeCallCapabilityCallDurationUnseenParticipantsNumberOfCallsIsCallerIdBlocked(identifier: string, dateCreated: Date | null, callRecordType: INCallRecordType, callCapability: INCallCapability, callDuration: number | null, unseen: number | null, participants: NSArray<INPerson> | INPerson[] | null, numberOfCalls: number | null, isCallerIdBlocked: number | null): this;

	/**
	 * @since 11.0
	 * @deprecated 14.5
	 */
	initWithIdentifierDateCreatedCallerCallRecordTypeCallCapabilityCallDurationUnseen(identifier: string, dateCreated: Date | null, caller: INPerson | null, callRecordType: INCallRecordType, callCapability: INCallCapability, callDuration: number | null, unseen: number | null): this;

	/**
	 * @since 13.0
	 * @deprecated 14.5
	 */
	initWithIdentifierDateCreatedCallerCallRecordTypeCallCapabilityCallDurationUnseenNumberOfCalls(identifier: string, dateCreated: Date | null, caller: INPerson | null, callRecordType: INCallRecordType, callCapability: INCallCapability, callDuration: number | null, unseen: number | null, numberOfCalls: number | null): this;
}

export namespace INCallRecord {
	/** The initializer token objects INCallRecord answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { identifier: string; dateCreated: Date | null; callRecordType: INCallRecordType; callCapability: INCallCapability; callDuration: number | null; unseen: number | null; } | { identifier: string; dateCreated: Date | null; callRecordType: INCallRecordType; callCapability: INCallCapability; callDuration: number | null; unseen: number | null; numberOfCalls: number | null; } | { identifier: string; dateCreated: Date | null; callRecordType: INCallRecordType; callCapability: INCallCapability; callDuration: number | null; unseen: number | null; participants: NSArray<INPerson> | INPerson[] | null; numberOfCalls: number | null; isCallerIdBlocked: number | null; } | { identifier: string; dateCreated: Date | null; caller: INPerson | null; callRecordType: INCallRecordType; callCapability: INCallCapability; callDuration: number | null; unseen: number | null; } | { identifier: string; dateCreated: Date | null; caller: INPerson | null; callRecordType: INCallRecordType; callCapability: INCallCapability; callDuration: number | null; unseen: number | null; numberOfCalls: number | null; };
}

/**
 * @since 14.0
 */
export class INCallRecordFilter extends NSObject implements NSCopying, NSSecureCoding {

	readonly callCapability: INCallCapability;

	readonly callTypes: INCallRecordTypeOptions;

	readonly participants: NSArray<INPerson> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { participants: NSArray<INPerson> | INPerson[] | null; callTypes: INCallRecordTypeOptions; callCapability: INCallCapability; });

	constructor(args: interop.Args<{}, INCallRecordFilter.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithParticipantsCallTypesCallCapability(participants: NSArray<INPerson> | INPerson[] | null, callTypes: INCallRecordTypeOptions, callCapability: INCallCapability): this;
}

export namespace INCallRecordFilter {
	/** The initializer token objects INCallRecordFilter answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { participants: NSArray<INPerson> | INPerson[] | null; callTypes: INCallRecordTypeOptions; callCapability: INCallCapability; };
}

/**
 * @since 11.0
 */
export class INCallRecordResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithCallRecordToConfirm(callRecordToConfirm: INCallRecord | null): INCallRecordResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INCallRecordResolutionResult; // inherited from INIntentResolutionResult

	static disambiguationWithCallRecordsToDisambiguate(callRecordsToDisambiguate: NSArray<INCallRecord> | INCallRecord[]): INCallRecordResolutionResult;

	static needsValue(): INCallRecordResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INCallRecordResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedCallRecord(resolvedCallRecord: INCallRecord): INCallRecordResolutionResult;

	static unsupported(): INCallRecordResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INCallRecordResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INCallRecordResolutionResult {
	/** The initializer token objects INCallRecordResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export const enum INCallRecordType {

	Unknown = 0,

	Outgoing = 1,

	Missed = 2,

	Received = 3,

	Latest = 4,

	Voicemail = 5,

	Ringing = 6,

	InProgress = 7,

	OnHold = 8
}

/**
 * @since 10.0
 */
export const enum INCallRecordTypeOptions {

	Outgoing = 1,

	Missed = 2,

	Received = 4,

	Latest = 8,

	Voicemail = 16,

	Ringing = 32,

	InProgress = 64,

	OnHold = 128
}

/**
 * @since 11.0
 */
export class INCallRecordTypeOptionsResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithCallRecordTypeOptionsToConfirm(callRecordTypeOptionsToConfirm: INCallRecordTypeOptions): INCallRecordTypeOptionsResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INCallRecordTypeOptionsResolutionResult; // inherited from INIntentResolutionResult

	static needsValue(): INCallRecordTypeOptionsResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INCallRecordTypeOptionsResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedCallRecordTypeOptions(resolvedCallRecordTypeOptions: INCallRecordTypeOptions): INCallRecordTypeOptionsResolutionResult;

	static unsupported(): INCallRecordTypeOptionsResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INCallRecordTypeOptionsResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INCallRecordTypeOptionsResolutionResult {
	/** The initializer token objects INCallRecordTypeOptionsResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export class INCallRecordTypeResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithCallRecordTypeToConfirm(callRecordTypeToConfirm: INCallRecordType): INCallRecordTypeResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INCallRecordTypeResolutionResult; // inherited from INIntentResolutionResult

	static needsValue(): INCallRecordTypeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INCallRecordTypeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedCallRecordType(resolvedCallRecordType: INCallRecordType): INCallRecordTypeResolutionResult;

	static unsupported(): INCallRecordTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INCallRecordTypeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INCallRecordTypeResolutionResult {
	/** The initializer token objects INCallRecordTypeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 * @deprecated 13.0
 */
export interface INCallsDomainHandling extends INSearchCallHistoryIntentHandling, INStartAudioCallIntentHandling, INStartVideoCallIntentHandling {
}
export var INCallsDomainHandling: {

	prototype: INCallsDomainHandling;
};

/**
 * @since 11.0
 */
export class INCancelRideIntent extends INIntent {

	readonly rideIdentifier: string;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { rideIdentifier: string; });

	constructor(args: interop.Args<{}, INCancelRideIntent.Initializers>);

	initWithRideIdentifier(rideIdentifier: string): this;
}

export namespace INCancelRideIntent {
	/** The initializer token objects INCancelRideIntent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { rideIdentifier: string; };
}

/**
 * @since 11.0
 */
export interface INCancelRideIntentHandling extends NSObjectProtocol {

	confirmCancelRideCompletion?(intent: INCancelRideIntent, completion: (p1: INCancelRideIntentResponse) => void): void;

	handleCancelRideCompletion(intent: INCancelRideIntent, completion: (p1: INCancelRideIntentResponse) => void): void;
}
export var INCancelRideIntentHandling: {

	prototype: INCancelRideIntentHandling;
};

/**
 * @since 11.0
 */
export class INCancelRideIntentResponse extends INIntentResponse {

	cancellationFee: INCurrencyAmount | null;

	cancellationFeeThreshold: NSDateComponents | null;

	readonly code: INCancelRideIntentResponseCode;

	constructor(o: { code: INCancelRideIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INCancelRideIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INCancelRideIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INCancelRideIntentResponse {
	/** The initializer token objects INCancelRideIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INCancelRideIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export const enum INCancelRideIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	Success = 2,

	Failure = 3
}

/**
 * @since 10.0
 */
export class INCancelWorkoutIntent extends INIntent {

	readonly workoutName: INSpeakableString | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { workoutName: INSpeakableString | null; });

	constructor(args: interop.Args<{}, INCancelWorkoutIntent.Initializers>);

	initWithWorkoutName(workoutName: INSpeakableString | null): this;
}

export namespace INCancelWorkoutIntent {
	/** The initializer token objects INCancelWorkoutIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { workoutName: INSpeakableString | null; };
}

/**
 * @since 10.0
 */
export interface INCancelWorkoutIntentHandling extends NSObjectProtocol {

	confirmCancelWorkoutCompletion?(intent: INCancelWorkoutIntent, completion: (p1: INCancelWorkoutIntentResponse) => void): void;

	handleCancelWorkoutCompletion(intent: INCancelWorkoutIntent, completion: (p1: INCancelWorkoutIntentResponse) => void): void;

	resolveWorkoutNameForCancelWorkoutWithCompletion?(intent: INCancelWorkoutIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;
}
export var INCancelWorkoutIntentHandling: {

	prototype: INCancelWorkoutIntentHandling;
};

/**
 * @since 10.0
 */
export var INCancelWorkoutIntentIdentifier: string;

/**
 * @since 10.0
 */
export class INCancelWorkoutIntentResponse extends INIntentResponse {

	readonly code: INCancelWorkoutIntentResponseCode;

	constructor(o: { code: INCancelWorkoutIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INCancelWorkoutIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INCancelWorkoutIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INCancelWorkoutIntentResponse {
	/** The initializer token objects INCancelWorkoutIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INCancelWorkoutIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum INCancelWorkoutIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	ContinueInApp = 2,

	Failure = 3,

	FailureRequiringAppLaunch = 4,

	FailureNoMatchingWorkout = 5,

	HandleInApp = 6,

	Success = 7
}

/**
 * @since 14.0
 */
export class INCar extends NSObject implements NSCopying, NSSecureCoding {

	readonly carIdentifier: string;

	readonly color: any | null;

	readonly displayName: string | null;

	readonly headUnit: INCarHeadUnit | null;

	readonly make: string | null;

	readonly model: string | null;

	readonly supportedChargingConnectors: NSArray<string>;

	readonly year: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { carIdentifier: string; displayName: string | null; year: string | null; make: string | null; model: string | null; color: any | null; headUnit: INCarHeadUnit | null; supportedChargingConnectors: NSArray<string> | string[]; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INCar.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCarIdentifierDisplayNameYearMakeModelColorHeadUnitSupportedChargingConnectors(carIdentifier: string, displayName: string | null, year: string | null, make: string | null, model: string | null, color: any | null, headUnit: INCarHeadUnit | null, supportedChargingConnectors: NSArray<string> | string[]): this;

	initWithCoder(coder: NSCoder): this;

	maximumPowerForChargingConnectorType(chargingConnectorType: string): NSMeasurement<NSUnitPower> | null;

	setMaximumPowerForChargingConnectorType(power: NSMeasurement<NSUnitPower>, chargingConnectorType: string): void;
}

export namespace INCar {
	/** The initializer token objects INCar answers to, for [interop.initializer.args]. */
	type Initializers = { carIdentifier: string; displayName: string | null; year: string | null; make: string | null; model: string | null; color: any | null; headUnit: INCarHeadUnit | null; supportedChargingConnectors: NSArray<string> | string[]; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INCarAirCirculationMode {

	Unknown = 0,

	FreshAir = 1,

	RecirculateAir = 2
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INCarAirCirculationModeResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithCarAirCirculationModeToConfirm(carAirCirculationModeToConfirm: INCarAirCirculationMode): INCarAirCirculationModeResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INCarAirCirculationModeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static confirmationRequiredWithValueToConfirm(valueToConfirm: INCarAirCirculationMode): INCarAirCirculationModeResolutionResult;

	static needsValue(): INCarAirCirculationModeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INCarAirCirculationModeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedCarAirCirculationMode(resolvedCarAirCirculationMode: INCarAirCirculationMode): INCarAirCirculationModeResolutionResult;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static successWithResolvedValue(resolvedValue: INCarAirCirculationMode): INCarAirCirculationModeResolutionResult;

	static unsupported(): INCarAirCirculationModeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INCarAirCirculationModeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INCarAirCirculationModeResolutionResult {
	/** The initializer token objects INCarAirCirculationModeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INCarAudioSource {

	Unknown = 0,

	CarPlay = 1,

	iPod = 2,

	Radio = 3,

	Bluetooth = 4,

	AUX = 5,

	USB = 6,

	MemoryCard = 7,

	OpticalDrive = 8,

	HardDrive = 9
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INCarAudioSourceResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithCarAudioSourceToConfirm(carAudioSourceToConfirm: INCarAudioSource): INCarAudioSourceResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INCarAudioSourceResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static confirmationRequiredWithValueToConfirm(valueToConfirm: INCarAudioSource): INCarAudioSourceResolutionResult;

	static needsValue(): INCarAudioSourceResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INCarAudioSourceResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedCarAudioSource(resolvedCarAudioSource: INCarAudioSource): INCarAudioSourceResolutionResult;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static successWithResolvedValue(resolvedValue: INCarAudioSource): INCarAudioSourceResolutionResult;

	static unsupported(): INCarAudioSourceResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INCarAudioSourceResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INCarAudioSourceResolutionResult {
	/** The initializer token objects INCarAudioSourceResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export var INCarChargingConnectorTypeCCS1: string;

/**
 * @since 14.0
 */
export var INCarChargingConnectorTypeCCS2: string;

/**
 * @since 14.0
 */
export var INCarChargingConnectorTypeCHAdeMO: string;

/**
 * @since 14.0
 */
export var INCarChargingConnectorTypeGBTAC: string;

/**
 * @since 14.0
 */
export var INCarChargingConnectorTypeGBTDC: string;

/**
 * @since 14.0
 */
export var INCarChargingConnectorTypeJ1772: string;

/**
 * @since 14.0
 */
export var INCarChargingConnectorTypeMennekes: string;

/**
 * @since 17.4
 */
export var INCarChargingConnectorTypeNACSAC: string;

/**
 * @since 17.4
 */
export var INCarChargingConnectorTypeNACSDC: string;

/**
 * @since 14.0
 * @deprecated 17.4
 */
export var INCarChargingConnectorTypeTesla: string;

/**
 * @since 10.3
 * @deprecated 13.0
 */
export interface INCarCommandsDomainHandling extends INActivateCarSignalIntentHandling, INGetCarLockStatusIntentHandling, INGetCarPowerLevelStatusIntentHandling, INSetCarLockStatusIntentHandling {
}
export var INCarCommandsDomainHandling: {

	prototype: INCarCommandsDomainHandling;
};

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INCarDefroster {

	Unknown = 0,

	Front = 1,

	Rear = 2,

	All = 3
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INCarDefrosterResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithCarDefrosterToConfirm(carDefrosterToConfirm: INCarDefroster): INCarDefrosterResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INCarDefrosterResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static confirmationRequiredWithValueToConfirm(valueToConfirm: INCarDefroster): INCarDefrosterResolutionResult;

	static needsValue(): INCarDefrosterResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INCarDefrosterResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedCarDefroster(resolvedCarDefroster: INCarDefroster): INCarDefrosterResolutionResult;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static successWithResolvedValue(resolvedValue: INCarDefroster): INCarDefrosterResolutionResult;

	static unsupported(): INCarDefrosterResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INCarDefrosterResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INCarDefrosterResolutionResult {
	/** The initializer token objects INCarDefrosterResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export class INCarHeadUnit extends NSObject implements NSCopying, NSSecureCoding {

	readonly bluetoothIdentifier: string | null;

	readonly iAP2Identifier: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { bluetoothIdentifier: string | null; iAP2Identifier: string | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INCarHeadUnit.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithBluetoothIdentifierIAP2Identifier(bluetoothIdentifier: string | null, iAP2Identifier: string | null): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace INCarHeadUnit {
	/** The initializer token objects INCarHeadUnit answers to, for [interop.initializer.args]. */
	type Initializers = { bluetoothIdentifier: string | null; iAP2Identifier: string | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 * @deprecated 13.0
 */
export interface INCarPlayDomainHandling extends INSaveProfileInCarIntentHandling, INSetAudioSourceInCarIntentHandling, INSetClimateSettingsInCarIntentHandling, INSetDefrosterSettingsInCarIntentHandling, INSetProfileInCarIntentHandling, INSetSeatSettingsInCarIntentHandling {
}
export var INCarPlayDomainHandling: {

	prototype: INCarPlayDomainHandling;
};

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INCarSeat {

	Unknown = 0,

	Driver = 1,

	Passenger = 2,

	FrontLeft = 3,

	FrontRight = 4,

	Front = 5,

	RearLeft = 6,

	RearRight = 7,

	Rear = 8,

	ThirdRowLeft = 9,

	ThirdRowRight = 10,

	ThirdRow = 11,

	All = 12
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INCarSeatResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithCarSeatToConfirm(carSeatToConfirm: INCarSeat): INCarSeatResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INCarSeatResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static confirmationRequiredWithValueToConfirm(valueToConfirm: INCarSeat): INCarSeatResolutionResult;

	static needsValue(): INCarSeatResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INCarSeatResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedCarSeat(resolvedCarSeat: INCarSeat): INCarSeatResolutionResult;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static successWithResolvedValue(resolvedValue: INCarSeat): INCarSeatResolutionResult;

	static unsupported(): INCarSeatResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INCarSeatResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INCarSeatResolutionResult {
	/** The initializer token objects INCarSeatResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.3
 */
export const enum INCarSignalOptions {

	Audible = 1,

	Visible = 2
}

/**
 * @since 10.3
 */
export class INCarSignalOptionsResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithCarSignalOptionsToConfirm(carSignalOptionsToConfirm: INCarSignalOptions): INCarSignalOptionsResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INCarSignalOptionsResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 10.3
	 * @deprecated 11.0
	 */
	static confirmationRequiredWithValueToConfirm(valueToConfirm: INCarSignalOptions): INCarSignalOptionsResolutionResult;

	static needsValue(): INCarSignalOptionsResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INCarSignalOptionsResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedCarSignalOptions(resolvedCarSignalOptions: INCarSignalOptions): INCarSignalOptionsResolutionResult;

	/**
	 * @since 10.3
	 * @deprecated 11.0
	 */
	static successWithResolvedValue(resolvedValue: INCarSignalOptions): INCarSignalOptionsResolutionResult;

	static unsupported(): INCarSignalOptionsResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INCarSignalOptionsResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INCarSignalOptionsResolutionResult {
	/** The initializer token objects INCarSignalOptionsResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export const enum INConditionalOperator {

	All = 0,

	Any = 1,

	None = 2
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INCreateNoteIntent extends INIntent {

	readonly content: INNoteContent | null;

	readonly groupName: INSpeakableString | null;

	readonly title: INSpeakableString | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { title: INSpeakableString | null; content: INNoteContent | null; groupName: INSpeakableString | null; });

	constructor(args: interop.Args<{}, INCreateNoteIntent.Initializers>);

	initWithTitleContentGroupName(title: INSpeakableString | null, content: INNoteContent | null, groupName: INSpeakableString | null): this;
}

export namespace INCreateNoteIntent {
	/** The initializer token objects INCreateNoteIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { title: INSpeakableString | null; content: INNoteContent | null; groupName: INSpeakableString | null; };
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export interface INCreateNoteIntentHandling extends NSObjectProtocol {

	confirmCreateNoteCompletion?(intent: INCreateNoteIntent, completion: (p1: INCreateNoteIntentResponse) => void): void;

	handleCreateNoteCompletion(intent: INCreateNoteIntent, completion: (p1: INCreateNoteIntentResponse) => void): void;

	resolveContentForCreateNoteWithCompletion?(intent: INCreateNoteIntent, completion: (p1: INNoteContentResolutionResult) => void): void;

	resolveGroupNameForCreateNoteWithCompletion?(intent: INCreateNoteIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;

	resolveTitleForCreateNoteWithCompletion?(intent: INCreateNoteIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;
}
export var INCreateNoteIntentHandling: {

	prototype: INCreateNoteIntentHandling;
};

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INCreateNoteIntentResponse extends INIntentResponse {

	readonly code: INCreateNoteIntentResponseCode;

	createdNote: INNote | null;

	constructor(o: { code: INCreateNoteIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INCreateNoteIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INCreateNoteIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INCreateNoteIntentResponse {
	/** The initializer token objects INCreateNoteIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INCreateNoteIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export const enum INCreateNoteIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 11.0
 * @deprecated 15.0
 */
export class INCreateTaskListIntent extends INIntent {

	readonly groupName: INSpeakableString | null;

	readonly taskTitles: NSArray<INSpeakableString> | null;

	readonly title: INSpeakableString | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { title: INSpeakableString | null; taskTitles: NSArray<INSpeakableString> | INSpeakableString[] | null; groupName: INSpeakableString | null; });

	constructor(args: interop.Args<{}, INCreateTaskListIntent.Initializers>);

	initWithTitleTaskTitlesGroupName(title: INSpeakableString | null, taskTitles: NSArray<INSpeakableString> | INSpeakableString[] | null, groupName: INSpeakableString | null): this;
}

export namespace INCreateTaskListIntent {
	/** The initializer token objects INCreateTaskListIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { title: INSpeakableString | null; taskTitles: NSArray<INSpeakableString> | INSpeakableString[] | null; groupName: INSpeakableString | null; };
}

/**
 * @since 11.0
 * @deprecated 15.0
 */
export interface INCreateTaskListIntentHandling extends NSObjectProtocol {

	confirmCreateTaskListCompletion?(intent: INCreateTaskListIntent, completion: (p1: INCreateTaskListIntentResponse) => void): void;

	handleCreateTaskListCompletion(intent: INCreateTaskListIntent, completion: (p1: INCreateTaskListIntentResponse) => void): void;

	resolveGroupNameForCreateTaskListWithCompletion?(intent: INCreateTaskListIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;

	resolveTaskTitlesForCreateTaskListWithCompletion?(intent: INCreateTaskListIntent, completion: (p1: NSArray<INSpeakableStringResolutionResult>) => void): void;

	resolveTitleForCreateTaskListWithCompletion?(intent: INCreateTaskListIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;
}
export var INCreateTaskListIntentHandling: {

	prototype: INCreateTaskListIntentHandling;
};

/**
 * @since 11.0
 * @deprecated 15.0
 */
export class INCreateTaskListIntentResponse extends INIntentResponse {

	readonly code: INCreateTaskListIntentResponseCode;

	createdTaskList: INTaskList | null;

	constructor(o: { code: INCreateTaskListIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INCreateTaskListIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INCreateTaskListIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INCreateTaskListIntentResponse {
	/** The initializer token objects INCreateTaskListIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INCreateTaskListIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 * @deprecated 15.0
 */
export const enum INCreateTaskListIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 10.0
 */
export class INCurrencyAmount extends NSObject implements NSCopying, NSSecureCoding {

	readonly amount: NSDecimalNumber | null;

	readonly currencyCode: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { amount: NSDecimalNumber; currencyCode: string; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INCurrencyAmount.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithAmountCurrencyCode(amount: NSDecimalNumber, currencyCode: string): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace INCurrencyAmount {
	/** The initializer token objects INCurrencyAmount answers to, for [interop.initializer.args]. */
	type Initializers = { amount: NSDecimalNumber; currencyCode: string; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class INCurrencyAmountResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithCurrencyAmountToConfirm(currencyAmountToConfirm: INCurrencyAmount | null): INCurrencyAmountResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INCurrencyAmountResolutionResult; // inherited from INIntentResolutionResult

	static disambiguationWithCurrencyAmountsToDisambiguate(currencyAmountsToDisambiguate: NSArray<INCurrencyAmount> | INCurrencyAmount[]): INCurrencyAmountResolutionResult;

	static needsValue(): INCurrencyAmountResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INCurrencyAmountResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedCurrencyAmount(resolvedCurrencyAmount: INCurrencyAmount): INCurrencyAmountResolutionResult;

	static unsupported(): INCurrencyAmountResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INCurrencyAmountResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INCurrencyAmountResolutionResult {
	/** The initializer token objects INCurrencyAmountResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 12.0
 */
export class INDailyRoutineRelevanceProvider extends INRelevanceProvider {

	readonly situation: INDailyRoutineSituation;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { situation: INDailyRoutineSituation; });

	constructor(args: interop.Args<{}, INDailyRoutineRelevanceProvider.Initializers>);

	initWithSituation(situation: INDailyRoutineSituation): this;
}

export namespace INDailyRoutineRelevanceProvider {
	/** The initializer token objects INDailyRoutineRelevanceProvider answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { situation: INDailyRoutineSituation; };
}

/**
 * @since 12.0
 */
export const enum INDailyRoutineSituation {

	Morning = 0,

	Evening = 1,

	Home = 2,

	Work = 3,

	School = 4,

	Gym = 5,

	Commute = 6,

	HeadphonesConnected = 7,

	ActiveWorkout = 8,

	PhysicalActivityIncomplete = 9
}

/**
 * @since 10.0
 */
export class INDateComponentsRange extends NSObject implements NSCopying, NSSecureCoding {

	readonly endDateComponents: NSDateComponents | null;

	/**
	 * @since 11.0
	 */
	readonly recurrenceRule: INRecurrenceRule | null;

	readonly startDateComponents: NSDateComponents | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 11.0
	 */
	constructor(o: { EKRecurrenceRule: EKRecurrenceRule; });

	constructor(o: { startDateComponents: NSDateComponents | null; endDateComponents: NSDateComponents | null; });

	/**
	 * @since 11.0
	 */
	constructor(o: { startDateComponents: NSDateComponents | null; endDateComponents: NSDateComponents | null; recurrenceRule: INRecurrenceRule | null; });

	constructor(args: interop.Args<{}, INDateComponentsRange.Initializers>);

	/**
	 * @since 11.0
	 */
	EKRecurrenceRule(): EKRecurrenceRule | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 11.0
	 */
	initWithEKRecurrenceRule(recurrenceRule: EKRecurrenceRule): this;

	initWithStartDateComponentsEndDateComponents(startDateComponents: NSDateComponents | null, endDateComponents: NSDateComponents | null): this;

	/**
	 * @since 11.0
	 */
	initWithStartDateComponentsEndDateComponentsRecurrenceRule(startDateComponents: NSDateComponents | null, endDateComponents: NSDateComponents | null, recurrenceRule: INRecurrenceRule | null): this;
}

export namespace INDateComponentsRange {
	/** The initializer token objects INDateComponentsRange answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { EKRecurrenceRule: EKRecurrenceRule; } | { startDateComponents: NSDateComponents | null; endDateComponents: NSDateComponents | null; } | { startDateComponents: NSDateComponents | null; endDateComponents: NSDateComponents | null; recurrenceRule: INRecurrenceRule | null; };
}

/**
 * @since 10.0
 */
export class INDateComponentsRangeResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithDateComponentsRangeToConfirm(dateComponentsRangeToConfirm: INDateComponentsRange | null): INDateComponentsRangeResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INDateComponentsRangeResolutionResult; // inherited from INIntentResolutionResult

	static disambiguationWithDateComponentsRangesToDisambiguate(dateComponentsRangesToDisambiguate: NSArray<INDateComponentsRange> | INDateComponentsRange[]): INDateComponentsRangeResolutionResult;

	static needsValue(): INDateComponentsRangeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INDateComponentsRangeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedDateComponentsRange(resolvedDateComponentsRange: INDateComponentsRange): INDateComponentsRangeResolutionResult;

	static unsupported(): INDateComponentsRangeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INDateComponentsRangeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INDateComponentsRangeResolutionResult {
	/** The initializer token objects INDateComponentsRangeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class INDateComponentsResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithDateComponentsToConfirm(dateComponentsToConfirm: NSDateComponents | null): INDateComponentsResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INDateComponentsResolutionResult; // inherited from INIntentResolutionResult

	static disambiguationWithDateComponentsToDisambiguate(dateComponentsToDisambiguate: NSArray<NSDateComponents> | NSDateComponents[]): INDateComponentsResolutionResult;

	static needsValue(): INDateComponentsResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INDateComponentsResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedDateComponents(resolvedDateComponents: NSDateComponents): INDateComponentsResolutionResult;

	static unsupported(): INDateComponentsResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INDateComponentsResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INDateComponentsResolutionResult {
	/** The initializer token objects INDateComponentsResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 12.0
 */
export class INDateRelevanceProvider extends INRelevanceProvider {

	readonly endDate: Date | null;

	readonly startDate: Date;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { startDate: Date; endDate: Date | null; });

	constructor(args: interop.Args<{}, INDateRelevanceProvider.Initializers>);

	initWithStartDateEndDate(startDate: Date, endDate: Date | null): this;
}

export namespace INDateRelevanceProvider {
	/** The initializer token objects INDateRelevanceProvider answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { startDate: Date; endDate: Date | null; };
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export const enum INDateSearchType {

	Unknown = 0,

	ByDueDate = 1,

	ByModifiedDate = 2,

	ByCreatedDate = 3
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INDateSearchTypeResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithDateSearchTypeToConfirm(dateSearchTypeToConfirm: INDateSearchType): INDateSearchTypeResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INDateSearchTypeResolutionResult; // inherited from INIntentResolutionResult

	static needsValue(): INDateSearchTypeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INDateSearchTypeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedDateSearchType(resolvedDateSearchType: INDateSearchType): INDateSearchTypeResolutionResult;

	static unsupported(): INDateSearchTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INDateSearchTypeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INDateSearchTypeResolutionResult {
	/** The initializer token objects INDateSearchTypeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export const enum INDayOfWeekOptions {

	Monday = 1,

	Tuesday = 2,

	Wednesday = 4,

	Thursday = 8,

	Friday = 16,

	Saturday = 32,

	Sunday = 64
}

/**
 * @since 12.0
 */
export class INDefaultCardTemplate extends NSObject implements NSCopying, NSSecureCoding {

	image: INImage | null;

	subtitle: string | null;

	title: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { title: string; });

	constructor(args: interop.Args<{}, INDefaultCardTemplate.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTitle(title: string): this;
}

export namespace INDefaultCardTemplate {
	/** The initializer token objects INDefaultCardTemplate answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { title: string; };
}

/**
 * @since 13.0
 * @deprecated 15.0
 */
export class INDeleteTasksIntent extends INIntent {

	readonly all: number | null;

	readonly taskList: INTaskList | null;

	readonly tasks: NSArray<INTask> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { taskList: INTaskList | null; tasks: NSArray<INTask> | INTask[] | null; all: number | null; });

	constructor(args: interop.Args<{}, INDeleteTasksIntent.Initializers>);

	initWithTaskListTasksAll(taskList: INTaskList | null, tasks: NSArray<INTask> | INTask[] | null, all: number | null): this;
}

export namespace INDeleteTasksIntent {
	/** The initializer token objects INDeleteTasksIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { taskList: INTaskList | null; tasks: NSArray<INTask> | INTask[] | null; all: number | null; };
}

/**
 * @since 13.0
 * @deprecated 15.0
 */
export interface INDeleteTasksIntentHandling extends NSObjectProtocol {

	confirmDeleteTasksCompletion?(intent: INDeleteTasksIntent, completion: (p1: INDeleteTasksIntentResponse) => void): void;

	handleDeleteTasksCompletion(intent: INDeleteTasksIntent, completion: (p1: INDeleteTasksIntentResponse) => void): void;

	resolveTaskListForDeleteTasksWithCompletion?(intent: INDeleteTasksIntent, completion: (p1: INDeleteTasksTaskListResolutionResult) => void): void;

	resolveTasksForDeleteTasksWithCompletion?(intent: INDeleteTasksIntent, completion: (p1: NSArray<INDeleteTasksTaskResolutionResult>) => void): void;
}
export var INDeleteTasksIntentHandling: {

	prototype: INDeleteTasksIntentHandling;
};

/**
 * @since 13.0
 * @deprecated 15.0
 */
export class INDeleteTasksIntentResponse extends INIntentResponse {

	readonly code: INDeleteTasksIntentResponseCode;

	deletedTasks: NSArray<INTask> | null;

	constructor(o: { code: INDeleteTasksIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INDeleteTasksIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INDeleteTasksIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INDeleteTasksIntentResponse {
	/** The initializer token objects INDeleteTasksIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INDeleteTasksIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 15.0
 */
export const enum INDeleteTasksIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 13.0
 * @deprecated 15.0
 */
export class INDeleteTasksTaskListResolutionResult extends INTaskListResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INDeleteTasksTaskListResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithTaskListToConfirm(taskListToConfirm: INTaskList | null): INDeleteTasksTaskListResolutionResult; // inherited from INTaskListResolutionResult

	static disambiguationWithTaskListsToDisambiguate(taskListsToDisambiguate: NSArray<INTaskList> | INTaskList[]): INDeleteTasksTaskListResolutionResult; // inherited from INTaskListResolutionResult

	static needsValue(): INDeleteTasksTaskListResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INDeleteTasksTaskListResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedTaskList(resolvedTaskList: INTaskList): INDeleteTasksTaskListResolutionResult; // inherited from INTaskListResolutionResult

	static unsupported(): INDeleteTasksTaskListResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INDeleteTasksTaskListUnsupportedReason): INDeleteTasksTaskListResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INDeleteTasksTaskListResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { taskListResolutionResult: INTaskListResolutionResult; });

	constructor(args: interop.Args<{}, INDeleteTasksTaskListResolutionResult.Initializers>);

	initWithTaskListResolutionResult(taskListResolutionResult: INTaskListResolutionResult): this;
}

export namespace INDeleteTasksTaskListResolutionResult {
	/** The initializer token objects INDeleteTasksTaskListResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { taskListResolutionResult: INTaskListResolutionResult; };
}

/**
 * @since 13.0
 * @deprecated 15.0
 */
export const enum INDeleteTasksTaskListUnsupportedReason {

	NoTaskListFound = 1
}

/**
 * @since 13.0
 * @deprecated 15.0
 */
export class INDeleteTasksTaskResolutionResult extends INTaskResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INDeleteTasksTaskResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithTaskToConfirm(taskToConfirm: INTask | null): INDeleteTasksTaskResolutionResult; // inherited from INTaskResolutionResult

	static disambiguationWithTasksToDisambiguate(tasksToDisambiguate: NSArray<INTask> | INTask[]): INDeleteTasksTaskResolutionResult; // inherited from INTaskResolutionResult

	static needsValue(): INDeleteTasksTaskResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INDeleteTasksTaskResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedTask(resolvedTask: INTask): INDeleteTasksTaskResolutionResult; // inherited from INTaskResolutionResult

	static unsupported(): INDeleteTasksTaskResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INDeleteTasksTaskUnsupportedReason): INDeleteTasksTaskResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INDeleteTasksTaskResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { taskResolutionResult: INTaskResolutionResult; });

	constructor(args: interop.Args<{}, INDeleteTasksTaskResolutionResult.Initializers>);

	initWithTaskResolutionResult(taskResolutionResult: INTaskResolutionResult): this;
}

export namespace INDeleteTasksTaskResolutionResult {
	/** The initializer token objects INDeleteTasksTaskResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { taskResolutionResult: INTaskResolutionResult; };
}

/**
 * @since 13.0
 * @deprecated 15.0
 */
export const enum INDeleteTasksTaskUnsupportedReason {

	NoTasksFound = 1,

	NoTasksInApp = 2
}

/**
 * @since 10.0
 */
export class INDoubleResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INDoubleResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithValueToConfirm(valueToConfirm: number | null): INDoubleResolutionResult;

	static needsValue(): INDoubleResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INDoubleResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedValue(resolvedValue: number): INDoubleResolutionResult;

	static unsupported(): INDoubleResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INDoubleResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INDoubleResolutionResult {
	/** The initializer token objects INDoubleResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class INEditMessageIntent extends INIntent {

	readonly editedContent: string | null;

	readonly messageIdentifier: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { messageIdentifier: string | null; editedContent: string | null; });

	constructor(args: interop.Args<{}, INEditMessageIntent.Initializers>);

	initWithMessageIdentifierEditedContent(messageIdentifier: string | null, editedContent: string | null): this;
}

export namespace INEditMessageIntent {
	/** The initializer token objects INEditMessageIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { messageIdentifier: string | null; editedContent: string | null; };
}

/**
 * @since 17.0
 */
export interface INEditMessageIntentHandling extends NSObjectProtocol {

	confirmEditMessageCompletion?(intent: INEditMessageIntent, completion: (p1: INEditMessageIntentResponse) => void): void;

	handleEditMessageCompletion(intent: INEditMessageIntent, completion: (p1: INEditMessageIntentResponse) => void): void;

	resolveEditedContentForEditMessageWithCompletion?(intent: INEditMessageIntent, completion: (p1: INStringResolutionResult) => void): void;
}
export var INEditMessageIntentHandling: {

	prototype: INEditMessageIntentHandling;
};

/**
 * @since 17.0
 */
export class INEditMessageIntentResponse extends INIntentResponse {

	readonly code: INEditMessageIntentResponseCode;

	constructor(o: { code: INEditMessageIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INEditMessageIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INEditMessageIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INEditMessageIntentResponse {
	/** The initializer token objects INEditMessageIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INEditMessageIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export const enum INEditMessageIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureMessageNotFound = 6,

	FailurePastEditTimeLimit = 7,

	FailureMessageTypeUnsupported = 8,

	FailureUnsupportedOnService = 9,

	FailureMessageServiceNotAvailable = 10,

	FailureRequiringInAppAuthentication = 11
}

/**
 * @since 10.0
 */
export class INEndWorkoutIntent extends INIntent {

	readonly workoutName: INSpeakableString | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { workoutName: INSpeakableString | null; });

	constructor(args: interop.Args<{}, INEndWorkoutIntent.Initializers>);

	initWithWorkoutName(workoutName: INSpeakableString | null): this;
}

export namespace INEndWorkoutIntent {
	/** The initializer token objects INEndWorkoutIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { workoutName: INSpeakableString | null; };
}

/**
 * @since 10.0
 */
export interface INEndWorkoutIntentHandling extends NSObjectProtocol {

	confirmEndWorkoutCompletion?(intent: INEndWorkoutIntent, completion: (p1: INEndWorkoutIntentResponse) => void): void;

	handleEndWorkoutCompletion(intent: INEndWorkoutIntent, completion: (p1: INEndWorkoutIntentResponse) => void): void;

	resolveWorkoutNameForEndWorkoutWithCompletion?(intent: INEndWorkoutIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;
}
export var INEndWorkoutIntentHandling: {

	prototype: INEndWorkoutIntentHandling;
};

/**
 * @since 10.0
 */
export var INEndWorkoutIntentIdentifier: string;

/**
 * @since 10.0
 */
export class INEndWorkoutIntentResponse extends INIntentResponse {

	readonly code: INEndWorkoutIntentResponseCode;

	constructor(o: { code: INEndWorkoutIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INEndWorkoutIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INEndWorkoutIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INEndWorkoutIntentResponse {
	/** The initializer token objects INEndWorkoutIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INEndWorkoutIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum INEndWorkoutIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	ContinueInApp = 2,

	Failure = 3,

	FailureRequiringAppLaunch = 4,

	FailureNoMatchingWorkout = 5,

	HandleInApp = 6,

	Success = 7
}

/**
 * @since 13.0
 */
export class INEnergyResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithEnergyToConfirm(energyToConfirm: NSMeasurement<NSUnitEnergy> | null): INEnergyResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INEnergyResolutionResult; // inherited from INIntentResolutionResult

	static disambiguationWithEnergyToDisambiguate(energyToDisambiguate: NSArray<NSMeasurement<NSUnitEnergy>> | NSMeasurement<NSUnitEnergy>[]): INEnergyResolutionResult;

	static needsValue(): INEnergyResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INEnergyResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedEnergy(resolvedEnergy: NSMeasurement<NSUnitEnergy>): INEnergyResolutionResult;

	static unsupported(): INEnergyResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INEnergyResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INEnergyResolutionResult {
	/** The initializer token objects INEnergyResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class INEnumResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INEnumResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithValueToConfirm(valueToConfirm: number): INEnumResolutionResult;

	static needsValue(): INEnumResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INEnumResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedValue(resolvedValue: number): INEnumResolutionResult;

	static unsupported(): INEnumResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INEnumResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INEnumResolutionResult {
	/** The initializer token objects INEnumResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class INExtension extends NSObject implements INIntentHandlerProviding {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, INExtension.Initializers>);

	handlerForIntent(intent: INIntent): any | null;
}

export namespace INExtension {
	/** The initializer token objects INExtension answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class INFile extends NSObject implements NSSecureCoding {

	static fileWithDataFilenameTypeIdentifier(data: NSData, filename: string, typeIdentifier: string | null): INFile;

	static fileWithFileURLFilenameTypeIdentifier(fileURL: NSURL, filename: string | null, typeIdentifier: string | null): INFile;

	readonly data: NSData;

	readonly fileURL: NSURL | null;

	filename: string;

	/**
	 * @since 15.1
	 */
	removedOnCompletion: boolean;

	readonly typeIdentifier: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INFile.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace INFile {
	/** The initializer token objects INFile answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class INFileResolutionResult extends INIntentResolutionResult {

	static confirmationRequiredWithFileToConfirm(fileToConfirm: INFile | null): INFileResolutionResult;

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INFileResolutionResult; // inherited from INIntentResolutionResult

	static disambiguationWithFilesToDisambiguate(filesToDisambiguate: NSArray<INFile> | INFile[]): INFileResolutionResult;

	static needsValue(): INFileResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INFileResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedFile(resolvedFile: INFile): INFileResolutionResult;

	static unsupported(): INFileResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INFileResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INFileResolutionResult {
	/** The initializer token objects INFileResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class INFlight extends NSObject implements NSCopying, NSSecureCoding {

	readonly airline: INAirline;

	readonly arrivalAirportGate: INAirportGate;

	readonly boardingTime: INDateComponentsRange | null;

	readonly departureAirportGate: INAirportGate;

	readonly flightDuration: INDateComponentsRange;

	readonly flightNumber: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { airline: INAirline; flightNumber: string; boardingTime: INDateComponentsRange | null; flightDuration: INDateComponentsRange; departureAirportGate: INAirportGate; arrivalAirportGate: INAirportGate; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INFlight.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithAirlineFlightNumberBoardingTimeFlightDurationDepartureAirportGateArrivalAirportGate(airline: INAirline, flightNumber: string, boardingTime: INDateComponentsRange | null, flightDuration: INDateComponentsRange, departureAirportGate: INAirportGate, arrivalAirportGate: INAirportGate): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace INFlight {
	/** The initializer token objects INFlight answers to, for [interop.initializer.args]. */
	type Initializers = { airline: INAirline; flightNumber: string; boardingTime: INDateComponentsRange | null; flightDuration: INDateComponentsRange; departureAirportGate: INAirportGate; arrivalAirportGate: INAirportGate; } | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class INFlightReservation extends INReservation implements NSCopying, NSSecureCoding {

	readonly flight: INFlight;

	readonly reservedSeat: INSeat | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; reservedSeat: INSeat | null; flight: INFlight; });

	/**
	 * @since 14.0
	 */
	constructor(o: { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; URL: NSURL | null; reservedSeat: INSeat | null; flight: INFlight; });

	constructor(args: interop.Args<{}, INFlightReservation.Initializers>);

	initWithItemReferenceReservationNumberBookingTimeReservationStatusReservationHolderNameActionsReservedSeatFlight(itemReference: INSpeakableString, reservationNumber: string | null, bookingTime: Date | null, reservationStatus: INReservationStatus, reservationHolderName: string | null, actions: NSArray<INReservationAction> | INReservationAction[] | null, reservedSeat: INSeat | null, flight: INFlight): this;

	/**
	 * @since 14.0
	 */
	initWithItemReferenceReservationNumberBookingTimeReservationStatusReservationHolderNameActionsURLReservedSeatFlight(itemReference: INSpeakableString, reservationNumber: string | null, bookingTime: Date | null, reservationStatus: INReservationStatus, reservationHolderName: string | null, actions: NSArray<INReservationAction> | INReservationAction[] | null, URL: NSURL | null, reservedSeat: INSeat | null, flight: INFlight): this;
}

export namespace INFlightReservation {
	/** The initializer token objects INFlightReservation answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; reservedSeat: INSeat | null; flight: INFlight; } | { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; URL: NSURL | null; reservedSeat: INSeat | null; flight: INFlight; };
}

/**
 * @since 15.0
 */
export class INFocusStatus extends NSObject implements NSCopying, NSSecureCoding {

	readonly isFocused: number | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { isFocused: number | null; });

	constructor(args: interop.Args<{}, INFocusStatus.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithIsFocused(isFocused: number | null): this;
}

export namespace INFocusStatus {
	/** The initializer token objects INFocusStatus answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { isFocused: number | null; };
}

/**
 * @since 15.0
 */
export const enum INFocusStatusAuthorizationStatus {

	NotDetermined = 0,

	Restricted = 1,

	Denied = 2,

	Authorized = 3
}

/**
 * @since 15.0
 */
export class INFocusStatusCenter extends NSObject {

	readonly authorizationStatus: INFocusStatusAuthorizationStatus;

	readonly focusStatus: INFocusStatus;

	static readonly defaultCenter: INFocusStatusCenter;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, INFocusStatusCenter.Initializers>);

	requestAuthorizationWithCompletionHandler(completionHandler: (p1: INFocusStatusAuthorizationStatus) => void | null): void;
}

export namespace INFocusStatusCenter {
	/** The initializer token objects INFocusStatusCenter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class INGetAvailableRestaurantReservationBookingDefaultsIntent extends INIntent {

	restaurant: INRestaurant | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 11.0
	 */
	constructor(o: { restaurant: INRestaurant | null; });

	constructor(args: interop.Args<{}, INGetAvailableRestaurantReservationBookingDefaultsIntent.Initializers>);

	/**
	 * @since 11.0
	 */
	initWithRestaurant(restaurant: INRestaurant | null): this;
}

export namespace INGetAvailableRestaurantReservationBookingDefaultsIntent {
	/** The initializer token objects INGetAvailableRestaurantReservationBookingDefaultsIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { restaurant: INRestaurant | null; };
}

/**
 * @since 10.0
 */
export interface INGetAvailableRestaurantReservationBookingDefaultsIntentHandling extends NSObjectProtocol {

	confirmGetAvailableRestaurantReservationBookingDefaultsCompletion?(intent: INGetAvailableRestaurantReservationBookingDefaultsIntent, completion: (p1: INGetAvailableRestaurantReservationBookingDefaultsIntentResponse) => void): void;

	handleGetAvailableRestaurantReservationBookingDefaultsCompletion(intent: INGetAvailableRestaurantReservationBookingDefaultsIntent, completion: (p1: INGetAvailableRestaurantReservationBookingDefaultsIntentResponse) => void): void;

	resolveRestaurantForGetAvailableRestaurantReservationBookingDefaultsWithCompletion?(intent: INGetAvailableRestaurantReservationBookingDefaultsIntent, completion: (p1: INRestaurantResolutionResult) => void): void;
}
export var INGetAvailableRestaurantReservationBookingDefaultsIntentHandling: {

	prototype: INGetAvailableRestaurantReservationBookingDefaultsIntentHandling;
};

/**
 * @since 10.0
 */
export class INGetAvailableRestaurantReservationBookingDefaultsIntentResponse extends INIntentResponse {

	readonly code: INGetAvailableRestaurantReservationBookingDefaultsIntentResponseCode;

	readonly defaultBookingDate: Date;

	readonly defaultPartySize: number;

	maximumPartySize: number | null;

	minimumPartySize: number | null;

	providerImage: INImage;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { defaultPartySize: number; defaultBookingDate: Date; code: INGetAvailableRestaurantReservationBookingDefaultsIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(args: interop.Args<{}, INGetAvailableRestaurantReservationBookingDefaultsIntentResponse.Initializers>);

	initWithDefaultPartySizeDefaultBookingDateCodeUserActivity(defaultPartySize: number, defaultBookingDate: Date, code: INGetAvailableRestaurantReservationBookingDefaultsIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INGetAvailableRestaurantReservationBookingDefaultsIntentResponse {
	/** The initializer token objects INGetAvailableRestaurantReservationBookingDefaultsIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { defaultPartySize: number; defaultBookingDate: Date; code: INGetAvailableRestaurantReservationBookingDefaultsIntentResponseCode; userActivity: NSUserActivity | null; };
}

export const enum INGetAvailableRestaurantReservationBookingDefaultsIntentResponseCode {

	Success = 0,

	Failure = 1,

	Unspecified = 2
}

/**
 * @since 10.0
 */
export class INGetAvailableRestaurantReservationBookingsIntent extends INIntent implements NSCopying {

	earliestBookingDateForResults: Date | null;

	latestBookingDateForResults: Date | null;

	maximumNumberOfResults: number | null;

	partySize: number;

	preferredBookingDateComponents: NSDateComponents | null;

	restaurant: INRestaurant;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 11.0
	 */
	constructor(o: { restaurant: INRestaurant; partySize: number; preferredBookingDateComponents: NSDateComponents | null; maximumNumberOfResults: number | null; earliestBookingDateForResults: Date | null; latestBookingDateForResults: Date | null; });

	constructor(args: interop.Args<{}, INGetAvailableRestaurantReservationBookingsIntent.Initializers>);

	/**
	 * @since 11.0
	 */
	initWithRestaurantPartySizePreferredBookingDateComponentsMaximumNumberOfResultsEarliestBookingDateForResultsLatestBookingDateForResults(restaurant: INRestaurant, partySize: number, preferredBookingDateComponents: NSDateComponents | null, maximumNumberOfResults: number | null, earliestBookingDateForResults: Date | null, latestBookingDateForResults: Date | null): this;
}

export namespace INGetAvailableRestaurantReservationBookingsIntent {
	/** The initializer token objects INGetAvailableRestaurantReservationBookingsIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { restaurant: INRestaurant; partySize: number; preferredBookingDateComponents: NSDateComponents | null; maximumNumberOfResults: number | null; earliestBookingDateForResults: Date | null; latestBookingDateForResults: Date | null; };
}

export const enum INGetAvailableRestaurantReservationBookingsIntentCode {

	Success = 0,

	Failure = 1,

	FailureRequestUnsatisfiable = 2,

	FailureRequestUnspecified = 3
}

/**
 * @since 10.0
 */
export interface INGetAvailableRestaurantReservationBookingsIntentHandling extends NSObjectProtocol {

	confirmGetAvailableRestaurantReservationBookingsCompletion?(intent: INGetAvailableRestaurantReservationBookingsIntent, completion: (p1: INGetAvailableRestaurantReservationBookingsIntentResponse) => void): void;

	handleGetAvailableRestaurantReservationBookingsCompletion(intent: INGetAvailableRestaurantReservationBookingsIntent, completion: (p1: INGetAvailableRestaurantReservationBookingsIntentResponse) => void): void;

	resolvePartySizeForGetAvailableRestaurantReservationBookingsWithCompletion?(intent: INGetAvailableRestaurantReservationBookingsIntent, completion: (p1: INIntegerResolutionResult) => void): void;

	resolvePreferredBookingDateComponentsForGetAvailableRestaurantReservationBookingsWithCompletion?(intent: INGetAvailableRestaurantReservationBookingsIntent, completion: (p1: INDateComponentsResolutionResult) => void): void;

	resolveRestaurantForGetAvailableRestaurantReservationBookingsWithCompletion?(intent: INGetAvailableRestaurantReservationBookingsIntent, completion: (p1: INRestaurantResolutionResult) => void): void;
}
export var INGetAvailableRestaurantReservationBookingsIntentHandling: {

	prototype: INGetAvailableRestaurantReservationBookingsIntentHandling;
};

/**
 * @since 10.0
 */
export class INGetAvailableRestaurantReservationBookingsIntentResponse extends INIntentResponse {

	readonly availableBookings: NSArray<INRestaurantReservationBooking>;

	readonly code: INGetAvailableRestaurantReservationBookingsIntentCode;

	localizedBookingAdvisementText: string | null;

	localizedRestaurantDescriptionText: string | null;

	termsAndConditions: INTermsAndConditions | null;

	constructor(); // inherited from NSObject

	constructor(o: { availableBookings: NSArray<INRestaurantReservationBooking> | INRestaurantReservationBooking[]; code: INGetAvailableRestaurantReservationBookingsIntentCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INGetAvailableRestaurantReservationBookingsIntentResponse.Initializers>);

	initWithAvailableBookingsCodeUserActivity(availableBookings: NSArray<INRestaurantReservationBooking> | INRestaurantReservationBooking[], code: INGetAvailableRestaurantReservationBookingsIntentCode, userActivity: NSUserActivity | null): this;
}

export namespace INGetAvailableRestaurantReservationBookingsIntentResponse {
	/** The initializer token objects INGetAvailableRestaurantReservationBookingsIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { availableBookings: NSArray<INRestaurantReservationBooking> | INRestaurantReservationBooking[]; code: INGetAvailableRestaurantReservationBookingsIntentCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.3
 */
export class INGetCarLockStatusIntent extends INIntent {

	readonly carName: INSpeakableString | null;

	constructor(); // inherited from NSObject

	constructor(o: { carName: INSpeakableString | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INGetCarLockStatusIntent.Initializers>);

	initWithCarName(carName: INSpeakableString | null): this;
}

export namespace INGetCarLockStatusIntent {
	/** The initializer token objects INGetCarLockStatusIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { carName: INSpeakableString | null; } | { coder: NSCoder; };
}

/**
 * @since 10.3
 */
export interface INGetCarLockStatusIntentHandling extends NSObjectProtocol {

	confirmGetCarLockStatusCompletion?(intent: INGetCarLockStatusIntent, completion: (p1: INGetCarLockStatusIntentResponse) => void): void;

	handleGetCarLockStatusCompletion(intent: INGetCarLockStatusIntent, completion: (p1: INGetCarLockStatusIntentResponse) => void): void;

	resolveCarNameForGetCarLockStatusWithCompletion?(intent: INGetCarLockStatusIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;
}
export var INGetCarLockStatusIntentHandling: {

	prototype: INGetCarLockStatusIntentHandling;
};

/**
 * @since 10.3
 */
export class INGetCarLockStatusIntentResponse extends INIntentResponse {

	readonly code: INGetCarLockStatusIntentResponseCode;

	locked: number | null;

	constructor(o: { code: INGetCarLockStatusIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INGetCarLockStatusIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INGetCarLockStatusIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INGetCarLockStatusIntentResponse {
	/** The initializer token objects INGetCarLockStatusIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INGetCarLockStatusIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.3
 */
export const enum INGetCarLockStatusIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 10.3
 */
export class INGetCarPowerLevelStatusIntent extends INIntent {

	readonly carName: INSpeakableString | null;

	constructor(); // inherited from NSObject

	constructor(o: { carName: INSpeakableString | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INGetCarPowerLevelStatusIntent.Initializers>);

	initWithCarName(carName: INSpeakableString | null): this;
}

export namespace INGetCarPowerLevelStatusIntent {
	/** The initializer token objects INGetCarPowerLevelStatusIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { carName: INSpeakableString | null; } | { coder: NSCoder; };
}

/**
 * @since 10.3
 */
export interface INGetCarPowerLevelStatusIntentHandling extends NSObjectProtocol {

	confirmGetCarPowerLevelStatusCompletion?(intent: INGetCarPowerLevelStatusIntent, completion: (p1: INGetCarPowerLevelStatusIntentResponse) => void): void;

	handleGetCarPowerLevelStatusCompletion(intent: INGetCarPowerLevelStatusIntent, completion: (p1: INGetCarPowerLevelStatusIntentResponse) => void): void;

	resolveCarNameForGetCarPowerLevelStatusWithCompletion?(intent: INGetCarPowerLevelStatusIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;

	/**
	 * @since 14.0
	 */
	startSendingUpdatesForGetCarPowerLevelStatusToObserver?(intent: INGetCarPowerLevelStatusIntent, observer: INGetCarPowerLevelStatusIntentResponseObserver): void;

	/**
	 * @since 14.0
	 */
	stopSendingUpdatesForGetCarPowerLevelStatus?(intent: INGetCarPowerLevelStatusIntent): void;
}
export var INGetCarPowerLevelStatusIntentHandling: {

	prototype: INGetCarPowerLevelStatusIntentHandling;
};

/**
 * @since 10.3
 */
export class INGetCarPowerLevelStatusIntentResponse extends INIntentResponse {

	/**
	 * @since 14.0
	 */
	activeConnector: string | null;

	/**
	 * @since 14.0
	 */
	carIdentifier: string | null;

	chargePercentRemaining: number | null;

	/**
	 * @since 12.0
	 */
	charging: number | null;

	/**
	 * @since 14.0
	 */
	chargingFormulaArguments: NSDictionary<string, any> | null;

	readonly code: INGetCarPowerLevelStatusIntentResponseCode;

	/**
	 * @since 14.0
	 */
	consumptionFormulaArguments: NSDictionary<string, any> | null;

	/**
	 * @since 14.0
	 */
	currentBatteryCapacity: NSMeasurement<NSUnitEnergy> | null;

	/**
	 * @since 14.0
	 */
	dateOfLastStateUpdate: NSDateComponents | null;

	distanceRemaining: NSMeasurement<NSUnitLength> | null;

	/**
	 * @since 14.0
	 */
	distanceRemainingElectric: NSMeasurement<NSUnitLength> | null;

	/**
	 * @since 14.0
	 */
	distanceRemainingFuel: NSMeasurement<NSUnitLength> | null;

	fuelPercentRemaining: number | null;

	/**
	 * @since 14.0
	 */
	maximumBatteryCapacity: NSMeasurement<NSUnitEnergy> | null;

	/**
	 * @since 14.0
	 */
	maximumDistance: NSMeasurement<NSUnitLength> | null;

	/**
	 * @since 14.0
	 */
	maximumDistanceElectric: NSMeasurement<NSUnitLength> | null;

	/**
	 * @since 14.0
	 */
	maximumDistanceFuel: NSMeasurement<NSUnitLength> | null;

	/**
	 * @since 14.0
	 */
	minimumBatteryCapacity: NSMeasurement<NSUnitEnergy> | null;

	/**
	 * @since 12.0
	 */
	minutesToFull: number | null;

	constructor(o: { code: INGetCarPowerLevelStatusIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INGetCarPowerLevelStatusIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INGetCarPowerLevelStatusIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INGetCarPowerLevelStatusIntentResponse {
	/** The initializer token objects INGetCarPowerLevelStatusIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INGetCarPowerLevelStatusIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.3
 */
export const enum INGetCarPowerLevelStatusIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 14.0
 */
export interface INGetCarPowerLevelStatusIntentResponseObserver extends NSObjectProtocol {

	getCarPowerLevelStatusResponseDidUpdate(response: INGetCarPowerLevelStatusIntentResponse): void;
}
export var INGetCarPowerLevelStatusIntentResponseObserver: {

	prototype: INGetCarPowerLevelStatusIntentResponseObserver;
};

/**
 * @since 13.0
 */
export class INGetReservationDetailsIntent extends INIntent {

	readonly reservationContainerReference: INSpeakableString | null;

	readonly reservationItemReferences: NSArray<INSpeakableString> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { reservationContainerReference: INSpeakableString | null; reservationItemReferences: NSArray<INSpeakableString> | INSpeakableString[] | null; });

	constructor(args: interop.Args<{}, INGetReservationDetailsIntent.Initializers>);

	initWithReservationContainerReferenceReservationItemReferences(reservationContainerReference: INSpeakableString | null, reservationItemReferences: NSArray<INSpeakableString> | INSpeakableString[] | null): this;
}

export namespace INGetReservationDetailsIntent {
	/** The initializer token objects INGetReservationDetailsIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { reservationContainerReference: INSpeakableString | null; reservationItemReferences: NSArray<INSpeakableString> | INSpeakableString[] | null; };
}

/**
 * @since 13.0
 */
export class INGetReservationDetailsIntentResponse extends INIntentResponse {

	readonly code: INGetReservationDetailsIntentResponseCode;

	reservations: NSArray<INReservation> | null;

	constructor(o: { code: INGetReservationDetailsIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INGetReservationDetailsIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INGetReservationDetailsIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INGetReservationDetailsIntentResponse {
	/** The initializer token objects INGetReservationDetailsIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INGetReservationDetailsIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export const enum INGetReservationDetailsIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 10.0
 */
export class INGetRestaurantGuestIntent extends INIntent {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INGetRestaurantGuestIntent.Initializers>);
}

export namespace INGetRestaurantGuestIntent {
	/** The initializer token objects INGetRestaurantGuestIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export interface INGetRestaurantGuestIntentHandling extends NSObjectProtocol {

	confirmGetRestaurantGuestCompletion?(guestIntent: INGetRestaurantGuestIntent, completion: (p1: INGetRestaurantGuestIntentResponse) => void): void;

	handleGetRestaurantGuestCompletion(intent: INGetRestaurantGuestIntent, completion: (p1: INGetRestaurantGuestIntentResponse) => void): void;
}
export var INGetRestaurantGuestIntentHandling: {

	prototype: INGetRestaurantGuestIntentHandling;
};

/**
 * @since 10.0
 */
export class INGetRestaurantGuestIntentResponse extends INIntentResponse {

	readonly code: INGetRestaurantGuestIntentResponseCode;

	guest: INRestaurantGuest | null;

	guestDisplayPreferences: INRestaurantGuestDisplayPreferences | null;

	constructor(); // inherited from NSObject

	constructor(o: { code: INGetRestaurantGuestIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INGetRestaurantGuestIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INGetRestaurantGuestIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INGetRestaurantGuestIntentResponse {
	/** The initializer token objects INGetRestaurantGuestIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { code: INGetRestaurantGuestIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

export const enum INGetRestaurantGuestIntentResponseCode {

	Success = 0,

	Failure = 1
}

/**
 * @since 10.0
 */
export class INGetRideStatusIntent extends INIntent {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INGetRideStatusIntent.Initializers>);
}

export namespace INGetRideStatusIntent {
	/** The initializer token objects INGetRideStatusIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export interface INGetRideStatusIntentHandling extends NSObjectProtocol {

	confirmGetRideStatusCompletion?(intent: INGetRideStatusIntent, completion: (p1: INGetRideStatusIntentResponse) => void): void;

	handleGetRideStatusCompletion(intent: INGetRideStatusIntent, completion: (p1: INGetRideStatusIntentResponse) => void): void;

	startSendingUpdatesForGetRideStatusToObserver(intent: INGetRideStatusIntent, observer: INGetRideStatusIntentResponseObserver): void;

	stopSendingUpdatesForGetRideStatus(intent: INGetRideStatusIntent): void;
}
export var INGetRideStatusIntentHandling: {

	prototype: INGetRideStatusIntentHandling;
};

/**
 * @since 10.0
 */
export var INGetRideStatusIntentIdentifier: string;

/**
 * @since 10.0
 */
export class INGetRideStatusIntentResponse extends INIntentResponse {

	readonly code: INGetRideStatusIntentResponseCode;

	rideStatus: INRideStatus | null;

	constructor(o: { code: INGetRideStatusIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INGetRideStatusIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INGetRideStatusIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INGetRideStatusIntentResponse {
	/** The initializer token objects INGetRideStatusIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INGetRideStatusIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum INGetRideStatusIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureRequiringAppLaunchMustVerifyCredentials = 6,

	FailureRequiringAppLaunchServiceTemporarilyUnavailable = 7
}

/**
 * @since 10.0
 */
export interface INGetRideStatusIntentResponseObserver extends NSObjectProtocol {

	getRideStatusResponseDidUpdate(response: INGetRideStatusIntentResponse): void;
}
export var INGetRideStatusIntentResponseObserver: {

	prototype: INGetRideStatusIntentResponseObserver;
};

/**
 * @since 10.0
 */
export class INGetUserCurrentRestaurantReservationBookingsIntent extends INIntent implements NSCopying {

	earliestBookingDateForResults: Date | null;

	maximumNumberOfResults: number | null;

	reservationIdentifier: string | null;

	restaurant: INRestaurant | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 11.0
	 */
	constructor(o: { restaurant: INRestaurant | null; reservationIdentifier: string | null; maximumNumberOfResults: number | null; earliestBookingDateForResults: Date | null; });

	constructor(args: interop.Args<{}, INGetUserCurrentRestaurantReservationBookingsIntent.Initializers>);

	/**
	 * @since 11.0
	 */
	initWithRestaurantReservationIdentifierMaximumNumberOfResultsEarliestBookingDateForResults(restaurant: INRestaurant | null, reservationIdentifier: string | null, maximumNumberOfResults: number | null, earliestBookingDateForResults: Date | null): this;
}

export namespace INGetUserCurrentRestaurantReservationBookingsIntent {
	/** The initializer token objects INGetUserCurrentRestaurantReservationBookingsIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { restaurant: INRestaurant | null; reservationIdentifier: string | null; maximumNumberOfResults: number | null; earliestBookingDateForResults: Date | null; };
}

/**
 * @since 10.0
 */
export interface INGetUserCurrentRestaurantReservationBookingsIntentHandling extends NSObjectProtocol {

	confirmGetUserCurrentRestaurantReservationBookingsCompletion?(intent: INGetUserCurrentRestaurantReservationBookingsIntent, completion: (p1: INGetUserCurrentRestaurantReservationBookingsIntentResponse) => void): void;

	handleGetUserCurrentRestaurantReservationBookingsCompletion(intent: INGetUserCurrentRestaurantReservationBookingsIntent, completion: (p1: INGetUserCurrentRestaurantReservationBookingsIntentResponse) => void): void;

	resolveRestaurantForGetUserCurrentRestaurantReservationBookingsWithCompletion?(intent: INGetUserCurrentRestaurantReservationBookingsIntent, completion: (p1: INRestaurantResolutionResult) => void): void;
}
export var INGetUserCurrentRestaurantReservationBookingsIntentHandling: {

	prototype: INGetUserCurrentRestaurantReservationBookingsIntentHandling;
};

/**
 * @since 10.0
 */
export class INGetUserCurrentRestaurantReservationBookingsIntentResponse extends INIntentResponse {

	readonly code: INGetUserCurrentRestaurantReservationBookingsIntentResponseCode;

	userCurrentBookings: NSArray<INRestaurantReservationUserBooking>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { userCurrentBookings: NSArray<INRestaurantReservationUserBooking> | INRestaurantReservationUserBooking[]; code: INGetUserCurrentRestaurantReservationBookingsIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(args: interop.Args<{}, INGetUserCurrentRestaurantReservationBookingsIntentResponse.Initializers>);

	initWithUserCurrentBookingsCodeUserActivity(userCurrentBookings: NSArray<INRestaurantReservationUserBooking> | INRestaurantReservationUserBooking[], code: INGetUserCurrentRestaurantReservationBookingsIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INGetUserCurrentRestaurantReservationBookingsIntentResponse {
	/** The initializer token objects INGetUserCurrentRestaurantReservationBookingsIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { userCurrentBookings: NSArray<INRestaurantReservationUserBooking> | INRestaurantReservationUserBooking[]; code: INGetUserCurrentRestaurantReservationBookingsIntentResponseCode; userActivity: NSUserActivity | null; };
}

export const enum INGetUserCurrentRestaurantReservationBookingsIntentResponseCode {

	Success = 0,

	Failure = 1,

	FailureRequestUnsatisfiable = 2,

	Unspecified = 3
}

/**
 * @since 11.0
 * @deprecated 15.0
 */
export class INGetVisualCodeIntent extends INIntent {

	readonly visualCodeType: INVisualCodeType;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { visualCodeType: INVisualCodeType; });

	constructor(args: interop.Args<{}, INGetVisualCodeIntent.Initializers>);

	initWithVisualCodeType(visualCodeType: INVisualCodeType): this;
}

export namespace INGetVisualCodeIntent {
	/** The initializer token objects INGetVisualCodeIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { visualCodeType: INVisualCodeType; };
}

/**
 * @since 11.0
 * @deprecated 15.0
 */
export interface INGetVisualCodeIntentHandling extends NSObjectProtocol {

	confirmGetVisualCodeCompletion?(intent: INGetVisualCodeIntent, completion: (p1: INGetVisualCodeIntentResponse) => void): void;

	handleGetVisualCodeCompletion(intent: INGetVisualCodeIntent, completion: (p1: INGetVisualCodeIntentResponse) => void): void;

	resolveVisualCodeTypeForGetVisualCodeWithCompletion?(intent: INGetVisualCodeIntent, completion: (p1: INVisualCodeTypeResolutionResult) => void): void;
}
export var INGetVisualCodeIntentHandling: {

	prototype: INGetVisualCodeIntentHandling;
};

/**
 * @since 11.0
 * @deprecated 15.0
 */
export class INGetVisualCodeIntentResponse extends INIntentResponse {

	readonly code: INGetVisualCodeIntentResponseCode;

	visualCodeImage: INImage | null;

	constructor(o: { code: INGetVisualCodeIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INGetVisualCodeIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INGetVisualCodeIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INGetVisualCodeIntentResponse {
	/** The initializer token objects INGetVisualCodeIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INGetVisualCodeIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 * @deprecated 15.0
 */
export const enum INGetVisualCodeIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	ContinueInApp = 2,

	InProgress = 3,

	Success = 4,

	Failure = 5,

	FailureRequiringAppLaunch = 6,

	FailureAppConfigurationRequired = 7
}

/**
 * @since 16.2
 */
export class INHangUpCallIntent extends INIntent {

	readonly callIdentifier: string | null;

	constructor(); // inherited from NSObject

	/**
	 * @since 16.2
	 */
	constructor(o: { callIdentifier: string | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INHangUpCallIntent.Initializers>);

	/**
	 * @since 16.2
	 */
	initWithCallIdentifier(callIdentifier: string | null): this;
}

export namespace INHangUpCallIntent {
	/** The initializer token objects INHangUpCallIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { callIdentifier: string | null; } | { coder: NSCoder; };
}

/**
 * @since 16.2
 */
export interface INHangUpCallIntentHandling extends NSObjectProtocol {

	confirmHangUpCallCompletion?(intent: INHangUpCallIntent, completion: (p1: INHangUpCallIntentResponse) => void): void;

	handleHangUpCallCompletion(intent: INHangUpCallIntent, completion: (p1: INHangUpCallIntentResponse) => void): void;
}
export var INHangUpCallIntentHandling: {

	prototype: INHangUpCallIntentHandling;
};

/**
 * @since 16.2
 */
export var INHangUpCallIntentIdentifier: string;

/**
 * @since 16.2
 */
export class INHangUpCallIntentResponse extends INIntentResponse {

	readonly code: INHangUpCallIntentResponseCode;

	constructor(o: { code: INHangUpCallIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INHangUpCallIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INHangUpCallIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INHangUpCallIntentResponse {
	/** The initializer token objects INHangUpCallIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INHangUpCallIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 16.2
 */
export const enum INHangUpCallIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureNoCallToHangUp = 6
}

/**
 * @since 10.0
 */
export class INImage extends NSObject implements NSCopying, NSSecureCoding {

	static imageNamed(name: string): INImage;

	static imageWithImageData(imageData: NSData): INImage;

	static imageWithURL(URL: NSURL): INImage;

	/**
	 * @since 11.0
	 */
	static imageWithURLWidthHeight(URL: NSURL, width: number, height: number): INImage;

	/**
	 * @since 14.0
	 */
	static systemImageNamed(systemImageName: string): INImage;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INImage.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace INImage {
	/** The initializer token objects INImage answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INImageNoteContent extends INNoteContent implements NSCopying, NSSecureCoding {

	readonly image: INImage | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { image: INImage; });

	constructor(args: interop.Args<{}, INImageNoteContent.Initializers>);

	initWithImage(image: INImage): this;
}

export namespace INImageNoteContent {
	/** The initializer token objects INImageNoteContent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { image: INImage; };
}

/**
 * @since 10.0
 */
export class INIntegerResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INIntegerResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithValueToConfirm(valueToConfirm: number | null): INIntegerResolutionResult;

	static needsValue(): INIntegerResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INIntegerResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedValue(resolvedValue: number): INIntegerResolutionResult;

	static unsupported(): INIntegerResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INIntegerResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INIntegerResolutionResult {
	/** The initializer token objects INIntegerResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class INIntent extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 15.0
	 */
	donationMetadata: INIntentDonationMetadata | null;

	readonly identifier: string | null;

	/**
	 * @since 11.0
	 */
	readonly intentDescription: string | null;

	/**
	 * @since 14.0
	 */
	shortcutAvailability: INShortcutAvailabilityOptions;

	/**
	 * @since 12.0
	 */
	suggestedInvocationPhrase: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INIntent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 12.0
	 */
	imageForParameterNamed(parameterName: string): INImage | null;

	initWithCoder(coder: NSCoder): this;

	keyImage(): INImage | null;

	/**
	 * @since 12.0
	 */
	setImageForParameterNamed(image: INImage | null, parameterName: string): void;
}

export namespace INIntent {
	/** The initializer token objects INIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export class INIntentDonationMetadata extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INIntentDonationMetadata.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace INIntentDonationMetadata {
	/** The initializer token objects INIntentDonationMetadata answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum INIntentErrorCode {

	InteractionOperationNotSupported = 1900,

	DonatingInteraction = 1901,

	DeletingAllInteractions = 1902,

	DeletingInteractionWithIdentifiers = 1903,

	DeletingInteractionWithGroupIdentifier = 1904,

	IntentSupportedByMultipleExtension = 2001,

	RestrictedIntentsNotSupportedByExtension = 2002,

	NoHandlerProvidedForIntent = 2003,

	InvalidIntentName = 2004,

	NoAppAvailable = 2005,

	RequestTimedOut = 3001,

	MissingInformation = 3002,

	InvalidUserVocabularyFileLocation = 4000,

	ExtensionLaunchingTimeout = 5000,

	ExtensionBringUpFailed = 5001,

	ImageGeneric = 6000,

	ImageNoServiceAvailable = 6001,

	ImageStorageFailed = 6002,

	ImageLoadingFailed = 6003,

	ImageRetrievalFailed = 6004,

	ImageProxyLoop = 6005,

	ImageProxyInvalid = 6006,

	ImageProxyTimeout = 6007,

	ImageServiceFailure = 6008,

	ImageScalingFailed = 6009,

	PermissionDenied = 6010,

	VoiceShortcutCreationFailed = 7000,

	VoiceShortcutGetFailed = 7001,

	VoiceShortcutDeleteFailed = 7002,

	EncodingGeneric = 8000,

	EncodingFailed = 8001,

	DecodingGeneric = 9000,

	UnableToCreateAppIntentRepresentation = 10000,

	NoAppIntent = 10001
}

/**
 * @since 10.0
 */
export var INIntentErrorDomain: string;

/**
 * @since 10.0
 */
export interface INIntentHandlerProviding extends NSObjectProtocol {

	handlerForIntent(intent: INIntent): any | null;
}
export var INIntentHandlerProviding: {

	prototype: INIntentHandlerProviding;
};

/**
 * @since 10.0
 */
export const enum INIntentHandlingStatus {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	DeferredToApplication = 5,

	UserConfirmationRequired = 6
}

/**
 * @since 10.0
 */
export class INIntentResolutionResult extends NSObject {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INIntentResolutionResult;

	static needsValue(): INIntentResolutionResult;

	static notRequired(): INIntentResolutionResult;

	static unsupported(): INIntentResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INIntentResolutionResult;
}

export namespace INIntentResolutionResult {
	/** The initializer token objects INIntentResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class INIntentResponse extends NSObject implements NSCopying, NSSecureCoding {

	userActivity: NSUserActivity | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INIntentResponse.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace INIntentResponse {
	/** The initializer token objects INIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class INInteraction extends NSObject implements NSCopying, NSSecureCoding {

	static deleteAllInteractionsWithCompletion(completion: (p1: NSError | null) => void | null): void;

	static deleteInteractionsWithGroupIdentifierCompletion(groupIdentifier: string, completion: (p1: NSError | null) => void | null): void;

	static deleteInteractionsWithIdentifiersCompletion(identifiers: NSArray<string> | string[], completion: (p1: NSError | null) => void | null): void;

	dateInterval: NSDateInterval | null;

	direction: INInteractionDirection;

	groupIdentifier: string | null;

	identifier: string;

	readonly intent: INIntent;

	readonly intentHandlingStatus: INIntentHandlingStatus;

	readonly intentResponse: INIntentResponse | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { intent: INIntent; response: INIntentResponse | null; });

	constructor(args: interop.Args<{}, INInteraction.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	donateInteractionWithCompletion(completion: (p1: NSError | null) => void | null): void;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithIntentResponse(intent: INIntent, response: INIntentResponse | null): this;

	/**
	 * @since 11.0
	 */
	parameterValueForParameter(parameter: INParameter): any | null;
}

export namespace INInteraction {
	/** The initializer token objects INInteraction answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { intent: INIntent; response: INIntentResponse | null; };
}

/**
 * @since 10.0
 */
export const enum INInteractionDirection {

	Unspecified = 0,

	Outgoing = 1,

	Incoming = 2
}

/**
 * @since 13.0
 */
export class INLengthResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INLengthResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithLengthToConfirm(lengthToConfirm: NSMeasurement<NSUnitLength> | null): INLengthResolutionResult;

	static disambiguationWithLengthsToDisambiguate(lengthsToDisambiguate: NSArray<NSMeasurement<NSUnitLength>> | NSMeasurement<NSUnitLength>[]): INLengthResolutionResult;

	static needsValue(): INLengthResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INLengthResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedLength(resolvedLength: NSMeasurement<NSUnitLength>): INLengthResolutionResult;

	static unsupported(): INLengthResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INLengthResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INLengthResolutionResult {
	/** The initializer token objects INLengthResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export class INListCarsIntent extends INIntent {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INListCarsIntent.Initializers>);
}

export namespace INListCarsIntent {
	/** The initializer token objects INListCarsIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export interface INListCarsIntentHandling extends NSObjectProtocol {

	confirmListCarsCompletion?(intent: INListCarsIntent, completion: (p1: INListCarsIntentResponse) => void): void;

	handleListCarsCompletion(intent: INListCarsIntent, completion: (p1: INListCarsIntentResponse) => void): void;
}
export var INListCarsIntentHandling: {

	prototype: INListCarsIntentHandling;
};

/**
 * @since 14.0
 */
export class INListCarsIntentResponse extends INIntentResponse {

	cars: NSArray<INCar> | null;

	readonly code: INListCarsIntentResponseCode;

	constructor(o: { code: INListCarsIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INListCarsIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INListCarsIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INListCarsIntentResponse {
	/** The initializer token objects INListCarsIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INListCarsIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export const enum INListCarsIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 10.0
 */
export class INListRideOptionsIntent extends INIntent {

	readonly dropOffLocation: CLPlacemark | null;

	readonly pickupLocation: CLPlacemark | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { pickupLocation: CLPlacemark | null; dropOffLocation: CLPlacemark | null; });

	constructor(args: interop.Args<{}, INListRideOptionsIntent.Initializers>);

	initWithPickupLocationDropOffLocation(pickupLocation: CLPlacemark | null, dropOffLocation: CLPlacemark | null): this;
}

export namespace INListRideOptionsIntent {
	/** The initializer token objects INListRideOptionsIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { pickupLocation: CLPlacemark | null; dropOffLocation: CLPlacemark | null; };
}

/**
 * @since 10.0
 */
export interface INListRideOptionsIntentHandling extends NSObjectProtocol {

	confirmListRideOptionsCompletion?(intent: INListRideOptionsIntent, completion: (p1: INListRideOptionsIntentResponse) => void): void;

	handleListRideOptionsCompletion(intent: INListRideOptionsIntent, completion: (p1: INListRideOptionsIntentResponse) => void): void;

	resolveDropOffLocationForListRideOptionsWithCompletion?(intent: INListRideOptionsIntent, completion: (p1: INPlacemarkResolutionResult) => void): void;

	resolvePickupLocationForListRideOptionsWithCompletion?(intent: INListRideOptionsIntent, completion: (p1: INPlacemarkResolutionResult) => void): void;
}
export var INListRideOptionsIntentHandling: {

	prototype: INListRideOptionsIntentHandling;
};

/**
 * @since 10.0
 */
export var INListRideOptionsIntentIdentifier: string;

/**
 * @since 10.0
 */
export class INListRideOptionsIntentResponse extends INIntentResponse {

	readonly code: INListRideOptionsIntentResponseCode;

	expirationDate: Date | null;

	paymentMethods: NSArray<INPaymentMethod> | null;

	rideOptions: NSArray<INRideOption> | null;

	constructor(o: { code: INListRideOptionsIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INListRideOptionsIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INListRideOptionsIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INListRideOptionsIntentResponse {
	/** The initializer token objects INListRideOptionsIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INListRideOptionsIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum INListRideOptionsIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureRequiringAppLaunchMustVerifyCredentials = 6,

	FailureRequiringAppLaunchNoServiceInArea = 7,

	FailureRequiringAppLaunchServiceTemporarilyUnavailable = 8,

	FailureRequiringAppLaunchPreviousRideNeedsCompletion = 9,

	FailurePreviousRideNeedsFeedback = 10
}

/**
 * @since 12.0
 */
export class INLocationRelevanceProvider extends INRelevanceProvider {

	readonly region: CLRegion;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { region: CLRegion; });

	constructor(args: interop.Args<{}, INLocationRelevanceProvider.Initializers>);

	initWithRegion(region: CLRegion): this;
}

export namespace INLocationRelevanceProvider {
	/** The initializer token objects INLocationRelevanceProvider answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { region: CLRegion; };
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export const enum INLocationSearchType {

	Unknown = 0,

	ByLocationTrigger = 1
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INLocationSearchTypeResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INLocationSearchTypeResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithLocationSearchTypeToConfirm(locationSearchTypeToConfirm: INLocationSearchType): INLocationSearchTypeResolutionResult;

	static needsValue(): INLocationSearchTypeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INLocationSearchTypeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedLocationSearchType(resolvedLocationSearchType: INLocationSearchType): INLocationSearchTypeResolutionResult;

	static unsupported(): INLocationSearchTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INLocationSearchTypeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INLocationSearchTypeResolutionResult {
	/** The initializer token objects INLocationSearchTypeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class INLodgingReservation extends INReservation implements NSCopying, NSSecureCoding {

	readonly lodgingBusinessLocation: CLPlacemark;

	readonly numberOfAdults: number | null;

	readonly numberOfChildren: number | null;

	readonly reservationDuration: INDateComponentsRange;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; lodgingBusinessLocation: CLPlacemark; reservationDuration: INDateComponentsRange; numberOfAdults: number | null; numberOfChildren: number | null; });

	/**
	 * @since 14.0
	 */
	constructor(o: { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; URL: NSURL | null; lodgingBusinessLocation: CLPlacemark; reservationDuration: INDateComponentsRange; numberOfAdults: number | null; numberOfChildren: number | null; });

	constructor(args: interop.Args<{}, INLodgingReservation.Initializers>);

	initWithItemReferenceReservationNumberBookingTimeReservationStatusReservationHolderNameActionsLodgingBusinessLocationReservationDurationNumberOfAdultsNumberOfChildren(itemReference: INSpeakableString, reservationNumber: string | null, bookingTime: Date | null, reservationStatus: INReservationStatus, reservationHolderName: string | null, actions: NSArray<INReservationAction> | INReservationAction[] | null, lodgingBusinessLocation: CLPlacemark, reservationDuration: INDateComponentsRange, numberOfAdults: number | null, numberOfChildren: number | null): this;

	/**
	 * @since 14.0
	 */
	initWithItemReferenceReservationNumberBookingTimeReservationStatusReservationHolderNameActionsURLLodgingBusinessLocationReservationDurationNumberOfAdultsNumberOfChildren(itemReference: INSpeakableString, reservationNumber: string | null, bookingTime: Date | null, reservationStatus: INReservationStatus, reservationHolderName: string | null, actions: NSArray<INReservationAction> | INReservationAction[] | null, URL: NSURL | null, lodgingBusinessLocation: CLPlacemark, reservationDuration: INDateComponentsRange, numberOfAdults: number | null, numberOfChildren: number | null): this;
}

export namespace INLodgingReservation {
	/** The initializer token objects INLodgingReservation answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; lodgingBusinessLocation: CLPlacemark; reservationDuration: INDateComponentsRange; numberOfAdults: number | null; numberOfChildren: number | null; } | { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; URL: NSURL | null; lodgingBusinessLocation: CLPlacemark; reservationDuration: INDateComponentsRange; numberOfAdults: number | null; numberOfChildren: number | null; };
}

/**
 * @since 13.0
 */
export class INMassResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INMassResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithMassToConfirm(massToConfirm: NSMeasurement<NSUnitMass> | null): INMassResolutionResult;

	static disambiguationWithMassToDisambiguate(massToDisambiguate: NSArray<NSMeasurement<NSUnitMass>> | NSMeasurement<NSUnitMass>[]): INMassResolutionResult;

	static needsValue(): INMassResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INMassResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedMass(resolvedMass: NSMeasurement<NSUnitMass>): INMassResolutionResult;

	static unsupported(): INMassResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INMassResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INMassResolutionResult {
	/** The initializer token objects INMassResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export const enum INMediaAffinityType {

	Unknown = 0,

	Like = 1,

	Dislike = 2
}

/**
 * @since 13.0
 */
export class INMediaAffinityTypeResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INMediaAffinityTypeResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithMediaAffinityTypeToConfirm(mediaAffinityTypeToConfirm: INMediaAffinityType): INMediaAffinityTypeResolutionResult;

	static needsValue(): INMediaAffinityTypeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INMediaAffinityTypeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedMediaAffinityType(resolvedMediaAffinityType: INMediaAffinityType): INMediaAffinityTypeResolutionResult;

	static unsupported(): INMediaAffinityTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INMediaAffinityTypeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INMediaAffinityTypeResolutionResult {
	/** The initializer token objects INMediaAffinityTypeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class INMediaDestination extends NSObject implements NSCopying, NSSecureCoding {

	static libraryDestination(): INMediaDestination;

	static playlistDestinationWithName(playlistName: string): INMediaDestination;

	readonly mediaDestinationType: INMediaDestinationType;

	readonly playlistName: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INMediaDestination.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace INMediaDestination {
	/** The initializer token objects INMediaDestination answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class INMediaDestinationResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INMediaDestinationResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithMediaDestinationToConfirm(mediaDestinationToConfirm: INMediaDestination | null): INMediaDestinationResolutionResult;

	static disambiguationWithMediaDestinationsToDisambiguate(mediaDestinationsToDisambiguate: NSArray<INMediaDestination> | INMediaDestination[]): INMediaDestinationResolutionResult;

	static needsValue(): INMediaDestinationResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INMediaDestinationResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedMediaDestination(resolvedMediaDestination: INMediaDestination): INMediaDestinationResolutionResult;

	static unsupported(): INMediaDestinationResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INMediaDestinationResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INMediaDestinationResolutionResult {
	/** The initializer token objects INMediaDestinationResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export const enum INMediaDestinationType {

	Unknown = 0,

	Library = 1,

	Playlist = 2
}

/**
 * @since 12.0
 */
export class INMediaItem extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 13.0
	 */
	readonly artist: string | null;

	readonly artwork: INImage | null;

	readonly identifier: string | null;

	readonly title: string | null;

	readonly type: INMediaItemType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { identifier: string | null; title: string | null; type: INMediaItemType; artwork: INImage | null; });

	/**
	 * @since 13.0
	 */
	constructor(o: { identifier: string | null; title: string | null; type: INMediaItemType; artwork: INImage | null; artist: string | null; });

	constructor(args: interop.Args<{}, INMediaItem.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithIdentifierTitleTypeArtwork(identifier: string | null, title: string | null, type: INMediaItemType, artwork: INImage | null): this;

	/**
	 * @since 13.0
	 */
	initWithIdentifierTitleTypeArtworkArtist(identifier: string | null, title: string | null, type: INMediaItemType, artwork: INImage | null, artist: string | null): this;
}

export namespace INMediaItem {
	/** The initializer token objects INMediaItem answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { identifier: string | null; title: string | null; type: INMediaItemType; artwork: INImage | null; } | { identifier: string | null; title: string | null; type: INMediaItemType; artwork: INImage | null; artist: string | null; };
}

/**
 * @since 12.0
 */
export class INMediaItemResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithMediaItemToConfirm(mediaItemToConfirm: INMediaItem | null): INMediaItemResolutionResult;

	static disambiguationWithMediaItemsToDisambiguate(mediaItemsToDisambiguate: NSArray<INMediaItem> | INMediaItem[]): INMediaItemResolutionResult;

	static needsValue(): INMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedMediaItem(resolvedMediaItem: INMediaItem): INMediaItemResolutionResult;

	static successesWithResolvedMediaItems(resolvedMediaItems: NSArray<INMediaItem> | INMediaItem[]): NSArray<INMediaItemResolutionResult>;

	static unsupported(): INMediaItemResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INMediaItemResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INMediaItemResolutionResult {
	/** The initializer token objects INMediaItemResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 12.0
 */
export const enum INMediaItemType {

	Unknown = 0,

	Song = 1,

	Album = 2,

	Artist = 3,

	Genre = 4,

	Playlist = 5,

	PodcastShow = 6,

	PodcastEpisode = 7,

	PodcastPlaylist = 8,

	MusicStation = 9,

	AudioBook = 10,

	Movie = 11,

	TVShow = 12,

	TVShowEpisode = 13,

	MusicVideo = 14,

	PodcastStation = 15,

	RadioStation = 16,

	Station = 17,

	Music = 18,

	AlgorithmicRadioStation = 19,

	News = 20
}

/**
 * @since 13.0
 */
export const enum INMediaReference {

	Unknown = 0,

	CurrentlyPlaying = 1,

	My = 2
}

/**
 * @since 13.0
 */
export class INMediaSearch extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 13.0
	 * @deprecated 13.0
	 */
	readonly activityNames: NSArray<string> | null;

	readonly albumName: string | null;

	readonly artistName: string | null;

	readonly genreNames: NSArray<string> | null;

	readonly mediaIdentifier: string | null;

	readonly mediaName: string | null;

	readonly mediaType: INMediaItemType;

	readonly moodNames: NSArray<string> | null;

	readonly reference: INMediaReference;

	readonly releaseDate: INDateComponentsRange | null;

	readonly sortOrder: INMediaSortOrder;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { mediaType: INMediaItemType; sortOrder: INMediaSortOrder; mediaName: string | null; artistName: string | null; albumName: string | null; genreNames: NSArray<string> | string[] | null; moodNames: NSArray<string> | string[] | null; releaseDate: INDateComponentsRange | null; reference: INMediaReference; mediaIdentifier: string | null; });

	constructor(args: interop.Args<{}, INMediaSearch.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithMediaTypeSortOrderMediaNameArtistNameAlbumNameGenreNamesMoodNamesReleaseDateReferenceMediaIdentifier(mediaType: INMediaItemType, sortOrder: INMediaSortOrder, mediaName: string | null, artistName: string | null, albumName: string | null, genreNames: NSArray<string> | string[] | null, moodNames: NSArray<string> | string[] | null, releaseDate: INDateComponentsRange | null, reference: INMediaReference, mediaIdentifier: string | null): this;
}

export namespace INMediaSearch {
	/** The initializer token objects INMediaSearch answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { mediaType: INMediaItemType; sortOrder: INMediaSortOrder; mediaName: string | null; artistName: string | null; albumName: string | null; genreNames: NSArray<string> | string[] | null; moodNames: NSArray<string> | string[] | null; releaseDate: INDateComponentsRange | null; reference: INMediaReference; mediaIdentifier: string | null; };
}

/**
 * @since 13.0
 */
export const enum INMediaSortOrder {

	Unknown = 0,

	Newest = 1,

	Oldest = 2,

	Best = 3,

	Worst = 4,

	Popular = 5,

	Unpopular = 6,

	Trending = 7,

	Recommended = 8
}

/**
 * @since 13.0
 */
export class INMediaUserContext extends INUserContext {

	numberOfLibraryItems: number | null;

	subscriptionStatus: INMediaUserContextSubscriptionStatus;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INMediaUserContext.Initializers>);
}

export namespace INMediaUserContext {
	/** The initializer token objects INMediaUserContext answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export const enum INMediaUserContextSubscriptionStatus {

	Unknown = 0,

	NotSubscribed = 1,

	Subscribed = 2
}

/**
 * @since 10.0
 */
export class INMessage extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 17.0
	 */
	readonly attachmentFiles: NSArray<INFile> | null;

	/**
	 * @since 16.0
	 * @deprecated 17.0
	 */
	readonly audioMessageFile: INFile | null;

	readonly content: string | null;

	/**
	 * @since 11.0
	 */
	readonly conversationIdentifier: string | null;

	readonly dateSent: Date | null;

	/**
	 * @since 11.0
	 */
	readonly groupName: INSpeakableString | null;

	readonly identifier: string;

	/**
	 * @since 17.0
	 */
	readonly linkMetadata: INMessageLinkMetadata | null;

	/**
	 * @since 11.0
	 */
	readonly messageType: INMessageType;

	/**
	 * @since 17.0
	 */
	readonly numberOfAttachments: number | null;

	/**
	 * @since 18.0
	 */
	reaction: INMessageReaction | null;

	readonly recipients: NSArray<INPerson> | null;

	readonly sender: INPerson | null;

	/**
	 * @since 13.2
	 */
	readonly serviceName: string | null;

	/**
	 * @since 18.0
	 */
	sticker: INSticker | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { identifier: string; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; });

	constructor(o: { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; groupName: INSpeakableString | null; messageType: INMessageType; });

	/**
	 * @since 13.2
	 */
	constructor(o: { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; groupName: INSpeakableString | null; messageType: INMessageType; serviceName: string | null; });

	/**
	 * @since 17.0
	 */
	constructor(o: { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; groupName: INSpeakableString | null; messageType: INMessageType; serviceName: string | null; attachmentFiles: NSArray<INFile> | INFile[] | null; });

	constructor(o: { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; groupName: INSpeakableString | null; messageType: INMessageType; serviceName: string | null; audioMessageFile: INFile | null; });

	/**
	 * @since 17.0
	 */
	constructor(o: { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; groupName: INSpeakableString | null; serviceName: string | null; linkMetadata: INMessageLinkMetadata | null; });

	/**
	 * @since 17.0
	 */
	constructor(o: { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; groupName: INSpeakableString | null; serviceName: string | null; messageType: INMessageType; numberOfAttachments: number | null; });

	/**
	 * @since 18.0
	 */
	constructor(o: { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; groupName: INSpeakableString | null; serviceName: string | null; messageType: INMessageType; referencedMessage: INMessage | null; reaction: INMessageReaction | null; });

	/**
	 * @since 18.0
	 */
	constructor(o: { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; groupName: INSpeakableString | null; serviceName: string | null; messageType: INMessageType; referencedMessage: INMessage | null; sticker: INSticker | null; reaction: INMessageReaction | null; });

	constructor(o: { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; messageType: INMessageType; });

	constructor(args: interop.Args<{}, INMessage.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithIdentifierContentDateSentSenderRecipients(identifier: string, content: string | null, dateSent: Date | null, sender: INPerson | null, recipients: NSArray<INPerson> | INPerson[] | null): this;

	initWithIdentifierConversationIdentifierContentDateSentSenderRecipientsGroupNameMessageType(identifier: string, conversationIdentifier: string | null, content: string | null, dateSent: Date | null, sender: INPerson | null, recipients: NSArray<INPerson> | INPerson[] | null, groupName: INSpeakableString | null, messageType: INMessageType): this;

	/**
	 * @since 13.2
	 */
	initWithIdentifierConversationIdentifierContentDateSentSenderRecipientsGroupNameMessageTypeServiceName(identifier: string, conversationIdentifier: string | null, content: string | null, dateSent: Date | null, sender: INPerson | null, recipients: NSArray<INPerson> | INPerson[] | null, groupName: INSpeakableString | null, messageType: INMessageType, serviceName: string | null): this;

	/**
	 * @since 17.0
	 */
	initWithIdentifierConversationIdentifierContentDateSentSenderRecipientsGroupNameMessageTypeServiceNameAttachmentFiles(identifier: string, conversationIdentifier: string | null, content: string | null, dateSent: Date | null, sender: INPerson | null, recipients: NSArray<INPerson> | INPerson[] | null, groupName: INSpeakableString | null, messageType: INMessageType, serviceName: string | null, attachmentFiles: NSArray<INFile> | INFile[] | null): this;

	initWithIdentifierConversationIdentifierContentDateSentSenderRecipientsGroupNameMessageTypeServiceNameAudioMessageFile(identifier: string, conversationIdentifier: string | null, content: string | null, dateSent: Date | null, sender: INPerson | null, recipients: NSArray<INPerson> | INPerson[] | null, groupName: INSpeakableString | null, messageType: INMessageType, serviceName: string | null, audioMessageFile: INFile | null): this;

	/**
	 * @since 17.0
	 */
	initWithIdentifierConversationIdentifierContentDateSentSenderRecipientsGroupNameServiceNameLinkMetadata(identifier: string, conversationIdentifier: string | null, content: string | null, dateSent: Date | null, sender: INPerson | null, recipients: NSArray<INPerson> | INPerson[] | null, groupName: INSpeakableString | null, serviceName: string | null, linkMetadata: INMessageLinkMetadata | null): this;

	/**
	 * @since 17.0
	 */
	initWithIdentifierConversationIdentifierContentDateSentSenderRecipientsGroupNameServiceNameMessageTypeNumberOfAttachments(identifier: string, conversationIdentifier: string | null, content: string | null, dateSent: Date | null, sender: INPerson | null, recipients: NSArray<INPerson> | INPerson[] | null, groupName: INSpeakableString | null, serviceName: string | null, messageType: INMessageType, numberOfAttachments: number | null): this;

	/**
	 * @since 18.0
	 */
	initWithIdentifierConversationIdentifierContentDateSentSenderRecipientsGroupNameServiceNameMessageTypeReferencedMessageReaction(identifier: string, conversationIdentifier: string | null, content: string | null, dateSent: Date | null, sender: INPerson | null, recipients: NSArray<INPerson> | INPerson[] | null, groupName: INSpeakableString | null, serviceName: string | null, messageType: INMessageType, referencedMessage: INMessage | null, reaction: INMessageReaction | null): this;

	/**
	 * @since 18.0
	 */
	initWithIdentifierConversationIdentifierContentDateSentSenderRecipientsGroupNameServiceNameMessageTypeReferencedMessageStickerReaction(identifier: string, conversationIdentifier: string | null, content: string | null, dateSent: Date | null, sender: INPerson | null, recipients: NSArray<INPerson> | INPerson[] | null, groupName: INSpeakableString | null, serviceName: string | null, messageType: INMessageType, referencedMessage: INMessage | null, sticker: INSticker | null, reaction: INMessageReaction | null): this;

	initWithIdentifierConversationIdentifierContentDateSentSenderRecipientsMessageType(identifier: string, conversationIdentifier: string | null, content: string | null, dateSent: Date | null, sender: INPerson | null, recipients: NSArray<INPerson> | INPerson[] | null, messageType: INMessageType): this;
}

export namespace INMessage {
	/** The initializer token objects INMessage answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { identifier: string; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; } | { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; groupName: INSpeakableString | null; messageType: INMessageType; } | { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; groupName: INSpeakableString | null; messageType: INMessageType; serviceName: string | null; } | { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; groupName: INSpeakableString | null; messageType: INMessageType; serviceName: string | null; attachmentFiles: NSArray<INFile> | INFile[] | null; } | { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; groupName: INSpeakableString | null; messageType: INMessageType; serviceName: string | null; audioMessageFile: INFile | null; } | { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; groupName: INSpeakableString | null; serviceName: string | null; linkMetadata: INMessageLinkMetadata | null; } | { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; groupName: INSpeakableString | null; serviceName: string | null; messageType: INMessageType; numberOfAttachments: number | null; } | { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; groupName: INSpeakableString | null; serviceName: string | null; messageType: INMessageType; referencedMessage: INMessage | null; reaction: INMessageReaction | null; } | { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; groupName: INSpeakableString | null; serviceName: string | null; messageType: INMessageType; referencedMessage: INMessage | null; sticker: INSticker | null; reaction: INMessageReaction | null; } | { identifier: string; conversationIdentifier: string | null; content: string | null; dateSent: Date | null; sender: INPerson | null; recipients: NSArray<INPerson> | INPerson[] | null; messageType: INMessageType; };
}

/**
 * @since 10.0
 */
export const enum INMessageAttribute {

	Unknown = 0,

	Read = 1,

	Unread = 2,

	Flagged = 3,

	Unflagged = 4,

	Played = 5
}

/**
 * @since 10.0
 */
export const enum INMessageAttributeOptions {

	Read = 1,

	Unread = 2,

	Flagged = 4,

	Unflagged = 8,

	Played = 16
}

/**
 * @since 10.0
 */
export class INMessageAttributeOptionsResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INMessageAttributeOptionsResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithMessageAttributeOptionsToConfirm(messageAttributeOptionsToConfirm: INMessageAttributeOptions): INMessageAttributeOptionsResolutionResult;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static confirmationRequiredWithValueToConfirm(valueToConfirm: INMessageAttributeOptions): INMessageAttributeOptionsResolutionResult;

	static needsValue(): INMessageAttributeOptionsResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INMessageAttributeOptionsResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedMessageAttributeOptions(resolvedMessageAttributeOptions: INMessageAttributeOptions): INMessageAttributeOptionsResolutionResult;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static successWithResolvedValue(resolvedValue: INMessageAttributeOptions): INMessageAttributeOptionsResolutionResult;

	static unsupported(): INMessageAttributeOptionsResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INMessageAttributeOptionsResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INMessageAttributeOptionsResolutionResult {
	/** The initializer token objects INMessageAttributeOptionsResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class INMessageAttributeResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INMessageAttributeResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithMessageAttributeToConfirm(messageAttributeToConfirm: INMessageAttribute): INMessageAttributeResolutionResult;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static confirmationRequiredWithValueToConfirm(valueToConfirm: INMessageAttribute): INMessageAttributeResolutionResult;

	static needsValue(): INMessageAttributeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INMessageAttributeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedMessageAttribute(resolvedMessageAttribute: INMessageAttribute): INMessageAttributeResolutionResult;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static successWithResolvedValue(resolvedValue: INMessageAttribute): INMessageAttributeResolutionResult;

	static unsupported(): INMessageAttributeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INMessageAttributeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INMessageAttributeResolutionResult {
	/** The initializer token objects INMessageAttributeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class INMessageLinkMetadata extends NSObject implements NSCopying, NSSecureCoding {

	linkURL: NSURL | null;

	openGraphType: string | null;

	siteName: string | null;

	summary: string | null;

	title: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { siteName: string | null; summary: string | null; title: string | null; openGraphType: string | null; linkURL: NSURL | null; });

	constructor(args: interop.Args<{}, INMessageLinkMetadata.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSiteNameSummaryTitleOpenGraphTypeLinkURL(siteName: string | null, summary: string | null, title: string | null, openGraphType: string | null, linkURL: NSURL | null): this;
}

export namespace INMessageLinkMetadata {
	/** The initializer token objects INMessageLinkMetadata answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { siteName: string | null; summary: string | null; title: string | null; openGraphType: string | null; linkURL: NSURL | null; };
}

/**
 * @since 18.0
 */
export class INMessageReaction extends NSObject implements NSCopying, NSSecureCoding {

	readonly emoji: string | null;

	readonly reactionDescription: string | null;

	readonly reactionType: INMessageReactionType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { reactionType: INMessageReactionType; reactionDescription: string | null; emoji: string | null; });

	constructor(args: interop.Args<{}, INMessageReaction.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithReactionTypeReactionDescriptionEmoji(reactionType: INMessageReactionType, reactionDescription: string | null, emoji: string | null): this;
}

export namespace INMessageReaction {
	/** The initializer token objects INMessageReaction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { reactionType: INMessageReactionType; reactionDescription: string | null; emoji: string | null; };
}

/**
 * @since 18.0
 */
export const enum INMessageReactionType {

	Unknown = 0,

	Emoji = 1,

	Generic = 2
}

/**
 * @since 11.0
 */
export const enum INMessageType {

	Unspecified = 0,

	Text = 1,

	Audio = 2,

	DigitalTouch = 3,

	Handwriting = 4,

	Sticker = 5,

	TapbackLiked = 6,

	TapbackDisliked = 7,

	TapbackEmphasized = 8,

	TapbackLoved = 9,

	TapbackQuestioned = 10,

	TapbackLaughed = 11,

	MediaCalendar = 12,

	MediaLocation = 13,

	MediaAddressCard = 14,

	MediaImage = 15,

	MediaVideo = 16,

	MediaPass = 17,

	MediaAudio = 18,

	PaymentSent = 19,

	PaymentRequest = 20,

	PaymentNote = 21,

	Animoji = 22,

	ActivitySnippet = 23,

	File = 24,

	Link = 25,

	Reaction = 26,

	MediaAnimatedImage = 27,

	ThirdPartyAttachment = 28
}

/**
 * @since 10.0
 * @deprecated 13.0
 */
export interface INMessagesDomainHandling extends INSearchForMessagesIntentHandling, INSendMessageIntentHandling, INSetMessageAttributeIntentHandling {
}
export var INMessagesDomainHandling: {

	prototype: INMessagesDomainHandling;
};

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INNote extends NSObject implements NSCopying, NSSecureCoding {

	readonly contents: NSArray<INNoteContent>;

	readonly createdDateComponents: NSDateComponents | null;

	readonly groupName: INSpeakableString | null;

	readonly identifier: string | null;

	readonly modifiedDateComponents: NSDateComponents | null;

	readonly title: INSpeakableString;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { title: INSpeakableString; contents: NSArray<INNoteContent> | INNoteContent[]; groupName: INSpeakableString | null; createdDateComponents: NSDateComponents | null; modifiedDateComponents: NSDateComponents | null; identifier: string | null; });

	constructor(args: interop.Args<{}, INNote.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTitleContentsGroupNameCreatedDateComponentsModifiedDateComponentsIdentifier(title: INSpeakableString, contents: NSArray<INNoteContent> | INNoteContent[], groupName: INSpeakableString | null, createdDateComponents: NSDateComponents | null, modifiedDateComponents: NSDateComponents | null, identifier: string | null): this;
}

export namespace INNote {
	/** The initializer token objects INNote answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { title: INSpeakableString; contents: NSArray<INNoteContent> | INNoteContent[]; groupName: INSpeakableString | null; createdDateComponents: NSDateComponents | null; modifiedDateComponents: NSDateComponents | null; identifier: string | null; };
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INNoteContent extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INNoteContent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace INNoteContent {
	/** The initializer token objects INNoteContent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INNoteContentResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INNoteContentResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithNoteContentToConfirm(noteContentToConfirm: INNoteContent | null): INNoteContentResolutionResult;

	static disambiguationWithNoteContentsToDisambiguate(noteContentsToDisambiguate: NSArray<INNoteContent> | INNoteContent[]): INNoteContentResolutionResult;

	static needsValue(): INNoteContentResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INNoteContentResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedNoteContent(resolvedNoteContent: INNoteContent): INNoteContentResolutionResult;

	static unsupported(): INNoteContentResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INNoteContentResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INNoteContentResolutionResult {
	/** The initializer token objects INNoteContentResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 * @deprecated 12.0
 */
export const enum INNoteContentType {

	Unknown = 0,

	Text = 1,

	Image = 2
}

/**
 * @since 11.0
 * @deprecated 13.0
 */
export class INNoteContentTypeResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INNoteContentTypeResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithNoteContentTypeToConfirm(noteContentTypeToConfirm: INNoteContentType): INNoteContentTypeResolutionResult;

	static needsValue(): INNoteContentTypeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INNoteContentTypeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedNoteContentType(resolvedNoteContentType: INNoteContentType): INNoteContentTypeResolutionResult;

	static unsupported(): INNoteContentTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INNoteContentTypeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INNoteContentTypeResolutionResult {
	/** The initializer token objects INNoteContentTypeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INNoteResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INNoteResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithNoteToConfirm(noteToConfirm: INNote | null): INNoteResolutionResult;

	static disambiguationWithNotesToDisambiguate(notesToDisambiguate: NSArray<INNote> | INNote[]): INNoteResolutionResult;

	static needsValue(): INNoteResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INNoteResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedNote(resolvedNote: INNote): INNoteResolutionResult;

	static unsupported(): INNoteResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INNoteResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INNoteResolutionResult {
	/** The initializer token objects INNoteResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 * @deprecated 13.0
 */
export interface INNotebookDomainHandling extends INAddTasksIntentHandling, INAppendToNoteIntentHandling, INCreateNoteIntentHandling, INCreateTaskListIntentHandling, INSearchForNotebookItemsIntentHandling, INSetTaskAttributeIntentHandling {
}
export var INNotebookDomainHandling: {

	prototype: INNotebookDomainHandling;
};

/**
 * @since 11.0
 * @deprecated 27.0
 */
export const enum INNotebookItemType {

	Unknown = 0,

	Note = 1,

	TaskList = 2,

	Task = 3
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INNotebookItemTypeResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INNotebookItemTypeResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithNotebookItemTypeToConfirm(notebookItemTypeToConfirm: INNotebookItemType): INNotebookItemTypeResolutionResult;

	static disambiguationWithNotebookItemTypesToDisambiguate(notebookItemTypesToDisambiguate: NSArray<number> | number[]): INNotebookItemTypeResolutionResult;

	static needsValue(): INNotebookItemTypeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INNotebookItemTypeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedNotebookItemType(resolvedNotebookItemType: INNotebookItemType): INNotebookItemTypeResolutionResult;

	static unsupported(): INNotebookItemTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INNotebookItemTypeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INNotebookItemTypeResolutionResult {
	/** The initializer token objects INNotebookItemTypeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 12.0
 */
export class INObject extends NSObject implements INSpeakable, NSCopying, NSSecureCoding {

	/**
	 * @since 13.0
	 */
	alternativeSpeakableMatches: NSArray<INSpeakableString> | null;

	/**
	 * @since 14.0
	 */
	displayImage: INImage | null;

	readonly displayString: string;

	/**
	 * @since 14.0
	 */
	subtitleString: string | null;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	readonly identifier: string | null; // inherited from INSpeakable

	readonly pronunciationHint: string | null; // inherited from INSpeakable

	readonly spokenPhrase: string; // inherited from INSpeakable

	readonly vocabularyIdentifier: string | null; // inherited from INSpeakable

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { identifier: string | null; displayString: string; });

	constructor(o: { identifier: string | null; displayString: string; pronunciationHint: string | null; });

	/**
	 * @since 14.0
	 */
	constructor(o: { identifier: string | null; displayString: string; pronunciationHint: string | null; subtitleString: string | null; displayImage: INImage | null; });

	/**
	 * @since 14.0
	 */
	constructor(o: { identifier: string | null; displayString: string; subtitleString: string | null; displayImage: INImage | null; });

	constructor(args: interop.Args<{}, INObject.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithIdentifierDisplayString(identifier: string | null, displayString: string): this;

	initWithIdentifierDisplayStringPronunciationHint(identifier: string | null, displayString: string, pronunciationHint: string | null): this;

	/**
	 * @since 14.0
	 */
	initWithIdentifierDisplayStringPronunciationHintSubtitleStringDisplayImage(identifier: string | null, displayString: string, pronunciationHint: string | null, subtitleString: string | null, displayImage: INImage | null): this;

	/**
	 * @since 14.0
	 */
	initWithIdentifierDisplayStringSubtitleStringDisplayImage(identifier: string | null, displayString: string, subtitleString: string | null, displayImage: INImage | null): this;
}

export namespace INObject {
	/** The initializer token objects INObject answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { identifier: string | null; displayString: string; } | { identifier: string | null; displayString: string; pronunciationHint: string | null; } | { identifier: string | null; displayString: string; pronunciationHint: string | null; subtitleString: string | null; displayImage: INImage | null; } | { identifier: string | null; displayString: string; subtitleString: string | null; displayImage: INImage | null; };
}

/**
 * @since 14.0
 */
export class INObjectCollection<ObjectType> extends NSObject implements NSCopying, NSSecureCoding {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ObjectType>(): INObjectCollection<ObjectType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ObjectType>(): INObjectCollection<ObjectType>; // inherited from NSObject

	readonly allItems: NSArray<any>;

	readonly sections: NSArray<INObjectSection<any>>;

	usesIndexedCollation: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { items: NSArray<any> | any[]; });

	constructor(o: { sections: NSArray<INObjectSection<any>> | INObjectSection<any>[]; });

	constructor(args: interop.Args<{}, INObjectCollection.Initializers<ObjectType>>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithItems(items: NSArray<any> | any[]): this;

	initWithSections(sections: NSArray<INObjectSection<any>> | INObjectSection<any>[]): this;
}

export namespace INObjectCollection {
	/** The initializer token objects INObjectCollection answers to, for [interop.initializer.args]. */
	type Initializers<ObjectType> = { coder: NSCoder; } | { items: NSArray<any> | any[]; } | { sections: NSArray<INObjectSection<any>> | INObjectSection<any>[]; };
}

/**
 * @since 13.0
 */
export class INObjectResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INObjectResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithObjectToConfirm(objectToConfirm: INObject | null): INObjectResolutionResult;

	static disambiguationWithObjectsToDisambiguate(objectsToDisambiguate: NSArray<INObject> | INObject[]): INObjectResolutionResult;

	static needsValue(): INObjectResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INObjectResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedObject(resolvedObject: INObject): INObjectResolutionResult;

	static unsupported(): INObjectResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INObjectResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INObjectResolutionResult {
	/** The initializer token objects INObjectResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export class INObjectSection<ObjectType> extends NSObject implements NSCopying, NSSecureCoding {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ObjectType>(): INObjectSection<ObjectType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ObjectType>(): INObjectSection<ObjectType>; // inherited from NSObject

	readonly items: NSArray<any>;

	readonly title: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { title: string | null; items: NSArray<any> | any[]; });

	constructor(args: interop.Args<{}, INObjectSection.Initializers<ObjectType>>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTitleItems(title: string | null, items: NSArray<any> | any[]): this;
}

export namespace INObjectSection {
	/** The initializer token objects INObjectSection answers to, for [interop.initializer.args]. */
	type Initializers<ObjectType> = { coder: NSCoder; } | { title: string | null; items: NSArray<any> | any[]; };
}

/**
 * @since 14.0
 */
export const enum INOutgoingMessageType {

	Unknown = 0,

	OutgoingMessageText = 1,

	OutgoingMessageAudio = 2
}

/**
 * @since 14.0
 */
export class INOutgoingMessageTypeResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INOutgoingMessageTypeResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithOutgoingMessageTypeToConfirm(outgoingMessageTypeToConfirm: INOutgoingMessageType): INOutgoingMessageTypeResolutionResult;

	static needsValue(): INOutgoingMessageTypeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INOutgoingMessageTypeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedOutgoingMessageType(resolvedOutgoingMessageType: INOutgoingMessageType): INOutgoingMessageTypeResolutionResult;

	static unsupported(): INOutgoingMessageTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INOutgoingMessageTypeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INOutgoingMessageTypeResolutionResult {
	/** The initializer token objects INOutgoingMessageTypeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export class INParameter extends NSObject implements NSCopying, NSSecureCoding {

	static parameterForClassKeyPath(aClass: typeof NSObject, keyPath: string): INParameter;

	readonly parameterClass: typeof NSObject;

	readonly parameterKeyPath: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INParameter.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	indexForSubKeyPath(subKeyPath: string): number;

	initWithCoder(coder: NSCoder): this;

	isEqualToParameter(parameter: INParameter): boolean;

	setIndexForSubKeyPath(index: number, subKeyPath: string): void;
}

export namespace INParameter {
	/** The initializer token objects INParameter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class INPauseWorkoutIntent extends INIntent {

	readonly workoutName: INSpeakableString | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { workoutName: INSpeakableString | null; });

	constructor(args: interop.Args<{}, INPauseWorkoutIntent.Initializers>);

	initWithWorkoutName(workoutName: INSpeakableString | null): this;
}

export namespace INPauseWorkoutIntent {
	/** The initializer token objects INPauseWorkoutIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { workoutName: INSpeakableString | null; };
}

/**
 * @since 10.0
 */
export interface INPauseWorkoutIntentHandling extends NSObjectProtocol {

	confirmPauseWorkoutCompletion?(intent: INPauseWorkoutIntent, completion: (p1: INPauseWorkoutIntentResponse) => void): void;

	handlePauseWorkoutCompletion(intent: INPauseWorkoutIntent, completion: (p1: INPauseWorkoutIntentResponse) => void): void;

	resolveWorkoutNameForPauseWorkoutWithCompletion?(intent: INPauseWorkoutIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;
}
export var INPauseWorkoutIntentHandling: {

	prototype: INPauseWorkoutIntentHandling;
};

/**
 * @since 10.0
 */
export var INPauseWorkoutIntentIdentifier: string;

/**
 * @since 10.0
 */
export class INPauseWorkoutIntentResponse extends INIntentResponse {

	readonly code: INPauseWorkoutIntentResponseCode;

	constructor(o: { code: INPauseWorkoutIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INPauseWorkoutIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INPauseWorkoutIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INPauseWorkoutIntentResponse {
	/** The initializer token objects INPauseWorkoutIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INPauseWorkoutIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum INPauseWorkoutIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	ContinueInApp = 2,

	Failure = 3,

	FailureRequiringAppLaunch = 4,

	FailureNoMatchingWorkout = 5,

	HandleInApp = 6,

	Success = 7
}

/**
 * @since 10.3
 * @deprecated 15.0
 */
export class INPayBillIntent extends INIntent {

	readonly billPayee: INBillPayee | null;

	readonly billType: INBillType;

	readonly dueDate: INDateComponentsRange | null;

	readonly fromAccount: INPaymentAccount | null;

	readonly transactionAmount: INPaymentAmount | null;

	readonly transactionNote: string | null;

	readonly transactionScheduledDate: INDateComponentsRange | null;

	constructor(); // inherited from NSObject

	constructor(o: { billPayee: INBillPayee | null; fromAccount: INPaymentAccount | null; transactionAmount: INPaymentAmount | null; transactionScheduledDate: INDateComponentsRange | null; transactionNote: string | null; billType: INBillType; dueDate: INDateComponentsRange | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INPayBillIntent.Initializers>);

	initWithBillPayeeFromAccountTransactionAmountTransactionScheduledDateTransactionNoteBillTypeDueDate(billPayee: INBillPayee | null, fromAccount: INPaymentAccount | null, transactionAmount: INPaymentAmount | null, transactionScheduledDate: INDateComponentsRange | null, transactionNote: string | null, billType: INBillType, dueDate: INDateComponentsRange | null): this;
}

export namespace INPayBillIntent {
	/** The initializer token objects INPayBillIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { billPayee: INBillPayee | null; fromAccount: INPaymentAccount | null; transactionAmount: INPaymentAmount | null; transactionScheduledDate: INDateComponentsRange | null; transactionNote: string | null; billType: INBillType; dueDate: INDateComponentsRange | null; } | { coder: NSCoder; };
}

/**
 * @since 10.3
 * @deprecated 15.0
 */
export interface INPayBillIntentHandling extends NSObjectProtocol {

	confirmPayBillCompletion?(intent: INPayBillIntent, completion: (p1: INPayBillIntentResponse) => void): void;

	handlePayBillCompletion(intent: INPayBillIntent, completion: (p1: INPayBillIntentResponse) => void): void;

	resolveBillPayeeForPayBillWithCompletion?(intent: INPayBillIntent, completion: (p1: INBillPayeeResolutionResult) => void): void;

	resolveBillTypeForPayBillWithCompletion?(intent: INPayBillIntent, completion: (p1: INBillTypeResolutionResult) => void): void;

	resolveDueDateForPayBillWithCompletion?(intent: INPayBillIntent, completion: (p1: INDateComponentsRangeResolutionResult) => void): void;

	resolveFromAccountForPayBillWithCompletion?(intent: INPayBillIntent, completion: (p1: INPaymentAccountResolutionResult) => void): void;

	resolveTransactionAmountForPayBillWithCompletion?(intent: INPayBillIntent, completion: (p1: INPaymentAmountResolutionResult) => void): void;

	resolveTransactionNoteForPayBillWithCompletion?(intent: INPayBillIntent, completion: (p1: INStringResolutionResult) => void): void;

	resolveTransactionScheduledDateForPayBillWithCompletion?(intent: INPayBillIntent, completion: (p1: INDateComponentsRangeResolutionResult) => void): void;
}
export var INPayBillIntentHandling: {

	prototype: INPayBillIntentHandling;
};

/**
 * @since 10.3
 * @deprecated 15.0
 */
export class INPayBillIntentResponse extends INIntentResponse {

	billDetails: INBillDetails | null;

	readonly code: INPayBillIntentResponseCode;

	fromAccount: INPaymentAccount | null;

	transactionAmount: INPaymentAmount | null;

	transactionNote: string | null;

	transactionScheduledDate: INDateComponentsRange | null;

	constructor(o: { code: INPayBillIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INPayBillIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INPayBillIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INPayBillIntentResponse {
	/** The initializer token objects INPayBillIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INPayBillIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.3
 * @deprecated 15.0
 */
export const enum INPayBillIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureCredentialsUnverified = 6,

	FailureInsufficientFunds = 7
}

/**
 * @since 10.3
 */
export class INPaymentAccount extends NSObject implements NSCopying, NSSecureCoding {

	readonly accountNumber: string | null;

	readonly accountType: INAccountType;

	/**
	 * @since 11.0
	 */
	readonly balance: INBalanceAmount | null;

	readonly nickname: INSpeakableString | null;

	readonly organizationName: INSpeakableString | null;

	/**
	 * @since 11.0
	 */
	readonly secondaryBalance: INBalanceAmount | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.3
	 * @deprecated 11.0
	 */
	constructor(o: { nickname: INSpeakableString; number: string | null; accountType: INAccountType; organizationName: INSpeakableString | null; });

	/**
	 * @since 11.0
	 */
	constructor(o: { nickname: INSpeakableString; number: string | null; accountType: INAccountType; organizationName: INSpeakableString | null; balance: INBalanceAmount | null; secondaryBalance: INBalanceAmount | null; });

	constructor(args: interop.Args<{}, INPaymentAccount.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 10.3
	 * @deprecated 11.0
	 */
	initWithNicknameNumberAccountTypeOrganizationName(nickname: INSpeakableString, number: string | null, accountType: INAccountType, organizationName: INSpeakableString | null): this;

	/**
	 * @since 11.0
	 */
	initWithNicknameNumberAccountTypeOrganizationNameBalanceSecondaryBalance(nickname: INSpeakableString, number: string | null, accountType: INAccountType, organizationName: INSpeakableString | null, balance: INBalanceAmount | null, secondaryBalance: INBalanceAmount | null): this;
}

export namespace INPaymentAccount {
	/** The initializer token objects INPaymentAccount answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { nickname: INSpeakableString; number: string | null; accountType: INAccountType; organizationName: INSpeakableString | null; } | { nickname: INSpeakableString; number: string | null; accountType: INAccountType; organizationName: INSpeakableString | null; balance: INBalanceAmount | null; secondaryBalance: INBalanceAmount | null; };
}

/**
 * @since 10.3
 */
export class INPaymentAccountResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INPaymentAccountResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithPaymentAccountToConfirm(paymentAccountToConfirm: INPaymentAccount | null): INPaymentAccountResolutionResult;

	static disambiguationWithPaymentAccountsToDisambiguate(paymentAccountsToDisambiguate: NSArray<INPaymentAccount> | INPaymentAccount[]): INPaymentAccountResolutionResult;

	static needsValue(): INPaymentAccountResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INPaymentAccountResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedPaymentAccount(resolvedPaymentAccount: INPaymentAccount): INPaymentAccountResolutionResult;

	static unsupported(): INPaymentAccountResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INPaymentAccountResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INPaymentAccountResolutionResult {
	/** The initializer token objects INPaymentAccountResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.3
 */
export class INPaymentAmount extends NSObject implements NSCopying, NSSecureCoding {

	readonly amount: INCurrencyAmount | null;

	readonly amountType: INAmountType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { amountType: INAmountType; amount: INCurrencyAmount; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INPaymentAmount.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithAmountTypeAmount(amountType: INAmountType, amount: INCurrencyAmount): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace INPaymentAmount {
	/** The initializer token objects INPaymentAmount answers to, for [interop.initializer.args]. */
	type Initializers = { amountType: INAmountType; amount: INCurrencyAmount; } | { coder: NSCoder; };
}

/**
 * @since 10.3
 */
export class INPaymentAmountResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INPaymentAmountResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithPaymentAmountToConfirm(paymentAmountToConfirm: INPaymentAmount | null): INPaymentAmountResolutionResult;

	static disambiguationWithPaymentAmountsToDisambiguate(paymentAmountsToDisambiguate: NSArray<INPaymentAmount> | INPaymentAmount[]): INPaymentAmountResolutionResult;

	static needsValue(): INPaymentAmountResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INPaymentAmountResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedPaymentAmount(resolvedPaymentAmount: INPaymentAmount): INPaymentAmountResolutionResult;

	static unsupported(): INPaymentAmountResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INPaymentAmountResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INPaymentAmountResolutionResult {
	/** The initializer token objects INPaymentAmountResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class INPaymentMethod extends NSObject implements NSCopying, NSSecureCoding {

	static applePayPaymentMethod(): INPaymentMethod;

	readonly icon: INImage | null;

	readonly identificationHint: string | null;

	readonly name: string | null;

	readonly type: INPaymentMethodType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { type: INPaymentMethodType; name: string | null; identificationHint: string | null; icon: INImage | null; });

	constructor(args: interop.Args<{}, INPaymentMethod.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTypeNameIdentificationHintIcon(type: INPaymentMethodType, name: string | null, identificationHint: string | null, icon: INImage | null): this;
}

export namespace INPaymentMethod {
	/** The initializer token objects INPaymentMethod answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { type: INPaymentMethodType; name: string | null; identificationHint: string | null; icon: INImage | null; };
}

/**
 * @since 13.0
 */
export class INPaymentMethodResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INPaymentMethodResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithPaymentMethodToConfirm(paymentMethodToConfirm: INPaymentMethod | null): INPaymentMethodResolutionResult;

	static disambiguationWithPaymentMethodsToDisambiguate(paymentMethodsToDisambiguate: NSArray<INPaymentMethod> | INPaymentMethod[]): INPaymentMethodResolutionResult;

	static needsValue(): INPaymentMethodResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INPaymentMethodResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedPaymentMethod(resolvedPaymentMethod: INPaymentMethod): INPaymentMethodResolutionResult;

	static unsupported(): INPaymentMethodResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INPaymentMethodResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INPaymentMethodResolutionResult {
	/** The initializer token objects INPaymentMethodResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export const enum INPaymentMethodType {

	Unknown = 0,

	Checking = 1,

	Savings = 2,

	Brokerage = 3,

	Debit = 4,

	Credit = 5,

	Prepaid = 6,

	Store = 7,

	ApplePay = 8
}

/**
 * @since 10.0
 */
export class INPaymentRecord extends NSObject implements NSCopying, NSSecureCoding {

	readonly currencyAmount: INCurrencyAmount | null;

	readonly feeAmount: INCurrencyAmount | null;

	readonly note: string | null;

	readonly payee: INPerson | null;

	readonly payer: INPerson | null;

	readonly paymentMethod: INPaymentMethod | null;

	readonly status: INPaymentStatus;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { payee: INPerson | null; payer: INPerson | null; currencyAmount: INCurrencyAmount | null; paymentMethod: INPaymentMethod | null; note: string | null; status: INPaymentStatus; });

	constructor(o: { payee: INPerson | null; payer: INPerson | null; currencyAmount: INCurrencyAmount | null; paymentMethod: INPaymentMethod | null; note: string | null; status: INPaymentStatus; feeAmount: INCurrencyAmount | null; });

	constructor(args: interop.Args<{}, INPaymentRecord.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithPayeePayerCurrencyAmountPaymentMethodNoteStatus(payee: INPerson | null, payer: INPerson | null, currencyAmount: INCurrencyAmount | null, paymentMethod: INPaymentMethod | null, note: string | null, status: INPaymentStatus): this;

	initWithPayeePayerCurrencyAmountPaymentMethodNoteStatusFeeAmount(payee: INPerson | null, payer: INPerson | null, currencyAmount: INCurrencyAmount | null, paymentMethod: INPaymentMethod | null, note: string | null, status: INPaymentStatus, feeAmount: INCurrencyAmount | null): this;
}

export namespace INPaymentRecord {
	/** The initializer token objects INPaymentRecord answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { payee: INPerson | null; payer: INPerson | null; currencyAmount: INCurrencyAmount | null; paymentMethod: INPaymentMethod | null; note: string | null; status: INPaymentStatus; } | { payee: INPerson | null; payer: INPerson | null; currencyAmount: INCurrencyAmount | null; paymentMethod: INPaymentMethod | null; note: string | null; status: INPaymentStatus; feeAmount: INCurrencyAmount | null; };
}

/**
 * @since 10.0
 */
export const enum INPaymentStatus {

	Unknown = 0,

	Pending = 1,

	Completed = 2,

	Canceled = 3,

	Failed = 4,

	Unpaid = 5
}

/**
 * @since 10.0
 */
export class INPaymentStatusResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INPaymentStatusResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithPaymentStatusToConfirm(paymentStatusToConfirm: INPaymentStatus): INPaymentStatusResolutionResult;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static confirmationRequiredWithValueToConfirm(valueToConfirm: INPaymentStatus): INPaymentStatusResolutionResult;

	static needsValue(): INPaymentStatusResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INPaymentStatusResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedPaymentStatus(resolvedPaymentStatus: INPaymentStatus): INPaymentStatusResolutionResult;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static successWithResolvedValue(resolvedValue: INPaymentStatus): INPaymentStatusResolutionResult;

	static unsupported(): INPaymentStatusResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INPaymentStatusResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INPaymentStatusResolutionResult {
	/** The initializer token objects INPaymentStatusResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 * @deprecated 13.0
 */
export interface INPaymentsDomainHandling extends INPayBillIntentHandling, INRequestPaymentIntentHandling, INSearchForAccountsIntentHandling, INSearchForBillsIntentHandling, INSendPaymentIntentHandling, INTransferMoneyIntentHandling {
}
export var INPaymentsDomainHandling: {

	prototype: INPaymentsDomainHandling;
};

/**
 * @since 10.0
 */
export class INPerson extends NSObject implements INSpeakable, NSCopying, NSSecureCoding {

	readonly aliases: NSArray<INPersonHandle> | null;

	readonly contactIdentifier: string | null;

	/**
	 * @since 15.0
	 */
	readonly contactSuggestion: boolean;

	readonly customIdentifier: string | null;

	readonly displayName: string;

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	readonly handle: string | null;

	readonly image: INImage | null;

	/**
	 * @since 11.0
	 */
	readonly isMe: boolean;

	readonly nameComponents: NSPersonNameComponents | null;

	readonly personHandle: INPersonHandle | null;

	/**
	 * @since 10.2
	 */
	readonly relationship: string | null;

	/**
	 * @since 10.3
	 */
	readonly siriMatches: NSArray<INPerson> | null;

	readonly suggestionType: INPersonSuggestionType;

	readonly alternativeSpeakableMatches: NSArray<INSpeakable> | null; // inherited from INSpeakable

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	readonly identifier: string | null; // inherited from INSpeakable

	readonly pronunciationHint: string | null; // inherited from INSpeakable

	readonly spokenPhrase: string; // inherited from INSpeakable

	readonly vocabularyIdentifier: string | null; // inherited from INSpeakable

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	constructor(o: { handle: string; displayName: string | null; contactIdentifier: string | null; });

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	constructor(o: { handle: string; nameComponents: NSPersonNameComponents; contactIdentifier: string | null; });

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	constructor(o: { handle: string; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; });

	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; });

	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; aliases: NSArray<INPersonHandle> | INPersonHandle[] | null; suggestionType: INPersonSuggestionType; });

	/**
	 * @since 15.0
	 */
	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isContactSuggestion: boolean; suggestionType: INPersonSuggestionType; });

	/**
	 * @since 12.0
	 */
	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isMe: boolean; });

	/**
	 * @since 15.0
	 */
	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isMe: boolean; suggestionType: INPersonSuggestionType; });

	/**
	 * @since 14.0
	 */
	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; relationship: string | null; });

	constructor(args: interop.Args<{}, INPerson.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	initWithHandleDisplayNameContactIdentifier(handle: string, displayName: string | null, contactIdentifier: string | null): this;

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	initWithHandleNameComponentsContactIdentifier(handle: string, nameComponents: NSPersonNameComponents, contactIdentifier: string | null): this;

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	initWithHandleNameComponentsDisplayNameImageContactIdentifier(handle: string, nameComponents: NSPersonNameComponents | null, displayName: string | null, image: INImage | null, contactIdentifier: string | null): this;

	initWithPersonHandleNameComponentsDisplayNameImageContactIdentifierCustomIdentifier(personHandle: INPersonHandle, nameComponents: NSPersonNameComponents | null, displayName: string | null, image: INImage | null, contactIdentifier: string | null, customIdentifier: string | null): this;

	initWithPersonHandleNameComponentsDisplayNameImageContactIdentifierCustomIdentifierAliasesSuggestionType(personHandle: INPersonHandle, nameComponents: NSPersonNameComponents | null, displayName: string | null, image: INImage | null, contactIdentifier: string | null, customIdentifier: string | null, aliases: NSArray<INPersonHandle> | INPersonHandle[] | null, suggestionType: INPersonSuggestionType): this;

	/**
	 * @since 15.0
	 */
	initWithPersonHandleNameComponentsDisplayNameImageContactIdentifierCustomIdentifierIsContactSuggestionSuggestionType(personHandle: INPersonHandle, nameComponents: NSPersonNameComponents | null, displayName: string | null, image: INImage | null, contactIdentifier: string | null, customIdentifier: string | null, isContactSuggestion: boolean, suggestionType: INPersonSuggestionType): this;

	/**
	 * @since 12.0
	 */
	initWithPersonHandleNameComponentsDisplayNameImageContactIdentifierCustomIdentifierIsMe(personHandle: INPersonHandle, nameComponents: NSPersonNameComponents | null, displayName: string | null, image: INImage | null, contactIdentifier: string | null, customIdentifier: string | null, isMe: boolean): this;

	/**
	 * @since 15.0
	 */
	initWithPersonHandleNameComponentsDisplayNameImageContactIdentifierCustomIdentifierIsMeSuggestionType(personHandle: INPersonHandle, nameComponents: NSPersonNameComponents | null, displayName: string | null, image: INImage | null, contactIdentifier: string | null, customIdentifier: string | null, isMe: boolean, suggestionType: INPersonSuggestionType): this;

	/**
	 * @since 14.0
	 */
	initWithPersonHandleNameComponentsDisplayNameImageContactIdentifierCustomIdentifierRelationship(personHandle: INPersonHandle, nameComponents: NSPersonNameComponents | null, displayName: string | null, image: INImage | null, contactIdentifier: string | null, customIdentifier: string | null, relationship: string | null): this;
}

export namespace INPerson {
	/** The initializer token objects INPerson answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { handle: string; displayName: string | null; contactIdentifier: string | null; } | { handle: string; nameComponents: NSPersonNameComponents; contactIdentifier: string | null; } | { handle: string; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; aliases: NSArray<INPersonHandle> | INPersonHandle[] | null; suggestionType: INPersonSuggestionType; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isContactSuggestion: boolean; suggestionType: INPersonSuggestionType; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isMe: boolean; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isMe: boolean; suggestionType: INPersonSuggestionType; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; relationship: string | null; };
}

/**
 * @since 10.0
 */
export class INPersonHandle extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 10.2
	 */
	readonly label: string | null;

	readonly type: INPersonHandleType;

	readonly value: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { value: string | null; type: INPersonHandleType; });

	/**
	 * @since 10.2
	 */
	constructor(o: { value: string | null; type: INPersonHandleType; label: string | null; });

	constructor(args: interop.Args<{}, INPersonHandle.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithValueType(value: string | null, type: INPersonHandleType): this;

	/**
	 * @since 10.2
	 */
	initWithValueTypeLabel(value: string | null, type: INPersonHandleType, label: string | null): this;
}

export namespace INPersonHandle {
	/** The initializer token objects INPersonHandle answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { value: string | null; type: INPersonHandleType; } | { value: string | null; type: INPersonHandleType; label: string | null; };
}

/**
 * @since 10.2
 */
export var INPersonHandleLabelHome: string;

/**
 * @since 10.2
 */
export var INPersonHandleLabelHomeFax: string;

/**
 * @since 10.2
 */
export var INPersonHandleLabelMain: string;

/**
 * @since 10.2
 */
export var INPersonHandleLabelMobile: string;

/**
 * @since 10.2
 */
export var INPersonHandleLabelOther: string;

/**
 * @since 10.2
 */
export var INPersonHandleLabelPager: string;

/**
 * @since 14.0
 */
export var INPersonHandleLabelSchool: string;

/**
 * @since 10.2
 */
export var INPersonHandleLabelWork: string;

/**
 * @since 10.2
 */
export var INPersonHandleLabelWorkFax: string;

/**
 * @since 10.2
 */
export var INPersonHandleLabeliPhone: string;

/**
 * @since 10.0
 */
export const enum INPersonHandleType {

	Unknown = 0,

	EmailAddress = 1,

	PhoneNumber = 2
}

/**
 * @since 10.2
 */
export var INPersonRelationshipAssistant: string;

/**
 * @since 10.2
 */
export var INPersonRelationshipBrother: string;

/**
 * @since 10.2
 */
export var INPersonRelationshipChild: string;

/**
 * @since 13.0
 */
export var INPersonRelationshipDaughter: string;

/**
 * @since 10.2
 */
export var INPersonRelationshipFather: string;

/**
 * @since 10.2
 */
export var INPersonRelationshipFriend: string;

/**
 * @since 10.2
 */
export var INPersonRelationshipManager: string;

/**
 * @since 10.2
 */
export var INPersonRelationshipMother: string;

/**
 * @since 10.2
 */
export var INPersonRelationshipParent: string;

/**
 * @since 10.2
 */
export var INPersonRelationshipPartner: string;

/**
 * @since 10.2
 */
export var INPersonRelationshipSister: string;

/**
 * @since 13.0
 */
export var INPersonRelationshipSon: string;

/**
 * @since 10.2
 */
export var INPersonRelationshipSpouse: string;

/**
 * @since 10.0
 */
export class INPersonResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INPersonResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithPersonToConfirm(personToConfirm: INPerson | null): INPersonResolutionResult;

	static disambiguationWithPeopleToDisambiguate(peopleToDisambiguate: NSArray<INPerson> | INPerson[]): INPersonResolutionResult;

	static needsValue(): INPersonResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INPersonResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedPerson(resolvedPerson: INPerson): INPersonResolutionResult;

	static unsupported(): INPersonResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INPersonResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INPersonResolutionResult {
	/** The initializer token objects INPersonResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export const enum INPersonSuggestionType {

	None = 0,

	SocialProfile = 1,

	InstantMessageAddress = 2
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INPhotoAttributeOptions {

	Photo = 1,

	Video = 2,

	GIF = 4,

	Flash = 8,

	LandscapeOrientation = 16,

	PortraitOrientation = 32,

	Favorite = 64,

	Selfie = 128,

	FrontFacingCamera = 256,

	Screenshot = 512,

	BurstPhoto = 1024,

	HDRPhoto = 2048,

	SquarePhoto = 4096,

	PanoramaPhoto = 8192,

	TimeLapseVideo = 16384,

	SlowMotionVideo = 32768,

	NoirFilter = 65536,

	ChromeFilter = 131072,

	InstantFilter = 262144,

	TonalFilter = 524288,

	TransferFilter = 1048576,

	MonoFilter = 2097152,

	FadeFilter = 4194304,

	ProcessFilter = 8388608,

	PortraitPhoto = 16777216,

	LivePhoto = 33554432,

	LoopPhoto = 67108864,

	BouncePhoto = 134217728,

	LongExposurePhoto = 268435456
}

/**
 * @since 10.0
 * @deprecated 13.0
 */
export interface INPhotosDomainHandling extends INSearchForPhotosIntentHandling, INStartPhotoPlaybackIntentHandling {
}
export var INPhotosDomainHandling: {

	prototype: INPhotosDomainHandling;
};

/**
 * @since 10.0
 */
export class INPlacemarkResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INPlacemarkResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithPlacemarkToConfirm(placemarkToConfirm: CLPlacemark | null): INPlacemarkResolutionResult;

	static disambiguationWithPlacemarksToDisambiguate(placemarksToDisambiguate: NSArray<CLPlacemark> | CLPlacemark[]): INPlacemarkResolutionResult;

	static needsValue(): INPlacemarkResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INPlacemarkResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedPlacemark(resolvedPlacemark: CLPlacemark): INPlacemarkResolutionResult;

	static unsupported(): INPlacemarkResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INPlacemarkResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INPlacemarkResolutionResult {
	/** The initializer token objects INPlacemarkResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 12.0
 */
export class INPlayMediaIntent extends INIntent {

	readonly mediaContainer: INMediaItem | null;

	readonly mediaItems: NSArray<INMediaItem> | null;

	/**
	 * @since 13.0
	 */
	readonly mediaSearch: INMediaSearch | null;

	readonly playShuffled: number | null;

	/**
	 * @since 13.0
	 */
	readonly playbackQueueLocation: INPlaybackQueueLocation;

	readonly playbackRepeatMode: INPlaybackRepeatMode;

	/**
	 * @since 13.0
	 */
	readonly playbackSpeed: number | null;

	readonly resumePlayback: number | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 12.0
	 * @deprecated 13.0
	 */
	constructor(o: { mediaItems: NSArray<INMediaItem> | INMediaItem[] | null; mediaContainer: INMediaItem | null; playShuffled: number | null; playbackRepeatMode: INPlaybackRepeatMode; resumePlayback: number | null; });

	/**
	 * @since 13.0
	 */
	constructor(o: { mediaItems: NSArray<INMediaItem> | INMediaItem[] | null; mediaContainer: INMediaItem | null; playShuffled: number | null; playbackRepeatMode: INPlaybackRepeatMode; resumePlayback: number | null; playbackQueueLocation: INPlaybackQueueLocation; playbackSpeed: number | null; mediaSearch: INMediaSearch | null; });

	constructor(args: interop.Args<{}, INPlayMediaIntent.Initializers>);

	/**
	 * @since 12.0
	 * @deprecated 13.0
	 */
	initWithMediaItemsMediaContainerPlayShuffledPlaybackRepeatModeResumePlayback(mediaItems: NSArray<INMediaItem> | INMediaItem[] | null, mediaContainer: INMediaItem | null, playShuffled: number | null, playbackRepeatMode: INPlaybackRepeatMode, resumePlayback: number | null): this;

	/**
	 * @since 13.0
	 */
	initWithMediaItemsMediaContainerPlayShuffledPlaybackRepeatModeResumePlaybackPlaybackQueueLocationPlaybackSpeedMediaSearch(mediaItems: NSArray<INMediaItem> | INMediaItem[] | null, mediaContainer: INMediaItem | null, playShuffled: number | null, playbackRepeatMode: INPlaybackRepeatMode, resumePlayback: number | null, playbackQueueLocation: INPlaybackQueueLocation, playbackSpeed: number | null, mediaSearch: INMediaSearch | null): this;
}

export namespace INPlayMediaIntent {
	/** The initializer token objects INPlayMediaIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { mediaItems: NSArray<INMediaItem> | INMediaItem[] | null; mediaContainer: INMediaItem | null; playShuffled: number | null; playbackRepeatMode: INPlaybackRepeatMode; resumePlayback: number | null; } | { mediaItems: NSArray<INMediaItem> | INMediaItem[] | null; mediaContainer: INMediaItem | null; playShuffled: number | null; playbackRepeatMode: INPlaybackRepeatMode; resumePlayback: number | null; playbackQueueLocation: INPlaybackQueueLocation; playbackSpeed: number | null; mediaSearch: INMediaSearch | null; };
}

/**
 * @since 12.0
 */
export interface INPlayMediaIntentHandling extends NSObjectProtocol {

	confirmPlayMediaCompletion?(intent: INPlayMediaIntent, completion: (p1: INPlayMediaIntentResponse) => void): void;

	handlePlayMediaCompletion(intent: INPlayMediaIntent, completion: (p1: INPlayMediaIntentResponse) => void): void;

	/**
	 * @since 13.0
	 */
	resolveMediaItemsForPlayMediaWithCompletion?(intent: INPlayMediaIntent, completion: (p1: NSArray<INPlayMediaMediaItemResolutionResult>) => void): void;

	/**
	 * @since 13.0
	 */
	resolvePlayShuffledForPlayMediaWithCompletion?(intent: INPlayMediaIntent, completion: (p1: INBooleanResolutionResult) => void): void;

	/**
	 * @since 13.0
	 */
	resolvePlaybackQueueLocationForPlayMediaWithCompletion?(intent: INPlayMediaIntent, completion: (p1: INPlaybackQueueLocationResolutionResult) => void): void;

	/**
	 * @since 13.0
	 */
	resolvePlaybackRepeatModeForPlayMediaWithCompletion?(intent: INPlayMediaIntent, completion: (p1: INPlaybackRepeatModeResolutionResult) => void): void;

	/**
	 * @since 13.0
	 */
	resolvePlaybackSpeedForPlayMediaWithCompletion?(intent: INPlayMediaIntent, completion: (p1: INPlayMediaPlaybackSpeedResolutionResult) => void): void;

	/**
	 * @since 13.0
	 */
	resolveResumePlaybackForPlayMediaWithCompletion?(intent: INPlayMediaIntent, completion: (p1: INBooleanResolutionResult) => void): void;
}
export var INPlayMediaIntentHandling: {

	prototype: INPlayMediaIntentHandling;
};

/**
 * @since 12.0
 */
export class INPlayMediaIntentResponse extends INIntentResponse {

	readonly code: INPlayMediaIntentResponseCode;

	nowPlayingInfo: NSDictionary<string, any> | null;

	constructor(o: { code: INPlayMediaIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INPlayMediaIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INPlayMediaIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INPlayMediaIntentResponse {
	/** The initializer token objects INPlayMediaIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INPlayMediaIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export const enum INPlayMediaIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	ContinueInApp = 2,

	InProgress = 3,

	Success = 4,

	HandleInApp = 5,

	Failure = 6,

	FailureRequiringAppLaunch = 7,

	FailureUnknownMediaType = 8,

	FailureNoUnplayedContent = 9,

	FailureRestrictedContent = 10,

	FailureMaxStreamLimitReached = 11
}

/**
 * @since 13.0
 */
export class INPlayMediaMediaItemResolutionResult extends INMediaItemResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INPlayMediaMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithMediaItemToConfirm(mediaItemToConfirm: INMediaItem | null): INPlayMediaMediaItemResolutionResult; // inherited from INMediaItemResolutionResult

	static disambiguationWithMediaItemsToDisambiguate(mediaItemsToDisambiguate: NSArray<INMediaItem> | INMediaItem[]): INPlayMediaMediaItemResolutionResult; // inherited from INMediaItemResolutionResult

	static needsValue(): INPlayMediaMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INPlayMediaMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedMediaItem(resolvedMediaItem: INMediaItem): INPlayMediaMediaItemResolutionResult; // inherited from INMediaItemResolutionResult

	static unsupported(): INPlayMediaMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INPlayMediaMediaItemUnsupportedReason): INPlayMediaMediaItemResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INPlayMediaMediaItemResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { mediaItemResolutionResult: INMediaItemResolutionResult; });

	constructor(args: interop.Args<{}, INPlayMediaMediaItemResolutionResult.Initializers>);

	initWithMediaItemResolutionResult(mediaItemResolutionResult: INMediaItemResolutionResult): this;
}

export namespace INPlayMediaMediaItemResolutionResult {
	/** The initializer token objects INPlayMediaMediaItemResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { mediaItemResolutionResult: INMediaItemResolutionResult; };
}

/**
 * @since 13.0
 */
export const enum INPlayMediaMediaItemUnsupportedReason {

	LoginRequired = 1,

	SubscriptionRequired = 2,

	UnsupportedMediaType = 3,

	ExplicitContentSettings = 4,

	CellularDataSettings = 5,

	RestrictedContent = 6,

	ServiceUnavailable = 7,

	RegionRestriction = 8
}

/**
 * @since 13.0
 */
export class INPlayMediaPlaybackSpeedResolutionResult extends INDoubleResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INPlayMediaPlaybackSpeedResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithValueToConfirm(valueToConfirm: number | null): INPlayMediaPlaybackSpeedResolutionResult; // inherited from INDoubleResolutionResult

	static needsValue(): INPlayMediaPlaybackSpeedResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INPlayMediaPlaybackSpeedResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedValue(resolvedValue: number): INPlayMediaPlaybackSpeedResolutionResult; // inherited from INDoubleResolutionResult

	static unsupported(): INPlayMediaPlaybackSpeedResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INPlayMediaPlaybackSpeedUnsupportedReason): INPlayMediaPlaybackSpeedResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INPlayMediaPlaybackSpeedResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { doubleResolutionResult: INDoubleResolutionResult; });

	constructor(args: interop.Args<{}, INPlayMediaPlaybackSpeedResolutionResult.Initializers>);

	initWithDoubleResolutionResult(doubleResolutionResult: INDoubleResolutionResult): this;
}

export namespace INPlayMediaPlaybackSpeedResolutionResult {
	/** The initializer token objects INPlayMediaPlaybackSpeedResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { doubleResolutionResult: INDoubleResolutionResult; };
}

/**
 * @since 13.0
 */
export const enum INPlayMediaPlaybackSpeedUnsupportedReason {

	BelowMinimum = 1,

	AboveMaximum = 2
}

/**
 * @since 13.0
 */
export const enum INPlaybackQueueLocation {

	Unknown = 0,

	Now = 1,

	Next = 2,

	Later = 3
}

/**
 * @since 13.0
 */
export class INPlaybackQueueLocationResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INPlaybackQueueLocationResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithPlaybackQueueLocationToConfirm(playbackQueueLocationToConfirm: INPlaybackQueueLocation): INPlaybackQueueLocationResolutionResult;

	static needsValue(): INPlaybackQueueLocationResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INPlaybackQueueLocationResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedPlaybackQueueLocation(resolvedPlaybackQueueLocation: INPlaybackQueueLocation): INPlaybackQueueLocationResolutionResult;

	static unsupported(): INPlaybackQueueLocationResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INPlaybackQueueLocationResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INPlaybackQueueLocationResolutionResult {
	/** The initializer token objects INPlaybackQueueLocationResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 12.0
 */
export const enum INPlaybackRepeatMode {

	Unknown = 0,

	None = 1,

	All = 2,

	One = 3
}

/**
 * @since 12.0
 */
export class INPlaybackRepeatModeResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INPlaybackRepeatModeResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithPlaybackRepeatModeToConfirm(playbackRepeatModeToConfirm: INPlaybackRepeatMode): INPlaybackRepeatModeResolutionResult;

	static needsValue(): INPlaybackRepeatModeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INPlaybackRepeatModeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedPlaybackRepeatMode(resolvedPlaybackRepeatMode: INPlaybackRepeatMode): INPlaybackRepeatModeResolutionResult;

	static unsupported(): INPlaybackRepeatModeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INPlaybackRepeatModeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INPlaybackRepeatModeResolutionResult {
	/** The initializer token objects INPlaybackRepeatModeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class INPreferences extends NSObject {

	static requestSiriAuthorization(handler: (p1: INSiriAuthorizationStatus) => void): void;

	static siriAuthorizationStatus(): INSiriAuthorizationStatus;

	static siriLanguageCode(): string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, INPreferences.Initializers>);
}

export namespace INPreferences {
	/** The initializer token objects INPreferences answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class INPriceRange extends NSObject implements NSCopying, NSSecureCoding {

	readonly currencyCode: string;

	readonly maximumPrice: NSDecimalNumber | null;

	readonly minimumPrice: NSDecimalNumber | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { maximumPrice: NSDecimalNumber; currencyCode: string; });

	constructor(o: { minimumPrice: NSDecimalNumber; currencyCode: string; });

	constructor(o: { price: NSDecimalNumber; currencyCode: string; });

	constructor(o: { rangeBetweenPrice: NSDecimalNumber; andPrice: NSDecimalNumber; currencyCode: string; });

	constructor(args: interop.Args<{}, INPriceRange.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithMaximumPriceCurrencyCode(maximumPrice: NSDecimalNumber, currencyCode: string): this;

	initWithMinimumPriceCurrencyCode(minimumPrice: NSDecimalNumber, currencyCode: string): this;

	initWithPriceCurrencyCode(price: NSDecimalNumber, currencyCode: string): this;

	initWithRangeBetweenPriceAndPriceCurrencyCode(firstPrice: NSDecimalNumber, secondPrice: NSDecimalNumber, currencyCode: string): this;
}

export namespace INPriceRange {
	/** The initializer token objects INPriceRange answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { maximumPrice: NSDecimalNumber; currencyCode: string; } | { minimumPrice: NSDecimalNumber; currencyCode: string; } | { price: NSDecimalNumber; currencyCode: string; } | { rangeBetweenPrice: NSDecimalNumber; andPrice: NSDecimalNumber; currencyCode: string; };
}

/**
 * @since 10.0
 * @deprecated 13.0
 */
export interface INRadioDomainHandling extends INSetRadioStationIntentHandling {
}
export var INRadioDomainHandling: {

	prototype: INRadioDomainHandling;
};

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INRadioType {

	Unknown = 0,

	AM = 1,

	FM = 2,

	HD = 3,

	Satellite = 4,

	DAB = 5
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INRadioTypeResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INRadioTypeResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithRadioTypeToConfirm(radioTypeToConfirm: INRadioType): INRadioTypeResolutionResult;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static confirmationRequiredWithValueToConfirm(valueToConfirm: INRadioType): INRadioTypeResolutionResult;

	static needsValue(): INRadioTypeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INRadioTypeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedRadioType(resolvedRadioType: INRadioType): INRadioTypeResolutionResult;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static successWithResolvedValue(resolvedValue: INRadioType): INRadioTypeResolutionResult;

	static unsupported(): INRadioTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INRadioTypeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INRadioTypeResolutionResult {
	/** The initializer token objects INRadioTypeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export const enum INRecurrenceFrequency {

	Unknown = 0,

	Minute = 1,

	Hourly = 2,

	Daily = 3,

	Weekly = 4,

	Monthly = 5,

	Yearly = 6
}

/**
 * @since 11.0
 */
export class INRecurrenceRule extends NSObject implements NSCopying, NSSecureCoding {

	readonly frequency: INRecurrenceFrequency;

	readonly interval: number;

	/**
	 * @since 14.0
	 */
	readonly weeklyRecurrenceDays: INDayOfWeekOptions;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { interval: number; frequency: INRecurrenceFrequency; });

	/**
	 * @since 14.0
	 */
	constructor(o: { interval: number; frequency: INRecurrenceFrequency; weeklyRecurrenceDays: INDayOfWeekOptions; });

	constructor(args: interop.Args<{}, INRecurrenceRule.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithIntervalFrequency(interval: number, frequency: INRecurrenceFrequency): this;

	/**
	 * @since 14.0
	 */
	initWithIntervalFrequencyWeeklyRecurrenceDays(interval: number, frequency: INRecurrenceFrequency, weeklyRecurrenceDays: INDayOfWeekOptions): this;
}

export namespace INRecurrenceRule {
	/** The initializer token objects INRecurrenceRule answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { interval: number; frequency: INRecurrenceFrequency; } | { interval: number; frequency: INRecurrenceFrequency; weeklyRecurrenceDays: INDayOfWeekOptions; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INRelativeReference {

	Unknown = 0,

	Next = 1,

	Previous = 2
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INRelativeReferenceResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INRelativeReferenceResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithRelativeReferenceToConfirm(relativeReferenceToConfirm: INRelativeReference): INRelativeReferenceResolutionResult;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static confirmationRequiredWithValueToConfirm(valueToConfirm: INRelativeReference): INRelativeReferenceResolutionResult;

	static needsValue(): INRelativeReferenceResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INRelativeReferenceResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedRelativeReference(resolvedRelativeReference: INRelativeReference): INRelativeReferenceResolutionResult;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static successWithResolvedValue(resolvedValue: INRelativeReference): INRelativeReferenceResolutionResult;

	static unsupported(): INRelativeReferenceResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INRelativeReferenceResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INRelativeReferenceResolutionResult {
	/** The initializer token objects INRelativeReferenceResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INRelativeSetting {

	Unknown = 0,

	Lowest = 1,

	Lower = 2,

	Higher = 3,

	Highest = 4
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INRelativeSettingResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INRelativeSettingResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithRelativeSettingToConfirm(relativeSettingToConfirm: INRelativeSetting): INRelativeSettingResolutionResult;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static confirmationRequiredWithValueToConfirm(valueToConfirm: INRelativeSetting): INRelativeSettingResolutionResult;

	static needsValue(): INRelativeSettingResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INRelativeSettingResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedRelativeSetting(resolvedRelativeSetting: INRelativeSetting): INRelativeSettingResolutionResult;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static successWithResolvedValue(resolvedValue: INRelativeSetting): INRelativeSettingResolutionResult;

	static unsupported(): INRelativeSettingResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INRelativeSettingResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INRelativeSettingResolutionResult {
	/** The initializer token objects INRelativeSettingResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 12.0
 */
export class INRelevanceProvider extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INRelevanceProvider.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace INRelevanceProvider {
	/** The initializer token objects INRelevanceProvider answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export class INRelevantShortcut extends NSObject implements NSCopying, NSSecureCoding {

	relevanceProviders: NSArray<INRelevanceProvider>;

	readonly shortcut: INShortcut;

	shortcutRole: INRelevantShortcutRole;

	watchTemplate: INDefaultCardTemplate | null;

	/**
	 * @since 15.0
	 */
	widgetKind: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { shortcut: INShortcut; });

	constructor(args: interop.Args<{}, INRelevantShortcut.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithShortcut(shortcut: INShortcut): this;
}

export namespace INRelevantShortcut {
	/** The initializer token objects INRelevantShortcut answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { shortcut: INShortcut; };
}

/**
 * @since 12.0
 */
export const enum INRelevantShortcutRole {

	Action = 0,

	Information = 1
}

/**
 * @since 12.0
 */
export class INRelevantShortcutStore extends NSObject {

	static readonly defaultStore: INRelevantShortcutStore;

	setRelevantShortcutsCompletionHandler(shortcuts: NSArray<INRelevantShortcut> | INRelevantShortcut[], completionHandler: (p1: NSError | null) => void | null): void;
}

export namespace INRelevantShortcutStore {
	/** The initializer token objects INRelevantShortcutStore answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class INRentalCar extends NSObject implements NSCopying, NSSecureCoding {

	readonly make: string | null;

	readonly model: string | null;

	readonly rentalCarDescription: string | null;

	readonly rentalCompanyName: string;

	readonly type: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { rentalCompanyName: string; type: string | null; make: string | null; model: string | null; rentalCarDescription: string | null; });

	constructor(args: interop.Args<{}, INRentalCar.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithRentalCompanyNameTypeMakeModelRentalCarDescription(rentalCompanyName: string, type: string | null, make: string | null, model: string | null, rentalCarDescription: string | null): this;
}

export namespace INRentalCar {
	/** The initializer token objects INRentalCar answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { rentalCompanyName: string; type: string | null; make: string | null; model: string | null; rentalCarDescription: string | null; };
}

/**
 * @since 13.0
 */
export class INRentalCarReservation extends INReservation implements NSCopying, NSSecureCoding {

	readonly dropOffLocation: CLPlacemark | null;

	readonly pickupLocation: CLPlacemark | null;

	readonly rentalCar: INRentalCar;

	readonly rentalDuration: INDateComponentsRange;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; rentalCar: INRentalCar; rentalDuration: INDateComponentsRange; pickupLocation: CLPlacemark | null; dropOffLocation: CLPlacemark | null; });

	/**
	 * @since 14.0
	 */
	constructor(o: { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; URL: NSURL | null; rentalCar: INRentalCar; rentalDuration: INDateComponentsRange; pickupLocation: CLPlacemark | null; dropOffLocation: CLPlacemark | null; });

	constructor(args: interop.Args<{}, INRentalCarReservation.Initializers>);

	initWithItemReferenceReservationNumberBookingTimeReservationStatusReservationHolderNameActionsRentalCarRentalDurationPickupLocationDropOffLocation(itemReference: INSpeakableString, reservationNumber: string | null, bookingTime: Date | null, reservationStatus: INReservationStatus, reservationHolderName: string | null, actions: NSArray<INReservationAction> | INReservationAction[] | null, rentalCar: INRentalCar, rentalDuration: INDateComponentsRange, pickupLocation: CLPlacemark | null, dropOffLocation: CLPlacemark | null): this;

	/**
	 * @since 14.0
	 */
	initWithItemReferenceReservationNumberBookingTimeReservationStatusReservationHolderNameActionsURLRentalCarRentalDurationPickupLocationDropOffLocation(itemReference: INSpeakableString, reservationNumber: string | null, bookingTime: Date | null, reservationStatus: INReservationStatus, reservationHolderName: string | null, actions: NSArray<INReservationAction> | INReservationAction[] | null, URL: NSURL | null, rentalCar: INRentalCar, rentalDuration: INDateComponentsRange, pickupLocation: CLPlacemark | null, dropOffLocation: CLPlacemark | null): this;
}

export namespace INRentalCarReservation {
	/** The initializer token objects INRentalCarReservation answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; rentalCar: INRentalCar; rentalDuration: INDateComponentsRange; pickupLocation: CLPlacemark | null; dropOffLocation: CLPlacemark | null; } | { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; URL: NSURL | null; rentalCar: INRentalCar; rentalDuration: INDateComponentsRange; pickupLocation: CLPlacemark | null; dropOffLocation: CLPlacemark | null; };
}

/**
 * @since 11.0
 */
export class INRequestPaymentCurrencyAmountResolutionResult extends INCurrencyAmountResolutionResult {

	static confirmationRequiredWithCurrencyAmountToConfirm(currencyAmountToConfirm: INCurrencyAmount | null): INRequestPaymentCurrencyAmountResolutionResult; // inherited from INCurrencyAmountResolutionResult

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INRequestPaymentCurrencyAmountResolutionResult; // inherited from INIntentResolutionResult

	static disambiguationWithCurrencyAmountsToDisambiguate(currencyAmountsToDisambiguate: NSArray<INCurrencyAmount> | INCurrencyAmount[]): INRequestPaymentCurrencyAmountResolutionResult; // inherited from INCurrencyAmountResolutionResult

	static needsValue(): INRequestPaymentCurrencyAmountResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INRequestPaymentCurrencyAmountResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedCurrencyAmount(resolvedCurrencyAmount: INCurrencyAmount): INRequestPaymentCurrencyAmountResolutionResult; // inherited from INCurrencyAmountResolutionResult

	static unsupported(): INRequestPaymentCurrencyAmountResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INRequestPaymentCurrencyAmountUnsupportedReason): INRequestPaymentCurrencyAmountResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INRequestPaymentCurrencyAmountResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { currencyAmountResolutionResult: INCurrencyAmountResolutionResult; });

	constructor(args: interop.Args<{}, INRequestPaymentCurrencyAmountResolutionResult.Initializers>);

	initWithCurrencyAmountResolutionResult(currencyAmountResolutionResult: INCurrencyAmountResolutionResult): this;
}

export namespace INRequestPaymentCurrencyAmountResolutionResult {
	/** The initializer token objects INRequestPaymentCurrencyAmountResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { currencyAmountResolutionResult: INCurrencyAmountResolutionResult; };
}

/**
 * @since 11.0
 */
export const enum INRequestPaymentCurrencyAmountUnsupportedReason {

	PaymentsAmountBelowMinimum = 1,

	PaymentsAmountAboveMaximum = 2,

	PaymentsCurrencyUnsupported = 3
}

/**
 * @since 10.0
 */
export class INRequestPaymentIntent extends INIntent {

	readonly currencyAmount: INCurrencyAmount | null;

	readonly note: string | null;

	readonly payer: INPerson | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { payer: INPerson | null; currencyAmount: INCurrencyAmount | null; note: string | null; });

	constructor(args: interop.Args<{}, INRequestPaymentIntent.Initializers>);

	initWithPayerCurrencyAmountNote(payer: INPerson | null, currencyAmount: INCurrencyAmount | null, note: string | null): this;
}

export namespace INRequestPaymentIntent {
	/** The initializer token objects INRequestPaymentIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { payer: INPerson | null; currencyAmount: INCurrencyAmount | null; note: string | null; };
}

/**
 * @since 10.0
 */
export interface INRequestPaymentIntentHandling extends NSObjectProtocol {

	confirmRequestPaymentCompletion?(intent: INRequestPaymentIntent, completion: (p1: INRequestPaymentIntentResponse) => void): void;

	handleRequestPaymentCompletion(intent: INRequestPaymentIntent, completion: (p1: INRequestPaymentIntentResponse) => void): void;

	/**
	 * @since 11.0
	 */
	resolveCurrencyAmountForRequestPaymentCompletion?(intent: INRequestPaymentIntent, completion: (p1: INRequestPaymentCurrencyAmountResolutionResult) => void): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	resolveCurrencyAmountForRequestPaymentWithCompletion?(intent: INRequestPaymentIntent, completion: (p1: INCurrencyAmountResolutionResult) => void): void;

	resolveNoteForRequestPaymentWithCompletion?(intent: INRequestPaymentIntent, completion: (p1: INStringResolutionResult) => void): void;

	/**
	 * @since 11.0
	 */
	resolvePayerForRequestPaymentCompletion?(intent: INRequestPaymentIntent, completion: (p1: INRequestPaymentPayerResolutionResult) => void): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	resolvePayerForRequestPaymentWithCompletion?(intent: INRequestPaymentIntent, completion: (p1: INPersonResolutionResult) => void): void;
}
export var INRequestPaymentIntentHandling: {

	prototype: INRequestPaymentIntentHandling;
};

/**
 * @since 10.0
 */
export var INRequestPaymentIntentIdentifier: string;

/**
 * @since 10.0
 */
export class INRequestPaymentIntentResponse extends INIntentResponse {

	readonly code: INRequestPaymentIntentResponseCode;

	paymentRecord: INPaymentRecord | null;

	constructor(o: { code: INRequestPaymentIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INRequestPaymentIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INRequestPaymentIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INRequestPaymentIntentResponse {
	/** The initializer token objects INRequestPaymentIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INRequestPaymentIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum INRequestPaymentIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureCredentialsUnverified = 6,

	FailurePaymentsAmountBelowMinimum = 7,

	FailurePaymentsAmountAboveMaximum = 8,

	FailurePaymentsCurrencyUnsupported = 9,

	FailureNoBankAccount = 10,

	FailureNotEligible = 11,

	FailureTermsAndConditionsAcceptanceRequired = 12
}

/**
 * @since 11.0
 */
export class INRequestPaymentPayerResolutionResult extends INPersonResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INRequestPaymentPayerResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithPersonToConfirm(personToConfirm: INPerson | null): INRequestPaymentPayerResolutionResult; // inherited from INPersonResolutionResult

	static disambiguationWithPeopleToDisambiguate(peopleToDisambiguate: NSArray<INPerson> | INPerson[]): INRequestPaymentPayerResolutionResult; // inherited from INPersonResolutionResult

	static needsValue(): INRequestPaymentPayerResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INRequestPaymentPayerResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedPerson(resolvedPerson: INPerson): INRequestPaymentPayerResolutionResult; // inherited from INPersonResolutionResult

	static unsupported(): INRequestPaymentPayerResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INRequestPaymentPayerUnsupportedReason): INRequestPaymentPayerResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INRequestPaymentPayerResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { personResolutionResult: INPersonResolutionResult; });

	constructor(args: interop.Args<{}, INRequestPaymentPayerResolutionResult.Initializers>);

	initWithPersonResolutionResult(personResolutionResult: INPersonResolutionResult): this;
}

export namespace INRequestPaymentPayerResolutionResult {
	/** The initializer token objects INRequestPaymentPayerResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { personResolutionResult: INPersonResolutionResult; };
}

/**
 * @since 11.0
 */
export const enum INRequestPaymentPayerUnsupportedReason {

	CredentialsUnverified = 1,

	NoAccount = 2,

	NoValidHandle = 3
}

/**
 * @since 10.0
 */
export class INRequestRideIntent extends INIntent {

	readonly dropOffLocation: CLPlacemark | null;

	readonly partySize: number | null;

	readonly paymentMethod: INPaymentMethod | null;

	readonly pickupLocation: CLPlacemark | null;

	readonly rideOptionName: INSpeakableString | null;

	/**
	 * @since 10.3
	 */
	readonly scheduledPickupTime: INDateComponentsRange | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.0
	 * @deprecated 10.3
	 */
	constructor(o: { pickupLocation: CLPlacemark | null; dropOffLocation: CLPlacemark | null; rideOptionName: INSpeakableString | null; partySize: number | null; paymentMethod: INPaymentMethod | null; });

	/**
	 * @since 10.3
	 */
	constructor(o: { pickupLocation: CLPlacemark | null; dropOffLocation: CLPlacemark | null; rideOptionName: INSpeakableString | null; partySize: number | null; paymentMethod: INPaymentMethod | null; scheduledPickupTime: INDateComponentsRange | null; });

	constructor(args: interop.Args<{}, INRequestRideIntent.Initializers>);

	/**
	 * @since 10.0
	 * @deprecated 10.3
	 */
	initWithPickupLocationDropOffLocationRideOptionNamePartySizePaymentMethod(pickupLocation: CLPlacemark | null, dropOffLocation: CLPlacemark | null, rideOptionName: INSpeakableString | null, partySize: number | null, paymentMethod: INPaymentMethod | null): this;

	/**
	 * @since 10.3
	 */
	initWithPickupLocationDropOffLocationRideOptionNamePartySizePaymentMethodScheduledPickupTime(pickupLocation: CLPlacemark | null, dropOffLocation: CLPlacemark | null, rideOptionName: INSpeakableString | null, partySize: number | null, paymentMethod: INPaymentMethod | null, scheduledPickupTime: INDateComponentsRange | null): this;
}

export namespace INRequestRideIntent {
	/** The initializer token objects INRequestRideIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { pickupLocation: CLPlacemark | null; dropOffLocation: CLPlacemark | null; rideOptionName: INSpeakableString | null; partySize: number | null; paymentMethod: INPaymentMethod | null; } | { pickupLocation: CLPlacemark | null; dropOffLocation: CLPlacemark | null; rideOptionName: INSpeakableString | null; partySize: number | null; paymentMethod: INPaymentMethod | null; scheduledPickupTime: INDateComponentsRange | null; };
}

/**
 * @since 10.0
 */
export interface INRequestRideIntentHandling extends NSObjectProtocol {

	confirmRequestRideCompletion?(intent: INRequestRideIntent, completion: (p1: INRequestRideIntentResponse) => void): void;

	handleRequestRideCompletion(intent: INRequestRideIntent, completion: (p1: INRequestRideIntentResponse) => void): void;

	resolveDropOffLocationForRequestRideWithCompletion?(intent: INRequestRideIntent, completion: (p1: INPlacemarkResolutionResult) => void): void;

	resolvePartySizeForRequestRideWithCompletion?(intent: INRequestRideIntent, completion: (p1: INIntegerResolutionResult) => void): void;

	resolvePickupLocationForRequestRideWithCompletion?(intent: INRequestRideIntent, completion: (p1: INPlacemarkResolutionResult) => void): void;

	resolveRideOptionNameForRequestRideWithCompletion?(intent: INRequestRideIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;

	/**
	 * @since 10.3
	 */
	resolveScheduledPickupTimeForRequestRideWithCompletion?(intent: INRequestRideIntent, completion: (p1: INDateComponentsRangeResolutionResult) => void): void;
}
export var INRequestRideIntentHandling: {

	prototype: INRequestRideIntentHandling;
};

/**
 * @since 10.0
 */
export var INRequestRideIntentIdentifier: string;

/**
 * @since 10.0
 */
export class INRequestRideIntentResponse extends INIntentResponse {

	readonly code: INRequestRideIntentResponseCode;

	rideStatus: INRideStatus | null;

	constructor(o: { code: INRequestRideIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INRequestRideIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INRequestRideIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INRequestRideIntentResponse {
	/** The initializer token objects INRequestRideIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INRequestRideIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum INRequestRideIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureRequiringAppLaunchMustVerifyCredentials = 6,

	FailureRequiringAppLaunchNoServiceInArea = 7,

	FailureRequiringAppLaunchServiceTemporarilyUnavailable = 8,

	FailureRequiringAppLaunchPreviousRideNeedsCompletion = 9,

	FailureRequiringAppLaunchRideScheduledTooFar = 10
}

/**
 * @since 13.0
 */
export class INReservation extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 14.0
	 */
	readonly URL: NSURL | null;

	readonly actions: NSArray<INReservationAction> | null;

	readonly bookingTime: Date | null;

	readonly itemReference: INSpeakableString;

	readonly reservationHolderName: string | null;

	readonly reservationNumber: string | null;

	readonly reservationStatus: INReservationStatus;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INReservation.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace INReservation {
	/** The initializer token objects INReservation answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class INReservationAction extends NSObject implements NSCopying, NSSecureCoding {

	readonly type: INReservationActionType;

	readonly userActivity: NSUserActivity;

	readonly validDuration: INDateComponentsRange;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { type: INReservationActionType; validDuration: INDateComponentsRange; userActivity: NSUserActivity; });

	constructor(args: interop.Args<{}, INReservationAction.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTypeValidDurationUserActivity(type: INReservationActionType, validDuration: INDateComponentsRange, userActivity: NSUserActivity): this;
}

export namespace INReservationAction {
	/** The initializer token objects INReservationAction answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { type: INReservationActionType; validDuration: INDateComponentsRange; userActivity: NSUserActivity; };
}

/**
 * @since 13.0
 */
export const enum INReservationActionType {

	Unknown = 0,

	CheckIn = 1
}

/**
 * @since 13.0
 */
export const enum INReservationStatus {

	Unknown = 0,

	Canceled = 1,

	Pending = 2,

	Hold = 3,

	Confirmed = 4
}

/**
 * @since 10.0
 */
export class INRestaurant extends NSObject implements NSCopying, NSSecureCoding {

	location: CLLocation;

	name: string;

	restaurantIdentifier: string;

	vendorIdentifier: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { location: CLLocation; name: string; vendorIdentifier: string; restaurantIdentifier: string; });

	constructor(args: interop.Args<{}, INRestaurant.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithLocationNameVendorIdentifierRestaurantIdentifier(location: CLLocation, name: string, vendorIdentifier: string, restaurantIdentifier: string): this;
}

export namespace INRestaurant {
	/** The initializer token objects INRestaurant answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { location: CLLocation; name: string; vendorIdentifier: string; restaurantIdentifier: string; };
}

/**
 * @since 10.0
 */
export class INRestaurantGuest extends INPerson {

	emailAddress: string | null;

	phoneNumber: string | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	constructor(o: { handle: string; displayName: string | null; contactIdentifier: string | null; }); // inherited from INPerson

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	constructor(o: { handle: string; nameComponents: NSPersonNameComponents; contactIdentifier: string | null; }); // inherited from INPerson

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	constructor(o: { handle: string; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; }); // inherited from INPerson

	constructor(o: { nameComponents: NSPersonNameComponents | null; phoneNumber: string | null; emailAddress: string | null; });

	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; }); // inherited from INPerson

	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; aliases: NSArray<INPersonHandle> | INPersonHandle[] | null; suggestionType: INPersonSuggestionType; }); // inherited from INPerson

	/**
	 * @since 15.0
	 */
	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isContactSuggestion: boolean; suggestionType: INPersonSuggestionType; }); // inherited from INPerson

	/**
	 * @since 12.0
	 */
	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isMe: boolean; }); // inherited from INPerson

	/**
	 * @since 15.0
	 */
	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isMe: boolean; suggestionType: INPersonSuggestionType; }); // inherited from INPerson

	/**
	 * @since 14.0
	 */
	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; relationship: string | null; }); // inherited from INPerson

	constructor(args: interop.Args<{}, INRestaurantGuest.Initializers>);

	initWithNameComponentsPhoneNumberEmailAddress(nameComponents: NSPersonNameComponents | null, phoneNumber: string | null, emailAddress: string | null): this;
}

export namespace INRestaurantGuest {
	/** The initializer token objects INRestaurantGuest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { handle: string; displayName: string | null; contactIdentifier: string | null; } | { handle: string; nameComponents: NSPersonNameComponents; contactIdentifier: string | null; } | { handle: string; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; } | { nameComponents: NSPersonNameComponents | null; phoneNumber: string | null; emailAddress: string | null; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; aliases: NSArray<INPersonHandle> | INPersonHandle[] | null; suggestionType: INPersonSuggestionType; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isContactSuggestion: boolean; suggestionType: INPersonSuggestionType; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isMe: boolean; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isMe: boolean; suggestionType: INPersonSuggestionType; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; relationship: string | null; };
}

/**
 * @since 10.0
 */
export class INRestaurantGuestDisplayPreferences extends NSObject implements NSCopying, NSSecureCoding {

	emailAddressEditable: boolean;

	emailAddressFieldShouldBeDisplayed: boolean;

	nameEditable: boolean;

	nameFieldFirstNameOptional: boolean;

	nameFieldLastNameOptional: boolean;

	nameFieldShouldBeDisplayed: boolean;

	phoneNumberEditable: boolean;

	phoneNumberFieldShouldBeDisplayed: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INRestaurantGuestDisplayPreferences.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace INRestaurantGuestDisplayPreferences {
	/** The initializer token objects INRestaurantGuestDisplayPreferences answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class INRestaurantGuestResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INRestaurantGuestResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithRestaurantGuestToConfirm(restaurantGuestToConfirm: INRestaurantGuest | null): INRestaurantGuestResolutionResult;

	static disambiguationWithRestaurantGuestsToDisambiguate(restaurantGuestsToDisambiguate: NSArray<INRestaurantGuest> | INRestaurantGuest[]): INRestaurantGuestResolutionResult;

	static needsValue(): INRestaurantGuestResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INRestaurantGuestResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedRestaurantGuest(resolvedRestaurantGuest: INRestaurantGuest): INRestaurantGuestResolutionResult;

	static unsupported(): INRestaurantGuestResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INRestaurantGuestResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INRestaurantGuestResolutionResult {
	/** The initializer token objects INRestaurantGuestResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class INRestaurantOffer extends NSObject implements NSCopying, NSSecureCoding {

	offerDetailText: string;

	offerIdentifier: string;

	offerTitleText: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INRestaurantOffer.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace INRestaurantOffer {
	/** The initializer token objects INRestaurantOffer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class INRestaurantReservation extends INReservation implements NSCopying, NSSecureCoding {

	readonly partySize: number | null;

	readonly reservationDuration: INDateComponentsRange;

	readonly restaurantLocation: CLPlacemark;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; reservationDuration: INDateComponentsRange; partySize: number | null; restaurantLocation: CLPlacemark; });

	/**
	 * @since 14.0
	 */
	constructor(o: { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; URL: NSURL | null; reservationDuration: INDateComponentsRange; partySize: number | null; restaurantLocation: CLPlacemark; });

	constructor(args: interop.Args<{}, INRestaurantReservation.Initializers>);

	initWithItemReferenceReservationNumberBookingTimeReservationStatusReservationHolderNameActionsReservationDurationPartySizeRestaurantLocation(itemReference: INSpeakableString, reservationNumber: string | null, bookingTime: Date | null, reservationStatus: INReservationStatus, reservationHolderName: string | null, actions: NSArray<INReservationAction> | INReservationAction[] | null, reservationDuration: INDateComponentsRange, partySize: number | null, restaurantLocation: CLPlacemark): this;

	/**
	 * @since 14.0
	 */
	initWithItemReferenceReservationNumberBookingTimeReservationStatusReservationHolderNameActionsURLReservationDurationPartySizeRestaurantLocation(itemReference: INSpeakableString, reservationNumber: string | null, bookingTime: Date | null, reservationStatus: INReservationStatus, reservationHolderName: string | null, actions: NSArray<INReservationAction> | INReservationAction[] | null, URL: NSURL | null, reservationDuration: INDateComponentsRange, partySize: number | null, restaurantLocation: CLPlacemark): this;
}

export namespace INRestaurantReservation {
	/** The initializer token objects INRestaurantReservation answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; reservationDuration: INDateComponentsRange; partySize: number | null; restaurantLocation: CLPlacemark; } | { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; URL: NSURL | null; reservationDuration: INDateComponentsRange; partySize: number | null; restaurantLocation: CLPlacemark; };
}

/**
 * @since 10.0
 */
export class INRestaurantReservationBooking extends NSObject implements NSCopying, NSSecureCoding {

	bookingAvailable: boolean;

	bookingDate: Date;

	bookingDescription: string | null;

	bookingIdentifier: string;

	offers: NSArray<INRestaurantOffer> | null;

	partySize: number;

	requiresEmailAddress: boolean;

	requiresManualRequest: boolean;

	requiresName: boolean;

	requiresPhoneNumber: boolean;

	restaurant: INRestaurant;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { restaurant: INRestaurant; bookingDate: Date; partySize: number; bookingIdentifier: string; });

	constructor(args: interop.Args<{}, INRestaurantReservationBooking.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithRestaurantBookingDatePartySizeBookingIdentifier(restaurant: INRestaurant, bookingDate: Date, partySize: number, bookingIdentifier: string): this;
}

export namespace INRestaurantReservationBooking {
	/** The initializer token objects INRestaurantReservationBooking answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { restaurant: INRestaurant; bookingDate: Date; partySize: number; bookingIdentifier: string; };
}

/**
 * @since 10.0
 */
export class INRestaurantReservationUserBooking extends INRestaurantReservationBooking implements NSCopying {

	advisementText: string | null;

	dateStatusModified: Date;

	guest: INRestaurantGuest;

	guestProvidedSpecialRequestText: string | null;

	selectedOffer: INRestaurantOffer | null;

	status: INRestaurantReservationUserBookingStatus;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { restaurant: INRestaurant; bookingDate: Date; partySize: number; bookingIdentifier: string; }); // inherited from INRestaurantReservationBooking

	constructor(o: { restaurant: INRestaurant; bookingDate: Date; partySize: number; bookingIdentifier: string; guest: INRestaurantGuest; status: INRestaurantReservationUserBookingStatus; dateStatusModified: Date; });

	constructor(args: interop.Args<{}, INRestaurantReservationUserBooking.Initializers>);

	initWithRestaurantBookingDatePartySizeBookingIdentifierGuestStatusDateStatusModified(restaurant: INRestaurant, bookingDate: Date, partySize: number, bookingIdentifier: string, guest: INRestaurantGuest, status: INRestaurantReservationUserBookingStatus, dateStatusModified: Date): this;
}

export namespace INRestaurantReservationUserBooking {
	/** The initializer token objects INRestaurantReservationUserBooking answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { restaurant: INRestaurant; bookingDate: Date; partySize: number; bookingIdentifier: string; } | { restaurant: INRestaurant; bookingDate: Date; partySize: number; bookingIdentifier: string; guest: INRestaurantGuest; status: INRestaurantReservationUserBookingStatus; dateStatusModified: Date; };
}

export const enum INRestaurantReservationUserBookingStatus {

	Pending = 0,

	Confirmed = 1,

	Denied = 2
}

/**
 * @since 10.0
 */
export class INRestaurantResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INRestaurantResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithRestaurantToConfirm(restaurantToConfirm: INRestaurant | null): INRestaurantResolutionResult;

	static disambiguationWithRestaurantsToDisambiguate(restaurantsToDisambiguate: NSArray<INRestaurant> | INRestaurant[]): INRestaurantResolutionResult;

	static needsValue(): INRestaurantResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INRestaurantResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedRestaurant(resolvedRestaurant: INRestaurant): INRestaurantResolutionResult;

	static unsupported(): INRestaurantResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INRestaurantResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INRestaurantResolutionResult {
	/** The initializer token objects INRestaurantResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class INResumeWorkoutIntent extends INIntent {

	readonly workoutName: INSpeakableString | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { workoutName: INSpeakableString | null; });

	constructor(args: interop.Args<{}, INResumeWorkoutIntent.Initializers>);

	initWithWorkoutName(workoutName: INSpeakableString | null): this;
}

export namespace INResumeWorkoutIntent {
	/** The initializer token objects INResumeWorkoutIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { workoutName: INSpeakableString | null; };
}

/**
 * @since 10.0
 */
export interface INResumeWorkoutIntentHandling extends NSObjectProtocol {

	confirmResumeWorkoutCompletion?(intent: INResumeWorkoutIntent, completion: (p1: INResumeWorkoutIntentResponse) => void): void;

	handleResumeWorkoutCompletion(intent: INResumeWorkoutIntent, completion: (p1: INResumeWorkoutIntentResponse) => void): void;

	resolveWorkoutNameForResumeWorkoutWithCompletion?(intent: INResumeWorkoutIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;
}
export var INResumeWorkoutIntentHandling: {

	prototype: INResumeWorkoutIntentHandling;
};

/**
 * @since 10.0
 */
export var INResumeWorkoutIntentIdentifier: string;

/**
 * @since 10.0
 */
export class INResumeWorkoutIntentResponse extends INIntentResponse {

	readonly code: INResumeWorkoutIntentResponseCode;

	constructor(o: { code: INResumeWorkoutIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INResumeWorkoutIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INResumeWorkoutIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INResumeWorkoutIntentResponse {
	/** The initializer token objects INResumeWorkoutIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INResumeWorkoutIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum INResumeWorkoutIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	ContinueInApp = 2,

	Failure = 3,

	FailureRequiringAppLaunch = 4,

	FailureNoMatchingWorkout = 5,

	HandleInApp = 6,

	Success = 7
}

/**
 * @since 10.0
 */
export class INRideCompletionStatus extends NSObject implements NSCopying, NSSecureCoding {

	static canceledByService(): INRideCompletionStatus;

	static canceledByUser(): INRideCompletionStatus;

	static canceledMissedPickup(): INRideCompletionStatus;

	static completed(): INRideCompletionStatus;

	/**
	 * @since 11.0
	 */
	static completedWithOutstandingFeedbackType(feedbackType: INRideFeedbackTypeOptions): INRideCompletionStatus;

	static completedWithOutstandingPaymentAmount(outstandingPaymentAmount: INCurrencyAmount): INRideCompletionStatus;

	static completedWithSettledPaymentAmount(settledPaymentAmount: INCurrencyAmount): INRideCompletionStatus;

	readonly canceled: boolean;

	readonly completed: boolean;

	completionUserActivity: NSUserActivity | null;

	/**
	 * @since 11.0
	 */
	defaultTippingOptions: NSSet<INCurrencyAmount> | null;

	/**
	 * @since 11.0
	 */
	readonly feedbackType: INRideFeedbackTypeOptions;

	readonly missedPickup: boolean;

	readonly outstanding: boolean;

	readonly paymentAmount: INCurrencyAmount | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INRideCompletionStatus.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace INRideCompletionStatus {
	/** The initializer token objects INRideCompletionStatus answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class INRideDriver extends INPerson implements NSCopying, NSSecureCoding {

	readonly phoneNumber: string | null;

	readonly rating: string | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	constructor(o: { handle: string; displayName: string | null; contactIdentifier: string | null; }); // inherited from INPerson

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	constructor(o: { handle: string; displayName: string | null; image: INImage | null; rating: string | null; phoneNumber: string | null; });

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	constructor(o: { handle: string; nameComponents: NSPersonNameComponents; contactIdentifier: string | null; }); // inherited from INPerson

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	constructor(o: { handle: string; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; }); // inherited from INPerson

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	constructor(o: { handle: string; nameComponents: NSPersonNameComponents; image: INImage | null; rating: string | null; phoneNumber: string | null; });

	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; }); // inherited from INPerson

	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; aliases: NSArray<INPersonHandle> | INPersonHandle[] | null; suggestionType: INPersonSuggestionType; }); // inherited from INPerson

	/**
	 * @since 15.0
	 */
	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isContactSuggestion: boolean; suggestionType: INPersonSuggestionType; }); // inherited from INPerson

	/**
	 * @since 12.0
	 */
	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isMe: boolean; }); // inherited from INPerson

	/**
	 * @since 15.0
	 */
	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isMe: boolean; suggestionType: INPersonSuggestionType; }); // inherited from INPerson

	/**
	 * @since 14.0
	 */
	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; relationship: string | null; }); // inherited from INPerson

	/**
	 * @since 10.0
	 * @deprecated 10.2
	 */
	constructor(o: { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; rating: string | null; phoneNumber: string | null; });

	/**
	 * @since 10.2
	 */
	constructor(o: { phoneNumber: string; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; rating: string | null; });

	constructor(args: interop.Args<{}, INRideDriver.Initializers>);

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	initWithHandleDisplayNameImageRatingPhoneNumber(handle: string, displayName: string | null, image: INImage | null, rating: string | null, phoneNumber: string | null): this;

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	initWithHandleNameComponentsImageRatingPhoneNumber(handle: string, nameComponents: NSPersonNameComponents, image: INImage | null, rating: string | null, phoneNumber: string | null): this;

	/**
	 * @since 10.0
	 * @deprecated 10.2
	 */
	initWithPersonHandleNameComponentsDisplayNameImageRatingPhoneNumber(personHandle: INPersonHandle, nameComponents: NSPersonNameComponents | null, displayName: string | null, image: INImage | null, rating: string | null, phoneNumber: string | null): this;

	/**
	 * @since 10.2
	 */
	initWithPhoneNumberNameComponentsDisplayNameImageRating(phoneNumber: string, nameComponents: NSPersonNameComponents | null, displayName: string | null, image: INImage | null, rating: string | null): this;
}

export namespace INRideDriver {
	/** The initializer token objects INRideDriver answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { handle: string; displayName: string | null; contactIdentifier: string | null; } | { handle: string; displayName: string | null; image: INImage | null; rating: string | null; phoneNumber: string | null; } | { handle: string; nameComponents: NSPersonNameComponents; contactIdentifier: string | null; } | { handle: string; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; } | { handle: string; nameComponents: NSPersonNameComponents; image: INImage | null; rating: string | null; phoneNumber: string | null; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; aliases: NSArray<INPersonHandle> | INPersonHandle[] | null; suggestionType: INPersonSuggestionType; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isContactSuggestion: boolean; suggestionType: INPersonSuggestionType; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isMe: boolean; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; isMe: boolean; suggestionType: INPersonSuggestionType; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; contactIdentifier: string | null; customIdentifier: string | null; relationship: string | null; } | { personHandle: INPersonHandle; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; rating: string | null; phoneNumber: string | null; } | { phoneNumber: string; nameComponents: NSPersonNameComponents | null; displayName: string | null; image: INImage | null; rating: string | null; };
}

/**
 * @since 10.0
 */
export class INRideFareLineItem extends NSObject implements NSCopying, NSSecureCoding {

	readonly currencyCode: string;

	readonly price: NSDecimalNumber;

	readonly title: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { title: string; price: NSDecimalNumber; currencyCode: string; });

	constructor(args: interop.Args<{}, INRideFareLineItem.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTitlePriceCurrencyCode(title: string, price: NSDecimalNumber, currencyCode: string): this;
}

export namespace INRideFareLineItem {
	/** The initializer token objects INRideFareLineItem answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { title: string; price: NSDecimalNumber; currencyCode: string; };
}

/**
 * @since 11.0
 */
export const enum INRideFeedbackTypeOptions {

	Rate = 1,

	Tip = 2
}

/**
 * @since 10.0
 */
export class INRideOption extends NSObject implements NSCopying, NSSecureCoding {

	availablePartySizeOptions: NSArray<INRidePartySizeOption> | null;

	availablePartySizeOptionsSelectionPrompt: string | null;

	disclaimerMessage: string | null;

	estimatedPickupDate: Date;

	fareLineItems: NSArray<INRideFareLineItem> | null;

	identifier: string | null;

	name: string;

	priceRange: INPriceRange | null;

	specialPricing: string | null;

	specialPricingBadgeImage: INImage | null;

	userActivityForBookingInApplication: NSUserActivity | null;

	usesMeteredFare: number | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { name: string; estimatedPickupDate: Date; });

	constructor(args: interop.Args<{}, INRideOption.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithNameEstimatedPickupDate(name: string, estimatedPickupDate: Date): this;
}

export namespace INRideOption {
	/** The initializer token objects INRideOption answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { name: string; estimatedPickupDate: Date; };
}

/**
 * @since 10.0
 */
export class INRidePartySizeOption extends NSObject implements NSCopying, NSSecureCoding {

	readonly partySizeRange: NSRange;

	readonly priceRange: INPriceRange | null;

	readonly sizeDescription: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { partySizeRange: NSRange; sizeDescription: string; priceRange: INPriceRange | null; });

	constructor(args: interop.Args<{}, INRidePartySizeOption.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithPartySizeRangeSizeDescriptionPriceRange(partySizeRange: NSRange, sizeDescription: string, priceRange: INPriceRange | null): this;
}

export namespace INRidePartySizeOption {
	/** The initializer token objects INRidePartySizeOption answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { partySizeRange: NSRange; sizeDescription: string; priceRange: INPriceRange | null; };
}

/**
 * @since 10.0
 */
export const enum INRidePhase {

	Unknown = 0,

	Received = 1,

	Confirmed = 2,

	Ongoing = 3,

	Completed = 4,

	ApproachingPickup = 5,

	Pickup = 6
}

/**
 * @since 10.0
 */
export class INRideStatus extends NSObject implements NSCopying, NSSecureCoding {

	additionalActionActivities: NSArray<NSUserActivity> | null;

	completionStatus: INRideCompletionStatus | null;

	driver: INRideDriver | null;

	dropOffLocation: CLPlacemark | null;

	estimatedDropOffDate: Date | null;

	estimatedPickupDate: Date | null;

	estimatedPickupEndDate: Date | null;

	phase: INRidePhase;

	pickupLocation: CLPlacemark | null;

	rideIdentifier: string | null;

	rideOption: INRideOption | null;

	/**
	 * @since 10.3
	 */
	scheduledPickupTime: INDateComponentsRange | null;

	userActivityForCancelingInApplication: NSUserActivity | null;

	vehicle: INRideVehicle | null;

	waypoints: NSArray<CLPlacemark> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INRideStatus.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace INRideStatus {
	/** The initializer token objects INRideStatus answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class INRideVehicle extends NSObject implements NSCopying, NSSecureCoding {

	location: CLLocation | null;

	manufacturer: string | null;

	mapAnnotationImage: INImage | null;

	model: string | null;

	registrationPlate: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INRideVehicle.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace INRideVehicle {
	/** The initializer token objects INRideVehicle answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 * @deprecated 13.0
 */
export interface INRidesharingDomainHandling extends INCancelRideIntentHandling, INGetRideStatusIntentHandling, INListRideOptionsIntentHandling, INRequestRideIntentHandling, INSendRideFeedbackIntentHandling {
}
export var INRidesharingDomainHandling: {

	prototype: INRidesharingDomainHandling;
};

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSaveProfileInCarIntent extends INIntent {

	/**
	 * @since 10.0
	 * @deprecated 10.2
	 */
	readonly profileLabel: string | null;

	/**
	 * @since 10.2
	 */
	readonly profileName: string | null;

	readonly profileNumber: number | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.0
	 * @deprecated 10.2
	 */
	constructor(o: { profileNumber: number | null; profileLabel: string | null; });

	/**
	 * @since 10.2
	 */
	constructor(o: { profileNumber: number | null; profileName: string | null; });

	constructor(args: interop.Args<{}, INSaveProfileInCarIntent.Initializers>);

	/**
	 * @since 10.0
	 * @deprecated 10.2
	 */
	initWithProfileNumberProfileLabel(profileNumber: number | null, profileLabel: string | null): this;

	/**
	 * @since 10.2
	 */
	initWithProfileNumberProfileName(profileNumber: number | null, profileName: string | null): this;
}

export namespace INSaveProfileInCarIntent {
	/** The initializer token objects INSaveProfileInCarIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { profileNumber: number | null; profileLabel: string | null; } | { profileNumber: number | null; profileName: string | null; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export interface INSaveProfileInCarIntentHandling extends NSObjectProtocol {

	confirmSaveProfileInCarCompletion?(intent: INSaveProfileInCarIntent, completion: (p1: INSaveProfileInCarIntentResponse) => void): void;

	handleSaveProfileInCarCompletion(intent: INSaveProfileInCarIntent, completion: (p1: INSaveProfileInCarIntentResponse) => void): void;

	/**
	 * @since 10.2
	 */
	resolveProfileNameForSaveProfileInCarWithCompletion?(intent: INSaveProfileInCarIntent, completion: (p1: INStringResolutionResult) => void): void;

	resolveProfileNumberForSaveProfileInCarWithCompletion?(intent: INSaveProfileInCarIntent, completion: (p1: INIntegerResolutionResult) => void): void;
}
export var INSaveProfileInCarIntentHandling: {

	prototype: INSaveProfileInCarIntentHandling;
};

/**
 * @since 10.0
 */
export var INSaveProfileInCarIntentIdentifier: string;

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSaveProfileInCarIntentResponse extends INIntentResponse {

	readonly code: INSaveProfileInCarIntentResponseCode;

	constructor(o: { code: INSaveProfileInCarIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSaveProfileInCarIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSaveProfileInCarIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSaveProfileInCarIntentResponse {
	/** The initializer token objects INSaveProfileInCarIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSaveProfileInCarIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INSaveProfileInCarIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSearchCallHistoryIntent extends INIntent {

	readonly callCapabilities: INCallCapabilityOptions;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	readonly callType: INCallRecordType;

	/**
	 * @since 11.0
	 */
	readonly callTypes: INCallRecordTypeOptions;

	readonly dateCreated: INDateComponentsRange | null;

	readonly recipient: INPerson | null;

	/**
	 * @since 11.0
	 */
	readonly unseen: number | null;

	constructor(); // inherited from NSObject

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	constructor(o: { callType: INCallRecordType; dateCreated: INDateComponentsRange | null; recipient: INPerson | null; callCapabilities: INCallCapabilityOptions; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 11.0
	 */
	constructor(o: { dateCreated: INDateComponentsRange | null; recipient: INPerson | null; callCapabilities: INCallCapabilityOptions; callTypes: INCallRecordTypeOptions; unseen: number | null; });

	constructor(args: interop.Args<{}, INSearchCallHistoryIntent.Initializers>);

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	initWithCallTypeDateCreatedRecipientCallCapabilities(callType: INCallRecordType, dateCreated: INDateComponentsRange | null, recipient: INPerson | null, callCapabilities: INCallCapabilityOptions): this;

	/**
	 * @since 11.0
	 */
	initWithDateCreatedRecipientCallCapabilitiesCallTypesUnseen(dateCreated: INDateComponentsRange | null, recipient: INPerson | null, callCapabilities: INCallCapabilityOptions, callTypes: INCallRecordTypeOptions, unseen: number | null): this;
}

export namespace INSearchCallHistoryIntent {
	/** The initializer token objects INSearchCallHistoryIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { callType: INCallRecordType; dateCreated: INDateComponentsRange | null; recipient: INPerson | null; callCapabilities: INCallCapabilityOptions; } | { coder: NSCoder; } | { dateCreated: INDateComponentsRange | null; recipient: INPerson | null; callCapabilities: INCallCapabilityOptions; callTypes: INCallRecordTypeOptions; unseen: number | null; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export interface INSearchCallHistoryIntentHandling extends NSObjectProtocol {

	confirmSearchCallHistoryCompletion?(intent: INSearchCallHistoryIntent, completion: (p1: INSearchCallHistoryIntentResponse) => void): void;

	handleSearchCallHistoryCompletion(intent: INSearchCallHistoryIntent, completion: (p1: INSearchCallHistoryIntentResponse) => void): void;

	resolveCallTypeForSearchCallHistoryWithCompletion?(intent: INSearchCallHistoryIntent, completion: (p1: INCallRecordTypeResolutionResult) => void): void;

	/**
	 * @since 11.0
	 */
	resolveCallTypesForSearchCallHistoryWithCompletion?(intent: INSearchCallHistoryIntent, completion: (p1: INCallRecordTypeOptionsResolutionResult) => void): void;

	resolveDateCreatedForSearchCallHistoryWithCompletion?(intent: INSearchCallHistoryIntent, completion: (p1: INDateComponentsRangeResolutionResult) => void): void;

	resolveRecipientForSearchCallHistoryWithCompletion?(intent: INSearchCallHistoryIntent, completion: (p1: INPersonResolutionResult) => void): void;

	/**
	 * @since 11.0
	 */
	resolveUnseenForSearchCallHistoryWithCompletion?(intent: INSearchCallHistoryIntent, completion: (p1: INBooleanResolutionResult) => void): void;
}
export var INSearchCallHistoryIntentHandling: {

	prototype: INSearchCallHistoryIntentHandling;
};

/**
 * @since 10.0
 */
export var INSearchCallHistoryIntentIdentifier: string;

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSearchCallHistoryIntentResponse extends INIntentResponse {

	/**
	 * @since 11.0
	 */
	callRecords: NSArray<INCallRecord> | null;

	readonly code: INSearchCallHistoryIntentResponseCode;

	constructor(o: { code: INSearchCallHistoryIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSearchCallHistoryIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSearchCallHistoryIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSearchCallHistoryIntentResponse {
	/** The initializer token objects INSearchCallHistoryIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSearchCallHistoryIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INSearchCallHistoryIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	ContinueInApp = 2,

	Failure = 3,

	FailureRequiringAppLaunch = 4,

	FailureAppConfigurationRequired = 5,

	InProgress = 6,

	Success = 7
}

/**
 * @since 11.0
 */
export class INSearchForAccountsIntent extends INIntent {

	readonly accountNickname: INSpeakableString | null;

	readonly accountType: INAccountType;

	readonly organizationName: INSpeakableString | null;

	readonly requestedBalanceType: INBalanceType;

	constructor(); // inherited from NSObject

	constructor(o: { accountNickname: INSpeakableString | null; accountType: INAccountType; organizationName: INSpeakableString | null; requestedBalanceType: INBalanceType; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSearchForAccountsIntent.Initializers>);

	initWithAccountNicknameAccountTypeOrganizationNameRequestedBalanceType(accountNickname: INSpeakableString | null, accountType: INAccountType, organizationName: INSpeakableString | null, requestedBalanceType: INBalanceType): this;
}

export namespace INSearchForAccountsIntent {
	/** The initializer token objects INSearchForAccountsIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { accountNickname: INSpeakableString | null; accountType: INAccountType; organizationName: INSpeakableString | null; requestedBalanceType: INBalanceType; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export interface INSearchForAccountsIntentHandling extends NSObjectProtocol {

	confirmSearchForAccountsCompletion?(intent: INSearchForAccountsIntent, completion: (p1: INSearchForAccountsIntentResponse) => void): void;

	handleSearchForAccountsCompletion(intent: INSearchForAccountsIntent, completion: (p1: INSearchForAccountsIntentResponse) => void): void;

	resolveAccountNicknameForSearchForAccountsWithCompletion?(intent: INSearchForAccountsIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;

	resolveAccountTypeForSearchForAccountsWithCompletion?(intent: INSearchForAccountsIntent, completion: (p1: INAccountTypeResolutionResult) => void): void;

	resolveOrganizationNameForSearchForAccountsWithCompletion?(intent: INSearchForAccountsIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;

	resolveRequestedBalanceTypeForSearchForAccountsWithCompletion?(intent: INSearchForAccountsIntent, completion: (p1: INBalanceTypeResolutionResult) => void): void;
}
export var INSearchForAccountsIntentHandling: {

	prototype: INSearchForAccountsIntentHandling;
};

/**
 * @since 11.0
 */
export class INSearchForAccountsIntentResponse extends INIntentResponse {

	accounts: NSArray<INPaymentAccount> | null;

	readonly code: INSearchForAccountsIntentResponseCode;

	constructor(o: { code: INSearchForAccountsIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSearchForAccountsIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSearchForAccountsIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSearchForAccountsIntentResponse {
	/** The initializer token objects INSearchForAccountsIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSearchForAccountsIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export const enum INSearchForAccountsIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureCredentialsUnverified = 6,

	FailureAccountNotFound = 7,

	FailureTermsAndConditionsAcceptanceRequired = 8,

	FailureNotEligible = 9
}

/**
 * @since 10.3
 * @deprecated 15.0
 */
export class INSearchForBillsIntent extends INIntent {

	readonly billPayee: INBillPayee | null;

	readonly billType: INBillType;

	readonly dueDateRange: INDateComponentsRange | null;

	readonly paymentDateRange: INDateComponentsRange | null;

	readonly status: INPaymentStatus;

	constructor(); // inherited from NSObject

	constructor(o: { billPayee: INBillPayee | null; paymentDateRange: INDateComponentsRange | null; billType: INBillType; status: INPaymentStatus; dueDateRange: INDateComponentsRange | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSearchForBillsIntent.Initializers>);

	initWithBillPayeePaymentDateRangeBillTypeStatusDueDateRange(billPayee: INBillPayee | null, paymentDateRange: INDateComponentsRange | null, billType: INBillType, status: INPaymentStatus, dueDateRange: INDateComponentsRange | null): this;
}

export namespace INSearchForBillsIntent {
	/** The initializer token objects INSearchForBillsIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { billPayee: INBillPayee | null; paymentDateRange: INDateComponentsRange | null; billType: INBillType; status: INPaymentStatus; dueDateRange: INDateComponentsRange | null; } | { coder: NSCoder; };
}

/**
 * @since 10.3
 * @deprecated 15.0
 */
export interface INSearchForBillsIntentHandling extends NSObjectProtocol {

	confirmSearchForBillsCompletion?(intent: INSearchForBillsIntent, completion: (p1: INSearchForBillsIntentResponse) => void): void;

	handleSearchForBillsCompletion(intent: INSearchForBillsIntent, completion: (p1: INSearchForBillsIntentResponse) => void): void;

	resolveBillPayeeForSearchForBillsWithCompletion?(intent: INSearchForBillsIntent, completion: (p1: INBillPayeeResolutionResult) => void): void;

	resolveBillTypeForSearchForBillsWithCompletion?(intent: INSearchForBillsIntent, completion: (p1: INBillTypeResolutionResult) => void): void;

	resolveDueDateRangeForSearchForBillsWithCompletion?(intent: INSearchForBillsIntent, completion: (p1: INDateComponentsRangeResolutionResult) => void): void;

	resolvePaymentDateRangeForSearchForBillsWithCompletion?(intent: INSearchForBillsIntent, completion: (p1: INDateComponentsRangeResolutionResult) => void): void;

	resolveStatusForSearchForBillsWithCompletion?(intent: INSearchForBillsIntent, completion: (p1: INPaymentStatusResolutionResult) => void): void;
}
export var INSearchForBillsIntentHandling: {

	prototype: INSearchForBillsIntentHandling;
};

/**
 * @since 10.3
 * @deprecated 15.0
 */
export class INSearchForBillsIntentResponse extends INIntentResponse {

	bills: NSArray<INBillDetails> | null;

	readonly code: INSearchForBillsIntentResponseCode;

	constructor(o: { code: INSearchForBillsIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSearchForBillsIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSearchForBillsIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSearchForBillsIntentResponse {
	/** The initializer token objects INSearchForBillsIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSearchForBillsIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.3
 * @deprecated 15.0
 */
export const enum INSearchForBillsIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureCredentialsUnverified = 6,

	FailureBillNotFound = 7
}

/**
 * @since 13.0
 */
export class INSearchForMediaIntent extends INIntent {

	readonly mediaItems: NSArray<INMediaItem> | null;

	readonly mediaSearch: INMediaSearch | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { mediaItems: NSArray<INMediaItem> | INMediaItem[] | null; mediaSearch: INMediaSearch | null; });

	constructor(args: interop.Args<{}, INSearchForMediaIntent.Initializers>);

	initWithMediaItemsMediaSearch(mediaItems: NSArray<INMediaItem> | INMediaItem[] | null, mediaSearch: INMediaSearch | null): this;
}

export namespace INSearchForMediaIntent {
	/** The initializer token objects INSearchForMediaIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { mediaItems: NSArray<INMediaItem> | INMediaItem[] | null; mediaSearch: INMediaSearch | null; };
}

/**
 * @since 13.0
 */
export interface INSearchForMediaIntentHandling extends NSObjectProtocol {

	confirmSearchForMediaCompletion?(intent: INSearchForMediaIntent, completion: (p1: INSearchForMediaIntentResponse) => void): void;

	handleSearchForMediaCompletion(intent: INSearchForMediaIntent, completion: (p1: INSearchForMediaIntentResponse) => void): void;

	resolveMediaItemsForSearchForMediaWithCompletion?(intent: INSearchForMediaIntent, completion: (p1: NSArray<INSearchForMediaMediaItemResolutionResult>) => void): void;
}
export var INSearchForMediaIntentHandling: {

	prototype: INSearchForMediaIntentHandling;
};

/**
 * @since 13.0
 */
export class INSearchForMediaIntentResponse extends INIntentResponse {

	readonly code: INSearchForMediaIntentResponseCode;

	mediaItems: NSArray<INMediaItem> | null;

	constructor(o: { code: INSearchForMediaIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSearchForMediaIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSearchForMediaIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSearchForMediaIntentResponse {
	/** The initializer token objects INSearchForMediaIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSearchForMediaIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export const enum INSearchForMediaIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	ContinueInApp = 2,

	InProgress = 3,

	Success = 4,

	Failure = 5,

	FailureRequiringAppLaunch = 6
}

/**
 * @since 13.0
 */
export class INSearchForMediaMediaItemResolutionResult extends INMediaItemResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INSearchForMediaMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithMediaItemToConfirm(mediaItemToConfirm: INMediaItem | null): INSearchForMediaMediaItemResolutionResult; // inherited from INMediaItemResolutionResult

	static disambiguationWithMediaItemsToDisambiguate(mediaItemsToDisambiguate: NSArray<INMediaItem> | INMediaItem[]): INSearchForMediaMediaItemResolutionResult; // inherited from INMediaItemResolutionResult

	static needsValue(): INSearchForMediaMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INSearchForMediaMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedMediaItem(resolvedMediaItem: INMediaItem): INSearchForMediaMediaItemResolutionResult; // inherited from INMediaItemResolutionResult

	static unsupported(): INSearchForMediaMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INSearchForMediaMediaItemUnsupportedReason): INSearchForMediaMediaItemResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INSearchForMediaMediaItemResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { mediaItemResolutionResult: INMediaItemResolutionResult; });

	constructor(args: interop.Args<{}, INSearchForMediaMediaItemResolutionResult.Initializers>);

	initWithMediaItemResolutionResult(mediaItemResolutionResult: INMediaItemResolutionResult): this;
}

export namespace INSearchForMediaMediaItemResolutionResult {
	/** The initializer token objects INSearchForMediaMediaItemResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { mediaItemResolutionResult: INMediaItemResolutionResult; };
}

/**
 * @since 13.0
 */
export const enum INSearchForMediaMediaItemUnsupportedReason {

	LoginRequired = 1,

	SubscriptionRequired = 2,

	UnsupportedMediaType = 3,

	ExplicitContentSettings = 4,

	CellularDataSettings = 5,

	RestrictedContent = 6,

	ServiceUnavailable = 7,

	RegionRestriction = 8
}

/**
 * @since 10.0
 */
export class INSearchForMessagesIntent extends INIntent {

	readonly attributes: INMessageAttributeOptions;

	/**
	 * @since 12.0
	 */
	readonly conversationIdentifiers: NSArray<string> | null;

	/**
	 * @since 12.0
	 */
	readonly conversationIdentifiersOperator: INConditionalOperator;

	readonly dateTimeRange: INDateComponentsRange | null;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	readonly groupNames: NSArray<string> | null;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	readonly groupNamesOperator: INConditionalOperator;

	readonly identifiers: NSArray<string> | null;

	readonly identifiersOperator: INConditionalOperator;

	readonly notificationIdentifiers: NSArray<string> | null;

	readonly notificationIdentifiersOperator: INConditionalOperator;

	readonly recipients: NSArray<INPerson> | null;

	readonly recipientsOperator: INConditionalOperator;

	readonly searchTerms: NSArray<string> | null;

	readonly searchTermsOperator: INConditionalOperator;

	readonly senders: NSArray<INPerson> | null;

	readonly sendersOperator: INConditionalOperator;

	/**
	 * @since 11.0
	 */
	readonly speakableGroupNames: NSArray<INSpeakableString> | null;

	/**
	 * @since 11.0
	 */
	readonly speakableGroupNamesOperator: INConditionalOperator;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	constructor(o: { recipients: NSArray<INPerson> | INPerson[] | null; senders: NSArray<INPerson> | INPerson[] | null; searchTerms: NSArray<string> | string[] | null; attributes: INMessageAttributeOptions; dateTimeRange: INDateComponentsRange | null; identifiers: NSArray<string> | string[] | null; notificationIdentifiers: NSArray<string> | string[] | null; groupNames: NSArray<string> | string[] | null; });

	/**
	 * @since 11.0
	 * @deprecated 12.0
	 */
	constructor(o: { recipients: NSArray<INPerson> | INPerson[] | null; senders: NSArray<INPerson> | INPerson[] | null; searchTerms: NSArray<string> | string[] | null; attributes: INMessageAttributeOptions; dateTimeRange: INDateComponentsRange | null; identifiers: NSArray<string> | string[] | null; notificationIdentifiers: NSArray<string> | string[] | null; speakableGroupNames: NSArray<INSpeakableString> | INSpeakableString[] | null; });

	/**
	 * @since 12.0
	 */
	constructor(o: { recipients: NSArray<INPerson> | INPerson[] | null; senders: NSArray<INPerson> | INPerson[] | null; searchTerms: NSArray<string> | string[] | null; attributes: INMessageAttributeOptions; dateTimeRange: INDateComponentsRange | null; identifiers: NSArray<string> | string[] | null; notificationIdentifiers: NSArray<string> | string[] | null; speakableGroupNames: NSArray<INSpeakableString> | INSpeakableString[] | null; conversationIdentifiers: NSArray<string> | string[] | null; });

	constructor(args: interop.Args<{}, INSearchForMessagesIntent.Initializers>);

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	initWithRecipientsSendersSearchTermsAttributesDateTimeRangeIdentifiersNotificationIdentifiersGroupNames(recipients: NSArray<INPerson> | INPerson[] | null, senders: NSArray<INPerson> | INPerson[] | null, searchTerms: NSArray<string> | string[] | null, attributes: INMessageAttributeOptions, dateTimeRange: INDateComponentsRange | null, identifiers: NSArray<string> | string[] | null, notificationIdentifiers: NSArray<string> | string[] | null, groupNames: NSArray<string> | string[] | null): this;

	/**
	 * @since 11.0
	 * @deprecated 12.0
	 */
	initWithRecipientsSendersSearchTermsAttributesDateTimeRangeIdentifiersNotificationIdentifiersSpeakableGroupNames(recipients: NSArray<INPerson> | INPerson[] | null, senders: NSArray<INPerson> | INPerson[] | null, searchTerms: NSArray<string> | string[] | null, attributes: INMessageAttributeOptions, dateTimeRange: INDateComponentsRange | null, identifiers: NSArray<string> | string[] | null, notificationIdentifiers: NSArray<string> | string[] | null, speakableGroupNames: NSArray<INSpeakableString> | INSpeakableString[] | null): this;

	/**
	 * @since 12.0
	 */
	initWithRecipientsSendersSearchTermsAttributesDateTimeRangeIdentifiersNotificationIdentifiersSpeakableGroupNamesConversationIdentifiers(recipients: NSArray<INPerson> | INPerson[] | null, senders: NSArray<INPerson> | INPerson[] | null, searchTerms: NSArray<string> | string[] | null, attributes: INMessageAttributeOptions, dateTimeRange: INDateComponentsRange | null, identifiers: NSArray<string> | string[] | null, notificationIdentifiers: NSArray<string> | string[] | null, speakableGroupNames: NSArray<INSpeakableString> | INSpeakableString[] | null, conversationIdentifiers: NSArray<string> | string[] | null): this;
}

export namespace INSearchForMessagesIntent {
	/** The initializer token objects INSearchForMessagesIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { recipients: NSArray<INPerson> | INPerson[] | null; senders: NSArray<INPerson> | INPerson[] | null; searchTerms: NSArray<string> | string[] | null; attributes: INMessageAttributeOptions; dateTimeRange: INDateComponentsRange | null; identifiers: NSArray<string> | string[] | null; notificationIdentifiers: NSArray<string> | string[] | null; groupNames: NSArray<string> | string[] | null; } | { recipients: NSArray<INPerson> | INPerson[] | null; senders: NSArray<INPerson> | INPerson[] | null; searchTerms: NSArray<string> | string[] | null; attributes: INMessageAttributeOptions; dateTimeRange: INDateComponentsRange | null; identifiers: NSArray<string> | string[] | null; notificationIdentifiers: NSArray<string> | string[] | null; speakableGroupNames: NSArray<INSpeakableString> | INSpeakableString[] | null; } | { recipients: NSArray<INPerson> | INPerson[] | null; senders: NSArray<INPerson> | INPerson[] | null; searchTerms: NSArray<string> | string[] | null; attributes: INMessageAttributeOptions; dateTimeRange: INDateComponentsRange | null; identifiers: NSArray<string> | string[] | null; notificationIdentifiers: NSArray<string> | string[] | null; speakableGroupNames: NSArray<INSpeakableString> | INSpeakableString[] | null; conversationIdentifiers: NSArray<string> | string[] | null; };
}

/**
 * @since 10.0
 */
export interface INSearchForMessagesIntentHandling extends NSObjectProtocol {

	confirmSearchForMessagesCompletion?(intent: INSearchForMessagesIntent, completion: (p1: INSearchForMessagesIntentResponse) => void): void;

	handleSearchForMessagesCompletion(intent: INSearchForMessagesIntent, completion: (p1: INSearchForMessagesIntentResponse) => void): void;

	resolveAttributesForSearchForMessagesWithCompletion?(intent: INSearchForMessagesIntent, completion: (p1: INMessageAttributeOptionsResolutionResult) => void): void;

	resolveDateTimeRangeForSearchForMessagesWithCompletion?(intent: INSearchForMessagesIntent, completion: (p1: INDateComponentsRangeResolutionResult) => void): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	resolveGroupNamesForSearchForMessagesWithCompletion?(intent: INSearchForMessagesIntent, completion: (p1: NSArray<INStringResolutionResult>) => void): void;

	resolveRecipientsForSearchForMessagesWithCompletion?(intent: INSearchForMessagesIntent, completion: (p1: NSArray<INPersonResolutionResult>) => void): void;

	resolveSendersForSearchForMessagesWithCompletion?(intent: INSearchForMessagesIntent, completion: (p1: NSArray<INPersonResolutionResult>) => void): void;

	/**
	 * @since 11.0
	 */
	resolveSpeakableGroupNamesForSearchForMessagesWithCompletion?(intent: INSearchForMessagesIntent, completion: (p1: NSArray<INSpeakableStringResolutionResult>) => void): void;
}
export var INSearchForMessagesIntentHandling: {

	prototype: INSearchForMessagesIntentHandling;
};

/**
 * @since 10.0
 */
export var INSearchForMessagesIntentIdentifier: string;

/**
 * @since 10.0
 */
export class INSearchForMessagesIntentResponse extends INIntentResponse {

	readonly code: INSearchForMessagesIntentResponseCode;

	messages: NSArray<INMessage> | null;

	constructor(o: { code: INSearchForMessagesIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSearchForMessagesIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSearchForMessagesIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSearchForMessagesIntentResponse {
	/** The initializer token objects INSearchForMessagesIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSearchForMessagesIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum INSearchForMessagesIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureMessageServiceNotAvailable = 6,

	FailureMessageTooManyResults = 7,

	FailureRequiringInAppAuthentication = 8
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INSearchForNotebookItemsIntent extends INIntent {

	readonly content: string | null;

	readonly dateSearchType: INDateSearchType;

	readonly dateTime: INDateComponentsRange | null;

	readonly itemType: INNotebookItemType;

	readonly location: CLPlacemark | null;

	readonly locationSearchType: INLocationSearchType;

	/**
	 * @since 11.2
	 */
	readonly notebookItemIdentifier: string | null;

	readonly status: INTaskStatus;

	/**
	 * @since 13.0
	 */
	readonly taskPriority: INTaskPriority;

	/**
	 * @since 13.0
	 */
	readonly temporalEventTriggerTypes: INTemporalEventTriggerTypeOptions;

	readonly title: INSpeakableString | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 11.0
	 * @deprecated 11.2
	 */
	constructor(o: { title: INSpeakableString | null; content: string | null; itemType: INNotebookItemType; status: INTaskStatus; location: CLPlacemark | null; locationSearchType: INLocationSearchType; dateTime: INDateComponentsRange | null; dateSearchType: INDateSearchType; });

	/**
	 * @since 11.2
	 * @deprecated 13.0
	 */
	constructor(o: { title: INSpeakableString | null; content: string | null; itemType: INNotebookItemType; status: INTaskStatus; location: CLPlacemark | null; locationSearchType: INLocationSearchType; dateTime: INDateComponentsRange | null; dateSearchType: INDateSearchType; notebookItemIdentifier: string | null; });

	/**
	 * @since 13.0
	 */
	constructor(o: { title: INSpeakableString | null; content: string | null; itemType: INNotebookItemType; status: INTaskStatus; location: CLPlacemark | null; locationSearchType: INLocationSearchType; dateTime: INDateComponentsRange | null; dateSearchType: INDateSearchType; temporalEventTriggerTypes: INTemporalEventTriggerTypeOptions; taskPriority: INTaskPriority; notebookItemIdentifier: string | null; });

	constructor(args: interop.Args<{}, INSearchForNotebookItemsIntent.Initializers>);

	/**
	 * @since 11.0
	 * @deprecated 11.2
	 */
	initWithTitleContentItemTypeStatusLocationLocationSearchTypeDateTimeDateSearchType(title: INSpeakableString | null, content: string | null, itemType: INNotebookItemType, status: INTaskStatus, location: CLPlacemark | null, locationSearchType: INLocationSearchType, dateTime: INDateComponentsRange | null, dateSearchType: INDateSearchType): this;

	/**
	 * @since 11.2
	 * @deprecated 13.0
	 */
	initWithTitleContentItemTypeStatusLocationLocationSearchTypeDateTimeDateSearchTypeNotebookItemIdentifier(title: INSpeakableString | null, content: string | null, itemType: INNotebookItemType, status: INTaskStatus, location: CLPlacemark | null, locationSearchType: INLocationSearchType, dateTime: INDateComponentsRange | null, dateSearchType: INDateSearchType, notebookItemIdentifier: string | null): this;

	/**
	 * @since 13.0
	 */
	initWithTitleContentItemTypeStatusLocationLocationSearchTypeDateTimeDateSearchTypeTemporalEventTriggerTypesTaskPriorityNotebookItemIdentifier(title: INSpeakableString | null, content: string | null, itemType: INNotebookItemType, status: INTaskStatus, location: CLPlacemark | null, locationSearchType: INLocationSearchType, dateTime: INDateComponentsRange | null, dateSearchType: INDateSearchType, temporalEventTriggerTypes: INTemporalEventTriggerTypeOptions, taskPriority: INTaskPriority, notebookItemIdentifier: string | null): this;
}

export namespace INSearchForNotebookItemsIntent {
	/** The initializer token objects INSearchForNotebookItemsIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { title: INSpeakableString | null; content: string | null; itemType: INNotebookItemType; status: INTaskStatus; location: CLPlacemark | null; locationSearchType: INLocationSearchType; dateTime: INDateComponentsRange | null; dateSearchType: INDateSearchType; } | { title: INSpeakableString | null; content: string | null; itemType: INNotebookItemType; status: INTaskStatus; location: CLPlacemark | null; locationSearchType: INLocationSearchType; dateTime: INDateComponentsRange | null; dateSearchType: INDateSearchType; notebookItemIdentifier: string | null; } | { title: INSpeakableString | null; content: string | null; itemType: INNotebookItemType; status: INTaskStatus; location: CLPlacemark | null; locationSearchType: INLocationSearchType; dateTime: INDateComponentsRange | null; dateSearchType: INDateSearchType; temporalEventTriggerTypes: INTemporalEventTriggerTypeOptions; taskPriority: INTaskPriority; notebookItemIdentifier: string | null; };
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export interface INSearchForNotebookItemsIntentHandling extends NSObjectProtocol {

	confirmSearchForNotebookItemsCompletion?(intent: INSearchForNotebookItemsIntent, completion: (p1: INSearchForNotebookItemsIntentResponse) => void): void;

	handleSearchForNotebookItemsCompletion(intent: INSearchForNotebookItemsIntent, completion: (p1: INSearchForNotebookItemsIntentResponse) => void): void;

	resolveContentForSearchForNotebookItemsWithCompletion?(intent: INSearchForNotebookItemsIntent, completion: (p1: INStringResolutionResult) => void): void;

	resolveDateSearchTypeForSearchForNotebookItemsWithCompletion?(intent: INSearchForNotebookItemsIntent, completion: (p1: INDateSearchTypeResolutionResult) => void): void;

	resolveDateTimeForSearchForNotebookItemsWithCompletion?(intent: INSearchForNotebookItemsIntent, completion: (p1: INDateComponentsRangeResolutionResult) => void): void;

	resolveItemTypeForSearchForNotebookItemsWithCompletion?(intent: INSearchForNotebookItemsIntent, completion: (p1: INNotebookItemTypeResolutionResult) => void): void;

	resolveLocationForSearchForNotebookItemsWithCompletion?(intent: INSearchForNotebookItemsIntent, completion: (p1: INPlacemarkResolutionResult) => void): void;

	resolveLocationSearchTypeForSearchForNotebookItemsWithCompletion?(intent: INSearchForNotebookItemsIntent, completion: (p1: INLocationSearchTypeResolutionResult) => void): void;

	resolveStatusForSearchForNotebookItemsWithCompletion?(intent: INSearchForNotebookItemsIntent, completion: (p1: INTaskStatusResolutionResult) => void): void;

	/**
	 * @since 13.0
	 */
	resolveTaskPriorityForSearchForNotebookItemsWithCompletion?(intent: INSearchForNotebookItemsIntent, completion: (p1: INTaskPriorityResolutionResult) => void): void;

	/**
	 * @since 13.0
	 */
	resolveTemporalEventTriggerTypesForSearchForNotebookItemsWithCompletion?(intent: INSearchForNotebookItemsIntent, completion: (p1: INTemporalEventTriggerTypeOptionsResolutionResult) => void): void;

	resolveTitleForSearchForNotebookItemsWithCompletion?(intent: INSearchForNotebookItemsIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;
}
export var INSearchForNotebookItemsIntentHandling: {

	prototype: INSearchForNotebookItemsIntentHandling;
};

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INSearchForNotebookItemsIntentResponse extends INIntentResponse {

	readonly code: INSearchForNotebookItemsIntentResponseCode;

	notes: NSArray<INNote> | null;

	sortType: INSortType;

	taskLists: NSArray<INTaskList> | null;

	tasks: NSArray<INTask> | null;

	constructor(o: { code: INSearchForNotebookItemsIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSearchForNotebookItemsIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSearchForNotebookItemsIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSearchForNotebookItemsIntentResponse {
	/** The initializer token objects INSearchForNotebookItemsIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSearchForNotebookItemsIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export const enum INSearchForNotebookItemsIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSearchForPhotosIntent extends INIntent {

	readonly albumName: string | null;

	readonly dateCreated: INDateComponentsRange | null;

	readonly excludedAttributes: INPhotoAttributeOptions;

	readonly includedAttributes: INPhotoAttributeOptions;

	readonly locationCreated: CLPlacemark | null;

	readonly peopleInPhoto: NSArray<INPerson> | null;

	readonly peopleInPhotoOperator: INConditionalOperator;

	readonly searchTerms: NSArray<string> | null;

	readonly searchTermsOperator: INConditionalOperator;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { dateCreated: INDateComponentsRange | null; locationCreated: CLPlacemark | null; albumName: string | null; searchTerms: NSArray<string> | string[] | null; includedAttributes: INPhotoAttributeOptions; excludedAttributes: INPhotoAttributeOptions; peopleInPhoto: NSArray<INPerson> | INPerson[] | null; });

	constructor(args: interop.Args<{}, INSearchForPhotosIntent.Initializers>);

	initWithDateCreatedLocationCreatedAlbumNameSearchTermsIncludedAttributesExcludedAttributesPeopleInPhoto(dateCreated: INDateComponentsRange | null, locationCreated: CLPlacemark | null, albumName: string | null, searchTerms: NSArray<string> | string[] | null, includedAttributes: INPhotoAttributeOptions, excludedAttributes: INPhotoAttributeOptions, peopleInPhoto: NSArray<INPerson> | INPerson[] | null): this;
}

export namespace INSearchForPhotosIntent {
	/** The initializer token objects INSearchForPhotosIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { dateCreated: INDateComponentsRange | null; locationCreated: CLPlacemark | null; albumName: string | null; searchTerms: NSArray<string> | string[] | null; includedAttributes: INPhotoAttributeOptions; excludedAttributes: INPhotoAttributeOptions; peopleInPhoto: NSArray<INPerson> | INPerson[] | null; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export interface INSearchForPhotosIntentHandling extends NSObjectProtocol {

	confirmSearchForPhotosCompletion?(intent: INSearchForPhotosIntent, completion: (p1: INSearchForPhotosIntentResponse) => void): void;

	handleSearchForPhotosCompletion(intent: INSearchForPhotosIntent, completion: (p1: INSearchForPhotosIntentResponse) => void): void;

	resolveAlbumNameForSearchForPhotosWithCompletion?(intent: INSearchForPhotosIntent, completion: (p1: INStringResolutionResult) => void): void;

	resolveDateCreatedForSearchForPhotosWithCompletion?(intent: INSearchForPhotosIntent, completion: (p1: INDateComponentsRangeResolutionResult) => void): void;

	resolveLocationCreatedForSearchForPhotosWithCompletion?(intent: INSearchForPhotosIntent, completion: (p1: INPlacemarkResolutionResult) => void): void;

	resolvePeopleInPhotoForSearchForPhotosWithCompletion?(intent: INSearchForPhotosIntent, completion: (p1: NSArray<INPersonResolutionResult>) => void): void;

	/**
	 * @since 11.0
	 * @deprecated 15.0
	 */
	resolveSearchTermsForSearchForPhotosWithCompletion?(intent: INSearchForPhotosIntent, completion: (p1: NSArray<INStringResolutionResult>) => void): void;
}
export var INSearchForPhotosIntentHandling: {

	prototype: INSearchForPhotosIntentHandling;
};

/**
 * @since 10.0
 */
export var INSearchForPhotosIntentIdentifier: string;

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSearchForPhotosIntentResponse extends INIntentResponse {

	readonly code: INSearchForPhotosIntentResponseCode;

	searchResultsCount: number | null;

	constructor(o: { code: INSearchForPhotosIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSearchForPhotosIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSearchForPhotosIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSearchForPhotosIntentResponse {
	/** The initializer token objects INSearchForPhotosIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSearchForPhotosIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INSearchForPhotosIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	ContinueInApp = 2,

	Failure = 3,

	FailureRequiringAppLaunch = 4,

	FailureAppConfigurationRequired = 5
}

/**
 * @since 13.0
 */
export class INSeat extends NSObject implements NSCopying, NSSecureCoding {

	readonly seatNumber: string | null;

	readonly seatRow: string | null;

	readonly seatSection: string | null;

	readonly seatingType: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { seatSection: string | null; seatRow: string | null; seatNumber: string | null; seatingType: string | null; });

	constructor(args: interop.Args<{}, INSeat.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSeatSectionSeatRowSeatNumberSeatingType(seatSection: string | null, seatRow: string | null, seatNumber: string | null, seatingType: string | null): this;
}

export namespace INSeat {
	/** The initializer token objects INSeat answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { seatSection: string | null; seatRow: string | null; seatNumber: string | null; seatingType: string | null; };
}

/**
 * @since 14.0
 */
export class INSendMessageAttachment extends NSObject {

	static attachmentWithAudioMessageFile(audioMessageFile: INFile): INSendMessageAttachment;

	readonly audioMessageFile: INFile | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, INSendMessageAttachment.Initializers>);
}

export namespace INSendMessageAttachment {
	/** The initializer token objects INSendMessageAttachment answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class INSendMessageIntent extends INIntent implements UNNotificationContentProviding {

	/**
	 * @since 14.0
	 */
	readonly attachments: NSArray<INSendMessageAttachment> | null;

	readonly content: string | null;

	/**
	 * @since 11.0
	 */
	readonly conversationIdentifier: string | null;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	readonly groupName: string | null;

	/**
	 * @since 14.0
	 */
	readonly outgoingMessageType: INOutgoingMessageType;

	readonly recipients: NSArray<INPerson> | null;

	readonly sender: INPerson | null;

	readonly serviceName: string | null;

	/**
	 * @since 11.0
	 */
	readonly speakableGroupName: INSpeakableString | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	constructor(o: { recipients: NSArray<INPerson> | INPerson[] | null; content: string | null; groupName: string | null; serviceName: string | null; sender: INPerson | null; });

	/**
	 * @since 11.0
	 * @deprecated 14.0
	 */
	constructor(o: { recipients: NSArray<INPerson> | INPerson[] | null; content: string | null; speakableGroupName: INSpeakableString | null; conversationIdentifier: string | null; serviceName: string | null; sender: INPerson | null; });

	/**
	 * @since 14.0
	 * @deprecated 14.0
	 */
	constructor(o: { recipients: NSArray<INPerson> | INPerson[] | null; outgoingMessageType: INOutgoingMessageType; content: string | null; speakableGroupName: INSpeakableString | null; conversationIdentifier: string | null; serviceName: string | null; sender: INPerson | null; });

	/**
	 * @since 14.0
	 */
	constructor(o: { recipients: NSArray<INPerson> | INPerson[] | null; outgoingMessageType: INOutgoingMessageType; content: string | null; speakableGroupName: INSpeakableString | null; conversationIdentifier: string | null; serviceName: string | null; sender: INPerson | null; attachments: NSArray<INSendMessageAttachment> | INSendMessageAttachment[] | null; });

	constructor(args: interop.Args<{}, INSendMessageIntent.Initializers>);

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	initWithRecipientsContentGroupNameServiceNameSender(recipients: NSArray<INPerson> | INPerson[] | null, content: string | null, groupName: string | null, serviceName: string | null, sender: INPerson | null): this;

	/**
	 * @since 11.0
	 * @deprecated 14.0
	 */
	initWithRecipientsContentSpeakableGroupNameConversationIdentifierServiceNameSender(recipients: NSArray<INPerson> | INPerson[] | null, content: string | null, speakableGroupName: INSpeakableString | null, conversationIdentifier: string | null, serviceName: string | null, sender: INPerson | null): this;

	/**
	 * @since 14.0
	 * @deprecated 14.0
	 */
	initWithRecipientsOutgoingMessageTypeContentSpeakableGroupNameConversationIdentifierServiceNameSender(recipients: NSArray<INPerson> | INPerson[] | null, outgoingMessageType: INOutgoingMessageType, content: string | null, speakableGroupName: INSpeakableString | null, conversationIdentifier: string | null, serviceName: string | null, sender: INPerson | null): this;

	/**
	 * @since 14.0
	 */
	initWithRecipientsOutgoingMessageTypeContentSpeakableGroupNameConversationIdentifierServiceNameSenderAttachments(recipients: NSArray<INPerson> | INPerson[] | null, outgoingMessageType: INOutgoingMessageType, content: string | null, speakableGroupName: INSpeakableString | null, conversationIdentifier: string | null, serviceName: string | null, sender: INPerson | null, attachments: NSArray<INSendMessageAttachment> | INSendMessageAttachment[] | null): this;
}

export namespace INSendMessageIntent {
	/** The initializer token objects INSendMessageIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { recipients: NSArray<INPerson> | INPerson[] | null; content: string | null; groupName: string | null; serviceName: string | null; sender: INPerson | null; } | { recipients: NSArray<INPerson> | INPerson[] | null; content: string | null; speakableGroupName: INSpeakableString | null; conversationIdentifier: string | null; serviceName: string | null; sender: INPerson | null; } | { recipients: NSArray<INPerson> | INPerson[] | null; outgoingMessageType: INOutgoingMessageType; content: string | null; speakableGroupName: INSpeakableString | null; conversationIdentifier: string | null; serviceName: string | null; sender: INPerson | null; } | { recipients: NSArray<INPerson> | INPerson[] | null; outgoingMessageType: INOutgoingMessageType; content: string | null; speakableGroupName: INSpeakableString | null; conversationIdentifier: string | null; serviceName: string | null; sender: INPerson | null; attachments: NSArray<INSendMessageAttachment> | INSendMessageAttachment[] | null; };
}

/**
 * @since 15.0
 */
export class INSendMessageIntentDonationMetadata extends INIntentDonationMetadata {

	mentionsCurrentUser: boolean;

	notifyRecipientAnyway: boolean;

	recipientCount: number;

	replyToCurrentUser: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSendMessageIntentDonationMetadata.Initializers>);
}

export namespace INSendMessageIntentDonationMetadata {
	/** The initializer token objects INSendMessageIntentDonationMetadata answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export interface INSendMessageIntentHandling extends NSObjectProtocol {

	confirmSendMessageCompletion?(intent: INSendMessageIntent, completion: (p1: INSendMessageIntentResponse) => void): void;

	handleSendMessageCompletion(intent: INSendMessageIntent, completion: (p1: INSendMessageIntentResponse) => void): void;

	resolveContentForSendMessageWithCompletion?(intent: INSendMessageIntent, completion: (p1: INStringResolutionResult) => void): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	resolveGroupNameForSendMessageWithCompletion?(intent: INSendMessageIntent, completion: (p1: INStringResolutionResult) => void): void;

	/**
	 * @since 14.0
	 */
	resolveOutgoingMessageTypeForSendMessageWithCompletion?(intent: INSendMessageIntent, completion: (p1: INOutgoingMessageTypeResolutionResult) => void): void;

	/**
	 * @since 11.0
	 */
	resolveRecipientsForSendMessageCompletion?(intent: INSendMessageIntent, completion: (p1: NSArray<INSendMessageRecipientResolutionResult>) => void): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	resolveRecipientsForSendMessageWithCompletion?(intent: INSendMessageIntent, completion: (p1: NSArray<INPersonResolutionResult>) => void): void;

	/**
	 * @since 11.0
	 */
	resolveSpeakableGroupNameForSendMessageWithCompletion?(intent: INSendMessageIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;
}
export var INSendMessageIntentHandling: {

	prototype: INSendMessageIntentHandling;
};

/**
 * @since 10.0
 */
export var INSendMessageIntentIdentifier: string;

/**
 * @since 10.0
 */
export class INSendMessageIntentResponse extends INIntentResponse {

	readonly code: INSendMessageIntentResponseCode;

	/**
	 * @since 10.3
	 * @deprecated 16.0
	 */
	sentMessage: INMessage | null;

	/**
	 * @since 16.0
	 */
	sentMessages: NSArray<INMessage> | null;

	constructor(o: { code: INSendMessageIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSendMessageIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSendMessageIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSendMessageIntentResponse {
	/** The initializer token objects INSendMessageIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSendMessageIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum INSendMessageIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureMessageServiceNotAvailable = 6,

	FailureRequiringInAppAuthentication = 7
}

/**
 * @since 11.0
 */
export class INSendMessageRecipientResolutionResult extends INPersonResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INSendMessageRecipientResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithPersonToConfirm(personToConfirm: INPerson | null): INSendMessageRecipientResolutionResult; // inherited from INPersonResolutionResult

	static disambiguationWithPeopleToDisambiguate(peopleToDisambiguate: NSArray<INPerson> | INPerson[]): INSendMessageRecipientResolutionResult; // inherited from INPersonResolutionResult

	static needsValue(): INSendMessageRecipientResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INSendMessageRecipientResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedPerson(resolvedPerson: INPerson): INSendMessageRecipientResolutionResult; // inherited from INPersonResolutionResult

	static unsupported(): INSendMessageRecipientResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INSendMessageRecipientUnsupportedReason): INSendMessageRecipientResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INSendMessageRecipientResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { personResolutionResult: INPersonResolutionResult; });

	constructor(args: interop.Args<{}, INSendMessageRecipientResolutionResult.Initializers>);

	initWithPersonResolutionResult(personResolutionResult: INPersonResolutionResult): this;
}

export namespace INSendMessageRecipientResolutionResult {
	/** The initializer token objects INSendMessageRecipientResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { personResolutionResult: INPersonResolutionResult; };
}

/**
 * @since 11.0
 */
export const enum INSendMessageRecipientUnsupportedReason {

	NoAccount = 1,

	Offline = 2,

	MessagingServiceNotEnabledForRecipient = 3,

	NoValidHandle = 4,

	RequestedHandleInvalid = 5,

	NoHandleForLabel = 6,

	RequiringInAppAuthentication = 7
}

/**
 * @since 11.0
 */
export class INSendPaymentCurrencyAmountResolutionResult extends INCurrencyAmountResolutionResult {

	static confirmationRequiredWithCurrencyAmountToConfirm(currencyAmountToConfirm: INCurrencyAmount | null): INSendPaymentCurrencyAmountResolutionResult; // inherited from INCurrencyAmountResolutionResult

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INSendPaymentCurrencyAmountResolutionResult; // inherited from INIntentResolutionResult

	static disambiguationWithCurrencyAmountsToDisambiguate(currencyAmountsToDisambiguate: NSArray<INCurrencyAmount> | INCurrencyAmount[]): INSendPaymentCurrencyAmountResolutionResult; // inherited from INCurrencyAmountResolutionResult

	static needsValue(): INSendPaymentCurrencyAmountResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INSendPaymentCurrencyAmountResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedCurrencyAmount(resolvedCurrencyAmount: INCurrencyAmount): INSendPaymentCurrencyAmountResolutionResult; // inherited from INCurrencyAmountResolutionResult

	static unsupported(): INSendPaymentCurrencyAmountResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INSendPaymentCurrencyAmountUnsupportedReason): INSendPaymentCurrencyAmountResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INSendPaymentCurrencyAmountResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { currencyAmountResolutionResult: INCurrencyAmountResolutionResult; });

	constructor(args: interop.Args<{}, INSendPaymentCurrencyAmountResolutionResult.Initializers>);

	initWithCurrencyAmountResolutionResult(currencyAmountResolutionResult: INCurrencyAmountResolutionResult): this;
}

export namespace INSendPaymentCurrencyAmountResolutionResult {
	/** The initializer token objects INSendPaymentCurrencyAmountResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { currencyAmountResolutionResult: INCurrencyAmountResolutionResult; };
}

/**
 * @since 11.0
 */
export const enum INSendPaymentCurrencyAmountUnsupportedReason {

	PaymentsAmountBelowMinimum = 1,

	PaymentsAmountAboveMaximum = 2,

	PaymentsCurrencyUnsupported = 3
}

/**
 * @since 10.0
 */
export class INSendPaymentIntent extends INIntent {

	readonly currencyAmount: INCurrencyAmount | null;

	readonly note: string | null;

	readonly payee: INPerson | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { payee: INPerson | null; currencyAmount: INCurrencyAmount | null; note: string | null; });

	constructor(args: interop.Args<{}, INSendPaymentIntent.Initializers>);

	initWithPayeeCurrencyAmountNote(payee: INPerson | null, currencyAmount: INCurrencyAmount | null, note: string | null): this;
}

export namespace INSendPaymentIntent {
	/** The initializer token objects INSendPaymentIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { payee: INPerson | null; currencyAmount: INCurrencyAmount | null; note: string | null; };
}

/**
 * @since 10.0
 */
export interface INSendPaymentIntentHandling extends NSObjectProtocol {

	confirmSendPaymentCompletion?(intent: INSendPaymentIntent, completion: (p1: INSendPaymentIntentResponse) => void): void;

	handleSendPaymentCompletion(intent: INSendPaymentIntent, completion: (p1: INSendPaymentIntentResponse) => void): void;

	/**
	 * @since 11.0
	 */
	resolveCurrencyAmountForSendPaymentCompletion?(intent: INSendPaymentIntent, completion: (p1: INSendPaymentCurrencyAmountResolutionResult) => void): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	resolveCurrencyAmountForSendPaymentWithCompletion?(intent: INSendPaymentIntent, completion: (p1: INCurrencyAmountResolutionResult) => void): void;

	resolveNoteForSendPaymentWithCompletion?(intent: INSendPaymentIntent, completion: (p1: INStringResolutionResult) => void): void;

	/**
	 * @since 11.0
	 */
	resolvePayeeForSendPaymentCompletion?(intent: INSendPaymentIntent, completion: (p1: INSendPaymentPayeeResolutionResult) => void): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	resolvePayeeForSendPaymentWithCompletion?(intent: INSendPaymentIntent, completion: (p1: INPersonResolutionResult) => void): void;
}
export var INSendPaymentIntentHandling: {

	prototype: INSendPaymentIntentHandling;
};

/**
 * @since 10.0
 */
export var INSendPaymentIntentIdentifier: string;

/**
 * @since 10.0
 */
export class INSendPaymentIntentResponse extends INIntentResponse {

	readonly code: INSendPaymentIntentResponseCode;

	paymentRecord: INPaymentRecord | null;

	constructor(o: { code: INSendPaymentIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSendPaymentIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSendPaymentIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSendPaymentIntentResponse {
	/** The initializer token objects INSendPaymentIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSendPaymentIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum INSendPaymentIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureCredentialsUnverified = 6,

	FailurePaymentsAmountBelowMinimum = 7,

	FailurePaymentsAmountAboveMaximum = 8,

	FailurePaymentsCurrencyUnsupported = 9,

	FailureInsufficientFunds = 10,

	FailureNoBankAccount = 11,

	FailureNotEligible = 12,

	FailureTermsAndConditionsAcceptanceRequired = 13
}

/**
 * @since 11.0
 */
export class INSendPaymentPayeeResolutionResult extends INPersonResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INSendPaymentPayeeResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithPersonToConfirm(personToConfirm: INPerson | null): INSendPaymentPayeeResolutionResult; // inherited from INPersonResolutionResult

	static disambiguationWithPeopleToDisambiguate(peopleToDisambiguate: NSArray<INPerson> | INPerson[]): INSendPaymentPayeeResolutionResult; // inherited from INPersonResolutionResult

	static needsValue(): INSendPaymentPayeeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INSendPaymentPayeeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedPerson(resolvedPerson: INPerson): INSendPaymentPayeeResolutionResult; // inherited from INPersonResolutionResult

	static unsupported(): INSendPaymentPayeeResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INSendPaymentPayeeUnsupportedReason): INSendPaymentPayeeResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INSendPaymentPayeeResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { personResolutionResult: INPersonResolutionResult; });

	constructor(args: interop.Args<{}, INSendPaymentPayeeResolutionResult.Initializers>);

	initWithPersonResolutionResult(personResolutionResult: INPersonResolutionResult): this;
}

export namespace INSendPaymentPayeeResolutionResult {
	/** The initializer token objects INSendPaymentPayeeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { personResolutionResult: INPersonResolutionResult; };
}

/**
 * @since 11.0
 */
export const enum INSendPaymentPayeeUnsupportedReason {

	CredentialsUnverified = 1,

	InsufficientFunds = 2,

	NoAccount = 3,

	NoValidHandle = 4
}

/**
 * @since 11.0
 */
export class INSendRideFeedbackIntent extends INIntent {

	rating: number | null;

	readonly rideIdentifier: string;

	tip: INCurrencyAmount | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { rideIdentifier: string; });

	constructor(args: interop.Args<{}, INSendRideFeedbackIntent.Initializers>);

	initWithRideIdentifier(rideIdentifier: string): this;
}

export namespace INSendRideFeedbackIntent {
	/** The initializer token objects INSendRideFeedbackIntent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { rideIdentifier: string; };
}

/**
 * @since 11.0
 */
export interface INSendRideFeedbackIntentHandling extends NSObjectProtocol {

	confirmSendRideFeedbackCompletion?(sendRideFeedbackIntent: INSendRideFeedbackIntent, completion: (p1: INSendRideFeedbackIntentResponse) => void): void;

	handleSendRideFeedbackCompletion(sendRideFeedbackintent: INSendRideFeedbackIntent, completion: (p1: INSendRideFeedbackIntentResponse) => void): void;
}
export var INSendRideFeedbackIntentHandling: {

	prototype: INSendRideFeedbackIntentHandling;
};

/**
 * @since 11.0
 */
export class INSendRideFeedbackIntentResponse extends INIntentResponse {

	readonly code: INSendRideFeedbackIntentResponseCode;

	constructor(o: { code: INSendRideFeedbackIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSendRideFeedbackIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSendRideFeedbackIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSendRideFeedbackIntentResponse {
	/** The initializer token objects INSendRideFeedbackIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSendRideFeedbackIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export const enum INSendRideFeedbackIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	Success = 2,

	Failure = 3
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSetAudioSourceInCarIntent extends INIntent {

	readonly audioSource: INCarAudioSource;

	readonly relativeAudioSourceReference: INRelativeReference;

	constructor(); // inherited from NSObject

	constructor(o: { audioSource: INCarAudioSource; relativeAudioSourceReference: INRelativeReference; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSetAudioSourceInCarIntent.Initializers>);

	initWithAudioSourceRelativeAudioSourceReference(audioSource: INCarAudioSource, relativeAudioSourceReference: INRelativeReference): this;
}

export namespace INSetAudioSourceInCarIntent {
	/** The initializer token objects INSetAudioSourceInCarIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioSource: INCarAudioSource; relativeAudioSourceReference: INRelativeReference; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export interface INSetAudioSourceInCarIntentHandling extends NSObjectProtocol {

	confirmSetAudioSourceInCarCompletion?(intent: INSetAudioSourceInCarIntent, completion: (p1: INSetAudioSourceInCarIntentResponse) => void): void;

	handleSetAudioSourceInCarCompletion(intent: INSetAudioSourceInCarIntent, completion: (p1: INSetAudioSourceInCarIntentResponse) => void): void;

	resolveAudioSourceForSetAudioSourceInCarWithCompletion?(intent: INSetAudioSourceInCarIntent, completion: (p1: INCarAudioSourceResolutionResult) => void): void;

	resolveRelativeAudioSourceReferenceForSetAudioSourceInCarWithCompletion?(intent: INSetAudioSourceInCarIntent, completion: (p1: INRelativeReferenceResolutionResult) => void): void;
}
export var INSetAudioSourceInCarIntentHandling: {

	prototype: INSetAudioSourceInCarIntentHandling;
};

/**
 * @since 10.0
 */
export var INSetAudioSourceInCarIntentIdentifier: string;

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSetAudioSourceInCarIntentResponse extends INIntentResponse {

	readonly code: INSetAudioSourceInCarIntentResponseCode;

	constructor(o: { code: INSetAudioSourceInCarIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSetAudioSourceInCarIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSetAudioSourceInCarIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSetAudioSourceInCarIntentResponse {
	/** The initializer token objects INSetAudioSourceInCarIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSetAudioSourceInCarIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INSetAudioSourceInCarIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 10.3
 */
export class INSetCarLockStatusIntent extends INIntent {

	readonly carName: INSpeakableString | null;

	readonly locked: number | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { locked: number | null; carName: INSpeakableString | null; });

	constructor(args: interop.Args<{}, INSetCarLockStatusIntent.Initializers>);

	initWithLockedCarName(locked: number | null, carName: INSpeakableString | null): this;
}

export namespace INSetCarLockStatusIntent {
	/** The initializer token objects INSetCarLockStatusIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { locked: number | null; carName: INSpeakableString | null; };
}

/**
 * @since 10.3
 */
export interface INSetCarLockStatusIntentHandling extends NSObjectProtocol {

	confirmSetCarLockStatusCompletion?(intent: INSetCarLockStatusIntent, completion: (p1: INSetCarLockStatusIntentResponse) => void): void;

	handleSetCarLockStatusCompletion(intent: INSetCarLockStatusIntent, completion: (p1: INSetCarLockStatusIntentResponse) => void): void;

	resolveCarNameForSetCarLockStatusWithCompletion?(intent: INSetCarLockStatusIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;

	resolveLockedForSetCarLockStatusWithCompletion?(intent: INSetCarLockStatusIntent, completion: (p1: INBooleanResolutionResult) => void): void;
}
export var INSetCarLockStatusIntentHandling: {

	prototype: INSetCarLockStatusIntentHandling;
};

/**
 * @since 10.3
 */
export class INSetCarLockStatusIntentResponse extends INIntentResponse {

	readonly code: INSetCarLockStatusIntentResponseCode;

	constructor(o: { code: INSetCarLockStatusIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSetCarLockStatusIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSetCarLockStatusIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSetCarLockStatusIntentResponse {
	/** The initializer token objects INSetCarLockStatusIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSetCarLockStatusIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.3
 */
export const enum INSetCarLockStatusIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSetClimateSettingsInCarIntent extends INIntent {

	readonly airCirculationMode: INCarAirCirculationMode;

	/**
	 * @since 12.0
	 */
	readonly carName: INSpeakableString | null;

	readonly climateZone: INCarSeat;

	readonly enableAirConditioner: number | null;

	readonly enableAutoMode: number | null;

	readonly enableClimateControl: number | null;

	readonly enableFan: number | null;

	readonly fanSpeedIndex: number | null;

	readonly fanSpeedPercentage: number | null;

	readonly relativeFanSpeedSetting: INRelativeSetting;

	readonly relativeTemperatureSetting: INRelativeSetting;

	readonly temperature: NSMeasurement<NSUnitTemperature> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.0
	 * @deprecated 12.0
	 */
	constructor(o: { enableFan: number | null; enableAirConditioner: number | null; enableClimateControl: number | null; enableAutoMode: number | null; airCirculationMode: INCarAirCirculationMode; fanSpeedIndex: number | null; fanSpeedPercentage: number | null; relativeFanSpeedSetting: INRelativeSetting; temperature: NSMeasurement<NSUnitTemperature> | null; relativeTemperatureSetting: INRelativeSetting; climateZone: INCarSeat; });

	/**
	 * @since 12.0
	 */
	constructor(o: { enableFan: number | null; enableAirConditioner: number | null; enableClimateControl: number | null; enableAutoMode: number | null; airCirculationMode: INCarAirCirculationMode; fanSpeedIndex: number | null; fanSpeedPercentage: number | null; relativeFanSpeedSetting: INRelativeSetting; temperature: NSMeasurement<NSUnitTemperature> | null; relativeTemperatureSetting: INRelativeSetting; climateZone: INCarSeat; carName: INSpeakableString | null; });

	constructor(args: interop.Args<{}, INSetClimateSettingsInCarIntent.Initializers>);

	/**
	 * @since 10.0
	 * @deprecated 12.0
	 */
	initWithEnableFanEnableAirConditionerEnableClimateControlEnableAutoModeAirCirculationModeFanSpeedIndexFanSpeedPercentageRelativeFanSpeedSettingTemperatureRelativeTemperatureSettingClimateZone(enableFan: number | null, enableAirConditioner: number | null, enableClimateControl: number | null, enableAutoMode: number | null, airCirculationMode: INCarAirCirculationMode, fanSpeedIndex: number | null, fanSpeedPercentage: number | null, relativeFanSpeedSetting: INRelativeSetting, temperature: NSMeasurement<NSUnitTemperature> | null, relativeTemperatureSetting: INRelativeSetting, climateZone: INCarSeat): this;

	/**
	 * @since 12.0
	 */
	initWithEnableFanEnableAirConditionerEnableClimateControlEnableAutoModeAirCirculationModeFanSpeedIndexFanSpeedPercentageRelativeFanSpeedSettingTemperatureRelativeTemperatureSettingClimateZoneCarName(enableFan: number | null, enableAirConditioner: number | null, enableClimateControl: number | null, enableAutoMode: number | null, airCirculationMode: INCarAirCirculationMode, fanSpeedIndex: number | null, fanSpeedPercentage: number | null, relativeFanSpeedSetting: INRelativeSetting, temperature: NSMeasurement<NSUnitTemperature> | null, relativeTemperatureSetting: INRelativeSetting, climateZone: INCarSeat, carName: INSpeakableString | null): this;
}

export namespace INSetClimateSettingsInCarIntent {
	/** The initializer token objects INSetClimateSettingsInCarIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { enableFan: number | null; enableAirConditioner: number | null; enableClimateControl: number | null; enableAutoMode: number | null; airCirculationMode: INCarAirCirculationMode; fanSpeedIndex: number | null; fanSpeedPercentage: number | null; relativeFanSpeedSetting: INRelativeSetting; temperature: NSMeasurement<NSUnitTemperature> | null; relativeTemperatureSetting: INRelativeSetting; climateZone: INCarSeat; } | { enableFan: number | null; enableAirConditioner: number | null; enableClimateControl: number | null; enableAutoMode: number | null; airCirculationMode: INCarAirCirculationMode; fanSpeedIndex: number | null; fanSpeedPercentage: number | null; relativeFanSpeedSetting: INRelativeSetting; temperature: NSMeasurement<NSUnitTemperature> | null; relativeTemperatureSetting: INRelativeSetting; climateZone: INCarSeat; carName: INSpeakableString | null; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export interface INSetClimateSettingsInCarIntentHandling extends NSObjectProtocol {

	confirmSetClimateSettingsInCarCompletion?(intent: INSetClimateSettingsInCarIntent, completion: (p1: INSetClimateSettingsInCarIntentResponse) => void): void;

	handleSetClimateSettingsInCarCompletion(intent: INSetClimateSettingsInCarIntent, completion: (p1: INSetClimateSettingsInCarIntentResponse) => void): void;

	resolveAirCirculationModeForSetClimateSettingsInCarWithCompletion?(intent: INSetClimateSettingsInCarIntent, completion: (p1: INCarAirCirculationModeResolutionResult) => void): void;

	/**
	 * @since 12.0
	 */
	resolveCarNameForSetClimateSettingsInCarWithCompletion?(intent: INSetClimateSettingsInCarIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;

	resolveClimateZoneForSetClimateSettingsInCarWithCompletion?(intent: INSetClimateSettingsInCarIntent, completion: (p1: INCarSeatResolutionResult) => void): void;

	resolveEnableAirConditionerForSetClimateSettingsInCarWithCompletion?(intent: INSetClimateSettingsInCarIntent, completion: (p1: INBooleanResolutionResult) => void): void;

	resolveEnableAutoModeForSetClimateSettingsInCarWithCompletion?(intent: INSetClimateSettingsInCarIntent, completion: (p1: INBooleanResolutionResult) => void): void;

	resolveEnableClimateControlForSetClimateSettingsInCarWithCompletion?(intent: INSetClimateSettingsInCarIntent, completion: (p1: INBooleanResolutionResult) => void): void;

	resolveEnableFanForSetClimateSettingsInCarWithCompletion?(intent: INSetClimateSettingsInCarIntent, completion: (p1: INBooleanResolutionResult) => void): void;

	resolveFanSpeedIndexForSetClimateSettingsInCarWithCompletion?(intent: INSetClimateSettingsInCarIntent, completion: (p1: INIntegerResolutionResult) => void): void;

	resolveFanSpeedPercentageForSetClimateSettingsInCarWithCompletion?(intent: INSetClimateSettingsInCarIntent, completion: (p1: INDoubleResolutionResult) => void): void;

	resolveRelativeFanSpeedSettingForSetClimateSettingsInCarWithCompletion?(intent: INSetClimateSettingsInCarIntent, completion: (p1: INRelativeSettingResolutionResult) => void): void;

	resolveRelativeTemperatureSettingForSetClimateSettingsInCarWithCompletion?(intent: INSetClimateSettingsInCarIntent, completion: (p1: INRelativeSettingResolutionResult) => void): void;

	resolveTemperatureForSetClimateSettingsInCarWithCompletion?(intent: INSetClimateSettingsInCarIntent, completion: (p1: INTemperatureResolutionResult) => void): void;
}
export var INSetClimateSettingsInCarIntentHandling: {

	prototype: INSetClimateSettingsInCarIntentHandling;
};

/**
 * @since 10.0
 */
export var INSetClimateSettingsInCarIntentIdentifier: string;

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSetClimateSettingsInCarIntentResponse extends INIntentResponse {

	readonly code: INSetClimateSettingsInCarIntentResponseCode;

	constructor(o: { code: INSetClimateSettingsInCarIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSetClimateSettingsInCarIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSetClimateSettingsInCarIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSetClimateSettingsInCarIntentResponse {
	/** The initializer token objects INSetClimateSettingsInCarIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSetClimateSettingsInCarIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INSetClimateSettingsInCarIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSetDefrosterSettingsInCarIntent extends INIntent {

	/**
	 * @since 12.0
	 */
	readonly carName: INSpeakableString | null;

	readonly defroster: INCarDefroster;

	readonly enable: number | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.0
	 * @deprecated 12.0
	 */
	constructor(o: { enable: number | null; defroster: INCarDefroster; });

	/**
	 * @since 12.0
	 */
	constructor(o: { enable: number | null; defroster: INCarDefroster; carName: INSpeakableString | null; });

	constructor(args: interop.Args<{}, INSetDefrosterSettingsInCarIntent.Initializers>);

	/**
	 * @since 10.0
	 * @deprecated 12.0
	 */
	initWithEnableDefroster(enable: number | null, defroster: INCarDefroster): this;

	/**
	 * @since 12.0
	 */
	initWithEnableDefrosterCarName(enable: number | null, defroster: INCarDefroster, carName: INSpeakableString | null): this;
}

export namespace INSetDefrosterSettingsInCarIntent {
	/** The initializer token objects INSetDefrosterSettingsInCarIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { enable: number | null; defroster: INCarDefroster; } | { enable: number | null; defroster: INCarDefroster; carName: INSpeakableString | null; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export interface INSetDefrosterSettingsInCarIntentHandling extends NSObjectProtocol {

	confirmSetDefrosterSettingsInCarCompletion?(intent: INSetDefrosterSettingsInCarIntent, completion: (p1: INSetDefrosterSettingsInCarIntentResponse) => void): void;

	handleSetDefrosterSettingsInCarCompletion(intent: INSetDefrosterSettingsInCarIntent, completion: (p1: INSetDefrosterSettingsInCarIntentResponse) => void): void;

	/**
	 * @since 12.0
	 */
	resolveCarNameForSetDefrosterSettingsInCarWithCompletion?(intent: INSetDefrosterSettingsInCarIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;

	resolveDefrosterForSetDefrosterSettingsInCarWithCompletion?(intent: INSetDefrosterSettingsInCarIntent, completion: (p1: INCarDefrosterResolutionResult) => void): void;

	resolveEnableForSetDefrosterSettingsInCarWithCompletion?(intent: INSetDefrosterSettingsInCarIntent, completion: (p1: INBooleanResolutionResult) => void): void;
}
export var INSetDefrosterSettingsInCarIntentHandling: {

	prototype: INSetDefrosterSettingsInCarIntentHandling;
};

/**
 * @since 10.0
 */
export var INSetDefrosterSettingsInCarIntentIdentifier: string;

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSetDefrosterSettingsInCarIntentResponse extends INIntentResponse {

	readonly code: INSetDefrosterSettingsInCarIntentResponseCode;

	constructor(o: { code: INSetDefrosterSettingsInCarIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSetDefrosterSettingsInCarIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSetDefrosterSettingsInCarIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSetDefrosterSettingsInCarIntentResponse {
	/** The initializer token objects INSetDefrosterSettingsInCarIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSetDefrosterSettingsInCarIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INSetDefrosterSettingsInCarIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 10.0
 */
export class INSetMessageAttributeIntent extends INIntent {

	readonly attribute: INMessageAttribute;

	readonly identifiers: NSArray<string> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { identifiers: NSArray<string> | string[] | null; attribute: INMessageAttribute; });

	constructor(args: interop.Args<{}, INSetMessageAttributeIntent.Initializers>);

	initWithIdentifiersAttribute(identifiers: NSArray<string> | string[] | null, attribute: INMessageAttribute): this;
}

export namespace INSetMessageAttributeIntent {
	/** The initializer token objects INSetMessageAttributeIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { identifiers: NSArray<string> | string[] | null; attribute: INMessageAttribute; };
}

/**
 * @since 10.0
 */
export interface INSetMessageAttributeIntentHandling extends NSObjectProtocol {

	confirmSetMessageAttributeCompletion?(intent: INSetMessageAttributeIntent, completion: (p1: INSetMessageAttributeIntentResponse) => void): void;

	handleSetMessageAttributeCompletion(intent: INSetMessageAttributeIntent, completion: (p1: INSetMessageAttributeIntentResponse) => void): void;

	resolveAttributeForSetMessageAttributeWithCompletion?(intent: INSetMessageAttributeIntent, completion: (p1: INMessageAttributeResolutionResult) => void): void;
}
export var INSetMessageAttributeIntentHandling: {

	prototype: INSetMessageAttributeIntentHandling;
};

/**
 * @since 10.0
 */
export var INSetMessageAttributeIntentIdentifier: string;

/**
 * @since 10.0
 */
export class INSetMessageAttributeIntentResponse extends INIntentResponse {

	readonly code: INSetMessageAttributeIntentResponseCode;

	constructor(o: { code: INSetMessageAttributeIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSetMessageAttributeIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSetMessageAttributeIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSetMessageAttributeIntentResponse {
	/** The initializer token objects INSetMessageAttributeIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSetMessageAttributeIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum INSetMessageAttributeIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureMessageNotFound = 6,

	FailureMessageAttributeNotSet = 7
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSetProfileInCarIntent extends INIntent {

	/**
	 * @since 12.0
	 */
	readonly carName: INSpeakableString | null;

	readonly defaultProfile: number | null;

	/**
	 * @since 10.0
	 * @deprecated 10.2
	 */
	readonly profileLabel: string | null;

	/**
	 * @since 10.2
	 */
	readonly profileName: string | null;

	readonly profileNumber: number | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.0
	 * @deprecated 10.2
	 */
	constructor(o: { profileNumber: number | null; profileLabel: string | null; defaultProfile: number | null; });

	/**
	 * @since 10.2
	 * @deprecated 12.0
	 */
	constructor(o: { profileNumber: number | null; profileName: string | null; defaultProfile: number | null; });

	/**
	 * @since 12.0
	 */
	constructor(o: { profileNumber: number | null; profileName: string | null; defaultProfile: number | null; carName: INSpeakableString | null; });

	constructor(args: interop.Args<{}, INSetProfileInCarIntent.Initializers>);

	/**
	 * @since 10.0
	 * @deprecated 10.2
	 */
	initWithProfileNumberProfileLabelDefaultProfile(profileNumber: number | null, profileLabel: string | null, defaultProfile: number | null): this;

	/**
	 * @since 10.2
	 * @deprecated 12.0
	 */
	initWithProfileNumberProfileNameDefaultProfile(profileNumber: number | null, profileName: string | null, defaultProfile: number | null): this;

	/**
	 * @since 12.0
	 */
	initWithProfileNumberProfileNameDefaultProfileCarName(profileNumber: number | null, profileName: string | null, defaultProfile: number | null, carName: INSpeakableString | null): this;
}

export namespace INSetProfileInCarIntent {
	/** The initializer token objects INSetProfileInCarIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { profileNumber: number | null; profileLabel: string | null; defaultProfile: number | null; } | { profileNumber: number | null; profileName: string | null; defaultProfile: number | null; } | { profileNumber: number | null; profileName: string | null; defaultProfile: number | null; carName: INSpeakableString | null; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export interface INSetProfileInCarIntentHandling extends NSObjectProtocol {

	confirmSetProfileInCarCompletion?(intent: INSetProfileInCarIntent, completion: (p1: INSetProfileInCarIntentResponse) => void): void;

	handleSetProfileInCarCompletion(intent: INSetProfileInCarIntent, completion: (p1: INSetProfileInCarIntentResponse) => void): void;

	/**
	 * @since 12.0
	 */
	resolveCarNameForSetProfileInCarWithCompletion?(intent: INSetProfileInCarIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	resolveDefaultProfileForSetProfileInCarWithCompletion?(intent: INSetProfileInCarIntent, completion: (p1: INBooleanResolutionResult) => void): void;

	/**
	 * @since 10.2
	 */
	resolveProfileNameForSetProfileInCarWithCompletion?(intent: INSetProfileInCarIntent, completion: (p1: INStringResolutionResult) => void): void;

	resolveProfileNumberForSetProfileInCarWithCompletion?(intent: INSetProfileInCarIntent, completion: (p1: INIntegerResolutionResult) => void): void;
}
export var INSetProfileInCarIntentHandling: {

	prototype: INSetProfileInCarIntentHandling;
};

/**
 * @since 10.0
 */
export var INSetProfileInCarIntentIdentifier: string;

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSetProfileInCarIntentResponse extends INIntentResponse {

	readonly code: INSetProfileInCarIntentResponseCode;

	constructor(o: { code: INSetProfileInCarIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSetProfileInCarIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSetProfileInCarIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSetProfileInCarIntentResponse {
	/** The initializer token objects INSetProfileInCarIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSetProfileInCarIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INSetProfileInCarIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSetRadioStationIntent extends INIntent {

	readonly channel: string | null;

	readonly frequency: number | null;

	readonly presetNumber: number | null;

	readonly radioType: INRadioType;

	readonly stationName: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { radioType: INRadioType; frequency: number | null; stationName: string | null; channel: string | null; presetNumber: number | null; });

	constructor(args: interop.Args<{}, INSetRadioStationIntent.Initializers>);

	initWithRadioTypeFrequencyStationNameChannelPresetNumber(radioType: INRadioType, frequency: number | null, stationName: string | null, channel: string | null, presetNumber: number | null): this;
}

export namespace INSetRadioStationIntent {
	/** The initializer token objects INSetRadioStationIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { radioType: INRadioType; frequency: number | null; stationName: string | null; channel: string | null; presetNumber: number | null; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export interface INSetRadioStationIntentHandling extends NSObjectProtocol {

	confirmSetRadioStationCompletion?(intent: INSetRadioStationIntent, completion: (p1: INSetRadioStationIntentResponse) => void): void;

	handleSetRadioStationCompletion(intent: INSetRadioStationIntent, completion: (p1: INSetRadioStationIntentResponse) => void): void;

	resolveChannelForSetRadioStationWithCompletion?(intent: INSetRadioStationIntent, completion: (p1: INStringResolutionResult) => void): void;

	resolveFrequencyForSetRadioStationWithCompletion?(intent: INSetRadioStationIntent, completion: (p1: INDoubleResolutionResult) => void): void;

	resolvePresetNumberForSetRadioStationWithCompletion?(intent: INSetRadioStationIntent, completion: (p1: INIntegerResolutionResult) => void): void;

	resolveRadioTypeForSetRadioStationWithCompletion?(intent: INSetRadioStationIntent, completion: (p1: INRadioTypeResolutionResult) => void): void;

	resolveStationNameForSetRadioStationWithCompletion?(intent: INSetRadioStationIntent, completion: (p1: INStringResolutionResult) => void): void;
}
export var INSetRadioStationIntentHandling: {

	prototype: INSetRadioStationIntentHandling;
};

/**
 * @since 10.0
 */
export var INSetRadioStationIntentIdentifier: string;

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSetRadioStationIntentResponse extends INIntentResponse {

	readonly code: INSetRadioStationIntentResponseCode;

	constructor(o: { code: INSetRadioStationIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSetRadioStationIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSetRadioStationIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSetRadioStationIntentResponse {
	/** The initializer token objects INSetRadioStationIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSetRadioStationIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INSetRadioStationIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureNotSubscribed = 6
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSetSeatSettingsInCarIntent extends INIntent {

	/**
	 * @since 12.0
	 */
	readonly carName: INSpeakableString | null;

	readonly enableCooling: number | null;

	readonly enableHeating: number | null;

	readonly enableMassage: number | null;

	readonly level: number | null;

	readonly relativeLevelSetting: INRelativeSetting;

	readonly seat: INCarSeat;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.0
	 * @deprecated 12.0
	 */
	constructor(o: { enableHeating: number | null; enableCooling: number | null; enableMassage: number | null; seat: INCarSeat; level: number | null; relativeLevelSetting: INRelativeSetting; });

	/**
	 * @since 12.0
	 */
	constructor(o: { enableHeating: number | null; enableCooling: number | null; enableMassage: number | null; seat: INCarSeat; level: number | null; relativeLevelSetting: INRelativeSetting; carName: INSpeakableString | null; });

	constructor(args: interop.Args<{}, INSetSeatSettingsInCarIntent.Initializers>);

	/**
	 * @since 10.0
	 * @deprecated 12.0
	 */
	initWithEnableHeatingEnableCoolingEnableMassageSeatLevelRelativeLevelSetting(enableHeating: number | null, enableCooling: number | null, enableMassage: number | null, seat: INCarSeat, level: number | null, relativeLevelSetting: INRelativeSetting): this;

	/**
	 * @since 12.0
	 */
	initWithEnableHeatingEnableCoolingEnableMassageSeatLevelRelativeLevelSettingCarName(enableHeating: number | null, enableCooling: number | null, enableMassage: number | null, seat: INCarSeat, level: number | null, relativeLevelSetting: INRelativeSetting, carName: INSpeakableString | null): this;
}

export namespace INSetSeatSettingsInCarIntent {
	/** The initializer token objects INSetSeatSettingsInCarIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { enableHeating: number | null; enableCooling: number | null; enableMassage: number | null; seat: INCarSeat; level: number | null; relativeLevelSetting: INRelativeSetting; } | { enableHeating: number | null; enableCooling: number | null; enableMassage: number | null; seat: INCarSeat; level: number | null; relativeLevelSetting: INRelativeSetting; carName: INSpeakableString | null; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export interface INSetSeatSettingsInCarIntentHandling extends NSObjectProtocol {

	confirmSetSeatSettingsInCarCompletion?(intent: INSetSeatSettingsInCarIntent, completion: (p1: INSetSeatSettingsInCarIntentResponse) => void): void;

	handleSetSeatSettingsInCarCompletion(intent: INSetSeatSettingsInCarIntent, completion: (p1: INSetSeatSettingsInCarIntentResponse) => void): void;

	/**
	 * @since 12.0
	 */
	resolveCarNameForSetSeatSettingsInCarWithCompletion?(intent: INSetSeatSettingsInCarIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;

	resolveEnableCoolingForSetSeatSettingsInCarWithCompletion?(intent: INSetSeatSettingsInCarIntent, completion: (p1: INBooleanResolutionResult) => void): void;

	resolveEnableHeatingForSetSeatSettingsInCarWithCompletion?(intent: INSetSeatSettingsInCarIntent, completion: (p1: INBooleanResolutionResult) => void): void;

	resolveEnableMassageForSetSeatSettingsInCarWithCompletion?(intent: INSetSeatSettingsInCarIntent, completion: (p1: INBooleanResolutionResult) => void): void;

	resolveLevelForSetSeatSettingsInCarWithCompletion?(intent: INSetSeatSettingsInCarIntent, completion: (p1: INIntegerResolutionResult) => void): void;

	resolveRelativeLevelSettingForSetSeatSettingsInCarWithCompletion?(intent: INSetSeatSettingsInCarIntent, completion: (p1: INRelativeSettingResolutionResult) => void): void;

	resolveSeatForSetSeatSettingsInCarWithCompletion?(intent: INSetSeatSettingsInCarIntent, completion: (p1: INCarSeatResolutionResult) => void): void;
}
export var INSetSeatSettingsInCarIntentHandling: {

	prototype: INSetSeatSettingsInCarIntentHandling;
};

/**
 * @since 10.0
 */
export var INSetSeatSettingsInCarIntentIdentifier: string;

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INSetSeatSettingsInCarIntentResponse extends INIntentResponse {

	readonly code: INSetSeatSettingsInCarIntentResponseCode;

	constructor(o: { code: INSetSeatSettingsInCarIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSetSeatSettingsInCarIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSetSeatSettingsInCarIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSetSeatSettingsInCarIntentResponse {
	/** The initializer token objects INSetSeatSettingsInCarIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSetSeatSettingsInCarIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INSetSeatSettingsInCarIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INSetTaskAttributeIntent extends INIntent {

	/**
	 * @since 13.0
	 */
	readonly priority: INTaskPriority;

	readonly spatialEventTrigger: INSpatialEventTrigger | null;

	readonly status: INTaskStatus;

	readonly targetTask: INTask | null;

	/**
	 * @since 13.0
	 */
	readonly taskTitle: INSpeakableString | null;

	readonly temporalEventTrigger: INTemporalEventTrigger | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 11.0
	 * @deprecated 13.0
	 */
	constructor(o: { targetTask: INTask | null; status: INTaskStatus; spatialEventTrigger: INSpatialEventTrigger | null; temporalEventTrigger: INTemporalEventTrigger | null; });

	/**
	 * @since 13.0
	 */
	constructor(o: { targetTask: INTask | null; taskTitle: INSpeakableString | null; status: INTaskStatus; priority: INTaskPriority; spatialEventTrigger: INSpatialEventTrigger | null; temporalEventTrigger: INTemporalEventTrigger | null; });

	constructor(args: interop.Args<{}, INSetTaskAttributeIntent.Initializers>);

	/**
	 * @since 11.0
	 * @deprecated 13.0
	 */
	initWithTargetTaskStatusSpatialEventTriggerTemporalEventTrigger(targetTask: INTask | null, status: INTaskStatus, spatialEventTrigger: INSpatialEventTrigger | null, temporalEventTrigger: INTemporalEventTrigger | null): this;

	/**
	 * @since 13.0
	 */
	initWithTargetTaskTaskTitleStatusPrioritySpatialEventTriggerTemporalEventTrigger(targetTask: INTask | null, taskTitle: INSpeakableString | null, status: INTaskStatus, priority: INTaskPriority, spatialEventTrigger: INSpatialEventTrigger | null, temporalEventTrigger: INTemporalEventTrigger | null): this;
}

export namespace INSetTaskAttributeIntent {
	/** The initializer token objects INSetTaskAttributeIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { targetTask: INTask | null; status: INTaskStatus; spatialEventTrigger: INSpatialEventTrigger | null; temporalEventTrigger: INTemporalEventTrigger | null; } | { targetTask: INTask | null; taskTitle: INSpeakableString | null; status: INTaskStatus; priority: INTaskPriority; spatialEventTrigger: INSpatialEventTrigger | null; temporalEventTrigger: INTemporalEventTrigger | null; };
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export interface INSetTaskAttributeIntentHandling extends NSObjectProtocol {

	confirmSetTaskAttributeCompletion?(intent: INSetTaskAttributeIntent, completion: (p1: INSetTaskAttributeIntentResponse) => void): void;

	handleSetTaskAttributeCompletion(intent: INSetTaskAttributeIntent, completion: (p1: INSetTaskAttributeIntentResponse) => void): void;

	/**
	 * @since 13.0
	 */
	resolvePriorityForSetTaskAttributeWithCompletion?(intent: INSetTaskAttributeIntent, completion: (p1: INTaskPriorityResolutionResult) => void): void;

	resolveSpatialEventTriggerForSetTaskAttributeWithCompletion?(intent: INSetTaskAttributeIntent, completion: (p1: INSpatialEventTriggerResolutionResult) => void): void;

	resolveStatusForSetTaskAttributeWithCompletion?(intent: INSetTaskAttributeIntent, completion: (p1: INTaskStatusResolutionResult) => void): void;

	resolveTargetTaskForSetTaskAttributeWithCompletion?(intent: INSetTaskAttributeIntent, completion: (p1: INTaskResolutionResult) => void): void;

	/**
	 * @since 13.0
	 */
	resolveTaskTitleForSetTaskAttributeWithCompletion?(intent: INSetTaskAttributeIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;

	/**
	 * @since 13.0
	 */
	resolveTemporalEventTriggerForSetTaskAttributeCompletion?(intent: INSetTaskAttributeIntent, completion: (p1: INSetTaskAttributeTemporalEventTriggerResolutionResult) => void): void;

	resolveTemporalEventTriggerForSetTaskAttributeWithCompletion?(intent: INSetTaskAttributeIntent, completion: (p1: INTemporalEventTriggerResolutionResult) => void): void;
}
export var INSetTaskAttributeIntentHandling: {

	prototype: INSetTaskAttributeIntentHandling;
};

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INSetTaskAttributeIntentResponse extends INIntentResponse {

	readonly code: INSetTaskAttributeIntentResponseCode;

	modifiedTask: INTask | null;

	constructor(o: { code: INSetTaskAttributeIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSetTaskAttributeIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSetTaskAttributeIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSetTaskAttributeIntentResponse {
	/** The initializer token objects INSetTaskAttributeIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSetTaskAttributeIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export const enum INSetTaskAttributeIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 13.0
 * @deprecated 27.0
 */
export class INSetTaskAttributeTemporalEventTriggerResolutionResult extends INTemporalEventTriggerResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INSetTaskAttributeTemporalEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithTemporalEventTriggerToConfirm(temporalEventTriggerToConfirm: INTemporalEventTrigger | null): INSetTaskAttributeTemporalEventTriggerResolutionResult; // inherited from INTemporalEventTriggerResolutionResult

	static disambiguationWithTemporalEventTriggersToDisambiguate(temporalEventTriggersToDisambiguate: NSArray<INTemporalEventTrigger> | INTemporalEventTrigger[]): INSetTaskAttributeTemporalEventTriggerResolutionResult; // inherited from INTemporalEventTriggerResolutionResult

	static needsValue(): INSetTaskAttributeTemporalEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INSetTaskAttributeTemporalEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedTemporalEventTrigger(resolvedTemporalEventTrigger: INTemporalEventTrigger): INSetTaskAttributeTemporalEventTriggerResolutionResult; // inherited from INTemporalEventTriggerResolutionResult

	static unsupported(): INSetTaskAttributeTemporalEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INSetTaskAttributeTemporalEventTriggerUnsupportedReason): INSetTaskAttributeTemporalEventTriggerResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INSetTaskAttributeTemporalEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { temporalEventTriggerResolutionResult: INTemporalEventTriggerResolutionResult; });

	constructor(args: interop.Args<{}, INSetTaskAttributeTemporalEventTriggerResolutionResult.Initializers>);

	initWithTemporalEventTriggerResolutionResult(temporalEventTriggerResolutionResult: INTemporalEventTriggerResolutionResult): this;
}

export namespace INSetTaskAttributeTemporalEventTriggerResolutionResult {
	/** The initializer token objects INSetTaskAttributeTemporalEventTriggerResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { temporalEventTriggerResolutionResult: INTemporalEventTriggerResolutionResult; };
}

/**
 * @since 13.0
 * @deprecated 27.0
 */
export const enum INSetTaskAttributeTemporalEventTriggerUnsupportedReason {

	TimeInPast = 1,

	InvalidRecurrence = 2
}

/**
 * @since 15.0
 */
export class INShareFocusStatusIntent extends INIntent {

	readonly focusStatus: INFocusStatus | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { focusStatus: INFocusStatus | null; });

	constructor(args: interop.Args<{}, INShareFocusStatusIntent.Initializers>);

	initWithFocusStatus(focusStatus: INFocusStatus | null): this;
}

export namespace INShareFocusStatusIntent {
	/** The initializer token objects INShareFocusStatusIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { focusStatus: INFocusStatus | null; };
}

/**
 * @since 15.0
 */
export interface INShareFocusStatusIntentHandling extends NSObjectProtocol {

	confirmShareFocusStatusCompletion?(intent: INShareFocusStatusIntent, completion: (p1: INShareFocusStatusIntentResponse) => void): void;

	handleShareFocusStatusCompletion(intent: INShareFocusStatusIntent, completion: (p1: INShareFocusStatusIntentResponse) => void): void;
}
export var INShareFocusStatusIntentHandling: {

	prototype: INShareFocusStatusIntentHandling;
};

/**
 * @since 15.0
 */
export class INShareFocusStatusIntentResponse extends INIntentResponse {

	readonly code: INShareFocusStatusIntentResponseCode;

	constructor(o: { code: INShareFocusStatusIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INShareFocusStatusIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INShareFocusStatusIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INShareFocusStatusIntentResponse {
	/** The initializer token objects INShareFocusStatusIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INShareFocusStatusIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export const enum INShareFocusStatusIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 12.0
 */
export class INShortcut extends NSObject implements NSCopying, NSSecureCoding {

	readonly intent: INIntent | null;

	readonly userActivity: NSUserActivity | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { intent: INIntent; });

	constructor(o: { userActivity: NSUserActivity; });

	constructor(args: interop.Args<{}, INShortcut.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithIntent(intent: INIntent): this;

	initWithUserActivity(userActivity: NSUserActivity): this;
}

export namespace INShortcut {
	/** The initializer token objects INShortcut answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { intent: INIntent; } | { userActivity: NSUserActivity; };
}

/**
 * @since 14.0
 */
export const enum INShortcutAvailabilityOptions {

	SleepMindfulness = 1,

	SleepJournaling = 2,

	SleepMusic = 4,

	SleepPodcasts = 8,

	SleepReading = 16,

	SleepWrapUpYourDay = 32,

	SleepYogaAndStretching = 64
}

/**
 * @since 10.0
 */
export const enum INSiriAuthorizationStatus {

	NotDetermined = 0,

	Restricted = 1,

	Denied = 2,

	Authorized = 3
}

/**
 * @since 13.0
 * @deprecated 27.0
 */
export class INSnoozeTasksIntent extends INIntent {

	readonly all: number | null;

	readonly nextTriggerTime: INDateComponentsRange | null;

	readonly tasks: NSArray<INTask> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { tasks: NSArray<INTask> | INTask[] | null; nextTriggerTime: INDateComponentsRange | null; all: number | null; });

	constructor(args: interop.Args<{}, INSnoozeTasksIntent.Initializers>);

	initWithTasksNextTriggerTimeAll(tasks: NSArray<INTask> | INTask[] | null, nextTriggerTime: INDateComponentsRange | null, all: number | null): this;
}

export namespace INSnoozeTasksIntent {
	/** The initializer token objects INSnoozeTasksIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { tasks: NSArray<INTask> | INTask[] | null; nextTriggerTime: INDateComponentsRange | null; all: number | null; };
}

/**
 * @since 13.0
 * @deprecated 27.0
 */
export interface INSnoozeTasksIntentHandling extends NSObjectProtocol {

	confirmSnoozeTasksCompletion?(intent: INSnoozeTasksIntent, completion: (p1: INSnoozeTasksIntentResponse) => void): void;

	handleSnoozeTasksCompletion(intent: INSnoozeTasksIntent, completion: (p1: INSnoozeTasksIntentResponse) => void): void;

	resolveNextTriggerTimeForSnoozeTasksWithCompletion?(intent: INSnoozeTasksIntent, completion: (p1: INDateComponentsRangeResolutionResult) => void): void;

	resolveTasksForSnoozeTasksWithCompletion?(intent: INSnoozeTasksIntent, completion: (p1: NSArray<INSnoozeTasksTaskResolutionResult>) => void): void;
}
export var INSnoozeTasksIntentHandling: {

	prototype: INSnoozeTasksIntentHandling;
};

/**
 * @since 13.0
 * @deprecated 27.0
 */
export class INSnoozeTasksIntentResponse extends INIntentResponse {

	readonly code: INSnoozeTasksIntentResponseCode;

	snoozedTasks: NSArray<INTask> | null;

	constructor(o: { code: INSnoozeTasksIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INSnoozeTasksIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INSnoozeTasksIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INSnoozeTasksIntentResponse {
	/** The initializer token objects INSnoozeTasksIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INSnoozeTasksIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 13.0
 * @deprecated 27.0
 */
export const enum INSnoozeTasksIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 13.0
 * @deprecated 27.0
 */
export class INSnoozeTasksTaskResolutionResult extends INTaskResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INSnoozeTasksTaskResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithTaskToConfirm(taskToConfirm: INTask | null): INSnoozeTasksTaskResolutionResult; // inherited from INTaskResolutionResult

	static disambiguationWithTasksToDisambiguate(tasksToDisambiguate: NSArray<INTask> | INTask[]): INSnoozeTasksTaskResolutionResult; // inherited from INTaskResolutionResult

	static needsValue(): INSnoozeTasksTaskResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INSnoozeTasksTaskResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedTask(resolvedTask: INTask): INSnoozeTasksTaskResolutionResult; // inherited from INTaskResolutionResult

	static unsupported(): INSnoozeTasksTaskResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INSnoozeTasksTaskUnsupportedReason): INSnoozeTasksTaskResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INSnoozeTasksTaskResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { taskResolutionResult: INTaskResolutionResult; });

	constructor(args: interop.Args<{}, INSnoozeTasksTaskResolutionResult.Initializers>);

	initWithTaskResolutionResult(taskResolutionResult: INTaskResolutionResult): this;
}

export namespace INSnoozeTasksTaskResolutionResult {
	/** The initializer token objects INSnoozeTasksTaskResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { taskResolutionResult: INTaskResolutionResult; };
}

/**
 * @since 13.0
 * @deprecated 27.0
 */
export const enum INSnoozeTasksTaskUnsupportedReason {

	NoTasksFound = 1
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export const enum INSortType {

	Unknown = 0,

	AsIs = 1,

	ByDate = 2
}

/**
 * @since 11.0
 */
export const enum INSpatialEvent {

	Unknown = 0,

	Arrive = 1,

	Depart = 2
}

/**
 * @since 11.0
 */
export class INSpatialEventTrigger extends NSObject implements NSCopying, NSSecureCoding {

	readonly event: INSpatialEvent;

	readonly placemark: CLPlacemark;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { placemark: CLPlacemark; event: INSpatialEvent; });

	constructor(args: interop.Args<{}, INSpatialEventTrigger.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithPlacemarkEvent(placemark: CLPlacemark, event: INSpatialEvent): this;
}

export namespace INSpatialEventTrigger {
	/** The initializer token objects INSpatialEventTrigger answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { placemark: CLPlacemark; event: INSpatialEvent; };
}

/**
 * @since 11.0
 */
export class INSpatialEventTriggerResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INSpatialEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithSpatialEventTriggerToConfirm(spatialEventTriggerToConfirm: INSpatialEventTrigger | null): INSpatialEventTriggerResolutionResult;

	static disambiguationWithSpatialEventTriggersToDisambiguate(spatialEventTriggersToDisambiguate: NSArray<INSpatialEventTrigger> | INSpatialEventTrigger[]): INSpatialEventTriggerResolutionResult;

	static needsValue(): INSpatialEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INSpatialEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedSpatialEventTrigger(resolvedSpatialEventTrigger: INSpatialEventTrigger): INSpatialEventTriggerResolutionResult;

	static unsupported(): INSpatialEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INSpatialEventTriggerResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INSpatialEventTriggerResolutionResult {
	/** The initializer token objects INSpatialEventTriggerResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export interface INSpeakable extends NSObjectProtocol {

	alternativeSpeakableMatches: NSArray<INSpeakable> | null;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	identifier?: string | null;

	pronunciationHint: string | null;

	spokenPhrase: string;

	vocabularyIdentifier: string | null;
}
export var INSpeakable: {

	prototype: INSpeakable;
};

/**
 * @since 10.0
 */
export class INSpeakableString extends NSObject implements INSpeakable, NSCopying, NSSecureCoding {

	readonly alternativeSpeakableMatches: NSArray<INSpeakable> | null; // inherited from INSpeakable

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	readonly identifier: string | null; // inherited from INSpeakable

	readonly pronunciationHint: string | null; // inherited from INSpeakable

	readonly spokenPhrase: string; // inherited from INSpeakable

	readonly vocabularyIdentifier: string | null; // inherited from INSpeakable

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	constructor(o: { identifier: string; spokenPhrase: string; pronunciationHint: string | null; });

	/**
	 * @since 10.2
	 */
	constructor(o: { spokenPhrase: string; });

	constructor(o: { vocabularyIdentifier: string; spokenPhrase: string; pronunciationHint: string | null; });

	constructor(args: interop.Args<{}, INSpeakableString.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	initWithIdentifierSpokenPhrasePronunciationHint(identifier: string, spokenPhrase: string, pronunciationHint: string | null): this;

	/**
	 * @since 10.2
	 */
	initWithSpokenPhrase(spokenPhrase: string): this;

	initWithVocabularyIdentifierSpokenPhrasePronunciationHint(vocabularyIdentifier: string, spokenPhrase: string, pronunciationHint: string | null): this;
}

export namespace INSpeakableString {
	/** The initializer token objects INSpeakableString answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { identifier: string; spokenPhrase: string; pronunciationHint: string | null; } | { spokenPhrase: string; } | { vocabularyIdentifier: string; spokenPhrase: string; pronunciationHint: string | null; };
}

/**
 * @since 10.0
 */
export class INSpeakableStringResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INSpeakableStringResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithStringToConfirm(stringToConfirm: INSpeakableString | null): INSpeakableStringResolutionResult;

	static disambiguationWithStringsToDisambiguate(stringsToDisambiguate: NSArray<INSpeakableString> | INSpeakableString[]): INSpeakableStringResolutionResult;

	static needsValue(): INSpeakableStringResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INSpeakableStringResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedString(resolvedString: INSpeakableString): INSpeakableStringResolutionResult;

	static unsupported(): INSpeakableStringResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INSpeakableStringResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INSpeakableStringResolutionResult {
	/** The initializer token objects INSpeakableStringResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class INSpeedResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INSpeedResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithSpeedToConfirm(speedToConfirm: NSMeasurement<NSUnitSpeed> | null): INSpeedResolutionResult;

	static disambiguationWithSpeedToDisambiguate(speedToDisambiguate: NSArray<NSMeasurement<NSUnitSpeed>> | NSMeasurement<NSUnitSpeed>[]): INSpeedResolutionResult;

	static needsValue(): INSpeedResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INSpeedResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedSpeed(resolvedSpeed: NSMeasurement<NSUnitSpeed>): INSpeedResolutionResult;

	static unsupported(): INSpeedResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INSpeedResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INSpeedResolutionResult {
	/** The initializer token objects INSpeedResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 * @deprecated 13.0
 */
export class INStartAudioCallIntent extends INIntent {

	readonly contacts: NSArray<INPerson> | null;

	/**
	 * @since 11.0
	 */
	readonly destinationType: INCallDestinationType;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	constructor(o: { contacts: NSArray<INPerson> | INPerson[] | null; });

	/**
	 * @since 11.0
	 */
	constructor(o: { destinationType: INCallDestinationType; contacts: NSArray<INPerson> | INPerson[] | null; });

	constructor(args: interop.Args<{}, INStartAudioCallIntent.Initializers>);

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	initWithContacts(contacts: NSArray<INPerson> | INPerson[] | null): this;

	/**
	 * @since 11.0
	 */
	initWithDestinationTypeContacts(destinationType: INCallDestinationType, contacts: NSArray<INPerson> | INPerson[] | null): this;
}

export namespace INStartAudioCallIntent {
	/** The initializer token objects INStartAudioCallIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { contacts: NSArray<INPerson> | INPerson[] | null; } | { destinationType: INCallDestinationType; contacts: NSArray<INPerson> | INPerson[] | null; };
}

/**
 * @since 10.0
 * @deprecated 13.0
 */
export interface INStartAudioCallIntentHandling extends NSObjectProtocol {

	confirmStartAudioCallCompletion?(intent: INStartAudioCallIntent, completion: (p1: INStartAudioCallIntentResponse) => void): void;

	handleStartAudioCallCompletion(intent: INStartAudioCallIntent, completion: (p1: INStartAudioCallIntentResponse) => void): void;

	resolveContactsForStartAudioCallWithCompletion?(intent: INStartAudioCallIntent, completion: (p1: NSArray<INPersonResolutionResult>) => void): void;

	/**
	 * @since 11.0
	 */
	resolveDestinationTypeForStartAudioCallWithCompletion?(intent: INStartAudioCallIntent, completion: (p1: INCallDestinationTypeResolutionResult) => void): void;
}
export var INStartAudioCallIntentHandling: {

	prototype: INStartAudioCallIntentHandling;
};

/**
 * @since 10.0
 * @deprecated 13.0
 */
export var INStartAudioCallIntentIdentifier: string;

/**
 * @since 10.0
 * @deprecated 13.0
 */
export class INStartAudioCallIntentResponse extends INIntentResponse {

	readonly code: INStartAudioCallIntentResponseCode;

	constructor(o: { code: INStartAudioCallIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INStartAudioCallIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INStartAudioCallIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INStartAudioCallIntentResponse {
	/** The initializer token objects INStartAudioCallIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INStartAudioCallIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 * @deprecated 13.0
 */
export const enum INStartAudioCallIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	ContinueInApp = 2,

	Failure = 3,

	FailureRequiringAppLaunch = 4,

	FailureAppConfigurationRequired = 5,

	FailureCallingServiceNotAvailable = 6,

	FailureContactNotSupportedByApp = 7,

	FailureNoValidNumber = 8
}

/**
 * @since 13.0
 */
export class INStartCallCallCapabilityResolutionResult extends INCallCapabilityResolutionResult {

	static confirmationRequiredWithCallCapabilityToConfirm(callCapabilityToConfirm: INCallCapability): INStartCallCallCapabilityResolutionResult; // inherited from INCallCapabilityResolutionResult

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INStartCallCallCapabilityResolutionResult; // inherited from INIntentResolutionResult

	static needsValue(): INStartCallCallCapabilityResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INStartCallCallCapabilityResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedCallCapability(resolvedCallCapability: INCallCapability): INStartCallCallCapabilityResolutionResult; // inherited from INCallCapabilityResolutionResult

	static unsupported(): INStartCallCallCapabilityResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INStartCallCallCapabilityUnsupportedReason): INStartCallCallCapabilityResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INStartCallCallCapabilityResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { callCapabilityResolutionResult: INCallCapabilityResolutionResult; });

	constructor(args: interop.Args<{}, INStartCallCallCapabilityResolutionResult.Initializers>);

	initWithCallCapabilityResolutionResult(callCapabilityResolutionResult: INCallCapabilityResolutionResult): this;
}

export namespace INStartCallCallCapabilityResolutionResult {
	/** The initializer token objects INStartCallCallCapabilityResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { callCapabilityResolutionResult: INCallCapabilityResolutionResult; };
}

/**
 * @since 13.0
 */
export const enum INStartCallCallCapabilityUnsupportedReason {

	VideoCallUnsupported = 1,

	MicrophoneNotAccessible = 2,

	CameraNotAccessible = 3
}

/**
 * @since 14.0
 */
export class INStartCallCallRecordToCallBackResolutionResult extends INCallRecordResolutionResult {

	static confirmationRequiredWithCallRecordToConfirm(callRecordToConfirm: INCallRecord | null): INStartCallCallRecordToCallBackResolutionResult; // inherited from INCallRecordResolutionResult

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INStartCallCallRecordToCallBackResolutionResult; // inherited from INIntentResolutionResult

	static disambiguationWithCallRecordsToDisambiguate(callRecordsToDisambiguate: NSArray<INCallRecord> | INCallRecord[]): INStartCallCallRecordToCallBackResolutionResult; // inherited from INCallRecordResolutionResult

	static needsValue(): INStartCallCallRecordToCallBackResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INStartCallCallRecordToCallBackResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedCallRecord(resolvedCallRecord: INCallRecord): INStartCallCallRecordToCallBackResolutionResult; // inherited from INCallRecordResolutionResult

	static unsupported(): INStartCallCallRecordToCallBackResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INStartCallCallRecordToCallBackUnsupportedReason): INStartCallCallRecordToCallBackResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INStartCallCallRecordToCallBackResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { callRecordResolutionResult: INCallRecordResolutionResult; });

	constructor(args: interop.Args<{}, INStartCallCallRecordToCallBackResolutionResult.Initializers>);

	initWithCallRecordResolutionResult(callRecordResolutionResult: INCallRecordResolutionResult): this;
}

export namespace INStartCallCallRecordToCallBackResolutionResult {
	/** The initializer token objects INStartCallCallRecordToCallBackResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { callRecordResolutionResult: INCallRecordResolutionResult; };
}

/**
 * @since 14.0
 */
export const enum INStartCallCallRecordToCallBackUnsupportedReason {

	NoMatchingCall = 1
}

/**
 * @since 13.0
 */
export class INStartCallContactResolutionResult extends INPersonResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INStartCallContactResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithPersonToConfirm(personToConfirm: INPerson | null): INStartCallContactResolutionResult; // inherited from INPersonResolutionResult

	static disambiguationWithPeopleToDisambiguate(peopleToDisambiguate: NSArray<INPerson> | INPerson[]): INStartCallContactResolutionResult; // inherited from INPersonResolutionResult

	static needsValue(): INStartCallContactResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INStartCallContactResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedPerson(resolvedPerson: INPerson): INStartCallContactResolutionResult; // inherited from INPersonResolutionResult

	static unsupported(): INStartCallContactResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INStartCallContactUnsupportedReason): INStartCallContactResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INStartCallContactResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { personResolutionResult: INPersonResolutionResult; });

	constructor(args: interop.Args<{}, INStartCallContactResolutionResult.Initializers>);

	initWithPersonResolutionResult(personResolutionResult: INPersonResolutionResult): this;
}

export namespace INStartCallContactResolutionResult {
	/** The initializer token objects INStartCallContactResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { personResolutionResult: INPersonResolutionResult; };
}

/**
 * @since 13.0
 */
export const enum INStartCallContactUnsupportedReason {

	NoContactFound = 1,

	MultipleContactsUnsupported = 2,

	NoHandleForLabel = 3,

	InvalidHandle = 4,

	UnsupportedMmiUssd = 5,

	NoCallHistoryForRedial = 6,

	NoUsableHandleForRedial = 7,

	RequiringInAppAuthentication = 8
}

/**
 * @since 13.0
 */
export class INStartCallIntent extends INIntent implements UNNotificationContentProviding {

	readonly audioRoute: INCallAudioRoute;

	readonly callCapability: INCallCapability;

	/**
	 * @since 14.0
	 */
	readonly callRecordFilter: INCallRecordFilter | null;

	/**
	 * @since 14.0
	 */
	readonly callRecordToCallBack: INCallRecord | null;

	readonly contacts: NSArray<INPerson> | null;

	readonly destinationType: INCallDestinationType;

	/**
	 * @since 13.0
	 * @deprecated 14.0
	 */
	readonly recordTypeForRedialing: INCallRecordType;

	constructor(); // inherited from NSObject

	/**
	 * @since 13.0
	 * @deprecated 14.0
	 */
	constructor(o: { audioRoute: INCallAudioRoute; destinationType: INCallDestinationType; contacts: NSArray<INPerson> | INPerson[] | null; recordTypeForRedialing: INCallRecordType; callCapability: INCallCapability; });

	/**
	 * @since 14.0
	 */
	constructor(o: { callRecordFilter: INCallRecordFilter | null; callRecordToCallBack: INCallRecord | null; audioRoute: INCallAudioRoute; destinationType: INCallDestinationType; contacts: NSArray<INPerson> | INPerson[] | null; callCapability: INCallCapability; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INStartCallIntent.Initializers>);

	/**
	 * @since 13.0
	 * @deprecated 14.0
	 */
	initWithAudioRouteDestinationTypeContactsRecordTypeForRedialingCallCapability(audioRoute: INCallAudioRoute, destinationType: INCallDestinationType, contacts: NSArray<INPerson> | INPerson[] | null, recordTypeForRedialing: INCallRecordType, callCapability: INCallCapability): this;

	/**
	 * @since 14.0
	 */
	initWithCallRecordFilterCallRecordToCallBackAudioRouteDestinationTypeContactsCallCapability(callRecordFilter: INCallRecordFilter | null, callRecordToCallBack: INCallRecord | null, audioRoute: INCallAudioRoute, destinationType: INCallDestinationType, contacts: NSArray<INPerson> | INPerson[] | null, callCapability: INCallCapability): this;
}

export namespace INStartCallIntent {
	/** The initializer token objects INStartCallIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { audioRoute: INCallAudioRoute; destinationType: INCallDestinationType; contacts: NSArray<INPerson> | INPerson[] | null; recordTypeForRedialing: INCallRecordType; callCapability: INCallCapability; } | { callRecordFilter: INCallRecordFilter | null; callRecordToCallBack: INCallRecord | null; audioRoute: INCallAudioRoute; destinationType: INCallDestinationType; contacts: NSArray<INPerson> | INPerson[] | null; callCapability: INCallCapability; } | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export interface INStartCallIntentHandling extends NSObjectProtocol {

	confirmStartCallCompletion?(intent: INStartCallIntent, completion: (p1: INStartCallIntentResponse) => void): void;

	handleStartCallCompletion(intent: INStartCallIntent, completion: (p1: INStartCallIntentResponse) => void): void;

	resolveCallCapabilityForStartCallWithCompletion?(intent: INStartCallIntent, completion: (p1: INStartCallCallCapabilityResolutionResult) => void): void;

	/**
	 * @since 14.0
	 */
	resolveCallRecordToCallBackForStartCallWithCompletion?(intent: INStartCallIntent, completion: (p1: INCallRecordResolutionResult) => void): void;

	resolveContactsForStartCallWithCompletion?(intent: INStartCallIntent, completion: (p1: NSArray<INStartCallContactResolutionResult>) => void): void;

	resolveDestinationTypeForStartCallWithCompletion?(intent: INStartCallIntent, completion: (p1: INCallDestinationTypeResolutionResult) => void): void;
}
export var INStartCallIntentHandling: {

	prototype: INStartCallIntentHandling;
};

/**
 * @since 13.0
 */
export var INStartCallIntentIdentifier: string;

/**
 * @since 13.0
 */
export class INStartCallIntentResponse extends INIntentResponse {

	readonly code: INStartCallIntentResponseCode;

	constructor(o: { code: INStartCallIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INStartCallIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INStartCallIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INStartCallIntentResponse {
	/** The initializer token objects INStartCallIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INStartCallIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export const enum INStartCallIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	ContinueInApp = 2,

	UserConfirmationRequired = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureCallingServiceNotAvailable = 6,

	FailureContactNotSupportedByApp = 7,

	FailureAirplaneModeEnabled = 8,

	FailureUnableToHandOff = 9,

	FailureAppConfigurationRequired = 10,

	FailureCallInProgress = 11,

	FailureCallRinging = 12,

	FailureRequiringInAppAuthentication = 13
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INStartPhotoPlaybackIntent extends INIntent {

	readonly albumName: string | null;

	readonly dateCreated: INDateComponentsRange | null;

	readonly excludedAttributes: INPhotoAttributeOptions;

	readonly includedAttributes: INPhotoAttributeOptions;

	readonly locationCreated: CLPlacemark | null;

	readonly peopleInPhoto: NSArray<INPerson> | null;

	readonly peopleInPhotoOperator: INConditionalOperator;

	readonly searchTerms: NSArray<string> | null;

	readonly searchTermsOperator: INConditionalOperator;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { dateCreated: INDateComponentsRange | null; locationCreated: CLPlacemark | null; albumName: string | null; searchTerms: NSArray<string> | string[] | null; includedAttributes: INPhotoAttributeOptions; excludedAttributes: INPhotoAttributeOptions; peopleInPhoto: NSArray<INPerson> | INPerson[] | null; });

	constructor(args: interop.Args<{}, INStartPhotoPlaybackIntent.Initializers>);

	initWithDateCreatedLocationCreatedAlbumNameSearchTermsIncludedAttributesExcludedAttributesPeopleInPhoto(dateCreated: INDateComponentsRange | null, locationCreated: CLPlacemark | null, albumName: string | null, searchTerms: NSArray<string> | string[] | null, includedAttributes: INPhotoAttributeOptions, excludedAttributes: INPhotoAttributeOptions, peopleInPhoto: NSArray<INPerson> | INPerson[] | null): this;
}

export namespace INStartPhotoPlaybackIntent {
	/** The initializer token objects INStartPhotoPlaybackIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { dateCreated: INDateComponentsRange | null; locationCreated: CLPlacemark | null; albumName: string | null; searchTerms: NSArray<string> | string[] | null; includedAttributes: INPhotoAttributeOptions; excludedAttributes: INPhotoAttributeOptions; peopleInPhoto: NSArray<INPerson> | INPerson[] | null; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export interface INStartPhotoPlaybackIntentHandling extends NSObjectProtocol {

	confirmStartPhotoPlaybackCompletion?(intent: INStartPhotoPlaybackIntent, completion: (p1: INStartPhotoPlaybackIntentResponse) => void): void;

	handleStartPhotoPlaybackCompletion(intent: INStartPhotoPlaybackIntent, completion: (p1: INStartPhotoPlaybackIntentResponse) => void): void;

	resolveAlbumNameForStartPhotoPlaybackWithCompletion?(intent: INStartPhotoPlaybackIntent, completion: (p1: INStringResolutionResult) => void): void;

	resolveDateCreatedForStartPhotoPlaybackWithCompletion?(intent: INStartPhotoPlaybackIntent, completion: (p1: INDateComponentsRangeResolutionResult) => void): void;

	resolveLocationCreatedForStartPhotoPlaybackWithCompletion?(intent: INStartPhotoPlaybackIntent, completion: (p1: INPlacemarkResolutionResult) => void): void;

	resolvePeopleInPhotoForStartPhotoPlaybackWithCompletion?(intent: INStartPhotoPlaybackIntent, completion: (p1: NSArray<INPersonResolutionResult>) => void): void;
}
export var INStartPhotoPlaybackIntentHandling: {

	prototype: INStartPhotoPlaybackIntentHandling;
};

/**
 * @since 10.0
 */
export var INStartPhotoPlaybackIntentIdentifier: string;

/**
 * @since 10.0
 * @deprecated 15.0
 */
export class INStartPhotoPlaybackIntentResponse extends INIntentResponse {

	readonly code: INStartPhotoPlaybackIntentResponseCode;

	searchResultsCount: number | null;

	constructor(o: { code: INStartPhotoPlaybackIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INStartPhotoPlaybackIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INStartPhotoPlaybackIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INStartPhotoPlaybackIntentResponse {
	/** The initializer token objects INStartPhotoPlaybackIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INStartPhotoPlaybackIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 * @deprecated 15.0
 */
export const enum INStartPhotoPlaybackIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	ContinueInApp = 2,

	Failure = 3,

	FailureRequiringAppLaunch = 4,

	FailureAppConfigurationRequired = 5
}

/**
 * @since 10.0
 * @deprecated 13.0
 */
export class INStartVideoCallIntent extends INIntent {

	readonly contacts: NSArray<INPerson> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { contacts: NSArray<INPerson> | INPerson[] | null; });

	constructor(args: interop.Args<{}, INStartVideoCallIntent.Initializers>);

	initWithContacts(contacts: NSArray<INPerson> | INPerson[] | null): this;
}

export namespace INStartVideoCallIntent {
	/** The initializer token objects INStartVideoCallIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { contacts: NSArray<INPerson> | INPerson[] | null; };
}

/**
 * @since 10.0
 * @deprecated 13.0
 */
export interface INStartVideoCallIntentHandling extends NSObjectProtocol {

	confirmStartVideoCallCompletion?(intent: INStartVideoCallIntent, completion: (p1: INStartVideoCallIntentResponse) => void): void;

	handleStartVideoCallCompletion(intent: INStartVideoCallIntent, completion: (p1: INStartVideoCallIntentResponse) => void): void;

	resolveContactsForStartVideoCallWithCompletion?(intent: INStartVideoCallIntent, completion: (p1: NSArray<INPersonResolutionResult>) => void): void;
}
export var INStartVideoCallIntentHandling: {

	prototype: INStartVideoCallIntentHandling;
};

/**
 * @since 10.0
 * @deprecated 13.0
 */
export var INStartVideoCallIntentIdentifier: string;

/**
 * @since 10.0
 * @deprecated 13.0
 */
export class INStartVideoCallIntentResponse extends INIntentResponse {

	readonly code: INStartVideoCallIntentResponseCode;

	constructor(o: { code: INStartVideoCallIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INStartVideoCallIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INStartVideoCallIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INStartVideoCallIntentResponse {
	/** The initializer token objects INStartVideoCallIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INStartVideoCallIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 * @deprecated 13.0
 */
export const enum INStartVideoCallIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	ContinueInApp = 2,

	Failure = 3,

	FailureRequiringAppLaunch = 4,

	FailureAppConfigurationRequired = 5,

	FailureCallingServiceNotAvailable = 6,

	FailureContactNotSupportedByApp = 7,

	FailureInvalidNumber = 8
}

/**
 * @since 10.0
 */
export class INStartWorkoutIntent extends INIntent {

	readonly goalValue: number | null;

	readonly isOpenEnded: number | null;

	readonly workoutGoalUnitType: INWorkoutGoalUnitType;

	readonly workoutLocationType: INWorkoutLocationType;

	readonly workoutName: INSpeakableString | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { workoutName: INSpeakableString | null; goalValue: number | null; workoutGoalUnitType: INWorkoutGoalUnitType; workoutLocationType: INWorkoutLocationType; isOpenEnded: number | null; });

	constructor(args: interop.Args<{}, INStartWorkoutIntent.Initializers>);

	initWithWorkoutNameGoalValueWorkoutGoalUnitTypeWorkoutLocationTypeIsOpenEnded(workoutName: INSpeakableString | null, goalValue: number | null, workoutGoalUnitType: INWorkoutGoalUnitType, workoutLocationType: INWorkoutLocationType, isOpenEnded: number | null): this;
}

export namespace INStartWorkoutIntent {
	/** The initializer token objects INStartWorkoutIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { workoutName: INSpeakableString | null; goalValue: number | null; workoutGoalUnitType: INWorkoutGoalUnitType; workoutLocationType: INWorkoutLocationType; isOpenEnded: number | null; };
}

/**
 * @since 10.0
 */
export interface INStartWorkoutIntentHandling extends NSObjectProtocol {

	confirmStartWorkoutCompletion?(intent: INStartWorkoutIntent, completion: (p1: INStartWorkoutIntentResponse) => void): void;

	handleStartWorkoutCompletion(intent: INStartWorkoutIntent, completion: (p1: INStartWorkoutIntentResponse) => void): void;

	resolveGoalValueForStartWorkoutWithCompletion?(intent: INStartWorkoutIntent, completion: (p1: INDoubleResolutionResult) => void): void;

	resolveIsOpenEndedForStartWorkoutWithCompletion?(intent: INStartWorkoutIntent, completion: (p1: INBooleanResolutionResult) => void): void;

	resolveWorkoutGoalUnitTypeForStartWorkoutWithCompletion?(intent: INStartWorkoutIntent, completion: (p1: INWorkoutGoalUnitTypeResolutionResult) => void): void;

	resolveWorkoutLocationTypeForStartWorkoutWithCompletion?(intent: INStartWorkoutIntent, completion: (p1: INWorkoutLocationTypeResolutionResult) => void): void;

	resolveWorkoutNameForStartWorkoutWithCompletion?(intent: INStartWorkoutIntent, completion: (p1: INSpeakableStringResolutionResult) => void): void;
}
export var INStartWorkoutIntentHandling: {

	prototype: INStartWorkoutIntentHandling;
};

/**
 * @since 10.0
 */
export var INStartWorkoutIntentIdentifier: string;

/**
 * @since 10.0
 */
export class INStartWorkoutIntentResponse extends INIntentResponse {

	readonly code: INStartWorkoutIntentResponseCode;

	constructor(o: { code: INStartWorkoutIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INStartWorkoutIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INStartWorkoutIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INStartWorkoutIntentResponse {
	/** The initializer token objects INStartWorkoutIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INStartWorkoutIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum INStartWorkoutIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	ContinueInApp = 2,

	Failure = 3,

	FailureRequiringAppLaunch = 4,

	FailureOngoingWorkout = 5,

	FailureNoMatchingWorkout = 6,

	HandleInApp = 7,

	Success = 8
}

/**
 * @since 18.0
 */
export class INSticker extends NSObject implements NSCopying, NSSecureCoding {

	readonly emoji: string | null;

	readonly type: INStickerType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { type: INStickerType; emoji: string | null; });

	constructor(args: interop.Args<{}, INSticker.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTypeEmoji(type: INStickerType, emoji: string | null): this;
}

export namespace INSticker {
	/** The initializer token objects INSticker answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { type: INStickerType; emoji: string | null; };
}

/**
 * @since 18.0
 */
export const enum INStickerType {

	Unknown = 0,

	Emoji = 1,

	Generic = 2
}

/**
 * @since 10.0
 */
export class INStringResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INStringResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithStringToConfirm(stringToConfirm: string | null): INStringResolutionResult;

	static disambiguationWithStringsToDisambiguate(stringsToDisambiguate: NSArray<string> | string[]): INStringResolutionResult;

	static needsValue(): INStringResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INStringResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedString(resolvedString: string): INStringResolutionResult;

	static unsupported(): INStringResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INStringResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INStringResolutionResult {
	/** The initializer token objects INStringResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INTask extends NSObject implements NSCopying, NSSecureCoding {

	readonly createdDateComponents: NSDateComponents | null;

	readonly identifier: string | null;

	readonly modifiedDateComponents: NSDateComponents | null;

	/**
	 * @since 13.0
	 */
	readonly priority: INTaskPriority;

	readonly spatialEventTrigger: INSpatialEventTrigger | null;

	readonly status: INTaskStatus;

	readonly taskType: INTaskType;

	readonly temporalEventTrigger: INTemporalEventTrigger | null;

	readonly title: INSpeakableString;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { title: INSpeakableString; status: INTaskStatus; taskType: INTaskType; spatialEventTrigger: INSpatialEventTrigger | null; temporalEventTrigger: INTemporalEventTrigger | null; createdDateComponents: NSDateComponents | null; modifiedDateComponents: NSDateComponents | null; identifier: string | null; });

	/**
	 * @since 13.0
	 */
	constructor(o: { title: INSpeakableString; status: INTaskStatus; taskType: INTaskType; spatialEventTrigger: INSpatialEventTrigger | null; temporalEventTrigger: INTemporalEventTrigger | null; createdDateComponents: NSDateComponents | null; modifiedDateComponents: NSDateComponents | null; identifier: string | null; priority: INTaskPriority; });

	constructor(args: interop.Args<{}, INTask.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTitleStatusTaskTypeSpatialEventTriggerTemporalEventTriggerCreatedDateComponentsModifiedDateComponentsIdentifier(title: INSpeakableString, status: INTaskStatus, taskType: INTaskType, spatialEventTrigger: INSpatialEventTrigger | null, temporalEventTrigger: INTemporalEventTrigger | null, createdDateComponents: NSDateComponents | null, modifiedDateComponents: NSDateComponents | null, identifier: string | null): this;

	/**
	 * @since 13.0
	 */
	initWithTitleStatusTaskTypeSpatialEventTriggerTemporalEventTriggerCreatedDateComponentsModifiedDateComponentsIdentifierPriority(title: INSpeakableString, status: INTaskStatus, taskType: INTaskType, spatialEventTrigger: INSpatialEventTrigger | null, temporalEventTrigger: INTemporalEventTrigger | null, createdDateComponents: NSDateComponents | null, modifiedDateComponents: NSDateComponents | null, identifier: string | null, priority: INTaskPriority): this;
}

export namespace INTask {
	/** The initializer token objects INTask answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { title: INSpeakableString; status: INTaskStatus; taskType: INTaskType; spatialEventTrigger: INSpatialEventTrigger | null; temporalEventTrigger: INTemporalEventTrigger | null; createdDateComponents: NSDateComponents | null; modifiedDateComponents: NSDateComponents | null; identifier: string | null; } | { title: INSpeakableString; status: INTaskStatus; taskType: INTaskType; spatialEventTrigger: INSpatialEventTrigger | null; temporalEventTrigger: INTemporalEventTrigger | null; createdDateComponents: NSDateComponents | null; modifiedDateComponents: NSDateComponents | null; identifier: string | null; priority: INTaskPriority; };
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INTaskList extends NSObject implements NSCopying, NSSecureCoding {

	readonly createdDateComponents: NSDateComponents | null;

	readonly groupName: INSpeakableString | null;

	readonly identifier: string | null;

	readonly modifiedDateComponents: NSDateComponents | null;

	readonly tasks: NSArray<INTask>;

	readonly title: INSpeakableString;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { title: INSpeakableString; tasks: NSArray<INTask> | INTask[]; groupName: INSpeakableString | null; createdDateComponents: NSDateComponents | null; modifiedDateComponents: NSDateComponents | null; identifier: string | null; });

	constructor(args: interop.Args<{}, INTaskList.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTitleTasksGroupNameCreatedDateComponentsModifiedDateComponentsIdentifier(title: INSpeakableString, tasks: NSArray<INTask> | INTask[], groupName: INSpeakableString | null, createdDateComponents: NSDateComponents | null, modifiedDateComponents: NSDateComponents | null, identifier: string | null): this;
}

export namespace INTaskList {
	/** The initializer token objects INTaskList answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { title: INSpeakableString; tasks: NSArray<INTask> | INTask[]; groupName: INSpeakableString | null; createdDateComponents: NSDateComponents | null; modifiedDateComponents: NSDateComponents | null; identifier: string | null; };
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INTaskListResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INTaskListResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithTaskListToConfirm(taskListToConfirm: INTaskList | null): INTaskListResolutionResult;

	static disambiguationWithTaskListsToDisambiguate(taskListsToDisambiguate: NSArray<INTaskList> | INTaskList[]): INTaskListResolutionResult;

	static needsValue(): INTaskListResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INTaskListResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedTaskList(resolvedTaskList: INTaskList): INTaskListResolutionResult;

	static unsupported(): INTaskListResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INTaskListResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INTaskListResolutionResult {
	/** The initializer token objects INTaskListResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 * @deprecated 27.0
 */
export const enum INTaskPriority {

	Unknown = 0,

	NotFlagged = 1,

	Flagged = 2
}

/**
 * @since 13.0
 * @deprecated 27.0
 */
export class INTaskPriorityResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INTaskPriorityResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithTaskPriorityToConfirm(taskPriorityToConfirm: INTaskPriority): INTaskPriorityResolutionResult;

	static needsValue(): INTaskPriorityResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INTaskPriorityResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedTaskPriority(resolvedTaskPriority: INTaskPriority): INTaskPriorityResolutionResult;

	static unsupported(): INTaskPriorityResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INTaskPriorityResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INTaskPriorityResolutionResult {
	/** The initializer token objects INTaskPriorityResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INTaskResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INTaskResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithTaskToConfirm(taskToConfirm: INTask | null): INTaskResolutionResult;

	static disambiguationWithTasksToDisambiguate(tasksToDisambiguate: NSArray<INTask> | INTask[]): INTaskResolutionResult;

	static needsValue(): INTaskResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INTaskResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedTask(resolvedTask: INTask): INTaskResolutionResult;

	static unsupported(): INTaskResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INTaskResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INTaskResolutionResult {
	/** The initializer token objects INTaskResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export const enum INTaskStatus {

	Unknown = 0,

	NotCompleted = 1,

	Completed = 2
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INTaskStatusResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INTaskStatusResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithTaskStatusToConfirm(taskStatusToConfirm: INTaskStatus): INTaskStatusResolutionResult;

	static needsValue(): INTaskStatusResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INTaskStatusResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedTaskStatus(resolvedTaskStatus: INTaskStatus): INTaskStatusResolutionResult;

	static unsupported(): INTaskStatusResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INTaskStatusResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INTaskStatusResolutionResult {
	/** The initializer token objects INTaskStatusResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export const enum INTaskType {

	Unknown = 0,

	NotCompletable = 1,

	Completable = 2
}

/**
 * @since 10.0
 */
export class INTemperatureResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INTemperatureResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithTemperatureToConfirm(temperatureToConfirm: NSMeasurement<NSUnitTemperature> | null): INTemperatureResolutionResult;

	static disambiguationWithTemperaturesToDisambiguate(temperaturesToDisambiguate: NSArray<NSMeasurement<NSUnitTemperature>> | NSMeasurement<NSUnitTemperature>[]): INTemperatureResolutionResult;

	static needsValue(): INTemperatureResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INTemperatureResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedTemperature(resolvedTemperature: NSMeasurement<NSUnitTemperature>): INTemperatureResolutionResult;

	static unsupported(): INTemperatureResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INTemperatureResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INTemperatureResolutionResult {
	/** The initializer token objects INTemperatureResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export class INTemporalEventTrigger extends NSObject implements NSCopying, NSSecureCoding {

	readonly dateComponentsRange: INDateComponentsRange;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { dateComponentsRange: INDateComponentsRange; });

	constructor(args: interop.Args<{}, INTemporalEventTrigger.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithDateComponentsRange(dateComponentsRange: INDateComponentsRange): this;
}

export namespace INTemporalEventTrigger {
	/** The initializer token objects INTemporalEventTrigger answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { dateComponentsRange: INDateComponentsRange; };
}

/**
 * @since 11.0
 */
export class INTemporalEventTriggerResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INTemporalEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithTemporalEventTriggerToConfirm(temporalEventTriggerToConfirm: INTemporalEventTrigger | null): INTemporalEventTriggerResolutionResult;

	static disambiguationWithTemporalEventTriggersToDisambiguate(temporalEventTriggersToDisambiguate: NSArray<INTemporalEventTrigger> | INTemporalEventTrigger[]): INTemporalEventTriggerResolutionResult;

	static needsValue(): INTemporalEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INTemporalEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedTemporalEventTrigger(resolvedTemporalEventTrigger: INTemporalEventTrigger): INTemporalEventTriggerResolutionResult;

	static unsupported(): INTemporalEventTriggerResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INTemporalEventTriggerResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INTemporalEventTriggerResolutionResult {
	/** The initializer token objects INTemporalEventTriggerResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 * @deprecated 27.0
 */
export const enum INTemporalEventTriggerTypeOptions {

	NotScheduled = 1,

	ScheduledNonRecurring = 2,

	ScheduledRecurring = 4
}

/**
 * @since 13.0
 * @deprecated 27.0
 */
export class INTemporalEventTriggerTypeOptionsResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INTemporalEventTriggerTypeOptionsResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithTemporalEventTriggerTypeOptionsToConfirm(temporalEventTriggerTypeOptionsToConfirm: INTemporalEventTriggerTypeOptions): INTemporalEventTriggerTypeOptionsResolutionResult;

	static needsValue(): INTemporalEventTriggerTypeOptionsResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INTemporalEventTriggerTypeOptionsResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedTemporalEventTriggerTypeOptions(resolvedTemporalEventTriggerTypeOptions: INTemporalEventTriggerTypeOptions): INTemporalEventTriggerTypeOptionsResolutionResult;

	static unsupported(): INTemporalEventTriggerTypeOptionsResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INTemporalEventTriggerTypeOptionsResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INTemporalEventTriggerTypeOptionsResolutionResult {
	/** The initializer token objects INTemporalEventTriggerTypeOptionsResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class INTermsAndConditions extends NSObject implements NSCopying, NSSecureCoding {

	readonly localizedTermsAndConditionsText: string;

	readonly privacyPolicyURL: NSURL | null;

	readonly termsAndConditionsURL: NSURL | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { localizedTermsAndConditionsText: string; privacyPolicyURL: NSURL | null; termsAndConditionsURL: NSURL | null; });

	constructor(args: interop.Args<{}, INTermsAndConditions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithLocalizedTermsAndConditionsTextPrivacyPolicyURLTermsAndConditionsURL(localizedTermsAndConditionsText: string, privacyPolicyURL: NSURL | null, termsAndConditionsURL: NSURL | null): this;
}

export namespace INTermsAndConditions {
	/** The initializer token objects INTermsAndConditions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { localizedTermsAndConditionsText: string; privacyPolicyURL: NSURL | null; termsAndConditionsURL: NSURL | null; };
}

/**
 * @since 11.0
 * @deprecated 27.0
 */
export class INTextNoteContent extends INNoteContent implements NSCopying, NSSecureCoding {

	readonly text: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { text: string; });

	constructor(args: interop.Args<{}, INTextNoteContent.Initializers>);

	initWithText(text: string): this;
}

export namespace INTextNoteContent {
	/** The initializer token objects INTextNoteContent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { text: string; };
}

/**
 * @since 13.0
 */
export class INTicketedEvent extends NSObject implements NSCopying, NSSecureCoding {

	readonly category: INTicketedEventCategory;

	readonly eventDuration: INDateComponentsRange;

	readonly location: CLPlacemark | null;

	readonly name: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { category: INTicketedEventCategory; name: string; eventDuration: INDateComponentsRange; location: CLPlacemark | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INTicketedEvent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCategoryNameEventDurationLocation(category: INTicketedEventCategory, name: string, eventDuration: INDateComponentsRange, location: CLPlacemark | null): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace INTicketedEvent {
	/** The initializer token objects INTicketedEvent answers to, for [interop.initializer.args]. */
	type Initializers = { category: INTicketedEventCategory; name: string; eventDuration: INDateComponentsRange; location: CLPlacemark | null; } | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export const enum INTicketedEventCategory {

	Unknown = 0,

	Movie = 1
}

/**
 * @since 13.0
 */
export class INTicketedEventReservation extends INReservation implements NSCopying, NSSecureCoding {

	readonly event: INTicketedEvent;

	readonly reservedSeat: INSeat | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; reservedSeat: INSeat | null; event: INTicketedEvent; });

	/**
	 * @since 14.0
	 */
	constructor(o: { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; URL: NSURL | null; reservedSeat: INSeat | null; event: INTicketedEvent; });

	constructor(args: interop.Args<{}, INTicketedEventReservation.Initializers>);

	initWithItemReferenceReservationNumberBookingTimeReservationStatusReservationHolderNameActionsReservedSeatEvent(itemReference: INSpeakableString, reservationNumber: string | null, bookingTime: Date | null, reservationStatus: INReservationStatus, reservationHolderName: string | null, actions: NSArray<INReservationAction> | INReservationAction[] | null, reservedSeat: INSeat | null, event: INTicketedEvent): this;

	/**
	 * @since 14.0
	 */
	initWithItemReferenceReservationNumberBookingTimeReservationStatusReservationHolderNameActionsURLReservedSeatEvent(itemReference: INSpeakableString, reservationNumber: string | null, bookingTime: Date | null, reservationStatus: INReservationStatus, reservationHolderName: string | null, actions: NSArray<INReservationAction> | INReservationAction[] | null, URL: NSURL | null, reservedSeat: INSeat | null, event: INTicketedEvent): this;
}

export namespace INTicketedEventReservation {
	/** The initializer token objects INTicketedEventReservation answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; reservedSeat: INSeat | null; event: INTicketedEvent; } | { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; URL: NSURL | null; reservedSeat: INSeat | null; event: INTicketedEvent; };
}

/**
 * @since 13.0
 */
export class INTimeIntervalResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INTimeIntervalResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithTimeIntervalToConfirm(timeIntervalToConfirm: number): INTimeIntervalResolutionResult;

	static needsValue(): INTimeIntervalResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INTimeIntervalResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedTimeInterval(resolvedTimeInterval: number): INTimeIntervalResolutionResult;

	static unsupported(): INTimeIntervalResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INTimeIntervalResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INTimeIntervalResolutionResult {
	/** The initializer token objects INTimeIntervalResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class INTrainReservation extends INReservation implements NSCopying, NSSecureCoding {

	readonly reservedSeat: INSeat | null;

	readonly trainTrip: INTrainTrip;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; reservedSeat: INSeat | null; trainTrip: INTrainTrip; });

	/**
	 * @since 14.0
	 */
	constructor(o: { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; URL: NSURL | null; reservedSeat: INSeat | null; trainTrip: INTrainTrip; });

	constructor(args: interop.Args<{}, INTrainReservation.Initializers>);

	initWithItemReferenceReservationNumberBookingTimeReservationStatusReservationHolderNameActionsReservedSeatTrainTrip(itemReference: INSpeakableString, reservationNumber: string | null, bookingTime: Date | null, reservationStatus: INReservationStatus, reservationHolderName: string | null, actions: NSArray<INReservationAction> | INReservationAction[] | null, reservedSeat: INSeat | null, trainTrip: INTrainTrip): this;

	/**
	 * @since 14.0
	 */
	initWithItemReferenceReservationNumberBookingTimeReservationStatusReservationHolderNameActionsURLReservedSeatTrainTrip(itemReference: INSpeakableString, reservationNumber: string | null, bookingTime: Date | null, reservationStatus: INReservationStatus, reservationHolderName: string | null, actions: NSArray<INReservationAction> | INReservationAction[] | null, URL: NSURL | null, reservedSeat: INSeat | null, trainTrip: INTrainTrip): this;
}

export namespace INTrainReservation {
	/** The initializer token objects INTrainReservation answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; reservedSeat: INSeat | null; trainTrip: INTrainTrip; } | { itemReference: INSpeakableString; reservationNumber: string | null; bookingTime: Date | null; reservationStatus: INReservationStatus; reservationHolderName: string | null; actions: NSArray<INReservationAction> | INReservationAction[] | null; URL: NSURL | null; reservedSeat: INSeat | null; trainTrip: INTrainTrip; };
}

/**
 * @since 13.0
 */
export class INTrainTrip extends NSObject implements NSCopying, NSSecureCoding {

	readonly arrivalPlatform: string | null;

	readonly arrivalStationLocation: CLPlacemark;

	readonly departurePlatform: string | null;

	readonly departureStationLocation: CLPlacemark;

	readonly provider: string | null;

	readonly trainName: string | null;

	readonly trainNumber: string | null;

	readonly tripDuration: INDateComponentsRange;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { provider: string | null; trainName: string | null; trainNumber: string | null; tripDuration: INDateComponentsRange; departureStationLocation: CLPlacemark; departurePlatform: string | null; arrivalStationLocation: CLPlacemark; arrivalPlatform: string | null; });

	constructor(args: interop.Args<{}, INTrainTrip.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithProviderTrainNameTrainNumberTripDurationDepartureStationLocationDeparturePlatformArrivalStationLocationArrivalPlatform(provider: string | null, trainName: string | null, trainNumber: string | null, tripDuration: INDateComponentsRange, departureStationLocation: CLPlacemark, departurePlatform: string | null, arrivalStationLocation: CLPlacemark, arrivalPlatform: string | null): this;
}

export namespace INTrainTrip {
	/** The initializer token objects INTrainTrip answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { provider: string | null; trainName: string | null; trainNumber: string | null; tripDuration: INDateComponentsRange; departureStationLocation: CLPlacemark; departurePlatform: string | null; arrivalStationLocation: CLPlacemark; arrivalPlatform: string | null; };
}

/**
 * @since 11.0
 * @deprecated 15.0
 */
export class INTransferMoneyIntent extends INIntent {

	readonly fromAccount: INPaymentAccount | null;

	readonly toAccount: INPaymentAccount | null;

	readonly transactionAmount: INPaymentAmount | null;

	readonly transactionNote: string | null;

	readonly transactionScheduledDate: INDateComponentsRange | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { fromAccount: INPaymentAccount | null; toAccount: INPaymentAccount | null; transactionAmount: INPaymentAmount | null; transactionScheduledDate: INDateComponentsRange | null; transactionNote: string | null; });

	constructor(args: interop.Args<{}, INTransferMoneyIntent.Initializers>);

	initWithFromAccountToAccountTransactionAmountTransactionScheduledDateTransactionNote(fromAccount: INPaymentAccount | null, toAccount: INPaymentAccount | null, transactionAmount: INPaymentAmount | null, transactionScheduledDate: INDateComponentsRange | null, transactionNote: string | null): this;
}

export namespace INTransferMoneyIntent {
	/** The initializer token objects INTransferMoneyIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { fromAccount: INPaymentAccount | null; toAccount: INPaymentAccount | null; transactionAmount: INPaymentAmount | null; transactionScheduledDate: INDateComponentsRange | null; transactionNote: string | null; };
}

/**
 * @since 11.0
 * @deprecated 15.0
 */
export interface INTransferMoneyIntentHandling extends NSObjectProtocol {

	confirmTransferMoneyCompletion?(intent: INTransferMoneyIntent, completion: (p1: INTransferMoneyIntentResponse) => void): void;

	handleTransferMoneyCompletion(intent: INTransferMoneyIntent, completion: (p1: INTransferMoneyIntentResponse) => void): void;

	resolveFromAccountForTransferMoneyWithCompletion?(intent: INTransferMoneyIntent, completion: (p1: INPaymentAccountResolutionResult) => void): void;

	resolveToAccountForTransferMoneyWithCompletion?(intent: INTransferMoneyIntent, completion: (p1: INPaymentAccountResolutionResult) => void): void;

	resolveTransactionAmountForTransferMoneyWithCompletion?(intent: INTransferMoneyIntent, completion: (p1: INPaymentAmountResolutionResult) => void): void;

	resolveTransactionNoteForTransferMoneyWithCompletion?(intent: INTransferMoneyIntent, completion: (p1: INStringResolutionResult) => void): void;

	resolveTransactionScheduledDateForTransferMoneyWithCompletion?(intent: INTransferMoneyIntent, completion: (p1: INDateComponentsRangeResolutionResult) => void): void;
}
export var INTransferMoneyIntentHandling: {

	prototype: INTransferMoneyIntentHandling;
};

/**
 * @since 11.0
 * @deprecated 15.0
 */
export class INTransferMoneyIntentResponse extends INIntentResponse {

	readonly code: INTransferMoneyIntentResponseCode;

	fromAccount: INPaymentAccount | null;

	toAccount: INPaymentAccount | null;

	transactionAmount: INPaymentAmount | null;

	transactionNote: string | null;

	transactionScheduledDate: INDateComponentsRange | null;

	transferFee: INCurrencyAmount | null;

	constructor(o: { code: INTransferMoneyIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INTransferMoneyIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INTransferMoneyIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INTransferMoneyIntentResponse {
	/** The initializer token objects INTransferMoneyIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INTransferMoneyIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 * @deprecated 15.0
 */
export const enum INTransferMoneyIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureCredentialsUnverified = 6,

	FailureInsufficientFunds = 7
}

/**
 * @since 13.0
 */
export class INURLResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INURLResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithURLToConfirm(urlToConfirm: NSURL | null): INURLResolutionResult;

	static disambiguationWithURLsToDisambiguate(urlsToDisambiguate: NSArray<NSURL> | NSURL[]): INURLResolutionResult;

	static needsValue(): INURLResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INURLResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedURL(resolvedURL: NSURL): INURLResolutionResult;

	static unsupported(): INURLResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INURLResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INURLResolutionResult {
	/** The initializer token objects INURLResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 17.0
 */
export class INUnsendMessagesIntent extends INIntent {

	readonly messageIdentifiers: NSArray<string> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { messageIdentifiers: NSArray<string> | string[] | null; });

	constructor(args: interop.Args<{}, INUnsendMessagesIntent.Initializers>);

	initWithMessageIdentifiers(messageIdentifiers: NSArray<string> | string[] | null): this;
}

export namespace INUnsendMessagesIntent {
	/** The initializer token objects INUnsendMessagesIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { messageIdentifiers: NSArray<string> | string[] | null; };
}

/**
 * @since 17.0
 */
export interface INUnsendMessagesIntentHandling extends NSObjectProtocol {

	confirmUnsendMessagesCompletion?(intent: INUnsendMessagesIntent, completion: (p1: INUnsendMessagesIntentResponse) => void): void;

	handleUnsendMessagesCompletion(intent: INUnsendMessagesIntent, completion: (p1: INUnsendMessagesIntentResponse) => void): void;
}
export var INUnsendMessagesIntentHandling: {

	prototype: INUnsendMessagesIntentHandling;
};

/**
 * @since 17.0
 */
export class INUnsendMessagesIntentResponse extends INIntentResponse {

	readonly code: INUnsendMessagesIntentResponseCode;

	constructor(o: { code: INUnsendMessagesIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INUnsendMessagesIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INUnsendMessagesIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INUnsendMessagesIntentResponse {
	/** The initializer token objects INUnsendMessagesIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INUnsendMessagesIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export const enum INUnsendMessagesIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5,

	FailureMessageNotFound = 6,

	FailurePastUnsendTimeLimit = 7,

	FailureMessageTypeUnsupported = 8,

	FailureUnsupportedOnService = 9,

	FailureMessageServiceNotAvailable = 10,

	FailureRequiringInAppAuthentication = 11
}

/**
 * @since 12.0
 */
export class INUpcomingMediaManager extends NSObject {

	static readonly sharedManager: INUpcomingMediaManager;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, INUpcomingMediaManager.Initializers>);

	setPredictionModeForType(mode: INUpcomingMediaPredictionMode, type: INMediaItemType): void;

	setSuggestedMediaIntents(intents: NSOrderedSet<INPlayMediaIntent>): void;
}

export namespace INUpcomingMediaManager {
	/** The initializer token objects INUpcomingMediaManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.0
 */
export const enum INUpcomingMediaPredictionMode {

	Default = 0,

	OnlyPredictSuggestedIntents = 1
}

/**
 * @since 13.0
 */
export class INUpdateMediaAffinityIntent extends INIntent {

	readonly affinityType: INMediaAffinityType;

	readonly mediaItems: NSArray<INMediaItem> | null;

	readonly mediaSearch: INMediaSearch | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { mediaItems: NSArray<INMediaItem> | INMediaItem[] | null; mediaSearch: INMediaSearch | null; affinityType: INMediaAffinityType; });

	constructor(args: interop.Args<{}, INUpdateMediaAffinityIntent.Initializers>);

	initWithMediaItemsMediaSearchAffinityType(mediaItems: NSArray<INMediaItem> | INMediaItem[] | null, mediaSearch: INMediaSearch | null, affinityType: INMediaAffinityType): this;
}

export namespace INUpdateMediaAffinityIntent {
	/** The initializer token objects INUpdateMediaAffinityIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { mediaItems: NSArray<INMediaItem> | INMediaItem[] | null; mediaSearch: INMediaSearch | null; affinityType: INMediaAffinityType; };
}

/**
 * @since 13.0
 */
export interface INUpdateMediaAffinityIntentHandling extends NSObjectProtocol {

	confirmUpdateMediaAffinityCompletion?(intent: INUpdateMediaAffinityIntent, completion: (p1: INUpdateMediaAffinityIntentResponse) => void): void;

	handleUpdateMediaAffinityCompletion(intent: INUpdateMediaAffinityIntent, completion: (p1: INUpdateMediaAffinityIntentResponse) => void): void;

	resolveAffinityTypeForUpdateMediaAffinityWithCompletion?(intent: INUpdateMediaAffinityIntent, completion: (p1: INMediaAffinityTypeResolutionResult) => void): void;

	resolveMediaItemsForUpdateMediaAffinityWithCompletion?(intent: INUpdateMediaAffinityIntent, completion: (p1: NSArray<INUpdateMediaAffinityMediaItemResolutionResult>) => void): void;
}
export var INUpdateMediaAffinityIntentHandling: {

	prototype: INUpdateMediaAffinityIntentHandling;
};

/**
 * @since 13.0
 */
export class INUpdateMediaAffinityIntentResponse extends INIntentResponse {

	readonly code: INUpdateMediaAffinityIntentResponseCode;

	constructor(o: { code: INUpdateMediaAffinityIntentResponseCode; userActivity: NSUserActivity | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INUpdateMediaAffinityIntentResponse.Initializers>);

	initWithCodeUserActivity(code: INUpdateMediaAffinityIntentResponseCode, userActivity: NSUserActivity | null): this;
}

export namespace INUpdateMediaAffinityIntentResponse {
	/** The initializer token objects INUpdateMediaAffinityIntentResponse answers to, for [interop.initializer.args]. */
	type Initializers = { code: INUpdateMediaAffinityIntentResponseCode; userActivity: NSUserActivity | null; } | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export const enum INUpdateMediaAffinityIntentResponseCode {

	Unspecified = 0,

	Ready = 1,

	InProgress = 2,

	Success = 3,

	Failure = 4,

	FailureRequiringAppLaunch = 5
}

/**
 * @since 13.0
 */
export class INUpdateMediaAffinityMediaItemResolutionResult extends INMediaItemResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INUpdateMediaAffinityMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithMediaItemToConfirm(mediaItemToConfirm: INMediaItem | null): INUpdateMediaAffinityMediaItemResolutionResult; // inherited from INMediaItemResolutionResult

	static disambiguationWithMediaItemsToDisambiguate(mediaItemsToDisambiguate: NSArray<INMediaItem> | INMediaItem[]): INUpdateMediaAffinityMediaItemResolutionResult; // inherited from INMediaItemResolutionResult

	static needsValue(): INUpdateMediaAffinityMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INUpdateMediaAffinityMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedMediaItem(resolvedMediaItem: INMediaItem): INUpdateMediaAffinityMediaItemResolutionResult; // inherited from INMediaItemResolutionResult

	static unsupported(): INUpdateMediaAffinityMediaItemResolutionResult; // inherited from INIntentResolutionResult

	static unsupportedForReason(reason: INUpdateMediaAffinityMediaItemUnsupportedReason): INUpdateMediaAffinityMediaItemResolutionResult;

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INUpdateMediaAffinityMediaItemResolutionResult; // inherited from INIntentResolutionResult

	constructor(o: { mediaItemResolutionResult: INMediaItemResolutionResult; });

	constructor(args: interop.Args<{}, INUpdateMediaAffinityMediaItemResolutionResult.Initializers>);

	initWithMediaItemResolutionResult(mediaItemResolutionResult: INMediaItemResolutionResult): this;
}

export namespace INUpdateMediaAffinityMediaItemResolutionResult {
	/** The initializer token objects INUpdateMediaAffinityMediaItemResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = { mediaItemResolutionResult: INMediaItemResolutionResult; };
}

/**
 * @since 13.0
 */
export const enum INUpdateMediaAffinityMediaItemUnsupportedReason {

	LoginRequired = 1,

	SubscriptionRequired = 2,

	UnsupportedMediaType = 3,

	ExplicitContentSettings = 4,

	CellularDataSettings = 5,

	RestrictedContent = 6,

	ServiceUnavailable = 7,

	RegionRestriction = 8
}

/**
 * @since 13.0
 */
export class INUserContext extends NSObject implements NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INUserContext.Initializers>);

	becomeCurrent(): void;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace INUserContext {
	/** The initializer token objects INUserContext answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.0
 * @deprecated 13.0
 */
export interface INVisualCodeDomainHandling extends INGetVisualCodeIntentHandling {
}
export var INVisualCodeDomainHandling: {

	prototype: INVisualCodeDomainHandling;
};

/**
 * @since 11.0
 * @deprecated 15.0
 */
export const enum INVisualCodeType {

	Unknown = 0,

	Contact = 1,

	RequestPayment = 2,

	SendPayment = 3,

	Transit = 4,

	Bus = 5,

	Subway = 6
}

/**
 * @since 11.0
 * @deprecated 15.0
 */
export class INVisualCodeTypeResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INVisualCodeTypeResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithVisualCodeTypeToConfirm(visualCodeTypeToConfirm: INVisualCodeType): INVisualCodeTypeResolutionResult;

	static needsValue(): INVisualCodeTypeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INVisualCodeTypeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedVisualCodeType(resolvedVisualCodeType: INVisualCodeType): INVisualCodeTypeResolutionResult;

	static unsupported(): INVisualCodeTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INVisualCodeTypeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INVisualCodeTypeResolutionResult {
	/** The initializer token objects INVisualCodeTypeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class INVocabulary extends NSObject {

	static sharedVocabulary(): INVocabulary;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, INVocabulary.Initializers>);

	removeAllVocabularyStrings(): void;

	/**
	 * @since 11.0
	 */
	setVocabularyOfType(vocabulary: NSOrderedSet<INSpeakable>, type: INVocabularyStringType): void;

	setVocabularyStringsOfType(vocabulary: NSOrderedSet<string>, type: INVocabularyStringType): void;
}

export namespace INVocabulary {
	/** The initializer token objects INVocabulary answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export const enum INVocabularyStringType {

	ContactName = 1,

	ContactGroupName = 2,

	PhotoTag = 100,

	PhotoAlbumName = 101,

	WorkoutActivityName = 200,

	CarProfileName = 300,

	CarName = 301,

	PaymentsOrganizationName = 400,

	PaymentsAccountNickname = 401,

	NotebookItemTitle = 500,

	NotebookItemGroupName = 501,

	MediaPlaylistTitle = 700,

	MediaMusicArtistName = 701,

	MediaAudiobookTitle = 702,

	MediaAudiobookAuthorName = 703,

	MediaShowTitle = 704
}

/**
 * @since 12.0
 */
export class INVoiceShortcut extends NSObject implements NSCopying, NSSecureCoding {

	readonly identifier: NSUUID;

	readonly invocationPhrase: string;

	readonly shortcut: INShortcut;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, INVoiceShortcut.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace INVoiceShortcut {
	/** The initializer token objects INVoiceShortcut answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export class INVoiceShortcutCenter extends NSObject {

	static readonly sharedCenter: INVoiceShortcutCenter;

	getAllVoiceShortcutsWithCompletion(completionHandler: (p1: NSArray<INVoiceShortcut> | null, p2: NSError | null) => void): void;

	getVoiceShortcutWithIdentifierCompletion(identifier: NSUUID, completionHandler: (p1: INVoiceShortcut | null, p2: NSError | null) => void): void;

	setShortcutSuggestions(suggestions: NSArray<INShortcut> | INShortcut[]): void;
}

export namespace INVoiceShortcutCenter {
	/** The initializer token objects INVoiceShortcutCenter answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class INVolumeResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INVolumeResolutionResult; // inherited from INIntentResolutionResult

	static confirmationRequiredWithVolumeToConfirm(volumeToConfirm: NSMeasurement<NSUnitVolume> | null): INVolumeResolutionResult;

	static disambiguationWithVolumeToDisambiguate(volumeToDisambiguate: NSArray<NSMeasurement<NSUnitVolume>> | NSMeasurement<NSUnitVolume>[]): INVolumeResolutionResult;

	static needsValue(): INVolumeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INVolumeResolutionResult; // inherited from INIntentResolutionResult

	static successWithResolvedVolume(resolvedVolume: NSMeasurement<NSUnitVolume>): INVolumeResolutionResult;

	static unsupported(): INVolumeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INVolumeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INVolumeResolutionResult {
	/** The initializer token objects INVolumeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export const enum INWorkoutGoalUnitType {

	Unknown = 0,

	Inch = 1,

	Meter = 2,

	Foot = 3,

	Mile = 4,

	Yard = 5,

	Second = 6,

	Minute = 7,

	Hour = 8,

	Joule = 9,

	KiloCalorie = 10
}

/**
 * @since 10.0
 */
export class INWorkoutGoalUnitTypeResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INWorkoutGoalUnitTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static confirmationRequiredWithValueToConfirm(valueToConfirm: INWorkoutGoalUnitType): INWorkoutGoalUnitTypeResolutionResult;

	static confirmationRequiredWithWorkoutGoalUnitTypeToConfirm(workoutGoalUnitTypeToConfirm: INWorkoutGoalUnitType): INWorkoutGoalUnitTypeResolutionResult;

	static needsValue(): INWorkoutGoalUnitTypeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INWorkoutGoalUnitTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static successWithResolvedValue(resolvedValue: INWorkoutGoalUnitType): INWorkoutGoalUnitTypeResolutionResult;

	static successWithResolvedWorkoutGoalUnitType(resolvedWorkoutGoalUnitType: INWorkoutGoalUnitType): INWorkoutGoalUnitTypeResolutionResult;

	static unsupported(): INWorkoutGoalUnitTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INWorkoutGoalUnitTypeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INWorkoutGoalUnitTypeResolutionResult {
	/** The initializer token objects INWorkoutGoalUnitTypeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export const enum INWorkoutLocationType {

	Unknown = 0,

	Outdoor = 1,

	Indoor = 2
}

/**
 * @since 10.0
 */
export class INWorkoutLocationTypeResolutionResult extends INIntentResolutionResult {

	/**
	 * @since 13.0
	 */
	static confirmationRequiredWithItemToConfirmForReason(itemToConfirm: any, reason: number): INWorkoutLocationTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static confirmationRequiredWithValueToConfirm(valueToConfirm: INWorkoutLocationType): INWorkoutLocationTypeResolutionResult;

	static confirmationRequiredWithWorkoutLocationTypeToConfirm(workoutLocationTypeToConfirm: INWorkoutLocationType): INWorkoutLocationTypeResolutionResult;

	static needsValue(): INWorkoutLocationTypeResolutionResult; // inherited from INIntentResolutionResult

	static notRequired(): INWorkoutLocationTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	static successWithResolvedValue(resolvedValue: INWorkoutLocationType): INWorkoutLocationTypeResolutionResult;

	static successWithResolvedWorkoutLocationType(resolvedWorkoutLocationType: INWorkoutLocationType): INWorkoutLocationTypeResolutionResult;

	static unsupported(): INWorkoutLocationTypeResolutionResult; // inherited from INIntentResolutionResult

	/**
	 * @since 13.0
	 */
	static unsupportedWithReason(reason: number): INWorkoutLocationTypeResolutionResult; // inherited from INIntentResolutionResult
}

export namespace INWorkoutLocationTypeResolutionResult {
	/** The initializer token objects INWorkoutLocationTypeResolutionResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierCrosstraining: string;

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierCycle: string;

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierDance: string;

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierElliptical: string;

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierExercise: string;

/**
 * @since 12.0
 */
export var INWorkoutNameIdentifierHighIntensityIntervalTraining: string;

/**
 * @since 12.0
 */
export var INWorkoutNameIdentifierHike: string;

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierIndoorcycle: string;

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierIndoorrun: string;

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierIndoorwalk: string;

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierMove: string;

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierOther: string;

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierRower: string;

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierRun: string;

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierSit: string;

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierStairs: string;

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierStand: string;

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierSteps: string;

/**
 * @since 12.0
 */
export var INWorkoutNameIdentifierSwim: string;

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierWalk: string;

/**
 * @since 10.2
 */
export var INWorkoutNameIdentifierYoga: string;

/**
 * @since 10.0
 * @deprecated 13.0
 */
export interface INWorkoutsDomainHandling extends INCancelWorkoutIntentHandling, INEndWorkoutIntentHandling, INPauseWorkoutIntentHandling, INResumeWorkoutIntentHandling, INStartWorkoutIntentHandling {
}
export var INWorkoutsDomainHandling: {

	prototype: INWorkoutsDomainHandling;
};

export var IntentsVersionNumber: number;

export var IntentsVersionString: interop.Reference<number>;
}

declare module "ns:native/ios/CoreLocation" {
import type * as interop from "ns:interop";
import { CNPostalAddress } from "ns:native/ios/Contacts";
import { CLLocation } from "ns:native/ios/_LocationEssentials";

export namespace CLPlacemark {

	/**
	 * @since 10.0
	 */
	function placemarkWithLocationNamePostalAddress(location: CLLocation, name: string | null, postalAddress: CNPostalAddress | null): CLPlacemark;
}
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { INIntent, INInteraction, INShortcutAvailabilityOptions } from "ns:native/ios/Intents";

export interface NSExtensionContext {

	/**
	 * @since 13.0
	 */
	readonly intent: INIntent | null;
}

export interface NSUserActivity {

	/**
	 * @since 10.0
	 */
	readonly interaction: INInteraction | null;

	/**
	 * @since 14.0
	 */
	shortcutAvailability: INShortcutAvailabilityOptions;

	/**
	 * @since 12.0
	 */
	suggestedInvocationPhrase: string | null;
}
}

declare module "ns:native/ios/MapKit" {
import type * as interop from "ns:interop";
import { CNPostalAddress } from "ns:native/ios/Contacts";
import { CLLocation } from "ns:native/ios/_LocationEssentials";

export namespace MKPlacemark {

	/**
	 * @since 10.0
	 */
	function placemarkWithLocationNamePostalAddress(location: CLLocation, name: string | null, postalAddress: CNPostalAddress | null): MKPlacemark; // inherited from CLPlacemark
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/Intents": typeof import("ns:native/ios/Intents");
	}
}

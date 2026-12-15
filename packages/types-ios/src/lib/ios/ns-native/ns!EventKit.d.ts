/// <reference path="./ns!AddressBook.d.ts" />
/// <reference path="./ns!CoreGraphics.d.ts" />
/// <reference path="./ns!CoreLocation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!MapKit.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!_LocationEssentials.d.ts" />
declare module "ns:native/ios/EventKit" {
import type * as interop from "ns:interop";
import { NSArray, NSCoder, NSComparisonResult, NSCopying, NSDateComponents, NSError, NSExtensionContext, NSExtensionRequestHandling, NSPredicate, NSSecureCoding, NSSet, NSTimeZone, NSURL } from "ns:native/ios/Foundation";
import { MKMapItem } from "ns:native/ios/MapKit";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { CLLocation } from "ns:native/ios/_LocationEssentials";
export * from "ns:native/ios/AddressBook";
export * from "ns:native/ios/CoreGraphics";
export * from "ns:native/ios/CoreLocation";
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
 * @since 4.0
 */
export class EKAlarm extends EKObject implements NSCopying {

	static alarmWithAbsoluteDate(date: Date): EKAlarm;

	static alarmWithRelativeOffset(offset: number): EKAlarm;

	absoluteDate: Date | null;

	proximity: EKAlarmProximity;

	relativeOffset: number;

	structuredLocation: EKStructuredLocation | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, EKAlarm.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace EKAlarm {
	/** The initializer token objects EKAlarm answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum EKAlarmProximity {

	None = 0,

	Enter = 1,

	Leave = 2
}

export const enum EKAlarmType {

	Display = 0,

	Audio = 1,

	Procedure = 2,

	Email = 3
}

/**
 * @since 6.0
 */
export const enum EKAuthorizationStatus {

	NotDetermined = 0,

	Restricted = 1,

	Denied = 2,

	FullAccess = 3,

	WriteOnly = 4,

	Authorized = 3
}

/**
 * @since 4.0
 */
export class EKCalendar extends EKObject {

	/**
	 * @since 6.0
	 */
	static calendarForEntityTypeEventStore(entityType: EKEntityType, eventStore: EKEventStore): EKCalendar;

	/**
	 * @since 4.0
	 * @deprecated 6.0
	 */
	static calendarWithEventStore(eventStore: EKEventStore): EKCalendar;

	/**
	 * @since 4.0
	 */
	CGColor: any;

	/**
	 * @since 6.0
	 */
	readonly allowedEntityTypes: EKEntityMask;

	readonly allowsContentModifications: boolean;

	/**
	 * @since 5.0
	 */
	readonly calendarIdentifier: string;

	/**
	 * @since 5.0
	 */
	readonly immutable: boolean;

	source: EKSource;

	/**
	 * @since 5.0
	 */
	readonly subscribed: boolean;

	readonly supportedEventAvailabilities: EKCalendarEventAvailabilityMask;

	title: string;

	readonly type: EKCalendarType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, EKCalendar.Initializers>);
}

export namespace EKCalendar {
	/** The initializer token objects EKCalendar answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum EKCalendarEventAvailabilityMask {

	None = 0,

	Busy = 1,

	Free = 2,

	Tentative = 4,

	Unavailable = 8
}

/**
 * @since 5.0
 */
export class EKCalendarItem extends EKObject {

	/**
	 * @since 5.0
	 */
	URL: NSURL | null;

	/**
	 * @since 5.0
	 * @deprecated 6.0
	 */
	readonly UUID: string;

	alarms: NSArray<EKAlarm> | null;

	readonly attendees: NSArray<EKParticipant> | null;

	calendar: EKCalendar;

	/**
	 * @since 6.0
	 */
	readonly calendarItemExternalIdentifier: string;

	/**
	 * @since 6.0
	 */
	readonly calendarItemIdentifier: string;

	/**
	 * @since 5.0
	 */
	readonly creationDate: Date | null;

	/**
	 * @since 5.0
	 */
	readonly hasAlarms: boolean;

	/**
	 * @since 5.0
	 */
	readonly hasAttendees: boolean;

	/**
	 * @since 5.0
	 */
	readonly hasNotes: boolean;

	/**
	 * @since 5.0
	 */
	readonly hasRecurrenceRules: boolean;

	readonly lastModifiedDate: Date | null;

	location: string | null;

	notes: string | null;

	/**
	 * @since 5.0
	 */
	recurrenceRules: NSArray<EKRecurrenceRule> | null;

	/**
	 * @since 5.0
	 */
	timeZone: NSTimeZone | null;

	title: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, EKCalendarItem.Initializers>);

	addAlarm(alarm: EKAlarm): void;

	addRecurrenceRule(rule: EKRecurrenceRule): void;

	removeAlarm(alarm: EKAlarm): void;

	removeRecurrenceRule(rule: EKRecurrenceRule): void;
}

export namespace EKCalendarItem {
	/** The initializer token objects EKCalendarItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum EKCalendarType {

	Local = 0,

	CalDAV = 1,

	Exchange = 2,

	Subscription = 3,

	Birthday = 4
}

export const enum EKEntityMask {

	Event = 1,

	Reminder = 2
}

export const enum EKEntityType {

	Event = 0,

	Reminder = 1
}

export const enum EKErrorCode {

	EventNotMutable = 0,

	NoCalendar = 1,

	NoStartDate = 2,

	NoEndDate = 3,

	DatesInverted = 4,

	InternalFailure = 5,

	CalendarReadOnly = 6,

	DurationGreaterThanRecurrence = 7,

	AlarmGreaterThanRecurrence = 8,

	StartDateTooFarInFuture = 9,

	StartDateCollidesWithOtherOccurrence = 10,

	ObjectBelongsToDifferentStore = 11,

	InvitesCannotBeMoved = 12,

	InvalidSpan = 13,

	CalendarHasNoSource = 14,

	CalendarSourceCannotBeModified = 15,

	CalendarIsImmutable = 16,

	SourceDoesNotAllowCalendarAddDelete = 17,

	RecurringReminderRequiresDueDate = 18,

	StructuredLocationsNotSupported = 19,

	ReminderLocationsNotSupported = 20,

	AlarmProximityNotSupported = 21,

	CalendarDoesNotAllowEvents = 22,

	CalendarDoesNotAllowReminders = 23,

	SourceDoesNotAllowReminders = 24,

	SourceDoesNotAllowEvents = 25,

	PriorityIsInvalid = 26,

	InvalidEntityType = 27,

	ProcedureAlarmsNotMutable = 28,

	EventStoreNotAuthorized = 29,

	OSNotSupported = 30,

	InvalidInviteReplyCalendar = 31,

	NotificationsCollectionFlagNotSet = 32,

	SourceMismatch = 33,

	NotificationCollectionMismatch = 34,

	NotificationSavedWithoutCollection = 35,

	ReminderAlarmContainsEmailOrUrl = 36,

	Last = 37
}

/**
 * @since 4.0
 */
export var EKErrorDomain: string;

/**
 * @since 4.0
 */
export class EKEvent extends EKCalendarItem {

	static eventWithEventStore(eventStore: EKEventStore): EKEvent;

	allDay: boolean;

	availability: EKEventAvailability;

	/**
	 * @since 9.0
	 */
	readonly birthdayContactIdentifier: string | null;

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	readonly birthdayPersonID: number;

	endDate: Date;

	readonly eventIdentifier: string;

	readonly isDetached: boolean;

	/**
	 * @since 9.0
	 */
	readonly occurrenceDate: Date;

	readonly organizer: EKParticipant | null;

	startDate: Date;

	readonly status: EKEventStatus;

	/**
	 * @since 9.0
	 */
	structuredLocation: EKStructuredLocation | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, EKEvent.Initializers>);

	compareStartDateWithEvent(other: EKEvent): NSComparisonResult;
}

export namespace EKEvent {
	/** The initializer token objects EKEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum EKEventAvailability {

	NotSupported = -1,

	Busy = 0,

	Free = 1,

	Tentative = 2,

	Unavailable = 3
}

export const enum EKEventStatus {

	None = 0,

	Confirmed = 1,

	Tentative = 2,

	Canceled = 3
}

/**
 * @since 4.0
 */
export class EKEventStore extends NSObject {

	/**
	 * @since 6.0
	 */
	static authorizationStatusForEntityType(entityType: EKEntityType): EKAuthorizationStatus;

	/**
	 * @since 4.0
	 * @deprecated 6.0
	 */
	readonly calendars: NSArray<EKCalendar>;

	readonly defaultCalendarForNewEvents: EKCalendar | null;

	/**
	 * @since 12.0
	 */
	readonly delegateSources: NSArray<EKSource>;

	readonly eventStoreIdentifier: string;

	/**
	 * @since 5.0
	 */
	readonly sources: NSArray<EKSource>;

	constructor(); // inherited from NSObject

	/**
	 * @since 16.0
	 */
	constructor(o: { sources: NSArray<EKSource> | EKSource[]; });

	constructor(args: interop.Args<{}, EKEventStore.Initializers>);

	/**
	 * @since 6.0
	 */
	calendarItemWithIdentifier(identifier: string): EKCalendarItem | null;

	/**
	 * @since 6.0
	 */
	calendarItemsWithExternalIdentifier(externalIdentifier: string): NSArray<EKCalendarItem>;

	/**
	 * @since 5.0
	 */
	calendarWithIdentifier(identifier: string): EKCalendar | null;

	/**
	 * @since 6.0
	 */
	calendarsForEntityType(entityType: EKEntityType): NSArray<EKCalendar>;

	/**
	 * @since 6.0
	 */
	cancelFetchRequest(fetchIdentifier: any): void;

	/**
	 * @since 5.0
	 */
	commit(error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 6.0
	 */
	defaultCalendarForNewReminders(): EKCalendar | null;

	enumerateEventsMatchingPredicateUsingBlock(predicate: NSPredicate, block: (p1: EKEvent, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	eventWithIdentifier(identifier: string): EKEvent | null;

	eventsMatchingPredicate(predicate: NSPredicate): NSArray<EKEvent>;

	/**
	 * @since 6.0
	 */
	fetchRemindersMatchingPredicateCompletion(predicate: NSPredicate, completion: (p1: NSArray<EKReminder> | null) => void): any;

	/**
	 * @since 16.0
	 */
	initWithSources(sources: NSArray<EKSource> | EKSource[]): this;

	/**
	 * @since 6.0
	 */
	predicateForCompletedRemindersWithCompletionDateStartingEndingCalendars(startDate: Date | null, endDate: Date | null, calendars: NSArray<EKCalendar> | EKCalendar[] | null): NSPredicate;

	predicateForEventsWithStartDateEndDateCalendars(startDate: Date, endDate: Date, calendars: NSArray<EKCalendar> | EKCalendar[] | null): NSPredicate;

	/**
	 * @since 6.0
	 */
	predicateForIncompleteRemindersWithDueDateStartingEndingCalendars(startDate: Date | null, endDate: Date | null, calendars: NSArray<EKCalendar> | EKCalendar[] | null): NSPredicate;

	/**
	 * @since 6.0
	 */
	predicateForRemindersInCalendars(calendars: NSArray<EKCalendar> | EKCalendar[] | null): NSPredicate;

	/**
	 * @since 5.0
	 */
	refreshSourcesIfNecessary(): void;

	/**
	 * @since 5.0
	 */
	removeCalendarCommitError(calendar: EKCalendar, commit: boolean, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 5.0
	 */
	removeEventSpanCommitError(event: EKEvent, span: EKSpan, commit: boolean, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 4.0
	 */
	removeEventSpanError(event: EKEvent, span: EKSpan, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 6.0
	 */
	removeReminderCommitError(reminder: EKReminder, commit: boolean, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 6.0
	 * @deprecated 17.0
	 */
	requestAccessToEntityTypeCompletion(entityType: EKEntityType, completion: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 17.0
	 */
	requestFullAccessToEventsWithCompletion(completion: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 17.0
	 */
	requestFullAccessToRemindersWithCompletion(completion: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 17.0
	 */
	requestWriteOnlyAccessToEventsWithCompletion(completion: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 5.0
	 */
	reset(): void;

	/**
	 * @since 5.0
	 */
	saveCalendarCommitError(calendar: EKCalendar, commit: boolean, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 5.0
	 */
	saveEventSpanCommitError(event: EKEvent, span: EKSpan, commit: boolean, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 4.0
	 */
	saveEventSpanError(event: EKEvent, span: EKSpan, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 6.0
	 */
	saveReminderCommitError(reminder: EKReminder, commit: boolean, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 5.0
	 */
	sourceWithIdentifier(identifier: string): EKSource | null;
}

export namespace EKEventStore {
	/** The initializer token objects EKEventStore answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { sources: NSArray<EKSource> | EKSource[]; };
}

/**
 * @since 4.0
 */
export var EKEventStoreChangedNotification: string;

/**
 * @since 13.0
 */
export class EKObject extends NSObject {

	readonly hasChanges: boolean;

	readonly new: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, EKObject.Initializers>);

	refresh(): boolean;

	reset(): void;

	rollback(): void;
}

export namespace EKObject {
	/** The initializer token objects EKObject answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export class EKParticipant extends EKObject implements NSCopying {

	readonly URL: NSURL;

	/**
	 * @since 9.0
	 */
	readonly contactPredicate: NSPredicate;

	/**
	 * @since 6.0
	 */
	readonly currentUser: boolean;

	readonly name: string | null;

	readonly participantRole: EKParticipantRole;

	readonly participantStatus: EKParticipantStatus;

	readonly participantType: EKParticipantType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, EKParticipant.Initializers>);

	/**
	 * @since 4.0
	 */
	ABRecordWithAddressBook(addressBook: any): any | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace EKParticipant {
	/** The initializer token objects EKParticipant answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum EKParticipantRole {

	Unknown = 0,

	Required = 1,

	Optional = 2,

	Chair = 3,

	NonParticipant = 4
}

export const enum EKParticipantScheduleStatus {

	None = 0,

	Pending = 1,

	Sent = 2,

	Delivered = 3,

	RecipientNotRecognized = 4,

	NoPrivileges = 5,

	DeliveryFailed = 6,

	CannotDeliver = 7,

	RecipientNotAllowed = 8
}

export const enum EKParticipantStatus {

	Unknown = 0,

	Pending = 1,

	Accepted = 2,

	Declined = 3,

	Tentative = 4,

	Delegated = 5,

	Completed = 6,

	InProcess = 7
}

export const enum EKParticipantType {

	Unknown = 0,

	Person = 1,

	Room = 2,

	Resource = 3,

	Group = 4
}

/**
 * @since 4.0
 */
export class EKRecurrenceDayOfWeek extends NSObject implements NSCopying, NSSecureCoding {

	static dayOfWeek(dayOfTheWeek: EKWeekday): EKRecurrenceDayOfWeek;

	static dayOfWeekWeekNumber(dayOfTheWeek: EKWeekday, weekNumber: number): EKRecurrenceDayOfWeek;

	readonly dayOfTheWeek: EKWeekday;

	readonly weekNumber: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { dayOfTheWeek: EKWeekday; weekNumber: number; });

	constructor(args: interop.Args<{}, EKRecurrenceDayOfWeek.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithDayOfTheWeekWeekNumber(dayOfTheWeek: EKWeekday, weekNumber: number): this;
}

export namespace EKRecurrenceDayOfWeek {
	/** The initializer token objects EKRecurrenceDayOfWeek answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { dayOfTheWeek: EKWeekday; weekNumber: number; };
}

/**
 * @since 4.0
 */
export class EKRecurrenceEnd extends NSObject implements NSCopying, NSSecureCoding {

	static recurrenceEndWithEndDate(endDate: Date): EKRecurrenceEnd;

	static recurrenceEndWithOccurrenceCount(occurrenceCount: number): EKRecurrenceEnd;

	readonly endDate: Date | null;

	readonly occurrenceCount: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, EKRecurrenceEnd.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace EKRecurrenceEnd {
	/** The initializer token objects EKRecurrenceEnd answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum EKRecurrenceFrequency {

	Daily = 0,

	Weekly = 1,

	Monthly = 2,

	Yearly = 3
}

/**
 * @since 4.0
 */
export class EKRecurrenceRule extends EKObject implements NSCopying {

	readonly calendarIdentifier: string;

	readonly daysOfTheMonth: NSArray<number> | null;

	readonly daysOfTheWeek: NSArray<EKRecurrenceDayOfWeek> | null;

	readonly daysOfTheYear: NSArray<number> | null;

	readonly firstDayOfTheWeek: number;

	readonly frequency: EKRecurrenceFrequency;

	readonly interval: number;

	readonly monthsOfTheYear: NSArray<number> | null;

	recurrenceEnd: EKRecurrenceEnd | null;

	readonly setPositions: NSArray<number> | null;

	readonly weeksOfTheYear: NSArray<number> | null;

	constructor(); // inherited from NSObject

	constructor(o: { recurrenceWithFrequency: EKRecurrenceFrequency; interval: number; daysOfTheWeek: NSArray<EKRecurrenceDayOfWeek> | EKRecurrenceDayOfWeek[] | null; daysOfTheMonth: NSArray<number> | number[] | null; monthsOfTheYear: NSArray<number> | number[] | null; weeksOfTheYear: NSArray<number> | number[] | null; daysOfTheYear: NSArray<number> | number[] | null; setPositions: NSArray<number> | number[] | null; end: EKRecurrenceEnd | null; });

	constructor(o: { recurrenceWithFrequency: EKRecurrenceFrequency; interval: number; end: EKRecurrenceEnd | null; });

	constructor(args: interop.Args<{}, EKRecurrenceRule.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initRecurrenceWithFrequencyIntervalDaysOfTheWeekDaysOfTheMonthMonthsOfTheYearWeeksOfTheYearDaysOfTheYearSetPositionsEnd(type: EKRecurrenceFrequency, interval: number, days: NSArray<EKRecurrenceDayOfWeek> | EKRecurrenceDayOfWeek[] | null, monthDays: NSArray<number> | number[] | null, months: NSArray<number> | number[] | null, weeksOfTheYear: NSArray<number> | number[] | null, daysOfTheYear: NSArray<number> | number[] | null, setPositions: NSArray<number> | number[] | null, end: EKRecurrenceEnd | null): this;

	initRecurrenceWithFrequencyIntervalEnd(type: EKRecurrenceFrequency, interval: number, end: EKRecurrenceEnd | null): this;
}

export namespace EKRecurrenceRule {
	/** The initializer token objects EKRecurrenceRule answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { recurrenceWithFrequency: EKRecurrenceFrequency; interval: number; daysOfTheWeek: NSArray<EKRecurrenceDayOfWeek> | EKRecurrenceDayOfWeek[] | null; daysOfTheMonth: NSArray<number> | number[] | null; monthsOfTheYear: NSArray<number> | number[] | null; weeksOfTheYear: NSArray<number> | number[] | null; daysOfTheYear: NSArray<number> | number[] | null; setPositions: NSArray<number> | number[] | null; end: EKRecurrenceEnd | null; } | { recurrenceWithFrequency: EKRecurrenceFrequency; interval: number; end: EKRecurrenceEnd | null; };
}

/**
 * @since 6.0
 */
export class EKReminder extends EKCalendarItem {

	static reminderWithEventStore(eventStore: EKEventStore): EKReminder;

	completed: boolean;

	completionDate: Date | null;

	dueDateComponents: NSDateComponents | null;

	priority: number;

	startDateComponents: NSDateComponents | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, EKReminder.Initializers>);
}

export namespace EKReminder {
	/** The initializer token objects EKReminder answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum EKReminderPriority {

	None = 0,

	High = 1,

	Medium = 5,

	Low = 9
}

/**
 * @since 5.0
 */
export class EKSource extends EKObject {

	/**
	 * @since 4.0
	 * @deprecated 6.0
	 */
	readonly calendars: NSSet<EKCalendar>;

	/**
	 * @since 16.0
	 */
	readonly isDelegate: boolean;

	readonly sourceIdentifier: string;

	readonly sourceType: EKSourceType;

	readonly title: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, EKSource.Initializers>);

	/**
	 * @since 6.0
	 */
	calendarsForEntityType(entityType: EKEntityType): NSSet<EKCalendar>;
}

export namespace EKSource {
	/** The initializer token objects EKSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum EKSourceType {

	Local = 0,

	Exchange = 1,

	CalDAV = 2,

	MobileMe = 3,

	Subscribed = 4,

	Birthdays = 5
}

export const enum EKSpan {

	ThisEvent = 0,

	FutureEvents = 1
}

/**
 * @since 6.0
 */
export class EKStructuredLocation extends EKObject implements NSCopying {

	/**
	 * @since 9.0
	 */
	static locationWithMapItem(mapItem: MKMapItem): EKStructuredLocation;

	static locationWithTitle(title: string): EKStructuredLocation;

	geoLocation: CLLocation | null;

	radius: number;

	title: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, EKStructuredLocation.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace EKStructuredLocation {
	/** The initializer token objects EKStructuredLocation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export class EKVirtualConferenceDescriptor extends NSObject {

	readonly URLDescriptors: NSArray<EKVirtualConferenceURLDescriptor>;

	readonly conferenceDetails: string | null;

	readonly title: string | null;

	constructor(o: { title: string | null; URLDescriptors: NSArray<EKVirtualConferenceURLDescriptor> | EKVirtualConferenceURLDescriptor[]; conferenceDetails: string | null; });

	constructor(args: interop.Args<{}, EKVirtualConferenceDescriptor.Initializers>);

	initWithTitleURLDescriptorsConferenceDetails(title: string | null, URLDescriptors: NSArray<EKVirtualConferenceURLDescriptor> | EKVirtualConferenceURLDescriptor[], conferenceDetails: string | null): this;
}

export namespace EKVirtualConferenceDescriptor {
	/** The initializer token objects EKVirtualConferenceDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { title: string | null; URLDescriptors: NSArray<EKVirtualConferenceURLDescriptor> | EKVirtualConferenceURLDescriptor[]; conferenceDetails: string | null; };
}

/**
 * @since 15.0
 */
export class EKVirtualConferenceProvider extends NSObject implements NSExtensionRequestHandling {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, EKVirtualConferenceProvider.Initializers>);

	beginRequestWithExtensionContext(context: NSExtensionContext): void;

	fetchAvailableRoomTypesWithCompletionHandler(completionHandler: (p1: NSArray<EKVirtualConferenceRoomTypeDescriptor> | null, p2: NSError | null) => void): void;

	fetchVirtualConferenceForIdentifierCompletionHandler(identifier: string, completionHandler: (p1: EKVirtualConferenceDescriptor | null, p2: NSError | null) => void): void;
}

export namespace EKVirtualConferenceProvider {
	/** The initializer token objects EKVirtualConferenceProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export class EKVirtualConferenceRoomTypeDescriptor extends NSObject {

	readonly identifier: string;

	readonly title: string;

	constructor(o: { title: string; identifier: string; });

	constructor(args: interop.Args<{}, EKVirtualConferenceRoomTypeDescriptor.Initializers>);

	initWithTitleIdentifier(title: string, identifier: string): this;
}

export namespace EKVirtualConferenceRoomTypeDescriptor {
	/** The initializer token objects EKVirtualConferenceRoomTypeDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { title: string; identifier: string; };
}

/**
 * @since 15.0
 */
export class EKVirtualConferenceURLDescriptor extends NSObject {

	readonly URL: NSURL;

	readonly title: string | null;

	constructor(o: { title: string | null; URL: NSURL; });

	constructor(args: interop.Args<{}, EKVirtualConferenceURLDescriptor.Initializers>);

	initWithTitleURL(title: string | null, URL: NSURL): this;
}

export namespace EKVirtualConferenceURLDescriptor {
	/** The initializer token objects EKVirtualConferenceURLDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { title: string | null; URL: NSURL; };
}

export const enum EKWeekday {

	WeekdaySunday = 1,

	WeekdayMonday = 2,

	WeekdayTuesday = 3,

	WeekdayWednesday = 4,

	WeekdayThursday = 5,

	WeekdayFriday = 6,

	WeekdaySaturday = 7,

	Sunday = 1,

	Monday = 2,

	Tuesday = 3,

	Wednesday = 4,

	Thursday = 5,

	Friday = 6,

	Saturday = 7
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/EventKit": typeof import("ns:native/ios/EventKit");
	}
}

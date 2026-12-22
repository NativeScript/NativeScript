/// <reference path="./ns!EventKit.d.ts" />
/// <reference path="./global!AddressBook.d.ts" />
/// <reference path="./global!CoreGraphics.d.ts" />
/// <reference path="./global!CoreLocation.d.ts" />
declare var EKAlarm: typeof import("ns:native/ios/EventKit").EKAlarm;
type EKAlarm = import("ns:native/ios/EventKit").EKAlarm;
declare namespace EKAlarm { type Initializers = import("ns:native/ios/EventKit").EKAlarm.Initializers; }
declare var EKAlarmProximity: typeof import("ns:native/ios/EventKit").EKAlarmProximity;
type EKAlarmProximity = import("ns:native/ios/EventKit").EKAlarmProximity;
declare namespace EKAlarmProximity { type None = import("ns:native/ios/EventKit").EKAlarmProximity.None; type Enter = import("ns:native/ios/EventKit").EKAlarmProximity.Enter; type Leave = import("ns:native/ios/EventKit").EKAlarmProximity.Leave; }
declare var EKAlarmType: typeof import("ns:native/ios/EventKit").EKAlarmType;
type EKAlarmType = import("ns:native/ios/EventKit").EKAlarmType;
declare namespace EKAlarmType { type Display = import("ns:native/ios/EventKit").EKAlarmType.Display; type Audio = import("ns:native/ios/EventKit").EKAlarmType.Audio; type Procedure = import("ns:native/ios/EventKit").EKAlarmType.Procedure; type Email = import("ns:native/ios/EventKit").EKAlarmType.Email; }
declare var EKAuthorizationStatus: typeof import("ns:native/ios/EventKit").EKAuthorizationStatus;
type EKAuthorizationStatus = import("ns:native/ios/EventKit").EKAuthorizationStatus;
declare namespace EKAuthorizationStatus { type NotDetermined = import("ns:native/ios/EventKit").EKAuthorizationStatus.NotDetermined; type Restricted = import("ns:native/ios/EventKit").EKAuthorizationStatus.Restricted; type Denied = import("ns:native/ios/EventKit").EKAuthorizationStatus.Denied; type FullAccess = import("ns:native/ios/EventKit").EKAuthorizationStatus.FullAccess; type WriteOnly = import("ns:native/ios/EventKit").EKAuthorizationStatus.WriteOnly; type Authorized = import("ns:native/ios/EventKit").EKAuthorizationStatus.Authorized; }
declare var EKCalendar: typeof import("ns:native/ios/EventKit").EKCalendar;
type EKCalendar = import("ns:native/ios/EventKit").EKCalendar;
declare namespace EKCalendar { type Initializers = import("ns:native/ios/EventKit").EKCalendar.Initializers; }
declare var EKCalendarEventAvailabilityMask: typeof import("ns:native/ios/EventKit").EKCalendarEventAvailabilityMask;
type EKCalendarEventAvailabilityMask = import("ns:native/ios/EventKit").EKCalendarEventAvailabilityMask;
declare namespace EKCalendarEventAvailabilityMask { type None = import("ns:native/ios/EventKit").EKCalendarEventAvailabilityMask.None; type Busy = import("ns:native/ios/EventKit").EKCalendarEventAvailabilityMask.Busy; type Free = import("ns:native/ios/EventKit").EKCalendarEventAvailabilityMask.Free; type Tentative = import("ns:native/ios/EventKit").EKCalendarEventAvailabilityMask.Tentative; type Unavailable = import("ns:native/ios/EventKit").EKCalendarEventAvailabilityMask.Unavailable; }
declare var EKCalendarItem: typeof import("ns:native/ios/EventKit").EKCalendarItem;
type EKCalendarItem = import("ns:native/ios/EventKit").EKCalendarItem;
declare namespace EKCalendarItem { type Initializers = import("ns:native/ios/EventKit").EKCalendarItem.Initializers; }
declare var EKCalendarType: typeof import("ns:native/ios/EventKit").EKCalendarType;
type EKCalendarType = import("ns:native/ios/EventKit").EKCalendarType;
declare namespace EKCalendarType { type Local = import("ns:native/ios/EventKit").EKCalendarType.Local; type CalDAV = import("ns:native/ios/EventKit").EKCalendarType.CalDAV; type Exchange = import("ns:native/ios/EventKit").EKCalendarType.Exchange; type Subscription = import("ns:native/ios/EventKit").EKCalendarType.Subscription; type Birthday = import("ns:native/ios/EventKit").EKCalendarType.Birthday; }
declare var EKEntityMask: typeof import("ns:native/ios/EventKit").EKEntityMask;
type EKEntityMask = import("ns:native/ios/EventKit").EKEntityMask;
declare namespace EKEntityMask { type Event = import("ns:native/ios/EventKit").EKEntityMask.Event; type Reminder = import("ns:native/ios/EventKit").EKEntityMask.Reminder; }
declare var EKEntityType: typeof import("ns:native/ios/EventKit").EKEntityType;
type EKEntityType = import("ns:native/ios/EventKit").EKEntityType;
declare namespace EKEntityType { type Event = import("ns:native/ios/EventKit").EKEntityType.Event; type Reminder = import("ns:native/ios/EventKit").EKEntityType.Reminder; }
declare var EKErrorCode: typeof import("ns:native/ios/EventKit").EKErrorCode;
type EKErrorCode = import("ns:native/ios/EventKit").EKErrorCode;
declare namespace EKErrorCode { type EventNotMutable = import("ns:native/ios/EventKit").EKErrorCode.EventNotMutable; type NoCalendar = import("ns:native/ios/EventKit").EKErrorCode.NoCalendar; type NoStartDate = import("ns:native/ios/EventKit").EKErrorCode.NoStartDate; type NoEndDate = import("ns:native/ios/EventKit").EKErrorCode.NoEndDate; type DatesInverted = import("ns:native/ios/EventKit").EKErrorCode.DatesInverted; type InternalFailure = import("ns:native/ios/EventKit").EKErrorCode.InternalFailure; type CalendarReadOnly = import("ns:native/ios/EventKit").EKErrorCode.CalendarReadOnly; type DurationGreaterThanRecurrence = import("ns:native/ios/EventKit").EKErrorCode.DurationGreaterThanRecurrence; type AlarmGreaterThanRecurrence = import("ns:native/ios/EventKit").EKErrorCode.AlarmGreaterThanRecurrence; type StartDateTooFarInFuture = import("ns:native/ios/EventKit").EKErrorCode.StartDateTooFarInFuture; type StartDateCollidesWithOtherOccurrence = import("ns:native/ios/EventKit").EKErrorCode.StartDateCollidesWithOtherOccurrence; type ObjectBelongsToDifferentStore = import("ns:native/ios/EventKit").EKErrorCode.ObjectBelongsToDifferentStore; type InvitesCannotBeMoved = import("ns:native/ios/EventKit").EKErrorCode.InvitesCannotBeMoved; type InvalidSpan = import("ns:native/ios/EventKit").EKErrorCode.InvalidSpan; type CalendarHasNoSource = import("ns:native/ios/EventKit").EKErrorCode.CalendarHasNoSource; type CalendarSourceCannotBeModified = import("ns:native/ios/EventKit").EKErrorCode.CalendarSourceCannotBeModified; type CalendarIsImmutable = import("ns:native/ios/EventKit").EKErrorCode.CalendarIsImmutable; type SourceDoesNotAllowCalendarAddDelete = import("ns:native/ios/EventKit").EKErrorCode.SourceDoesNotAllowCalendarAddDelete; type RecurringReminderRequiresDueDate = import("ns:native/ios/EventKit").EKErrorCode.RecurringReminderRequiresDueDate; type StructuredLocationsNotSupported = import("ns:native/ios/EventKit").EKErrorCode.StructuredLocationsNotSupported; type ReminderLocationsNotSupported = import("ns:native/ios/EventKit").EKErrorCode.ReminderLocationsNotSupported; type AlarmProximityNotSupported = import("ns:native/ios/EventKit").EKErrorCode.AlarmProximityNotSupported; type CalendarDoesNotAllowEvents = import("ns:native/ios/EventKit").EKErrorCode.CalendarDoesNotAllowEvents; type CalendarDoesNotAllowReminders = import("ns:native/ios/EventKit").EKErrorCode.CalendarDoesNotAllowReminders; type SourceDoesNotAllowReminders = import("ns:native/ios/EventKit").EKErrorCode.SourceDoesNotAllowReminders; type SourceDoesNotAllowEvents = import("ns:native/ios/EventKit").EKErrorCode.SourceDoesNotAllowEvents; type PriorityIsInvalid = import("ns:native/ios/EventKit").EKErrorCode.PriorityIsInvalid; type InvalidEntityType = import("ns:native/ios/EventKit").EKErrorCode.InvalidEntityType; type ProcedureAlarmsNotMutable = import("ns:native/ios/EventKit").EKErrorCode.ProcedureAlarmsNotMutable; type EventStoreNotAuthorized = import("ns:native/ios/EventKit").EKErrorCode.EventStoreNotAuthorized; type OSNotSupported = import("ns:native/ios/EventKit").EKErrorCode.OSNotSupported; type InvalidInviteReplyCalendar = import("ns:native/ios/EventKit").EKErrorCode.InvalidInviteReplyCalendar; type NotificationsCollectionFlagNotSet = import("ns:native/ios/EventKit").EKErrorCode.NotificationsCollectionFlagNotSet; type SourceMismatch = import("ns:native/ios/EventKit").EKErrorCode.SourceMismatch; type NotificationCollectionMismatch = import("ns:native/ios/EventKit").EKErrorCode.NotificationCollectionMismatch; type NotificationSavedWithoutCollection = import("ns:native/ios/EventKit").EKErrorCode.NotificationSavedWithoutCollection; type ReminderAlarmContainsEmailOrUrl = import("ns:native/ios/EventKit").EKErrorCode.ReminderAlarmContainsEmailOrUrl; type Last = import("ns:native/ios/EventKit").EKErrorCode.Last; }
declare var EKErrorDomain: typeof import("ns:native/ios/EventKit").EKErrorDomain;
declare var EKEvent: typeof import("ns:native/ios/EventKit").EKEvent;
type EKEvent = import("ns:native/ios/EventKit").EKEvent;
declare namespace EKEvent { type Initializers = import("ns:native/ios/EventKit").EKEvent.Initializers; }
declare var EKEventAvailability: typeof import("ns:native/ios/EventKit").EKEventAvailability;
type EKEventAvailability = import("ns:native/ios/EventKit").EKEventAvailability;
declare namespace EKEventAvailability { type NotSupported = import("ns:native/ios/EventKit").EKEventAvailability.NotSupported; type Busy = import("ns:native/ios/EventKit").EKEventAvailability.Busy; type Free = import("ns:native/ios/EventKit").EKEventAvailability.Free; type Tentative = import("ns:native/ios/EventKit").EKEventAvailability.Tentative; type Unavailable = import("ns:native/ios/EventKit").EKEventAvailability.Unavailable; }
declare var EKEventStatus: typeof import("ns:native/ios/EventKit").EKEventStatus;
type EKEventStatus = import("ns:native/ios/EventKit").EKEventStatus;
declare namespace EKEventStatus { type None = import("ns:native/ios/EventKit").EKEventStatus.None; type Confirmed = import("ns:native/ios/EventKit").EKEventStatus.Confirmed; type Tentative = import("ns:native/ios/EventKit").EKEventStatus.Tentative; type Canceled = import("ns:native/ios/EventKit").EKEventStatus.Canceled; }
declare var EKEventStore: typeof import("ns:native/ios/EventKit").EKEventStore;
type EKEventStore = import("ns:native/ios/EventKit").EKEventStore;
declare namespace EKEventStore { type Initializers = import("ns:native/ios/EventKit").EKEventStore.Initializers; }
declare var EKEventStoreChangedNotification: typeof import("ns:native/ios/EventKit").EKEventStoreChangedNotification;
declare var EKObject: typeof import("ns:native/ios/EventKit").EKObject;
type EKObject = import("ns:native/ios/EventKit").EKObject;
declare namespace EKObject { type Initializers = import("ns:native/ios/EventKit").EKObject.Initializers; }
declare var EKParticipant: typeof import("ns:native/ios/EventKit").EKParticipant;
type EKParticipant = import("ns:native/ios/EventKit").EKParticipant;
declare namespace EKParticipant { type Initializers = import("ns:native/ios/EventKit").EKParticipant.Initializers; }
declare var EKParticipantRole: typeof import("ns:native/ios/EventKit").EKParticipantRole;
type EKParticipantRole = import("ns:native/ios/EventKit").EKParticipantRole;
declare namespace EKParticipantRole { type Unknown = import("ns:native/ios/EventKit").EKParticipantRole.Unknown; type Required = import("ns:native/ios/EventKit").EKParticipantRole.Required; type Optional = import("ns:native/ios/EventKit").EKParticipantRole.Optional; type Chair = import("ns:native/ios/EventKit").EKParticipantRole.Chair; type NonParticipant = import("ns:native/ios/EventKit").EKParticipantRole.NonParticipant; }
declare var EKParticipantScheduleStatus: typeof import("ns:native/ios/EventKit").EKParticipantScheduleStatus;
type EKParticipantScheduleStatus = import("ns:native/ios/EventKit").EKParticipantScheduleStatus;
declare namespace EKParticipantScheduleStatus { type None = import("ns:native/ios/EventKit").EKParticipantScheduleStatus.None; type Pending = import("ns:native/ios/EventKit").EKParticipantScheduleStatus.Pending; type Sent = import("ns:native/ios/EventKit").EKParticipantScheduleStatus.Sent; type Delivered = import("ns:native/ios/EventKit").EKParticipantScheduleStatus.Delivered; type RecipientNotRecognized = import("ns:native/ios/EventKit").EKParticipantScheduleStatus.RecipientNotRecognized; type NoPrivileges = import("ns:native/ios/EventKit").EKParticipantScheduleStatus.NoPrivileges; type DeliveryFailed = import("ns:native/ios/EventKit").EKParticipantScheduleStatus.DeliveryFailed; type CannotDeliver = import("ns:native/ios/EventKit").EKParticipantScheduleStatus.CannotDeliver; type RecipientNotAllowed = import("ns:native/ios/EventKit").EKParticipantScheduleStatus.RecipientNotAllowed; }
declare var EKParticipantStatus: typeof import("ns:native/ios/EventKit").EKParticipantStatus;
type EKParticipantStatus = import("ns:native/ios/EventKit").EKParticipantStatus;
declare namespace EKParticipantStatus { type Unknown = import("ns:native/ios/EventKit").EKParticipantStatus.Unknown; type Pending = import("ns:native/ios/EventKit").EKParticipantStatus.Pending; type Accepted = import("ns:native/ios/EventKit").EKParticipantStatus.Accepted; type Declined = import("ns:native/ios/EventKit").EKParticipantStatus.Declined; type Tentative = import("ns:native/ios/EventKit").EKParticipantStatus.Tentative; type Delegated = import("ns:native/ios/EventKit").EKParticipantStatus.Delegated; type Completed = import("ns:native/ios/EventKit").EKParticipantStatus.Completed; type InProcess = import("ns:native/ios/EventKit").EKParticipantStatus.InProcess; }
declare var EKParticipantType: typeof import("ns:native/ios/EventKit").EKParticipantType;
type EKParticipantType = import("ns:native/ios/EventKit").EKParticipantType;
declare namespace EKParticipantType { type Unknown = import("ns:native/ios/EventKit").EKParticipantType.Unknown; type Person = import("ns:native/ios/EventKit").EKParticipantType.Person; type Room = import("ns:native/ios/EventKit").EKParticipantType.Room; type Resource = import("ns:native/ios/EventKit").EKParticipantType.Resource; type Group = import("ns:native/ios/EventKit").EKParticipantType.Group; }
declare var EKRecurrenceDayOfWeek: typeof import("ns:native/ios/EventKit").EKRecurrenceDayOfWeek;
type EKRecurrenceDayOfWeek = import("ns:native/ios/EventKit").EKRecurrenceDayOfWeek;
declare namespace EKRecurrenceDayOfWeek { type Initializers = import("ns:native/ios/EventKit").EKRecurrenceDayOfWeek.Initializers; }
declare var EKRecurrenceEnd: typeof import("ns:native/ios/EventKit").EKRecurrenceEnd;
type EKRecurrenceEnd = import("ns:native/ios/EventKit").EKRecurrenceEnd;
declare namespace EKRecurrenceEnd { type Initializers = import("ns:native/ios/EventKit").EKRecurrenceEnd.Initializers; }
declare var EKRecurrenceFrequency: typeof import("ns:native/ios/EventKit").EKRecurrenceFrequency;
type EKRecurrenceFrequency = import("ns:native/ios/EventKit").EKRecurrenceFrequency;
declare namespace EKRecurrenceFrequency { type Daily = import("ns:native/ios/EventKit").EKRecurrenceFrequency.Daily; type Weekly = import("ns:native/ios/EventKit").EKRecurrenceFrequency.Weekly; type Monthly = import("ns:native/ios/EventKit").EKRecurrenceFrequency.Monthly; type Yearly = import("ns:native/ios/EventKit").EKRecurrenceFrequency.Yearly; }
declare var EKRecurrenceRule: typeof import("ns:native/ios/EventKit").EKRecurrenceRule;
type EKRecurrenceRule = import("ns:native/ios/EventKit").EKRecurrenceRule;
declare namespace EKRecurrenceRule { type Initializers = import("ns:native/ios/EventKit").EKRecurrenceRule.Initializers; }
declare var EKReminder: typeof import("ns:native/ios/EventKit").EKReminder;
type EKReminder = import("ns:native/ios/EventKit").EKReminder;
declare namespace EKReminder { type Initializers = import("ns:native/ios/EventKit").EKReminder.Initializers; }
declare var EKReminderPriority: typeof import("ns:native/ios/EventKit").EKReminderPriority;
type EKReminderPriority = import("ns:native/ios/EventKit").EKReminderPriority;
declare namespace EKReminderPriority { type None = import("ns:native/ios/EventKit").EKReminderPriority.None; type High = import("ns:native/ios/EventKit").EKReminderPriority.High; type Medium = import("ns:native/ios/EventKit").EKReminderPriority.Medium; type Low = import("ns:native/ios/EventKit").EKReminderPriority.Low; }
declare var EKSource: typeof import("ns:native/ios/EventKit").EKSource;
type EKSource = import("ns:native/ios/EventKit").EKSource;
declare namespace EKSource { type Initializers = import("ns:native/ios/EventKit").EKSource.Initializers; }
declare var EKSourceType: typeof import("ns:native/ios/EventKit").EKSourceType;
type EKSourceType = import("ns:native/ios/EventKit").EKSourceType;
declare namespace EKSourceType { type Local = import("ns:native/ios/EventKit").EKSourceType.Local; type Exchange = import("ns:native/ios/EventKit").EKSourceType.Exchange; type CalDAV = import("ns:native/ios/EventKit").EKSourceType.CalDAV; type MobileMe = import("ns:native/ios/EventKit").EKSourceType.MobileMe; type Subscribed = import("ns:native/ios/EventKit").EKSourceType.Subscribed; type Birthdays = import("ns:native/ios/EventKit").EKSourceType.Birthdays; }
declare var EKSpan: typeof import("ns:native/ios/EventKit").EKSpan;
type EKSpan = import("ns:native/ios/EventKit").EKSpan;
declare namespace EKSpan { type ThisEvent = import("ns:native/ios/EventKit").EKSpan.ThisEvent; type FutureEvents = import("ns:native/ios/EventKit").EKSpan.FutureEvents; }
declare var EKStructuredLocation: typeof import("ns:native/ios/EventKit").EKStructuredLocation;
type EKStructuredLocation = import("ns:native/ios/EventKit").EKStructuredLocation;
declare namespace EKStructuredLocation { type Initializers = import("ns:native/ios/EventKit").EKStructuredLocation.Initializers; }
declare var EKVirtualConferenceDescriptor: typeof import("ns:native/ios/EventKit").EKVirtualConferenceDescriptor;
type EKVirtualConferenceDescriptor = import("ns:native/ios/EventKit").EKVirtualConferenceDescriptor;
declare namespace EKVirtualConferenceDescriptor { type Initializers = import("ns:native/ios/EventKit").EKVirtualConferenceDescriptor.Initializers; }
declare var EKVirtualConferenceProvider: typeof import("ns:native/ios/EventKit").EKVirtualConferenceProvider;
type EKVirtualConferenceProvider = import("ns:native/ios/EventKit").EKVirtualConferenceProvider;
declare namespace EKVirtualConferenceProvider { type Initializers = import("ns:native/ios/EventKit").EKVirtualConferenceProvider.Initializers; }
declare var EKVirtualConferenceRoomTypeDescriptor: typeof import("ns:native/ios/EventKit").EKVirtualConferenceRoomTypeDescriptor;
type EKVirtualConferenceRoomTypeDescriptor = import("ns:native/ios/EventKit").EKVirtualConferenceRoomTypeDescriptor;
declare namespace EKVirtualConferenceRoomTypeDescriptor { type Initializers = import("ns:native/ios/EventKit").EKVirtualConferenceRoomTypeDescriptor.Initializers; }
declare var EKVirtualConferenceURLDescriptor: typeof import("ns:native/ios/EventKit").EKVirtualConferenceURLDescriptor;
type EKVirtualConferenceURLDescriptor = import("ns:native/ios/EventKit").EKVirtualConferenceURLDescriptor;
declare namespace EKVirtualConferenceURLDescriptor { type Initializers = import("ns:native/ios/EventKit").EKVirtualConferenceURLDescriptor.Initializers; }
declare var EKWeekday: typeof import("ns:native/ios/EventKit").EKWeekday;
type EKWeekday = import("ns:native/ios/EventKit").EKWeekday;
declare namespace EKWeekday { type WeekdaySunday = import("ns:native/ios/EventKit").EKWeekday.WeekdaySunday; type WeekdayMonday = import("ns:native/ios/EventKit").EKWeekday.WeekdayMonday; type WeekdayTuesday = import("ns:native/ios/EventKit").EKWeekday.WeekdayTuesday; type WeekdayWednesday = import("ns:native/ios/EventKit").EKWeekday.WeekdayWednesday; type WeekdayThursday = import("ns:native/ios/EventKit").EKWeekday.WeekdayThursday; type WeekdayFriday = import("ns:native/ios/EventKit").EKWeekday.WeekdayFriday; type WeekdaySaturday = import("ns:native/ios/EventKit").EKWeekday.WeekdaySaturday; type Sunday = import("ns:native/ios/EventKit").EKWeekday.Sunday; type Monday = import("ns:native/ios/EventKit").EKWeekday.Monday; type Tuesday = import("ns:native/ios/EventKit").EKWeekday.Tuesday; type Wednesday = import("ns:native/ios/EventKit").EKWeekday.Wednesday; type Thursday = import("ns:native/ios/EventKit").EKWeekday.Thursday; type Friday = import("ns:native/ios/EventKit").EKWeekday.Friday; type Saturday = import("ns:native/ios/EventKit").EKWeekday.Saturday; }

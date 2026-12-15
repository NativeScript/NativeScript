/// <reference path="./ns!CoreLocation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!Intents.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/UserNotifications" {
import type * as interop from "ns:interop";
import { CLRegion } from "ns:native/ios/CoreLocation";
import { NSArray, NSAttributedString, NSCoder, NSCopying, NSDateComponents, NSDictionary, NSError, NSMutableCopying, NSSecureCoding, NSSet, NSURL } from "ns:native/ios/Foundation";
import { INSendMessageIntent } from "ns:native/ios/Intents";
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
export const enum UNAlertStyle {

	None = 0,

	Banner = 1,

	Alert = 2
}

/**
 * @since 10.0
 */
export var UNAuthorizationOptionNone: UNAuthorizationOptions;

/**
 * @since 10.0
 */
export const enum UNAuthorizationOptions {

	Badge = 1,

	Sound = 2,

	Alert = 4,

	CarPlay = 8,

	CriticalAlert = 16,

	ProvidesAppNotificationSettings = 32,

	Provisional = 64,

	Announcement = 128,

	TimeSensitive = 256
}

/**
 * @since 10.0
 */
export const enum UNAuthorizationStatus {

	NotDetermined = 0,

	Denied = 1,

	Authorized = 2,

	Provisional = 3,

	Ephemeral = 4
}

/**
 * @since 10.0
 */
export class UNCalendarNotificationTrigger extends UNNotificationTrigger {

	static triggerWithDateMatchingComponentsRepeats(dateComponents: NSDateComponents, repeats: boolean): UNCalendarNotificationTrigger;

	readonly dateComponents: NSDateComponents;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNCalendarNotificationTrigger.Initializers>);

	nextTriggerDate(): Date | null;
}

export namespace UNCalendarNotificationTrigger {
	/** The initializer token objects UNCalendarNotificationTrigger answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum UNErrorCode {

	NotificationsNotAllowed = 1,

	AttachmentInvalidURL = 100,

	AttachmentUnrecognizedType = 101,

	AttachmentInvalidFileSize = 102,

	AttachmentNotInDataStore = 103,

	AttachmentMoveIntoDataStoreFailed = 104,

	AttachmentCorrupt = 105,

	NotificationInvalidNoDate = 1400,

	NotificationInvalidNoContent = 1401,

	ContentProvidingObjectNotAllowed = 1500,

	ContentProvidingInvalid = 1501,

	BadgeInputInvalid = 1600
}

/**
 * @since 10.0
 */
export var UNErrorDomain: string;

/**
 * @since 10.0
 */
export class UNLocationNotificationTrigger extends UNNotificationTrigger {

	static triggerWithRegionRepeats(region: CLRegion, repeats: boolean): UNLocationNotificationTrigger;

	readonly region: CLRegion;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNLocationNotificationTrigger.Initializers>);
}

export namespace UNLocationNotificationTrigger {
	/** The initializer token objects UNLocationNotificationTrigger answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class UNMutableNotificationContent extends UNNotificationContent {

	attachments: NSArray<UNNotificationAttachment>;

	badge: number | null;

	body: string;

	categoryIdentifier: string;

	/**
	 * @since 16.0
	 */
	filterCriteria: string | null;

	/**
	 * @since 15.0
	 */
	interruptionLevel: UNNotificationInterruptionLevel;

	launchImageName: string;

	/**
	 * @since 15.0
	 */
	relevanceScore: number;

	sound: UNNotificationSound | null;

	subtitle: string;

	/**
	 * @since 12.0
	 * @deprecated 15.0
	 */
	summaryArgument: string;

	/**
	 * @since 12.0
	 * @deprecated 15.0
	 */
	summaryArgumentCount: number;

	/**
	 * @since 13.0
	 */
	targetContentIdentifier: string | null;

	threadIdentifier: string;

	title: string;

	userInfo: NSDictionary<any, any>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNMutableNotificationContent.Initializers>);
}

export namespace UNMutableNotificationContent {
	/** The initializer token objects UNMutableNotificationContent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class UNNotification extends NSObject implements NSCopying, NSSecureCoding {

	readonly date: Date;

	readonly request: UNNotificationRequest;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNNotification.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace UNNotification {
	/** The initializer token objects UNNotification answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class UNNotificationAction extends NSObject implements NSCopying, NSSecureCoding {

	static actionWithIdentifierTitleOptions(identifier: string, title: string, options: UNNotificationActionOptions): UNNotificationAction;

	/**
	 * @since 15.0
	 */
	static actionWithIdentifierTitleOptionsIcon(identifier: string, title: string, options: UNNotificationActionOptions, icon: UNNotificationActionIcon | null): UNNotificationAction;

	/**
	 * @since 15.0
	 */
	readonly icon: UNNotificationActionIcon | null;

	readonly identifier: string;

	readonly options: UNNotificationActionOptions;

	readonly title: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNNotificationAction.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace UNNotificationAction {
	/** The initializer token objects UNNotificationAction answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export class UNNotificationActionIcon extends NSObject implements NSCopying, NSSecureCoding {

	static iconWithSystemImageName(systemImageName: string): UNNotificationActionIcon;

	static iconWithTemplateImageName(templateImageName: string): UNNotificationActionIcon;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNNotificationActionIcon.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace UNNotificationActionIcon {
	/** The initializer token objects UNNotificationActionIcon answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export var UNNotificationActionOptionNone: UNNotificationActionOptions;

/**
 * @since 10.0
 */
export const enum UNNotificationActionOptions {

	AuthenticationRequired = 1,

	Destructive = 2,

	Foreground = 4
}

/**
 * @since 10.0
 */
export class UNNotificationAttachment extends NSObject implements NSCopying, NSSecureCoding {

	static attachmentWithIdentifierURLOptionsError(identifier: string, URL: NSURL, options: NSDictionary<any, any> | null, error?: interop.Reference<NSError>): UNNotificationAttachment;

	readonly URL: NSURL;

	readonly identifier: string;

	readonly type: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNNotificationAttachment.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace UNNotificationAttachment {
	/** The initializer token objects UNNotificationAttachment answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export var UNNotificationAttachmentOptionsThumbnailClippingRectKey: string;

/**
 * @since 10.0
 */
export var UNNotificationAttachmentOptionsThumbnailHiddenKey: string;

/**
 * @since 10.0
 */
export var UNNotificationAttachmentOptionsThumbnailTimeKey: string;

/**
 * @since 10.0
 */
export var UNNotificationAttachmentOptionsTypeHintKey: string;

/**
 * @since 18.0
 */
export class UNNotificationAttributedMessageContext extends NSObject implements UNNotificationContentProviding {

	static contextWithSendMessageIntentAttributedContent(sendMessageIntent: INSendMessageIntent, attributedContent: NSAttributedString): UNNotificationAttributedMessageContext;
}

export namespace UNNotificationAttributedMessageContext {
	/** The initializer token objects UNNotificationAttributedMessageContext answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export class UNNotificationCategory extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 12.0
	 */
	static categoryWithIdentifierActionsIntentIdentifiersHiddenPreviewsBodyPlaceholderCategorySummaryFormatOptions(identifier: string, actions: NSArray<UNNotificationAction> | UNNotificationAction[], intentIdentifiers: NSArray<string> | string[], hiddenPreviewsBodyPlaceholder: string | null, categorySummaryFormat: string | null, options: UNNotificationCategoryOptions): UNNotificationCategory;

	/**
	 * @since 11.0
	 */
	static categoryWithIdentifierActionsIntentIdentifiersHiddenPreviewsBodyPlaceholderOptions(identifier: string, actions: NSArray<UNNotificationAction> | UNNotificationAction[], intentIdentifiers: NSArray<string> | string[], hiddenPreviewsBodyPlaceholder: string, options: UNNotificationCategoryOptions): UNNotificationCategory;

	static categoryWithIdentifierActionsIntentIdentifiersOptions(identifier: string, actions: NSArray<UNNotificationAction> | UNNotificationAction[], intentIdentifiers: NSArray<string> | string[], options: UNNotificationCategoryOptions): UNNotificationCategory;

	readonly actions: NSArray<UNNotificationAction>;

	/**
	 * @since 12.0
	 */
	readonly categorySummaryFormat: string;

	/**
	 * @since 11.0
	 */
	readonly hiddenPreviewsBodyPlaceholder: string;

	readonly identifier: string;

	readonly intentIdentifiers: NSArray<string>;

	readonly options: UNNotificationCategoryOptions;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNNotificationCategory.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace UNNotificationCategory {
	/** The initializer token objects UNNotificationCategory answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export var UNNotificationCategoryOptionNone: UNNotificationCategoryOptions;

/**
 * @since 10.0
 */
export const enum UNNotificationCategoryOptions {

	CustomDismissAction = 1,

	AllowInCarPlay = 2,

	HiddenPreviewsShowTitle = 4,

	HiddenPreviewsShowSubtitle = 8,

	AllowAnnouncement = 16
}

/**
 * @since 10.0
 */
export class UNNotificationContent extends NSObject implements NSCopying, NSMutableCopying, NSSecureCoding {

	readonly attachments: NSArray<UNNotificationAttachment>;

	readonly badge: number | null;

	readonly body: string;

	readonly categoryIdentifier: string;

	/**
	 * @since 16.0
	 */
	readonly filterCriteria: string | null;

	/**
	 * @since 15.0
	 */
	readonly interruptionLevel: UNNotificationInterruptionLevel;

	readonly launchImageName: string;

	/**
	 * @since 15.0
	 */
	readonly relevanceScore: number;

	readonly sound: UNNotificationSound | null;

	readonly subtitle: string;

	/**
	 * @since 12.0
	 * @deprecated 15.0
	 */
	readonly summaryArgument: string;

	/**
	 * @since 12.0
	 * @deprecated 15.0
	 */
	readonly summaryArgumentCount: number;

	/**
	 * @since 13.0
	 */
	readonly targetContentIdentifier: string | null;

	readonly threadIdentifier: string;

	readonly title: string;

	readonly userInfo: NSDictionary<any, any>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNNotificationContent.Initializers>);

	/**
	 * @since 15.0
	 */
	contentByUpdatingWithProviderError(provider: UNNotificationContentProviding, error?: interop.Reference<NSError>): UNNotificationContent | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace UNNotificationContent {
	/** The initializer token objects UNNotificationContent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export interface UNNotificationContentProviding extends NSObjectProtocol {
}
export var UNNotificationContentProviding: {

	prototype: UNNotificationContentProviding;
};

/**
 * @since 10.0
 */
export var UNNotificationDefaultActionIdentifier: string;

/**
 * @since 10.0
 */
export var UNNotificationDismissActionIdentifier: string;

/**
 * @since 15.0
 */
export const enum UNNotificationInterruptionLevel {

	Passive = 0,

	Active = 1,

	TimeSensitive = 2,

	Critical = 3
}

/**
 * @since 10.0
 */
export var UNNotificationPresentationOptionNone: UNNotificationPresentationOptions;

/**
 * @since 10.0
 */
export const enum UNNotificationPresentationOptions {

	Badge = 1,

	Sound = 2,

	Alert = 4,

	List = 8,

	Banner = 16
}

/**
 * @since 10.0
 */
export class UNNotificationRequest extends NSObject implements NSCopying, NSSecureCoding {

	static requestWithIdentifierContentTrigger(identifier: string, content: UNNotificationContent, trigger: UNNotificationTrigger | null): UNNotificationRequest;

	readonly content: UNNotificationContent;

	readonly identifier: string;

	readonly trigger: UNNotificationTrigger | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNNotificationRequest.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace UNNotificationRequest {
	/** The initializer token objects UNNotificationRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class UNNotificationResponse extends NSObject implements NSCopying, NSSecureCoding {

	readonly actionIdentifier: string;

	readonly notification: UNNotification;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNNotificationResponse.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace UNNotificationResponse {
	/** The initializer token objects UNNotificationResponse answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class UNNotificationServiceExtension extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, UNNotificationServiceExtension.Initializers>);

	didReceiveNotificationRequestWithContentHandler(request: UNNotificationRequest, contentHandler: (p1: UNNotificationContent) => void): void;

	serviceExtensionTimeWillExpire(): void;
}

export namespace UNNotificationServiceExtension {
	/** The initializer token objects UNNotificationServiceExtension answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export const enum UNNotificationSetting {

	NotSupported = 0,

	Disabled = 1,

	Enabled = 2
}

/**
 * @since 10.0
 */
export class UNNotificationSettings extends NSObject implements NSCopying, NSSecureCoding {

	readonly alertSetting: UNNotificationSetting;

	readonly alertStyle: UNAlertStyle;

	/**
	 * @since 13.0
	 */
	readonly announcementSetting: UNNotificationSetting;

	readonly authorizationStatus: UNAuthorizationStatus;

	readonly badgeSetting: UNNotificationSetting;

	readonly carPlaySetting: UNNotificationSetting;

	/**
	 * @since 12.0
	 */
	readonly criticalAlertSetting: UNNotificationSetting;

	/**
	 * @since 15.0
	 */
	readonly directMessagesSetting: UNNotificationSetting;

	readonly lockScreenSetting: UNNotificationSetting;

	readonly notificationCenterSetting: UNNotificationSetting;

	/**
	 * @since 12.0
	 */
	readonly providesAppNotificationSettings: boolean;

	/**
	 * @since 15.0
	 */
	readonly scheduledDeliverySetting: UNNotificationSetting;

	/**
	 * @since 11.0
	 */
	readonly showPreviewsSetting: UNShowPreviewsSetting;

	readonly soundSetting: UNNotificationSetting;

	/**
	 * @since 15.0
	 */
	readonly timeSensitiveSetting: UNNotificationSetting;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNNotificationSettings.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace UNNotificationSettings {
	/** The initializer token objects UNNotificationSettings answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class UNNotificationSound extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 12.0
	 */
	static criticalSoundNamed(name: string): UNNotificationSound;

	/**
	 * @since 12.0
	 */
	static criticalSoundNamedWithAudioVolume(name: string, volume: number): UNNotificationSound;

	/**
	 * @since 12.0
	 */
	static defaultCriticalSoundWithAudioVolume(volume: number): UNNotificationSound;

	/**
	 * @since 15.2
	 */
	static ringtoneSoundNamed(name: string): UNNotificationSound;

	static soundNamed(name: string): UNNotificationSound;

	/**
	 * @since 12.0
	 */
	static readonly defaultCriticalSound: UNNotificationSound;

	/**
	 * @since 15.2
	 */
	static readonly defaultRingtoneSound: UNNotificationSound;

	static readonly defaultSound: UNNotificationSound;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNNotificationSound.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace UNNotificationSound {
	/** The initializer token objects UNNotificationSound answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class UNNotificationTrigger extends NSObject implements NSCopying, NSSecureCoding {

	readonly repeats: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNNotificationTrigger.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace UNNotificationTrigger {
	/** The initializer token objects UNNotificationTrigger answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class UNPushNotificationTrigger extends UNNotificationTrigger {

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNPushNotificationTrigger.Initializers>);
}

export namespace UNPushNotificationTrigger {
	/** The initializer token objects UNPushNotificationTrigger answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export const enum UNShowPreviewsSetting {

	Always = 0,

	WhenAuthenticated = 1,

	Never = 2
}

/**
 * @since 10.0
 */
export class UNTextInputNotificationAction extends UNNotificationAction {

	static actionWithIdentifierTitleOptions(identifier: string, title: string, options: UNNotificationActionOptions): UNTextInputNotificationAction; // inherited from UNNotificationAction

	/**
	 * @since 15.0
	 */
	static actionWithIdentifierTitleOptionsIcon(identifier: string, title: string, options: UNNotificationActionOptions, icon: UNNotificationActionIcon | null): UNTextInputNotificationAction; // inherited from UNNotificationAction

	/**
	 * @since 15.0
	 */
	static actionWithIdentifierTitleOptionsIconTextInputButtonTitleTextInputPlaceholder(identifier: string, title: string, options: UNNotificationActionOptions, icon: UNNotificationActionIcon | null, textInputButtonTitle: string, textInputPlaceholder: string): UNTextInputNotificationAction;

	static actionWithIdentifierTitleOptionsTextInputButtonTitleTextInputPlaceholder(identifier: string, title: string, options: UNNotificationActionOptions, textInputButtonTitle: string, textInputPlaceholder: string): UNTextInputNotificationAction;

	readonly textInputButtonTitle: string;

	readonly textInputPlaceholder: string;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNTextInputNotificationAction.Initializers>);
}

export namespace UNTextInputNotificationAction {
	/** The initializer token objects UNTextInputNotificationAction answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class UNTextInputNotificationResponse extends UNNotificationResponse {

	readonly userText: string;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNTextInputNotificationResponse.Initializers>);
}

export namespace UNTextInputNotificationResponse {
	/** The initializer token objects UNTextInputNotificationResponse answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class UNTimeIntervalNotificationTrigger extends UNNotificationTrigger {

	static triggerWithTimeIntervalRepeats(timeInterval: number, repeats: boolean): UNTimeIntervalNotificationTrigger;

	readonly timeInterval: number;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, UNTimeIntervalNotificationTrigger.Initializers>);

	nextTriggerDate(): Date | null;
}

export namespace UNTimeIntervalNotificationTrigger {
	/** The initializer token objects UNTimeIntervalNotificationTrigger answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class UNUserNotificationCenter extends NSObject {

	static currentNotificationCenter(): UNUserNotificationCenter;

	delegate: UNUserNotificationCenterDelegate | null;

	readonly supportsContentExtensions: boolean;

	addNotificationRequestWithCompletionHandler(request: UNNotificationRequest, completionHandler: (p1: NSError | null) => void | null): void;

	getDeliveredNotificationsWithCompletionHandler(completionHandler: (p1: NSArray<UNNotification>) => void): void;

	getNotificationCategoriesWithCompletionHandler(completionHandler: (p1: NSSet<UNNotificationCategory>) => void): void;

	getNotificationSettingsWithCompletionHandler(completionHandler: (p1: UNNotificationSettings) => void): void;

	getPendingNotificationRequestsWithCompletionHandler(completionHandler: (p1: NSArray<UNNotificationRequest>) => void): void;

	removeAllDeliveredNotifications(): void;

	removeAllPendingNotificationRequests(): void;

	removeDeliveredNotificationsWithIdentifiers(identifiers: NSArray<string> | string[]): void;

	removePendingNotificationRequestsWithIdentifiers(identifiers: NSArray<string> | string[]): void;

	requestAuthorizationWithOptionsCompletionHandler(options: UNAuthorizationOptions, completionHandler: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	setBadgeCountWithCompletionHandler(newBadgeCount: number, completionHandler: (p1: NSError | null) => void | null): void;

	setNotificationCategories(categories: NSSet<UNNotificationCategory>): void;
}

export namespace UNUserNotificationCenter {
	/** The initializer token objects UNUserNotificationCenter answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 10.0
 */
export interface UNUserNotificationCenterDelegate extends NSObjectProtocol {

	/**
	 * @since 10.0
	 */
	userNotificationCenterDidReceiveNotificationResponseWithCompletionHandler?(center: UNUserNotificationCenter, response: UNNotificationResponse, completionHandler: () => void): void;

	/**
	 * @since 12.0
	 */
	userNotificationCenterOpenSettingsForNotification?(center: UNUserNotificationCenter, notification: UNNotification | null): void;

	/**
	 * @since 10.0
	 */
	userNotificationCenterWillPresentNotificationWithCompletionHandler?(center: UNUserNotificationCenter, notification: UNNotification, completionHandler: (p1: UNNotificationPresentationOptions) => void): void;
}
export var UNUserNotificationCenterDelegate: {

	prototype: UNUserNotificationCenterDelegate;
};
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";

export namespace NSString {

	/**
	 * @since 10.0
	 */
	function localizedUserNotificationStringForKeyArguments(key: string, _arguments: NSArray<any> | any[] | null): string;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/UserNotifications": typeof import("ns:native/ios/UserNotifications");
	}
}

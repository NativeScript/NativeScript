/// <reference path="./ns!UserNotifications.d.ts" />
/// <reference path="./global!Foundation.d.ts" />
declare var UNAlertStyle: typeof import("ns:native/ios/UserNotifications").UNAlertStyle;
type UNAlertStyle = import("ns:native/ios/UserNotifications").UNAlertStyle;
declare namespace UNAlertStyle { type None = import("ns:native/ios/UserNotifications").UNAlertStyle.None; type Banner = import("ns:native/ios/UserNotifications").UNAlertStyle.Banner; type Alert = import("ns:native/ios/UserNotifications").UNAlertStyle.Alert; }
declare var UNAuthorizationOptionNone: typeof import("ns:native/ios/UserNotifications").UNAuthorizationOptionNone;
declare var UNAuthorizationOptions: typeof import("ns:native/ios/UserNotifications").UNAuthorizationOptions;
type UNAuthorizationOptions = import("ns:native/ios/UserNotifications").UNAuthorizationOptions;
declare namespace UNAuthorizationOptions { type Badge = import("ns:native/ios/UserNotifications").UNAuthorizationOptions.Badge; type Sound = import("ns:native/ios/UserNotifications").UNAuthorizationOptions.Sound; type Alert = import("ns:native/ios/UserNotifications").UNAuthorizationOptions.Alert; type CarPlay = import("ns:native/ios/UserNotifications").UNAuthorizationOptions.CarPlay; type CriticalAlert = import("ns:native/ios/UserNotifications").UNAuthorizationOptions.CriticalAlert; type ProvidesAppNotificationSettings = import("ns:native/ios/UserNotifications").UNAuthorizationOptions.ProvidesAppNotificationSettings; type Provisional = import("ns:native/ios/UserNotifications").UNAuthorizationOptions.Provisional; type Announcement = import("ns:native/ios/UserNotifications").UNAuthorizationOptions.Announcement; type TimeSensitive = import("ns:native/ios/UserNotifications").UNAuthorizationOptions.TimeSensitive; }
declare var UNAuthorizationStatus: typeof import("ns:native/ios/UserNotifications").UNAuthorizationStatus;
type UNAuthorizationStatus = import("ns:native/ios/UserNotifications").UNAuthorizationStatus;
declare namespace UNAuthorizationStatus { type NotDetermined = import("ns:native/ios/UserNotifications").UNAuthorizationStatus.NotDetermined; type Denied = import("ns:native/ios/UserNotifications").UNAuthorizationStatus.Denied; type Authorized = import("ns:native/ios/UserNotifications").UNAuthorizationStatus.Authorized; type Provisional = import("ns:native/ios/UserNotifications").UNAuthorizationStatus.Provisional; type Ephemeral = import("ns:native/ios/UserNotifications").UNAuthorizationStatus.Ephemeral; }
declare var UNCalendarNotificationTrigger: typeof import("ns:native/ios/UserNotifications").UNCalendarNotificationTrigger;
type UNCalendarNotificationTrigger = import("ns:native/ios/UserNotifications").UNCalendarNotificationTrigger;
declare namespace UNCalendarNotificationTrigger { type Initializers = import("ns:native/ios/UserNotifications").UNCalendarNotificationTrigger.Initializers; }
declare var UNErrorCode: typeof import("ns:native/ios/UserNotifications").UNErrorCode;
type UNErrorCode = import("ns:native/ios/UserNotifications").UNErrorCode;
declare namespace UNErrorCode { type NotificationsNotAllowed = import("ns:native/ios/UserNotifications").UNErrorCode.NotificationsNotAllowed; type AttachmentInvalidURL = import("ns:native/ios/UserNotifications").UNErrorCode.AttachmentInvalidURL; type AttachmentUnrecognizedType = import("ns:native/ios/UserNotifications").UNErrorCode.AttachmentUnrecognizedType; type AttachmentInvalidFileSize = import("ns:native/ios/UserNotifications").UNErrorCode.AttachmentInvalidFileSize; type AttachmentNotInDataStore = import("ns:native/ios/UserNotifications").UNErrorCode.AttachmentNotInDataStore; type AttachmentMoveIntoDataStoreFailed = import("ns:native/ios/UserNotifications").UNErrorCode.AttachmentMoveIntoDataStoreFailed; type AttachmentCorrupt = import("ns:native/ios/UserNotifications").UNErrorCode.AttachmentCorrupt; type NotificationInvalidNoDate = import("ns:native/ios/UserNotifications").UNErrorCode.NotificationInvalidNoDate; type NotificationInvalidNoContent = import("ns:native/ios/UserNotifications").UNErrorCode.NotificationInvalidNoContent; type ContentProvidingObjectNotAllowed = import("ns:native/ios/UserNotifications").UNErrorCode.ContentProvidingObjectNotAllowed; type ContentProvidingInvalid = import("ns:native/ios/UserNotifications").UNErrorCode.ContentProvidingInvalid; type BadgeInputInvalid = import("ns:native/ios/UserNotifications").UNErrorCode.BadgeInputInvalid; }
declare var UNErrorDomain: typeof import("ns:native/ios/UserNotifications").UNErrorDomain;
declare var UNLocationNotificationTrigger: typeof import("ns:native/ios/UserNotifications").UNLocationNotificationTrigger;
type UNLocationNotificationTrigger = import("ns:native/ios/UserNotifications").UNLocationNotificationTrigger;
declare namespace UNLocationNotificationTrigger { type Initializers = import("ns:native/ios/UserNotifications").UNLocationNotificationTrigger.Initializers; }
declare var UNMutableNotificationContent: typeof import("ns:native/ios/UserNotifications").UNMutableNotificationContent;
type UNMutableNotificationContent = import("ns:native/ios/UserNotifications").UNMutableNotificationContent;
declare namespace UNMutableNotificationContent { type Initializers = import("ns:native/ios/UserNotifications").UNMutableNotificationContent.Initializers; }
declare var UNNotification: typeof import("ns:native/ios/UserNotifications").UNNotification;
type UNNotification = import("ns:native/ios/UserNotifications").UNNotification;
declare namespace UNNotification { type Initializers = import("ns:native/ios/UserNotifications").UNNotification.Initializers; }
declare var UNNotificationAction: typeof import("ns:native/ios/UserNotifications").UNNotificationAction;
type UNNotificationAction = import("ns:native/ios/UserNotifications").UNNotificationAction;
declare namespace UNNotificationAction { type Initializers = import("ns:native/ios/UserNotifications").UNNotificationAction.Initializers; }
declare var UNNotificationActionIcon: typeof import("ns:native/ios/UserNotifications").UNNotificationActionIcon;
type UNNotificationActionIcon = import("ns:native/ios/UserNotifications").UNNotificationActionIcon;
declare namespace UNNotificationActionIcon { type Initializers = import("ns:native/ios/UserNotifications").UNNotificationActionIcon.Initializers; }
declare var UNNotificationActionOptionNone: typeof import("ns:native/ios/UserNotifications").UNNotificationActionOptionNone;
declare var UNNotificationActionOptions: typeof import("ns:native/ios/UserNotifications").UNNotificationActionOptions;
type UNNotificationActionOptions = import("ns:native/ios/UserNotifications").UNNotificationActionOptions;
declare namespace UNNotificationActionOptions { type AuthenticationRequired = import("ns:native/ios/UserNotifications").UNNotificationActionOptions.AuthenticationRequired; type Destructive = import("ns:native/ios/UserNotifications").UNNotificationActionOptions.Destructive; type Foreground = import("ns:native/ios/UserNotifications").UNNotificationActionOptions.Foreground; }
declare var UNNotificationAttachment: typeof import("ns:native/ios/UserNotifications").UNNotificationAttachment;
type UNNotificationAttachment = import("ns:native/ios/UserNotifications").UNNotificationAttachment;
declare namespace UNNotificationAttachment { type Initializers = import("ns:native/ios/UserNotifications").UNNotificationAttachment.Initializers; }
declare var UNNotificationAttachmentOptionsThumbnailClippingRectKey: typeof import("ns:native/ios/UserNotifications").UNNotificationAttachmentOptionsThumbnailClippingRectKey;
declare var UNNotificationAttachmentOptionsThumbnailHiddenKey: typeof import("ns:native/ios/UserNotifications").UNNotificationAttachmentOptionsThumbnailHiddenKey;
declare var UNNotificationAttachmentOptionsThumbnailTimeKey: typeof import("ns:native/ios/UserNotifications").UNNotificationAttachmentOptionsThumbnailTimeKey;
declare var UNNotificationAttachmentOptionsTypeHintKey: typeof import("ns:native/ios/UserNotifications").UNNotificationAttachmentOptionsTypeHintKey;
declare var UNNotificationAttributedMessageContext: typeof import("ns:native/ios/UserNotifications").UNNotificationAttributedMessageContext;
type UNNotificationAttributedMessageContext = import("ns:native/ios/UserNotifications").UNNotificationAttributedMessageContext;
declare namespace UNNotificationAttributedMessageContext { type Initializers = import("ns:native/ios/UserNotifications").UNNotificationAttributedMessageContext.Initializers; }
declare var UNNotificationCategory: typeof import("ns:native/ios/UserNotifications").UNNotificationCategory;
type UNNotificationCategory = import("ns:native/ios/UserNotifications").UNNotificationCategory;
declare namespace UNNotificationCategory { type Initializers = import("ns:native/ios/UserNotifications").UNNotificationCategory.Initializers; }
declare var UNNotificationCategoryOptionNone: typeof import("ns:native/ios/UserNotifications").UNNotificationCategoryOptionNone;
declare var UNNotificationCategoryOptions: typeof import("ns:native/ios/UserNotifications").UNNotificationCategoryOptions;
type UNNotificationCategoryOptions = import("ns:native/ios/UserNotifications").UNNotificationCategoryOptions;
declare namespace UNNotificationCategoryOptions { type CustomDismissAction = import("ns:native/ios/UserNotifications").UNNotificationCategoryOptions.CustomDismissAction; type AllowInCarPlay = import("ns:native/ios/UserNotifications").UNNotificationCategoryOptions.AllowInCarPlay; type HiddenPreviewsShowTitle = import("ns:native/ios/UserNotifications").UNNotificationCategoryOptions.HiddenPreviewsShowTitle; type HiddenPreviewsShowSubtitle = import("ns:native/ios/UserNotifications").UNNotificationCategoryOptions.HiddenPreviewsShowSubtitle; type AllowAnnouncement = import("ns:native/ios/UserNotifications").UNNotificationCategoryOptions.AllowAnnouncement; }
declare var UNNotificationContent: typeof import("ns:native/ios/UserNotifications").UNNotificationContent;
type UNNotificationContent = import("ns:native/ios/UserNotifications").UNNotificationContent;
declare namespace UNNotificationContent { type Initializers = import("ns:native/ios/UserNotifications").UNNotificationContent.Initializers; }
declare var UNNotificationContentProviding: typeof import("ns:native/ios/UserNotifications").UNNotificationContentProviding;
type UNNotificationContentProviding = import("ns:native/ios/UserNotifications").UNNotificationContentProviding;
declare var UNNotificationDefaultActionIdentifier: typeof import("ns:native/ios/UserNotifications").UNNotificationDefaultActionIdentifier;
declare var UNNotificationDismissActionIdentifier: typeof import("ns:native/ios/UserNotifications").UNNotificationDismissActionIdentifier;
declare var UNNotificationInterruptionLevel: typeof import("ns:native/ios/UserNotifications").UNNotificationInterruptionLevel;
type UNNotificationInterruptionLevel = import("ns:native/ios/UserNotifications").UNNotificationInterruptionLevel;
declare namespace UNNotificationInterruptionLevel { type Passive = import("ns:native/ios/UserNotifications").UNNotificationInterruptionLevel.Passive; type Active = import("ns:native/ios/UserNotifications").UNNotificationInterruptionLevel.Active; type TimeSensitive = import("ns:native/ios/UserNotifications").UNNotificationInterruptionLevel.TimeSensitive; type Critical = import("ns:native/ios/UserNotifications").UNNotificationInterruptionLevel.Critical; }
declare var UNNotificationPresentationOptionNone: typeof import("ns:native/ios/UserNotifications").UNNotificationPresentationOptionNone;
declare var UNNotificationPresentationOptions: typeof import("ns:native/ios/UserNotifications").UNNotificationPresentationOptions;
type UNNotificationPresentationOptions = import("ns:native/ios/UserNotifications").UNNotificationPresentationOptions;
declare namespace UNNotificationPresentationOptions { type Badge = import("ns:native/ios/UserNotifications").UNNotificationPresentationOptions.Badge; type Sound = import("ns:native/ios/UserNotifications").UNNotificationPresentationOptions.Sound; type Alert = import("ns:native/ios/UserNotifications").UNNotificationPresentationOptions.Alert; type List = import("ns:native/ios/UserNotifications").UNNotificationPresentationOptions.List; type Banner = import("ns:native/ios/UserNotifications").UNNotificationPresentationOptions.Banner; }
declare var UNNotificationRequest: typeof import("ns:native/ios/UserNotifications").UNNotificationRequest;
type UNNotificationRequest = import("ns:native/ios/UserNotifications").UNNotificationRequest;
declare namespace UNNotificationRequest { type Initializers = import("ns:native/ios/UserNotifications").UNNotificationRequest.Initializers; }
declare var UNNotificationResponse: typeof import("ns:native/ios/UserNotifications").UNNotificationResponse;
type UNNotificationResponse = import("ns:native/ios/UserNotifications").UNNotificationResponse;
declare namespace UNNotificationResponse { type Initializers = import("ns:native/ios/UserNotifications").UNNotificationResponse.Initializers; }
declare var UNNotificationServiceExtension: typeof import("ns:native/ios/UserNotifications").UNNotificationServiceExtension;
type UNNotificationServiceExtension = import("ns:native/ios/UserNotifications").UNNotificationServiceExtension;
declare namespace UNNotificationServiceExtension { type Initializers = import("ns:native/ios/UserNotifications").UNNotificationServiceExtension.Initializers; }
declare var UNNotificationSetting: typeof import("ns:native/ios/UserNotifications").UNNotificationSetting;
type UNNotificationSetting = import("ns:native/ios/UserNotifications").UNNotificationSetting;
declare namespace UNNotificationSetting { type NotSupported = import("ns:native/ios/UserNotifications").UNNotificationSetting.NotSupported; type Disabled = import("ns:native/ios/UserNotifications").UNNotificationSetting.Disabled; type Enabled = import("ns:native/ios/UserNotifications").UNNotificationSetting.Enabled; }
declare var UNNotificationSettings: typeof import("ns:native/ios/UserNotifications").UNNotificationSettings;
type UNNotificationSettings = import("ns:native/ios/UserNotifications").UNNotificationSettings;
declare namespace UNNotificationSettings { type Initializers = import("ns:native/ios/UserNotifications").UNNotificationSettings.Initializers; }
declare var UNNotificationSound: typeof import("ns:native/ios/UserNotifications").UNNotificationSound;
type UNNotificationSound = import("ns:native/ios/UserNotifications").UNNotificationSound;
declare namespace UNNotificationSound { type Initializers = import("ns:native/ios/UserNotifications").UNNotificationSound.Initializers; }
declare var UNNotificationTrigger: typeof import("ns:native/ios/UserNotifications").UNNotificationTrigger;
type UNNotificationTrigger = import("ns:native/ios/UserNotifications").UNNotificationTrigger;
declare namespace UNNotificationTrigger { type Initializers = import("ns:native/ios/UserNotifications").UNNotificationTrigger.Initializers; }
declare var UNPushNotificationTrigger: typeof import("ns:native/ios/UserNotifications").UNPushNotificationTrigger;
type UNPushNotificationTrigger = import("ns:native/ios/UserNotifications").UNPushNotificationTrigger;
declare namespace UNPushNotificationTrigger { type Initializers = import("ns:native/ios/UserNotifications").UNPushNotificationTrigger.Initializers; }
declare var UNShowPreviewsSetting: typeof import("ns:native/ios/UserNotifications").UNShowPreviewsSetting;
type UNShowPreviewsSetting = import("ns:native/ios/UserNotifications").UNShowPreviewsSetting;
declare namespace UNShowPreviewsSetting { type Always = import("ns:native/ios/UserNotifications").UNShowPreviewsSetting.Always; type WhenAuthenticated = import("ns:native/ios/UserNotifications").UNShowPreviewsSetting.WhenAuthenticated; type Never = import("ns:native/ios/UserNotifications").UNShowPreviewsSetting.Never; }
declare var UNTextInputNotificationAction: typeof import("ns:native/ios/UserNotifications").UNTextInputNotificationAction;
type UNTextInputNotificationAction = import("ns:native/ios/UserNotifications").UNTextInputNotificationAction;
declare namespace UNTextInputNotificationAction { type Initializers = import("ns:native/ios/UserNotifications").UNTextInputNotificationAction.Initializers; }
declare var UNTextInputNotificationResponse: typeof import("ns:native/ios/UserNotifications").UNTextInputNotificationResponse;
type UNTextInputNotificationResponse = import("ns:native/ios/UserNotifications").UNTextInputNotificationResponse;
declare namespace UNTextInputNotificationResponse { type Initializers = import("ns:native/ios/UserNotifications").UNTextInputNotificationResponse.Initializers; }
declare var UNTimeIntervalNotificationTrigger: typeof import("ns:native/ios/UserNotifications").UNTimeIntervalNotificationTrigger;
type UNTimeIntervalNotificationTrigger = import("ns:native/ios/UserNotifications").UNTimeIntervalNotificationTrigger;
declare namespace UNTimeIntervalNotificationTrigger { type Initializers = import("ns:native/ios/UserNotifications").UNTimeIntervalNotificationTrigger.Initializers; }
declare var UNUserNotificationCenter: typeof import("ns:native/ios/UserNotifications").UNUserNotificationCenter;
type UNUserNotificationCenter = import("ns:native/ios/UserNotifications").UNUserNotificationCenter;
declare namespace UNUserNotificationCenter { type Initializers = import("ns:native/ios/UserNotifications").UNUserNotificationCenter.Initializers; }
declare var UNUserNotificationCenterDelegate: typeof import("ns:native/ios/UserNotifications").UNUserNotificationCenterDelegate;
type UNUserNotificationCenterDelegate = import("ns:native/ios/UserNotifications").UNUserNotificationCenterDelegate;

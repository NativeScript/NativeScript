/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!UserNotifications.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/UserNotificationsUI" {
import type * as interop from "ns:interop";
import { CGRect } from "ns:native/ios/CoreFoundation";
import { NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIColor } from "ns:native/ios/UIKit";
import { UNNotification, UNNotificationResponse } from "ns:native/ios/UserNotifications";
export * from "ns:native/ios/UIKit";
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
export interface UNNotificationContentExtension extends NSObjectProtocol {

	mediaPlayPauseButtonFrame?: CGRect;

	mediaPlayPauseButtonTintColor?: UIColor;

	mediaPlayPauseButtonType?: UNNotificationContentExtensionMediaPlayPauseButtonType;

	didReceiveNotification(notification: UNNotification): void;

	didReceiveNotificationResponseCompletionHandler?(response: UNNotificationResponse, completion: (p1: UNNotificationContentExtensionResponseOption) => void): void;

	mediaPause?(): void;

	mediaPlay?(): void;
}
export var UNNotificationContentExtension: {

	prototype: UNNotificationContentExtension;
};

/**
 * @since 10.0
 */
export const enum UNNotificationContentExtensionMediaPlayPauseButtonType {

	None = 0,

	Default = 1,

	Overlay = 2
}

/**
 * @since 10.0
 */
export const enum UNNotificationContentExtensionResponseOption {

	DoNotDismiss = 0,

	Dismiss = 1,

	DismissAndForwardAction = 2
}
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { UNNotificationAction } from "ns:native/ios/UserNotifications";

export interface NSExtensionContext {

	/**
	 * @since 12.0
	 */
	notificationActions: NSArray<UNNotificationAction>;

	/**
	 * @since 12.0
	 */
	dismissNotificationContentExtension(): void;

	/**
	 * @since 10.0
	 */
	mediaPlayingPaused(): void;

	/**
	 * @since 10.0
	 */
	mediaPlayingStarted(): void;

	/**
	 * @since 12.0
	 */
	performNotificationDefaultAction(): void;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/UserNotificationsUI": typeof import("ns:native/ios/UserNotificationsUI");
	}
}

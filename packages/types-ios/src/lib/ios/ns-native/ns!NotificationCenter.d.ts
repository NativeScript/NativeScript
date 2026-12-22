/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/NotificationCenter" {
import type * as interop from "ns:interop";
import { CGSize } from "ns:native/ios/CoreFoundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIEdgeInsets } from "ns:native/ios/UIKit";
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

export const enum NCUpdateResult {

	NewData = 0,

	NoData = 1,

	Failed = 2
}

/**
 * @since 8.0
 * @deprecated 14.0
 */
export class NCWidgetController extends NSObject {

	static widgetController(): NCWidgetController;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NCWidgetController.Initializers>);

	setHasContentForWidgetWithBundleIdentifier(flag: boolean, bundleID: string): void;
}

export namespace NCWidgetController {
	/** The initializer token objects NCWidgetController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 * @deprecated 14.0
 */
export const enum NCWidgetDisplayMode {

	Compact = 0,

	Expanded = 1
}

/**
 * @since 10.0
 * @deprecated 14.0
 */
export interface NCWidgetProviding extends NSObjectProtocol {

	/**
	 * @since 10.0
	 * @deprecated 14.0
	 */
	widgetActiveDisplayModeDidChangeWithMaximumSize?(activeDisplayMode: NCWidgetDisplayMode, maxSize: CGSize): void;

	/**
	 * @since 8.0
	 * @deprecated 10.0
	 */
	widgetMarginInsetsForProposedMarginInsets?(defaultMarginInsets: UIEdgeInsets): UIEdgeInsets;

	/**
	 * @since 8.0
	 * @deprecated 14.0
	 */
	widgetPerformUpdateWithCompletionHandler?(completionHandler: (p1: NCUpdateResult) => void): void;
}
export var NCWidgetProviding: {

	prototype: NCWidgetProviding;
};
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { CGSize } from "ns:native/ios/CoreFoundation";
import { NCWidgetDisplayMode } from "ns:native/ios/NotificationCenter";

export interface NSExtensionContext {

	/**
	 * @since 10.0
	 * @deprecated 14.0
	 */
	readonly widgetActiveDisplayMode: NCWidgetDisplayMode;

	/**
	 * @since 10.0
	 * @deprecated 14.0
	 */
	widgetLargestAvailableDisplayMode: NCWidgetDisplayMode;

	/**
	 * @since 10.0
	 * @deprecated 14.0
	 */
	widgetMaximumSizeForDisplayMode(displayMode: NCWidgetDisplayMode): CGSize;
}
}

declare module "ns:native/ios/UIKit" {
import type * as interop from "ns:interop";

export namespace UIVibrancyEffect {

	/**
	 * @since 8.0
	 * @deprecated 10.0
	 */
	function notificationCenterVibrancyEffect(): UIVibrancyEffect;

	/**
	 * @since 13.0
	 * @deprecated 14.0
	 */
	function widgetEffectForVibrancyStyle(vibrancyStyle: UIVibrancyEffectStyle): UIVibrancyEffect;

	/**
	 * @since 10.0
	 * @deprecated 13.0
	 */
	function widgetPrimaryVibrancyEffect(): UIVibrancyEffect;

	/**
	 * @since 10.0
	 * @deprecated 13.0
	 */
	function widgetSecondaryVibrancyEffect(): UIVibrancyEffect;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/NotificationCenter": typeof import("ns:native/ios/NotificationCenter");
	}
}

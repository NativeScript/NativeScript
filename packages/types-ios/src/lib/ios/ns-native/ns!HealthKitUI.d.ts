/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!HealthKit.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/HealthKitUI" {
import type * as interop from "ns:interop";
import { CGRect } from "ns:native/ios/CoreFoundation";
import { NSArray, NSCoder } from "ns:native/ios/Foundation";
import { HKActivitySummary } from "ns:native/ios/HealthKit";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UITraitCollection, UIView } from "ns:native/ios/UIKit";
export * from "ns:native/ios/HealthKit";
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
 * @since 9.3
 */
export class HKActivityRingView extends UIView {

	static appearance(): HKActivityRingView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): HKActivityRingView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): HKActivityRingView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): HKActivityRingView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): HKActivityRingView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): HKActivityRingView; // inherited from UIAppearance

	activitySummary: HKActivitySummary | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, HKActivityRingView.Initializers>);

	setActivitySummaryAnimated(activitySummary: HKActivitySummary | null, animated: boolean): void;
}

export namespace HKActivityRingView {
	/** The initializer token objects HKActivityRingView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}
}

declare module "ns:native/ios/HealthKit" {
import type * as interop from "ns:interop";
import { UIViewController } from "ns:native/ios/UIKit";

export interface HKHealthStore {

	/**
	 * @since 17.0
	 */
	authorizationViewControllerPresenter: UIViewController | null;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/HealthKitUI": typeof import("ns:native/ios/HealthKitUI");
	}
}

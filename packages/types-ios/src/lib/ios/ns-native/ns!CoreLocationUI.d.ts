/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
declare module "ns:native/ios/CoreLocationUI" {
import type * as interop from "ns:interop";
import { CGRect } from "ns:native/ios/CoreFoundation";
import { NSArray, NSCoder, NSSecureCoding } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UIAction, UIControl, UITraitCollection } from "ns:native/ios/UIKit";

/**
 * @since 15.0
 */
export class CLLocationButton extends UIControl implements NSSecureCoding {

	static appearance(): CLLocationButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): CLLocationButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): CLLocationButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): CLLocationButton; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): CLLocationButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): CLLocationButton; // inherited from UIAppearance

	cornerRadius: number;

	fontSize: number;

	icon: CLLocationButtonIcon;

	label: CLLocationButtonLabel;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	/**
	 * @since 14.0
	 */
	constructor(o: { frame: CGRect; primaryAction: UIAction | null; }); // inherited from UIControl

	constructor(args: interop.Args<{}, CLLocationButton.Initializers>);
}

export namespace CLLocationButton {
	/** The initializer token objects CLLocationButton answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; } | { frame: CGRect; primaryAction: UIAction | null; };
}

export const enum CLLocationButtonIcon {

	None = 0,

	ArrowFilled = 1,

	ArrowOutline = 2
}

export const enum CLLocationButtonLabel {

	None = 0,

	CurrentLocation = 1,

	SendCurrentLocation = 2,

	SendMyCurrentLocation = 3,

	ShareCurrentLocation = 4,

	ShareMyCurrentLocation = 5
}

export var CoreLocationUIVersionNumber: number;

export var CoreLocationUIVersionString: interop.Reference<number>;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreLocationUI": typeof import("ns:native/ios/CoreLocationUI");
	}
}

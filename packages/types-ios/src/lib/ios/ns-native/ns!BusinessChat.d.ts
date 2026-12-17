/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/BusinessChat" {
import type * as interop from "ns:interop";
import { CGRect } from "ns:native/ios/CoreFoundation";
import { NSArray, NSCoder, NSDictionary } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UIAction, UIControl, UITraitCollection } from "ns:native/ios/UIKit";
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
 * @since 11.3
 * @deprecated 16.1
 */
export class BCChatAction extends NSObject {

	/**
	 * @since 11.3
	 * @deprecated 16.1
	 */
	static openTranscriptIntentParameters(businessIdentifier: string, intentParameters: NSDictionary<string, string>): void;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, BCChatAction.Initializers>);
}

export namespace BCChatAction {
	/** The initializer token objects BCChatAction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.3
 * @deprecated 16.1
 */
export class BCChatButton extends UIControl {

	static appearance(): BCChatButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): BCChatButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): BCChatButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): BCChatButton; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): BCChatButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): BCChatButton; // inherited from UIAppearance

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	/**
	 * @since 14.0
	 */
	constructor(o: { frame: CGRect; primaryAction: UIAction | null; }); // inherited from UIControl

	/**
	 * @since 11.3
	 * @deprecated 16.1
	 */
	constructor(o: { style: BCChatButtonStyle; });

	constructor(args: interop.Args<{}, BCChatButton.Initializers>);

	/**
	 * @since 11.3
	 * @deprecated 16.1
	 */
	initWithStyle(style: BCChatButtonStyle): this;
}

export namespace BCChatButton {
	/** The initializer token objects BCChatButton answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; } | { frame: CGRect; primaryAction: UIAction | null; } | { style: BCChatButtonStyle; };
}

/**
 * @since 11.3
 * @deprecated 16.1
 */
export const enum BCChatButtonStyle {

	Light = 0,

	Dark = 1
}

/**
 * @since 11.3
 * @deprecated 16.1
 */
export var BCParameterNameBody: string;

/**
 * @since 11.3
 * @deprecated 16.1
 */
export var BCParameterNameGroup: string;

/**
 * @since 11.3
 * @deprecated 16.1
 */
export var BCParameterNameIntent: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/BusinessChat": typeof import("ns:native/ios/BusinessChat");
	}
}

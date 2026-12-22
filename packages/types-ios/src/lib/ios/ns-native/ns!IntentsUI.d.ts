/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!Intents.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/IntentsUI" {
import type * as interop from "ns:interop";
import { CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { NSArray, NSCoder, NSError, NSSet, NSUUID } from "ns:native/ios/Foundation";
import { INInteraction, INParameter, INShortcut, INVoiceShortcut } from "ns:native/ios/Intents";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIAction, UIButton, UIButtonConfiguration, UIButtonType, UIImage, UITraitCollection, UIViewController } from "ns:native/ios/UIKit";
export * from "ns:native/ios/Intents";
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
 * @since 12.0
 */
export class INUIAddVoiceShortcutButton extends UIButton {

	static appearance(): INUIAddVoiceShortcutButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): INUIAddVoiceShortcutButton; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): INUIAddVoiceShortcutButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): INUIAddVoiceShortcutButton; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): INUIAddVoiceShortcutButton; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): INUIAddVoiceShortcutButton; // inherited from UIAppearance

	/**
	 * @since 15.0
	 */
	static buttonWithConfigurationPrimaryAction(configuration: UIButtonConfiguration, primaryAction: UIAction | null): INUIAddVoiceShortcutButton; // inherited from UIButton

	static buttonWithType(buttonType: UIButtonType): INUIAddVoiceShortcutButton; // inherited from UIButton

	/**
	 * @since 14.0
	 */
	static buttonWithTypePrimaryAction(buttonType: UIButtonType, primaryAction: UIAction | null): INUIAddVoiceShortcutButton; // inherited from UIButton

	/**
	 * @since 13.0
	 */
	static systemButtonWithImageTargetAction(image: UIImage, target: any | null, action: string | null): INUIAddVoiceShortcutButton; // inherited from UIButton

	/**
	 * @since 14.0
	 */
	static systemButtonWithPrimaryAction(primaryAction: UIAction | null): INUIAddVoiceShortcutButton; // inherited from UIButton

	/**
	 * @since 13.0
	 */
	cornerRadius: number;

	delegate: INUIAddVoiceShortcutButtonDelegate | null;

	shortcut: INShortcut | null;

	readonly style: INUIAddVoiceShortcutButtonStyle;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 14.0
	 */
	constructor(o: { frame: CGRect; primaryAction: UIAction | null; }); // inherited from UIControl

	constructor(o: { style: INUIAddVoiceShortcutButtonStyle; });

	constructor(args: interop.Args<{}, INUIAddVoiceShortcutButton.Initializers>);

	initWithStyle(style: INUIAddVoiceShortcutButtonStyle): this;

	/**
	 * @since 13.0
	 */
	setStyle(style: INUIAddVoiceShortcutButtonStyle): void;
}

export namespace INUIAddVoiceShortcutButton {
	/** The initializer token objects INUIAddVoiceShortcutButton answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { frame: CGRect; primaryAction: UIAction | null; } | { style: INUIAddVoiceShortcutButtonStyle; };
}

/**
 * @since 12.0
 */
export interface INUIAddVoiceShortcutButtonDelegate extends NSObjectProtocol {

	presentAddVoiceShortcutViewControllerForAddVoiceShortcutButton(addVoiceShortcutViewController: INUIAddVoiceShortcutViewController, addVoiceShortcutButton: INUIAddVoiceShortcutButton): void;

	presentEditVoiceShortcutViewControllerForAddVoiceShortcutButton(editVoiceShortcutViewController: INUIEditVoiceShortcutViewController, addVoiceShortcutButton: INUIAddVoiceShortcutButton): void;
}
export var INUIAddVoiceShortcutButtonDelegate: {

	prototype: INUIAddVoiceShortcutButtonDelegate;
};

/**
 * @since 12.0
 */
export const enum INUIAddVoiceShortcutButtonStyle {

	White = 0,

	WhiteOutline = 1,

	Black = 2,

	BlackOutline = 3,

	Automatic = 4,

	AutomaticOutline = 5
}

/**
 * @since 12.0
 */
export class INUIAddVoiceShortcutViewController extends UIViewController {

	delegate: INUIAddVoiceShortcutViewControllerDelegate | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { shortcut: INShortcut; });

	constructor(args: interop.Args<{}, INUIAddVoiceShortcutViewController.Initializers>);

	initWithShortcut(shortcut: INShortcut): this;
}

export namespace INUIAddVoiceShortcutViewController {
	/** The initializer token objects INUIAddVoiceShortcutViewController answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { shortcut: INShortcut; };
}

/**
 * @since 12.0
 */
export interface INUIAddVoiceShortcutViewControllerDelegate extends NSObjectProtocol {

	addVoiceShortcutViewControllerDidCancel(controller: INUIAddVoiceShortcutViewController): void;

	addVoiceShortcutViewControllerDidFinishWithVoiceShortcutError(controller: INUIAddVoiceShortcutViewController, voiceShortcut: INVoiceShortcut | null, error: NSError | null): void;
}
export var INUIAddVoiceShortcutViewControllerDelegate: {

	prototype: INUIAddVoiceShortcutViewControllerDelegate;
};

/**
 * @since 12.0
 */
export class INUIEditVoiceShortcutViewController extends UIViewController {

	delegate: INUIEditVoiceShortcutViewControllerDelegate | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { voiceShortcut: INVoiceShortcut; });

	constructor(args: interop.Args<{}, INUIEditVoiceShortcutViewController.Initializers>);

	initWithVoiceShortcut(voiceShortcut: INVoiceShortcut): this;
}

export namespace INUIEditVoiceShortcutViewController {
	/** The initializer token objects INUIEditVoiceShortcutViewController answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { voiceShortcut: INVoiceShortcut; };
}

/**
 * @since 12.0
 */
export interface INUIEditVoiceShortcutViewControllerDelegate extends NSObjectProtocol {

	editVoiceShortcutViewControllerDidCancel(controller: INUIEditVoiceShortcutViewController): void;

	editVoiceShortcutViewControllerDidDeleteVoiceShortcutWithIdentifier(controller: INUIEditVoiceShortcutViewController, deletedVoiceShortcutIdentifier: NSUUID): void;

	editVoiceShortcutViewControllerDidUpdateVoiceShortcutError(controller: INUIEditVoiceShortcutViewController, voiceShortcut: INVoiceShortcut | null, error: NSError | null): void;
}
export var INUIEditVoiceShortcutViewControllerDelegate: {

	prototype: INUIEditVoiceShortcutViewControllerDelegate;
};

/**
 * @since 10.0
 */
export const enum INUIHostedViewContext {

	SiriSnippet = 0,

	MapsCard = 1
}

/**
 * @since 10.0
 */
export interface INUIHostedViewControlling extends NSObjectProtocol {

	/**
	 * @since 11.0
	 */
	configureViewForParametersOfInteractionInteractiveBehaviorContextCompletion?(parameters: NSSet<INParameter>, interaction: INInteraction, interactiveBehavior: INUIInteractiveBehavior, context: INUIHostedViewContext, completion: (p1: boolean, p2: NSSet<INParameter>, p3: CGSize) => void): void;

	configureWithInteractionContextCompletion?(interaction: INInteraction, context: INUIHostedViewContext, completion: (p1: CGSize) => void): void;
}
export var INUIHostedViewControlling: {

	prototype: INUIHostedViewControlling;
};

/**
 * @since 10.0
 */
export interface INUIHostedViewSiriProviding extends NSObjectProtocol {

	displaysMap?: boolean;

	displaysMessage?: boolean;

	displaysPaymentTransaction?: boolean;
}
export var INUIHostedViewSiriProviding: {

	prototype: INUIHostedViewSiriProviding;
};

/**
 * @since 11.0
 */
export const enum INUIInteractiveBehavior {

	None = 0,

	NextView = 1,

	Launch = 2,

	GenericAction = 3
}

export var IntentsUIVersionNumber: number;

export var IntentsUIVersionString: interop.Reference<number>;
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { CGSize } from "ns:native/ios/CoreFoundation";

export interface NSExtensionContext {

	/**
	 * @since 10.0
	 */
	readonly hostedViewMaximumAllowedSize: CGSize;

	/**
	 * @since 10.0
	 */
	readonly hostedViewMinimumAllowedSize: CGSize;

	/**
	 * @since 11.0
	 */
	interfaceParametersDescription(): string;
}
}

declare module "ns:native/ios/Intents" {
import type * as interop from "ns:interop";
import { CGSize } from "ns:native/ios/CoreFoundation";
import { UIImage } from "ns:native/ios/UIKit";

export interface INImage {

	/**
	 * @since 11.0
	 */
	fetchUIImageWithCompletion(completion: (p1: UIImage | null) => void): void;
}

export namespace INImage {

	/**
	 * @since 10.0
	 */
	function imageSizeForIntentResponse(response: INIntentResponse): CGSize;

	/**
	 * @since 10.0
	 */
	function imageWithCGImage(imageRef: any): INImage;

	/**
	 * @since 10.0
	 */
	function imageWithUIImage(image: UIImage): INImage;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/IntentsUI": typeof import("ns:native/ios/IntentsUI");
	}
}

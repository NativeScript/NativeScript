/// <reference path="./ns!AVFoundation.d.ts" />
/// <reference path="./ns!AudioToolbox.d.ts" />
/// <reference path="./ns!AudioUnit.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CoreAudioKit" {
import type * as interop from "ns:interop";
import { AUAudioUnit } from "ns:native/ios/AudioToolbox";
import { CGRect } from "ns:native/ios/CoreFoundation";
import { NSArray, NSBundle, NSCoder, NSExtensionRequestHandling, NSSecureCoding } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UIColor, UIFont, UITableViewController, UITableViewStyle, UITraitCollection, UIView, UIViewController } from "ns:native/ios/UIKit";
export * from "ns:native/ios/AVFoundation";
export * from "ns:native/ios/AudioUnit";
export * from "ns:native/ios/UIKit";
export { __tg_promote } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction2 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction3 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction4 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction5 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction6 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction7 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction8 } from "ns:native/ios/_DarwinFoundation2";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { posix_memalign } from "ns:native/ios/_Builtin_intrinsics";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

/**
 * @since 11.0
 */
export class AUAudioUnitViewConfiguration extends NSObject implements NSSecureCoding {

	readonly height: number;

	readonly hostHasController: boolean;

	readonly width: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { width: number; height: number; hostHasController: boolean; });

	constructor(args: interop.Args<{}, AUAudioUnitViewConfiguration.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithWidthHeightHostHasController(width: number, height: number, hostHasController: boolean): this;
}

export namespace AUAudioUnitViewConfiguration {
	/** The initializer token objects AUAudioUnitViewConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { width: number; height: number; hostHasController: boolean; };
}

/**
 * @since 16.0
 */
export class AUGenericViewController extends UIViewController {

	auAudioUnit: AUAudioUnit | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, AUGenericViewController.Initializers>);
}

export namespace AUGenericViewController {
	/** The initializer token objects AUGenericViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 9.0
 */
export class AUViewController extends UIViewController implements NSExtensionRequestHandling {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, AUViewController.Initializers>);
}

export namespace AUViewController {
	/** The initializer token objects AUViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 8.0
 */
export class CABTMIDICentralViewController extends UITableViewController {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(o: { style: UITableViewStyle; }); // inherited from UITableViewController

	constructor(args: interop.Args<{}, CABTMIDICentralViewController.Initializers>);
}

export namespace CABTMIDICentralViewController {
	/** The initializer token objects CABTMIDICentralViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; } | { style: UITableViewStyle; };
}

/**
 * @since 8.0
 */
export class CABTMIDILocalPeripheralViewController extends UIViewController {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, CABTMIDILocalPeripheralViewController.Initializers>);
}

export namespace CABTMIDILocalPeripheralViewController {
	/** The initializer token objects CABTMIDILocalPeripheralViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 8.0
 * @deprecated 13.0
 */
export class CAInterAppAudioSwitcherView extends UIView {

	static appearance(): CAInterAppAudioSwitcherView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): CAInterAppAudioSwitcherView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): CAInterAppAudioSwitcherView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): CAInterAppAudioSwitcherView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): CAInterAppAudioSwitcherView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): CAInterAppAudioSwitcherView; // inherited from UIAppearance

	showingAppNames: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, CAInterAppAudioSwitcherView.Initializers>);

	contentWidth(): number;

	setOutputAudioUnit(au: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;
}

export namespace CAInterAppAudioSwitcherView {
	/** The initializer token objects CAInterAppAudioSwitcherView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 8.0
 * @deprecated 13.0
 */
export class CAInterAppAudioTransportView extends UIView {

	static appearance(): CAInterAppAudioTransportView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): CAInterAppAudioTransportView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): CAInterAppAudioTransportView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): CAInterAppAudioTransportView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): CAInterAppAudioTransportView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): CAInterAppAudioTransportView; // inherited from UIAppearance

	readonly connected: boolean;

	currentTimeLabelFont: UIFont;

	enabled: boolean;

	labelColor: UIColor;

	pauseButtonColor: UIColor;

	playButtonColor: UIColor;

	readonly playing: boolean;

	recordButtonColor: UIColor;

	readonly recording: boolean;

	rewindButtonColor: UIColor;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, CAInterAppAudioTransportView.Initializers>);

	setOutputAudioUnit(au: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;
}

export namespace CAInterAppAudioTransportView {
	/** The initializer token objects CAInterAppAudioTransportView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}
}

declare module "ns:native/ios/AudioToolbox" {
import type * as interop from "ns:interop";
import { AUAudioUnitViewConfiguration } from "ns:native/ios/CoreAudioKit";
import { NSArray, NSIndexSet } from "ns:native/ios/Foundation";
import { UIViewController } from "ns:native/ios/UIKit";

export interface AUAudioUnit {

	requestViewControllerWithCompletionHandler(completionHandler: (p1: UIViewController | null) => void): void;

	/**
	 * @since 11.0
	 */
	selectViewConfiguration(viewConfiguration: AUAudioUnitViewConfiguration): void;

	/**
	 * @since 11.0
	 */
	supportedViewConfigurations(availableViewConfigurations: NSArray<AUAudioUnitViewConfiguration> | AUAudioUnitViewConfiguration[]): NSIndexSet;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreAudioKit": typeof import("ns:native/ios/CoreAudioKit");
	}
}

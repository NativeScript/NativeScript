/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!ExtensionFoundation.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/ExtensionKit" {
import type * as interop from "ns:interop";
import { NSBundle, NSCoder, NSError, NSXPCConnection } from "ns:native/ios/Foundation";
import { NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIView, UIViewController } from "ns:native/ios/UIKit";
export * from "ns:native/ios/ExtensionFoundation";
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
 * @since 18
 */
export class EXAppExtensionBrowserViewController extends UIViewController {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, EXAppExtensionBrowserViewController.Initializers>);
}

export namespace EXAppExtensionBrowserViewController {
	/** The initializer token objects EXAppExtensionBrowserViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 26.0
 */
export class EXHostViewController extends UIViewController {

	delegate: EXHostViewControllerDelegate | null;

	placeholderView: UIView;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, EXHostViewController.Initializers>);

	makeXPCConnectionWithError(error?: interop.Reference<NSError>): NSXPCConnection | null;
}

export namespace EXHostViewController {
	/** The initializer token objects EXHostViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 26.0
 */
export interface EXHostViewControllerDelegate extends NSObjectProtocol {

	hostViewControllerDidActivate?(viewController: EXHostViewController): void;

	hostViewControllerWillDeactivateError?(viewController: EXHostViewController, error: NSError | null): void;
}
export var EXHostViewControllerDelegate: {

	prototype: EXHostViewControllerDelegate;
};
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ExtensionKit": typeof import("ns:native/ios/ExtensionKit");
	}
}

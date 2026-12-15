/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!NativeScriptEmbedder.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
declare module "ns:native/ios/nsswiftsupport" {
import type * as interop from "ns:interop";
import { NSBundle, NSCoder, NSMutableDictionary } from "ns:native/ios/Foundation";
import { NativeScriptEmbedderDelegate } from "ns:native/ios/NativeScriptEmbedder";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UIView, UIViewController, UIWindow } from "ns:native/ios/UIKit";

export class NativeScriptContainerCtrl extends UIViewController {

	updateData: (p1: NSMutableDictionary<any, any>) => void | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, NativeScriptContainerCtrl.Initializers>);
}

export namespace NativeScriptContainerCtrl {
	/** The initializer token objects NativeScriptContainerCtrl answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 13.0
 */
export class NativeScriptViewFactory extends NSObject implements NativeScriptEmbedderDelegate {

	/**
	 * @since 15.0
	 */
	static getKeyWindow(): UIWindow | null;

	static initShared(): void;

	static setApp(value: NativeScriptContainerCtrl | null): void;

	static setShared(value: NativeScriptViewFactory | null): void;

	viewCreator: (p1: string) => void | null;

	viewDestroyer: (p1: string) => void | null;

	views: NSMutableDictionary<any, any> | null;

	static app: NativeScriptContainerCtrl | null;

	static shared: NativeScriptViewFactory | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NativeScriptViewFactory.Initializers>);

	getViewById(id: string): UIView;

	presentNativeScriptApp(vc: UIViewController): any;
}

export namespace NativeScriptViewFactory {
	/** The initializer token objects NativeScriptViewFactory answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/nsswiftsupport": typeof import("ns:native/ios/nsswiftsupport");
	}
}

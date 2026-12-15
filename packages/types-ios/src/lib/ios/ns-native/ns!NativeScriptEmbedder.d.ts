/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
declare module "ns:native/ios/NativeScriptEmbedder" {
import type * as interop from "ns:interop";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UIViewController, UIWindowScene } from "ns:native/ios/UIKit";

export class NativeScriptEmbedder extends NSObject {

	static boot(): void;

	static setup(): void;

	static sharedInstance(): NativeScriptEmbedder;

	readonly delegate: NativeScriptEmbedderDelegate;

	readonly windowScene: UIWindowScene;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NativeScriptEmbedder.Initializers>);

	setDelegate(aDelegate: NativeScriptEmbedderDelegate): void;

	setWindowScene(windowScene: UIWindowScene): void;
}

export namespace NativeScriptEmbedder {
	/** The initializer token objects NativeScriptEmbedder answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface NativeScriptEmbedderDelegate {

	presentNativeScriptApp(vc: UIViewController): any;
}
export var NativeScriptEmbedderDelegate: {

	prototype: NativeScriptEmbedderDelegate;
};
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/NativeScriptEmbedder": typeof import("ns:native/ios/NativeScriptEmbedder");
	}
}

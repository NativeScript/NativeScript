/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!IdentityLookup.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/IdentityLookupUI" {
import type * as interop from "ns:interop";
import { NSBundle, NSCoder, NSExtensionContext } from "ns:native/ios/Foundation";
import { ILClassificationRequest, ILClassificationResponse } from "ns:native/ios/IdentityLookup";
import { UIViewController } from "ns:native/ios/UIKit";
export * from "ns:native/ios/IdentityLookup";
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
export class ILClassificationUIExtensionContext extends NSExtensionContext {

	readyForClassificationResponse: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ILClassificationUIExtensionContext.Initializers>);
}

export namespace ILClassificationUIExtensionContext {
	/** The initializer token objects ILClassificationUIExtensionContext answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.0
 */
export class ILClassificationUIExtensionViewController extends UIViewController {

	readonly extensionContext: ILClassificationUIExtensionContext;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, ILClassificationUIExtensionViewController.Initializers>);

	classificationResponseForRequest(request: ILClassificationRequest): ILClassificationResponse;

	prepareForClassificationRequest(request: ILClassificationRequest): void;
}

export namespace ILClassificationUIExtensionViewController {
	/** The initializer token objects ILClassificationUIExtensionViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/IdentityLookupUI": typeof import("ns:native/ios/IdentityLookupUI");
	}
}

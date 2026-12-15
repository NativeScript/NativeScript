/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/FileProviderUI" {
import type * as interop from "ns:interop";
import { NSArray, NSBundle, NSCoder, NSError, NSExtensionContext } from "ns:native/ios/Foundation";
import { UIViewController } from "ns:native/ios/UIKit";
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
 * @since 11.0
 */
export class FPUIActionExtensionContext extends NSExtensionContext {

	readonly domainIdentifier: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, FPUIActionExtensionContext.Initializers>);

	completeRequest(): void;
}

export namespace FPUIActionExtensionContext {
	/** The initializer token objects FPUIActionExtensionContext answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class FPUIActionExtensionViewController extends UIViewController {

	readonly extensionContext: FPUIActionExtensionContext;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, FPUIActionExtensionViewController.Initializers>);

	prepareForActionWithIdentifierItemIdentifiers(actionIdentifier: string, itemIdentifiers: NSArray<string> | string[]): void;

	prepareForError(error: NSError): void;
}

export namespace FPUIActionExtensionViewController {
	/** The initializer token objects FPUIActionExtensionViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 11.0
 */
export var FPUIErrorDomain: string;

/**
 * @since 11.0
 */
export const enum FPUIExtensionErrorCode {

	UserCancelled = 0,

	Failed = 1
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/FileProviderUI": typeof import("ns:native/ios/FileProviderUI");
	}
}

/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/SecurityUI" {
import type * as interop from "ns:interop";
import { NSURL } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UIViewController } from "ns:native/ios/UIKit";
export * from "ns:native/ios/Foundation";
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
 * @since 18.4
 */
export class SFCertificatePresentation extends NSObject {

	helpURL: NSURL | null;

	message: string | null;

	title: string | null;

	readonly trust: any;

	constructor(o: { trust: any; });

	constructor(args: interop.Args<{}, SFCertificatePresentation.Initializers>);

	dismissSheet(): void;

	initWithTrust(trust: any): this;

	presentSheetInViewControllerDismissHandler(viewController: UIViewController, dismissHandler: () => void | null): void;
}

export namespace SFCertificatePresentation {
	/** The initializer token objects SFCertificatePresentation answers to, for [interop.initializer.args]. */
	type Initializers = { trust: any; };
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/SecurityUI": typeof import("ns:native/ios/SecurityUI");
	}
}

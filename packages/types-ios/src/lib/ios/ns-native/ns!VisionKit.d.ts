/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/VisionKit" {
import type * as interop from "ns:interop";
import { NSError } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIImage, UIViewController } from "ns:native/ios/UIKit";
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
 * @since 13.0
 */
export class VNDocumentCameraScan extends NSObject {

	readonly pageCount: number;

	readonly title: string;

	imageOfPageAtIndex(index: number): UIImage;
}

export namespace VNDocumentCameraScan {
	/** The initializer token objects VNDocumentCameraScan answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class VNDocumentCameraViewController extends UIViewController {

	delegate: VNDocumentCameraViewControllerDelegate | null;

	static readonly supported: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, VNDocumentCameraViewController.Initializers>);
}

export namespace VNDocumentCameraViewController {
	/** The initializer token objects VNDocumentCameraViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export interface VNDocumentCameraViewControllerDelegate extends NSObjectProtocol {

	documentCameraViewControllerDidCancel?(controller: VNDocumentCameraViewController): void;

	documentCameraViewControllerDidFailWithError?(controller: VNDocumentCameraViewController, error: NSError): void;

	documentCameraViewControllerDidFinishWithScan?(controller: VNDocumentCameraViewController, scan: VNDocumentCameraScan): void;
}
export var VNDocumentCameraViewControllerDelegate: {

	prototype: VNDocumentCameraViewControllerDelegate;
};
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/VisionKit": typeof import("ns:native/ios/VisionKit");
	}
}

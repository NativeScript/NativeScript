/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
declare module "ns:native/ios/TNSWidgets" {
import type * as interop from "ns:interop";
import { CGRect } from "ns:native/ios/CoreFoundation";
import { NSArray, NSCoder } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UIEdgeInsets, UILabel, UITraitCollection } from "ns:native/ios/UIKit";

export class TNSLabel extends UILabel {

	static appearance(): TNSLabel; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): TNSLabel; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): TNSLabel; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): TNSLabel; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): TNSLabel; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): TNSLabel; // inherited from UIAppearance

	borderThickness: UIEdgeInsets;

	padding: UIEdgeInsets;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, TNSLabel.Initializers>);
}

export namespace TNSLabel {
	/** The initializer token objects TNSLabel answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

export var TNSWidgetsVersionNumber: number;

export var TNSWidgetsVersionString: interop.Reference<number>;

export function __nslog(message: string): void;

export function __tns_uptime(): number;
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";

export interface NSData {

	writeToFileAtomicallyCompletion(path: string, atomically: boolean, callback: () => void): void;
}

export namespace NSData {

	function dataWithContentsOfFileCompletion(path: string, callback: (p1: NSData) => void): void;
}

export interface NSFileHandle {

	appendDataCompletion(data: NSData, callback: (p1: NSError) => void): void;
}

export namespace NSFileHandle {

	function fileHandleWithDataCompletion(path: string, data: NSData, callback: (p1: NSFileHandle, p2: NSError) => void): void;
}

export interface NSString {

	writeToFileAtomicallyEncodingCompletion(path: string, atomically: boolean, enc: number, callback: (p1: NSError) => void): void;
}

export namespace NSString {

	function stringWithContentsOfFileEncodingCompletion(path: string, enc: number, callback: (p1: string, p2: NSError) => void): void;
}
}

declare module "ns:native/ios/UIKit" {
import type * as interop from "ns:interop";
import { NSData } from "ns:native/ios/Foundation";

export namespace UIImage {

	function tns_decodeImageWidthContentsOfFileCompletion(file: string, callback: (p1: UIImage) => void): void;

	function tns_decodeImageWithDataCompletion(data: NSData, callback: (p1: UIImage) => void): void;

	function tns_safeDecodeImageNamedCompletion(name: string, callback: (p1: UIImage) => void): void;

	function tns_safeImageNamed(name: string): UIImage;
}

export interface UIView {

	passThroughParent(): boolean;

	setPassThroughParent(passThroughParent: boolean): void;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/TNSWidgets": typeof import("ns:native/ios/TNSWidgets");
	}
}

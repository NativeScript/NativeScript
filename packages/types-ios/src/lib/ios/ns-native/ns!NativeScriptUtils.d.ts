/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
declare module "ns:native/ios/NativeScriptUtils" {
import type * as interop from "ns:interop";
import { NSData, NSDictionary, NSMutableAttributedString } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { UIColor, UIFont, UIFontDescriptorSymbolicTraits, UIImage } from "ns:native/ios/UIKit";

export class NativeScriptUtils extends NSObject {

	static createMutableStringForSpanFontColorBackgroundColorTextDecorationBaselineOffset(text: string, font: UIFont, color: UIColor, backgroundColor: UIColor, textDecoration: string, baselineOffset: number): NSMutableAttributedString;

	static createMutableStringWithDetails(details: NSDictionary<any, any>): NSMutableAttributedString;

	static createUIFont(font: NSDictionary<any, any>): UIFont;

	static getImageDataFormatQuality(image: UIImage, format: string, quality: number): NSData;

	static getSystemFontWeightItalicSymbolicTraits(size: number, weight: number, italic: boolean, symbolicTraits: UIFontDescriptorSymbolicTraits): UIFont;

	static scaleImageWidthHeightScaleFactor(image: UIImage, width: number, height: number, scaleFactor: number): UIImage;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NativeScriptUtils.Initializers>);
}

export namespace NativeScriptUtils {
	/** The initializer token objects NativeScriptUtils answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/NativeScriptUtils": typeof import("ns:native/ios/NativeScriptUtils");
	}
}

/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />

declare module "ns:native/ios/UIKit" {
import type * as interop from "ns:interop";
import { NSDictionary } from "ns:native/ios/Foundation";

export interface UIView {

	nativeScriptSetFormattedTextDecorationAndTransformLetterSpacingLineHeight(details: NSDictionary<any, any>, letterSpacing: number, lineHeight: number): void;

	nativeScriptSetFormattedTextStrokeColor(width: number, color: UIColor): void;

	nativeScriptSetTextDecorationAndTransformTextDecorationLetterSpacingLineHeight(text: string, textDecoration: string, letterSpacing: number, lineHeight: number): void;
}
}

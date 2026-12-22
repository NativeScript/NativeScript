/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CoreGraphics" {
import type * as interop from "ns:interop";
import { CGAffineTransform, CGAffineTransformComponents, CGPoint, CGRect, CGRectEdge, CGSize, CGVector } from "ns:native/ios/CoreFoundation";
import { NSArray, NSData, NSDictionary, NSError, NSURL } from "ns:native/ios/Foundation";
export * from "ns:native/ios/CoreFoundation";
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
 * @since 2.0
 */
export function CGAffineTransformConcat(t1: CGAffineTransform, t2: CGAffineTransform): CGAffineTransform;

/**
 * @since 16.0
 */
export function CGAffineTransformDecompose(transform: CGAffineTransform): CGAffineTransformComponents;

/**
 * @since 2.0
 */
export function CGAffineTransformEqualToTransform(t1: CGAffineTransform, t2: CGAffineTransform): boolean;

/**
 * @since 2.0
 */
export var CGAffineTransformIdentity: CGAffineTransform;

/**
 * @since 2.0
 */
export function CGAffineTransformInvert(t: CGAffineTransform): CGAffineTransform;

/**
 * @since 2.0
 */
export function CGAffineTransformIsIdentity(t: CGAffineTransform): boolean;

/**
 * @since 2.0
 */
export function CGAffineTransformMake(a: number, b: number, c: number, d: number, tx: number, ty: number): CGAffineTransform;

/**
 * @since 2.0
 */
export function CGAffineTransformMakeRotation(angle: number): CGAffineTransform;

/**
 * @since 2.0
 */
export function CGAffineTransformMakeScale(sx: number, sy: number): CGAffineTransform;

/**
 * @since 2.0
 */
export function CGAffineTransformMakeTranslation(tx: number, ty: number): CGAffineTransform;

/**
 * @since 16.0
 */
export function CGAffineTransformMakeWithComponents(components: CGAffineTransformComponents): CGAffineTransform;

/**
 * @since 2.0
 */
export function CGAffineTransformRotate(t: CGAffineTransform, angle: number): CGAffineTransform;

/**
 * @since 2.0
 */
export function CGAffineTransformScale(t: CGAffineTransform, sx: number, sy: number): CGAffineTransform;

/**
 * @since 2.0
 */
export function CGAffineTransformTranslate(t: CGAffineTransform, tx: number, ty: number): CGAffineTransform;

/**
 * @since 2.0
 */
export function CGBitmapContextCreate(data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, width: number, height: number, bitsPerComponent: number, bytesPerRow: number, space: any | null, bitmapInfo: CGBitmapInfo): any | null;

/**
 * @since 26.0
 */
export function CGBitmapContextCreateAdaptive(width: number, height: number, auxiliaryInfo: NSDictionary<any, any> | null, onResolve: (p1: interop.Pointer | interop.Reference<CGContentInfo> | null, p2: interop.Pointer | interop.Reference<CGBitmapParameters> | null) => boolean | null, onAllocate: (p1: interop.Pointer | interop.Reference<CGContentInfo> | null, p2: interop.Pointer | interop.Reference<CGBitmapParameters> | null) => any | null | null, onFree: (p1: any, p2: interop.Pointer | interop.Reference<CGContentInfo> | null, p3: interop.Pointer | interop.Reference<CGBitmapParameters> | null) => void | null, onError: (p1: NSError, p2: interop.Pointer | interop.Reference<CGContentInfo> | null, p3: interop.Pointer | interop.Reference<CGBitmapParameters> | null) => void | null): any | null;

/**
 * @since 2.0
 */
export function CGBitmapContextCreateImage(context: any | null): any | null;

/**
 * @since 4.0
 */
export function CGBitmapContextCreateWithData(data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, width: number, height: number, bitsPerComponent: number, bytesPerRow: number, space: any | null, bitmapInfo: CGBitmapInfo, releaseCallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void> | null, releaseInfo: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 2.0
 */
export function CGBitmapContextGetAlphaInfo(context: any | null): CGImageAlphaInfo;

/**
 * @since 2.0
 */
export function CGBitmapContextGetBitmapInfo(context: any | null): CGBitmapInfo;

/**
 * @since 2.0
 */
export function CGBitmapContextGetBitsPerComponent(context: any | null): number;

/**
 * @since 2.0
 */
export function CGBitmapContextGetBitsPerPixel(context: any | null): number;

/**
 * @since 2.0
 */
export function CGBitmapContextGetBytesPerRow(context: any | null): number;

/**
 * @since 2.0
 */
export function CGBitmapContextGetColorSpace(context: any | null): any | null;

/**
 * @since 2.0
 */
export function CGBitmapContextGetData(context: any | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CGBitmapContextGetHeight(context: any | null): number;

/**
 * @since 2.0
 */
export function CGBitmapContextGetWidth(context: any | null): number;

/**
 * @since 2.0
 */
export const enum CGBitmapInfo {

	kCGBitmapAlphaInfoMask = 31,

	kCGBitmapComponentInfoMask = 3840,

	kCGBitmapByteOrderInfoMask = 28672,

	kCGBitmapPixelFormatInfoMask = 983040,

	kCGBitmapFloatInfoMask = 3840,

	kCGBitmapByteOrderMask = 28672,

	kCGBitmapFloatComponents = 256,

	kCGBitmapByteOrderDefault = 0,

	kCGBitmapByteOrder16Little = 4096,

	kCGBitmapByteOrder32Little = 8192,

	kCGBitmapByteOrder16Big = 12288,

	kCGBitmapByteOrder32Big = 16384
}

export const enum CGBitmapLayout {

	kCGBitmapLayoutAlphaOnly = 0,

	kCGBitmapLayoutGray = 1,

	kCGBitmapLayoutGrayAlpha = 2,

	kCGBitmapLayoutRGBA = 3,

	kCGBitmapLayoutARGB = 4,

	kCGBitmapLayoutRGBX = 5,

	kCGBitmapLayoutXRGB = 6,

	kCGBitmapLayoutBGRA = 7,

	kCGBitmapLayoutBGRX = 8,

	kCGBitmapLayoutABGR = 9,

	kCGBitmapLayoutXBGR = 10,

	kCGBitmapLayoutCMYK = 11
}

export interface CGBitmapParameters {
	width: number;
	height: number;
	bytesPerPixel: number;
	alignedBytesPerRow: number;
	component: CGComponent;
	layout: CGBitmapLayout;
	format: CGImagePixelFormatInfo;
	colorSpace: any;
	hasPremultipliedAlpha: boolean;
	byteOrder: number;
	edrTargetHeadroom: number;
}
export var CGBitmapParameters: interop.StructType<CGBitmapParameters>;

export const enum CGBlendMode {

	kCGBlendModeNormal = 0,

	kCGBlendModeMultiply = 1,

	kCGBlendModeScreen = 2,

	kCGBlendModeOverlay = 3,

	kCGBlendModeDarken = 4,

	kCGBlendModeLighten = 5,

	kCGBlendModeColorDodge = 6,

	kCGBlendModeColorBurn = 7,

	kCGBlendModeSoftLight = 8,

	kCGBlendModeHardLight = 9,

	kCGBlendModeDifference = 10,

	kCGBlendModeExclusion = 11,

	kCGBlendModeHue = 12,

	kCGBlendModeSaturation = 13,

	kCGBlendModeColor = 14,

	kCGBlendModeLuminosity = 15,

	kCGBlendModeClear = 16,

	kCGBlendModeCopy = 17,

	kCGBlendModeSourceIn = 18,

	kCGBlendModeSourceOut = 19,

	kCGBlendModeSourceAtop = 20,

	kCGBlendModeDestinationOver = 21,

	kCGBlendModeDestinationIn = 22,

	kCGBlendModeDestinationOut = 23,

	kCGBlendModeDestinationAtop = 24,

	kCGBlendModeXOR = 25,

	kCGBlendModePlusDarker = 26,

	kCGBlendModePlusLighter = 27
}

export interface CGColorBufferFormat {
	version: number;
	bitmapInfo: CGBitmapInfo;
	bitsPerComponent: number;
	bitsPerPixel: number;
	bytesPerRow: number;
}
export var CGColorBufferFormat: interop.StructType<CGColorBufferFormat>;

/**
 * @since 18.0
 */
export function CGColorConversionInfoConvertData(info: any, width: number, height: number, dst_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, dst_format: CGColorBufferFormat, src_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, src_format: CGColorBufferFormat, options: NSDictionary<any, any> | null): boolean;

/**
 * @since 10.0
 */
export function CGColorConversionInfoCreate(src: any | null, dst: any | null): any | null;

/**
 * @since 18.0
 */
export function CGColorConversionInfoCreateForToneMapping(source: any, source_headroom: number, target: any, target_headroom: number, method: CGToneMapping, options: NSDictionary<any, any> | null, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 13
 */
export function CGColorConversionInfoCreateWithOptions(src: any, dst: any, options: NSDictionary<any, any> | null): any | null;

export function CGColorConversionInfoGetTypeID(): number;

export const enum CGColorConversionInfoTransformType {

	kCGColorConversionTransformFromSpace = 0,

	kCGColorConversionTransformToSpace = 1,

	kCGColorConversionTransformApplySpace = 2
}

/**
 * @since 2.0
 */
export function CGColorCreate(space: any | null, components: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 2.0
 */
export function CGColorCreateCopy(color: any | null): any | null;

/**
 * @since 9.0
 */
export function CGColorCreateCopyByMatchingToColorSpace(p1: any | null, intent: CGColorRenderingIntent, color: any | null, options: NSDictionary<any, any> | null): any | null;

/**
 * @since 2.0
 */
export function CGColorCreateCopyWithAlpha(color: any | null, alpha: number): any | null;

/**
 * @since 13.0
 */
export function CGColorCreateGenericCMYK(cyan: number, magenta: number, yellow: number, black: number, alpha: number): any;

/**
 * @since 13.0
 */
export function CGColorCreateGenericGray(gray: number, alpha: number): any;

/**
 * @since 13.0
 */
export function CGColorCreateGenericGrayGamma2_2(gray: number, alpha: number): any;

/**
 * @since 13.0
 */
export function CGColorCreateGenericRGB(red: number, green: number, blue: number, alpha: number): any;

/**
 * @since 13.0
 */
export function CGColorCreateSRGB(red: number, green: number, blue: number, alpha: number): any;

/**
 * @since 26.0
 */
export function CGColorCreateWithContentHeadroom(headroom: number, space: any | null, red: number, green: number, blue: number, alpha: number): any | null;

/**
 * @since 2.0
 */
export function CGColorCreateWithPattern(space: any | null, pattern: any | null, components: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): any | null;

export interface CGColorDataFormat {
	version: number;
	colorspace_info: any;
	bitmap_info: CGBitmapInfo;
	bits_per_component: number;
	bytes_per_row: number;
	intent: CGColorRenderingIntent;
	decode: interop.Pointer | interop.Reference<number> | null;
}
export var CGColorDataFormat: interop.StructType<CGColorDataFormat>;

/**
 * @since 2.0
 */
export function CGColorEqualToColor(color1: any | null, color2: any | null): boolean;

/**
 * @since 2.0
 */
export function CGColorGetAlpha(color: any | null): number;

/**
 * @since 2.0
 */
export function CGColorGetColorSpace(color: any | null): any | null;

/**
 * @since 2.0
 */
export function CGColorGetComponents(color: any | null): interop.Pointer | interop.Reference<number> | null;

/**
 * @since 14.0
 */
export function CGColorGetConstantColor(colorName: string | null): any | null;

/**
 * @since 26.0
 */
export function CGColorGetContentHeadroom(color: any | null): number;

/**
 * @since 2.0
 */
export function CGColorGetNumberOfComponents(color: any | null): number;

/**
 * @since 2.0
 */
export function CGColorGetPattern(color: any | null): any | null;

/**
 * @since 2.0
 */
export function CGColorGetTypeID(): number;

export const enum CGColorModel {

	kCGColorModelNoColorant = 0,

	kCGColorModelGray = 1,

	kCGColorModelRGB = 2,

	kCGColorModelCMYK = 4,

	kCGColorModelLab = 8,

	kCGColorModelDeviceN = 16
}

/**
 * @since 2.0
 */
export function CGColorRelease(color: any | null): void;

export const enum CGColorRenderingIntent {

	kCGRenderingIntentDefault = 0,

	kCGRenderingIntentAbsoluteColorimetric = 1,

	kCGRenderingIntentRelativeColorimetric = 2,

	kCGRenderingIntentPerceptual = 3,

	kCGRenderingIntentSaturation = 4
}

/**
 * @since 2.0
 */
export function CGColorRetain(color: any | null): any | null;

/**
 * @since 18.0
 */
export function CGColorSpaceCopyBaseColorSpace(space: any): any;

/**
 * @since 10.0
 */
export function CGColorSpaceCopyICCData(space: any | null): NSData | null;

/**
 * @since 2.0
 * @deprecated 11.0
 */
export function CGColorSpaceCopyICCProfile(space: any | null): NSData | null;

/**
 * @since 10.0
 */
export function CGColorSpaceCopyName(space: any | null): string | null;

/**
 * @since 10.0
 */
export function CGColorSpaceCopyPropertyList(space: any): any | null;

/**
 * @since 2.0
 */
export function CGColorSpaceCreateCalibratedGray(whitePoint: interop.Reference<number>, blackPoint: interop.Reference<number> | null, gamma: number): any | null;

/**
 * @since 2.0
 */
export function CGColorSpaceCreateCalibratedRGB(whitePoint: interop.Reference<number>, blackPoint: interop.Reference<number> | null, gamma: interop.Reference<number> | null, matrix: interop.Reference<number> | null): any | null;

/**
 * @since 16.0
 */
export function CGColorSpaceCreateCopyWithStandardRange(space: any | null): any;

/**
 * @since 2.0
 */
export function CGColorSpaceCreateDeviceCMYK(): any | null;

/**
 * @since 2.0
 */
export function CGColorSpaceCreateDeviceGray(): any | null;

/**
 * @since 2.0
 */
export function CGColorSpaceCreateDeviceRGB(): any | null;

/**
 * @since 14.0
 */
export function CGColorSpaceCreateExtended(space: any | null): any | null;

/**
 * @since 14.0
 */
export function CGColorSpaceCreateExtendedLinearized(space: any | null): any | null;

/**
 * @since 2.0
 */
export function CGColorSpaceCreateICCBased(nComponents: number, range: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, profile: any | null, alternate: any | null): any | null;

/**
 * @since 2.0
 */
export function CGColorSpaceCreateIndexed(baseSpace: any | null, lastIndex: number, colorTable: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): any | null;

/**
 * @since 2.0
 */
export function CGColorSpaceCreateLab(whitePoint: interop.Reference<number>, blackPoint: interop.Reference<number> | null, range: interop.Reference<number> | null): any | null;

/**
 * @since 14.0
 */
export function CGColorSpaceCreateLinearized(space: any | null): any | null;

/**
 * @since 2.0
 */
export function CGColorSpaceCreatePattern(baseSpace: any | null): any | null;

/**
 * @since 15.0
 */
export function CGColorSpaceCreateWithColorSyncProfile(p1: any | null, options: NSDictionary<any, any> | null): any | null;

/**
 * @since 10.0
 */
export function CGColorSpaceCreateWithICCData(data: any | null): any | null;

/**
 * @since 2.0
 * @deprecated 11.0
 */
export function CGColorSpaceCreateWithICCProfile(data: NSData | null): any | null;

/**
 * @since 2.0
 */
export function CGColorSpaceCreateWithName(name: string | null): any | null;

/**
 * @since 9.0
 * @deprecated 15.0
 */
export function CGColorSpaceCreateWithPlatformColorSpace(ref: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 10.0
 */
export function CGColorSpaceCreateWithPropertyList(plist: any): any | null;

/**
 * @since 2.0
 */
export function CGColorSpaceGetBaseColorSpace(space: any | null): any | null;

/**
 * @since 2.0
 */
export function CGColorSpaceGetColorTable(space: any | null, table: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): void;

/**
 * @since 2.0
 */
export function CGColorSpaceGetColorTableCount(space: any | null): number;

/**
 * @since 2.0
 */
export function CGColorSpaceGetModel(space: any | null): CGColorSpaceModel;

/**
 * @since 11.0
 */
export function CGColorSpaceGetName(space: any | null): string | null;

/**
 * @since 2.0
 */
export function CGColorSpaceGetNumberOfComponents(space: any | null): number;

/**
 * @since 2.0
 */
export function CGColorSpaceGetTypeID(): number;

/**
 * @since 13.0
 */
export function CGColorSpaceIsHDR(p1: any): boolean;

/**
 * @since 15.0
 */
export function CGColorSpaceIsHLGBased(s: any): boolean;

/**
 * @since 15.0
 */
export function CGColorSpaceIsPQBased(s: any): boolean;

/**
 * @since 10.0
 */
export function CGColorSpaceIsWideGamutRGB(p1: any): boolean;

export const enum CGColorSpaceModel {

	kCGColorSpaceModelUnknown = -1,

	kCGColorSpaceModelMonochrome = 0,

	kCGColorSpaceModelRGB = 1,

	kCGColorSpaceModelCMYK = 2,

	kCGColorSpaceModelLab = 3,

	kCGColorSpaceModelDeviceN = 4,

	kCGColorSpaceModelIndexed = 5,

	kCGColorSpaceModelPattern = 6,

	kCGColorSpaceModelXYZ = 7
}

/**
 * @since 2.0
 */
export function CGColorSpaceRelease(space: any | null): void;

/**
 * @since 2.0
 */
export function CGColorSpaceRetain(space: any | null): any | null;

/**
 * @since 10.0
 */
export function CGColorSpaceSupportsOutput(space: any | null): boolean;

/**
 * @since 10.0
 */
export function CGColorSpaceUsesExtendedRange(space: any | null): boolean;

/**
 * @since 14.0
 */
export function CGColorSpaceUsesITUR_2100TF(p1: any): boolean;

export const enum CGComponent {

	kCGComponentUnknown = 0,

	kCGComponentInteger8Bit = 1,

	kCGComponentInteger10Bit = 6,

	kCGComponentInteger16Bit = 2,

	kCGComponentInteger32Bit = 3,

	kCGComponentFloat16Bit = 5,

	kCGComponentFloat32Bit = 4
}

export interface CGContentInfo {
	deepestImageComponent: CGComponent;
	contentColorModels: CGColorModel;
	hasWideGamut: boolean;
	hasTransparency: boolean;
	largestContentHeadroom: number;
}
export var CGContentInfo: interop.StructType<CGContentInfo>;

export interface CGContentToneMappingInfo {
	method: CGToneMapping;
	options: NSDictionary<any, any> | null;
}
export var CGContentToneMappingInfo: interop.StructType<CGContentToneMappingInfo>;

/**
 * @since 2.0
 */
export function CGContextAddArc(c: any | null, x: number, y: number, radius: number, startAngle: number, endAngle: number, clockwise: number): void;

/**
 * @since 2.0
 */
export function CGContextAddArcToPoint(c: any | null, x1: number, y1: number, x2: number, y2: number, radius: number): void;

/**
 * @since 2.0
 */
export function CGContextAddCurveToPoint(c: any | null, cp1x: number, cp1y: number, cp2x: number, cp2y: number, x: number, y: number): void;

/**
 * @since 2.0
 */
export function CGContextAddEllipseInRect(c: any | null, rect: CGRect): void;

/**
 * @since 2.0
 */
export function CGContextAddLineToPoint(c: any | null, x: number, y: number): void;

/**
 * @since 2.0
 */
export function CGContextAddLines(c: any | null, points: interop.Pointer | interop.Reference<CGPoint> | ArrayBufferLike | ArrayBufferView | null, count: number): void;

/**
 * @since 2.0
 */
export function CGContextAddPath(c: any | null, path: any | null): void;

/**
 * @since 2.0
 */
export function CGContextAddQuadCurveToPoint(c: any | null, cpx: number, cpy: number, x: number, y: number): void;

/**
 * @since 2.0
 */
export function CGContextAddRect(c: any | null, rect: CGRect): void;

/**
 * @since 2.0
 */
export function CGContextAddRects(c: any | null, rects: interop.Pointer | interop.Reference<CGRect> | ArrayBufferLike | ArrayBufferView | null, count: number): void;

/**
 * @since 2.0
 */
export function CGContextBeginPage(c: any | null, mediaBox: interop.Pointer | interop.Reference<CGRect> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 */
export function CGContextBeginPath(c: any | null): void;

/**
 * @since 2.0
 */
export function CGContextBeginTransparencyLayer(c: any | null, auxiliaryInfo: NSDictionary<any, any> | null): void;

/**
 * @since 2.0
 */
export function CGContextBeginTransparencyLayerWithRect(c: any | null, rect: CGRect, auxInfo: NSDictionary<any, any> | null): void;

/**
 * @since 2.0
 */
export function CGContextClearRect(c: any | null, rect: CGRect): void;

/**
 * @since 2.0
 */
export function CGContextClip(c: any | null): void;

/**
 * @since 2.0
 */
export function CGContextClipToMask(c: any | null, rect: CGRect, mask: any | null): void;

/**
 * @since 2.0
 */
export function CGContextClipToRect(c: any | null, rect: CGRect): void;

/**
 * @since 2.0
 */
export function CGContextClipToRects(c: any | null, rects: interop.Pointer | interop.Reference<CGRect> | ArrayBufferLike | ArrayBufferView, count: number): void;

/**
 * @since 2.0
 */
export function CGContextClosePath(c: any | null): void;

/**
 * @since 2.0
 */
export function CGContextConcatCTM(c: any | null, transform: CGAffineTransform): void;

/**
 * @since 2.0
 */
export function CGContextConvertPointToDeviceSpace(c: any | null, point: CGPoint): CGPoint;

/**
 * @since 2.0
 */
export function CGContextConvertPointToUserSpace(c: any | null, point: CGPoint): CGPoint;

/**
 * @since 2.0
 */
export function CGContextConvertRectToDeviceSpace(c: any | null, rect: CGRect): CGRect;

/**
 * @since 2.0
 */
export function CGContextConvertRectToUserSpace(c: any | null, rect: CGRect): CGRect;

/**
 * @since 2.0
 */
export function CGContextConvertSizeToDeviceSpace(c: any | null, size: CGSize): CGSize;

/**
 * @since 2.0
 */
export function CGContextConvertSizeToUserSpace(c: any | null, size: CGSize): CGSize;

/**
 * @since 2.0
 */
export function CGContextCopyPath(c: any | null): any | null;

/**
 * @since 17.0
 */
export function CGContextDrawConicGradient(c: any, gradient: any | null, center: CGPoint, angle: number): void;

/**
 * @since 2.0
 */
export function CGContextDrawImage(c: any | null, rect: CGRect, image: any | null): void;

/**
 * @since 18.0
 */
export function CGContextDrawImageApplyingToneMapping(c: any, r: CGRect, image: any, method: CGToneMapping, options: NSDictionary<any, any> | null): boolean;

/**
 * @since 2.0
 */
export function CGContextDrawLayerAtPoint(context: any | null, point: CGPoint, layer: any | null): void;

/**
 * @since 2.0
 */
export function CGContextDrawLayerInRect(context: any | null, rect: CGRect, layer: any | null): void;

/**
 * @since 2.0
 */
export function CGContextDrawLinearGradient(c: any | null, gradient: any | null, startPoint: CGPoint, endPoint: CGPoint, options: CGGradientDrawingOptions): void;

/**
 * @since 2.0
 */
export function CGContextDrawPDFPage(c: any | null, page: any | null): void;

/**
 * @since 2.0
 */
export function CGContextDrawPath(c: any | null, mode: CGPathDrawingMode): void;

/**
 * @since 2.0
 */
export function CGContextDrawRadialGradient(c: any | null, gradient: any | null, startCenter: CGPoint, startRadius: number, endCenter: CGPoint, endRadius: number, options: CGGradientDrawingOptions): void;

/**
 * @since 2.0
 */
export function CGContextDrawShading(c: any | null, shading: any | null): void;

/**
 * @since 2.0
 */
export function CGContextDrawTiledImage(c: any | null, rect: CGRect, image: any | null): void;

/**
 * @since 2.0
 */
export function CGContextEOClip(c: any | null): void;

/**
 * @since 2.0
 */
export function CGContextEOFillPath(c: any | null): void;

/**
 * @since 2.0
 */
export function CGContextEndPage(c: any | null): void;

/**
 * @since 2.0
 */
export function CGContextEndTransparencyLayer(c: any | null): void;

/**
 * @since 2.0
 */
export function CGContextFillEllipseInRect(c: any | null, rect: CGRect): void;

/**
 * @since 2.0
 */
export function CGContextFillPath(c: any | null): void;

/**
 * @since 2.0
 */
export function CGContextFillRect(c: any | null, rect: CGRect): void;

/**
 * @since 2.0
 */
export function CGContextFillRects(c: any | null, rects: interop.Pointer | interop.Reference<CGRect> | ArrayBufferLike | ArrayBufferView | null, count: number): void;

/**
 * @since 2.0
 */
export function CGContextFlush(c: any | null): void;

/**
 * @since 2.0
 */
export function CGContextGetCTM(c: any | null): CGAffineTransform;

/**
 * @since 2.0
 */
export function CGContextGetClipBoundingBox(c: any | null): CGRect;

/**
 * @since 26.0
 */
export function CGContextGetContentToneMappingInfo(c: any): CGContentToneMappingInfo;

/**
 * @since 18.0
 */
export function CGContextGetEDRTargetHeadroom(c: any): number;

/**
 * @since 2.0
 */
export function CGContextGetInterpolationQuality(c: any | null): CGInterpolationQuality;

/**
 * @since 2.0
 */
export function CGContextGetPathBoundingBox(c: any | null): CGRect;

/**
 * @since 2.0
 */
export function CGContextGetPathCurrentPoint(c: any | null): CGPoint;

/**
 * @since 2.0
 */
export function CGContextGetTextMatrix(c: any | null): CGAffineTransform;

/**
 * @since 2.0
 */
export function CGContextGetTextPosition(c: any | null): CGPoint;

/**
 * @since 2.0
 */
export function CGContextGetTypeID(): number;

/**
 * @since 2.0
 */
export function CGContextGetUserSpaceToDeviceSpaceTransform(c: any | null): CGAffineTransform;

/**
 * @since 2.0
 */
export function CGContextIsPathEmpty(c: any | null): boolean;

/**
 * @since 2.0
 */
export function CGContextMoveToPoint(c: any | null, x: number, y: number): void;

/**
 * @since 2.0
 */
export function CGContextPathContainsPoint(c: any | null, point: CGPoint, mode: CGPathDrawingMode): boolean;

/**
 * @since 2.0
 */
export function CGContextRelease(c: any | null): void;

/**
 * @since 2.0
 */
export function CGContextReplacePathWithStrokedPath(c: any | null): void;

export function CGContextResetClip(c: any): void;

/**
 * @since 2.0
 */
export function CGContextRestoreGState(c: any | null): void;

/**
 * @since 2.0
 */
export function CGContextRetain(c: any | null): any | null;

/**
 * @since 2.0
 */
export function CGContextRotateCTM(c: any | null, angle: number): void;

/**
 * @since 2.0
 */
export function CGContextSaveGState(c: any | null): void;

/**
 * @since 2.0
 */
export function CGContextScaleCTM(c: any | null, sx: number, sy: number): void;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function CGContextSelectFont(c: any | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, size: number, textEncoding: CGTextEncoding): void;

/**
 * @since 2.0
 */
export function CGContextSetAllowsAntialiasing(c: any | null, allowsAntialiasing: boolean): void;

/**
 * @since 2.0
 */
export function CGContextSetAllowsFontSmoothing(c: any | null, allowsFontSmoothing: boolean): void;

/**
 * @since 2.0
 */
export function CGContextSetAllowsFontSubpixelPositioning(c: any | null, allowsFontSubpixelPositioning: boolean): void;

/**
 * @since 2.0
 */
export function CGContextSetAllowsFontSubpixelQuantization(c: any | null, allowsFontSubpixelQuantization: boolean): void;

/**
 * @since 2.0
 */
export function CGContextSetAlpha(c: any | null, alpha: number): void;

/**
 * @since 2.0
 */
export function CGContextSetBlendMode(c: any | null, mode: CGBlendMode): void;

/**
 * @since 2.0
 */
export function CGContextSetCMYKFillColor(c: any | null, cyan: number, magenta: number, yellow: number, black: number, alpha: number): void;

/**
 * @since 2.0
 */
export function CGContextSetCMYKStrokeColor(c: any | null, cyan: number, magenta: number, yellow: number, black: number, alpha: number): void;

/**
 * @since 2.0
 */
export function CGContextSetCharacterSpacing(c: any | null, spacing: number): void;

/**
 * @since 26.0
 */
export function CGContextSetContentToneMappingInfo(c: any, info: CGContentToneMappingInfo): void;

/**
 * @since 18.0
 */
export function CGContextSetEDRTargetHeadroom(c: any, headroom: number): boolean;

/**
 * @since 2.0
 */
export function CGContextSetFillColor(c: any | null, components: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 */
export function CGContextSetFillColorSpace(c: any | null, space: any | null): void;

/**
 * @since 2.0
 */
export function CGContextSetFillColorWithColor(c: any | null, color: any | null): void;

/**
 * @since 2.0
 */
export function CGContextSetFillPattern(c: any | null, pattern: any | null, components: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 */
export function CGContextSetFlatness(c: any | null, flatness: number): void;

/**
 * @since 2.0
 */
export function CGContextSetFont(c: any | null, font: any | null): void;

/**
 * @since 2.0
 */
export function CGContextSetFontSize(c: any | null, size: number): void;

/**
 * @since 2.0
 */
export function CGContextSetGrayFillColor(c: any | null, gray: number, alpha: number): void;

/**
 * @since 2.0
 */
export function CGContextSetGrayStrokeColor(c: any | null, gray: number, alpha: number): void;

/**
 * @since 2.0
 */
export function CGContextSetInterpolationQuality(c: any | null, quality: CGInterpolationQuality): void;

/**
 * @since 2.0
 */
export function CGContextSetLineCap(c: any | null, cap: CGLineCap): void;

/**
 * @since 2.0
 */
export function CGContextSetLineDash(c: any | null, phase: number, lengths: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, count: number): void;

/**
 * @since 2.0
 */
export function CGContextSetLineJoin(c: any | null, join: CGLineJoin): void;

/**
 * @since 2.0
 */
export function CGContextSetLineWidth(c: any | null, width: number): void;

/**
 * @since 2.0
 */
export function CGContextSetMiterLimit(c: any | null, limit: number): void;

/**
 * @since 2.0
 */
export function CGContextSetPatternPhase(c: any | null, phase: CGSize): void;

/**
 * @since 2.0
 */
export function CGContextSetRGBFillColor(c: any | null, red: number, green: number, blue: number, alpha: number): void;

/**
 * @since 2.0
 */
export function CGContextSetRGBStrokeColor(c: any | null, red: number, green: number, blue: number, alpha: number): void;

/**
 * @since 2.0
 */
export function CGContextSetRenderingIntent(c: any | null, intent: CGColorRenderingIntent): void;

/**
 * @since 2.0
 */
export function CGContextSetShadow(c: any | null, offset: CGSize, blur: number): void;

/**
 * @since 2.0
 */
export function CGContextSetShadowWithColor(c: any | null, offset: CGSize, blur: number, color: any | null): void;

/**
 * @since 2.0
 */
export function CGContextSetShouldAntialias(c: any | null, shouldAntialias: boolean): void;

/**
 * @since 2.0
 */
export function CGContextSetShouldSmoothFonts(c: any | null, shouldSmoothFonts: boolean): void;

/**
 * @since 2.0
 */
export function CGContextSetShouldSubpixelPositionFonts(c: any | null, shouldSubpixelPositionFonts: boolean): void;

/**
 * @since 2.0
 */
export function CGContextSetShouldSubpixelQuantizeFonts(c: any | null, shouldSubpixelQuantizeFonts: boolean): void;

/**
 * @since 2.0
 */
export function CGContextSetStrokeColor(c: any | null, components: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 */
export function CGContextSetStrokeColorSpace(c: any | null, space: any | null): void;

/**
 * @since 2.0
 */
export function CGContextSetStrokeColorWithColor(c: any | null, color: any | null): void;

/**
 * @since 2.0
 */
export function CGContextSetStrokePattern(c: any | null, pattern: any | null, components: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 */
export function CGContextSetTextDrawingMode(c: any | null, mode: CGTextDrawingMode): void;

/**
 * @since 2.0
 */
export function CGContextSetTextMatrix(c: any | null, t: CGAffineTransform): void;

/**
 * @since 2.0
 */
export function CGContextSetTextPosition(c: any | null, x: number, y: number): void;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function CGContextShowGlyphs(c: any | null, g: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, count: number): void;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function CGContextShowGlyphsAtPoint(c: any | null, x: number, y: number, glyphs: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, count: number): void;

/**
 * @since 2.0
 */
export function CGContextShowGlyphsAtPositions(c: any | null, glyphs: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, Lpositions: interop.Pointer | interop.Reference<CGPoint> | ArrayBufferLike | ArrayBufferView | null, count: number): void;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function CGContextShowGlyphsWithAdvances(c: any | null, glyphs: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, advances: interop.Pointer | interop.Reference<CGSize> | ArrayBufferLike | ArrayBufferView | null, count: number): void;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function CGContextShowText(c: any | null, string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, length: number): void;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function CGContextShowTextAtPoint(c: any | null, x: number, y: number, string: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, length: number): void;

/**
 * @since 2.0
 */
export function CGContextStrokeEllipseInRect(c: any | null, rect: CGRect): void;

/**
 * @since 2.0
 */
export function CGContextStrokeLineSegments(c: any | null, points: interop.Pointer | interop.Reference<CGPoint> | ArrayBufferLike | ArrayBufferView | null, count: number): void;

/**
 * @since 2.0
 */
export function CGContextStrokePath(c: any | null): void;

/**
 * @since 2.0
 */
export function CGContextStrokeRect(c: any | null, rect: CGRect): void;

/**
 * @since 2.0
 */
export function CGContextStrokeRectWithWidth(c: any | null, rect: CGRect, width: number): void;

/**
 * @since 2.0
 */
export function CGContextSynchronize(c: any | null): void;

/**
 * @since 26.0
 */
export function CGContextSynchronizeAttributes(c: any): void;

/**
 * @since 2.0
 */
export function CGContextTranslateCTM(c: any | null, tx: number, ty: number): void;

export function CGConvertColorDataWithFormat(width: number, height: number, dst_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dst_format: CGColorDataFormat, src_data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, src_format: CGColorDataFormat, options: NSDictionary<any, any>): boolean;

export interface CGDataConsumerCallbacks {
	putBytes: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number> | null;
	releaseConsumer: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void> | null;
}
export var CGDataConsumerCallbacks: interop.StructType<CGDataConsumerCallbacks>;

/**
 * @since 2.0
 */
export function CGDataConsumerCreate(info: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, cbks: interop.Pointer | interop.Reference<CGDataConsumerCallbacks> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 2.0
 */
export function CGDataConsumerCreateWithCFData(data: NSData | null): any | null;

/**
 * @since 2.0
 */
export function CGDataConsumerCreateWithURL(url: NSURL | null): any | null;

/**
 * @since 2.0
 */
export function CGDataConsumerGetTypeID(): number;

/**
 * @since 2.0
 */
export function CGDataConsumerRelease(consumer: any | null): void;

/**
 * @since 2.0
 */
export function CGDataConsumerRetain(consumer: any | null): any | null;

/**
 * @since 2.0
 */
export function CGDataProviderCopyData(provider: any | null): NSData | null;

/**
 * @since 2.0
 */
export function CGDataProviderCreateDirect(info: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, callbacks: interop.Pointer | interop.Reference<CGDataProviderDirectCallbacks> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 2.0
 */
export function CGDataProviderCreateSequential(info: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callbacks: interop.Pointer | interop.Reference<CGDataProviderSequentialCallbacks> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 2.0
 */
export function CGDataProviderCreateWithCFData(data: NSData | null): any | null;

/**
 * @since 2.0
 */
export function CGDataProviderCreateWithData(info: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, releaseData: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => void> | null): any | null;

/**
 * @since 2.0
 */
export function CGDataProviderCreateWithFilename(filename: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): any | null;

/**
 * @since 2.0
 */
export function CGDataProviderCreateWithURL(url: NSURL | null): any | null;

export interface CGDataProviderDirectCallbacks {
	version: number;
	getBytePointer: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null> | null;
	releaseBytePointer: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void> | null;
	getBytesAtPosition: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: number) => number> | null;
	releaseInfo: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void> | null;
}
export var CGDataProviderDirectCallbacks: interop.StructType<CGDataProviderDirectCallbacks>;

/**
 * @since 11.0
 */
export function CGDataProviderGetInfo(provider: any | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CGDataProviderGetTypeID(): number;

/**
 * @since 2.0
 */
export function CGDataProviderRelease(provider: any | null): void;

/**
 * @since 2.0
 */
export function CGDataProviderRetain(provider: any | null): any | null;

export interface CGDataProviderSequentialCallbacks {
	version: number;
	getBytes: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number) => number> | null;
	skipForward: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number) => number> | null;
	rewind: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void> | null;
	releaseInfo: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void> | null;
}
export var CGDataProviderSequentialCallbacks: interop.StructType<CGDataProviderSequentialCallbacks>;

/**
 * @since 26.0
 */
export function CGEXRToneMappingGammaGetDefaultOptions(): NSDictionary<any, any>;

export const enum CGError {

	kCGErrorSuccess = 0,

	kCGErrorFailure = 1000,

	kCGErrorIllegalArgument = 1001,

	kCGErrorInvalidConnection = 1002,

	kCGErrorInvalidContext = 1003,

	kCGErrorCannotComplete = 1004,

	kCGErrorNotImplemented = 1006,

	kCGErrorRangeCheck = 1007,

	kCGErrorTypeCheck = 1008,

	kCGErrorInvalidOperation = 1010,

	kCGErrorNoneAvailable = 1011
}

export function CGErrorSetCallback(callback: interop.FunctionReference<() => void>): void;

/**
 * @since 2.0
 */
export function CGFontCanCreatePostScriptSubset(font: any | null, format: CGFontPostScriptFormat): boolean;

/**
 * @since 2.0
 */
export function CGFontCopyFullName(font: any | null): string | null;

/**
 * @since 2.0
 */
export function CGFontCopyGlyphNameForGlyph(font: any | null, glyph: number): string | null;

/**
 * @since 2.0
 */
export function CGFontCopyPostScriptName(font: any | null): string | null;

/**
 * @since 2.0
 */
export function CGFontCopyTableForTag(font: any | null, tag: number): NSData | null;

/**
 * @since 2.0
 */
export function CGFontCopyTableTags(font: any | null): NSArray<any> | null;

/**
 * @since 2.0
 */
export function CGFontCopyVariationAxes(font: any | null): NSArray<any> | null;

/**
 * @since 2.0
 */
export function CGFontCopyVariations(font: any | null): NSDictionary<any, any> | null;

/**
 * @since 2.0
 */
export function CGFontCreateCopyWithVariations(font: any | null, variations: NSDictionary<any, any> | null): any | null;

/**
 * @since 2.0
 */
export function CGFontCreatePostScriptEncoding(font: any | null, encoding: interop.Reference<number> | null): NSData | null;

/**
 * @since 2.0
 */
export function CGFontCreatePostScriptSubset(font: any | null, subsetName: string | null, format: CGFontPostScriptFormat, glyphs: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, count: number, encoding: interop.Reference<number> | null): NSData | null;

/**
 * @since 2.0
 */
export function CGFontCreateWithDataProvider(provider: any | null): any | null;

/**
 * @since 2.0
 */
export function CGFontCreateWithFontName(name: string | null): any | null;

/**
 * @since 2.0
 */
export function CGFontGetAscent(font: any | null): number;

/**
 * @since 2.0
 */
export function CGFontGetCapHeight(font: any | null): number;

/**
 * @since 2.0
 */
export function CGFontGetDescent(font: any | null): number;

/**
 * @since 2.0
 */
export function CGFontGetFontBBox(font: any | null): CGRect;

/**
 * @since 2.0
 */
export function CGFontGetGlyphAdvances(font: any | null, glyphs: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number, advances: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): boolean;

/**
 * @since 2.0
 */
export function CGFontGetGlyphBBoxes(font: any | null, glyphs: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number, bboxes: interop.Pointer | interop.Reference<CGRect> | ArrayBufferLike | ArrayBufferView): boolean;

/**
 * @since 2.0
 */
export function CGFontGetGlyphWithGlyphName(font: any | null, name: string | null): number;

/**
 * @since 2.0
 */
export function CGFontGetItalicAngle(font: any | null): number;

/**
 * @since 2.0
 */
export function CGFontGetLeading(font: any | null): number;

/**
 * @since 2.0
 */
export function CGFontGetNumberOfGlyphs(font: any | null): number;

/**
 * @since 2.0
 */
export function CGFontGetStemV(font: any | null): number;

/**
 * @since 2.0
 */
export function CGFontGetTypeID(): number;

/**
 * @since 2.0
 */
export function CGFontGetUnitsPerEm(font: any | null): number;

/**
 * @since 2.0
 */
export function CGFontGetXHeight(font: any | null): number;

export const enum CGFontPostScriptFormat {

	kCGFontPostScriptFormatType1 = 1,

	kCGFontPostScriptFormatType3 = 3,

	kCGFontPostScriptFormatType42 = 42
}

/**
 * @since 2.0
 */
export function CGFontRelease(font: any | null): void;

/**
 * @since 2.0
 */
export function CGFontRetain(font: any | null): any | null;

export interface CGFunctionCallbacks {
	version: number;
	evaluate: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<number> | null, p3: interop.Pointer | interop.Reference<number> | null) => void> | null;
	releaseInfo: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void> | null;
}
export var CGFunctionCallbacks: interop.StructType<CGFunctionCallbacks>;

/**
 * @since 2.0
 */
export function CGFunctionCreate(info: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, domainDimension: number, domain: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, rangeDimension: number, range: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, callbacks: interop.Pointer | interop.Reference<CGFunctionCallbacks> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 2.0
 */
export function CGFunctionGetTypeID(): number;

/**
 * @since 2.0
 */
export function CGFunctionRelease(_function: any | null): void;

/**
 * @since 2.0
 */
export function CGFunctionRetain(_function: any | null): any | null;

export const enum CGGlyphDeprecatedEnum {

	Min = 0,

	Max = 1
}

/**
 * @since 2.0
 */
export function CGGradientCreateWithColorComponents(space: any | null, components: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, locations: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, count: number): any | null;

/**
 * @since 2.0
 */
export function CGGradientCreateWithColors(space: any | null, colors: NSArray<any> | any[] | null, locations: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 26.0
 */
export function CGGradientCreateWithContentHeadroom(headroom: number, space: any | null, components: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, locations: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, count: number): any | null;

export const enum CGGradientDrawingOptions {

	kCGGradientDrawsBeforeStartLocation = 1,

	kCGGradientDrawsAfterEndLocation = 2
}

/**
 * @since 26.0
 */
export function CGGradientGetContentHeadroom(gradient: any | null): number;

/**
 * @since 2.0
 */
export function CGGradientGetTypeID(): number;

/**
 * @since 2.0
 */
export function CGGradientRelease(gradient: any | null): void;

/**
 * @since 2.0
 */
export function CGGradientRetain(gradient: any | null): any | null;

export const enum CGImageAlphaInfo {

	kCGImageAlphaNone = 0,

	kCGImageAlphaPremultipliedLast = 1,

	kCGImageAlphaPremultipliedFirst = 2,

	kCGImageAlphaLast = 3,

	kCGImageAlphaFirst = 4,

	kCGImageAlphaNoneSkipLast = 5,

	kCGImageAlphaNoneSkipFirst = 6,

	kCGImageAlphaOnly = 7
}

/**
 * @since 2.0
 */
export const enum CGImageByteOrderInfo {

	kCGImageByteOrderMask = 28672,

	kCGImageByteOrderDefault = 0,

	kCGImageByteOrder16Little = 4096,

	kCGImageByteOrder32Little = 8192,

	kCGImageByteOrder16Big = 12288,

	kCGImageByteOrder32Big = 16384,

	kCGImageByteOrder16Host = 4096,

	kCGImageByteOrder32Host = 8192
}

/**
 * @since 26.0
 */
export function CGImageCalculateContentAverageLightLevel(image: any | null): number;

/**
 * @since 26.0
 */
export function CGImageCalculateContentHeadroom(image: any | null): number;

/**
 * @since 2.0
 */
export const enum CGImageComponentInfo {

	kCGImageComponentInteger = 0,

	kCGImageComponentFloat = 256
}

/**
 * @since 18.0
 */
export function CGImageContainsImageSpecificToneMappingMetadata(image: any | null): boolean;

/**
 * @since 2.0
 */
export function CGImageCreate(width: number, height: number, bitsPerComponent: number, bitsPerPixel: number, bytesPerRow: number, space: any | null, bitmapInfo: CGBitmapInfo, provider: any | null, decode: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, shouldInterpolate: boolean, intent: CGColorRenderingIntent): any | null;

/**
 * @since 2.0
 */
export function CGImageCreateCopy(image: any | null): any | null;

/**
 * @since 26.0
 */
export function CGImageCreateCopyWithCalculatedHDRStats(image: any | null): any | null;

/**
 * @since 2.0
 */
export function CGImageCreateCopyWithColorSpace(image: any | null, space: any | null): any | null;

/**
 * @since 26.0
 */
export function CGImageCreateCopyWithContentAverageLightLevel(image: any | null, avll: number): any | null;

/**
 * @since 18.0
 */
export function CGImageCreateCopyWithContentHeadroom(headroom: number, image: any | null): any | null;

/**
 * @since 18.0
 */
export function CGImageCreateWithContentHeadroom(headroom: number, width: number, height: number, bitsPerComponent: number, bitsPerPixel: number, bytesPerRow: number, space: any | null, bitmapInfo: CGBitmapInfo, provider: any | null, decode: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, shouldInterpolate: boolean, intent: CGColorRenderingIntent): any | null;

/**
 * @since 2.0
 */
export function CGImageCreateWithImageInRect(image: any | null, rect: CGRect): any | null;

/**
 * @since 2.0
 */
export function CGImageCreateWithJPEGDataProvider(source: any | null, decode: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, shouldInterpolate: boolean, intent: CGColorRenderingIntent): any | null;

/**
 * @since 2.0
 */
export function CGImageCreateWithMask(image: any | null, mask: any | null): any | null;

/**
 * @since 2.0
 */
export function CGImageCreateWithMaskingColors(image: any | null, components: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 2.0
 */
export function CGImageCreateWithPNGDataProvider(source: any | null, decode: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, shouldInterpolate: boolean, intent: CGColorRenderingIntent): any | null;

/**
 * @since 2.0
 */
export function CGImageGetAlphaInfo(image: any | null): CGImageAlphaInfo;

/**
 * @since 2.0
 */
export function CGImageGetBitmapInfo(image: any | null): CGBitmapInfo;

/**
 * @since 2.0
 */
export function CGImageGetBitsPerComponent(image: any | null): number;

/**
 * @since 2.0
 */
export function CGImageGetBitsPerPixel(image: any | null): number;

/**
 * @since 12.0
 */
export function CGImageGetByteOrderInfo(image: any | null): CGImageByteOrderInfo;

/**
 * @since 2.0
 */
export function CGImageGetBytesPerRow(image: any | null): number;

/**
 * @since 2.0
 */
export function CGImageGetColorSpace(image: any | null): any | null;

/**
 * @since 26.0
 */
export function CGImageGetContentAverageLightLevel(image: any | null): number;

/**
 * @since 18.0
 */
export function CGImageGetContentHeadroom(image: any | null): number;

/**
 * @since 2.0
 */
export function CGImageGetDataProvider(image: any | null): any | null;

/**
 * @since 2.0
 */
export function CGImageGetDecode(image: any | null): interop.Pointer | interop.Reference<number> | null;

/**
 * @since 2.0
 */
export function CGImageGetHeight(image: any | null): number;

/**
 * @since 12.0
 */
export function CGImageGetPixelFormatInfo(image: any | null): CGImagePixelFormatInfo;

/**
 * @since 2.0
 */
export function CGImageGetRenderingIntent(image: any | null): CGColorRenderingIntent;

/**
 * @since 2.0
 */
export function CGImageGetShouldInterpolate(image: any | null): boolean;

/**
 * @since 2.0
 */
export function CGImageGetTypeID(): number;

/**
 * @since 9.0
 */
export function CGImageGetUTType(image: any | null): string | null;

/**
 * @since 2.0
 */
export function CGImageGetWidth(image: any | null): number;

/**
 * @since 2.0
 */
export function CGImageIsMask(image: any | null): boolean;

/**
 * @since 2.0
 */
export function CGImageMaskCreate(width: number, height: number, bitsPerComponent: number, bitsPerPixel: number, bytesPerRow: number, provider: any | null, decode: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, shouldInterpolate: boolean): any | null;

/**
 * @since 12.0
 */
export const enum CGImagePixelFormatInfo {

	kCGImagePixelFormatMask = 983040,

	kCGImagePixelFormatPacked = 0,

	kCGImagePixelFormatRGB555 = 65536,

	kCGImagePixelFormatRGB565 = 131072,

	kCGImagePixelFormatRGB101010 = 196608,

	kCGImagePixelFormatRGBCIF10 = 262144
}

/**
 * @since 2.0
 */
export function CGImageRelease(image: any | null): void;

/**
 * @since 2.0
 */
export function CGImageRetain(image: any | null): any | null;

/**
 * @since 18.0
 */
export function CGImageShouldToneMap(image: any | null): boolean;

export const enum CGInterpolationQuality {

	kCGInterpolationDefault = 0,

	kCGInterpolationNone = 1,

	kCGInterpolationLow = 2,

	kCGInterpolationMedium = 4,

	kCGInterpolationHigh = 3
}

/**
 * @since 2.0
 */
export function CGLayerCreateWithContext(context: any | null, size: CGSize, auxiliaryInfo: NSDictionary<any, any> | null): any | null;

/**
 * @since 2.0
 */
export function CGLayerGetContext(layer: any | null): any | null;

/**
 * @since 2.0
 */
export function CGLayerGetSize(layer: any | null): CGSize;

/**
 * @since 2.0
 */
export function CGLayerGetTypeID(): number;

/**
 * @since 2.0
 */
export function CGLayerRelease(layer: any | null): void;

/**
 * @since 2.0
 */
export function CGLayerRetain(layer: any | null): any | null;

export const enum CGLineCap {

	kCGLineCapButt = 0,

	kCGLineCapRound = 1,

	kCGLineCapSquare = 2
}

export const enum CGLineJoin {

	kCGLineJoinMiter = 0,

	kCGLineJoinRound = 1,

	kCGLineJoinBevel = 2
}

export const enum CGPDFAccessPermissions {

	kCGPDFAllowsLowQualityPrinting = 1,

	kCGPDFAllowsHighQualityPrinting = 2,

	kCGPDFAllowsDocumentChanges = 4,

	kCGPDFAllowsDocumentAssembly = 8,

	kCGPDFAllowsContentCopying = 16,

	kCGPDFAllowsContentAccessibility = 32,

	kCGPDFAllowsCommenting = 64,

	kCGPDFAllowsFormFieldEntry = 128
}

/**
 * @since 12.0
 */
export function CGPDFArrayApplyBlock(array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, block: (p1: number, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => boolean | null, info: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 */
export function CGPDFArrayGetArray(array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFArrayGetBoolean(array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFArrayGetCount(array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CGPDFArrayGetDictionary(array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFArrayGetInteger(array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFArrayGetName(array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFArrayGetNull(array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number): boolean;

/**
 * @since 2.0
 */
export function CGPDFArrayGetNumber(array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFArrayGetObject(array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFArrayGetStream(array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFArrayGetString(array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

export const enum CGPDFBox {

	kCGPDFMediaBox = 0,

	kCGPDFCropBox = 1,

	kCGPDFBleedBox = 2,

	kCGPDFTrimBox = 3,

	kCGPDFArtBox = 4
}

/**
 * @since 2.0
 */
export function CGPDFContentStreamCreateWithPage(page: any): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CGPDFContentStreamCreateWithStream(stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, streamResources: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, parent: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CGPDFContentStreamGetResource(cs: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, category: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CGPDFContentStreamGetStreams(cs: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): NSArray<any> | null;

/**
 * @since 2.0
 */
export function CGPDFContentStreamRelease(cs: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 2.0
 */
export function CGPDFContentStreamRetain(cs: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CGPDFContextAddDestinationAtPoint(context: any | null, name: string, point: CGPoint): void;

/**
 * @since 4.0
 */
export function CGPDFContextAddDocumentMetadata(context: any | null, metadata: NSData | null): void;

/**
 * @since 27.0
 */
export function CGPDFContextAddStructureTreeRootChild(context: any, structureElement: any): number;

/**
 * @since 27.0
 */
export function CGPDFContextBeginMarkedContentSequence(context: any, tagType: CGPDFTagType): any | null;

/**
 * @since 27.0
 */
export function CGPDFContextBeginNonStructuralMarkedContentSequence(context: any, tagType: CGPDFTagType): void;

/**
 * @since 27.0
 */
export function CGPDFContextBeginObjectReference(context: any): any | null;

/**
 * @since 2.0
 */
export function CGPDFContextBeginPage(context: any | null, pageInfo: NSDictionary<any, any> | null): void;

/**
 * @since 13.0
 */
export function CGPDFContextBeginTag(context: any, tagType: CGPDFTagType, tagProperties: NSDictionary<any, any> | null): void;

/**
 * @since 2.0
 */
export function CGPDFContextClose(context: any | null): void;

/**
 * @since 2.0
 */
export function CGPDFContextCreate(consumer: any | null, mediaBox: interop.Pointer | interop.Reference<CGRect> | ArrayBufferLike | ArrayBufferView | null, auxiliaryInfo: NSDictionary<any, any> | null): any | null;

/**
 * @since 2.0
 */
export function CGPDFContextCreateWithURL(url: NSURL | null, mediaBox: interop.Pointer | interop.Reference<CGRect> | ArrayBufferLike | ArrayBufferView | null, auxiliaryInfo: NSDictionary<any, any> | null): any | null;

/**
 * @since 27.0
 */
export function CGPDFContextEndMarkedContentSequence(context: any): void;

/**
 * @since 27.0
 */
export function CGPDFContextEndObjectReference(context: any): void;

/**
 * @since 2.0
 */
export function CGPDFContextEndPage(context: any | null): void;

/**
 * @since 13.0
 */
export function CGPDFContextEndTag(context: any): void;

/**
 * @since 2.0
 */
export function CGPDFContextSetDestinationForRect(context: any | null, name: string, rect: CGRect): void;

export function CGPDFContextSetIDTree(context: any | null, IDTreeDictionary: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 11.0
 */
export function CGPDFContextSetOutline(context: any, outline: NSDictionary<any, any> | null): void;

export function CGPDFContextSetPageTagStructureTree(context: any | null, pageTagStructureTreeDictionary: NSDictionary<any, any>): void;

export function CGPDFContextSetParentTree(context: any | null, parentTreeDictionary: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 2.0
 */
export function CGPDFContextSetURLForRect(context: any | null, url: NSURL, rect: CGRect): void;

export const enum CGPDFDataFormat {

	Raw = 0,

	JPEGEncoded = 1,

	JPEG2000 = 2
}

/**
 * @since 12.0
 */
export function CGPDFDictionaryApplyBlock(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, block: (p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => boolean | null, info: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 */
export function CGPDFDictionaryApplyFunction(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, _function: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => void> | null, info: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 */
export function CGPDFDictionaryGetArray(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFDictionaryGetBoolean(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFDictionaryGetCount(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 */
export function CGPDFDictionaryGetDictionary(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFDictionaryGetInteger(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFDictionaryGetName(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFDictionaryGetNumber(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFDictionaryGetObject(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFDictionaryGetStream(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFDictionaryGetString(dict: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, key: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFDocumentAllowsCopying(document: any | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFDocumentAllowsPrinting(document: any | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFDocumentCreateWithProvider(provider: any | null): any | null;

/**
 * @since 2.0
 */
export function CGPDFDocumentCreateWithURL(url: NSURL | null): any | null;

/**
 * @since 11.0
 */
export function CGPDFDocumentGetAccessPermissions(document: any): CGPDFAccessPermissions;

/**
 * @since 2.0
 */
export function CGPDFDocumentGetCatalog(document: any | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CGPDFDocumentGetID(document: any | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CGPDFDocumentGetInfo(document: any | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CGPDFDocumentGetNumberOfPages(document: any | null): number;

/**
 * @since 11.0
 */
export function CGPDFDocumentGetOutline(document: any): NSDictionary<any, any> | null;

/**
 * @since 2.0
 */
export function CGPDFDocumentGetPage(document: any | null, pageNumber: number): any | null;

/**
 * @since 2.0
 */
export function CGPDFDocumentGetTypeID(): number;

/**
 * @since 2.0
 */
export function CGPDFDocumentGetVersion(document: any | null, majorVersion: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, minorVersion: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 2.0
 */
export function CGPDFDocumentIsEncrypted(document: any | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFDocumentIsUnlocked(document: any | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFDocumentRelease(document: any | null): void;

/**
 * @since 2.0
 */
export function CGPDFDocumentRetain(document: any | null): any | null;

/**
 * @since 2.0
 */
export function CGPDFDocumentUnlockWithPassword(document: any | null, password: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 27.0
 */
export function CGPDFMarkedContentItemRelease(markedContentItem: any | null): void;

/**
 * @since 27.0
 */
export function CGPDFMarkedContentItemRetain(markedContentItem: any | null): interop.Unmanaged<any | null>;

/**
 * @since 2.0
 */
export function CGPDFObjectGetType(object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): CGPDFObjectType;

/**
 * @since 2.0
 */
export function CGPDFObjectGetValue(object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, type: CGPDFObjectType, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export const enum CGPDFObjectType {

	kCGPDFObjectTypeNull = 1,

	kCGPDFObjectTypeBoolean = 2,

	kCGPDFObjectTypeInteger = 3,

	kCGPDFObjectTypeReal = 4,

	kCGPDFObjectTypeName = 5,

	kCGPDFObjectTypeString = 6,

	kCGPDFObjectTypeArray = 7,

	kCGPDFObjectTypeDictionary = 8,

	kCGPDFObjectTypeStream = 9
}

/**
 * @since 2.0
 */
export function CGPDFOperatorTableCreate(): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CGPDFOperatorTableRelease(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 */
export function CGPDFOperatorTableRetain(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CGPDFOperatorTableSetCallback(table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void> | null): void;

/**
 * @since 2.0
 */
export function CGPDFPageGetBoxRect(page: any | null, box: CGPDFBox): CGRect;

/**
 * @since 2.0
 */
export function CGPDFPageGetDictionary(page: any | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CGPDFPageGetDocument(page: any | null): any | null;

/**
 * @since 2.0
 */
export function CGPDFPageGetDrawingTransform(page: any | null, box: CGPDFBox, rect: CGRect, rotate: number, preserveAspectRatio: boolean): CGAffineTransform;

/**
 * @since 2.0
 */
export function CGPDFPageGetPageNumber(page: any | null): number;

/**
 * @since 2.0
 */
export function CGPDFPageGetRotationAngle(page: any | null): number;

/**
 * @since 2.0
 */
export function CGPDFPageGetTypeID(): number;

/**
 * @since 2.0
 */
export function CGPDFPageRelease(page: any | null): void;

/**
 * @since 2.0
 */
export function CGPDFPageRetain(page: any | null): any | null;

/**
 * @since 2.0
 */
export function CGPDFScannerCreate(cs: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, table: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, info: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CGPDFScannerGetContentStream(scanner: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CGPDFScannerPopArray(scanner: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFScannerPopBoolean(scanner: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFScannerPopDictionary(scanner: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFScannerPopInteger(scanner: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFScannerPopName(scanner: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFScannerPopNumber(scanner: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFScannerPopObject(scanner: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFScannerPopStream(scanner: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFScannerPopString(scanner: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPDFScannerRelease(scanner: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 */
export function CGPDFScannerRetain(scanner: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CGPDFScannerScan(scanner: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CGPDFScannerStop(s: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 2.0
 */
export function CGPDFStreamCopyData(stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, format: interop.Pointer | interop.Reference<CGPDFDataFormat> | ArrayBufferLike | ArrayBufferView | null): NSData | null;

/**
 * @since 2.0
 */
export function CGPDFStreamGetDictionary(stream: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export function CGPDFStringCopyDate(string: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): Date | null;

/**
 * @since 2.0
 */
export function CGPDFStringCopyTextString(string: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): string | null;

/**
 * @since 2.0
 */
export function CGPDFStringGetBytePtr(string: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 2.0
 */
export function CGPDFStringGetLength(string: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 27.0
 */
export function CGPDFStructureElementAddMarkedContentItem(structureElement: any, markedContentItem: any): number;

/**
 * @since 27.0
 */
export function CGPDFStructureElementAddStructureElement(structureElement: any, childStructureElement: any): number;

/**
 * @since 27.0
 */
export function CGPDFStructureElementCreate(type: CGPDFTagType): any;

/**
 * @since 27.0
 */
export function CGPDFStructureElementRelease(structureElemnt: any | null): void;

/**
 * @since 27.0
 */
export function CGPDFStructureElementRetain(structureElemnt: any | null): interop.Unmanaged<any | null>;

/**
 * @since 27.0
 */
export function CGPDFStructureElementSetActualText(structureElement: any, actualText: string): void;

/**
 * @since 27.0
 */
export function CGPDFStructureElementSetAlternativeText(structureElement: any, alternativeText: string): void;

/**
 * @since 27.0
 */
export function CGPDFStructureElementSetExpansionText(structureElement: any, expansionText: string): void;

/**
 * @since 27.0
 */
export function CGPDFStructureElementSetLanguageIdentifier(structureElement: any, languageID: string): void;

/**
 * @since 27.0
 */
export function CGPDFStructureElementSetTitle(structureElement: any, title: string): void;

/**
 * @since 13.0
 */
export const enum CGPDFTagType {

	Document = 100,

	Part = 101,

	Art = 102,

	Section = 103,

	Div = 104,

	BlockQuote = 105,

	Caption = 106,

	TOC = 107,

	TOCI = 108,

	Index = 109,

	NonStructure = 110,

	Private = 111,

	Paragraph = 200,

	Header = 201,

	Header1 = 202,

	Header2 = 203,

	Header3 = 204,

	Header4 = 205,

	Header5 = 206,

	Header6 = 207,

	List = 300,

	ListItem = 301,

	Label = 302,

	ListBody = 303,

	Table = 400,

	TableRow = 401,

	TableHeaderCell = 402,

	TableDataCell = 403,

	TableHeader = 404,

	TableBody = 405,

	TableFooter = 406,

	Span = 500,

	Quote = 501,

	Note = 502,

	Reference = 503,

	Bibliography = 504,

	Code = 505,

	Link = 506,

	Annotation = 507,

	Ruby = 600,

	RubyBaseText = 601,

	RubyAnnotationText = 602,

	RubyPunctuation = 603,

	Warichu = 604,

	WarichuText = 605,

	WarichuPunctiation = 606,

	Figure = 700,

	Formula = 701,

	Form = 702,

	Object = 800,

	Artifact = 900
}

/**
 * @since 13.0
 */
export function CGPDFTagTypeGetName(tagType: CGPDFTagType): interop.Pointer | interop.Reference<any> | null | null;

/**
 * @since 2.0
 */
export function CGPathAddArc(path: any | null, m: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, x: number, y: number, radius: number, startAngle: number, endAngle: number, clockwise: boolean): void;

/**
 * @since 2.0
 */
export function CGPathAddArcToPoint(path: any | null, m: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, x1: number, y1: number, x2: number, y2: number, radius: number): void;

/**
 * @since 2.0
 */
export function CGPathAddCurveToPoint(path: any | null, m: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, cp1x: number, cp1y: number, cp2x: number, cp2y: number, x: number, y: number): void;

/**
 * @since 2.0
 */
export function CGPathAddEllipseInRect(path: any | null, m: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, rect: CGRect): void;

/**
 * @since 2.0
 */
export function CGPathAddLineToPoint(path: any | null, m: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, x: number, y: number): void;

/**
 * @since 2.0
 */
export function CGPathAddLines(path: any | null, m: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, points: interop.Pointer | interop.Reference<CGPoint> | ArrayBufferLike | ArrayBufferView | null, count: number): void;

/**
 * @since 2.0
 */
export function CGPathAddPath(path1: any | null, m: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, path2: any | null): void;

/**
 * @since 2.0
 */
export function CGPathAddQuadCurveToPoint(path: any | null, m: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, cpx: number, cpy: number, x: number, y: number): void;

/**
 * @since 2.0
 */
export function CGPathAddRect(path: any | null, m: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, rect: CGRect): void;

/**
 * @since 2.0
 */
export function CGPathAddRects(path: any | null, m: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, rects: interop.Pointer | interop.Reference<CGRect> | ArrayBufferLike | ArrayBufferView | null, count: number): void;

/**
 * @since 5.0
 */
export function CGPathAddRelativeArc(path: any | null, matrix: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, x: number, y: number, radius: number, startAngle: number, delta: number): void;

/**
 * @since 7.0
 */
export function CGPathAddRoundedRect(path: any | null, transform: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, rect: CGRect, cornerWidth: number, cornerHeight: number): void;

/**
 * @since 2.0
 */
export function CGPathApply(path: any | null, info: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, _function: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<CGPathElement> | null) => void> | null): void;

/**
 * @since 11.0
 */
export function CGPathApplyWithBlock(path: any, block: (p1: interop.Pointer | interop.Reference<CGPathElement> | null) => void): void;

/**
 * @since 2.0
 */
export function CGPathCloseSubpath(path: any | null): void;

/**
 * @since 2.0
 */
export function CGPathContainsPoint(path: any | null, m: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, point: CGPoint, eoFill: boolean): boolean;

/**
 * @since 2.0
 */
export function CGPathCreateCopy(path: any | null): any | null;

/**
 * @since 5.0
 */
export function CGPathCreateCopyByDashingPath(path: any | null, transform: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, phase: number, lengths: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, count: number): any | null;

/**
 * @since 16.0
 */
export function CGPathCreateCopyByFlattening(path: any | null, flatteningThreshold: number): any | null;

/**
 * @since 16.0
 */
export function CGPathCreateCopyByIntersectingPath(path: any | null, maskPath: any | null, evenOddFillRule: boolean): any | null;

/**
 * @since 16.0
 */
export function CGPathCreateCopyByNormalizing(path: any | null, evenOddFillRule: boolean): any | null;

/**
 * @since 5.0
 */
export function CGPathCreateCopyByStrokingPath(path: any | null, transform: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, lineWidth: number, lineCap: CGLineCap, lineJoin: CGLineJoin, miterLimit: number): any | null;

/**
 * @since 16.0
 */
export function CGPathCreateCopyBySubtractingPath(path: any | null, maskPath: any | null, evenOddFillRule: boolean): any | null;

/**
 * @since 16.0
 */
export function CGPathCreateCopyBySymmetricDifferenceOfPath(path: any | null, maskPath: any | null, evenOddFillRule: boolean): any | null;

/**
 * @since 5.0
 */
export function CGPathCreateCopyByTransformingPath(path: any | null, transform: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 16.0
 */
export function CGPathCreateCopyByUnioningPath(path: any | null, maskPath: any | null, evenOddFillRule: boolean): any | null;

/**
 * @since 16.0
 */
export function CGPathCreateCopyOfLineByIntersectingPath(path: any | null, maskPath: any | null, evenOddFillRule: boolean): any | null;

/**
 * @since 16.0
 */
export function CGPathCreateCopyOfLineBySubtractingPath(path: any | null, maskPath: any | null, evenOddFillRule: boolean): any | null;

/**
 * @since 2.0
 */
export function CGPathCreateMutable(): any;

/**
 * @since 2.0
 */
export function CGPathCreateMutableCopy(path: any | null): any | null;

/**
 * @since 5.0
 */
export function CGPathCreateMutableCopyByTransformingPath(path: any | null, transform: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 16.0
 */
export function CGPathCreateSeparateComponents(path: any | null, evenOddFillRule: boolean): NSArray<any> | null;

/**
 * @since 5.0
 */
export function CGPathCreateWithEllipseInRect(rect: CGRect, transform: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null): any;

/**
 * @since 4.0
 */
export function CGPathCreateWithRect(rect: CGRect, transform: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null): any;

/**
 * @since 7.0
 */
export function CGPathCreateWithRoundedRect(rect: CGRect, cornerWidth: number, cornerHeight: number, transform: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null): any;

export const enum CGPathDrawingMode {

	kCGPathFill = 0,

	kCGPathEOFill = 1,

	kCGPathStroke = 2,

	kCGPathFillStroke = 3,

	kCGPathEOFillStroke = 4
}

export interface CGPathElement {
	type: CGPathElementType;
	points: interop.Pointer | interop.Reference<CGPoint> | null;
}
export var CGPathElement: interop.StructType<CGPathElement>;

export const enum CGPathElementType {

	kCGPathElementMoveToPoint = 0,

	kCGPathElementAddLineToPoint = 1,

	kCGPathElementAddQuadCurveToPoint = 2,

	kCGPathElementAddCurveToPoint = 3,

	kCGPathElementCloseSubpath = 4
}

/**
 * @since 2.0
 */
export function CGPathEqualToPath(path1: any | null, path2: any | null): boolean;

/**
 * @since 2.0
 */
export function CGPathGetBoundingBox(path: any | null): CGRect;

/**
 * @since 2.0
 */
export function CGPathGetCurrentPoint(path: any | null): CGPoint;

/**
 * @since 4.0
 */
export function CGPathGetPathBoundingBox(path: any | null): CGRect;

/**
 * @since 2.0
 */
export function CGPathGetTypeID(): number;

/**
 * @since 16.0
 */
export function CGPathIntersectsPath(path1: any | null, path2: any | null, evenOddFillRule: boolean): boolean;

/**
 * @since 2.0
 */
export function CGPathIsEmpty(path: any | null): boolean;

/**
 * @since 2.0
 */
export function CGPathIsRect(path: any | null, rect: interop.Pointer | interop.Reference<CGRect> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CGPathMoveToPoint(path: any | null, m: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, x: number, y: number): void;

/**
 * @since 2.0
 */
export function CGPathRelease(path: any | null): void;

/**
 * @since 2.0
 */
export function CGPathRetain(path: any | null): any | null;

export interface CGPatternCallbacks {
	version: number;
	drawPattern: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: any | null) => void> | null;
	releaseInfo: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void> | null;
}
export var CGPatternCallbacks: interop.StructType<CGPatternCallbacks>;

/**
 * @since 2.0
 */
export function CGPatternCreate(info: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bounds: CGRect, matrix: CGAffineTransform, xStep: number, yStep: number, tiling: CGPatternTiling, isColored: boolean, callbacks: interop.Pointer | interop.Reference<CGPatternCallbacks> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 2.0
 */
export function CGPatternGetTypeID(): number;

/**
 * @since 2.0
 */
export function CGPatternRelease(pattern: any | null): void;

/**
 * @since 2.0
 */
export function CGPatternRetain(pattern: any | null): any | null;

export const enum CGPatternTiling {

	kCGPatternTilingNoDistortion = 0,

	kCGPatternTilingConstantSpacingMinimalDistortion = 1,

	kCGPatternTilingConstantSpacing = 2
}

/**
 * @since 2.0
 */
export function CGPointApplyAffineTransform(point: CGPoint, t: CGAffineTransform): CGPoint;

/**
 * @since 2.0
 */
export function CGPointCreateDictionaryRepresentation(point: CGPoint): NSDictionary<any, any>;

/**
 * @since 2.0
 */
export function CGPointEqualToPoint(point1: CGPoint, point2: CGPoint): boolean;

export function CGPointMake(x: number, y: number): CGPoint;

/**
 * @since 2.0
 */
export function CGPointMakeWithDictionaryRepresentation(dict: NSDictionary<any, any> | null, point: interop.Pointer | interop.Reference<CGPoint> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export var CGPointZero: CGPoint;

/**
 * @since 2.0
 */
export function CGRectApplyAffineTransform(rect: CGRect, t: CGAffineTransform): CGRect;

/**
 * @since 2.0
 */
export function CGRectContainsPoint(rect: CGRect, point: CGPoint): boolean;

/**
 * @since 2.0
 */
export function CGRectContainsRect(rect1: CGRect, rect2: CGRect): boolean;

/**
 * @since 2.0
 */
export function CGRectCreateDictionaryRepresentation(p1: CGRect): NSDictionary<any, any>;

/**
 * @since 2.0
 */
export function CGRectDivide(rect: CGRect, slice: interop.Pointer | interop.Reference<CGRect> | ArrayBufferLike | ArrayBufferView, remainder: interop.Pointer | interop.Reference<CGRect> | ArrayBufferLike | ArrayBufferView, amount: number, edge: CGRectEdge): void;

/**
 * @since 2.0
 */
export function CGRectEqualToRect(rect1: CGRect, rect2: CGRect): boolean;

/**
 * @since 2.0
 */
export function CGRectGetHeight(rect: CGRect): number;

/**
 * @since 2.0
 */
export function CGRectGetMaxX(rect: CGRect): number;

/**
 * @since 2.0
 */
export function CGRectGetMaxY(rect: CGRect): number;

/**
 * @since 2.0
 */
export function CGRectGetMidX(rect: CGRect): number;

/**
 * @since 2.0
 */
export function CGRectGetMidY(rect: CGRect): number;

/**
 * @since 2.0
 */
export function CGRectGetMinX(rect: CGRect): number;

/**
 * @since 2.0
 */
export function CGRectGetMinY(rect: CGRect): number;

/**
 * @since 2.0
 */
export function CGRectGetWidth(rect: CGRect): number;

/**
 * @since 2.0
 */
export var CGRectInfinite: CGRect;

/**
 * @since 2.0
 */
export function CGRectInset(rect: CGRect, dx: number, dy: number): CGRect;

/**
 * @since 2.0
 */
export function CGRectIntegral(rect: CGRect): CGRect;

/**
 * @since 2.0
 */
export function CGRectIntersection(r1: CGRect, r2: CGRect): CGRect;

/**
 * @since 2.0
 */
export function CGRectIntersectsRect(rect1: CGRect, rect2: CGRect): boolean;

/**
 * @since 2.0
 */
export function CGRectIsEmpty(rect: CGRect): boolean;

/**
 * @since 2.0
 */
export function CGRectIsInfinite(rect: CGRect): boolean;

/**
 * @since 2.0
 */
export function CGRectIsNull(rect: CGRect): boolean;

export function CGRectMake(x: number, y: number, width: number, height: number): CGRect;

/**
 * @since 2.0
 */
export function CGRectMakeWithDictionaryRepresentation(dict: NSDictionary<any, any> | null, rect: interop.Pointer | interop.Reference<CGRect> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export var CGRectNull: CGRect;

/**
 * @since 2.0
 */
export function CGRectOffset(rect: CGRect, dx: number, dy: number): CGRect;

/**
 * @since 2.0
 */
export function CGRectStandardize(rect: CGRect): CGRect;

/**
 * @since 2.0
 */
export function CGRectUnion(r1: CGRect, r2: CGRect): CGRect;

/**
 * @since 2.0
 */
export var CGRectZero: CGRect;

/**
 * @since 26.0
 */
export function CGRenderingBufferLockBytePtr(provider: any): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 26.0
 */
export function CGRenderingBufferProviderCreate(info: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number, lockPointer: (p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null, unlockPointer: (p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void | null, releaseInfo: (p1: interop.Pointer | interop.Reference<any> | null) => void | null): any | null;

/**
 * @since 26.0
 */
export function CGRenderingBufferProviderCreateWithCFData(data: NSData): any | null;

/**
 * @since 26.0
 */
export function CGRenderingBufferProviderGetSize(provider: any): number;

/**
 * @since 26.0
 */
export function CGRenderingBufferProviderGetTypeID(): number;

/**
 * @since 26.0
 */
export function CGRenderingBufferUnlockBytePtr(provider: any): void;

/**
 * @since 2.0
 */
export function CGShadingCreateAxial(space: any | null, start: CGPoint, end: CGPoint, _function: any | null, extendStart: boolean, extendEnd: boolean): any | null;

/**
 * @since 26.0
 */
export function CGShadingCreateAxialWithContentHeadroom(headroom: number, space: any | null, start: CGPoint, end: CGPoint, _function: any | null, extendStart: boolean, extendEnd: boolean): any | null;

/**
 * @since 2.0
 */
export function CGShadingCreateRadial(space: any | null, start: CGPoint, startRadius: number, end: CGPoint, endRadius: number, _function: any | null, extendStart: boolean, extendEnd: boolean): any | null;

/**
 * @since 26.0
 */
export function CGShadingCreateRadialWithContentHeadroom(headroom: number, space: any | null, start: CGPoint, startRadius: number, end: CGPoint, endRadius: number, _function: any | null, extendStart: boolean, extendEnd: boolean): any | null;

/**
 * @since 26.0
 */
export function CGShadingGetContentHeadroom(shading: any | null): number;

/**
 * @since 2.0
 */
export function CGShadingGetTypeID(): number;

/**
 * @since 2.0
 */
export function CGShadingRelease(shading: any | null): void;

/**
 * @since 2.0
 */
export function CGShadingRetain(shading: any | null): any | null;

/**
 * @since 2.0
 */
export function CGSizeApplyAffineTransform(size: CGSize, t: CGAffineTransform): CGSize;

/**
 * @since 2.0
 */
export function CGSizeCreateDictionaryRepresentation(size: CGSize): NSDictionary<any, any>;

/**
 * @since 2.0
 */
export function CGSizeEqualToSize(size1: CGSize, size2: CGSize): boolean;

export function CGSizeMake(width: number, height: number): CGSize;

/**
 * @since 2.0
 */
export function CGSizeMakeWithDictionaryRepresentation(dict: NSDictionary<any, any> | null, size: interop.Pointer | interop.Reference<CGSize> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export var CGSizeZero: CGSize;

export const enum CGTextDrawingMode {

	kCGTextFill = 0,

	kCGTextStroke = 1,

	kCGTextFillStroke = 2,

	kCGTextInvisible = 3,

	kCGTextFillClip = 4,

	kCGTextStrokeClip = 5,

	kCGTextFillStrokeClip = 6,

	kCGTextClip = 7
}

/**
 * @since 2.0
 * @deprecated 7.0
 */
export const enum CGTextEncoding {

	kCGEncodingFontSpecific = 0,

	kCGEncodingMacRoman = 1
}

/**
 * @since 18.0
 */
export const enum CGToneMapping {

	kCGToneMappingDefault = 0,

	kCGToneMappingImageSpecificLumaScaling = 1,

	kCGToneMappingHeadroomAdaptiveGainCurve = 6,

	kCGToneMappingReferenceWhiteBased = 2,

	kCGToneMappingITURecommended = 3,

	kCGToneMappingEXRGamma = 4,

	kCGToneMappingNone = 5
}

export function CGVectorMake(dx: number, dy: number): CGVector;

/**
 * @since 11.0
 */
export var kCGAdaptiveMaximumBitDepth: string;

/**
 * @deprecated 100000
 */
export var kCGBitmapByteOrder16Host: CGBitmapInfo;

/**
 * @deprecated 100000
 */
export var kCGBitmapByteOrder32Host: CGBitmapInfo;

/**
 * @since 14.0
 */
export var kCGColorBlack: string;

/**
 * @since 14.0
 */
export var kCGColorClear: string;

/**
 * @since 10.0
 */
export var kCGColorConversionBlackPointCompensation: string;

/**
 * @since 11.0
 */
export var kCGColorConversionTRCSize: string;

/**
 * @since 9.0
 */
export var kCGColorSpaceACESCGLinear: string;

/**
 * @since 9.0
 */
export var kCGColorSpaceAdobeRGB1998: string;

/**
 * @since 18.0
 */
export var kCGColorSpaceCoreMedia709: string;

/**
 * @since 9.0
 */
export var kCGColorSpaceDCIP3: string;

/**
 * @since 9.3
 */
export var kCGColorSpaceDisplayP3: string;

/**
 * @since 12.6
 */
export var kCGColorSpaceDisplayP3_HLG: string;

/**
 * @since 13.4
 */
export var kCGColorSpaceDisplayP3_PQ: string;

/**
 * @since 12.6
 * @deprecated 13.4
 */
export var kCGColorSpaceDisplayP3_PQ_EOTF: string;

/**
 * @since 14.0
 */
export var kCGColorSpaceExtendedDisplayP3: string;

/**
 * @since 10.0
 */
export var kCGColorSpaceExtendedGray: string;

/**
 * @since 14.0
 */
export var kCGColorSpaceExtendedITUR_2020: string;

/**
 * @since 12.3
 */
export var kCGColorSpaceExtendedLinearDisplayP3: string;

/**
 * @since 10.0
 */
export var kCGColorSpaceExtendedLinearGray: string;

/**
 * @since 12.3
 */
export var kCGColorSpaceExtendedLinearITUR_2020: string;

/**
 * @since 10.0
 */
export var kCGColorSpaceExtendedLinearSRGB: string;

export var kCGColorSpaceExtendedRange: string;

/**
 * @since 10.0
 */
export var kCGColorSpaceExtendedSRGB: string;

/**
 * @since 9.0
 */
export var kCGColorSpaceGenericCMYK: string;

/**
 * @since 9.0
 */
export var kCGColorSpaceGenericGray: string;

/**
 * @since 9.0
 */
export var kCGColorSpaceGenericGrayGamma2_2: string;

/**
 * @since 11.0
 */
export var kCGColorSpaceGenericLab: string;

/**
 * @since 9.0
 */
export var kCGColorSpaceGenericRGB: string;

/**
 * @since 9.0
 */
export var kCGColorSpaceGenericRGBLinear: string;

/**
 * @since 9.0
 */
export var kCGColorSpaceGenericXYZ: string;

/**
 * @since 9.0
 */
export var kCGColorSpaceITUR_2020: string;

/**
 * @since 12.6
 * @deprecated 14.0
 */
export var kCGColorSpaceITUR_2020_HLG: string;

/**
 * @since 13.4
 * @deprecated 14.0
 */
export var kCGColorSpaceITUR_2020_PQ: string;

/**
 * @since 12.6
 * @deprecated 13.4
 */
export var kCGColorSpaceITUR_2020_PQ_EOTF: string;

/**
 * @since 15.1
 */
export var kCGColorSpaceITUR_2020_sRGBGamma: string;

/**
 * @since 14.0
 */
export var kCGColorSpaceITUR_2100_HLG: string;

/**
 * @since 14.0
 */
export var kCGColorSpaceITUR_2100_PQ: string;

/**
 * @since 9.0
 */
export var kCGColorSpaceITUR_709: string;

/**
 * @since 15.1
 */
export var kCGColorSpaceITUR_709_HLG: string;

/**
 * @since 15.1
 */
export var kCGColorSpaceITUR_709_PQ: string;

/**
 * @since 15.0
 */
export var kCGColorSpaceLinearDisplayP3: string;

/**
 * @since 10.0
 */
export var kCGColorSpaceLinearGray: string;

/**
 * @since 15.0
 */
export var kCGColorSpaceLinearITUR_2020: string;

/**
 * @since 10.0
 */
export var kCGColorSpaceLinearSRGB: string;

/**
 * @since 9.0
 */
export var kCGColorSpaceROMMRGB: string;

/**
 * @since 9.0
 */
export var kCGColorSpaceSRGB: string;

/**
 * @since 14.0
 */
export var kCGColorWhite: string;

/**
 * @since 26.0
 */
export var kCGContentAverageLightLevel: string;

/**
 * @since 26.0
 */
export var kCGContentAverageLightLevelNits: string;

/**
 * @since 18.0
 */
export var kCGDefaultHDRImageContentHeadroom: number;

/**
 * @since 26.0
 */
export var kCGDynamicRangeConstrained: string;

/**
 * @since 26.0
 */
export var kCGDynamicRangeHigh: string;

/**
 * @since 26.0
 */
export var kCGDynamicRangeStandard: string;

/**
 * @since 18.0
 */
export var kCGEXRToneMappingGammaDefog: string;

/**
 * @since 18.0
 */
export var kCGEXRToneMappingGammaExposure: string;

/**
 * @since 18.0
 */
export var kCGEXRToneMappingGammaKneeHigh: string;

/**
 * @since 18.0
 */
export var kCGEXRToneMappingGammaKneeLow: string;

export var kCGFontIndexInvalid: number;

export var kCGFontIndexMax: number;

/**
 * @since 2.0
 */
export var kCGFontVariationAxisDefaultValue: string;

/**
 * @since 2.0
 */
export var kCGFontVariationAxisMaxValue: string;

/**
 * @since 2.0
 */
export var kCGFontVariationAxisMinValue: string;

/**
 * @since 2.0
 */
export var kCGFontVariationAxisName: string;

export var kCGGlyphMax: number;

/**
 * @since 11.0
 */
export var kCGPDFContextAccessPermissions: string;

/**
 * @since 2.0
 */
export var kCGPDFContextAllowsCopying: string;

/**
 * @since 2.0
 */
export var kCGPDFContextAllowsPrinting: string;

/**
 * @since 2.0
 */
export var kCGPDFContextArtBox: string;

/**
 * @since 2.0
 */
export var kCGPDFContextAuthor: string;

/**
 * @since 2.0
 */
export var kCGPDFContextBleedBox: string;

/**
 * @since 14.0
 */
export var kCGPDFContextCreateLinearizedPDF: string;

/**
 * @since 14.0
 */
export var kCGPDFContextCreatePDFA: string;

/**
 * @since 2.0
 */
export var kCGPDFContextCreator: string;

/**
 * @since 2.0
 */
export var kCGPDFContextCropBox: string;

/**
 * @since 2.0
 */
export var kCGPDFContextEncryptionKeyLength: string;

/**
 * @since 2.0
 */
export var kCGPDFContextKeywords: string;

/**
 * @since 2.0
 */
export var kCGPDFContextMediaBox: string;

/**
 * @since 14.0
 */
export var kCGPDFContextOutputIntent: string;

/**
 * @since 14.0
 */
export var kCGPDFContextOutputIntents: string;

/**
 * @since 2.0
 */
export var kCGPDFContextOwnerPassword: string;

/**
 * @since 2.0
 */
export var kCGPDFContextSubject: string;

/**
 * @since 2.0
 */
export var kCGPDFContextTitle: string;

/**
 * @since 2.0
 */
export var kCGPDFContextTrimBox: string;

/**
 * @since 2.0
 */
export var kCGPDFContextUserPassword: string;

/**
 * @since 11.0
 */
export var kCGPDFOutlineChildren: string;

/**
 * @since 11.0
 */
export var kCGPDFOutlineDestination: string;

/**
 * @since 11.0
 */
export var kCGPDFOutlineDestinationRect: string;

/**
 * @since 11.0
 */
export var kCGPDFOutlineTitle: string;

/**
 * @since 13.0
 */
export var kCGPDFTagPropertyActualText: string;

/**
 * @since 13.0
 */
export var kCGPDFTagPropertyAlternativeText: string;

/**
 * @since 13.0
 */
export var kCGPDFTagPropertyLanguageText: string;

/**
 * @since 13.0
 */
export var kCGPDFTagPropertyTitleText: string;

/**
 * @since 14.0
 */
export var kCGPDFXDestinationOutputProfile: string;

/**
 * @since 14.0
 */
export var kCGPDFXInfo: string;

/**
 * @since 14.0
 */
export var kCGPDFXOutputCondition: string;

/**
 * @since 14.0
 */
export var kCGPDFXOutputConditionIdentifier: string;

/**
 * @since 14.0
 */
export var kCGPDFXOutputIntentSubtype: string;

/**
 * @since 14.0
 */
export var kCGPDFXRegistryName: string;

/**
 * @since 26.0
 */
export var kCGPreferredDynamicRange: string;

/**
 * @since 18.0
 */
export var kCGSkipBoostToHDR: string;

/**
 * @since 18.0
 */
export var kCGUse100nitsHLGOOTF: string;

/**
 * @since 18.0
 */
export var kCGUseBT1886ForCoreVideoGamma: string;

/**
 * @since 18.1
 */
export var kCGUseLegacyHDREcosystem: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreGraphics": typeof import("ns:native/ios/CoreGraphics");
	}
}

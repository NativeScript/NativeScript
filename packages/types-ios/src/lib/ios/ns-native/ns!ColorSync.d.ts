/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/ColorSync" {
import type * as interop from "ns:interop";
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

export function ColorSyncAPIVersion(): number;

export const enum ColorSyncAlphaInfo {

	kColorSyncAlphaNone = 0,

	kColorSyncAlphaPremultipliedLast = 1,

	kColorSyncAlphaPremultipliedFirst = 2,

	kColorSyncAlphaLast = 3,

	kColorSyncAlphaFirst = 4,

	kColorSyncAlphaNoneSkipLast = 5,

	kColorSyncAlphaNoneSkipFirst = 6
}

/**
 * @since 16.0
 */
export function ColorSyncCreateCodeFragment(profileSequence: NSArray<any> | any[], options: NSDictionary<any, any>): any;

export const enum ColorSyncDataDepth {

	kColorSync1BitGamut = 1,

	kColorSync8BitInteger = 2,

	kColorSync16BitInteger = 3,

	kColorSync16BitFloat = 4,

	kColorSync32BitInteger = 5,

	kColorSync32BitNamedColorIndex = 6,

	kColorSync32BitFloat = 7,

	kColorSync10BitInteger = 8
}

/**
 * @since 16.0
 */
export function ColorSyncIterateInstalledProfiles(callBack: interop.FunctionReference<(p1: NSDictionary<any, any>, p2: interop.Pointer | interop.Reference<any> | null) => boolean> | null, seed: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, userInfo: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): void;

export interface ColorSyncMD5 {
	digest: interop.Reference<number>;
}
export var ColorSyncMD5: interop.StructType<ColorSyncMD5>;

/**
 * @since 27.0
 */
export function ColorSyncProfileContainsHeadroomAdaptiveGainCurve(profile: any): boolean;

/**
 * @since 16.0
 */
export function ColorSyncProfileContainsTag(prof: any, signature: string): boolean;

/**
 * @since 16.0
 */
export function ColorSyncProfileCopyData(prof: any, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): NSData;

/**
 * @since 16.0
 */
export function ColorSyncProfileCopyDescriptionString(prof: any): string | null;

/**
 * @since 16.0
 */
export function ColorSyncProfileCopyHeader(prof: any): NSData;

/**
 * @since 27.0
 */
export function ColorSyncProfileCopyHeadroomAdaptiveGainCurveInfoDictionary(profile: any): NSDictionary<any, any> | null;

/**
 * @since 27.0
 */
export function ColorSyncProfileCopyHeadroomAdaptiveGainCurveMetadata(profile: any): NSData | null;

/**
 * @since 16.0
 */
export function ColorSyncProfileCopyTag(prof: any, signature: string): NSData | null;

/**
 * @since 16.0
 */
export function ColorSyncProfileCopyTagSignatures(prof: any): NSArray<any> | null;

/**
 * @since 16.0
 */
export function ColorSyncProfileCreate(data: NSData, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 27.0
 */
export function ColorSyncProfileCreateCopyWithHeadroomAdaptiveGainCurveInfoDictionary(profile: any, info: NSDictionary<any, any>): any | null;

/**
 * @since 27.0
 */
export function ColorSyncProfileCreateCopyWithHeadroomAdaptiveGainCurveMetadata(profile: any, data: NSData, options: NSDictionary<any, any> | null): any | null;

/**
 * @since 16.0
 */
export function ColorSyncProfileCreateLink(profileInfo: NSArray<any> | any[], options: NSDictionary<any, any> | null): any | null;

/**
 * @since 16.0
 */
export function ColorSyncProfileCreateMutable(): any | null;

/**
 * @since 16.0
 */
export function ColorSyncProfileCreateMutableCopy(prof: any): any | null;

/**
 * @since 16.0
 */
export function ColorSyncProfileCreateWithName(name: string): any | null;

/**
 * @since 16.0
 */
export function ColorSyncProfileCreateWithURL(url: NSURL, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 26.1
 */
export function ColorSyncProfileCreateWithURLAndOptions(url: NSURL, options: NSDictionary<any, any> | null, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 26.1
 */
export function ColorSyncProfileEstimateGamma(prof: any, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 16.0
 */
export function ColorSyncProfileGetMD5(prof: any): ColorSyncMD5;

/**
 * @since 16.0
 */
export function ColorSyncProfileGetTypeID(): number;

/**
 * @since 16.0
 */
export function ColorSyncProfileGetURL(prof: any, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): NSURL;

/**
 * @since 16.0
 */
export function ColorSyncProfileIsHLGBased(p1: any): boolean;

/**
 * @since 16.0
 */
export function ColorSyncProfileIsMatrixBased(p1: any): boolean;

/**
 * @since 16.0
 */
export function ColorSyncProfileIsPQBased(p1: any): boolean;

/**
 * @since 16.0
 */
export function ColorSyncProfileIsWideGamut(p1: any): boolean;

/**
 * @since 16.0
 */
export function ColorSyncProfileRemoveTag(prof: any, signature: string): void;

/**
 * @since 16.0
 */
export function ColorSyncProfileSetHeader(prof: any, header: NSData): void;

/**
 * @since 16.0
 */
export function ColorSyncProfileSetTag(prof: any, signature: string, data: NSData): void;

/**
 * @since 16.0
 */
export function ColorSyncProfileVerify(prof: any, errors: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null, warnings: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 16.0
 */
export function ColorSyncTransformConvert(transform: any, width: number, height: number, dst: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, dstDepth: ColorSyncDataDepth, dstLayout: number, dstBytesPerRow: number, src: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, srcDepth: ColorSyncDataDepth, srcLayout: number, srcBytesPerRow: number, options: NSDictionary<any, any> | null): boolean;

/**
 * @since 16.0
 */
export function ColorSyncTransformCopyProperty(transform: any, key: any, options: NSDictionary<any, any> | null): any | null;

/**
 * @since 16.0
 */
export function ColorSyncTransformCreate(profileSequence: NSArray<any> | any[] | null, options: NSDictionary<any, any> | null): any | null;

/**
 * @since 16.0
 */
export function ColorSyncTransformGetProfileSequence(transform: any): NSArray<any> | null;

/**
 * @since 16.0
 */
export function ColorSyncTransformGetTypeID(): number;

/**
 * @since 16.0
 */
export function ColorSyncTransformSetProperty(transform: any, key: any, property: any | null): void;

/**
 * @since 16.0
 */
export var kColorSyncACESCGLinearProfile: string;

/**
 * @since 16.0
 */
export var kColorSyncAdobeRGB1998Profile: string;

export const kColorSyncAlphaInfoMask: number;

/**
 * @since 27.0
 */
export var kColorSyncAlternateCurveCount: string;

/**
 * @since 27.0
 */
export var kColorSyncAlternateCurveHeadroomStops: string;

/**
 * @since 27.0
 */
export var kColorSyncAlternateGainCurveInfo: string;

/**
 * @since 27.0
 */
export var kColorSyncBaselineHeadroomStops: string;

/**
 * @since 16.0
 */
export var kColorSyncBestQuality: string;

/**
 * @since 16.0
 */
export var kColorSyncBlackPointCompensation: string;

export const kColorSyncByteOrder16Big: number;

export const kColorSyncByteOrder16Little: number;

export const kColorSyncByteOrder32Big: number;

export const kColorSyncByteOrder32Little: number;

export const kColorSyncByteOrderDefault: number;

export const kColorSyncByteOrderMask: number;

/**
 * @since 27.0
 */
export var kColorSyncCoefficientBlue: string;

/**
 * @since 27.0
 */
export var kColorSyncCoefficientComponent: string;

/**
 * @since 27.0
 */
export var kColorSyncCoefficientGreen: string;

/**
 * @since 27.0
 */
export var kColorSyncCoefficientMaxRGB: string;

/**
 * @since 27.0
 */
export var kColorSyncCoefficientMinRGB: string;

/**
 * @since 27.0
 */
export var kColorSyncCoefficientRed: string;

/**
 * @since 27.0
 */
export var kColorSyncCommonComponentMixing: string;

/**
 * @since 27.0
 */
export var kColorSyncCommonCurveParameters: string;

/**
 * @since 27.0
 */
export var kColorSyncComponentCoefficients: string;

/**
 * @since 27.0
 */
export var kColorSyncComponentMix: string;

/**
 * @since 27.0
 */
export var kColorSyncControlPointSlopes: string;

/**
 * @since 27.0
 */
export var kColorSyncControlPointsX: string;

/**
 * @since 27.0
 */
export var kColorSyncControlPointsY: string;

/**
 * @since 16.0
 */
export var kColorSyncConversion1DLut: string;

/**
 * @since 16.0
 */
export var kColorSyncConversion3DLut: string;

/**
 * @since 16.0
 */
export var kColorSyncConversionBPC: string;

/**
 * @since 16.0
 */
export var kColorSyncConversionChannelID: string;

/**
 * @since 16.0
 */
export var kColorSyncConversionGridPoints: string;

/**
 * @since 16.0
 */
export var kColorSyncConversionInpChan: string;

/**
 * @since 16.0
 */
export var kColorSyncConversionMatrix: string;

/**
 * @since 16.0
 */
export var kColorSyncConversionNDLut: string;

/**
 * @since 16.0
 */
export var kColorSyncConversionOutChan: string;

/**
 * @since 16.0
 */
export var kColorSyncConversionParamCurve0: string;

/**
 * @since 16.0
 */
export var kColorSyncConversionParamCurve1: string;

/**
 * @since 16.0
 */
export var kColorSyncConversionParamCurve2: string;

/**
 * @since 16.0
 */
export var kColorSyncConversionParamCurve3: string;

/**
 * @since 16.0
 */
export var kColorSyncConversionParamCurve4: string;

/**
 * @since 16.0
 */
export var kColorSyncConvertQuality: string;

/**
 * @since 16.0
 */
export var kColorSyncConvertUseExtendedRange: string;

/**
 * @since 27.0
 */
export var kColorSyncCustomHDRReferenceWhite: string;

/**
 * @since 16.0
 */
export var kColorSyncDCIP3Profile: string;

/**
 * @since 16.0
 */
export var kColorSyncDisplayP3Profile: string;

/**
 * @since 26.1
 */
export var kColorSyncDoNotSubstituteProfiles: string;

/**
 * @since 16.0
 */
export var kColorSyncDraftQuality: string;

/**
 * @since 16.0
 */
export var kColorSyncExtendedRange: string;

/**
 * @since 16.0
 */
export var kColorSyncFixedPointRange: string;

/**
 * @since 27.0
 */
export var kColorSyncGainCurveChromaticities: string;

/**
 * @since 16.0
 */
export var kColorSyncGenericCMYKProfile: string;

/**
 * @since 16.0
 */
export var kColorSyncGenericGrayGamma22Profile: string;

/**
 * @since 16.0
 */
export var kColorSyncGenericGrayProfile: string;

/**
 * @since 16.0
 */
export var kColorSyncGenericLabProfile: string;

/**
 * @since 16.0
 */
export var kColorSyncGenericRGBProfile: string;

/**
 * @since 16.0
 */
export var kColorSyncGenericXYZProfile: string;

/**
 * @since 17.0
 */
export var kColorSyncHDRDerivative: string;

/**
 * @since 17.0
 */
export var kColorSyncHLGDerivative: string;

/**
 * @since 27.0
 */
export var kColorSyncHeadroomAdaptiveGainCurveApplicationVersion: string;

/**
 * @since 27.0
 */
export var kColorSyncHeadroomAdaptiveGainCurveColorVolumeTransform: string;

/**
 * @since 27.0
 */
export var kColorSyncHeadroomAdaptiveGainCurveInfo: string;

/**
 * @since 27.0
 */
export var kColorSyncHeadroomAdaptiveToneMappingInfo: string;

/**
 * @since 16.0
 */
export var kColorSyncITUR2020Profile: string;

/**
 * @since 16.0
 */
export var kColorSyncITUR709Profile: string;

/**
 * @since 27.0
 */
export var kColorSyncInterpolateSlopes: string;

/**
 * @since 27.0
 */
export var kColorSyncMaxControlPointIndex: string;

/**
 * @since 16.0
 */
export var kColorSyncNormalQuality: string;

/**
 * @since 17.0
 */
export var kColorSyncPQDerivative: string;

/**
 * @since 16.0
 */
export var kColorSyncProfile: string;

export var kColorSyncProfileCacheSeed: string;

/**
 * @since 16.0
 */
export var kColorSyncProfileClass: string;

/**
 * @since 16.0
 */
export var kColorSyncProfileColorSpace: string;

/**
 * @since 16.0
 */
export var kColorSyncProfileDescription: string;

/**
 * @since 16.0
 */
export var kColorSyncProfileHeader: string;

/**
 * @since 16.0
 */
export var kColorSyncProfileIsValid: string;

/**
 * @since 16.0
 */
export var kColorSyncProfileMD5Digest: string;

/**
 * @since 16.0
 */
export var kColorSyncProfilePCS: string;

/**
 * @since 16.0
 */
export var kColorSyncProfileURL: string;

/**
 * @since 16.0
 */
export var kColorSyncROMMRGBProfile: string;

/**
 * @since 16.0
 */
export var kColorSyncRenderingIntent: string;

/**
 * @since 16.0
 */
export var kColorSyncRenderingIntentAbsolute: string;

/**
 * @since 16.0
 */
export var kColorSyncRenderingIntentPerceptual: string;

/**
 * @since 16.0
 */
export var kColorSyncRenderingIntentRelative: string;

/**
 * @since 16.0
 */
export var kColorSyncRenderingIntentSaturation: string;

/**
 * @since 16.0
 */
export var kColorSyncRenderingIntentUseProfileHeader: string;

/**
 * @since 16.0
 */
export var kColorSyncSRGBProfile: string;

/**
 * @since 16.0
 */
export var kColorSyncSigAToB0Tag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigAToB1Tag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigAToB2Tag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigAbstractClass: string;

/**
 * @since 16.0
 */
export var kColorSyncSigBToA0Tag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigBToA1Tag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigBToA2Tag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigBlueColorantTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigBlueTRCTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigCmykData: string;

/**
 * @since 16.0
 */
export var kColorSyncSigColorSpaceClass: string;

/**
 * @since 16.0
 */
export var kColorSyncSigCopyrightTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigDeviceMfgDescTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigDeviceModelDescTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigDisplayClass: string;

/**
 * @since 16.0
 */
export var kColorSyncSigGamutTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigGrayData: string;

/**
 * @since 16.0
 */
export var kColorSyncSigGrayTRCTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigGreenColorantTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigGreenTRCTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigInputClass: string;

/**
 * @since 16.0
 */
export var kColorSyncSigLabData: string;

/**
 * @since 16.0
 */
export var kColorSyncSigLinkClass: string;

/**
 * @since 16.0
 */
export var kColorSyncSigMediaBlackPointTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigMediaWhitePointTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigNamedColor2Tag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigNamedColorClass: string;

/**
 * @since 16.0
 */
export var kColorSyncSigOutputClass: string;

/**
 * @since 16.0
 */
export var kColorSyncSigPreview0Tag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigPreview1Tag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigPreview2Tag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigProfileDescriptionTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigProfileSequenceDescTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigRedColorantTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigRedTRCTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigRgbData: string;

/**
 * @since 16.0
 */
export var kColorSyncSigTechnologyTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigViewingCondDescTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigViewingConditionsTag: string;

/**
 * @since 16.0
 */
export var kColorSyncSigXYZData: string;

/**
 * @since 16.0
 */
export var kColorSyncTransformCodeFragmentMD5: string;

/**
 * @since 16.0
 */
export var kColorSyncTransformCodeFragmentType: string;

/**
 * @since 16.0
 */
export var kColorSyncTransformCreator: string;

/**
 * @since 16.0
 */
export var kColorSyncTransformDeviceToDevice: string;

/**
 * @since 16.0
 */
export var kColorSyncTransformDeviceToPCS: string;

/**
 * @since 16.0
 */
export var kColorSyncTransformDstSpace: string;

/**
 * @since 16.0
 */
export var kColorSyncTransformFullConversionData: string;

/**
 * @since 16.0
 */
export var kColorSyncTransformGamutCheck: string;

/**
 * @since 16.0
 */
export var kColorSyncTransformInfo: string;

/**
 * @since 16.0
 */
export var kColorSyncTransformPCSToDevice: string;

/**
 * @since 16.0
 */
export var kColorSyncTransformPCSToPCS: string;

/**
 * @since 16.0
 */
export var kColorSyncTransformParametricConversionData: string;

/**
 * @since 16.0
 */
export var kColorSyncTransformProfileSequnce: string;

/**
 * @since 16.0
 */
export var kColorSyncTransformSimplifiedConversionData: string;

/**
 * @since 16.0
 */
export var kColorSyncTransformSrcSpace: string;

/**
 * @since 16.0
 */
export var kColorSyncTransformTag: string;

/**
 * @since 18.0
 */
export var kColorSyncTransformUseITU709OETF: string;

/**
 * @since 16.1
 */
export var kColorSyncWebSafeColorsProfile: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ColorSync": typeof import("ns:native/ios/ColorSync");
	}
}

/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreGraphics.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CoreText" {
import type * as interop from "ns:interop";
import { CFComparisonResult, CFRange, CGAffineTransform, CGPoint, CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { NSArray, NSAttributedString, NSCharacterSet, NSData, NSDictionary, NSError, NSSet, NSURL } from "ns:native/ios/Foundation";
import { UIFont, UIFontDescriptor } from "ns:native/ios/UIKit";
export * from "ns:native/ios/CoreGraphics";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

export interface ALMXGlyphEntry {
	GlyphIndexOffset: number;
	HorizontalAdvance: number;
	XOffsetToHOrigin: number;
	VerticalAdvance: number;
	YOffsetToVOrigin: number;
}
export var ALMXGlyphEntry: interop.StructType<ALMXGlyphEntry>;

export interface AnchorPoint {
	x: number;
	y: number;
}
export var AnchorPoint: interop.StructType<AnchorPoint>;

export interface AnchorPointTable {
	nPoints: number;
	points: interop.Reference<AnchorPoint>;
}
export var AnchorPointTable: interop.StructType<AnchorPointTable>;

export interface AnkrTable {
	version: number;
	flags: number;
	lookupTableOffset: number;
	anchorPointTableOffset: number;
}
export var AnkrTable: interop.StructType<AnkrTable>;

export interface BslnFormat0Part {
	deltas: interop.Reference<number>;
}
export var BslnFormat0Part: interop.StructType<BslnFormat0Part>;

export interface BslnFormat2Part {
	stdGlyph: number;
	ctlPoints: interop.Reference<number>;
}
export var BslnFormat2Part: interop.StructType<BslnFormat2Part>;

export interface CTAdaptiveImageProviding {

	imageForProposedSizeScaleFactorImageOffsetImageSize(proposedSize: CGSize, scaleFactor: number, outImageOffset: interop.Pointer | interop.Reference<CGPoint> | ArrayBufferLike | ArrayBufferView, outImageSize: interop.Pointer | interop.Reference<CGSize> | ArrayBufferLike | ArrayBufferView): any | null;
}
export var CTAdaptiveImageProviding: {

	prototype: CTAdaptiveImageProviding;
};

export const enum CTCharacterCollection {

	kCTCharacterCollectionIdentityMapping = 0,

	kCTCharacterCollectionAdobeCNS1 = 1,

	kCTCharacterCollectionAdobeGB1 = 2,

	kCTCharacterCollectionAdobeJapan1 = 3,

	kCTCharacterCollectionAdobeJapan2 = 4,

	kCTCharacterCollectionAdobeKorea1 = 5,

	kCTIdentityMappingCharacterCollection = 0,

	kCTAdobeCNS1CharacterCollection = 1,

	kCTAdobeGB1CharacterCollection = 2,

	kCTAdobeJapan1CharacterCollection = 3,

	kCTAdobeJapan2CharacterCollection = 4,

	kCTAdobeKorea1CharacterCollection = 5
}

/**
 * @since 15.0
 */
export function CTFontCollectionCopyFontAttribute(collection: any, attributeName: string, options: CTFontCollectionCopyOptions): NSArray<any>;

/**
 * @since 15.0
 */
export function CTFontCollectionCopyFontAttributes(collection: any, attributeNames: NSSet<any>, options: CTFontCollectionCopyOptions): NSArray<any>;

/**
 * @since 12.0
 */
export const enum CTFontCollectionCopyOptions {

	kCTFontCollectionCopyDefaultOptions = 0,

	kCTFontCollectionCopyUnique = 1,

	kCTFontCollectionCopyStandardSort = 2
}

/**
 * @since 3.2
 */
export function CTFontCollectionCreateCopyWithFontDescriptors(original: any, queryDescriptors: NSArray<any> | any[] | null, options: NSDictionary<any, any> | null): any;

/**
 * @since 3.2
 */
export function CTFontCollectionCreateFromAvailableFonts(options: NSDictionary<any, any> | null): any;

/**
 * @since 3.2
 */
export function CTFontCollectionCreateMatchingFontDescriptors(collection: any): NSArray<any> | null;

/**
 * @since 3.2
 */
export function CTFontCollectionCreateMatchingFontDescriptorsSortedWithCallback(collection: any, sortCallback: interop.FunctionReference<(p1: UIFontDescriptor, p2: UIFontDescriptor, p3: interop.Pointer | interop.Reference<any> | null) => CFComparisonResult> | null, refCon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSArray<any> | null;

/**
 * @since 12.0
 */
export function CTFontCollectionCreateMatchingFontDescriptorsWithOptions(collection: any, options: NSDictionary<any, any> | null): NSArray<any> | null;

/**
 * @since 3.2
 */
export function CTFontCollectionCreateWithFontDescriptors(queryDescriptors: NSArray<any> | any[] | null, options: NSDictionary<any, any> | null): any;

/**
 * @since 3.2
 */
export function CTFontCollectionGetTypeID(): number;

/**
 * @since 3.2
 */
export function CTFontCopyAttribute(font: UIFont, attribute: string): any | null;

/**
 * @since 3.2
 */
export function CTFontCopyAvailableTables(font: UIFont, options: CTFontTableOptions): NSArray<any> | null;

/**
 * @since 3.2
 */
export function CTFontCopyCharacterSet(font: UIFont): NSCharacterSet;

/**
 * @since 6.0
 */
export function CTFontCopyDefaultCascadeListForLanguages(font: UIFont, languagePrefList: NSArray<any> | any[] | null): NSArray<any> | null;

/**
 * @since 3.2
 */
export function CTFontCopyDisplayName(font: UIFont): string;

/**
 * @since 3.2
 */
export function CTFontCopyFamilyName(font: UIFont): string;

/**
 * @since 3.2
 */
export function CTFontCopyFeatureSettings(font: UIFont): NSArray<any> | null;

/**
 * @since 3.2
 */
export function CTFontCopyFeatures(font: UIFont): NSArray<any> | null;

/**
 * @since 3.2
 */
export function CTFontCopyFontDescriptor(font: UIFont): UIFontDescriptor;

/**
 * @since 3.2
 */
export function CTFontCopyFullName(font: UIFont): string;

/**
 * @since 3.2
 */
export function CTFontCopyGraphicsFont(font: UIFont, attributes: interop.Pointer | interop.Reference<UIFontDescriptor | null> | ArrayBufferLike | ArrayBufferView | null): any;

/**
 * @since 3.2
 */
export function CTFontCopyLocalizedName(font: UIFont, nameKey: string, actualLanguage: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): string | null;

/**
 * @since 3.2
 */
export function CTFontCopyName(font: UIFont, nameKey: string): string | null;

/**
 * @since 6.0
 */
export function CTFontCopyNameForGlyph(font: UIFont, glyph: number): string | null;

/**
 * @since 3.2
 */
export function CTFontCopyPostScriptName(font: UIFont): string;

/**
 * @since 3.2
 */
export function CTFontCopySupportedLanguages(font: UIFont): NSArray<any>;

/**
 * @since 3.2
 */
export function CTFontCopyTable(font: UIFont, table: number, options: CTFontTableOptions): NSData | null;

/**
 * @since 3.2
 */
export function CTFontCopyTraits(font: UIFont): NSDictionary<any, any>;

/**
 * @since 3.2
 */
export function CTFontCopyVariation(font: UIFont): NSDictionary<any, any> | null;

/**
 * @since 3.2
 */
export function CTFontCopyVariationAxes(font: UIFont): NSArray<any> | null;

/**
 * @since 3.2
 */
export function CTFontCreateCopyWithAttributes(font: UIFont, size: number, matrix: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, attributes: UIFontDescriptor | null): UIFont;

/**
 * @since 3.2
 */
export function CTFontCreateCopyWithFamily(font: UIFont, size: number, matrix: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, family: string): UIFont | null;

/**
 * @since 3.2
 */
export function CTFontCreateCopyWithSymbolicTraits(font: UIFont, size: number, matrix: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, symTraitValue: CTFontSymbolicTraits, symTraitMask: CTFontSymbolicTraits): UIFont | null;

/**
 * @since 3.2
 */
export function CTFontCreateForString(currentFont: UIFont, string: string, range: CFRange): UIFont;

/**
 * @since 7.0
 */
export function CTFontCreateForStringWithLanguage(currentFont: UIFont, string: string, range: CFRange, language: string | null): UIFont;

/**
 * @since 3.2
 */
export function CTFontCreatePathForGlyph(font: UIFont, glyph: number, matrix: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 3.2
 */
export function CTFontCreateUIFontForLanguage(uiType: CTFontUIFontType, size: number, language: string | null): UIFont | null;

/**
 * @since 3.2
 */
export function CTFontCreateWithFontDescriptor(descriptor: UIFontDescriptor, size: number, matrix: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null): UIFont;

/**
 * @since 3.2
 */
export function CTFontCreateWithFontDescriptorAndOptions(descriptor: UIFontDescriptor, size: number, matrix: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, options: CTFontOptions): UIFont;

/**
 * @since 3.2
 */
export function CTFontCreateWithGraphicsFont(graphicsFont: any, size: number, matrix: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, attributes: UIFontDescriptor | null): UIFont;

/**
 * @since 3.2
 */
export function CTFontCreateWithName(name: string, size: number, matrix: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null): UIFont;

/**
 * @since 3.2
 */
export function CTFontCreateWithNameAndOptions(name: string, size: number, matrix: interop.Pointer | interop.Reference<CGAffineTransform> | ArrayBufferLike | ArrayBufferView | null, options: CTFontOptions): UIFont;

/**
 * @since 3.2
 */
export function CTFontDescriptorCopyAttribute(descriptor: UIFontDescriptor, attribute: string): any | null;

/**
 * @since 3.2
 */
export function CTFontDescriptorCopyAttributes(descriptor: UIFontDescriptor): NSDictionary<any, any>;

/**
 * @since 3.2
 */
export function CTFontDescriptorCopyLocalizedAttribute(descriptor: UIFontDescriptor, attribute: string, language: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 3.2
 */
export function CTFontDescriptorCreateCopyWithAttributes(original: UIFontDescriptor, attributes: NSDictionary<any, any>): UIFontDescriptor;

/**
 * @since 7.0
 */
export function CTFontDescriptorCreateCopyWithFamily(original: UIFontDescriptor, family: string): UIFontDescriptor | null;

/**
 * @since 3.2
 */
export function CTFontDescriptorCreateCopyWithFeature(original: UIFontDescriptor, featureTypeIdentifier: number, featureSelectorIdentifier: number): UIFontDescriptor;

/**
 * @since 7.0
 */
export function CTFontDescriptorCreateCopyWithSymbolicTraits(original: UIFontDescriptor, symTraitValue: CTFontSymbolicTraits, symTraitMask: CTFontSymbolicTraits): UIFontDescriptor | null;

/**
 * @since 3.2
 */
export function CTFontDescriptorCreateCopyWithVariation(original: UIFontDescriptor, variationIdentifier: number, variationValue: number): UIFontDescriptor;

/**
 * @since 3.2
 */
export function CTFontDescriptorCreateMatchingFontDescriptor(descriptor: UIFontDescriptor, mandatoryAttributes: NSSet<any> | null): UIFontDescriptor | null;

/**
 * @since 3.2
 */
export function CTFontDescriptorCreateMatchingFontDescriptors(descriptor: UIFontDescriptor, mandatoryAttributes: NSSet<any> | null): NSArray<any> | null;

/**
 * @since 3.2
 */
export function CTFontDescriptorCreateWithAttributes(attributes: NSDictionary<any, any>): UIFontDescriptor;

/**
 * @since 3.2
 */
export function CTFontDescriptorCreateWithNameAndSize(name: string, size: number): UIFontDescriptor;

/**
 * @since 3.2
 */
export function CTFontDescriptorGetTypeID(): number;

/**
 * @since 6.0
 */
export function CTFontDescriptorMatchFontDescriptorsWithProgressHandler(descriptors: NSArray<any> | any[], mandatoryAttributes: NSSet<any> | null, progressBlock: (p1: CTFontDescriptorMatchingState, p2: NSDictionary<any, any>) => boolean): boolean;

export const enum CTFontDescriptorMatchingState {

	kCTFontDescriptorMatchingDidBegin = 0,

	kCTFontDescriptorMatchingDidFinish = 1,

	kCTFontDescriptorMatchingWillBeginQuerying = 2,

	kCTFontDescriptorMatchingStalled = 3,

	kCTFontDescriptorMatchingWillBeginDownloading = 4,

	kCTFontDescriptorMatchingDownloading = 5,

	kCTFontDescriptorMatchingDidFinishDownloading = 6,

	kCTFontDescriptorMatchingDidMatch = 7,

	kCTFontDescriptorMatchingDidFailWithError = 8
}

/**
 * @since 4.2
 */
export function CTFontDrawGlyphs(font: UIFont, glyphs: interop.Reference<number>, positions: interop.Reference<CGPoint>, count: number, context: any): void;

/**
 * @since 18.0
 */
export function CTFontDrawImageFromAdaptiveImageProviderAtPoint(font: UIFont, provider: CTAdaptiveImageProviding, point: CGPoint, context: any): void;

export const enum CTFontFormat {

	kCTFontFormatUnrecognized = 0,

	kCTFontFormatOpenTypePostScript = 1,

	kCTFontFormatOpenTypeTrueType = 2,

	kCTFontFormatTrueType = 3,

	kCTFontFormatPostScript = 4,

	kCTFontFormatBitmap = 5
}

/**
 * @since 3.2
 */
export function CTFontGetAdvancesForGlyphs(font: UIFont, orientation: CTFontOrientation, glyphs: interop.Reference<number>, advances: interop.Reference<CGSize> | null, count: number): number;

/**
 * @since 3.2
 */
export function CTFontGetAscent(font: UIFont): number;

/**
 * @since 3.2
 */
export function CTFontGetBoundingBox(font: UIFont): CGRect;

/**
 * @since 3.2
 */
export function CTFontGetBoundingRectsForGlyphs(font: UIFont, orientation: CTFontOrientation, glyphs: interop.Reference<number>, boundingRects: interop.Reference<CGRect> | null, count: number): CGRect;

/**
 * @since 3.2
 */
export function CTFontGetCapHeight(font: UIFont): number;

/**
 * @since 3.2
 */
export function CTFontGetDescent(font: UIFont): number;

/**
 * @since 3.2
 */
export function CTFontGetGlyphCount(font: UIFont): number;

/**
 * @since 3.2
 */
export function CTFontGetGlyphWithName(font: UIFont, glyphName: string): number;

/**
 * @since 3.2
 */
export function CTFontGetGlyphsForCharacters(font: UIFont, characters: interop.Reference<number>, glyphs: interop.Reference<number>, count: number): boolean;

/**
 * @since 3.2
 */
export function CTFontGetLeading(font: UIFont): number;

/**
 * @since 3.2
 */
export function CTFontGetLigatureCaretPositions(font: UIFont, glyph: number, positions: interop.Reference<number> | null, maxPositions: number): number;

/**
 * @since 3.2
 */
export function CTFontGetMatrix(font: UIFont): CGAffineTransform;

/**
 * @since 6.0
 */
export function CTFontGetOpticalBoundsForGlyphs(font: UIFont, glyphs: interop.Reference<number>, boundingRects: interop.Reference<CGRect> | null, count: number, options: number): CGRect;

/**
 * @since 3.2
 */
export function CTFontGetSize(font: UIFont): number;

/**
 * @since 3.2
 */
export function CTFontGetSlantAngle(font: UIFont): number;

/**
 * @since 3.2
 */
export function CTFontGetStringEncoding(font: UIFont): number;

/**
 * @since 3.2
 */
export function CTFontGetSymbolicTraits(font: UIFont): CTFontSymbolicTraits;

/**
 * @since 3.2
 */
export function CTFontGetTypeID(): number;

/**
 * @since 18.0
 */
export function CTFontGetTypographicBoundsForAdaptiveImageProvider(font: UIFont, provider: CTAdaptiveImageProviding | null): CGRect;

/**
 * @since 13.0
 */
export function CTFontGetUIFontType(font: UIFont): CTFontUIFontType;

/**
 * @since 3.2
 */
export function CTFontGetUnderlinePosition(font: UIFont): number;

/**
 * @since 3.2
 */
export function CTFontGetUnderlineThickness(font: UIFont): number;

/**
 * @since 3.2
 */
export function CTFontGetUnitsPerEm(font: UIFont): number;

/**
 * @since 3.2
 */
export function CTFontGetVerticalTranslationsForGlyphs(font: UIFont, glyphs: interop.Reference<number>, translations: interop.Reference<CGSize>, count: number): void;

/**
 * @since 3.2
 */
export function CTFontGetXHeight(font: UIFont): number;

/**
 * @since 13.0
 */
export function CTFontHasTable(font: UIFont, tag: number): boolean;

export const enum CTFontManagerAutoActivationSetting {

	kCTFontManagerAutoActivationDefault = 0,

	kCTFontManagerAutoActivationDisabled = 1,

	kCTFontManagerAutoActivationEnabled = 2,

	kCTFontManagerAutoActivationPromptUser = 3
}

/**
 * @since 10.0
 */
export function CTFontManagerCopyAvailableFontFamilyNames(): NSArray<any>;

/**
 * @since 10.0
 */
export function CTFontManagerCopyAvailablePostScriptNames(): NSArray<any>;

/**
 * @since 13.0
 */
export function CTFontManagerCopyRegisteredFontDescriptors(scope: CTFontManagerScope, enabled: boolean): NSArray<any>;

/**
 * @since 7.0
 */
export function CTFontManagerCreateFontDescriptorFromData(data: NSData): UIFontDescriptor | null;

/**
 * @since 11.0
 */
export function CTFontManagerCreateFontDescriptorsFromData(data: NSData): NSArray<any>;

/**
 * @since 7.0
 */
export function CTFontManagerCreateFontDescriptorsFromURL(fileURL: NSURL): NSArray<any> | null;

export const enum CTFontManagerError {

	kCTFontManagerErrorFileNotFound = 101,

	kCTFontManagerErrorInsufficientPermissions = 102,

	kCTFontManagerErrorUnrecognizedFormat = 103,

	kCTFontManagerErrorInvalidFontData = 104,

	kCTFontManagerErrorAlreadyRegistered = 105,

	kCTFontManagerErrorExceededResourceLimit = 106,

	kCTFontManagerErrorAssetNotFound = 107,

	kCTFontManagerErrorNotRegistered = 201,

	kCTFontManagerErrorInUse = 202,

	kCTFontManagerErrorSystemRequired = 203,

	kCTFontManagerErrorRegistrationFailed = 301,

	kCTFontManagerErrorMissingEntitlement = 302,

	kCTFontManagerErrorInsufficientInfo = 303,

	kCTFontManagerErrorCancelledByUser = 304,

	kCTFontManagerErrorDuplicatedName = 305,

	kCTFontManagerErrorInvalidFilePath = 306,

	kCTFontManagerErrorUnsupportedScope = 307
}

/**
 * @since 13.0
 */
export function CTFontManagerRegisterFontDescriptors(fontDescriptors: NSArray<any> | any[], scope: CTFontManagerScope, enabled: boolean, registrationHandler: (p1: NSArray<any>, p2: boolean) => boolean | null): void;

/**
 * @since 13.0
 */
export function CTFontManagerRegisterFontURLs(fontURLs: NSArray<any> | any[], scope: CTFontManagerScope, enabled: boolean, registrationHandler: (p1: NSArray<any>, p2: boolean) => boolean | null): void;

/**
 * @since 4.1
 */
export function CTFontManagerRegisterFontsForURL(fontURL: NSURL, scope: CTFontManagerScope, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 4.1
 * @deprecated 13.0
 */
export function CTFontManagerRegisterFontsForURLs(fontURLs: NSArray<any> | any[], scope: CTFontManagerScope, errors: interop.Pointer | interop.Reference<NSArray<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 13.0
 */
export function CTFontManagerRegisterFontsWithAssetNames(fontAssetNames: NSArray<any> | any[], bundle: any | null, scope: CTFontManagerScope, enabled: boolean, registrationHandler: (p1: NSArray<any>, p2: boolean) => boolean | null): void;

/**
 * @since 4.1
 * @deprecated 18
 */
export function CTFontManagerRegisterGraphicsFont(font: any, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 13.0
 */
export function CTFontManagerRequestFonts(fontDescriptors: NSArray<any> | any[], completionHandler: (p1: NSArray<any>) => void): void;

export const enum CTFontManagerScope {

	kCTFontManagerScopeNone = 0,

	kCTFontManagerScopeProcess = 1,

	kCTFontManagerScopePersistent = 2,

	kCTFontManagerScopeSession = 3,

	kCTFontManagerScopeUser = 2
}

/**
 * @since 13.0
 */
export function CTFontManagerUnregisterFontDescriptors(fontDescriptors: NSArray<any> | any[], scope: CTFontManagerScope, registrationHandler: (p1: NSArray<any>, p2: boolean) => boolean | null): void;

/**
 * @since 13.0
 */
export function CTFontManagerUnregisterFontURLs(fontURLs: NSArray<any> | any[], scope: CTFontManagerScope, registrationHandler: (p1: NSArray<any>, p2: boolean) => boolean | null): void;

/**
 * @since 4.1
 */
export function CTFontManagerUnregisterFontsForURL(fontURL: NSURL, scope: CTFontManagerScope, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 4.1
 * @deprecated 13.0
 */
export function CTFontManagerUnregisterFontsForURLs(fontURLs: NSArray<any> | any[], scope: CTFontManagerScope, errors: interop.Pointer | interop.Reference<NSArray<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 4.1
 * @deprecated 18
 */
export function CTFontManagerUnregisterGraphicsFont(font: any, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

export const enum CTFontOptions {

	kCTFontOptionsDefault = 0,

	kCTFontOptionsPreventAutoActivation = 1,

	kCTFontOptionsPreventAutoDownload = 2,

	kCTFontOptionsPreferSystemFont = 4
}

export const enum CTFontOrientation {

	kCTFontOrientationDefault = 0,

	kCTFontOrientationHorizontal = 1,

	kCTFontOrientationVertical = 2,

	kCTFontDefaultOrientation = 0,

	kCTFontHorizontalOrientation = 1,

	kCTFontVerticalOrientation = 2
}

export const enum CTFontStylisticClass {

	kCTFontClassUnknown = 0,

	kCTFontClassOldStyleSerifs = 268435456,

	kCTFontClassTransitionalSerifs = 536870912,

	kCTFontClassModernSerifs = 805306368,

	kCTFontClassClarendonSerifs = 1073741824,

	kCTFontClassSlabSerifs = 1342177280,

	kCTFontClassFreeformSerifs = 1879048192,

	kCTFontClassSansSerif = 2147483648,

	kCTFontClassOrnamentals = 2415919104,

	kCTFontClassScripts = 2684354560,

	kCTFontClassSymbolic = 3221225472,

	kCTFontUnknownClass = 0,

	kCTFontOldStyleSerifsClass = 268435456,

	kCTFontTransitionalSerifsClass = 536870912,

	kCTFontModernSerifsClass = 805306368,

	kCTFontClarendonSerifsClass = 1073741824,

	kCTFontSlabSerifsClass = 1342177280,

	kCTFontFreeformSerifsClass = 1879048192,

	kCTFontSansSerifClass = 2147483648,

	kCTFontOrnamentalsClass = 2415919104,

	kCTFontScriptsClass = 2684354560,

	kCTFontSymbolicClass = 3221225472
}

export const enum CTFontSymbolicTraits {

	kCTFontTraitItalic = 1,

	kCTFontTraitBold = 2,

	kCTFontTraitExpanded = 32,

	kCTFontTraitCondensed = 64,

	kCTFontTraitMonoSpace = 1024,

	kCTFontTraitVertical = 2048,

	kCTFontTraitUIOptimized = 4096,

	kCTFontTraitColorGlyphs = 8192,

	kCTFontTraitComposite = 16384,

	kCTFontTraitClassMask = 4026531840,

	kCTFontItalicTrait = 1,

	kCTFontBoldTrait = 2,

	kCTFontExpandedTrait = 32,

	kCTFontCondensedTrait = 64,

	kCTFontMonoSpaceTrait = 1024,

	kCTFontVerticalTrait = 2048,

	kCTFontUIOptimizedTrait = 4096,

	kCTFontColorGlyphsTrait = 8192,

	kCTFontCompositeTrait = 16384,

	kCTFontClassMaskTrait = 4026531840
}

export const enum CTFontTableOptions {

	kCTFontTableOptionNoOptions = 0,

	kCTFontTableOptionExcludeSynthetic = 1
}

export const enum CTFontUIFontType {

	kCTFontUIFontNone = 4294967295,

	kCTFontUIFontUser = 0,

	kCTFontUIFontUserFixedPitch = 1,

	kCTFontUIFontSystem = 2,

	kCTFontUIFontEmphasizedSystem = 3,

	kCTFontUIFontSmallSystem = 4,

	kCTFontUIFontSmallEmphasizedSystem = 5,

	kCTFontUIFontMiniSystem = 6,

	kCTFontUIFontMiniEmphasizedSystem = 7,

	kCTFontUIFontViews = 8,

	kCTFontUIFontApplication = 9,

	kCTFontUIFontLabel = 10,

	kCTFontUIFontMenuTitle = 11,

	kCTFontUIFontMenuItem = 12,

	kCTFontUIFontMenuItemMark = 13,

	kCTFontUIFontMenuItemCmdKey = 14,

	kCTFontUIFontWindowTitle = 15,

	kCTFontUIFontPushButton = 16,

	kCTFontUIFontUtilityWindowTitle = 17,

	kCTFontUIFontAlertHeader = 18,

	kCTFontUIFontSystemDetail = 19,

	kCTFontUIFontEmphasizedSystemDetail = 20,

	kCTFontUIFontToolbar = 21,

	kCTFontUIFontSmallToolbar = 22,

	kCTFontUIFontMessage = 23,

	kCTFontUIFontPalette = 24,

	kCTFontUIFontToolTip = 25,

	kCTFontUIFontControlContent = 26,

	kCTFontNoFontType = 4294967295,

	kCTFontUserFontType = 0,

	kCTFontUserFixedPitchFontType = 1,

	kCTFontSystemFontType = 2,

	kCTFontEmphasizedSystemFontType = 3,

	kCTFontSmallSystemFontType = 4,

	kCTFontSmallEmphasizedSystemFontType = 5,

	kCTFontMiniSystemFontType = 6,

	kCTFontMiniEmphasizedSystemFontType = 7,

	kCTFontViewsFontType = 8,

	kCTFontApplicationFontType = 9,

	kCTFontLabelFontType = 10,

	kCTFontMenuTitleFontType = 11,

	kCTFontMenuItemFontType = 12,

	kCTFontMenuItemMarkFontType = 13,

	kCTFontMenuItemCmdKeyFontType = 14,

	kCTFontWindowTitleFontType = 15,

	kCTFontPushButtonFontType = 16,

	kCTFontUtilityWindowTitleFontType = 17,

	kCTFontAlertHeaderFontType = 18,

	kCTFontSystemDetailFontType = 19,

	kCTFontEmphasizedSystemDetailFontType = 20,

	kCTFontToolbarFontType = 21,

	kCTFontSmallToolbarFontType = 22,

	kCTFontMessageFontType = 23,

	kCTFontPaletteFontType = 24,

	kCTFontToolTipFontType = 25,

	kCTFontControlContentFontType = 26
}

/**
 * @since 3.2
 */
export function CTFrameDraw(frame: any, context: any): void;

/**
 * @since 3.2
 */
export function CTFrameGetFrameAttributes(frame: any): NSDictionary<any, any> | null;

/**
 * @since 3.2
 */
export function CTFrameGetLineOrigins(frame: any, range: CFRange, origins: interop.Reference<CGPoint>): void;

/**
 * @since 3.2
 */
export function CTFrameGetLines(frame: any): NSArray<any>;

/**
 * @since 3.2
 */
export function CTFrameGetPath(frame: any): any;

/**
 * @since 3.2
 */
export function CTFrameGetStringRange(frame: any): CFRange;

/**
 * @since 3.2
 */
export function CTFrameGetTypeID(): number;

/**
 * @since 3.2
 */
export function CTFrameGetVisibleStringRange(frame: any): CFRange;

export const enum CTFramePathFillRule {

	kCTFramePathFillEvenOdd = 0,

	kCTFramePathFillWindingNumber = 1
}

export const enum CTFrameProgression {

	kCTFrameProgressionTopToBottom = 0,

	kCTFrameProgressionRightToLeft = 1,

	kCTFrameProgressionLeftToRight = 2
}

/**
 * @since 3.2
 */
export function CTFramesetterCreateFrame(framesetter: any, stringRange: CFRange, path: any, frameAttributes: NSDictionary<any, any> | null): any;

/**
 * @since 3.2
 */
export function CTFramesetterCreateWithAttributedString(attrString: NSAttributedString): any;

/**
 * @since 12.0
 */
export function CTFramesetterCreateWithTypesetter(typesetter: any): any;

/**
 * @since 3.2
 */
export function CTFramesetterGetTypeID(): number;

/**
 * @since 3.2
 */
export function CTFramesetterGetTypesetter(framesetter: any): any;

/**
 * @since 3.2
 */
export function CTFramesetterSuggestFrameSizeWithConstraints(framesetter: any, stringRange: CFRange, frameAttributes: NSDictionary<any, any> | null, constraints: CGSize, fitRange: interop.Pointer | interop.Reference<CFRange> | ArrayBufferLike | ArrayBufferView | null): CGSize;

/**
 * @since 3.2
 * @deprecated 14.0
 */
export function CTGetCoreTextVersion(): number;

/**
 * @since 3.2
 */
export function CTGlyphInfoCreateWithCharacterIdentifier(cid: number, collection: CTCharacterCollection, baseString: string): any | null;

/**
 * @since 3.2
 */
export function CTGlyphInfoCreateWithGlyph(glyph: number, font: UIFont, baseString: string): any | null;

/**
 * @since 3.2
 */
export function CTGlyphInfoCreateWithGlyphName(glyphName: string, font: UIFont, baseString: string): any | null;

/**
 * @since 3.2
 */
export function CTGlyphInfoGetCharacterCollection(glyphInfo: any): CTCharacterCollection;

/**
 * @since 3.2
 */
export function CTGlyphInfoGetCharacterIdentifier(glyphInfo: any): number;

/**
 * @since 13.0
 */
export function CTGlyphInfoGetGlyph(glyphInfo: any): number;

/**
 * @since 3.2
 */
export function CTGlyphInfoGetGlyphName(glyphInfo: any): string | null;

/**
 * @since 3.2
 */
export function CTGlyphInfoGetTypeID(): number;

export const enum CTLineBoundsOptions {

	kCTLineBoundsExcludeTypographicLeading = 1,

	kCTLineBoundsExcludeTypographicShifts = 2,

	kCTLineBoundsUseHangingPunctuation = 4,

	kCTLineBoundsUseGlyphPathBounds = 8,

	kCTLineBoundsUseOpticalBounds = 16,

	kCTLineBoundsIncludeLanguageExtents = 32
}

export const enum CTLineBreakMode {

	kCTLineBreakByWordWrapping = 0,

	kCTLineBreakByCharWrapping = 1,

	kCTLineBreakByClipping = 2,

	kCTLineBreakByTruncatingHead = 3,

	kCTLineBreakByTruncatingTail = 4,

	kCTLineBreakByTruncatingMiddle = 5
}

/**
 * @since 3.2
 */
export function CTLineCreateJustifiedLine(line: any, justificationFactor: number, justificationWidth: number): any | null;

/**
 * @since 3.2
 */
export function CTLineCreateTruncatedLine(line: any, width: number, truncationType: CTLineTruncationType, truncationToken: any | null): any | null;

/**
 * @since 3.2
 */
export function CTLineCreateWithAttributedString(attrString: NSAttributedString): any;

/**
 * @since 3.2
 */
export function CTLineDraw(line: any, context: any): void;

/**
 * @since 9.0
 */
export function CTLineEnumerateCaretOffsets(line: any, block: (p1: number, p2: number, p3: boolean, p4: interop.Pointer | interop.Reference<boolean> | null) => void): void;

/**
 * @since 6.0
 */
export function CTLineGetBoundsWithOptions(line: any, options: CTLineBoundsOptions): CGRect;

/**
 * @since 3.2
 */
export function CTLineGetGlyphCount(line: any): number;

/**
 * @since 3.2
 */
export function CTLineGetGlyphRuns(line: any): NSArray<any>;

/**
 * @since 3.2
 */
export function CTLineGetImageBounds(line: any, context: any | null): CGRect;

/**
 * @since 3.2
 */
export function CTLineGetOffsetForStringIndex(line: any, charIndex: number, secondaryOffset: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 3.2
 */
export function CTLineGetPenOffsetForFlush(line: any, flushFactor: number, flushWidth: number): number;

/**
 * @since 3.2
 */
export function CTLineGetStringIndexForPosition(line: any, position: CGPoint): number;

/**
 * @since 3.2
 */
export function CTLineGetStringRange(line: any): CFRange;

/**
 * @since 3.2
 */
export function CTLineGetTrailingWhitespaceWidth(line: any): number;

/**
 * @since 3.2
 */
export function CTLineGetTypeID(): number;

/**
 * @since 3.2
 */
export function CTLineGetTypographicBounds(line: any, ascent: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, descent: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, leading: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum CTLineTruncationType {

	kCTLineTruncationStart = 0,

	kCTLineTruncationEnd = 1,

	kCTLineTruncationMiddle = 2
}

/**
 * @since 3.2
 */
export function CTParagraphStyleCreate(settings: interop.Pointer | interop.Reference<CTParagraphStyleSetting> | ArrayBufferLike | ArrayBufferView | null, settingCount: number): any;

/**
 * @since 3.2
 */
export function CTParagraphStyleCreateCopy(paragraphStyle: any): any;

/**
 * @since 3.2
 */
export function CTParagraphStyleGetTypeID(): number;

/**
 * @since 3.2
 */
export function CTParagraphStyleGetValueForSpecifier(paragraphStyle: any, spec: CTParagraphStyleSpecifier, valueBufferSize: number, valueBuffer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): boolean;

export interface CTParagraphStyleSetting {
	spec: CTParagraphStyleSpecifier;
	valueSize: number;
	value: interop.Pointer | interop.Reference<any> | null;
}
export var CTParagraphStyleSetting: interop.StructType<CTParagraphStyleSetting>;

export const enum CTParagraphStyleSpecifier {

	kCTParagraphStyleSpecifierAlignment = 0,

	kCTParagraphStyleSpecifierFirstLineHeadIndent = 1,

	kCTParagraphStyleSpecifierHeadIndent = 2,

	kCTParagraphStyleSpecifierTailIndent = 3,

	kCTParagraphStyleSpecifierTabStops = 4,

	kCTParagraphStyleSpecifierDefaultTabInterval = 5,

	kCTParagraphStyleSpecifierLineBreakMode = 6,

	kCTParagraphStyleSpecifierLineHeightMultiple = 7,

	kCTParagraphStyleSpecifierMaximumLineHeight = 8,

	kCTParagraphStyleSpecifierMinimumLineHeight = 9,

	kCTParagraphStyleSpecifierLineSpacing = 10,

	kCTParagraphStyleSpecifierParagraphSpacing = 11,

	kCTParagraphStyleSpecifierParagraphSpacingBefore = 12,

	kCTParagraphStyleSpecifierBaseWritingDirection = 13,

	kCTParagraphStyleSpecifierMaximumLineSpacing = 14,

	kCTParagraphStyleSpecifierMinimumLineSpacing = 15,

	kCTParagraphStyleSpecifierLineSpacingAdjustment = 16,

	kCTParagraphStyleSpecifierLineBoundsOptions = 17,

	kCTParagraphStyleSpecifierCount = 18
}

/**
 * @since 8.0
 */
export const enum CTRubyAlignment {

	kCTRubyAlignmentInvalid = 255,

	kCTRubyAlignmentAuto = 0,

	kCTRubyAlignmentStart = 1,

	kCTRubyAlignmentCenter = 2,

	kCTRubyAlignmentEnd = 3,

	kCTRubyAlignmentDistributeLetter = 4,

	kCTRubyAlignmentDistributeSpace = 5,

	kCTRubyAlignmentLineEdge = 6
}

/**
 * @since 8.0
 */
export function CTRubyAnnotationCreate(alignment: CTRubyAlignment, overhang: CTRubyOverhang, sizeFactor: number, text: interop.Reference<string | null>): any;

/**
 * @since 8.0
 */
export function CTRubyAnnotationCreateCopy(rubyAnnotation: any): any;

/**
 * @since 10.0
 */
export function CTRubyAnnotationCreateWithAttributes(alignment: CTRubyAlignment, overhang: CTRubyOverhang, position: CTRubyPosition, string: string, attributes: NSDictionary<any, any>): any;

/**
 * @since 8.0
 */
export function CTRubyAnnotationGetAlignment(rubyAnnotation: any): CTRubyAlignment;

/**
 * @since 8.0
 */
export function CTRubyAnnotationGetOverhang(rubyAnnotation: any): CTRubyOverhang;

/**
 * @since 8.0
 */
export function CTRubyAnnotationGetSizeFactor(rubyAnnotation: any): number;

/**
 * @since 8.0
 */
export function CTRubyAnnotationGetTextForPosition(rubyAnnotation: any, position: CTRubyPosition): string | null;

/**
 * @since 8.0
 */
export function CTRubyAnnotationGetTypeID(): number;

/**
 * @since 8.0
 */
export const enum CTRubyOverhang {

	kCTRubyOverhangInvalid = 255,

	kCTRubyOverhangAuto = 0,

	kCTRubyOverhangStart = 1,

	kCTRubyOverhangEnd = 2,

	kCTRubyOverhangNone = 3
}

/**
 * @since 8.0
 */
export const enum CTRubyPosition {

	kCTRubyPositionBefore = 0,

	kCTRubyPositionAfter = 1,

	kCTRubyPositionInterCharacter = 2,

	kCTRubyPositionInline = 3,

	kCTRubyPositionCount = 4
}

export interface CTRunDelegateCallbacks {
	version: number;
	dealloc: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	getAscent: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	getDescent: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	getWidth: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
}
export var CTRunDelegateCallbacks: interop.StructType<CTRunDelegateCallbacks>;

/**
 * @since 3.2
 */
export function CTRunDelegateCreate(callbacks: interop.Pointer | interop.Reference<CTRunDelegateCallbacks> | ArrayBufferLike | ArrayBufferView, refCon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 3.2
 */
export function CTRunDelegateGetRefCon(runDelegate: any): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 3.2
 */
export function CTRunDelegateGetTypeID(): number;

/**
 * @since 3.2
 */
export function CTRunDraw(run: any, context: any, range: CFRange): void;

/**
 * @since 3.2
 */
export function CTRunGetAdvances(run: any, range: CFRange, buffer: interop.Reference<CGSize>): void;

/**
 * @since 3.2
 */
export function CTRunGetAdvancesPtr(run: any): interop.Pointer | interop.Reference<CGSize> | null;

/**
 * @since 3.2
 */
export function CTRunGetAttributes(run: any): NSDictionary<any, any>;

/**
 * @since 9.0
 */
export function CTRunGetBaseAdvancesAndOrigins(runRef: any, range: CFRange, advancesBuffer: interop.Reference<CGSize> | null, originsBuffer: interop.Reference<CGPoint> | null): void;

/**
 * @since 3.2
 */
export function CTRunGetGlyphCount(run: any): number;

/**
 * @since 3.2
 */
export function CTRunGetGlyphs(run: any, range: CFRange, buffer: interop.Reference<number>): void;

/**
 * @since 3.2
 */
export function CTRunGetGlyphsPtr(run: any): interop.Pointer | interop.Reference<number> | null;

/**
 * @since 3.2
 */
export function CTRunGetImageBounds(run: any, context: any | null, range: CFRange): CGRect;

/**
 * @since 3.2
 */
export function CTRunGetPositions(run: any, range: CFRange, buffer: interop.Reference<CGPoint>): void;

/**
 * @since 3.2
 */
export function CTRunGetPositionsPtr(run: any): interop.Pointer | interop.Reference<CGPoint> | null;

/**
 * @since 3.2
 */
export function CTRunGetStatus(run: any): CTRunStatus;

/**
 * @since 3.2
 */
export function CTRunGetStringIndices(run: any, range: CFRange, buffer: interop.Reference<number>): void;

/**
 * @since 3.2
 */
export function CTRunGetStringIndicesPtr(run: any): interop.Pointer | interop.Reference<number> | null;

/**
 * @since 3.2
 */
export function CTRunGetStringRange(run: any): CFRange;

/**
 * @since 3.2
 */
export function CTRunGetTextMatrix(run: any): CGAffineTransform;

/**
 * @since 3.2
 */
export function CTRunGetTypeID(): number;

/**
 * @since 3.2
 */
export function CTRunGetTypographicBounds(run: any, range: CFRange, ascent: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, descent: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, leading: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum CTRunStatus {

	kCTRunStatusNoStatus = 0,

	kCTRunStatusRightToLeft = 1,

	kCTRunStatusNonMonotonic = 2,

	kCTRunStatusHasNonIdentityMatrix = 4
}

export const enum CTTextAlignment {

	kCTTextAlignmentLeft = 0,

	kCTTextAlignmentRight = 1,

	kCTTextAlignmentCenter = 2,

	kCTTextAlignmentJustified = 3,

	kCTTextAlignmentNatural = 4,

	kCTLeftTextAlignment = 0,

	kCTRightTextAlignment = 1,

	kCTCenterTextAlignment = 2,

	kCTJustifiedTextAlignment = 3,

	kCTNaturalTextAlignment = 4
}

/**
 * @since 3.2
 */
export function CTTextTabCreate(alignment: CTTextAlignment, location: number, options: NSDictionary<any, any> | null): any;

/**
 * @since 3.2
 */
export function CTTextTabGetAlignment(tab: any): CTTextAlignment;

/**
 * @since 3.2
 */
export function CTTextTabGetLocation(tab: any): number;

/**
 * @since 3.2
 */
export function CTTextTabGetOptions(tab: any): NSDictionary<any, any> | null;

/**
 * @since 3.2
 */
export function CTTextTabGetTypeID(): number;

/**
 * @since 3.2
 */
export function CTTypesetterCreateLine(typesetter: any, stringRange: CFRange): any;

/**
 * @since 3.2
 */
export function CTTypesetterCreateLineWithOffset(typesetter: any, stringRange: CFRange, offset: number): any;

/**
 * @since 3.2
 */
export function CTTypesetterCreateWithAttributedString(string: NSAttributedString): any;

/**
 * @since 3.2
 */
export function CTTypesetterCreateWithAttributedStringAndOptions(string: NSAttributedString, options: NSDictionary<any, any> | null): any | null;

/**
 * @since 3.2
 */
export function CTTypesetterGetTypeID(): number;

/**
 * @since 3.2
 */
export function CTTypesetterSuggestClusterBreak(typesetter: any, startIndex: number, width: number): number;

/**
 * @since 3.2
 */
export function CTTypesetterSuggestClusterBreakWithOffset(typesetter: any, startIndex: number, width: number, offset: number): number;

/**
 * @since 3.2
 */
export function CTTypesetterSuggestLineBreak(typesetter: any, startIndex: number, width: number): number;

/**
 * @since 3.2
 */
export function CTTypesetterSuggestLineBreakWithOffset(typesetter: any, startIndex: number, width: number, offset: number): number;

export const enum CTUnderlineStyle {

	kCTUnderlineStyleNone = 0,

	kCTUnderlineStyleSingle = 1,

	kCTUnderlineStyleThick = 2,

	kCTUnderlineStyleDouble = 9
}

export const enum CTUnderlineStyleModifiers {

	kCTUnderlinePatternSolid = 0,

	kCTUnderlinePatternDot = 256,

	kCTUnderlinePatternDash = 512,

	kCTUnderlinePatternDashDot = 768,

	kCTUnderlinePatternDashDotDot = 1024
}

export const enum CTWritingDirection {

	kCTWritingDirectionNatural = -1,

	kCTWritingDirectionLeftToRight = 0,

	kCTWritingDirectionRightToLeft = 1
}

export interface FontVariation {
	name: number;
	value: number;
}
export var FontVariation: interop.StructType<FontVariation>;

export interface JustPCAction {
	actionCount: number;
	actions: interop.Reference<JustPCActionSubrecord>;
}
export var JustPCAction: interop.StructType<JustPCAction>;

export interface JustPCActionSubrecord {
	theClass: number;
	theType: number;
	length: number;
	data: number;
}
export var JustPCActionSubrecord: interop.StructType<JustPCActionSubrecord>;

export interface JustPCConditionalAddAction {
	substThreshold: number;
	addGlyph: number;
	substGlyph: number;
}
export var JustPCConditionalAddAction: interop.StructType<JustPCConditionalAddAction>;

export interface JustPCDecompositionAction {
	lowerLimit: number;
	upperLimit: number;
	order: number;
	count: number;
	glyphs: interop.Reference<number>;
}
export var JustPCDecompositionAction: interop.StructType<JustPCDecompositionAction>;

export interface JustPCDuctilityAction {
	ductilityAxis: number;
	minimumLimit: number;
	noStretchValue: number;
	maximumLimit: number;
}
export var JustPCDuctilityAction: interop.StructType<JustPCDuctilityAction>;

export interface JustPCGlyphRepeatAddAction {
	flags: number;
	glyph: number;
}
export var JustPCGlyphRepeatAddAction: interop.StructType<JustPCGlyphRepeatAddAction>;

export interface JustTable {
	version: number;
	format: number;
	horizHeaderOffset: number;
	vertHeaderOffset: number;
}
export var JustTable: interop.StructType<JustTable>;

export interface JustWidthDeltaEntry {
	justClass: number;
	beforeGrowLimit: number;
	beforeShrinkLimit: number;
	afterGrowLimit: number;
	afterShrinkLimit: number;
	growFlags: number;
	shrinkFlags: number;
}
export var JustWidthDeltaEntry: interop.StructType<JustWidthDeltaEntry>;

export interface JustWidthDeltaGroup {
	count: number;
	entries: interop.Reference<JustWidthDeltaEntry>;
}
export var JustWidthDeltaGroup: interop.StructType<JustWidthDeltaGroup>;

export interface KernIndexArrayHeader {
	glyphCount: number;
	kernValueCount: number;
	leftClassCount: number;
	rightClassCount: number;
	flags: number;
	kernValue: interop.Reference<number>;
	leftClass: interop.Reference<number>;
	rightClass: interop.Reference<number>;
	kernIndex: interop.Reference<number>;
}
export var KernIndexArrayHeader: interop.StructType<KernIndexArrayHeader>;

export interface KernKerningPair {
	left: number;
	right: number;
}
export var KernKerningPair: interop.StructType<KernKerningPair>;

export interface KernOffsetTable {
	firstGlyph: number;
	nGlyphs: number;
	offsetTable: interop.Reference<number>;
}
export var KernOffsetTable: interop.StructType<KernOffsetTable>;

export interface KernOrderedListEntry {
	pair: KernKerningPair;
	value: number;
}
export var KernOrderedListEntry: interop.StructType<KernOrderedListEntry>;

export interface KernOrderedListHeader {
	nPairs: number;
	searchRange: number;
	entrySelector: number;
	rangeShift: number;
	table: interop.Reference<number>;
}
export var KernOrderedListHeader: interop.StructType<KernOrderedListHeader>;

export interface KernSimpleArrayHeader {
	rowWidth: number;
	leftOffsetTable: number;
	rightOffsetTable: number;
	theArray: number;
	firstTable: interop.Reference<number>;
}
export var KernSimpleArrayHeader: interop.StructType<KernSimpleArrayHeader>;

export interface KernStateEntry {
	newState: number;
	flags: number;
}
export var KernStateEntry: interop.StructType<KernStateEntry>;

export interface KernStateHeader {
	header: STHeader;
	valueTable: number;
	firstTable: interop.Reference<number>;
}
export var KernStateHeader: interop.StructType<KernStateHeader>;

export interface KernTableHeader {
	version: number;
	nTables: number;
	firstSubtable: interop.Reference<number>;
}
export var KernTableHeader: interop.StructType<KernTableHeader>;

export interface KernVersion0Header {
	version: number;
	nTables: number;
	firstSubtable: interop.Reference<number>;
}
export var KernVersion0Header: interop.StructType<KernVersion0Header>;

export interface KerxAnchorPointAction {
	markAnchorPoint: number;
	currAnchorPoint: number;
}
export var KerxAnchorPointAction: interop.StructType<KerxAnchorPointAction>;

export interface KerxControlPointAction {
	markControlPoint: number;
	currControlPoint: number;
}
export var KerxControlPointAction: interop.StructType<KerxControlPointAction>;

export interface KerxControlPointEntry {
	newState: number;
	flags: number;
	actionIndex: number;
}
export var KerxControlPointEntry: interop.StructType<KerxControlPointEntry>;

export interface KerxControlPointHeader {
	header: STXHeader;
	flags: number;
	firstTable: interop.Reference<number>;
}
export var KerxControlPointHeader: interop.StructType<KerxControlPointHeader>;

export interface KerxCoordinateAction {
	markX: number;
	markY: number;
	currX: number;
	currY: number;
}
export var KerxCoordinateAction: interop.StructType<KerxCoordinateAction>;

export interface KerxIndexArrayHeader {
	flags: number;
	rowCount: number;
	columnCount: number;
	rowIndexTableOffset: number;
	columnIndexTableOffset: number;
	kerningArrayOffset: number;
	kerningVectorOffset: number;
}
export var KerxIndexArrayHeader: interop.StructType<KerxIndexArrayHeader>;

export interface KerxKerningPair {
	left: number;
	right: number;
}
export var KerxKerningPair: interop.StructType<KerxKerningPair>;

export interface KerxOrderedListEntry {
	pair: KerxKerningPair;
	value: number;
}
export var KerxOrderedListEntry: interop.StructType<KerxOrderedListEntry>;

export interface KerxOrderedListHeader {
	nPairs: number;
	searchRange: number;
	entrySelector: number;
	rangeShift: number;
	table: interop.Reference<number>;
}
export var KerxOrderedListHeader: interop.StructType<KerxOrderedListHeader>;

export interface KerxSimpleArrayHeader {
	rowWidth: number;
	leftOffsetTable: number;
	rightOffsetTable: number;
	theArray: number;
	firstTable: interop.Reference<number>;
}
export var KerxSimpleArrayHeader: interop.StructType<KerxSimpleArrayHeader>;

export interface KerxStateEntry {
	newState: number;
	flags: number;
	valueIndex: number;
}
export var KerxStateEntry: interop.StructType<KerxStateEntry>;

export interface KerxStateHeader {
	header: STXHeader;
	valueTable: number;
	firstTable: interop.Reference<number>;
}
export var KerxStateHeader: interop.StructType<KerxStateHeader>;

export interface KerxTableHeader {
	version: number;
	nTables: number;
	firstSubtable: interop.Reference<number>;
}
export var KerxTableHeader: interop.StructType<KerxTableHeader>;

export interface LcarCaretClassEntry {
	count: number;
	partials: interop.Reference<number>;
}
export var LcarCaretClassEntry: interop.StructType<LcarCaretClassEntry>;

export interface LtagStringRange {
	offset: number;
	length: number;
}
export var LtagStringRange: interop.StructType<LtagStringRange>;

export interface LtagTable {
	version: number;
	flags: number;
	numTags: number;
	tagRange: interop.Reference<LtagStringRange>;
}
export var LtagTable: interop.StructType<LtagTable>;

export interface MortChain {
	defaultFlags: number;
	length: number;
	nFeatures: number;
	nSubtables: number;
	featureEntries: interop.Reference<MortFeatureEntry>;
}
export var MortChain: interop.StructType<MortChain>;

export interface MortContextualSubtable {
	header: STHeader;
	substitutionTableOffset: number;
}
export var MortContextualSubtable: interop.StructType<MortContextualSubtable>;

export interface MortFeatureEntry {
	featureType: number;
	featureSelector: number;
	enableFlags: number;
	disableFlags: number;
}
export var MortFeatureEntry: interop.StructType<MortFeatureEntry>;

export interface MortInsertionSubtable {
	header: STHeader;
}
export var MortInsertionSubtable: interop.StructType<MortInsertionSubtable>;

export interface MortLigatureSubtable {
	header: STHeader;
	ligatureActionTableOffset: number;
	componentTableOffset: number;
	ligatureTableOffset: number;
}
export var MortLigatureSubtable: interop.StructType<MortLigatureSubtable>;

export interface MortRearrangementSubtable {
	header: STHeader;
}
export var MortRearrangementSubtable: interop.StructType<MortRearrangementSubtable>;

export interface MortTable {
	version: number;
	nChains: number;
	chains: interop.Reference<MortChain>;
}
export var MortTable: interop.StructType<MortTable>;

export interface MorxChain {
	defaultFlags: number;
	length: number;
	nFeatures: number;
	nSubtables: number;
	featureEntries: interop.Reference<MortFeatureEntry>;
}
export var MorxChain: interop.StructType<MorxChain>;

export interface MorxContextualSubtable {
	header: STXHeader;
	substitutionTableOffset: number;
}
export var MorxContextualSubtable: interop.StructType<MorxContextualSubtable>;

export interface MorxInsertionSubtable {
	header: STXHeader;
	insertionGlyphTableOffset: number;
}
export var MorxInsertionSubtable: interop.StructType<MorxInsertionSubtable>;

export interface MorxLigatureSubtable {
	header: STXHeader;
	ligatureActionTableOffset: number;
	componentTableOffset: number;
	ligatureTableOffset: number;
}
export var MorxLigatureSubtable: interop.StructType<MorxLigatureSubtable>;

export interface MorxRearrangementSubtable {
	header: STXHeader;
}
export var MorxRearrangementSubtable: interop.StructType<MorxRearrangementSubtable>;

export interface MorxTable {
	version: number;
	nChains: number;
	chains: interop.Reference<MorxChain>;
}
export var MorxTable: interop.StructType<MorxTable>;

export interface OpbdSideValues {
	leftSideShift: number;
	topSideShift: number;
	rightSideShift: number;
	bottomSideShift: number;
}
export var OpbdSideValues: interop.StructType<OpbdSideValues>;

export interface PropLookupSegment {
	lastGlyph: number;
	firstGlyph: number;
	value: number;
}
export var PropLookupSegment: interop.StructType<PropLookupSegment>;

export interface PropLookupSingle {
	glyph: number;
	props: number;
}
export var PropLookupSingle: interop.StructType<PropLookupSingle>;

export interface ROTAGlyphEntry {
	GlyphIndexOffset: number;
	HBaselineOffset: number;
	VBaselineOffset: number;
}
export var ROTAGlyphEntry: interop.StructType<ROTAGlyphEntry>;

export interface SFNTLookupArrayHeader {
	lookupValues: interop.Reference<number>;
}
export var SFNTLookupArrayHeader: interop.StructType<SFNTLookupArrayHeader>;

export interface SFNTLookupBinarySearchHeader {
	unitSize: number;
	nUnits: number;
	searchRange: number;
	entrySelector: number;
	rangeShift: number;
}
export var SFNTLookupBinarySearchHeader: interop.StructType<SFNTLookupBinarySearchHeader>;

export interface SFNTLookupSegment {
	lastGlyph: number;
	firstGlyph: number;
	value: interop.Reference<number>;
}
export var SFNTLookupSegment: interop.StructType<SFNTLookupSegment>;

export interface SFNTLookupSegmentHeader {
	binSearch: SFNTLookupBinarySearchHeader;
	segments: interop.Reference<SFNTLookupSegment>;
}
export var SFNTLookupSegmentHeader: interop.StructType<SFNTLookupSegmentHeader>;

export interface SFNTLookupSingle {
	glyph: number;
	value: interop.Reference<number>;
}
export var SFNTLookupSingle: interop.StructType<SFNTLookupSingle>;

export interface SFNTLookupSingleHeader {
	binSearch: SFNTLookupBinarySearchHeader;
	entries: interop.Reference<SFNTLookupSingle>;
}
export var SFNTLookupSingleHeader: interop.StructType<SFNTLookupSingleHeader>;

export interface SFNTLookupTrimmedArrayHeader {
	firstGlyph: number;
	count: number;
	valueArray: interop.Reference<number>;
}
export var SFNTLookupTrimmedArrayHeader: interop.StructType<SFNTLookupTrimmedArrayHeader>;

export interface SFNTLookupVectorHeader {
	valueSize: number;
	firstGlyph: number;
	count: number;
	values: interop.Reference<number>;
}
export var SFNTLookupVectorHeader: interop.StructType<SFNTLookupVectorHeader>;

export interface STClassTable {
	firstGlyph: number;
	nGlyphs: number;
	classes: interop.Reference<number>;
}
export var STClassTable: interop.StructType<STClassTable>;

export interface STEntryOne {
	newState: number;
	flags: number;
	offset1: number;
}
export var STEntryOne: interop.StructType<STEntryOne>;

export interface STEntryTwo {
	newState: number;
	flags: number;
	offset1: number;
	offset2: number;
}
export var STEntryTwo: interop.StructType<STEntryTwo>;

export interface STEntryZero {
	newState: number;
	flags: number;
}
export var STEntryZero: interop.StructType<STEntryZero>;

export interface STHeader {
	filler: number;
	nClasses: number;
	classTableOffset: number;
	stateArrayOffset: number;
	entryTableOffset: number;
}
export var STHeader: interop.StructType<STHeader>;

export interface STXEntryOne {
	newState: number;
	flags: number;
	index1: number;
}
export var STXEntryOne: interop.StructType<STXEntryOne>;

export interface STXEntryTwo {
	newState: number;
	flags: number;
	index1: number;
	index2: number;
}
export var STXEntryTwo: interop.StructType<STXEntryTwo>;

export interface STXEntryZero {
	newState: number;
	flags: number;
}
export var STXEntryZero: interop.StructType<STXEntryZero>;

export interface STXHeader {
	nClasses: number;
	classTableOffset: number;
	stateArrayOffset: number;
	entryTableOffset: number;
}
export var STXHeader: interop.StructType<STXHeader>;

export interface TrakTable {
	version: number;
	format: number;
	horizOffset: number;
	vertOffset: number;
}
export var TrakTable: interop.StructType<TrakTable>;

export interface TrakTableData {
	nTracks: number;
	nSizes: number;
	sizeTableOffset: number;
	trakTable: interop.Reference<TrakTableEntry>;
}
export var TrakTableData: interop.StructType<TrakTableData>;

export interface TrakTableEntry {
	track: number;
	nameTableIndex: number;
	sizesOffset: number;
}
export var TrakTableEntry: interop.StructType<TrakTableEntry>;

export const cmapFontTableTag: number;

export const descriptorFontTableTag: number;

export const featureFontTableTag: number;

export const kANKRCurrentVersion: number;

export const kAbbrevSquaredLigaturesOffSelector: number;

export const kAbbrevSquaredLigaturesOnSelector: number;

export const kAllCapsSelector: number;

export const kAllLowerCaseSelector: number;

export const kAllTypeFeaturesOffSelector: number;

export const kAllTypeFeaturesOnSelector: number;

export const kAllTypographicFeaturesType: number;

export const kAltHalfWidthTextSelector: number;

export const kAltProportionalTextSelector: number;

export const kAlternateHorizKanaOffSelector: number;

export const kAlternateHorizKanaOnSelector: number;

export const kAlternateKanaType: number;

export const kAlternateVertKanaOffSelector: number;

export const kAlternateVertKanaOnSelector: number;

export const kAnnotationType: number;

export const kAsteriskToMultiplyOffSelector: number;

export const kAsteriskToMultiplyOnSelector: number;

export const kBSLNControlPointFormatNoMap: number;

export const kBSLNControlPointFormatWithMap: number;

export const kBSLNCurrentVersion: number;

export const kBSLNDistanceFormatNoMap: number;

export const kBSLNDistanceFormatWithMap: number;

export const kBSLNHangingBaseline: number;

export const kBSLNIdeographicCenterBaseline: number;

export const kBSLNIdeographicHighBaseline: number;

export const kBSLNIdeographicLowBaseline: number;

export const kBSLNLastBaseline: number;

export const kBSLNMathBaseline: number;

export const kBSLNNoBaseline: number;

export const kBSLNNoBaselineOverride: number;

export const kBSLNNumBaselineClasses: number;

export const kBSLNRomanBaseline: number;

export const kBSLNTag: number;

export const kBoxAnnotationSelector: number;

export const kCJKItalicRomanOffSelector: number;

export const kCJKItalicRomanOnSelector: number;

export const kCJKItalicRomanSelector: number;

export const kCJKRomanSpacingType: number;

export const kCJKSymbolAltFiveSelector: number;

export const kCJKSymbolAltFourSelector: number;

export const kCJKSymbolAltOneSelector: number;

export const kCJKSymbolAltThreeSelector: number;

export const kCJKSymbolAltTwoSelector: number;

export const kCJKSymbolAlternativesType: number;

export const kCJKVerticalRomanCenteredSelector: number;

export const kCJKVerticalRomanHBaselineSelector: number;

export const kCJKVerticalRomanPlacementType: number;

/**
 * @since 18.0
 */
export var kCTAdaptiveImageProviderAttributeName: string;

/**
 * @since 10.0
 */
export var kCTBackgroundColorAttributeName: string;

/**
 * @since 6.0
 */
export var kCTBaselineClassAttributeName: string;

/**
 * @since 6.0
 */
export var kCTBaselineClassHanging: string;

/**
 * @since 6.0
 */
export var kCTBaselineClassIdeographicCentered: string;

/**
 * @since 6.0
 */
export var kCTBaselineClassIdeographicHigh: string;

/**
 * @since 6.0
 */
export var kCTBaselineClassIdeographicLow: string;

/**
 * @since 6.0
 */
export var kCTBaselineClassMath: string;

/**
 * @since 6.0
 */
export var kCTBaselineClassRoman: string;

/**
 * @since 6.0
 */
export var kCTBaselineInfoAttributeName: string;

/**
 * @since 11.0
 */
export var kCTBaselineOffsetAttributeName: string;

/**
 * @since 6.0
 */
export var kCTBaselineOriginalFont: string;

/**
 * @since 6.0
 */
export var kCTBaselineReferenceFont: string;

/**
 * @since 6.0
 */
export var kCTBaselineReferenceInfoAttributeName: string;

/**
 * @since 3.2
 * @deprecated 9.0
 */
export var kCTCharacterShapeAttributeName: string;

/**
 * @since 3.2
 */
export var kCTFontAttributeName: string;

/**
 * @since 3.2
 */
export var kCTFontBaselineAdjustAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontCascadeListAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontCharacterSetAttribute: string;

export const kCTFontClassMaskShift: number;

/**
 * @since 3.2
 */
export var kCTFontCollectionRemoveDuplicatesOption: string;

/**
 * @since 3.2
 */
export var kCTFontCopyrightNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontDescriptionNameKey: string;

/**
 * @since 13.0
 */
export var kCTFontDescriptorLanguageAttribute: string;

/**
 * @since 6.0
 */
export var kCTFontDescriptorMatchingCurrentAssetSize: string;

/**
 * @since 6.0
 */
export var kCTFontDescriptorMatchingDescriptors: string;

/**
 * @since 6.0
 */
export var kCTFontDescriptorMatchingError: string;

/**
 * @since 6.0
 */
export var kCTFontDescriptorMatchingPercentage: string;

/**
 * @since 6.0
 */
export var kCTFontDescriptorMatchingResult: string;

/**
 * @since 6.0
 */
export var kCTFontDescriptorMatchingSourceDescriptor: string;

/**
 * @since 6.0
 */
export var kCTFontDescriptorMatchingTotalAssetSize: string;

/**
 * @since 6.0
 */
export var kCTFontDescriptorMatchingTotalDownloadedSize: string;

/**
 * @since 3.2
 */
export var kCTFontDesignerNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontDesignerURLNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontDisplayNameAttribute: string;

/**
 * @since 6.0
 */
export var kCTFontDownloadableAttribute: string;

/**
 * @since 7.0
 */
export var kCTFontDownloadedAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontEnabledAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontFamilyNameAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontFamilyNameKey: string;

/**
 * @since 13.0
 */
export var kCTFontFeatureSampleTextKey: string;

/**
 * @since 3.2
 */
export var kCTFontFeatureSelectorDefaultKey: string;

/**
 * @since 3.2
 */
export var kCTFontFeatureSelectorIdentifierKey: string;

/**
 * @since 3.2
 */
export var kCTFontFeatureSelectorNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontFeatureSelectorSettingKey: string;

/**
 * @since 3.2
 */
export var kCTFontFeatureSettingsAttribute: string;

/**
 * @since 13.0
 */
export var kCTFontFeatureTooltipTextKey: string;

/**
 * @since 3.2
 */
export var kCTFontFeatureTypeExclusiveKey: string;

/**
 * @since 3.2
 */
export var kCTFontFeatureTypeIdentifierKey: string;

/**
 * @since 3.2
 */
export var kCTFontFeatureTypeNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontFeatureTypeSelectorsKey: string;

/**
 * @since 3.2
 */
export var kCTFontFeaturesAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontFixedAdvanceAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontFormatAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontFullNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontLanguagesAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontLicenseNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontLicenseURLNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontMacintoshEncodingsAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontManagerErrorDomain: string;

/**
 * @since 13.0
 */
export var kCTFontManagerErrorFontAssetNameKey: string;

/**
 * @since 13.0
 */
export var kCTFontManagerErrorFontDescriptorsKey: string;

/**
 * @since 3.2
 */
export var kCTFontManagerErrorFontURLsKey: string;

/**
 * @since 7.0
 */
export var kCTFontManagerRegisteredFontsChangedNotification: string;

/**
 * @since 3.2
 */
export var kCTFontManufacturerNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontMatrixAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontNameAttribute: string;

/**
 * @since 8.0
 */
export var kCTFontOpenTypeFeatureTag: string;

/**
 * @since 8.0
 */
export var kCTFontOpenTypeFeatureValue: string;

/**
 * @since 7.0
 */
export var kCTFontOpticalSizeAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontOrientationAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontPostScriptCIDNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontPostScriptNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontPriorityAttribute: string;

export const kCTFontPriorityComputer: number;

export const kCTFontPriorityDynamic: number;

export const kCTFontPriorityNetwork: number;

export const kCTFontPriorityProcess: number;

export const kCTFontPrioritySystem: number;

export const kCTFontPriorityUser: number;

/**
 * @since 3.2
 */
export var kCTFontRegistrationScopeAttribute: string;

/**
 * @since 13.0
 */
export var kCTFontRegistrationUserInfoAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontSampleTextNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontSizeAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontSlantTrait: string;

/**
 * @since 3.2
 */
export var kCTFontStyleNameAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontStyleNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontSubFamilyNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontSymbolicTrait: string;

export const kCTFontTableAcnt: number;

export const kCTFontTableAnkr: number;

export const kCTFontTableAvar: number;

export const kCTFontTableBASE: number;

export const kCTFontTableBdat: number;

export const kCTFontTableBhed: number;

export const kCTFontTableBloc: number;

export const kCTFontTableBsln: number;

export const kCTFontTableCBDT: number;

export const kCTFontTableCBLC: number;

export const kCTFontTableCFF: number;

export const kCTFontTableCFF2: number;

export const kCTFontTableCOLR: number;

export const kCTFontTableCPAL: number;

export const kCTFontTableCidg: number;

export const kCTFontTableCmap: number;

export const kCTFontTableCvar: number;

export const kCTFontTableCvt: number;

export const kCTFontTableDSIG: number;

export const kCTFontTableEBDT: number;

export const kCTFontTableEBLC: number;

export const kCTFontTableEBSC: number;

export const kCTFontTableFdsc: number;

export const kCTFontTableFeat: number;

export const kCTFontTableFmtx: number;

export const kCTFontTableFond: number;

export const kCTFontTableFpgm: number;

export const kCTFontTableFvar: number;

export const kCTFontTableGDEF: number;

export const kCTFontTableGPOS: number;

export const kCTFontTableGSUB: number;

export const kCTFontTableGasp: number;

export const kCTFontTableGlyf: number;

export const kCTFontTableGvar: number;

export const kCTFontTableHVAR: number;

export const kCTFontTableHdmx: number;

export const kCTFontTableHead: number;

export const kCTFontTableHhea: number;

export const kCTFontTableHmtx: number;

export const kCTFontTableHsty: number;

export const kCTFontTableJSTF: number;

export const kCTFontTableJust: number;

export const kCTFontTableKern: number;

export const kCTFontTableKerx: number;

export const kCTFontTableLTSH: number;

export const kCTFontTableLcar: number;

export const kCTFontTableLoca: number;

export const kCTFontTableLtag: number;

export const kCTFontTableMATH: number;

export const kCTFontTableMERG: number;

export const kCTFontTableMVAR: number;

export const kCTFontTableMaxp: number;

export const kCTFontTableMeta: number;

export const kCTFontTableMort: number;

export const kCTFontTableMorx: number;

export const kCTFontTableName: number;

export const kCTFontTableOS2: number;

export const kCTFontTableOpbd: number;

export const kCTFontTablePCLT: number;

export const kCTFontTablePost: number;

export const kCTFontTablePrep: number;

export const kCTFontTableProp: number;

export const kCTFontTableSTAT: number;

export const kCTFontTableSVG: number;

export const kCTFontTableSbit: number;

export const kCTFontTableSbix: number;

export const kCTFontTableTrak: number;

export const kCTFontTableVDMX: number;

export const kCTFontTableVORG: number;

export const kCTFontTableVVAR: number;

export const kCTFontTableVhea: number;

export const kCTFontTableVmtx: number;

export const kCTFontTableXref: number;

export const kCTFontTableZapf: number;

/**
 * @since 3.2
 */
export var kCTFontTrademarkNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontTraitsAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontURLAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontUniqueNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontVariationAttribute: string;

/**
 * @since 11.0
 */
export var kCTFontVariationAxesAttribute: string;

/**
 * @since 3.2
 */
export var kCTFontVariationAxisDefaultValueKey: string;

/**
 * @since 11.0
 */
export var kCTFontVariationAxisHiddenKey: string;

/**
 * @since 3.2
 */
export var kCTFontVariationAxisIdentifierKey: string;

/**
 * @since 3.2
 */
export var kCTFontVariationAxisMaximumValueKey: string;

/**
 * @since 3.2
 */
export var kCTFontVariationAxisMinimumValueKey: string;

/**
 * @since 3.2
 */
export var kCTFontVariationAxisNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontVendorURLNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontVersionNameKey: string;

/**
 * @since 3.2
 */
export var kCTFontWeightTrait: string;

/**
 * @since 3.2
 */
export var kCTFontWidthTrait: string;

/**
 * @since 3.2
 */
export var kCTForegroundColorAttributeName: string;

/**
 * @since 3.2
 */
export var kCTForegroundColorFromContextAttributeName: string;

/**
 * @since 4.3
 */
export var kCTFrameClippingPathsAttributeName: string;

/**
 * @since 4.3
 */
export var kCTFramePathClippingPathAttributeName: string;

/**
 * @since 4.2
 */
export var kCTFramePathFillRuleAttributeName: string;

/**
 * @since 4.2
 */
export var kCTFramePathWidthAttributeName: string;

/**
 * @since 3.2
 */
export var kCTFrameProgressionAttributeName: string;

/**
 * @since 3.2
 */
export var kCTGlyphInfoAttributeName: string;

/**
 * @since 10.0
 */
export var kCTHorizontalInVerticalFormsAttributeName: string;

/**
 * @since 3.2
 */
export var kCTKernAttributeName: string;

/**
 * @since 7.0
 */
export var kCTLanguageAttributeName: string;

/**
 * @since 3.2
 */
export var kCTLigatureAttributeName: string;

/**
 * @since 3.2
 */
export var kCTParagraphStyleAttributeName: string;

/**
 * @since 8.0
 */
export var kCTRubyAnnotationAttributeName: string;

/**
 * @since 10.0
 */
export var kCTRubyAnnotationScaleToFitAttributeName: string;

/**
 * @since 10.0
 */
export var kCTRubyAnnotationSizeFactorAttributeName: string;

/**
 * @since 3.2
 */
export var kCTRunDelegateAttributeName: string;

export const kCTRunDelegateCurrentVersion: number;

export const kCTRunDelegateVersion1: number;

/**
 * @since 3.2
 */
export var kCTStrokeColorAttributeName: string;

/**
 * @since 3.2
 */
export var kCTStrokeWidthAttributeName: string;

/**
 * @since 3.2
 */
export var kCTSuperscriptAttributeName: string;

/**
 * @since 3.2
 */
export var kCTTabColumnTerminatorsAttributeName: string;

/**
 * @since 10.0
 */
export var kCTTrackingAttributeName: string;

/**
 * @since 12.0
 */
export var kCTTypesetterOptionAllowUnboundedLayout: string;

/**
 * @since 3.2
 * @deprecated 6.0
 */
export var kCTTypesetterOptionDisableBidiProcessing: string;

/**
 * @since 3.2
 */
export var kCTTypesetterOptionForcedEmbeddingLevel: string;

/**
 * @since 3.2
 */
export var kCTUnderlineColorAttributeName: string;

/**
 * @since 3.2
 */
export var kCTUnderlineStyleAttributeName: string;

/**
 * @since 4.3
 */
export var kCTVerticalFormsAttributeName: string;

/**
 * @since 6.0
 */
export var kCTWritingDirectionAttributeName: string;

export const kCTWritingDirectionEmbedding: number;

export const kCTWritingDirectionOverride: number;

export const kCanonicalCompositionOffSelector: number;

export const kCanonicalCompositionOnSelector: number;

export const kCaseSensitiveLayoutOffSelector: number;

export const kCaseSensitiveLayoutOnSelector: number;

export const kCaseSensitiveLayoutType: number;

export const kCaseSensitiveSpacingOffSelector: number;

export const kCaseSensitiveSpacingOnSelector: number;

export const kCharacterAlternativesType: number;

export const kCharacterShapeType: number;

export const kCircleAnnotationSelector: number;

export const kCommonLigaturesOffSelector: number;

export const kCommonLigaturesOnSelector: number;

export const kCompatibilityCompositionOffSelector: number;

export const kCompatibilityCompositionOnSelector: number;

export const kContextualAlternatesOffSelector: number;

export const kContextualAlternatesOnSelector: number;

export const kContextualAlternatesType: number;

export const kContextualLigaturesOffSelector: number;

export const kContextualLigaturesOnSelector: number;

export const kContextualSwashAlternatesOffSelector: number;

export const kContextualSwashAlternatesOnSelector: number;

export const kCursiveConnectionType: number;

export const kCursiveSelector: number;

export const kDecomposeDiacriticsSelector: number;

export const kDecorativeBordersSelector: number;

export const kDefaultCJKRomanSelector: number;

export const kDefaultLowerCaseSelector: number;

export const kDefaultUpperCaseSelector: number;

export const kDesignComplexityType: number;

export const kDesignLevel1Selector: number;

export const kDesignLevel2Selector: number;

export const kDesignLevel3Selector: number;

export const kDesignLevel4Selector: number;

export const kDesignLevel5Selector: number;

export const kDiacriticsType: number;

export const kDiagonalFractionsSelector: number;

export const kDiamondAnnotationSelector: number;

export const kDingbatsSelector: number;

export const kDiphthongLigaturesOffSelector: number;

export const kDiphthongLigaturesOnSelector: number;

export const kDisplayTextSelector: number;

export const kEngravedTextSelector: number;

export const kExpertCharactersSelector: number;

export const kExponentsOffSelector: number;

export const kExponentsOnSelector: number;

export const kFleuronsSelector: number;

export const kFontAlbanianLanguage: number;

export const kFontAmharicLanguage: number;

export const kFontAmharicScript: number;

export const kFontArabicLanguage: number;

export const kFontArabicScript: number;

export const kFontArmenianLanguage: number;

export const kFontArmenianScript: number;

export const kFontAssameseLanguage: number;

export const kFontAymaraLanguage: number;

export const kFontAzerbaijanArLanguage: number;

export const kFontAzerbaijaniLanguage: number;

export const kFontBasqueLanguage: number;

export const kFontBengaliLanguage: number;

export const kFontBengaliScript: number;

export const kFontBulgarianLanguage: number;

export const kFontBurmeseLanguage: number;

export const kFontBurmeseScript: number;

export const kFontByelorussianLanguage: number;

export const kFontCatalanLanguage: number;

export const kFontChewaLanguage: number;

export const kFontChineseScript: number;

export const kFontCopyrightName: number;

export const kFontCroatianLanguage: number;

export const kFontCustom16BitScript: number;

export const kFontCustom816BitScript: number;

export const kFontCustom8BitScript: number;

export const kFontCustomPlatform: number;

export const kFontCyrillicScript: number;

export const kFontCzechLanguage: number;

export const kFontDanishLanguage: number;

export const kFontDescriptionName: number;

export const kFontDesignerName: number;

export const kFontDesignerURLName: number;

export const kFontDevanagariScript: number;

export const kFontDutchLanguage: number;

export const kFontDzongkhaLanguage: number;

export const kFontEastEuropeanRomanScript: number;

export const kFontEnglishLanguage: number;

export const kFontEsperantoLanguage: number;

export const kFontEstonianLanguage: number;

export const kFontEthiopicScript: number;

export const kFontExtendedArabicScript: number;

export const kFontFaeroeseLanguage: number;

export const kFontFamilyName: number;

export const kFontFarsiLanguage: number;

export const kFontFinnishLanguage: number;

export const kFontFlemishLanguage: number;

export const kFontFrenchLanguage: number;

export const kFontFullName: number;

export const kFontGallaLanguage: number;

export const kFontGeezScript: number;

export const kFontGeorgianLanguage: number;

export const kFontGeorgianScript: number;

export const kFontGermanLanguage: number;

export const kFontGreekLanguage: number;

export const kFontGreekScript: number;

export const kFontGuaraniLanguage: number;

export const kFontGujaratiLanguage: number;

export const kFontGujaratiScript: number;

export const kFontGurmukhiScript: number;

export const kFontHebrewLanguage: number;

export const kFontHebrewScript: number;

export const kFontHindiLanguage: number;

export const kFontHungarianLanguage: number;

export const kFontISO10646_1993Semantics: number;

export const kFontIcelandicLanguage: number;

export const kFontIndonesianLanguage: number;

export const kFontIrishLanguage: number;

export const kFontItalianLanguage: number;

export const kFontJapaneseLanguage: number;

export const kFontJapaneseScript: number;

export const kFontJavaneseRomLanguage: number;

export const kFontKannadaLanguage: number;

export const kFontKannadaScript: number;

export const kFontKashmiriLanguage: number;

export const kFontKazakhLanguage: number;

export const kFontKhmerLanguage: number;

export const kFontKhmerScript: number;

export const kFontKirghizLanguage: number;

export const kFontKoreanLanguage: number;

export const kFontKoreanScript: number;

export const kFontKurdishLanguage: number;

export const kFontLaoLanguage: number;

export const kFontLaotianScript: number;

export const kFontLappishLanguage: number;

export const kFontLastReservedName: number;

export const kFontLatinLanguage: number;

export const kFontLatvianLanguage: number;

export const kFontLettishLanguage: number;

export const kFontLicenseDescriptionName: number;

export const kFontLicenseInfoURLName: number;

export const kFontLithuanianLanguage: number;

export const kFontMacCompatibleFullName: number;

export const kFontMacedonianLanguage: number;

export const kFontMacintoshPlatform: number;

export const kFontMalagasyLanguage: number;

export const kFontMalayArabicLanguage: number;

export const kFontMalayRomanLanguage: number;

export const kFontMalayalamLanguage: number;

export const kFontMalayalamScript: number;

export const kFontMalteseLanguage: number;

export const kFontManufacturerName: number;

export const kFontMarathiLanguage: number;

export const kFontMicrosoftPlatform: number;

export const kFontMicrosoftStandardScript: number;

export const kFontMicrosoftSymbolScript: number;

export const kFontMicrosoftUCS4Script: number;

export const kFontMoldavianLanguage: number;

export const kFontMongolianCyrLanguage: number;

export const kFontMongolianLanguage: number;

export const kFontMongolianScript: number;

export const kFontNepaliLanguage: number;

export const kFontNoLanguageCode: number;

export const kFontNoNameCode: number;

export const kFontNoPlatformCode: number;

export const kFontNoScriptCode: number;

export const kFontNorwegianLanguage: number;

export const kFontOriyaLanguage: number;

export const kFontOriyaScript: number;

export const kFontOromoLanguage: number;

export const kFontPashtoLanguage: number;

export const kFontPersianLanguage: number;

export const kFontPolishLanguage: number;

export const kFontPortugueseLanguage: number;

export const kFontPostScriptCIDName: number;

export const kFontPostscriptName: number;

export const kFontPreferredFamilyName: number;

export const kFontPreferredSubfamilyName: number;

export const kFontPunjabiLanguage: number;

export const kFontQuechuaLanguage: number;

export const kFontRSymbolScript: number;

export const kFontReservedPlatform: number;

export const kFontRomanScript: number;

export const kFontRomanianLanguage: number;

export const kFontRuandaLanguage: number;

export const kFontRundiLanguage: number;

export const kFontRussian: number;

export const kFontRussianLanguage: number;

export const kFontSaamiskLanguage: number;

export const kFontSampleTextName: number;

export const kFontSanskritLanguage: number;

export const kFontSerbianLanguage: number;

export const kFontSimpChineseLanguage: number;

export const kFontSimpleChineseScript: number;

export const kFontSindhiLanguage: number;

export const kFontSindhiScript: number;

export const kFontSinhaleseLanguage: number;

export const kFontSinhaleseScript: number;

export const kFontSlavicScript: number;

export const kFontSlovakLanguage: number;

export const kFontSlovenianLanguage: number;

export const kFontSomaliLanguage: number;

export const kFontSpanishLanguage: number;

export const kFontStyleName: number;

export const kFontSundaneseRomLanguage: number;

export const kFontSwahiliLanguage: number;

export const kFontSwedishLanguage: number;

export const kFontTagalogLanguage: number;

export const kFontTajikiLanguage: number;

export const kFontTamilLanguage: number;

export const kFontTamilScript: number;

export const kFontTatarLanguage: number;

export const kFontTeluguLanguage: number;

export const kFontTeluguScript: number;

export const kFontThaiLanguage: number;

export const kFontThaiScript: number;

export const kFontTibetanLanguage: number;

export const kFontTibetanScript: number;

export const kFontTigrinyaLanguage: number;

export const kFontTradChineseLanguage: number;

export const kFontTrademarkName: number;

export const kFontTraditionalChineseScript: number;

export const kFontTurkishLanguage: number;

export const kFontTurkmenLanguage: number;

export const kFontUighurLanguage: number;

export const kFontUkrainianLanguage: number;

export const kFontUnicodeDefaultSemantics: number;

export const kFontUnicodePlatform: number;

export const kFontUnicodeV1_1Semantics: number;

export const kFontUnicodeV2_0BMPOnlySemantics: number;

export const kFontUnicodeV2_0FullCoverageSemantics: number;

export const kFontUnicodeV4_0VariationSequenceSemantics: number;

export const kFontUnicode_FullRepertoire: number;

export const kFontUninterpretedScript: number;

export const kFontUniqueName: number;

export const kFontUrduLanguage: number;

export const kFontUzbekLanguage: number;

export const kFontVendorURLName: number;

export const kFontVersionName: number;

export const kFontVietnameseLanguage: number;

export const kFontVietnameseScript: number;

export const kFontWelshLanguage: number;

export const kFontYiddishLanguage: number;

export const kFormInterrobangOffSelector: number;

export const kFormInterrobangOnSelector: number;

export const kFractionsType: number;

export const kFullWidthCJKRomanSelector: number;

export const kFullWidthIdeographsSelector: number;

export const kFullWidthKanaSelector: number;

export const kHalfWidthCJKRomanSelector: number;

export const kHalfWidthIdeographsSelector: number;

export const kHalfWidthTextSelector: number;

export const kHanjaToHangulAltOneSelector: number;

export const kHanjaToHangulAltThreeSelector: number;

export const kHanjaToHangulAltTwoSelector: number;

export const kHanjaToHangulSelector: number;

export const kHideDiacriticsSelector: number;

export const kHiraganaToKatakanaSelector: number;

export const kHistoricalLigaturesOffSelector: number;

export const kHistoricalLigaturesOnSelector: number;

export const kHojoCharactersSelector: number;

export const kHyphenToEnDashOffSelector: number;

export const kHyphenToEnDashOnSelector: number;

export const kHyphenToMinusOffSelector: number;

export const kHyphenToMinusOnSelector: number;

export const kHyphensToEmDashOffSelector: number;

export const kHyphensToEmDashOnSelector: number;

export const kIdeographicAltFiveSelector: number;

export const kIdeographicAltFourSelector: number;

export const kIdeographicAltOneSelector: number;

export const kIdeographicAltThreeSelector: number;

export const kIdeographicAltTwoSelector: number;

export const kIdeographicAlternativesType: number;

export const kIdeographicSpacingType: number;

export const kIlluminatedCapsSelector: number;

export const kInequalityLigaturesOffSelector: number;

export const kInequalityLigaturesOnSelector: number;

export const kInferiorsSelector: number;

export const kInitialCapsAndSmallCapsSelector: number;

export const kInitialCapsSelector: number;

export const kInternationalSymbolsSelector: number;

export const kInvertedBoxAnnotationSelector: number;

export const kInvertedCircleAnnotationSelector: number;

export const kInvertedRoundedBoxAnnotationSelector: number;

export const kItalicCJKRomanType: number;

export const kJIS1978CharactersSelector: number;

export const kJIS1983CharactersSelector: number;

export const kJIS1990CharactersSelector: number;

export const kJIS2004CharactersSelector: number;

export const kJUSTCurrentVersion: number;

export const kJUSTKashidaPriority: number;

export const kJUSTLetterPriority: number;

export const kJUSTNullPriority: number;

export const kJUSTOverrideLimits: number;

export const kJUSTOverridePriority: number;

export const kJUSTOverrideUnlimited: number;

export const kJUSTPriorityCount: number;

export const kJUSTPriorityMask: number;

export const kJUSTSpacePriority: number;

export const kJUSTStandardFormat: number;

export const kJUSTTag: number;

export const kJUSTUnlimited: number;

export const kJUSTnoGlyphcode: number;

export const kJUSTpcConditionalAddAction: number;

export const kJUSTpcDecompositionAction: number;

export const kJUSTpcDuctilityAction: number;

export const kJUSTpcGlyphRepeatAddAction: number;

export const kJUSTpcGlyphStretchAction: number;

export const kJUSTpcUnconditionalAddAction: number;

export const kKERNCrossStream: number;

export const kKERNCrossStreamResetNote: number;

export const kKERNCurrentVersion: number;

export const kKERNFormatMask: number;

export const kKERNIndexArray: number;

export const kKERNLineEndKerning: number;

export const kKERNLineStart: number;

export const kKERNNoCrossKerning: number;

export const kKERNNoStakeNote: number;

export const kKERNNotApplied: number;

export const kKERNNotesRequested: number;

export const kKERNOrderedList: number;

export const kKERNResetCrossStream: number;

export const kKERNSimpleArray: number;

export const kKERNStateTable: number;

export const kKERNTag: number;

export const kKERNUnusedBits: number;

export const kKERNVariation: number;

export const kKERNVertical: number;

export const kKERXActionOffsetMask: number;

export const kKERXActionTypeAnchorPoints: number;

export const kKERXActionTypeControlPoints: number;

export const kKERXActionTypeCoordinates: number;

export const kKERXActionTypeMask: number;

export const kKERXControlPoint: number;

export const kKERXCrossStream: number;

export const kKERXCrossStreamResetNote: number;

export const kKERXCurrentVersion: number;

export const kKERXDescending: number;

export const kKERXFormatMask: number;

export const kKERXIndexArray: number;

export const kKERXLineEndKerning: number;

export const kKERXLineStart: number;

export const kKERXNoCrossKerning: number;

export const kKERXNoStakeNote: number;

export const kKERXNotApplied: number;

export const kKERXNotesRequested: number;

export const kKERXOrderedList: number;

export const kKERXResetCrossStream: number;

export const kKERXSimpleArray: number;

export const kKERXStateTable: number;

export const kKERXTag: number;

export const kKERXUnusedBits: number;

export const kKERXUnusedFlags: number;

export const kKERXValuesAreLong: number;

export const kKERXVariation: number;

export const kKERXVertical: number;

export const kKanaSpacingType: number;

export const kKanaToRomanizationSelector: number;

export const kKatakanaToHiraganaSelector: number;

export const kLCARCtlPointFormat: number;

export const kLCARCurrentVersion: number;

export const kLCARLinearFormat: number;

export const kLCARTag: number;

export const kLTAGCurrentVersion: number;

export const kLanguageTagType: number;

export const kLastFeatureType: number;

export const kLetterCaseType: number;

export const kLigaturesType: number;

export const kLineFinalSwashesOffSelector: number;

export const kLineFinalSwashesOnSelector: number;

export const kLineInitialSwashesOffSelector: number;

export const kLineInitialSwashesOnSelector: number;

export const kLinguisticRearrangementOffSelector: number;

export const kLinguisticRearrangementOnSelector: number;

export const kLinguisticRearrangementType: number;

export const kLogosOffSelector: number;

export const kLogosOnSelector: number;

export const kLowerCaseNumbersSelector: number;

export const kLowerCasePetiteCapsSelector: number;

export const kLowerCaseSmallCapsSelector: number;

export const kLowerCaseType: number;

export const kMORTContextualType: number;

export const kMORTCoverDescending: number;

export const kMORTCoverIgnoreVertical: number;

export const kMORTCoverTypeMask: number;

export const kMORTCoverVertical: number;

export const kMORTCurrInsertBefore: number;

export const kMORTCurrInsertCountMask: number;

export const kMORTCurrInsertCountShift: number;

export const kMORTCurrInsertKashidaLike: number;

export const kMORTCurrJustTableCountMask: number;

export const kMORTCurrJustTableCountShift: number;

export const kMORTCurrentVersion: number;

export const kMORTDoInsertionsBefore: number;

export const kMORTInsertionType: number;

export const kMORTInsertionsCountMask: number;

export const kMORTIsSplitVowelPiece: number;

export const kMORTLigFormOffsetMask: number;

export const kMORTLigFormOffsetShift: number;

export const kMORTLigLastAction: number;

export const kMORTLigStoreLigature: number;

export const kMORTLigatureType: number;

export const kMORTMarkInsertBefore: number;

export const kMORTMarkInsertCountMask: number;

export const kMORTMarkInsertCountShift: number;

export const kMORTMarkInsertKashidaLike: number;

export const kMORTMarkJustTableCountMask: number;

export const kMORTMarkJustTableCountShift: number;

export const kMORTRearrangementType: number;

export const kMORTSwashType: number;

export const kMORTTag: number;

export const kMORTraCDx: number;

export const kMORTraCDxA: number;

export const kMORTraCDxAB: number;

export const kMORTraCDxBA: number;

export const kMORTraDCx: number;

export const kMORTraDCxA: number;

export const kMORTraDCxAB: number;

export const kMORTraDCxBA: number;

export const kMORTraDx: number;

export const kMORTraDxA: number;

export const kMORTraDxAB: number;

export const kMORTraDxBA: number;

export const kMORTraNoAction: number;

export const kMORTraxA: number;

export const kMORTraxAB: number;

export const kMORTraxBA: number;

export const kMORXCoverDescending: number;

export const kMORXCoverIgnoreVertical: number;

export const kMORXCoverLogicalOrder: number;

export const kMORXCoverTypeMask: number;

export const kMORXCoverVertical: number;

export const kMORXCurrentVersion: number;

export const kMORXTag: number;

export const kMathSymbolsSelector: number;

export const kMathematicalExtrasType: number;

export const kMathematicalGreekOffSelector: number;

export const kMathematicalGreekOnSelector: number;

export const kMonospacedNumbersSelector: number;

export const kMonospacedTextSelector: number;

export const kNLCCharactersSelector: number;

export const kNoAlternatesSelector: number;

export const kNoAnnotationSelector: number;

export const kNoCJKItalicRomanSelector: number;

export const kNoCJKSymbolAlternativesSelector: number;

export const kNoFractionsSelector: number;

export const kNoIdeographicAlternativesSelector: number;

export const kNoOrnamentsSelector: number;

export const kNoRubyKanaSelector: number;

export const kNoStyleOptionsSelector: number;

export const kNoStylisticAlternatesSelector: number;

export const kNoTransliterationSelector: number;

export const kNonFinalSwashesOffSelector: number;

export const kNonFinalSwashesOnSelector: number;

export const kNormalPositionSelector: number;

export const kNumberCaseType: number;

export const kNumberSpacingType: number;

export const kOPBDControlPointFormat: number;

export const kOPBDCurrentVersion: number;

export const kOPBDDistanceFormat: number;

export const kOPBDTag: number;

export const kOrdinalsSelector: number;

export const kOrnamentSetsType: number;

export const kOverlappingCharactersType: number;

export const kPROPALDirectionClass: number;

export const kPROPANDirectionClass: number;

export const kPROPBNDirectionClass: number;

export const kPROPCSDirectionClass: number;

export const kPROPCanHangLTMask: number;

export const kPROPCanHangRBMask: number;

export const kPROPCurrentVersion: number;

export const kPROPDirectionMask: number;

export const kPROPENDirectionClass: number;

export const kPROPESDirectionClass: number;

export const kPROPETDirectionClass: number;

export const kPROPIsFloaterMask: number;

export const kPROPLDirectionClass: number;

export const kPROPLREDirectionClass: number;

export const kPROPLRODirectionClass: number;

export const kPROPNSMDirectionClass: number;

export const kPROPNumDirectionClasses: number;

export const kPROPONDirectionClass: number;

export const kPROPPDFDirectionClass: number;

export const kPROPPSDirectionClass: number;

export const kPROPPairOffsetMask: number;

export const kPROPPairOffsetShift: number;

export const kPROPPairOffsetSign: number;

export const kPROPRDirectionClass: number;

export const kPROPRLEDirectionClass: number;

export const kPROPRLODirectionClass: number;

export const kPROPRightConnectMask: number;

export const kPROPSDirectionClass: number;

export const kPROPSENDirectionClass: number;

export const kPROPTag: number;

export const kPROPUseRLPairMask: number;

export const kPROPWSDirectionClass: number;

export const kPROPZeroReserved: number;

export const kParenthesisAnnotationSelector: number;

export const kPartiallyConnectedSelector: number;

export const kPeriodAnnotationSelector: number;

export const kPeriodsToEllipsisOffSelector: number;

export const kPeriodsToEllipsisOnSelector: number;

export const kPiCharactersSelector: number;

export const kPreventOverlapOffSelector: number;

export const kPreventOverlapOnSelector: number;

export const kProportionalCJKRomanSelector: number;

export const kProportionalIdeographsSelector: number;

export const kProportionalKanaSelector: number;

export const kProportionalNumbersSelector: number;

export const kProportionalTextSelector: number;

export const kQuarterWidthNumbersSelector: number;

export const kQuarterWidthTextSelector: number;

export const kRareLigaturesOffSelector: number;

export const kRareLigaturesOnSelector: number;

export const kRebusPicturesOffSelector: number;

export const kRebusPicturesOnSelector: number;

export const kRequiredLigaturesOffSelector: number;

export const kRequiredLigaturesOnSelector: number;

export const kRomanNumeralAnnotationSelector: number;

export const kRomanizationToHiraganaSelector: number;

export const kRomanizationToKatakanaSelector: number;

export const kRoundedBoxAnnotationSelector: number;

export const kRubyKanaOffSelector: number;

export const kRubyKanaOnSelector: number;

export const kRubyKanaSelector: number;

export const kRubyKanaType: number;

export const kSFNTLookupSegmentArray: number;

export const kSFNTLookupSegmentSingle: number;

export const kSFNTLookupSimpleArray: number;

export const kSFNTLookupSingleTable: number;

export const kSFNTLookupTrimmedArray: number;

export const kSFNTLookupVector: number;

export const kSTClassDeletedGlyph: number;

export const kSTClassEndOfLine: number;

export const kSTClassEndOfText: number;

export const kSTClassOutOfBounds: number;

export const kSTKCrossStreamReset: number;

export const kSTLigActionMask: number;

export const kSTMarkEnd: number;

export const kSTNoAdvance: number;

export const kSTRearrVerbMask: number;

export const kSTSetMark: number;

export const kSTXHasLigAction: number;

export const kScientificInferiorsSelector: number;

export const kShowDiacriticsSelector: number;

export const kSimplifiedCharactersSelector: number;

export const kSlashToDivideOffSelector: number;

export const kSlashToDivideOnSelector: number;

export const kSlashedZeroOffSelector: number;

export const kSlashedZeroOnSelector: number;

export const kSmallCapsSelector: number;

export const kSmartQuotesOffSelector: number;

export const kSmartQuotesOnSelector: number;

export const kSmartSwashType: number;

export const kSquaredLigaturesOffSelector: number;

export const kSquaredLigaturesOnSelector: number;

export const kStyleOptionsType: number;

export const kStylisticAltEightOffSelector: number;

export const kStylisticAltEightOnSelector: number;

export const kStylisticAltEighteenOffSelector: number;

export const kStylisticAltEighteenOnSelector: number;

export const kStylisticAltElevenOffSelector: number;

export const kStylisticAltElevenOnSelector: number;

export const kStylisticAltFifteenOffSelector: number;

export const kStylisticAltFifteenOnSelector: number;

export const kStylisticAltFiveOffSelector: number;

export const kStylisticAltFiveOnSelector: number;

export const kStylisticAltFourOffSelector: number;

export const kStylisticAltFourOnSelector: number;

export const kStylisticAltFourteenOffSelector: number;

export const kStylisticAltFourteenOnSelector: number;

export const kStylisticAltNineOffSelector: number;

export const kStylisticAltNineOnSelector: number;

export const kStylisticAltNineteenOffSelector: number;

export const kStylisticAltNineteenOnSelector: number;

export const kStylisticAltOneOffSelector: number;

export const kStylisticAltOneOnSelector: number;

export const kStylisticAltSevenOffSelector: number;

export const kStylisticAltSevenOnSelector: number;

export const kStylisticAltSeventeenOffSelector: number;

export const kStylisticAltSeventeenOnSelector: number;

export const kStylisticAltSixOffSelector: number;

export const kStylisticAltSixOnSelector: number;

export const kStylisticAltSixteenOffSelector: number;

export const kStylisticAltSixteenOnSelector: number;

export const kStylisticAltTenOffSelector: number;

export const kStylisticAltTenOnSelector: number;

export const kStylisticAltThirteenOffSelector: number;

export const kStylisticAltThirteenOnSelector: number;

export const kStylisticAltThreeOffSelector: number;

export const kStylisticAltThreeOnSelector: number;

export const kStylisticAltTwelveOffSelector: number;

export const kStylisticAltTwelveOnSelector: number;

export const kStylisticAltTwentyOffSelector: number;

export const kStylisticAltTwentyOnSelector: number;

export const kStylisticAltTwoOffSelector: number;

export const kStylisticAltTwoOnSelector: number;

export const kStylisticAlternativesType: number;

export const kSubstituteVerticalFormsOffSelector: number;

export const kSubstituteVerticalFormsOnSelector: number;

export const kSuperiorsSelector: number;

export const kSwashAlternatesOffSelector: number;

export const kSwashAlternatesOnSelector: number;

export const kSymbolLigaturesOffSelector: number;

export const kSymbolLigaturesOnSelector: number;

export const kTRAKCurrentVersion: number;

export const kTRAKTag: number;

export const kTRAKUniformFormat: number;

export const kTallCapsSelector: number;

export const kTextSpacingType: number;

export const kThirdWidthNumbersSelector: number;

export const kThirdWidthTextSelector: number;

export const kTitlingCapsSelector: number;

export const kTraditionalAltFiveSelector: number;

export const kTraditionalAltFourSelector: number;

export const kTraditionalAltOneSelector: number;

export const kTraditionalAltThreeSelector: number;

export const kTraditionalAltTwoSelector: number;

export const kTraditionalCharactersSelector: number;

export const kTraditionalNamesCharactersSelector: number;

export const kTranscodingCompositionOffSelector: number;

export const kTranscodingCompositionOnSelector: number;

export const kTransliterationType: number;

export const kTypographicExtrasType: number;

export const kUnconnectedSelector: number;

export const kUnicodeDecompositionType: number;

export const kUpperAndLowerCaseSelector: number;

export const kUpperCaseNumbersSelector: number;

export const kUpperCasePetiteCapsSelector: number;

export const kUpperCaseSmallCapsSelector: number;

export const kUpperCaseType: number;

export const kVerticalFractionsSelector: number;

export const kVerticalPositionType: number;

export const kVerticalSubstitutionType: number;

export const kWordFinalSwashesOffSelector: number;

export const kWordFinalSwashesOnSelector: number;

export const kWordInitialSwashesOffSelector: number;

export const kWordInitialSwashesOnSelector: number;

export const nameFontTableTag: number;

export const nonGlyphID: number;

export const os2FontTableTag: number;

export interface sfntCMapEncoding {
	platformID: number;
	scriptID: number;
	offset: number;
}
export var sfntCMapEncoding: interop.StructType<sfntCMapEncoding>;

export interface sfntCMapExtendedSubHeader {
	format: number;
	reserved: number;
	length: number;
	language: number;
}
export var sfntCMapExtendedSubHeader: interop.StructType<sfntCMapExtendedSubHeader>;

export interface sfntCMapHeader {
	version: number;
	numTables: number;
	encoding: interop.Reference<sfntCMapEncoding>;
}
export var sfntCMapHeader: interop.StructType<sfntCMapHeader>;

export interface sfntCMapSubHeader {
	format: number;
	length: number;
	languageID: number;
}
export var sfntCMapSubHeader: interop.StructType<sfntCMapSubHeader>;

export interface sfntDescriptorHeader {
	version: number;
	descriptorCount: number;
	descriptor: interop.Reference<sfntFontDescriptor>;
}
export var sfntDescriptorHeader: interop.StructType<sfntDescriptorHeader>;

export interface sfntDirectory {
	format: number;
	numOffsets: number;
	searchRange: number;
	entrySelector: number;
	rangeShift: number;
	table: interop.Reference<sfntDirectoryEntry>;
}
export var sfntDirectory: interop.StructType<sfntDirectory>;

export interface sfntDirectoryEntry {
	tableTag: number;
	checkSum: number;
	offset: number;
	length: number;
}
export var sfntDirectoryEntry: interop.StructType<sfntDirectoryEntry>;

export interface sfntFeatureHeader {
	version: number;
	featureNameCount: number;
	featureSetCount: number;
	reserved: number;
	names: interop.Reference<sfntFeatureName>;
	settings: interop.Reference<sfntFontFeatureSetting>;
	runs: interop.Reference<sfntFontRunFeature>;
}
export var sfntFeatureHeader: interop.StructType<sfntFeatureHeader>;

export interface sfntFeatureName {
	featureType: number;
	settingCount: number;
	offsetToSettings: number;
	featureFlags: number;
	nameID: number;
}
export var sfntFeatureName: interop.StructType<sfntFeatureName>;

export interface sfntFontDescriptor {
	name: number;
	value: number;
}
export var sfntFontDescriptor: interop.StructType<sfntFontDescriptor>;

export interface sfntFontFeatureSetting {
	setting: number;
	nameID: number;
}
export var sfntFontFeatureSetting: interop.StructType<sfntFontFeatureSetting>;

export interface sfntFontRunFeature {
	featureType: number;
	setting: number;
}
export var sfntFontRunFeature: interop.StructType<sfntFontRunFeature>;

export interface sfntInstance {
	nameID: number;
	flags: number;
	coord: interop.Reference<number>;
}
export var sfntInstance: interop.StructType<sfntInstance>;

export interface sfntNameHeader {
	format: number;
	count: number;
	stringOffset: number;
	rec: interop.Reference<sfntNameRecord>;
}
export var sfntNameHeader: interop.StructType<sfntNameHeader>;

export interface sfntNameRecord {
	platformID: number;
	scriptID: number;
	languageID: number;
	nameID: number;
	length: number;
	offset: number;
}
export var sfntNameRecord: interop.StructType<sfntNameRecord>;

export interface sfntVariationAxis {
	axisTag: number;
	minValue: number;
	defaultValue: number;
	maxValue: number;
	flags: number;
	nameID: number;
}
export var sfntVariationAxis: interop.StructType<sfntVariationAxis>;

export interface sfntVariationHeader {
	version: number;
	offsetToData: number;
	countSizePairs: number;
	axisCount: number;
	axisSize: number;
	instanceCount: number;
	instanceSize: number;
	axis: interop.Reference<sfntVariationAxis>;
	instance: interop.Reference<sfntInstance>;
}
export var sfntVariationHeader: interop.StructType<sfntVariationHeader>;

export const sizeof_sfntCMapEncoding: number;

export const sizeof_sfntCMapExtendedSubHeader: number;

export const sizeof_sfntCMapHeader: number;

export const sizeof_sfntCMapSubHeader: number;

export const sizeof_sfntDescriptorHeader: number;

export const sizeof_sfntDirectory: number;

export const sizeof_sfntInstance: number;

export const sizeof_sfntNameHeader: number;

export const sizeof_sfntNameRecord: number;

export const sizeof_sfntVariationAxis: number;

export const sizeof_sfntVariationHeader: number;

export const variationFontTableTag: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreText": typeof import("ns:native/ios/CoreText");
	}
}

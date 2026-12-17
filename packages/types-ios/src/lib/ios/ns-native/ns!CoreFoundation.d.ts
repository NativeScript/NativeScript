/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!_DarwinFoundation3.d.ts" />
declare module "ns:native/ios/CoreFoundation" {
import type * as interop from "ns:interop";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSAttributedString, NSCalendar, NSCharacterSet, NSData, NSDictionary, NSError, NSFileSecurity, NSInputStream, NSLocale, NSMachPort, NSMessagePort, NSNull, NSOutputStream, NSSet, NSTimeZone, NSTimer, NSURL } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/Darwin";
export * from "ns:native/ios/Dispatch";
export * from "ns:native/ios/_DarwinFoundation2";
export * from "ns:native/ios/_DarwinFoundation3";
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
 * @deprecated 8.0
 */
export function CFAbsoluteTimeAddGregorianUnits(at: number, tz: NSTimeZone, units: CFGregorianUnits): number;

export function CFAbsoluteTimeGetCurrent(): number;

/**
 * @since 2.0
 * @deprecated 8.0
 */
export function CFAbsoluteTimeGetDayOfWeek(at: number, tz: NSTimeZone): number;

/**
 * @since 2.0
 * @deprecated 8.0
 */
export function CFAbsoluteTimeGetDayOfYear(at: number, tz: NSTimeZone): number;

/**
 * @since 2.0
 * @deprecated 8.0
 */
export function CFAbsoluteTimeGetDifferenceAsGregorianUnits(at1: number, at2: number, tz: NSTimeZone, unitFlags: number): CFGregorianUnits;

/**
 * @since 2.0
 * @deprecated 8.0
 */
export function CFAbsoluteTimeGetGregorianDate(at: number, tz: NSTimeZone): CFGregorianDate;

/**
 * @since 2.0
 * @deprecated 8.0
 */
export function CFAbsoluteTimeGetWeekOfYear(at: number, tz: NSTimeZone): number;

export function CFAllocatorAllocate(allocator: any, size: number, hint: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 18.0
 */
export function CFAllocatorAllocateBytes(allocator: any, size: number, hint: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 18.0
 */
export function CFAllocatorAllocateTyped(allocator: any, size: number, descriptor: number, hint: number): interop.Pointer | interop.Reference<any> | null;

export interface CFAllocatorContext {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
	allocate: interop.FunctionReference<(p1: number, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	reallocate: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: number, p4: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	deallocate: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	preferredSize: interop.FunctionReference<(p1: number, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => number>;
}
export var CFAllocatorContext: interop.StructType<CFAllocatorContext>;

export function CFAllocatorCreate(allocator: any, context: interop.Pointer | interop.Reference<CFAllocatorContext> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<any>;

export function CFAllocatorDeallocate(allocator: any, ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFAllocatorGetContext(allocator: any, context: interop.Pointer | interop.Reference<CFAllocatorContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFAllocatorGetDefault(): interop.Unmanaged<any>;

export function CFAllocatorGetPreferredSizeForSize(allocator: any, size: number, hint: number): number;

export function CFAllocatorGetTypeID(): number;

export function CFAllocatorReallocate(allocator: any, ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, newsize: number, hint: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 18.0
 */
export function CFAllocatorReallocateBytes(allocator: any, ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, newsize: number, hint: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 18.0
 */
export function CFAllocatorReallocateTyped(allocator: any, ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, newsize: number, descriptor: number, hint: number): interop.Pointer | interop.Reference<any> | null;

export function CFAllocatorSetDefault(allocator: any): void;

export function CFArrayAppendArray(theArray: NSArray<any> | any[], otherArray: NSArray<any> | any[], otherRange: CFRange): void;

export function CFArrayAppendValue(theArray: NSArray<any> | any[], value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFArrayApplyFunction(theArray: NSArray<any> | any[], range: CFRange, applier: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFArrayBSearchValues(theArray: NSArray<any> | any[], range: CFRange, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, comparator: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => CFComparisonResult>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export interface CFArrayCallBacks {
	version: number;
	retain: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
	equal: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => boolean>;
}
export var CFArrayCallBacks: interop.StructType<CFArrayCallBacks>;

export function CFArrayContainsValue(theArray: NSArray<any> | any[], range: CFRange, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFArrayCreate(allocator: any, values: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, numValues: number, callBacks: interop.Pointer | interop.Reference<CFArrayCallBacks> | ArrayBufferLike | ArrayBufferView | null): NSArray<any>;

export function CFArrayCreateCopy(allocator: any, theArray: NSArray<any> | any[]): NSArray<any>;

export function CFArrayCreateMutable(allocator: any, capacity: number, callBacks: interop.Pointer | interop.Reference<CFArrayCallBacks> | ArrayBufferLike | ArrayBufferView | null): NSArray<any>;

export function CFArrayCreateMutableCopy(allocator: any, capacity: number, theArray: NSArray<any> | any[]): NSArray<any>;

export function CFArrayExchangeValuesAtIndices(theArray: NSArray<any> | any[], idx1: number, idx2: number): void;

export function CFArrayGetCount(theArray: NSArray<any> | any[]): number;

export function CFArrayGetCountOfValue(theArray: NSArray<any> | any[], range: CFRange, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function CFArrayGetFirstIndexOfValue(theArray: NSArray<any> | any[], range: CFRange, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function CFArrayGetLastIndexOfValue(theArray: NSArray<any> | any[], range: CFRange, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function CFArrayGetTypeID(): number;

export function CFArrayGetValueAtIndex(theArray: NSArray<any> | any[], idx: number): interop.Pointer | interop.Reference<any> | null;

export function CFArrayGetValues(theArray: NSArray<any> | any[], range: CFRange, values: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFArrayInsertValueAtIndex(theArray: NSArray<any> | any[], idx: number, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFArrayRemoveAllValues(theArray: NSArray<any> | any[]): void;

export function CFArrayRemoveValueAtIndex(theArray: NSArray<any> | any[], idx: number): void;

export function CFArrayReplaceValues(theArray: NSArray<any> | any[], range: CFRange, newValues: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, newCount: number): void;

export function CFArraySetValueAtIndex(theArray: NSArray<any> | any[], idx: number, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFArraySortValues(theArray: NSArray<any> | any[], range: CFRange, comparator: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => CFComparisonResult>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFAttributedStringBeginEditing(aStr: NSAttributedString): void;

export function CFAttributedStringCreate(alloc: any, str: string, attributes: NSDictionary<any, any>): NSAttributedString;

export function CFAttributedStringCreateCopy(alloc: any, aStr: NSAttributedString): NSAttributedString;

export function CFAttributedStringCreateMutable(alloc: any, maxLength: number): NSAttributedString;

export function CFAttributedStringCreateMutableCopy(alloc: any, maxLength: number, aStr: NSAttributedString): NSAttributedString;

export function CFAttributedStringCreateWithSubstring(alloc: any, aStr: NSAttributedString, range: CFRange): NSAttributedString;

export function CFAttributedStringEndEditing(aStr: NSAttributedString): void;

export function CFAttributedStringGetAttribute(aStr: NSAttributedString, loc: number, attrName: string, effectiveRange: interop.Pointer | interop.Reference<CFRange> | ArrayBufferLike | ArrayBufferView | null): any;

export function CFAttributedStringGetAttributeAndLongestEffectiveRange(aStr: NSAttributedString, loc: number, attrName: string, inRange: CFRange, longestEffectiveRange: interop.Pointer | interop.Reference<CFRange> | ArrayBufferLike | ArrayBufferView | null): any;

export function CFAttributedStringGetAttributes(aStr: NSAttributedString, loc: number, effectiveRange: interop.Pointer | interop.Reference<CFRange> | ArrayBufferLike | ArrayBufferView | null): NSDictionary<any, any>;

export function CFAttributedStringGetAttributesAndLongestEffectiveRange(aStr: NSAttributedString, loc: number, inRange: CFRange, longestEffectiveRange: interop.Pointer | interop.Reference<CFRange> | ArrayBufferLike | ArrayBufferView | null): NSDictionary<any, any>;

export function CFAttributedStringGetBidiLevelsAndResolvedDirections(attributedString: NSAttributedString, range: CFRange, baseDirection: number, bidiLevels: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, baseDirections: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFAttributedStringGetLength(aStr: NSAttributedString): number;

export function CFAttributedStringGetMutableString(aStr: NSAttributedString): string;

/**
 * @since 26.0
 */
export function CFAttributedStringGetStatisticalWritingDirections(attributedString: NSAttributedString, range: CFRange, baseDirection: number, bidiLevels: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, baseDirections: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFAttributedStringGetString(aStr: NSAttributedString): string;

export function CFAttributedStringGetTypeID(): number;

export function CFAttributedStringRemoveAttribute(aStr: NSAttributedString, range: CFRange, attrName: string): void;

export function CFAttributedStringReplaceAttributedString(aStr: NSAttributedString, range: CFRange, replacement: NSAttributedString): void;

export function CFAttributedStringReplaceString(aStr: NSAttributedString, range: CFRange, replacement: string): void;

export function CFAttributedStringSetAttribute(aStr: NSAttributedString, range: CFRange, attrName: string, value: any): void;

export function CFAttributedStringSetAttributes(aStr: NSAttributedString, range: CFRange, replacement: NSDictionary<any, any>, clearOtherAttributes: boolean): void;

/**
 * @since 7.0
 */
export function CFAutorelease(arg: any): any;

export function CFBagAddValue(theBag: any, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFBagApplyFunction(theBag: any, applier: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export interface CFBagCallBacks {
	version: number;
	retain: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
	equal: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => boolean>;
	hash: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
}
export var CFBagCallBacks: interop.StructType<CFBagCallBacks>;

export function CFBagContainsValue(theBag: any, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFBagCreate(allocator: any, values: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, numValues: number, callBacks: interop.Pointer | interop.Reference<CFBagCallBacks> | ArrayBufferLike | ArrayBufferView | null): any;

export function CFBagCreateCopy(allocator: any, theBag: any): any;

export function CFBagCreateMutable(allocator: any, capacity: number, callBacks: interop.Pointer | interop.Reference<CFBagCallBacks> | ArrayBufferLike | ArrayBufferView | null): any;

export function CFBagCreateMutableCopy(allocator: any, capacity: number, theBag: any): any;

export function CFBagGetCount(theBag: any): number;

export function CFBagGetCountOfValue(theBag: any, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function CFBagGetTypeID(): number;

export function CFBagGetValue(theBag: any, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function CFBagGetValueIfPresent(theBag: any, candidate: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFBagGetValues(theBag: any, values: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFBagRemoveAllValues(theBag: any): void;

export function CFBagRemoveValue(theBag: any, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFBagReplaceValue(theBag: any, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFBagSetValue(theBag: any, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFBinaryHeapAddValue(heap: any, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFBinaryHeapApplyFunction(heap: any, applier: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export interface CFBinaryHeapCallBacks {
	version: number;
	retain: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
	compare: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => CFComparisonResult>;
}
export var CFBinaryHeapCallBacks: interop.StructType<CFBinaryHeapCallBacks>;

export interface CFBinaryHeapCompareContext {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
}
export var CFBinaryHeapCompareContext: interop.StructType<CFBinaryHeapCompareContext>;

export function CFBinaryHeapContainsValue(heap: any, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFBinaryHeapCreate(allocator: any, capacity: number, callBacks: interop.Pointer | interop.Reference<CFBinaryHeapCallBacks> | ArrayBufferLike | ArrayBufferView | null, compareContext: interop.Pointer | interop.Reference<CFBinaryHeapCompareContext> | ArrayBufferLike | ArrayBufferView | null): any;

export function CFBinaryHeapCreateCopy(allocator: any, capacity: number, heap: any): any;

export function CFBinaryHeapGetCount(heap: any): number;

export function CFBinaryHeapGetCountOfValue(heap: any, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function CFBinaryHeapGetMinimum(heap: any): interop.Pointer | interop.Reference<any> | null;

export function CFBinaryHeapGetMinimumIfPresent(heap: any, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFBinaryHeapGetTypeID(): number;

export function CFBinaryHeapGetValues(heap: any, values: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFBinaryHeapRemoveAllValues(heap: any): void;

export function CFBinaryHeapRemoveMinimumValue(heap: any): void;

export function CFBitVectorContainsBit(bv: any, range: CFRange, value: number): boolean;

export function CFBitVectorCreate(allocator: any, bytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, numBits: number): any;

export function CFBitVectorCreateCopy(allocator: any, bv: any): any;

export function CFBitVectorCreateMutable(allocator: any, capacity: number): any;

export function CFBitVectorCreateMutableCopy(allocator: any, capacity: number, bv: any): any;

export function CFBitVectorFlipBitAtIndex(bv: any, idx: number): void;

export function CFBitVectorFlipBits(bv: any, range: CFRange): void;

export function CFBitVectorGetBitAtIndex(bv: any, idx: number): number;

export function CFBitVectorGetBits(bv: any, range: CFRange, bytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFBitVectorGetCount(bv: any): number;

export function CFBitVectorGetCountOfBit(bv: any, range: CFRange, value: number): number;

export function CFBitVectorGetFirstIndexOfBit(bv: any, range: CFRange, value: number): number;

export function CFBitVectorGetLastIndexOfBit(bv: any, range: CFRange, value: number): number;

export function CFBitVectorGetTypeID(): number;

export function CFBitVectorSetAllBits(bv: any, value: number): void;

export function CFBitVectorSetBitAtIndex(bv: any, idx: number, value: number): void;

export function CFBitVectorSetBits(bv: any, range: CFRange, value: number): void;

export function CFBitVectorSetCount(bv: any, count: number): void;

export function CFBooleanGetTypeID(): number;

export function CFBooleanGetValue(boolean: number): boolean;

export function CFBundleCopyAuxiliaryExecutableURL(bundle: any, executableName: string): NSURL;

export function CFBundleCopyBuiltInPlugInsURL(bundle: any): NSURL;

export function CFBundleCopyBundleLocalizations(bundle: any): NSArray<any>;

export function CFBundleCopyBundleURL(bundle: any): NSURL;

/**
 * @since 2.0
 */
export function CFBundleCopyExecutableArchitectures(bundle: any): NSArray<any>;

/**
 * @since 2.0
 */
export function CFBundleCopyExecutableArchitecturesForURL(url: NSURL): NSArray<any>;

export function CFBundleCopyExecutableURL(bundle: any): NSURL;

export function CFBundleCopyInfoDictionaryForURL(url: NSURL): NSDictionary<any, any>;

export function CFBundleCopyInfoDictionaryInDirectory(bundleURL: NSURL): NSDictionary<any, any>;

export function CFBundleCopyLocalizationsForPreferences(locArray: NSArray<any> | any[], prefArray: NSArray<any> | any[]): NSArray<any>;

export function CFBundleCopyLocalizationsForURL(url: NSURL): NSArray<any>;

export function CFBundleCopyLocalizedString(bundle: any, key: string, value: string, tableName: string): string;

/**
 * @since 18.4
 */
export function CFBundleCopyLocalizedStringForLocalizations(bundle: any, key: string, value: string, tableName: string, localizations: NSArray<any> | any[]): string;

export function CFBundleCopyPreferredLocalizationsFromArray(locArray: NSArray<any> | any[]): NSArray<any>;

export function CFBundleCopyPrivateFrameworksURL(bundle: any): NSURL;

export function CFBundleCopyResourceURL(bundle: any, resourceName: string, resourceType: string, subDirName: string): NSURL;

export function CFBundleCopyResourceURLForLocalization(bundle: any, resourceName: string, resourceType: string, subDirName: string, localizationName: string): NSURL;

export function CFBundleCopyResourceURLInDirectory(bundleURL: NSURL, resourceName: string, resourceType: string, subDirName: string): NSURL;

export function CFBundleCopyResourceURLsOfType(bundle: any, resourceType: string, subDirName: string): NSArray<any>;

export function CFBundleCopyResourceURLsOfTypeForLocalization(bundle: any, resourceType: string, subDirName: string, localizationName: string): NSArray<any>;

export function CFBundleCopyResourceURLsOfTypeInDirectory(bundleURL: NSURL, resourceType: string, subDirName: string): NSArray<any>;

export function CFBundleCopyResourcesDirectoryURL(bundle: any): NSURL;

export function CFBundleCopySharedFrameworksURL(bundle: any): NSURL;

export function CFBundleCopySharedSupportURL(bundle: any): NSURL;

export function CFBundleCopySupportFilesDirectoryURL(bundle: any): NSURL;

export function CFBundleCreate(allocator: any, bundleURL: NSURL): any;

export function CFBundleCreateBundlesFromDirectory(allocator: any, directoryURL: NSURL, bundleType: string): NSArray<any>;

export function CFBundleGetAllBundles(): NSArray<any>;

export function CFBundleGetBundleWithIdentifier(bundleID: string): any;

export function CFBundleGetDataPointerForName(bundle: any, symbolName: string): interop.Pointer | interop.Reference<any> | null;

export function CFBundleGetDataPointersForNames(bundle: any, symbolNames: NSArray<any> | any[], stbl: interop.Reference<interop.Pointer | interop.Reference<any> | null>): void;

export function CFBundleGetDevelopmentRegion(bundle: any): string;

export function CFBundleGetFunctionPointerForName(bundle: any, functionName: string): interop.Pointer | interop.Reference<any> | null;

export function CFBundleGetFunctionPointersForNames(bundle: any, functionNames: NSArray<any> | any[], ftbl: interop.Reference<interop.Pointer | interop.Reference<any> | null>): void;

export function CFBundleGetIdentifier(bundle: any): string;

export function CFBundleGetInfoDictionary(bundle: any): NSDictionary<any, any>;

export function CFBundleGetLocalInfoDictionary(bundle: any): NSDictionary<any, any>;

export function CFBundleGetMainBundle(): any;

export function CFBundleGetPackageInfo(bundle: any, packageType: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, packageCreator: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFBundleGetPackageInfoInDirectory(url: NSURL, packageType: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, packageCreator: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFBundleGetPlugIn(bundle: any): any;

export function CFBundleGetTypeID(): number;

export function CFBundleGetValueForInfoDictionaryKey(bundle: any, key: string): any;

export function CFBundleGetVersionNumber(bundle: any): number;

export function CFBundleIsExecutableLoaded(bundle: any): boolean;

export function CFBundleLoadExecutable(bundle: any): boolean;

/**
 * @since 2.0
 */
export function CFBundleLoadExecutableAndReturnError(bundle: any, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CFBundlePreflightExecutable(bundle: any, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFBundleUnloadExecutable(bundle: any): void;

export function CFCalendarCopyCurrent(): NSCalendar;

export function CFCalendarCopyLocale(calendar: NSCalendar): NSLocale;

export function CFCalendarCopyTimeZone(calendar: NSCalendar): NSTimeZone;

export function CFCalendarCreateWithIdentifier(allocator: any, identifier: string): NSCalendar;

export function CFCalendarGetFirstWeekday(calendar: NSCalendar): number;

export function CFCalendarGetIdentifier(calendar: NSCalendar): string;

export function CFCalendarGetMaximumRangeOfUnit(calendar: NSCalendar, unit: CFCalendarUnit): CFRange;

export function CFCalendarGetMinimumDaysInFirstWeek(calendar: NSCalendar): number;

export function CFCalendarGetMinimumRangeOfUnit(calendar: NSCalendar, unit: CFCalendarUnit): CFRange;

export function CFCalendarGetOrdinalityOfUnit(calendar: NSCalendar, smallerUnit: CFCalendarUnit, biggerUnit: CFCalendarUnit, at: number): number;

export function CFCalendarGetRangeOfUnit(calendar: NSCalendar, smallerUnit: CFCalendarUnit, biggerUnit: CFCalendarUnit, at: number): CFRange;

/**
 * @since 2.0
 */
export function CFCalendarGetTimeRangeOfUnit(calendar: NSCalendar, unit: CFCalendarUnit, at: number, startp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, tip: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFCalendarGetTypeID(): number;

export function CFCalendarSetFirstWeekday(calendar: NSCalendar, wkdy: number): void;

export function CFCalendarSetLocale(calendar: NSCalendar, locale: NSLocale): void;

export function CFCalendarSetMinimumDaysInFirstWeek(calendar: NSCalendar, mwd: number): void;

export function CFCalendarSetTimeZone(calendar: NSCalendar, tz: NSTimeZone): void;

export const enum CFCalendarUnit {

	kCFCalendarUnitEra = 2,

	kCFCalendarUnitYear = 4,

	kCFCalendarUnitMonth = 8,

	kCFCalendarUnitDay = 16,

	kCFCalendarUnitHour = 32,

	kCFCalendarUnitMinute = 64,

	kCFCalendarUnitSecond = 128,

	kCFCalendarUnitWeek = 256,

	kCFCalendarUnitWeekday = 512,

	kCFCalendarUnitWeekdayOrdinal = 1024,

	kCFCalendarUnitQuarter = 2048,

	kCFCalendarUnitWeekOfMonth = 4096,

	kCFCalendarUnitWeekOfYear = 8192,

	kCFCalendarUnitYearForWeekOfYear = 16384,

	kCFCalendarUnitDayOfYear = 65536
}

export function CFCharacterSetAddCharactersInRange(theSet: NSCharacterSet, theRange: CFRange): void;

export function CFCharacterSetAddCharactersInString(theSet: NSCharacterSet, theString: string): void;

export function CFCharacterSetCreateBitmapRepresentation(alloc: any, theSet: NSCharacterSet): NSData;

export function CFCharacterSetCreateCopy(alloc: any, theSet: NSCharacterSet): NSCharacterSet;

export function CFCharacterSetCreateInvertedSet(alloc: any, theSet: NSCharacterSet): NSCharacterSet;

export function CFCharacterSetCreateMutable(alloc: any): NSCharacterSet;

export function CFCharacterSetCreateMutableCopy(alloc: any, theSet: NSCharacterSet): NSCharacterSet;

export function CFCharacterSetCreateWithBitmapRepresentation(alloc: any, theData: NSData): NSCharacterSet;

export function CFCharacterSetCreateWithCharactersInRange(alloc: any, theRange: CFRange): NSCharacterSet;

export function CFCharacterSetCreateWithCharactersInString(alloc: any, theString: string): NSCharacterSet;

export function CFCharacterSetGetPredefined(theSetIdentifier: CFCharacterSetPredefinedSet): NSCharacterSet;

export function CFCharacterSetGetTypeID(): number;

export function CFCharacterSetHasMemberInPlane(theSet: NSCharacterSet, thePlane: number): boolean;

export function CFCharacterSetIntersect(theSet: NSCharacterSet, theOtherSet: NSCharacterSet): void;

export function CFCharacterSetInvert(theSet: NSCharacterSet): void;

export function CFCharacterSetIsCharacterMember(theSet: NSCharacterSet, theChar: number): boolean;

export function CFCharacterSetIsLongCharacterMember(theSet: NSCharacterSet, theChar: number): boolean;

export function CFCharacterSetIsSupersetOfSet(theSet: NSCharacterSet, theOtherset: NSCharacterSet): boolean;

export const enum CFCharacterSetPredefinedSet {

	kCFCharacterSetControl = 1,

	kCFCharacterSetWhitespace = 2,

	kCFCharacterSetWhitespaceAndNewline = 3,

	kCFCharacterSetDecimalDigit = 4,

	kCFCharacterSetLetter = 5,

	kCFCharacterSetLowercaseLetter = 6,

	kCFCharacterSetUppercaseLetter = 7,

	kCFCharacterSetNonBase = 8,

	kCFCharacterSetDecomposable = 9,

	kCFCharacterSetAlphaNumeric = 10,

	kCFCharacterSetPunctuation = 11,

	kCFCharacterSetCapitalizedLetter = 13,

	kCFCharacterSetSymbol = 14,

	kCFCharacterSetNewline = 15,

	kCFCharacterSetIllegal = 12
}

export function CFCharacterSetRemoveCharactersInRange(theSet: NSCharacterSet, theRange: CFRange): void;

export function CFCharacterSetRemoveCharactersInString(theSet: NSCharacterSet, theString: string): void;

export function CFCharacterSetUnion(theSet: NSCharacterSet, theOtherSet: NSCharacterSet): void;

export const enum CFComparisonResult {

	kCFCompareLessThan = -1,

	kCFCompareEqualTo = 0,

	kCFCompareGreaterThan = 1
}

export function CFCopyDescription(cf: any): string;

/**
 * @since 5.0
 */
export function CFCopyHomeDirectoryURL(): NSURL;

export function CFCopyTypeIDDescription(type_id: number): string;

export function CFDataAppendBytes(theData: NSData, bytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): void;

export function CFDataCreate(allocator: any, bytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): NSData;

export function CFDataCreateCopy(allocator: any, theData: NSData): NSData;

export function CFDataCreateMutable(allocator: any, capacity: number): NSData;

export function CFDataCreateMutableCopy(allocator: any, capacity: number, theData: NSData): NSData;

export function CFDataCreateWithBytesNoCopy(allocator: any, bytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number, bytesDeallocator: any): NSData;

export function CFDataDeleteBytes(theData: NSData, range: CFRange): void;

/**
 * @since 4.0
 */
export function CFDataFind(theData: NSData, dataToFind: NSData, searchRange: CFRange, compareOptions: CFDataSearchFlags): CFRange;

export function CFDataGetBytePtr(theData: NSData): interop.Pointer | interop.Reference<any> | null;

export function CFDataGetBytes(theData: NSData, range: CFRange, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFDataGetLength(theData: NSData): number;

export function CFDataGetMutableBytePtr(theData: NSData): interop.Pointer | interop.Reference<any> | null;

export function CFDataGetTypeID(): number;

export function CFDataIncreaseLength(theData: NSData, extraLength: number): void;

export function CFDataReplaceBytes(theData: NSData, range: CFRange, newBytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, newLength: number): void;

/**
 * @since 4.0
 */
export const enum CFDataSearchFlags {

	kCFDataSearchBackwards = 1,

	kCFDataSearchAnchored = 2
}

export function CFDataSetLength(theData: NSData, length: number): void;

export function CFDateCompare(theDate: Date, otherDate: Date, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): CFComparisonResult;

export function CFDateCreate(allocator: any, at: number): Date;

export function CFDateFormatterCopyProperty(formatter: any, key: string): any;

export function CFDateFormatterCreate(allocator: any, locale: NSLocale, dateStyle: CFDateFormatterStyle, timeStyle: CFDateFormatterStyle): any;

/**
 * @since 4.0
 */
export function CFDateFormatterCreateDateFormatFromTemplate(allocator: any, tmplate: string, options: number, locale: NSLocale): string;

export function CFDateFormatterCreateDateFromString(allocator: any, formatter: any, string: string, rangep: interop.Pointer | interop.Reference<CFRange> | ArrayBufferLike | ArrayBufferView | null): Date;

/**
 * @since 10.0
 */
export function CFDateFormatterCreateISO8601Formatter(allocator: any, formatOptions: CFISO8601DateFormatOptions): any;

export function CFDateFormatterCreateStringWithAbsoluteTime(allocator: any, formatter: any, at: number): string;

export function CFDateFormatterCreateStringWithDate(allocator: any, formatter: any, date: Date): string;

export function CFDateFormatterGetAbsoluteTimeFromString(formatter: any, string: string, rangep: interop.Pointer | interop.Reference<CFRange> | ArrayBufferLike | ArrayBufferView | null, atp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFDateFormatterGetDateStyle(formatter: any): CFDateFormatterStyle;

export function CFDateFormatterGetFormat(formatter: any): string;

export function CFDateFormatterGetLocale(formatter: any): NSLocale;

export function CFDateFormatterGetTimeStyle(formatter: any): CFDateFormatterStyle;

export function CFDateFormatterGetTypeID(): number;

export function CFDateFormatterSetFormat(formatter: any, formatString: string): void;

export function CFDateFormatterSetProperty(formatter: any, key: string, value: any): void;

export const enum CFDateFormatterStyle {

	kCFDateFormatterNoStyle = 0,

	kCFDateFormatterShortStyle = 1,

	kCFDateFormatterMediumStyle = 2,

	kCFDateFormatterLongStyle = 3,

	kCFDateFormatterFullStyle = 4
}

export function CFDateGetAbsoluteTime(theDate: Date): number;

export function CFDateGetTimeIntervalSinceDate(theDate: Date, otherDate: Date): number;

export function CFDateGetTypeID(): number;

export function CFDictionaryAddValue(theDict: NSDictionary<any, any>, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFDictionaryApplyFunction(theDict: NSDictionary<any, any>, applier: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFDictionaryContainsKey(theDict: NSDictionary<any, any>, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFDictionaryContainsValue(theDict: NSDictionary<any, any>, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFDictionaryCreate(allocator: any, keys: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, values: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, numValues: number, keyCallBacks: interop.Pointer | interop.Reference<CFDictionaryKeyCallBacks> | ArrayBufferLike | ArrayBufferView | null, valueCallBacks: interop.Pointer | interop.Reference<CFDictionaryValueCallBacks> | ArrayBufferLike | ArrayBufferView | null): NSDictionary<any, any>;

export function CFDictionaryCreateCopy(allocator: any, theDict: NSDictionary<any, any>): NSDictionary<any, any>;

export function CFDictionaryCreateMutable(allocator: any, capacity: number, keyCallBacks: interop.Pointer | interop.Reference<CFDictionaryKeyCallBacks> | ArrayBufferLike | ArrayBufferView | null, valueCallBacks: interop.Pointer | interop.Reference<CFDictionaryValueCallBacks> | ArrayBufferLike | ArrayBufferView | null): NSDictionary<any, any>;

export function CFDictionaryCreateMutableCopy(allocator: any, capacity: number, theDict: NSDictionary<any, any>): NSDictionary<any, any>;

export function CFDictionaryGetCount(theDict: NSDictionary<any, any>): number;

export function CFDictionaryGetCountOfKey(theDict: NSDictionary<any, any>, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function CFDictionaryGetCountOfValue(theDict: NSDictionary<any, any>, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function CFDictionaryGetKeysAndValues(theDict: NSDictionary<any, any>, keys: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, values: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFDictionaryGetTypeID(): number;

export function CFDictionaryGetValue(theDict: NSDictionary<any, any>, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function CFDictionaryGetValueIfPresent(theDict: NSDictionary<any, any>, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

export interface CFDictionaryKeyCallBacks {
	version: number;
	retain: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
	equal: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => boolean>;
	hash: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
}
export var CFDictionaryKeyCallBacks: interop.StructType<CFDictionaryKeyCallBacks>;

export function CFDictionaryRemoveAllValues(theDict: NSDictionary<any, any>): void;

export function CFDictionaryRemoveValue(theDict: NSDictionary<any, any>, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFDictionaryReplaceValue(theDict: NSDictionary<any, any>, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFDictionarySetValue(theDict: NSDictionary<any, any>, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export interface CFDictionaryValueCallBacks {
	version: number;
	retain: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
	equal: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => boolean>;
}
export var CFDictionaryValueCallBacks: interop.StructType<CFDictionaryValueCallBacks>;

export function CFEqual(cf1: any, cf2: any): boolean;

/**
 * @since 2.0
 */
export function CFErrorCopyDescription(err: NSError): string;

/**
 * @since 2.0
 */
export function CFErrorCopyFailureReason(err: NSError): string;

/**
 * @since 2.0
 */
export function CFErrorCopyRecoverySuggestion(err: NSError): string;

/**
 * @since 2.0
 */
export function CFErrorCopyUserInfo(err: NSError): NSDictionary<any, any>;

/**
 * @since 2.0
 */
export function CFErrorCreate(allocator: any, domain: string, code: number, userInfo: NSDictionary<any, any>): NSError;

/**
 * @since 2.0
 */
export function CFErrorCreateWithUserInfoKeysAndValues(allocator: any, domain: string, code: number, userInfoKeys: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, userInfoValues: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, numUserInfoValues: number): NSError;

/**
 * @since 2.0
 */
export function CFErrorGetCode(err: NSError): number;

/**
 * @since 2.0
 */
export function CFErrorGetDomain(err: NSError): string;

/**
 * @since 2.0
 */
export function CFErrorGetTypeID(): number;

export interface CFFileDescriptorContext {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
}
export var CFFileDescriptorContext: interop.StructType<CFFileDescriptorContext>;

/**
 * @since 2.0
 */
export function CFFileDescriptorCreate(allocator: any, fd: number, closeOnInvalidate: boolean, callout: interop.FunctionReference<(p1: any, p2: number, p3: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<CFFileDescriptorContext> | ArrayBufferLike | ArrayBufferView | null): any;

/**
 * @since 2.0
 */
export function CFFileDescriptorCreateRunLoopSource(allocator: any, f: any, order: number): any;

/**
 * @since 2.0
 */
export function CFFileDescriptorDisableCallBacks(f: any, callBackTypes: number): void;

/**
 * @since 2.0
 */
export function CFFileDescriptorEnableCallBacks(f: any, callBackTypes: number): void;

/**
 * @since 2.0
 */
export function CFFileDescriptorGetContext(f: any, context: interop.Pointer | interop.Reference<CFFileDescriptorContext> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 */
export function CFFileDescriptorGetNativeDescriptor(f: any): number;

/**
 * @since 2.0
 */
export function CFFileDescriptorGetTypeID(): number;

/**
 * @since 2.0
 */
export function CFFileDescriptorInvalidate(f: any): void;

/**
 * @since 2.0
 */
export function CFFileDescriptorIsValid(f: any): boolean;

/**
 * @since 6.0
 */
export const enum CFFileSecurityClearOptions {

	kCFFileSecurityClearOwner = 1,

	kCFFileSecurityClearGroup = 2,

	kCFFileSecurityClearMode = 4,

	kCFFileSecurityClearOwnerUUID = 8,

	kCFFileSecurityClearGroupUUID = 16,

	kCFFileSecurityClearAccessControlList = 32
}

/**
 * @since 6.0
 */
export function CFFileSecurityClearProperties(fileSec: NSFileSecurity, clearPropertyMask: CFFileSecurityClearOptions): boolean;

/**
 * @since 5.0
 */
export function CFFileSecurityCopyAccessControlList(fileSec: NSFileSecurity, accessControlList: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 5.0
 */
export function CFFileSecurityCopyGroupUUID(fileSec: NSFileSecurity, groupUUID: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 5.0
 */
export function CFFileSecurityCopyOwnerUUID(fileSec: NSFileSecurity, ownerUUID: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 5.0
 */
export function CFFileSecurityCreate(allocator: any): NSFileSecurity;

/**
 * @since 5.0
 */
export function CFFileSecurityCreateCopy(allocator: any, fileSec: NSFileSecurity): NSFileSecurity;

/**
 * @since 5.0
 */
export function CFFileSecurityGetGroup(fileSec: NSFileSecurity, group: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 5.0
 */
export function CFFileSecurityGetMode(fileSec: NSFileSecurity, mode: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 5.0
 */
export function CFFileSecurityGetOwner(fileSec: NSFileSecurity, owner: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 5.0
 */
export function CFFileSecurityGetTypeID(): number;

/**
 * @since 5.0
 */
export function CFFileSecuritySetAccessControlList(fileSec: NSFileSecurity, accessControlList: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 5.0
 */
export function CFFileSecuritySetGroup(fileSec: NSFileSecurity, group: number): boolean;

/**
 * @since 5.0
 */
export function CFFileSecuritySetGroupUUID(fileSec: NSFileSecurity, groupUUID: any): boolean;

/**
 * @since 5.0
 */
export function CFFileSecuritySetMode(fileSec: NSFileSecurity, mode: number): boolean;

/**
 * @since 5.0
 */
export function CFFileSecuritySetOwner(fileSec: NSFileSecurity, owner: number): boolean;

/**
 * @since 5.0
 */
export function CFFileSecuritySetOwnerUUID(fileSec: NSFileSecurity, ownerUUID: any): boolean;

export function CFGetAllocator(cf: any): any;

export function CFGetRetainCount(cf: any): number;

export function CFGetTypeID(cf: any): number;

export interface CFGregorianDate {
	year: number;
	month: number;
	day: number;
	hour: number;
	minute: number;
	second: number;
}
export var CFGregorianDate: interop.StructType<CFGregorianDate>;

/**
 * @since 2.0
 * @deprecated 8.0
 */
export function CFGregorianDateGetAbsoluteTime(gdate: CFGregorianDate, tz: NSTimeZone): number;

/**
 * @since 2.0
 * @deprecated 8.0
 */
export function CFGregorianDateIsValid(gdate: CFGregorianDate, unitFlags: number): boolean;

export const enum CFGregorianUnitFlags {

	kCFGregorianUnitsYears = 1,

	kCFGregorianUnitsMonths = 2,

	kCFGregorianUnitsDays = 4,

	kCFGregorianUnitsHours = 8,

	kCFGregorianUnitsMinutes = 16,

	kCFGregorianUnitsSeconds = 32,

	kCFGregorianAllUnits = 16777215
}

export interface CFGregorianUnits {
	years: number;
	months: number;
	days: number;
	hours: number;
	minutes: number;
	seconds: number;
}
export var CFGregorianUnits: interop.StructType<CFGregorianUnits>;

export function CFHash(cf: any): number;

export const enum CFISO8601DateFormatOptions {

	kCFISO8601DateFormatWithYear = 1,

	kCFISO8601DateFormatWithMonth = 2,

	kCFISO8601DateFormatWithWeekOfYear = 4,

	kCFISO8601DateFormatWithDay = 16,

	kCFISO8601DateFormatWithTime = 32,

	kCFISO8601DateFormatWithTimeZone = 64,

	kCFISO8601DateFormatWithSpaceBetweenDateAndTime = 128,

	kCFISO8601DateFormatWithDashSeparatorInDate = 256,

	kCFISO8601DateFormatWithColonSeparatorInTime = 512,

	kCFISO8601DateFormatWithColonSeparatorInTimeZone = 1024,

	kCFISO8601DateFormatWithFractionalSeconds = 2048,

	kCFISO8601DateFormatWithFullDate = 275,

	kCFISO8601DateFormatWithFullTime = 1632,

	kCFISO8601DateFormatWithInternetDateTime = 1907
}

export function CFLocaleCopyAvailableLocaleIdentifiers(): NSArray<any>;

/**
 * @since 2.0
 */
export function CFLocaleCopyCommonISOCurrencyCodes(): NSArray<any>;

export function CFLocaleCopyCurrent(): NSLocale;

export function CFLocaleCopyDisplayNameForPropertyValue(displayLocale: NSLocale, key: string, value: string): string;

export function CFLocaleCopyISOCountryCodes(): NSArray<any>;

export function CFLocaleCopyISOCurrencyCodes(): NSArray<any>;

export function CFLocaleCopyISOLanguageCodes(): NSArray<any>;

/**
 * @since 2.0
 */
export function CFLocaleCopyPreferredLanguages(): NSArray<any>;

export function CFLocaleCreate(allocator: any, localeIdentifier: string): NSLocale;

export function CFLocaleCreateCanonicalLanguageIdentifierFromString(allocator: any, localeIdentifier: string): string;

export function CFLocaleCreateCanonicalLocaleIdentifierFromScriptManagerCodes(allocator: any, lcode: number, rcode: number): string;

export function CFLocaleCreateCanonicalLocaleIdentifierFromString(allocator: any, localeIdentifier: string): string;

export function CFLocaleCreateComponentsFromLocaleIdentifier(allocator: any, localeID: string): NSDictionary<any, any>;

export function CFLocaleCreateCopy(allocator: any, locale: NSLocale): NSLocale;

export function CFLocaleCreateLocaleIdentifierFromComponents(allocator: any, dictionary: NSDictionary<any, any>): string;

/**
 * @since 4.0
 */
export function CFLocaleCreateLocaleIdentifierFromWindowsLocaleCode(allocator: any, lcid: number): string;

export function CFLocaleGetIdentifier(locale: NSLocale): string;

/**
 * @since 4.0
 */
export function CFLocaleGetLanguageCharacterDirection(isoLangCode: string): CFLocaleLanguageDirection;

/**
 * @since 4.0
 */
export function CFLocaleGetLanguageLineDirection(isoLangCode: string): CFLocaleLanguageDirection;

export function CFLocaleGetSystem(): NSLocale;

export function CFLocaleGetTypeID(): number;

export function CFLocaleGetValue(locale: NSLocale, key: string): any;

/**
 * @since 4.0
 */
export function CFLocaleGetWindowsLocaleCodeFromLocaleIdentifier(localeIdentifier: string): number;

export const enum CFLocaleLanguageDirection {

	kCFLocaleLanguageDirectionUnknown = 0,

	kCFLocaleLanguageDirectionLeftToRight = 1,

	kCFLocaleLanguageDirectionRightToLeft = 2,

	kCFLocaleLanguageDirectionTopToBottom = 3,

	kCFLocaleLanguageDirectionBottomToTop = 4
}

export interface CFMachPortContext {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
}
export var CFMachPortContext: interop.StructType<CFMachPortContext>;

export function CFMachPortCreate(allocator: any, callout: interop.FunctionReference<(p1: NSMachPort, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<CFMachPortContext> | ArrayBufferLike | ArrayBufferView | null, shouldFreeInfo: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSMachPort;

export function CFMachPortCreateRunLoopSource(allocator: any, port: NSMachPort, order: number): any;

export function CFMachPortCreateWithPort(allocator: any, portNum: number, callout: interop.FunctionReference<(p1: NSMachPort, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<CFMachPortContext> | ArrayBufferLike | ArrayBufferView | null, shouldFreeInfo: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSMachPort;

export function CFMachPortGetContext(port: NSMachPort, context: interop.Pointer | interop.Reference<CFMachPortContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFMachPortGetInvalidationCallBack(port: NSMachPort): interop.FunctionReference<(p1: NSMachPort, p2: interop.Pointer | interop.Reference<any> | null) => void>;

export function CFMachPortGetPort(port: NSMachPort): number;

export function CFMachPortGetTypeID(): number;

export function CFMachPortInvalidate(port: NSMachPort): void;

export function CFMachPortIsValid(port: NSMachPort): boolean;

export function CFMachPortSetInvalidationCallBack(port: NSMachPort, callout: interop.FunctionReference<(p1: NSMachPort, p2: interop.Pointer | interop.Reference<any> | null) => void>): void;

export function CFMakeCollectable(cf: any): interop.Unmanaged<any>;

export interface CFMessagePortContext {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
}
export var CFMessagePortContext: interop.StructType<CFMessagePortContext>;

export function CFMessagePortCreateLocal(allocator: any, name: string, callout: interop.FunctionReference<(p1: NSMessagePort, p2: number, p3: NSData, p4: interop.Pointer | interop.Reference<any> | null) => NSData>, context: interop.Pointer | interop.Reference<CFMessagePortContext> | ArrayBufferLike | ArrayBufferView | null, shouldFreeInfo: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSMessagePort;

export function CFMessagePortCreateRemote(allocator: any, name: string): NSMessagePort;

export function CFMessagePortCreateRunLoopSource(allocator: any, local: NSMessagePort, order: number): any;

export function CFMessagePortGetContext(ms: NSMessagePort, context: interop.Pointer | interop.Reference<CFMessagePortContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFMessagePortGetInvalidationCallBack(ms: NSMessagePort): interop.FunctionReference<(p1: NSMessagePort, p2: interop.Pointer | interop.Reference<any> | null) => void>;

export function CFMessagePortGetName(ms: NSMessagePort): string;

export function CFMessagePortGetTypeID(): number;

export function CFMessagePortInvalidate(ms: NSMessagePort): void;

export function CFMessagePortIsRemote(ms: NSMessagePort): boolean;

export function CFMessagePortIsValid(ms: NSMessagePort): boolean;

export function CFMessagePortSendRequest(remote: NSMessagePort, msgid: number, data: NSData, sendTimeout: number, rcvTimeout: number, replyMode: string, returnData: interop.Pointer | interop.Reference<NSData> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 4.0
 */
export function CFMessagePortSetDispatchQueue(ms: NSMessagePort, queue: NSObject & OS_dispatch_queue): void;

export function CFMessagePortSetInvalidationCallBack(ms: NSMessagePort, callout: interop.FunctionReference<(p1: NSMessagePort, p2: interop.Pointer | interop.Reference<any> | null) => void>): void;

export function CFMessagePortSetName(ms: NSMessagePort, newName: string): boolean;

export function CFNotificationCenterAddObserver(center: any, observer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callBack: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null, p3: string, p4: interop.Pointer | interop.Reference<any> | null, p5: NSDictionary<any, any>) => void>, name: string, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, suspensionBehavior: CFNotificationSuspensionBehavior): void;

export function CFNotificationCenterGetDarwinNotifyCenter(): any;

export function CFNotificationCenterGetLocalCenter(): any;

export function CFNotificationCenterGetTypeID(): number;

export function CFNotificationCenterPostNotification(center: any, name: string, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, userInfo: NSDictionary<any, any>, deliverImmediately: boolean): void;

export function CFNotificationCenterPostNotificationWithOptions(center: any, name: string, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, userInfo: NSDictionary<any, any>, options: number): void;

export function CFNotificationCenterRemoveEveryObserver(center: any, observer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFNotificationCenterRemoveObserver(center: any, observer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string, object: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export const enum CFNotificationSuspensionBehavior {

	Drop = 1,

	Coalesce = 2,

	Hold = 3,

	DeliverImmediately = 4
}

export function CFNullGetTypeID(): number;

export function CFNumberCompare(number: number, otherNumber: number, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): CFComparisonResult;

export function CFNumberCreate(allocator: any, theType: CFNumberType, valuePtr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function CFNumberFormatterCopyProperty(formatter: any, key: string): any;

export function CFNumberFormatterCreate(allocator: any, locale: NSLocale, style: CFNumberFormatterStyle): any;

export function CFNumberFormatterCreateNumberFromString(allocator: any, formatter: any, string: string, rangep: interop.Pointer | interop.Reference<CFRange> | ArrayBufferLike | ArrayBufferView | null, options: number): number;

export function CFNumberFormatterCreateStringWithNumber(allocator: any, formatter: any, number: number): string;

export function CFNumberFormatterCreateStringWithValue(allocator: any, formatter: any, numberType: CFNumberType, valuePtr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): string;

export function CFNumberFormatterGetDecimalInfoForCurrencyCode(currencyCode: string, defaultFractionDigits: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, roundingIncrement: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFNumberFormatterGetFormat(formatter: any): string;

export function CFNumberFormatterGetLocale(formatter: any): NSLocale;

export function CFNumberFormatterGetStyle(formatter: any): CFNumberFormatterStyle;

export function CFNumberFormatterGetTypeID(): number;

export function CFNumberFormatterGetValueFromString(formatter: any, string: string, rangep: interop.Pointer | interop.Reference<CFRange> | ArrayBufferLike | ArrayBufferView | null, numberType: CFNumberType, valuePtr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export const enum CFNumberFormatterOptionFlags {

	kCFNumberFormatterParseIntegersOnly = 1
}

export const enum CFNumberFormatterPadPosition {

	kCFNumberFormatterPadBeforePrefix = 0,

	kCFNumberFormatterPadAfterPrefix = 1,

	kCFNumberFormatterPadBeforeSuffix = 2,

	kCFNumberFormatterPadAfterSuffix = 3
}

export const enum CFNumberFormatterRoundingMode {

	kCFNumberFormatterRoundCeiling = 0,

	kCFNumberFormatterRoundFloor = 1,

	kCFNumberFormatterRoundDown = 2,

	kCFNumberFormatterRoundUp = 3,

	kCFNumberFormatterRoundHalfEven = 4,

	kCFNumberFormatterRoundHalfDown = 5,

	kCFNumberFormatterRoundHalfUp = 6
}

export function CFNumberFormatterSetFormat(formatter: any, formatString: string): void;

export function CFNumberFormatterSetProperty(formatter: any, key: string, value: any): void;

export const enum CFNumberFormatterStyle {

	kCFNumberFormatterNoStyle = 0,

	kCFNumberFormatterDecimalStyle = 1,

	kCFNumberFormatterCurrencyStyle = 2,

	kCFNumberFormatterPercentStyle = 3,

	kCFNumberFormatterScientificStyle = 4,

	kCFNumberFormatterSpellOutStyle = 5,

	kCFNumberFormatterOrdinalStyle = 6,

	kCFNumberFormatterCurrencyISOCodeStyle = 8,

	kCFNumberFormatterCurrencyPluralStyle = 9,

	kCFNumberFormatterCurrencyAccountingStyle = 10
}

export function CFNumberGetByteSize(number: number): number;

export function CFNumberGetType(number: number): CFNumberType;

export function CFNumberGetTypeID(): number;

export function CFNumberGetValue(number: number, theType: CFNumberType, valuePtr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFNumberIsFloatType(number: number): boolean;

export const enum CFNumberType {

	kCFNumberSInt8Type = 1,

	kCFNumberSInt16Type = 2,

	kCFNumberSInt32Type = 3,

	kCFNumberSInt64Type = 4,

	kCFNumberFloat32Type = 5,

	kCFNumberFloat64Type = 6,

	kCFNumberCharType = 7,

	kCFNumberShortType = 8,

	kCFNumberIntType = 9,

	kCFNumberLongType = 10,

	kCFNumberLongLongType = 11,

	kCFNumberFloatType = 12,

	kCFNumberDoubleType = 13,

	kCFNumberCFIndexType = 14,

	kCFNumberNSIntegerType = 15,

	kCFNumberCGFloatType = 16,

	kCFNumberMaxType = 16
}

export function CFPlugInAddInstanceForFactory(factoryID: any): void;

export function CFPlugInCreate(allocator: any, plugInURL: NSURL): any;

export function CFPlugInFindFactoriesForPlugInType(typeUUID: any): NSArray<any>;

export function CFPlugInFindFactoriesForPlugInTypeInPlugIn(typeUUID: any, plugIn: any): NSArray<any>;

export function CFPlugInGetBundle(plugIn: any): any;

export function CFPlugInGetTypeID(): number;

export function CFPlugInInstanceCreate(allocator: any, factoryUUID: any, typeUUID: any): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 * @deprecated 27.0
 */
export function CFPlugInInstanceCreateWithInstanceDataSize(allocator: any, instanceDataSize: number, deallocateInstanceFunction: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>, factoryName: string, getInterfaceFunction: interop.FunctionReference<(p1: any, p2: string, p3: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => boolean>): any;

/**
 * @since 2.0
 * @deprecated 27.0
 */
export function CFPlugInInstanceGetFactoryName(instance: any): string;

/**
 * @since 2.0
 * @deprecated 27.0
 */
export function CFPlugInInstanceGetInstanceData(instance: any): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 * @deprecated 27.0
 */
export function CFPlugInInstanceGetInterfaceFunctionTable(instance: any, interfaceName: string, ftbl: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 27.0
 */
export function CFPlugInInstanceGetTypeID(): number;

export function CFPlugInIsLoadOnDemand(plugIn: any): boolean;

export function CFPlugInRegisterFactoryFunction(factoryUUID: any, func: interop.FunctionReference<(p1: any, p2: any) => interop.Pointer | interop.Reference<any> | null>): boolean;

export function CFPlugInRegisterFactoryFunctionByName(factoryUUID: any, plugIn: any, functionName: string): boolean;

export function CFPlugInRegisterPlugInType(factoryUUID: any, typeUUID: any): boolean;

export function CFPlugInRemoveInstanceForFactory(factoryID: any): void;

export function CFPlugInSetLoadOnDemand(plugIn: any, flag: boolean): void;

export function CFPlugInUnregisterFactory(factoryUUID: any): boolean;

export function CFPlugInUnregisterPlugInType(factoryUUID: any, typeUUID: any): boolean;

export function CFPreferencesAddSuitePreferencesToApp(applicationID: string, suiteID: string): void;

export function CFPreferencesAppSynchronize(applicationID: string): boolean;

export function CFPreferencesAppValueIsForced(key: string, applicationID: string): boolean;

export function CFPreferencesCopyAppValue(key: string, applicationID: string): any | null;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function CFPreferencesCopyApplicationList(userName: string, hostName: string): NSArray<any> | null;

export function CFPreferencesCopyKeyList(applicationID: string, userName: string, hostName: string): NSArray<any> | null;

export function CFPreferencesCopyMultiple(keysToFetch: NSArray<any> | any[] | null, applicationID: string, userName: string, hostName: string): NSDictionary<any, any>;

export function CFPreferencesCopyValue(key: string, applicationID: string, userName: string, hostName: string): any | null;

export function CFPreferencesGetAppBooleanValue(key: string, applicationID: string, keyExistsAndHasValidFormat: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): boolean;

export function CFPreferencesGetAppIntegerValue(key: string, applicationID: string, keyExistsAndHasValidFormat: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null): number;

export function CFPreferencesRemoveSuitePreferencesFromApp(applicationID: string, suiteID: string): void;

export function CFPreferencesSetAppValue(key: string, value: any | null, applicationID: string): void;

export function CFPreferencesSetMultiple(keysToSet: NSDictionary<any, any> | null, keysToRemove: NSArray<any> | any[] | null, applicationID: string, userName: string, hostName: string): void;

export function CFPreferencesSetValue(key: string, value: any | null, applicationID: string, userName: string, hostName: string): void;

export function CFPreferencesSynchronize(applicationID: string, userName: string, hostName: string): boolean;

/**
 * @since 4.0
 */
export function CFPropertyListCreateData(allocator: any, propertyList: any, format: CFPropertyListFormat, options: number, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<NSData>;

export function CFPropertyListCreateDeepCopy(allocator: any, propertyList: any, mutabilityOption: number): any;

/**
 * @since 2.0
 * @deprecated 8.0
 */
export function CFPropertyListCreateFromStream(allocator: any, stream: NSInputStream, streamLength: number, mutabilityOption: number, format: interop.Pointer | interop.Reference<CFPropertyListFormat> | ArrayBufferLike | ArrayBufferView | null, errorString: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 8.0
 */
export function CFPropertyListCreateFromXMLData(allocator: any, xmlData: NSData, mutabilityOption: number, errorString: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<any>;

/**
 * @since 4.0
 */
export function CFPropertyListCreateWithData(allocator: any, data: NSData, options: number, format: interop.Pointer | interop.Reference<CFPropertyListFormat> | ArrayBufferLike | ArrayBufferView | null, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<any>;

/**
 * @since 4.0
 */
export function CFPropertyListCreateWithStream(allocator: any, stream: NSInputStream, streamLength: number, options: number, format: interop.Pointer | interop.Reference<CFPropertyListFormat> | ArrayBufferLike | ArrayBufferView | null, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 8.0
 */
export function CFPropertyListCreateXMLData(allocator: any, propertyList: any): interop.Unmanaged<NSData>;

export const enum CFPropertyListFormat {

	kCFPropertyListOpenStepFormat = 1,

	kCFPropertyListXMLFormat_v1_0 = 100,

	kCFPropertyListBinaryFormat_v1_0 = 200
}

export function CFPropertyListIsValid(plist: any, format: CFPropertyListFormat): boolean;

export const enum CFPropertyListMutabilityOptions {

	kCFPropertyListImmutable = 0,

	kCFPropertyListMutableContainers = 1,

	kCFPropertyListMutableContainersAndLeaves = 2
}

/**
 * @since 4.0
 */
export function CFPropertyListWrite(propertyList: any, stream: NSOutputStream, format: CFPropertyListFormat, options: number, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 2.0
 * @deprecated 8.0
 */
export function CFPropertyListWriteToStream(propertyList: any, stream: NSOutputStream, format: CFPropertyListFormat, errorString: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView | null): number;

export interface CFRange {
	location: number;
	length: number;
}
export var CFRange: interop.StructType<CFRange>;

export function CFReadStreamClose(stream: NSInputStream): void;

/**
 * @since 7.0
 */
export function CFReadStreamCopyDispatchQueue(stream: NSInputStream): NSObject & OS_dispatch_queue;

/**
 * @since 2.0
 */
export function CFReadStreamCopyError(stream: NSInputStream): NSError;

export function CFReadStreamCopyProperty(stream: NSInputStream, propertyName: string): any;

export function CFReadStreamCreateWithBytesNoCopy(alloc: any, bytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number, bytesDeallocator: any): NSInputStream;

export function CFReadStreamCreateWithFile(alloc: any, fileURL: NSURL): NSInputStream;

export function CFReadStreamGetBuffer(stream: NSInputStream, maxBytesToRead: number, numBytesRead: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function CFReadStreamGetError(stream: NSInputStream): CFStreamError;

export function CFReadStreamGetStatus(stream: NSInputStream): CFStreamStatus;

export function CFReadStreamGetTypeID(): number;

export function CFReadStreamHasBytesAvailable(stream: NSInputStream): boolean;

export function CFReadStreamOpen(stream: NSInputStream): boolean;

export function CFReadStreamRead(stream: NSInputStream, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferLength: number): number;

export function CFReadStreamScheduleWithRunLoop(stream: NSInputStream, runLoop: any, runLoopMode: string): void;

export function CFReadStreamSetClient(stream: NSInputStream, streamEvents: number, clientCB: interop.FunctionReference<(p1: NSInputStream, p2: CFStreamEventType, p3: interop.Pointer | interop.Reference<any> | null) => void>, clientContext: interop.Pointer | interop.Reference<CFStreamClientContext> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 7.0
 */
export function CFReadStreamSetDispatchQueue(stream: NSInputStream, q: NSObject & OS_dispatch_queue): void;

export function CFReadStreamSetProperty(stream: NSInputStream, propertyName: string, propertyValue: any): boolean;

export function CFReadStreamUnscheduleFromRunLoop(stream: NSInputStream, runLoop: any, runLoopMode: string): void;

export function CFRelease(cf: any): void;

export function CFRetain(cf: any): any;

export const enum CFRunLoopActivity {

	kCFRunLoopEntry = 1,

	kCFRunLoopBeforeTimers = 2,

	kCFRunLoopBeforeSources = 4,

	kCFRunLoopBeforeWaiting = 32,

	kCFRunLoopAfterWaiting = 64,

	kCFRunLoopExit = 128,

	kCFRunLoopAllActivities = 268435455
}

export function CFRunLoopAddCommonMode(rl: any, mode: string): void;

export function CFRunLoopAddObserver(rl: any, observer: any, mode: string): void;

export function CFRunLoopAddSource(rl: any, source: any, mode: string): void;

export function CFRunLoopAddTimer(rl: any, timer: NSTimer, mode: string): void;

export function CFRunLoopContainsObserver(rl: any, observer: any, mode: string): boolean;

export function CFRunLoopContainsSource(rl: any, source: any, mode: string): boolean;

export function CFRunLoopContainsTimer(rl: any, timer: NSTimer, mode: string): boolean;

export function CFRunLoopCopyAllModes(rl: any): NSArray<any>;

export function CFRunLoopCopyCurrentMode(rl: any): string;

export function CFRunLoopGetCurrent(): any;

export function CFRunLoopGetMain(): any;

export function CFRunLoopGetNextTimerFireDate(rl: any, mode: string): number;

export function CFRunLoopGetTypeID(): number;

export function CFRunLoopIsWaiting(rl: any): boolean;

export interface CFRunLoopObserverContext {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
}
export var CFRunLoopObserverContext: interop.StructType<CFRunLoopObserverContext>;

export function CFRunLoopObserverCreate(allocator: any, activities: number, repeats: boolean, order: number, callout: interop.FunctionReference<(p1: any, p2: CFRunLoopActivity, p3: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<CFRunLoopObserverContext> | ArrayBufferLike | ArrayBufferView | null): any;

/**
 * @since 5.0
 */
export function CFRunLoopObserverCreateWithHandler(allocator: any, activities: number, repeats: boolean, order: number, block: (p1: any, p2: CFRunLoopActivity) => void): any;

export function CFRunLoopObserverDoesRepeat(observer: any): boolean;

export function CFRunLoopObserverGetActivities(observer: any): number;

export function CFRunLoopObserverGetContext(observer: any, context: interop.Pointer | interop.Reference<CFRunLoopObserverContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFRunLoopObserverGetOrder(observer: any): number;

export function CFRunLoopObserverGetTypeID(): number;

export function CFRunLoopObserverInvalidate(observer: any): void;

export function CFRunLoopObserverIsValid(observer: any): boolean;

/**
 * @since 4.0
 */
export function CFRunLoopPerformBlock(rl: any, mode: any, block: () => void): void;

export function CFRunLoopRemoveObserver(rl: any, observer: any, mode: string): void;

export function CFRunLoopRemoveSource(rl: any, source: any, mode: string): void;

export function CFRunLoopRemoveTimer(rl: any, timer: NSTimer, mode: string): void;

export function CFRunLoopRun(): void;

export function CFRunLoopRunInMode(mode: string, seconds: number, returnAfterSourceHandled: boolean): CFRunLoopRunResult;

export const enum CFRunLoopRunResult {

	kCFRunLoopRunFinished = 1,

	kCFRunLoopRunStopped = 2,

	kCFRunLoopRunTimedOut = 3,

	kCFRunLoopRunHandledSource = 4
}

export interface CFRunLoopSourceContext {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
	equal: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => boolean>;
	hash: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	schedule: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: any, p3: string) => void>;
	cancel: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: any, p3: string) => void>;
	perform: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
}
export var CFRunLoopSourceContext: interop.StructType<CFRunLoopSourceContext>;

export interface CFRunLoopSourceContext1 {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
	equal: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => boolean>;
	hash: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	getPort: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	perform: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: number, p3: any, p4: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
}
export var CFRunLoopSourceContext1: interop.StructType<CFRunLoopSourceContext1>;

export function CFRunLoopSourceCreate(allocator: any, order: number, context: interop.Pointer | interop.Reference<CFRunLoopSourceContext> | ArrayBufferLike | ArrayBufferView | null): any;

export function CFRunLoopSourceGetContext(source: any, context: interop.Pointer | interop.Reference<CFRunLoopSourceContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFRunLoopSourceGetOrder(source: any): number;

export function CFRunLoopSourceGetTypeID(): number;

export function CFRunLoopSourceInvalidate(source: any): void;

export function CFRunLoopSourceIsValid(source: any): boolean;

export function CFRunLoopSourceSignal(source: any): void;

export function CFRunLoopStop(rl: any): void;

export interface CFRunLoopTimerContext {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
}
export var CFRunLoopTimerContext: interop.StructType<CFRunLoopTimerContext>;

export function CFRunLoopTimerCreate(allocator: any, fireDate: number, interval: number, flags: number, order: number, callout: interop.FunctionReference<(p1: NSTimer, p2: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<CFRunLoopTimerContext> | ArrayBufferLike | ArrayBufferView | null): NSTimer;

/**
 * @since 5.0
 */
export function CFRunLoopTimerCreateWithHandler(allocator: any, fireDate: number, interval: number, flags: number, order: number, block: (p1: NSTimer) => void): NSTimer;

export function CFRunLoopTimerDoesRepeat(timer: NSTimer): boolean;

export function CFRunLoopTimerGetContext(timer: NSTimer, context: interop.Pointer | interop.Reference<CFRunLoopTimerContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFRunLoopTimerGetInterval(timer: NSTimer): number;

export function CFRunLoopTimerGetNextFireDate(timer: NSTimer): number;

export function CFRunLoopTimerGetOrder(timer: NSTimer): number;

/**
 * @since 7.0
 */
export function CFRunLoopTimerGetTolerance(timer: NSTimer): number;

export function CFRunLoopTimerGetTypeID(): number;

export function CFRunLoopTimerInvalidate(timer: NSTimer): void;

export function CFRunLoopTimerIsValid(timer: NSTimer): boolean;

export function CFRunLoopTimerSetNextFireDate(timer: NSTimer, fireDate: number): void;

/**
 * @since 7.0
 */
export function CFRunLoopTimerSetTolerance(timer: NSTimer, tolerance: number): void;

export function CFRunLoopWakeUp(rl: any): void;

export function CFSetAddValue(theSet: NSSet<any>, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFSetApplyFunction(theSet: NSSet<any>, applier: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export interface CFSetCallBacks {
	version: number;
	retain: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
	equal: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => boolean>;
	hash: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
}
export var CFSetCallBacks: interop.StructType<CFSetCallBacks>;

export function CFSetContainsValue(theSet: NSSet<any>, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFSetCreate(allocator: any, values: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, numValues: number, callBacks: interop.Pointer | interop.Reference<CFSetCallBacks> | ArrayBufferLike | ArrayBufferView | null): NSSet<any>;

export function CFSetCreateCopy(allocator: any, theSet: NSSet<any>): NSSet<any>;

export function CFSetCreateMutable(allocator: any, capacity: number, callBacks: interop.Pointer | interop.Reference<CFSetCallBacks> | ArrayBufferLike | ArrayBufferView | null): NSSet<any>;

export function CFSetCreateMutableCopy(allocator: any, capacity: number, theSet: NSSet<any>): NSSet<any>;

export function CFSetGetCount(theSet: NSSet<any>): number;

export function CFSetGetCountOfValue(theSet: NSSet<any>, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

export function CFSetGetTypeID(): number;

export function CFSetGetValue(theSet: NSSet<any>, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function CFSetGetValueIfPresent(theSet: NSSet<any>, candidate: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFSetGetValues(theSet: NSSet<any>, values: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFSetRemoveAllValues(theSet: NSSet<any>): void;

export function CFSetRemoveValue(theSet: NSSet<any>, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFSetReplaceValue(theSet: NSSet<any>, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFSetSetValue(theSet: NSSet<any>, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFShow(obj: any): void;

export function CFShowStr(str: string): void;

export const enum CFSocketCallBackType {

	kCFSocketNoCallBack = 0,

	kCFSocketReadCallBack = 1,

	kCFSocketAcceptCallBack = 2,

	kCFSocketDataCallBack = 3,

	kCFSocketConnectCallBack = 4,

	kCFSocketWriteCallBack = 8
}

export function CFSocketConnectToAddress(s: any, address: NSData, timeout: number): CFSocketError;

export interface CFSocketContext {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
}
export var CFSocketContext: interop.StructType<CFSocketContext>;

export function CFSocketCopyAddress(s: any): NSData;

export function CFSocketCopyPeerAddress(s: any): NSData;

export function CFSocketCopyRegisteredSocketSignature(nameServerSignature: interop.Pointer | interop.Reference<CFSocketSignature> | ArrayBufferLike | ArrayBufferView | null, timeout: number, name: string, signature: interop.Pointer | interop.Reference<CFSocketSignature> | ArrayBufferLike | ArrayBufferView | null, nameServerAddress: interop.Pointer | interop.Reference<NSData> | ArrayBufferLike | ArrayBufferView | null): CFSocketError;

export function CFSocketCopyRegisteredValue(nameServerSignature: interop.Pointer | interop.Reference<CFSocketSignature> | ArrayBufferLike | ArrayBufferView | null, timeout: number, name: string, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, nameServerAddress: interop.Pointer | interop.Reference<NSData> | ArrayBufferLike | ArrayBufferView | null): CFSocketError;

export function CFSocketCreate(allocator: any, protocolFamily: number, socketType: number, protocol: number, callBackTypes: number, callout: interop.FunctionReference<(p1: any, p2: CFSocketCallBackType, p3: NSData, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<CFSocketContext> | ArrayBufferLike | ArrayBufferView | null): any;

export function CFSocketCreateConnectedToSocketSignature(allocator: any, signature: interop.Pointer | interop.Reference<CFSocketSignature> | ArrayBufferLike | ArrayBufferView | null, callBackTypes: number, callout: interop.FunctionReference<(p1: any, p2: CFSocketCallBackType, p3: NSData, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<CFSocketContext> | ArrayBufferLike | ArrayBufferView | null, timeout: number): any;

export function CFSocketCreateRunLoopSource(allocator: any, s: any, order: number): any;

export function CFSocketCreateWithNative(allocator: any, sock: number, callBackTypes: number, callout: interop.FunctionReference<(p1: any, p2: CFSocketCallBackType, p3: NSData, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<CFSocketContext> | ArrayBufferLike | ArrayBufferView | null): any;

export function CFSocketCreateWithSocketSignature(allocator: any, signature: interop.Pointer | interop.Reference<CFSocketSignature> | ArrayBufferLike | ArrayBufferView | null, callBackTypes: number, callout: interop.FunctionReference<(p1: any, p2: CFSocketCallBackType, p3: NSData, p4: interop.Pointer | interop.Reference<any> | null, p5: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<CFSocketContext> | ArrayBufferLike | ArrayBufferView | null): any;

export function CFSocketDisableCallBacks(s: any, callBackTypes: number): void;

export function CFSocketEnableCallBacks(s: any, callBackTypes: number): void;

export const enum CFSocketError {

	kCFSocketSuccess = 0,

	kCFSocketError = -1,

	kCFSocketTimeout = -2
}

export function CFSocketGetContext(s: any, context: interop.Pointer | interop.Reference<CFSocketContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFSocketGetDefaultNameRegistryPortNumber(): number;

export function CFSocketGetNative(s: any): number;

export function CFSocketGetSocketFlags(s: any): number;

export function CFSocketGetTypeID(): number;

export function CFSocketInvalidate(s: any): void;

export function CFSocketIsValid(s: any): boolean;

export function CFSocketRegisterSocketSignature(nameServerSignature: interop.Pointer | interop.Reference<CFSocketSignature> | ArrayBufferLike | ArrayBufferView | null, timeout: number, name: string, signature: interop.Pointer | interop.Reference<CFSocketSignature> | ArrayBufferLike | ArrayBufferView | null): CFSocketError;

export function CFSocketRegisterValue(nameServerSignature: interop.Pointer | interop.Reference<CFSocketSignature> | ArrayBufferLike | ArrayBufferView | null, timeout: number, name: string, value: any): CFSocketError;

export function CFSocketSendData(s: any, address: NSData, data: NSData, timeout: number): CFSocketError;

export function CFSocketSetAddress(s: any, address: NSData): CFSocketError;

export function CFSocketSetDefaultNameRegistryPortNumber(port: number): void;

export function CFSocketSetSocketFlags(s: any, flags: number): void;

export interface CFSocketSignature {
	protocolFamily: number;
	socketType: number;
	protocol: number;
	address: NSData;
}
export var CFSocketSignature: interop.StructType<CFSocketSignature>;

export function CFSocketUnregister(nameServerSignature: interop.Pointer | interop.Reference<CFSocketSignature> | ArrayBufferLike | ArrayBufferView | null, timeout: number, name: string): CFSocketError;

export interface CFStreamClientContext {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
}
export var CFStreamClientContext: interop.StructType<CFStreamClientContext>;

export function CFStreamCreateBoundPair(alloc: any, readStream: interop.Pointer | interop.Reference<NSInputStream> | ArrayBufferLike | ArrayBufferView | null, writeStream: interop.Pointer | interop.Reference<NSOutputStream> | ArrayBufferLike | ArrayBufferView | null, transferBufferSize: number): void;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFStreamCreatePairWithPeerSocketSignature(alloc: any, signature: interop.Pointer | interop.Reference<CFSocketSignature> | ArrayBufferLike | ArrayBufferView | null, readStream: interop.Pointer | interop.Reference<NSInputStream> | ArrayBufferLike | ArrayBufferView | null, writeStream: interop.Pointer | interop.Reference<NSOutputStream> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFStreamCreatePairWithSocket(alloc: any, sock: number, readStream: interop.Pointer | interop.Reference<NSInputStream> | ArrayBufferLike | ArrayBufferView | null, writeStream: interop.Pointer | interop.Reference<NSOutputStream> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 2.0
 * @deprecated 100000
 */
export function CFStreamCreatePairWithSocketToHost(alloc: any, host: string, port: number, readStream: interop.Pointer | interop.Reference<NSInputStream> | ArrayBufferLike | ArrayBufferView | null, writeStream: interop.Pointer | interop.Reference<NSOutputStream> | ArrayBufferLike | ArrayBufferView | null): void;

export interface CFStreamError {
	domain: number;
	error: number;
}
export var CFStreamError: interop.StructType<CFStreamError>;

export const enum CFStreamErrorDomain {

	kCFStreamErrorDomainCustom = -1,

	kCFStreamErrorDomainPOSIX = 1,

	kCFStreamErrorDomainMacOSStatus = 2
}

export const enum CFStreamEventType {

	kCFStreamEventNone = 0,

	kCFStreamEventOpenCompleted = 1,

	kCFStreamEventHasBytesAvailable = 2,

	kCFStreamEventCanAcceptBytes = 4,

	kCFStreamEventErrorOccurred = 8,

	kCFStreamEventEndEncountered = 16
}

export const enum CFStreamStatus {

	kCFStreamStatusNotOpen = 0,

	kCFStreamStatusOpening = 1,

	kCFStreamStatusOpen = 2,

	kCFStreamStatusReading = 3,

	kCFStreamStatusWriting = 4,

	kCFStreamStatusAtEnd = 5,

	kCFStreamStatusClosed = 6,

	kCFStreamStatusError = 7
}

export function CFStringAppend(theString: string, appendedString: string): void;

export function CFStringAppendCString(theString: string, cStr: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: number): void;

export function CFStringAppendCharacters(theString: string, chars: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, numChars: number): void;

export function CFStringAppendPascalString(theString: string, pStr: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: number): void;

export const enum CFStringBuiltInEncodings {

	kCFStringEncodingMacRoman = 0,

	kCFStringEncodingWindowsLatin1 = 1280,

	kCFStringEncodingISOLatin1 = 513,

	kCFStringEncodingNextStepLatin = 2817,

	kCFStringEncodingASCII = 1536,

	kCFStringEncodingUnicode = 256,

	kCFStringEncodingUTF8 = 134217984,

	kCFStringEncodingNonLossyASCII = 3071,

	kCFStringEncodingUTF16 = 256,

	kCFStringEncodingUTF16BE = 268435712,

	kCFStringEncodingUTF16LE = 335544576,

	kCFStringEncodingUTF32 = 201326848,

	kCFStringEncodingUTF32BE = 402653440,

	kCFStringEncodingUTF32LE = 469762304
}

export function CFStringCapitalize(theString: string, locale: NSLocale): void;

export function CFStringCompare(theString1: string, theString2: string, compareOptions: CFStringCompareFlags): CFComparisonResult;

export const enum CFStringCompareFlags {

	kCFCompareCaseInsensitive = 1,

	kCFCompareBackwards = 4,

	kCFCompareAnchored = 8,

	kCFCompareNonliteral = 16,

	kCFCompareLocalized = 32,

	kCFCompareNumerically = 64,

	kCFCompareDiacriticInsensitive = 128,

	kCFCompareWidthInsensitive = 256,

	kCFCompareForcedOrdering = 512
}

export function CFStringCompareWithOptions(theString1: string, theString2: string, rangeToCompare: CFRange, compareOptions: CFStringCompareFlags): CFComparisonResult;

/**
 * @since 2.0
 */
export function CFStringCompareWithOptionsAndLocale(theString1: string, theString2: string, rangeToCompare: CFRange, compareOptions: CFStringCompareFlags, locale: NSLocale): CFComparisonResult;

export function CFStringConvertEncodingToIANACharSetName(encoding: number): string;

export function CFStringConvertEncodingToNSStringEncoding(encoding: number): number;

export function CFStringConvertEncodingToWindowsCodepage(encoding: number): number;

export function CFStringConvertIANACharSetNameToEncoding(theString: string): number;

export function CFStringConvertNSStringEncodingToEncoding(encoding: number): number;

export function CFStringConvertWindowsCodepageToEncoding(codepage: number): number;

export function CFStringCreateArrayBySeparatingStrings(alloc: any, theString: string, separatorString: string): NSArray<any>;

export function CFStringCreateArrayWithFindResults(alloc: any, theString: string, stringToFind: string, rangeToSearch: CFRange, compareOptions: CFStringCompareFlags): NSArray<any>;

export function CFStringCreateByCombiningStrings(alloc: any, theArray: NSArray<any> | any[], separatorString: string): string;

export function CFStringCreateCopy(alloc: any, theString: string): string;

export function CFStringCreateExternalRepresentation(alloc: any, theString: string, encoding: number, lossByte: number): NSData;

export function CFStringCreateFromExternalRepresentation(alloc: any, data: NSData, encoding: number): string;

export function CFStringCreateMutable(alloc: any, maxLength: number): string;

export function CFStringCreateMutableCopy(alloc: any, maxLength: number, theString: string): string;

export function CFStringCreateMutableWithExternalCharactersNoCopy(alloc: any, chars: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, numChars: number, capacity: number, externalCharactersAllocator: any): string;

export function CFStringCreateWithBytes(alloc: any, bytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, numBytes: number, encoding: number, isExternalRepresentation: boolean): string;

export function CFStringCreateWithBytesNoCopy(alloc: any, bytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, numBytes: number, encoding: number, isExternalRepresentation: boolean, contentsDeallocator: any): string;

export function CFStringCreateWithCString(alloc: any, cStr: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: number): string;

export function CFStringCreateWithCStringNoCopy(alloc: any, cStr: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: number, contentsDeallocator: any): string;

export function CFStringCreateWithCharacters(alloc: any, chars: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, numChars: number): string;

export function CFStringCreateWithCharactersNoCopy(alloc: any, chars: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, numChars: number, contentsDeallocator: any): string;

export function CFStringCreateWithFileSystemRepresentation(alloc: any, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): string;

export function CFStringCreateWithPascalString(alloc: any, pStr: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: number): string;

export function CFStringCreateWithPascalStringNoCopy(alloc: any, pStr: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: number, contentsDeallocator: any): string;

export function CFStringCreateWithSubstring(alloc: any, str: string, range: CFRange): string;

export function CFStringDelete(theString: string, range: CFRange): void;

export const enum CFStringEncodings {

	kCFStringEncodingMacJapanese = 1,

	kCFStringEncodingMacChineseTrad = 2,

	kCFStringEncodingMacKorean = 3,

	kCFStringEncodingMacArabic = 4,

	kCFStringEncodingMacHebrew = 5,

	kCFStringEncodingMacGreek = 6,

	kCFStringEncodingMacCyrillic = 7,

	kCFStringEncodingMacDevanagari = 9,

	kCFStringEncodingMacGurmukhi = 10,

	kCFStringEncodingMacGujarati = 11,

	kCFStringEncodingMacOriya = 12,

	kCFStringEncodingMacBengali = 13,

	kCFStringEncodingMacTamil = 14,

	kCFStringEncodingMacTelugu = 15,

	kCFStringEncodingMacKannada = 16,

	kCFStringEncodingMacMalayalam = 17,

	kCFStringEncodingMacSinhalese = 18,

	kCFStringEncodingMacBurmese = 19,

	kCFStringEncodingMacKhmer = 20,

	kCFStringEncodingMacThai = 21,

	kCFStringEncodingMacLaotian = 22,

	kCFStringEncodingMacGeorgian = 23,

	kCFStringEncodingMacArmenian = 24,

	kCFStringEncodingMacChineseSimp = 25,

	kCFStringEncodingMacTibetan = 26,

	kCFStringEncodingMacMongolian = 27,

	kCFStringEncodingMacEthiopic = 28,

	kCFStringEncodingMacCentralEurRoman = 29,

	kCFStringEncodingMacVietnamese = 30,

	kCFStringEncodingMacExtArabic = 31,

	kCFStringEncodingMacSymbol = 33,

	kCFStringEncodingMacDingbats = 34,

	kCFStringEncodingMacTurkish = 35,

	kCFStringEncodingMacCroatian = 36,

	kCFStringEncodingMacIcelandic = 37,

	kCFStringEncodingMacRomanian = 38,

	kCFStringEncodingMacCeltic = 39,

	kCFStringEncodingMacGaelic = 40,

	kCFStringEncodingMacFarsi = 140,

	kCFStringEncodingMacUkrainian = 152,

	kCFStringEncodingMacInuit = 236,

	kCFStringEncodingMacVT100 = 252,

	kCFStringEncodingMacHFS = 255,

	kCFStringEncodingISOLatin2 = 514,

	kCFStringEncodingISOLatin3 = 515,

	kCFStringEncodingISOLatin4 = 516,

	kCFStringEncodingISOLatinCyrillic = 517,

	kCFStringEncodingISOLatinArabic = 518,

	kCFStringEncodingISOLatinGreek = 519,

	kCFStringEncodingISOLatinHebrew = 520,

	kCFStringEncodingISOLatin5 = 521,

	kCFStringEncodingISOLatin6 = 522,

	kCFStringEncodingISOLatinThai = 523,

	kCFStringEncodingISOLatin7 = 525,

	kCFStringEncodingISOLatin8 = 526,

	kCFStringEncodingISOLatin9 = 527,

	kCFStringEncodingISOLatin10 = 528,

	kCFStringEncodingDOSLatinUS = 1024,

	kCFStringEncodingDOSGreek = 1029,

	kCFStringEncodingDOSBalticRim = 1030,

	kCFStringEncodingDOSLatin1 = 1040,

	kCFStringEncodingDOSGreek1 = 1041,

	kCFStringEncodingDOSLatin2 = 1042,

	kCFStringEncodingDOSCyrillic = 1043,

	kCFStringEncodingDOSTurkish = 1044,

	kCFStringEncodingDOSPortuguese = 1045,

	kCFStringEncodingDOSIcelandic = 1046,

	kCFStringEncodingDOSHebrew = 1047,

	kCFStringEncodingDOSCanadianFrench = 1048,

	kCFStringEncodingDOSArabic = 1049,

	kCFStringEncodingDOSNordic = 1050,

	kCFStringEncodingDOSRussian = 1051,

	kCFStringEncodingDOSGreek2 = 1052,

	kCFStringEncodingDOSThai = 1053,

	kCFStringEncodingDOSJapanese = 1056,

	kCFStringEncodingDOSChineseSimplif = 1057,

	kCFStringEncodingDOSKorean = 1058,

	kCFStringEncodingDOSChineseTrad = 1059,

	kCFStringEncodingWindowsLatin2 = 1281,

	kCFStringEncodingWindowsCyrillic = 1282,

	kCFStringEncodingWindowsGreek = 1283,

	kCFStringEncodingWindowsLatin5 = 1284,

	kCFStringEncodingWindowsHebrew = 1285,

	kCFStringEncodingWindowsArabic = 1286,

	kCFStringEncodingWindowsBalticRim = 1287,

	kCFStringEncodingWindowsVietnamese = 1288,

	kCFStringEncodingWindowsKoreanJohab = 1296,

	kCFStringEncodingANSEL = 1537,

	kCFStringEncodingJIS_X0201_76 = 1568,

	kCFStringEncodingJIS_X0208_83 = 1569,

	kCFStringEncodingJIS_X0208_90 = 1570,

	kCFStringEncodingJIS_X0212_90 = 1571,

	kCFStringEncodingJIS_C6226_78 = 1572,

	kCFStringEncodingShiftJIS_X0213 = 1576,

	kCFStringEncodingShiftJIS_X0213_MenKuTen = 1577,

	kCFStringEncodingGB_2312_80 = 1584,

	kCFStringEncodingGBK_95 = 1585,

	kCFStringEncodingGB_18030_2000 = 1586,

	kCFStringEncodingKSC_5601_87 = 1600,

	kCFStringEncodingKSC_5601_92_Johab = 1601,

	kCFStringEncodingCNS_11643_92_P1 = 1617,

	kCFStringEncodingCNS_11643_92_P2 = 1618,

	kCFStringEncodingCNS_11643_92_P3 = 1619,

	kCFStringEncodingISO_2022_JP = 2080,

	kCFStringEncodingISO_2022_JP_2 = 2081,

	kCFStringEncodingISO_2022_JP_1 = 2082,

	kCFStringEncodingISO_2022_JP_3 = 2083,

	kCFStringEncodingISO_2022_CN = 2096,

	kCFStringEncodingISO_2022_CN_EXT = 2097,

	kCFStringEncodingISO_2022_KR = 2112,

	kCFStringEncodingEUC_JP = 2336,

	kCFStringEncodingEUC_CN = 2352,

	kCFStringEncodingEUC_TW = 2353,

	kCFStringEncodingEUC_KR = 2368,

	kCFStringEncodingShiftJIS = 2561,

	kCFStringEncodingKOI8_R = 2562,

	kCFStringEncodingBig5 = 2563,

	kCFStringEncodingMacRomanLatin1 = 2564,

	kCFStringEncodingHZ_GB_2312 = 2565,

	kCFStringEncodingBig5_HKSCS_1999 = 2566,

	kCFStringEncodingVISCII = 2567,

	kCFStringEncodingKOI8_U = 2568,

	kCFStringEncodingBig5_E = 2569,

	kCFStringEncodingNextStepJapanese = 2818,

	kCFStringEncodingEBCDIC_US = 3073,

	kCFStringEncodingEBCDIC_CP037 = 3074,

	kCFStringEncodingUTF7 = 67109120,

	kCFStringEncodingUTF7_IMAP = 2576,

	kCFStringEncodingShiftJIS_X0213_00 = 1576
}

export function CFStringFind(theString: string, stringToFind: string, compareOptions: CFStringCompareFlags): CFRange;

export function CFStringFindAndReplace(theString: string, stringToFind: string, replacementString: string, rangeToSearch: CFRange, compareOptions: CFStringCompareFlags): number;

export function CFStringFindCharacterFromSet(theString: string, theSet: NSCharacterSet, rangeToSearch: CFRange, searchOptions: CFStringCompareFlags, result: interop.Pointer | interop.Reference<CFRange> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFStringFindWithOptions(theString: string, stringToFind: string, rangeToSearch: CFRange, searchOptions: CFStringCompareFlags, result: interop.Pointer | interop.Reference<CFRange> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CFStringFindWithOptionsAndLocale(theString: string, stringToFind: string, rangeToSearch: CFRange, searchOptions: CFStringCompareFlags, locale: NSLocale, result: interop.Pointer | interop.Reference<CFRange> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 */
export function CFStringFold(theString: string, theFlags: CFStringCompareFlags, theLocale: NSLocale): void;

export function CFStringGetBytes(theString: string, range: CFRange, encoding: number, lossByte: number, isExternalRepresentation: boolean, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, maxBufLen: number, usedBufLen: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function CFStringGetCString(theString: string, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, encoding: number): boolean;

export function CFStringGetCStringPtr(theString: string, encoding: number): interop.Pointer | interop.Reference<any> | null;

export function CFStringGetCharacterAtIndex(theString: string, idx: number): number;

export function CFStringGetCharacters(theString: string, range: CFRange, buffer: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFStringGetCharactersPtr(theString: string): interop.Pointer | interop.Reference<number> | null;

export function CFStringGetDoubleValue(str: string): number;

export function CFStringGetFastestEncoding(theString: string): number;

export function CFStringGetFileSystemRepresentation(string: string, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, maxBufLen: number): boolean;

/**
 * @since 4.2
 */
export function CFStringGetHyphenationLocationBeforeIndex(string: string, location: number, limitRange: CFRange, options: number, locale: NSLocale, character: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export function CFStringGetIntValue(str: string): number;

export function CFStringGetLength(theString: string): number;

export function CFStringGetLineBounds(theString: string, range: CFRange, lineBeginIndex: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, lineEndIndex: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, contentsEndIndex: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFStringGetListOfAvailableEncodings(): interop.Pointer | interop.Reference<number> | null;

export function CFStringGetMaximumSizeForEncoding(length: number, encoding: number): number;

export function CFStringGetMaximumSizeOfFileSystemRepresentation(string: string): number;

export function CFStringGetMostCompatibleMacStringEncoding(encoding: number): number;

export function CFStringGetNameOfEncoding(encoding: number): string;

/**
 * @since 2.0
 */
export function CFStringGetParagraphBounds(string: string, range: CFRange, parBeginIndex: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, parEndIndex: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, contentsEndIndex: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFStringGetPascalString(theString: string, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferSize: number, encoding: number): boolean;

export function CFStringGetPascalStringPtr(theString: string, encoding: number): interop.Pointer | interop.Reference<any> | null;

export function CFStringGetRangeOfComposedCharactersAtIndex(theString: string, theIndex: number): CFRange;

export function CFStringGetSmallestEncoding(theString: string): number;

export function CFStringGetSystemEncoding(): number;

export function CFStringGetTypeID(): number;

export function CFStringHasPrefix(theString: string, prefix: string): boolean;

export function CFStringHasSuffix(theString: string, suffix: string): boolean;

export interface CFStringInlineBuffer {
	buffer: interop.Reference<number>;
	theString: string;
	directUniCharBuffer: interop.Pointer | interop.Reference<number> | null;
	directCStringBuffer: interop.Pointer | interop.Reference<any> | null;
	rangeToBuffer: CFRange;
	bufferedRangeStart: number;
	bufferedRangeEnd: number;
}
export var CFStringInlineBuffer: interop.StructType<CFStringInlineBuffer>;

export function CFStringInsert(str: string, idx: number, insertedStr: string): void;

export function CFStringIsEncodingAvailable(encoding: number): boolean;

/**
 * @since 4.3
 */
export function CFStringIsHyphenationAvailableForLocale(locale: NSLocale): boolean;

export function CFStringLowercase(theString: string, locale: NSLocale): void;

export const enum CFStringNormalizationForm {

	kCFStringNormalizationFormD = 0,

	kCFStringNormalizationFormKD = 1,

	kCFStringNormalizationFormC = 2,

	kCFStringNormalizationFormKC = 3
}

export function CFStringNormalize(theString: string, theForm: CFStringNormalizationForm): void;

export function CFStringPad(theString: string, padString: string, length: number, indexIntoPad: number): void;

export function CFStringReplace(theString: string, range: CFRange, replacement: string): void;

export function CFStringReplaceAll(theString: string, replacement: string): void;

export function CFStringSetExternalCharactersNoCopy(theString: string, chars: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, length: number, capacity: number): void;

/**
 * @since 3.0
 */
export function CFStringTokenizerAdvanceToNextToken(tokenizer: any): CFStringTokenizerTokenType;

/**
 * @since 3.0
 */
export function CFStringTokenizerCopyBestStringLanguage(string: string, range: CFRange): string;

/**
 * @since 3.0
 */
export function CFStringTokenizerCopyCurrentTokenAttribute(tokenizer: any, attribute: number): any;

/**
 * @since 3.0
 */
export function CFStringTokenizerCreate(alloc: any, string: string, range: CFRange, options: number, locale: NSLocale): any;

/**
 * @since 3.0
 */
export function CFStringTokenizerGetCurrentSubTokens(tokenizer: any, ranges: interop.Pointer | interop.Reference<CFRange> | ArrayBufferLike | ArrayBufferView | null, maxRangeLength: number, derivedSubTokens: NSArray<any> | any[]): number;

/**
 * @since 3.0
 */
export function CFStringTokenizerGetCurrentTokenRange(tokenizer: any): CFRange;

/**
 * @since 3.0
 */
export function CFStringTokenizerGetTypeID(): number;

/**
 * @since 3.0
 */
export function CFStringTokenizerGoToTokenAtIndex(tokenizer: any, index: number): CFStringTokenizerTokenType;

/**
 * @since 3.0
 */
export function CFStringTokenizerSetString(tokenizer: any, string: string, range: CFRange): void;

export const enum CFStringTokenizerTokenType {

	kCFStringTokenizerTokenNone = 0,

	kCFStringTokenizerTokenNormal = 1,

	kCFStringTokenizerTokenHasSubTokensMask = 2,

	kCFStringTokenizerTokenHasDerivedSubTokensMask = 4,

	kCFStringTokenizerTokenHasHasNumbersMask = 8,

	kCFStringTokenizerTokenHasNonLettersMask = 16,

	kCFStringTokenizerTokenIsCJWordMask = 32
}

export function CFStringTransform(string: string, range: interop.Pointer | interop.Reference<CFRange> | ArrayBufferLike | ArrayBufferView | null, transform: string, reverse: boolean): boolean;

export function CFStringTrim(theString: string, trimString: string): void;

export function CFStringTrimWhitespace(theString: string): void;

export function CFStringUppercase(theString: string, locale: NSLocale): void;

export interface CFSwappedFloat32 {
	v: number;
}
export var CFSwappedFloat32: interop.StructType<CFSwappedFloat32>;

export interface CFSwappedFloat64 {
	v: number;
}
export var CFSwappedFloat64: interop.StructType<CFSwappedFloat64>;

export function CFTimeZoneCopyAbbreviation(tz: NSTimeZone, at: number): string;

export function CFTimeZoneCopyAbbreviationDictionary(): NSDictionary<any, any>;

export function CFTimeZoneCopyDefault(): NSTimeZone;

export function CFTimeZoneCopyKnownNames(): NSArray<any>;

/**
 * @since 2.0
 */
export function CFTimeZoneCopyLocalizedName(tz: NSTimeZone, style: CFTimeZoneNameStyle, locale: NSLocale): string;

export function CFTimeZoneCopySystem(): NSTimeZone;

export function CFTimeZoneCreate(allocator: any, name: string, data: NSData): NSTimeZone;

export function CFTimeZoneCreateWithName(allocator: any, name: string, tryAbbrev: boolean): NSTimeZone;

export function CFTimeZoneCreateWithTimeIntervalFromGMT(allocator: any, ti: number): NSTimeZone;

export function CFTimeZoneGetData(tz: NSTimeZone): NSData;

/**
 * @since 2.0
 */
export function CFTimeZoneGetDaylightSavingTimeOffset(tz: NSTimeZone, at: number): number;

export function CFTimeZoneGetName(tz: NSTimeZone): string;

/**
 * @since 2.0
 */
export function CFTimeZoneGetNextDaylightSavingTimeTransition(tz: NSTimeZone, at: number): number;

export function CFTimeZoneGetSecondsFromGMT(tz: NSTimeZone, at: number): number;

export function CFTimeZoneGetTypeID(): number;

export function CFTimeZoneIsDaylightSavingTime(tz: NSTimeZone, at: number): boolean;

/**
 * @since 2.0
 */
export const enum CFTimeZoneNameStyle {

	kCFTimeZoneNameStyleStandard = 0,

	kCFTimeZoneNameStyleShortStandard = 1,

	kCFTimeZoneNameStyleDaylightSaving = 2,

	kCFTimeZoneNameStyleShortDaylightSaving = 3,

	kCFTimeZoneNameStyleGeneric = 4,

	kCFTimeZoneNameStyleShortGeneric = 5
}

export function CFTimeZoneResetSystem(): void;

export function CFTimeZoneSetAbbreviationDictionary(dict: NSDictionary<any, any>): void;

export function CFTimeZoneSetDefault(tz: NSTimeZone): void;

export function CFTreeAppendChild(tree: any, newChild: any): void;

export function CFTreeApplyFunctionToChildren(tree: any, applier: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export interface CFTreeContext {
	version: number;
	info: interop.Pointer | interop.Reference<any> | null;
	retain: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => interop.Pointer | interop.Reference<any> | null>;
	release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => void>;
	copyDescription: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string>;
}
export var CFTreeContext: interop.StructType<CFTreeContext>;

export function CFTreeCreate(allocator: any, context: interop.Pointer | interop.Reference<CFTreeContext> | ArrayBufferLike | ArrayBufferView | null): any;

export function CFTreeFindRoot(tree: any): any;

export function CFTreeGetChildAtIndex(tree: any, idx: number): any;

export function CFTreeGetChildCount(tree: any): number;

export function CFTreeGetChildren(tree: any, children: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFTreeGetContext(tree: any, context: interop.Pointer | interop.Reference<CFTreeContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFTreeGetFirstChild(tree: any): any;

export function CFTreeGetNextSibling(tree: any): any;

export function CFTreeGetParent(tree: any): any;

export function CFTreeGetTypeID(): number;

export function CFTreeInsertSibling(tree: any, newSibling: any): void;

export function CFTreePrependChild(tree: any, newChild: any): void;

export function CFTreeRemove(tree: any): void;

export function CFTreeRemoveAllChildren(tree: any): void;

export function CFTreeSetContext(tree: any, context: interop.Pointer | interop.Reference<CFTreeContext> | ArrayBufferLike | ArrayBufferView | null): void;

export function CFTreeSortChildren(tree: any, comparator: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => CFComparisonResult>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 4.0
 */
export const enum CFURLBookmarkCreationOptions {

	kCFURLBookmarkCreationMinimalBookmarkMask = 512,

	kCFURLBookmarkCreationSuitableForBookmarkFile = 1024,

	kCFURLBookmarkCreationWithSecurityScope = 2048,

	kCFURLBookmarkCreationSecurityScopeAllowOnlyReadAccess = 4096,

	kCFURLBookmarkCreationWithoutImplicitSecurityScope = 536870912,

	kCFURLBookmarkCreationPreferFileIDResolutionMask = 256
}

/**
 * @since 4.0
 */
export const enum CFURLBookmarkResolutionOptions {

	kCFURLBookmarkResolutionWithoutUIMask = 256,

	kCFURLBookmarkResolutionWithoutMountingMask = 512,

	kCFURLBookmarkResolutionWithSecurityScope = 1024,

	kCFURLBookmarkResolutionWithoutImplicitStartAccessing = 32768,

	kCFBookmarkResolutionWithoutUIMask = 256,

	kCFBookmarkResolutionWithoutMountingMask = 512
}

export function CFURLCanBeDecomposed(anURL: NSURL): boolean;

/**
 * @since 4.0
 */
export function CFURLClearResourcePropertyCache(url: NSURL): void;

/**
 * @since 4.0
 */
export function CFURLClearResourcePropertyCacheForKey(url: NSURL, key: string): void;

export const enum CFURLComponentType {

	kCFURLComponentScheme = 1,

	kCFURLComponentNetLocation = 2,

	kCFURLComponentPath = 3,

	kCFURLComponentResourceSpecifier = 4,

	kCFURLComponentUser = 5,

	kCFURLComponentPassword = 6,

	kCFURLComponentUserInfo = 7,

	kCFURLComponentHost = 8,

	kCFURLComponentPort = 9,

	kCFURLComponentParameterString = 10,

	kCFURLComponentQuery = 11,

	kCFURLComponentFragment = 12
}

export function CFURLCopyAbsoluteURL(relativeURL: NSURL): NSURL;

export function CFURLCopyFileSystemPath(anURL: NSURL, pathStyle: CFURLPathStyle): string;

export function CFURLCopyFragment(anURL: NSURL, charactersToLeaveEscaped: string): string;

export function CFURLCopyHostName(anURL: NSURL): string;

export function CFURLCopyLastPathComponent(url: NSURL): string;

export function CFURLCopyNetLocation(anURL: NSURL): string;

/**
 * @since 2.0
 * @deprecated 13.0
 */
export function CFURLCopyParameterString(anURL: NSURL, charactersToLeaveEscaped: string): string;

export function CFURLCopyPassword(anURL: NSURL): string;

export function CFURLCopyPath(anURL: NSURL): string;

export function CFURLCopyPathExtension(url: NSURL): string;

export function CFURLCopyQueryString(anURL: NSURL, charactersToLeaveEscaped: string): string;

/**
 * @since 4.0
 */
export function CFURLCopyResourcePropertiesForKeys(url: NSURL, keys: NSArray<any> | any[], error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<NSDictionary<any, any>>;

/**
 * @since 4.0
 */
export function CFURLCopyResourcePropertyForKey(url: NSURL, key: string, propertyValueTypeRefPtr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFURLCopyResourceSpecifier(anURL: NSURL): string;

export function CFURLCopyScheme(anURL: NSURL): string;

export function CFURLCopyStrictPath(anURL: NSURL, isAbsolute: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): string;

export function CFURLCopyUserName(anURL: NSURL): string;

export function CFURLCreateAbsoluteURLWithBytes(alloc: any, relativeURLBytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number, encoding: number, baseURL: NSURL, useCompatibilityMode: boolean): NSURL;

/**
 * @since 4.0
 */
export function CFURLCreateBookmarkData(allocator: any, url: NSURL, options: CFURLBookmarkCreationOptions, resourcePropertiesToInclude: NSArray<any> | any[], relativeToURL: NSURL, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<NSData>;

/**
 * @since 5.0
 */
export function CFURLCreateBookmarkDataFromFile(allocator: any, fileURL: NSURL, errorRef: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<NSData>;

/**
 * @since 4.0
 */
export function CFURLCreateByResolvingBookmarkData(allocator: any, bookmark: NSData, options: CFURLBookmarkResolutionOptions, relativeToURL: NSURL, resourcePropertiesToInclude: NSArray<any> | any[], isStale: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<NSURL>;

export function CFURLCreateCopyAppendingPathComponent(allocator: any, url: NSURL, pathComponent: string, isDirectory: boolean): NSURL;

export function CFURLCreateCopyAppendingPathExtension(allocator: any, url: NSURL, extension: string): NSURL;

export function CFURLCreateCopyDeletingLastPathComponent(allocator: any, url: NSURL): NSURL;

export function CFURLCreateCopyDeletingPathExtension(allocator: any, url: NSURL): NSURL;

export function CFURLCreateData(allocator: any, url: NSURL, encoding: number, escapeWhitespace: boolean): NSData;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function CFURLCreateDataAndPropertiesFromResource(alloc: any, url: NSURL, resourceData: interop.Pointer | interop.Reference<NSData> | ArrayBufferLike | ArrayBufferView | null, properties: interop.Pointer | interop.Reference<NSDictionary<any, any>> | ArrayBufferLike | ArrayBufferView | null, desiredProperties: NSArray<any> | any[], errorCode: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 4.0
 */
export function CFURLCreateFilePathURL(allocator: any, url: NSURL, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<NSURL>;

/**
 * @since 4.0
 */
export function CFURLCreateFileReferenceURL(allocator: any, url: NSURL, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<NSURL>;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function CFURLCreateFromFSRef(allocator: any, fsRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSURL;

export function CFURLCreateFromFileSystemRepresentation(allocator: any, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufLen: number, isDirectory: boolean): NSURL;

export function CFURLCreateFromFileSystemRepresentationRelativeToBase(allocator: any, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufLen: number, isDirectory: boolean, baseURL: NSURL): NSURL;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function CFURLCreatePropertyFromResource(alloc: any, url: NSURL, property: string, errorCode: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): any;

/**
 * @since 4.0
 */
export function CFURLCreateResourcePropertiesForKeysFromBookmarkData(allocator: any, resourcePropertiesToReturn: NSArray<any> | any[], bookmark: NSData): interop.Unmanaged<NSDictionary<any, any>>;

/**
 * @since 4.0
 */
export function CFURLCreateResourcePropertyForKeyFromBookmarkData(allocator: any, resourcePropertyKey: string, bookmark: NSData): interop.Unmanaged<any>;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function CFURLCreateStringByAddingPercentEscapes(allocator: any, originalString: string, charactersToLeaveUnescaped: string, legalURLCharactersToBeEscaped: string, encoding: number): string;

export function CFURLCreateStringByReplacingPercentEscapes(allocator: any, originalString: string, charactersToLeaveEscaped: string): string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export function CFURLCreateStringByReplacingPercentEscapesUsingEncoding(allocator: any, origString: string, charsToLeaveEscaped: string, encoding: number): string;

export function CFURLCreateWithBytes(allocator: any, URLBytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number, encoding: number, baseURL: NSURL): NSURL;

export function CFURLCreateWithFileSystemPath(allocator: any, filePath: string, pathStyle: CFURLPathStyle, isDirectory: boolean): NSURL;

export function CFURLCreateWithFileSystemPathRelativeToBase(allocator: any, filePath: string, pathStyle: CFURLPathStyle, isDirectory: boolean, baseURL: NSURL): NSURL;

export function CFURLCreateWithString(allocator: any, URLString: string, baseURL: NSURL): NSURL;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function CFURLDestroyResource(url: NSURL, errorCode: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 4.0
 */
export function CFURLEnumeratorCreateForDirectoryURL(alloc: any, directoryURL: NSURL, option: CFURLEnumeratorOptions, propertyKeys: NSArray<any> | any[]): any;

/**
 * @since 4.0
 */
export function CFURLEnumeratorCreateForMountedVolumes(alloc: any, option: CFURLEnumeratorOptions, propertyKeys: NSArray<any> | any[]): any;

/**
 * @since 4.0
 */
export function CFURLEnumeratorGetDescendentLevel(enumerator: any): number;

/**
 * @since 4.0
 */
export function CFURLEnumeratorGetNextURL(enumerator: any, url: interop.Pointer | interop.Reference<NSURL> | ArrayBufferLike | ArrayBufferView | null, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): CFURLEnumeratorResult;

/**
 * @since 4.0
 * @deprecated 5.0
 */
export function CFURLEnumeratorGetSourceDidChange(enumerator: any): boolean;

/**
 * @since 4.0
 */
export function CFURLEnumeratorGetTypeID(): number;

export const enum CFURLEnumeratorOptions {

	kCFURLEnumeratorDefaultBehavior = 0,

	kCFURLEnumeratorDescendRecursively = 1,

	kCFURLEnumeratorSkipInvisibles = 2,

	kCFURLEnumeratorGenerateFileReferenceURLs = 4,

	kCFURLEnumeratorSkipPackageContents = 8,

	kCFURLEnumeratorIncludeDirectoriesPreOrder = 16,

	kCFURLEnumeratorIncludeDirectoriesPostOrder = 32,

	kCFURLEnumeratorGenerateRelativePathURLs = 64
}

export const enum CFURLEnumeratorResult {

	kCFURLEnumeratorSuccess = 1,

	kCFURLEnumeratorEnd = 2,

	kCFURLEnumeratorError = 3,

	kCFURLEnumeratorDirectoryPostOrderSuccess = 4
}

/**
 * @since 4.0
 */
export function CFURLEnumeratorSkipDescendents(enumerator: any): void;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export const enum CFURLError {

	kCFURLUnknownError = -10,

	kCFURLUnknownSchemeError = -11,

	kCFURLResourceNotFoundError = -12,

	kCFURLResourceAccessViolationError = -13,

	kCFURLRemoteHostUnavailableError = -14,

	kCFURLImproperArgumentsError = -15,

	kCFURLUnknownPropertyKeyError = -16,

	kCFURLPropertyKeyUnavailableError = -17,

	kCFURLTimeoutError = -18
}

export function CFURLGetBaseURL(anURL: NSURL): NSURL;

export function CFURLGetByteRangeForComponent(url: NSURL, component: CFURLComponentType, rangeIncludingSeparators: interop.Pointer | interop.Reference<CFRange> | ArrayBufferLike | ArrayBufferView | null): CFRange;

export function CFURLGetBytes(url: NSURL, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferLength: number): number;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function CFURLGetFSRef(url: NSURL, fsRef: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function CFURLGetFileSystemRepresentation(url: NSURL, resolveAgainstBase: boolean, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, maxBufLen: number): boolean;

export function CFURLGetPortNumber(anURL: NSURL): number;

export function CFURLGetString(anURL: NSURL): string;

export function CFURLGetTypeID(): number;

export function CFURLHasDirectoryPath(anURL: NSURL): boolean;

/**
 * @since 7.0
 */
export function CFURLIsFileReferenceURL(url: NSURL): boolean;

export const enum CFURLPathStyle {

	kCFURLPOSIXPathStyle = 0,

	kCFURLHFSPathStyle = 1,

	kCFURLWindowsPathStyle = 2
}

/**
 * @since 4.0
 */
export function CFURLResourceIsReachable(url: NSURL, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 4.0
 */
export function CFURLSetResourcePropertiesForKeys(url: NSURL, keyedPropertyValues: NSDictionary<any, any>, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 4.0
 */
export function CFURLSetResourcePropertyForKey(url: NSURL, key: string, propertyValue: any, error: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 4.0
 */
export function CFURLSetTemporaryResourcePropertyForKey(url: NSURL, key: string, propertyValue: any): void;

/**
 * @since 8.0
 */
export function CFURLStartAccessingSecurityScopedResource(url: NSURL): boolean;

/**
 * @since 8.0
 */
export function CFURLStopAccessingSecurityScopedResource(url: NSURL): void;

/**
 * @since 5.0
 */
export function CFURLWriteBookmarkDataToFile(bookmarkRef: NSData, fileURL: NSURL, options: number, errorRef: interop.Pointer | interop.Reference<NSError> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export function CFURLWriteDataAndPropertiesToResource(url: NSURL, dataToWrite: NSData, propertiesToWrite: NSDictionary<any, any>, errorCode: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

export interface CFUUIDBytes {
	byte0: number;
	byte1: number;
	byte2: number;
	byte3: number;
	byte4: number;
	byte5: number;
	byte6: number;
	byte7: number;
	byte8: number;
	byte9: number;
	byte10: number;
	byte11: number;
	byte12: number;
	byte13: number;
	byte14: number;
	byte15: number;
}
export var CFUUIDBytes: interop.StructType<CFUUIDBytes>;

export function CFUUIDCreate(alloc: any): any;

export function CFUUIDCreateFromString(alloc: any, uuidStr: string): any;

export function CFUUIDCreateFromUUIDBytes(alloc: any, bytes: CFUUIDBytes): any;

export function CFUUIDCreateString(alloc: any, uuid: any): string;

export function CFUUIDCreateWithBytes(alloc: any, byte0: number, byte1: number, byte2: number, byte3: number, byte4: number, byte5: number, byte6: number, byte7: number, byte8: number, byte9: number, byte10: number, byte11: number, byte12: number, byte13: number, byte14: number, byte15: number): any;

export function CFUUIDGetConstantUUIDWithBytes(alloc: any, byte0: number, byte1: number, byte2: number, byte3: number, byte4: number, byte5: number, byte6: number, byte7: number, byte8: number, byte9: number, byte10: number, byte11: number, byte12: number, byte13: number, byte14: number, byte15: number): any;

export function CFUUIDGetTypeID(): number;

export function CFUUIDGetUUIDBytes(uuid: any): CFUUIDBytes;

export function CFWriteStreamCanAcceptBytes(stream: NSOutputStream): boolean;

export function CFWriteStreamClose(stream: NSOutputStream): void;

/**
 * @since 7.0
 */
export function CFWriteStreamCopyDispatchQueue(stream: NSOutputStream): NSObject & OS_dispatch_queue;

/**
 * @since 2.0
 */
export function CFWriteStreamCopyError(stream: NSOutputStream): NSError;

export function CFWriteStreamCopyProperty(stream: NSOutputStream, propertyName: string): any;

export function CFWriteStreamCreateWithAllocatedBuffers(alloc: any, bufferAllocator: any): NSOutputStream;

export function CFWriteStreamCreateWithBuffer(alloc: any, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferCapacity: number): NSOutputStream;

export function CFWriteStreamCreateWithFile(alloc: any, fileURL: NSURL): NSOutputStream;

export function CFWriteStreamGetError(stream: NSOutputStream): CFStreamError;

export function CFWriteStreamGetStatus(stream: NSOutputStream): CFStreamStatus;

export function CFWriteStreamGetTypeID(): number;

export function CFWriteStreamOpen(stream: NSOutputStream): boolean;

export function CFWriteStreamScheduleWithRunLoop(stream: NSOutputStream, runLoop: any, runLoopMode: string): void;

export function CFWriteStreamSetClient(stream: NSOutputStream, streamEvents: number, clientCB: interop.FunctionReference<(p1: NSOutputStream, p2: CFStreamEventType, p3: interop.Pointer | interop.Reference<any> | null) => void>, clientContext: interop.Pointer | interop.Reference<CFStreamClientContext> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 7.0
 */
export function CFWriteStreamSetDispatchQueue(stream: NSOutputStream, q: NSObject & OS_dispatch_queue): void;

export function CFWriteStreamSetProperty(stream: NSOutputStream, propertyName: string, propertyValue: any): boolean;

export function CFWriteStreamUnscheduleFromRunLoop(stream: NSOutputStream, runLoop: any, runLoopMode: string): void;

export function CFWriteStreamWrite(stream: NSOutputStream, buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, bufferLength: number): number;

export interface CGAffineTransform {
	a: number;
	b: number;
	c: number;
	d: number;
	tx: number;
	ty: number;
}
export var CGAffineTransform: interop.StructType<CGAffineTransform>;

export interface CGAffineTransformComponents {
	scale: CGSize;
	horizontalShear: number;
	rotation: number;
	translation: CGVector;
}
export var CGAffineTransformComponents: interop.StructType<CGAffineTransformComponents>;

export interface CGPoint {
	x: number;
	y: number;
}
export var CGPoint: interop.StructType<CGPoint>;

export interface CGRect {
	origin: CGPoint;
	size: CGSize;
}
export var CGRect: interop.StructType<CGRect>;

export const enum CGRectEdge {

	MinXEdge = 0,

	MinYEdge = 1,

	MaxXEdge = 2,

	MaxYEdge = 3
}

export interface CGSize {
	width: number;
	height: number;
}
export var CGSize: interop.StructType<CGSize>;

export interface CGVector {
	dx: number;
	dy: number;
}
export var CGVector: interop.StructType<CGVector>;

export interface IUnknownVTbl {
	_reserved: interop.Pointer | interop.Reference<any> | null;
	QueryInterface: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: CFUUIDBytes, p3: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => number>;
	AddRef: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
	Release: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number>;
}
export var IUnknownVTbl: interop.StructType<IUnknownVTbl>;

export const enum __CFByteOrder {

	CFByteOrderUnknown = 0,

	CFByteOrderLittleEndian = 1,

	CFByteOrderBigEndian = 2
}

export function __CFRangeMake(loc: number, len: number): CFRange;

export function __CFStringMakeConstantString(cStr: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): string;

export var kCFAbsoluteTimeIntervalSince1904: number;

export var kCFAbsoluteTimeIntervalSince1970: number;

export var kCFAllocatorDefault: any;

export var kCFAllocatorMalloc: any;

export var kCFAllocatorMallocZone: any;

export var kCFAllocatorNull: any;

export var kCFAllocatorSystemDefault: any;

export var kCFAllocatorUseContext: any;

/**
 * @since 26.0
 */
export var kCFBanglaCalendar: string;

export var kCFBooleanFalse: number;

export var kCFBooleanTrue: number;

export var kCFBuddhistCalendar: string;

export var kCFBundleDevelopmentRegionKey: string;

export const kCFBundleExecutableArchitectureARM64: number;

export const kCFBundleExecutableArchitectureI386: number;

export const kCFBundleExecutableArchitecturePPC: number;

export const kCFBundleExecutableArchitecturePPC64: number;

export const kCFBundleExecutableArchitectureX86_64: number;

export var kCFBundleExecutableKey: string;

export var kCFBundleIdentifierKey: string;

export var kCFBundleInfoDictionaryVersionKey: string;

export var kCFBundleLocalizationsKey: string;

export var kCFBundleNameKey: string;

export var kCFBundleVersionKey: string;

export const kCFCalendarComponentsWrap: number;

export var kCFChineseCalendar: string;

export var kCFCopyStringBagCallBacks: CFBagCallBacks;

export var kCFCopyStringDictionaryKeyCallBacks: CFDictionaryKeyCallBacks;

export var kCFCopyStringSetCallBacks: CFSetCallBacks;

export var kCFCoreFoundationVersionNumber: number;

/**
 * @since 26.0
 */
export var kCFDangiCalendar: string;

export var kCFDateFormatterAMSymbol: string;

export var kCFDateFormatterCalendar: string;

export var kCFDateFormatterCalendarName: string;

export var kCFDateFormatterDefaultDate: string;

export var kCFDateFormatterDefaultFormat: string;

/**
 * @since 4.0
 */
export var kCFDateFormatterDoesRelativeDateFormattingKey: string;

export var kCFDateFormatterEraSymbols: string;

/**
 * @since 2.0
 */
export var kCFDateFormatterGregorianStartDate: string;

export var kCFDateFormatterIsLenient: string;

/**
 * @since 2.0
 */
export var kCFDateFormatterLongEraSymbols: string;

export var kCFDateFormatterMonthSymbols: string;

export var kCFDateFormatterPMSymbol: string;

/**
 * @since 2.0
 */
export var kCFDateFormatterQuarterSymbols: string;

export var kCFDateFormatterShortMonthSymbols: string;

/**
 * @since 2.0
 */
export var kCFDateFormatterShortQuarterSymbols: string;

/**
 * @since 2.0
 */
export var kCFDateFormatterShortStandaloneMonthSymbols: string;

/**
 * @since 2.0
 */
export var kCFDateFormatterShortStandaloneQuarterSymbols: string;

/**
 * @since 2.0
 */
export var kCFDateFormatterShortStandaloneWeekdaySymbols: string;

export var kCFDateFormatterShortWeekdaySymbols: string;

/**
 * @since 2.0
 */
export var kCFDateFormatterStandaloneMonthSymbols: string;

/**
 * @since 2.0
 */
export var kCFDateFormatterStandaloneQuarterSymbols: string;

/**
 * @since 2.0
 */
export var kCFDateFormatterStandaloneWeekdaySymbols: string;

export var kCFDateFormatterTimeZone: string;

export var kCFDateFormatterTwoDigitStartDate: string;

/**
 * @since 2.0
 */
export var kCFDateFormatterVeryShortMonthSymbols: string;

/**
 * @since 2.0
 */
export var kCFDateFormatterVeryShortStandaloneMonthSymbols: string;

/**
 * @since 2.0
 */
export var kCFDateFormatterVeryShortStandaloneWeekdaySymbols: string;

/**
 * @since 2.0
 */
export var kCFDateFormatterVeryShortWeekdaySymbols: string;

export var kCFDateFormatterWeekdaySymbols: string;

/**
 * @since 2.0
 */
export var kCFErrorDescriptionKey: string;

/**
 * @since 2.0
 */
export var kCFErrorDomainCocoa: string;

/**
 * @since 2.0
 */
export var kCFErrorDomainMach: string;

/**
 * @since 2.0
 */
export var kCFErrorDomainOSStatus: string;

/**
 * @since 2.0
 */
export var kCFErrorDomainPOSIX: string;

/**
 * @since 5.0
 */
export var kCFErrorFilePathKey: string;

/**
 * @since 2.0
 */
export var kCFErrorLocalizedDescriptionKey: string;

/**
 * @since 11.0
 */
export var kCFErrorLocalizedFailureKey: string;

/**
 * @since 2.0
 */
export var kCFErrorLocalizedFailureReasonKey: string;

/**
 * @since 2.0
 */
export var kCFErrorLocalizedRecoverySuggestionKey: string;

/**
 * @since 5.0
 */
export var kCFErrorURLKey: string;

/**
 * @since 2.0
 */
export var kCFErrorUnderlyingErrorKey: string;

export const kCFFileDescriptorReadCallBack: number;

export const kCFFileDescriptorWriteCallBack: number;

export var kCFGregorianCalendar: string;

/**
 * @since 26.0
 */
export var kCFGujaratiCalendar: string;

export var kCFHebrewCalendar: string;

/**
 * @since 4.0
 */
export var kCFISO8601Calendar: string;

/**
 * @since 4.0
 */
export var kCFIndianCalendar: string;

export var kCFIslamicCalendar: string;

export var kCFIslamicCivilCalendar: string;

/**
 * @since 8.0
 */
export var kCFIslamicTabularCalendar: string;

/**
 * @since 8.0
 */
export var kCFIslamicUmmAlQuraCalendar: string;

export var kCFJapaneseCalendar: string;

/**
 * @since 26.0
 */
export var kCFKannadaCalendar: string;

/**
 * @since 4.0
 */
export var kCFLocaleAlternateQuotationBeginDelimiterKey: string;

/**
 * @since 4.0
 */
export var kCFLocaleAlternateQuotationEndDelimiterKey: string;

export var kCFLocaleCalendar: string;

export var kCFLocaleCalendarIdentifier: string;

export var kCFLocaleCollationIdentifier: string;

/**
 * @since 4.0
 */
export var kCFLocaleCollatorIdentifier: string;

export var kCFLocaleCountryCode: string;

export var kCFLocaleCurrencyCode: string;

export var kCFLocaleCurrencySymbol: string;

/**
 * @since 2.0
 */
export var kCFLocaleCurrentLocaleDidChangeNotification: string;

export var kCFLocaleDecimalSeparator: string;

export var kCFLocaleExemplarCharacterSet: string;

export var kCFLocaleGroupingSeparator: string;

export var kCFLocaleIdentifier: string;

export var kCFLocaleLanguageCode: string;

export var kCFLocaleMeasurementSystem: string;

/**
 * @since 4.0
 */
export var kCFLocaleQuotationBeginDelimiterKey: string;

/**
 * @since 4.0
 */
export var kCFLocaleQuotationEndDelimiterKey: string;

export var kCFLocaleScriptCode: string;

export var kCFLocaleUsesMetricSystem: string;

export var kCFLocaleVariantCode: string;

/**
 * @since 26.0
 */
export var kCFMalayalamCalendar: string;

/**
 * @since 26.0
 */
export var kCFMarathiCalendar: string;

export const kCFMessagePortBecameInvalidError: number;

export const kCFMessagePortIsInvalid: number;

export const kCFMessagePortReceiveTimeout: number;

export const kCFMessagePortSendTimeout: number;

export const kCFMessagePortSuccess: number;

export const kCFMessagePortTransportError: number;

export var kCFNotFound: number;

export const kCFNotificationDeliverImmediately: number;

export const kCFNotificationPostToAllSessions: number;

export var kCFNull: NSNull;

export var kCFNumberFormatterAlwaysShowDecimalSeparator: string;

export var kCFNumberFormatterCurrencyCode: string;

export var kCFNumberFormatterCurrencyDecimalSeparator: string;

/**
 * @since 2.0
 */
export var kCFNumberFormatterCurrencyGroupingSeparator: string;

export var kCFNumberFormatterCurrencySymbol: string;

export var kCFNumberFormatterDecimalSeparator: string;

export var kCFNumberFormatterDefaultFormat: string;

export var kCFNumberFormatterExponentSymbol: string;

export var kCFNumberFormatterFormatWidth: string;

export var kCFNumberFormatterGroupingSeparator: string;

export var kCFNumberFormatterGroupingSize: string;

export var kCFNumberFormatterInfinitySymbol: string;

export var kCFNumberFormatterInternationalCurrencySymbol: string;

/**
 * @since 2.0
 */
export var kCFNumberFormatterIsLenient: string;

export var kCFNumberFormatterMaxFractionDigits: string;

export var kCFNumberFormatterMaxIntegerDigits: string;

/**
 * @since 2.0
 */
export var kCFNumberFormatterMaxSignificantDigits: string;

export var kCFNumberFormatterMinFractionDigits: string;

/**
 * @since 18.0
 */
export var kCFNumberFormatterMinGroupingDigits: string;

export var kCFNumberFormatterMinIntegerDigits: string;

/**
 * @since 2.0
 */
export var kCFNumberFormatterMinSignificantDigits: string;

export var kCFNumberFormatterMinusSign: string;

export var kCFNumberFormatterMultiplier: string;

export var kCFNumberFormatterNaNSymbol: string;

export var kCFNumberFormatterNegativePrefix: string;

export var kCFNumberFormatterNegativeSuffix: string;

export var kCFNumberFormatterPaddingCharacter: string;

export var kCFNumberFormatterPaddingPosition: string;

export var kCFNumberFormatterPerMillSymbol: string;

export var kCFNumberFormatterPercentSymbol: string;

export var kCFNumberFormatterPlusSign: string;

export var kCFNumberFormatterPositivePrefix: string;

export var kCFNumberFormatterPositiveSuffix: string;

export var kCFNumberFormatterRoundingIncrement: string;

export var kCFNumberFormatterRoundingMode: string;

export var kCFNumberFormatterSecondaryGroupingSize: string;

export var kCFNumberFormatterUseGroupingSeparator: string;

/**
 * @since 2.0
 */
export var kCFNumberFormatterUseSignificantDigits: string;

export var kCFNumberFormatterZeroSymbol: string;

export var kCFNumberNaN: number;

export var kCFNumberNegativeInfinity: number;

export var kCFNumberPositiveInfinity: number;

/**
 * @since 26.0
 */
export var kCFOdiaCalendar: string;

/**
 * @since 4.0
 */
export var kCFPersianCalendar: string;

export var kCFPlugInDynamicRegisterFunctionKey: string;

export var kCFPlugInDynamicRegistrationKey: string;

export var kCFPlugInFactoriesKey: string;

export var kCFPlugInTypesKey: string;

export var kCFPlugInUnloadFunctionKey: string;

export var kCFPreferencesAnyApplication: string;

export var kCFPreferencesAnyHost: string;

export var kCFPreferencesAnyUser: string;

export var kCFPreferencesCurrentApplication: string;

export var kCFPreferencesCurrentHost: string;

export var kCFPreferencesCurrentUser: string;

export const kCFPropertyListReadCorruptError: number;

export const kCFPropertyListReadStreamError: number;

export const kCFPropertyListReadUnknownVersionError: number;

export const kCFPropertyListWriteStreamError: number;

/**
 * @since 4.0
 */
export var kCFRepublicOfChinaCalendar: string;

export var kCFRunLoopCommonModes: string;

export var kCFRunLoopDefaultMode: string;

export const kCFSocketAutomaticallyReenableAcceptCallBack: number;

export const kCFSocketAutomaticallyReenableDataCallBack: number;

export const kCFSocketAutomaticallyReenableReadCallBack: number;

export const kCFSocketAutomaticallyReenableWriteCallBack: number;

export const kCFSocketCloseOnInvalidate: number;

export var kCFSocketCommandKey: string;

export var kCFSocketErrorKey: string;

export const kCFSocketLeaveErrors: number;

export var kCFSocketNameKey: string;

export var kCFSocketRegisterCommand: string;

export var kCFSocketResultKey: string;

export var kCFSocketRetrieveCommand: string;

export var kCFSocketValueKey: string;

/**
 * @since 2.0
 */
export var kCFStreamErrorDomainSOCKS: number;

/**
 * @since 2.0
 */
export var kCFStreamErrorDomainSSL: number;

export var kCFStreamPropertyAppendToFile: string;

export var kCFStreamPropertyDataWritten: string;

export var kCFStreamPropertyFileCurrentOffset: string;

/**
 * @since 2.0
 */
export var kCFStreamPropertySOCKSPassword: string;

/**
 * @since 2.0
 */
export var kCFStreamPropertySOCKSProxy: string;

/**
 * @since 2.0
 */
export var kCFStreamPropertySOCKSProxyHost: string;

/**
 * @since 2.0
 */
export var kCFStreamPropertySOCKSProxyPort: string;

/**
 * @since 2.0
 */
export var kCFStreamPropertySOCKSUser: string;

/**
 * @since 2.0
 */
export var kCFStreamPropertySOCKSVersion: string;

/**
 * @since 2.0
 */
export var kCFStreamPropertyShouldCloseNativeSocket: string;

export var kCFStreamPropertySocketNativeHandle: string;

export var kCFStreamPropertySocketRemoteHostName: string;

export var kCFStreamPropertySocketRemotePortNumber: string;

/**
 * @since 2.0
 */
export var kCFStreamPropertySocketSecurityLevel: string;

/**
 * @since 2.0
 */
export var kCFStreamSocketSOCKSVersion4: string;

/**
 * @since 2.0
 */
export var kCFStreamSocketSOCKSVersion5: string;

/**
 * @since 2.0
 */
export var kCFStreamSocketSecurityLevelNegotiatedSSL: string;

/**
 * @since 2.0
 */
export var kCFStreamSocketSecurityLevelNone: string;

/**
 * @since 2.0
 * @deprecated 10.0
 */
export var kCFStreamSocketSecurityLevelSSLv2: string;

/**
 * @since 2.0
 * @deprecated 10.0
 */
export var kCFStreamSocketSecurityLevelSSLv3: string;

/**
 * @since 2.0
 */
export var kCFStreamSocketSecurityLevelTLSv1: string;

export var kCFStringBinaryHeapCallBacks: CFBinaryHeapCallBacks;

export const kCFStringTokenizerAttributeLanguage: number;

export const kCFStringTokenizerAttributeLatinTranscription: number;

export const kCFStringTokenizerUnitLineBreak: number;

export const kCFStringTokenizerUnitParagraph: number;

export const kCFStringTokenizerUnitSentence: number;

export const kCFStringTokenizerUnitWord: number;

export const kCFStringTokenizerUnitWordBoundary: number;

export var kCFStringTransformFullwidthHalfwidth: string;

export var kCFStringTransformHiraganaKatakana: string;

export var kCFStringTransformLatinArabic: string;

export var kCFStringTransformLatinCyrillic: string;

export var kCFStringTransformLatinGreek: string;

export var kCFStringTransformLatinHangul: string;

export var kCFStringTransformLatinHebrew: string;

export var kCFStringTransformLatinHiragana: string;

export var kCFStringTransformLatinKatakana: string;

export var kCFStringTransformLatinThai: string;

export var kCFStringTransformMandarinLatin: string;

export var kCFStringTransformStripCombiningMarks: string;

/**
 * @since 2.0
 */
export var kCFStringTransformStripDiacritics: string;

export var kCFStringTransformToLatin: string;

export var kCFStringTransformToUnicodeName: string;

export var kCFStringTransformToXMLHex: string;

/**
 * @since 26.0
 */
export var kCFTamilCalendar: string;

/**
 * @since 26.0
 */
export var kCFTeluguCalendar: string;

/**
 * @since 2.0
 */
export var kCFTimeZoneSystemTimeZoneDidChangeNotification: string;

export var kCFTypeArrayCallBacks: CFArrayCallBacks;

export var kCFTypeBagCallBacks: CFBagCallBacks;

export var kCFTypeDictionaryKeyCallBacks: CFDictionaryKeyCallBacks;

export var kCFTypeDictionaryValueCallBacks: CFDictionaryValueCallBacks;

export var kCFTypeSetCallBacks: CFSetCallBacks;

/**
 * @since 8.0
 */
export var kCFURLAddedToDirectoryDateKey: string;

/**
 * @since 4.0
 */
export var kCFURLAttributeModificationDateKey: string;

/**
 * @since 10.0
 */
export var kCFURLCanonicalPathKey: string;

/**
 * @since 4.0
 */
export var kCFURLContentAccessDateKey: string;

/**
 * @since 4.0
 */
export var kCFURLContentModificationDateKey: string;

/**
 * @since 4.0
 */
export var kCFURLCreationDateKey: string;

/**
 * @since 4.0
 * @deprecated 10.0
 */
export var kCFURLCustomIconKey: string;

/**
 * @since 17.0
 */
export var kCFURLDirectoryEntryCountKey: string;

/**
 * @since 8.0
 */
export var kCFURLDocumentIdentifierKey: string;

/**
 * @since 4.0
 * @deprecated 10.0
 */
export var kCFURLEffectiveIconKey: string;

/**
 * @since 4.0
 */
export var kCFURLFileAllocatedSizeKey: string;

/**
 * @since 14.0
 */
export var kCFURLFileContentIdentifierKey: string;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export var kCFURLFileDirectoryContents: string;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export var kCFURLFileExists: string;

/**
 * @since 16.4
 */
export var kCFURLFileIdentifierKey: string;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export var kCFURLFileLastModificationTime: string;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export var kCFURLFileLength: string;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export var kCFURLFileOwnerID: string;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export var kCFURLFilePOSIXMode: string;

/**
 * @since 9.0
 */
export var kCFURLFileProtectionComplete: string;

/**
 * @since 9.0
 */
export var kCFURLFileProtectionCompleteUnlessOpen: string;

/**
 * @since 9.0
 */
export var kCFURLFileProtectionCompleteUntilFirstUserAuthentication: string;

/**
 * @since 17.0
 */
export var kCFURLFileProtectionCompleteWhenUserInactive: string;

/**
 * @since 9.0
 */
export var kCFURLFileProtectionKey: string;

/**
 * @since 9.0
 */
export var kCFURLFileProtectionNone: string;

/**
 * @since 5.0
 */
export var kCFURLFileResourceIdentifierKey: string;

/**
 * @since 5.0
 */
export var kCFURLFileResourceTypeBlockSpecial: string;

/**
 * @since 5.0
 */
export var kCFURLFileResourceTypeCharacterSpecial: string;

/**
 * @since 5.0
 */
export var kCFURLFileResourceTypeDirectory: string;

/**
 * @since 5.0
 */
export var kCFURLFileResourceTypeKey: string;

/**
 * @since 5.0
 */
export var kCFURLFileResourceTypeNamedPipe: string;

/**
 * @since 5.0
 */
export var kCFURLFileResourceTypeRegular: string;

/**
 * @since 5.0
 */
export var kCFURLFileResourceTypeSocket: string;

/**
 * @since 5.0
 */
export var kCFURLFileResourceTypeSymbolicLink: string;

/**
 * @since 5.0
 */
export var kCFURLFileResourceTypeUnknown: string;

/**
 * @since 5.0
 */
export var kCFURLFileSecurityKey: string;

/**
 * @since 4.0
 */
export var kCFURLFileSizeKey: string;

/**
 * @since 8.0
 */
export var kCFURLGenerationIdentifierKey: string;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export var kCFURLHTTPStatusCode: string;

/**
 * @since 2.0
 * @deprecated 7.0
 */
export var kCFURLHTTPStatusLine: string;

/**
 * @since 4.0
 */
export var kCFURLHasHiddenExtensionKey: string;

/**
 * @since 4.0
 */
export var kCFURLIsAliasFileKey: string;

/**
 * @since 9.0
 */
export var kCFURLIsApplicationKey: string;

/**
 * @since 4.0
 */
export var kCFURLIsDirectoryKey: string;

/**
 * @since 5.1
 */
export var kCFURLIsExcludedFromBackupKey: string;

/**
 * @since 5.0
 */
export var kCFURLIsExecutableKey: string;

/**
 * @since 4.0
 */
export var kCFURLIsHiddenKey: string;

/**
 * @since 4.0
 */
export var kCFURLIsMountTriggerKey: string;

/**
 * @since 4.0
 */
export var kCFURLIsPackageKey: string;

/**
 * @since 14.0
 */
export var kCFURLIsPurgeableKey: string;

/**
 * @since 5.0
 */
export var kCFURLIsReadableKey: string;

/**
 * @since 4.0
 */
export var kCFURLIsRegularFileKey: string;

/**
 * @since 14.0
 */
export var kCFURLIsSparseKey: string;

/**
 * @since 4.0
 */
export var kCFURLIsSymbolicLinkKey: string;

/**
 * @since 4.0
 */
export var kCFURLIsSystemImmutableKey: string;

/**
 * @since 5.0
 */
export var kCFURLIsUbiquitousItemKey: string;

/**
 * @since 4.0
 */
export var kCFURLIsUserImmutableKey: string;

/**
 * @since 4.0
 */
export var kCFURLIsVolumeKey: string;

/**
 * @since 5.0
 */
export var kCFURLIsWritableKey: string;

/**
 * @since 5.0
 */
export var kCFURLKeysOfUnsetValuesKey: string;

/**
 * @since 4.0
 * @deprecated 10.0
 */
export var kCFURLLabelColorKey: string;

/**
 * @since 4.0
 */
export var kCFURLLabelNumberKey: string;

/**
 * @since 4.0
 */
export var kCFURLLinkCountKey: string;

/**
 * @since 4.0
 */
export var kCFURLLocalizedLabelKey: string;

/**
 * @since 4.0
 */
export var kCFURLLocalizedNameKey: string;

/**
 * @since 4.0
 */
export var kCFURLLocalizedTypeDescriptionKey: string;

/**
 * @since 14.0
 */
export var kCFURLMayHaveExtendedAttributesKey: string;

/**
 * @since 14.0
 */
export var kCFURLMayShareFileContentKey: string;

/**
 * @since 4.0
 */
export var kCFURLNameKey: string;

/**
 * @since 4.0
 */
export var kCFURLParentDirectoryURLKey: string;

/**
 * @since 6.0
 */
export var kCFURLPathKey: string;

/**
 * @since 5.0
 */
export var kCFURLPreferredIOBlockSizeKey: string;

/**
 * @since 5.0
 */
export var kCFURLTotalFileAllocatedSizeKey: string;

/**
 * @since 5.0
 */
export var kCFURLTotalFileSizeKey: string;

/**
 * @since 4.0
 * @deprecated 100000
 */
export var kCFURLTypeIdentifierKey: string;

/**
 * @since 7.0
 */
export var kCFURLUbiquitousItemDownloadingErrorKey: string;

/**
 * @since 7.0
 */
export var kCFURLUbiquitousItemDownloadingStatusCurrent: string;

/**
 * @since 7.0
 */
export var kCFURLUbiquitousItemDownloadingStatusDownloaded: string;

/**
 * @since 7.0
 */
export var kCFURLUbiquitousItemDownloadingStatusKey: string;

/**
 * @since 7.0
 */
export var kCFURLUbiquitousItemDownloadingStatusNotDownloaded: string;

/**
 * @since 5.0
 */
export var kCFURLUbiquitousItemHasUnresolvedConflictsKey: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var kCFURLUbiquitousItemIsDownloadedKey: string;

/**
 * @since 5.0
 */
export var kCFURLUbiquitousItemIsDownloadingKey: string;

/**
 * @since 14.5
 */
export var kCFURLUbiquitousItemIsExcludedFromSyncKey: string;

/**
 * @since 26.0
 */
export var kCFURLUbiquitousItemIsSyncPausedKey: string;

/**
 * @since 5.0
 */
export var kCFURLUbiquitousItemIsUploadedKey: string;

/**
 * @since 5.0
 */
export var kCFURLUbiquitousItemIsUploadingKey: string;

/**
 * @since 5.0
 * @deprecated 6.0
 */
export var kCFURLUbiquitousItemPercentDownloadedKey: string;

/**
 * @since 5.0
 * @deprecated 6.0
 */
export var kCFURLUbiquitousItemPercentUploadedKey: string;

/**
 * @since 26.0
 */
export var kCFURLUbiquitousItemSupportedSyncControlsKey: string;

/**
 * @since 7.0
 */
export var kCFURLUbiquitousItemUploadingErrorKey: string;

/**
 * @since 11.0
 */
export var kCFURLVolumeAvailableCapacityForImportantUsageKey: string;

/**
 * @since 11.0
 */
export var kCFURLVolumeAvailableCapacityForOpportunisticUsageKey: string;

/**
 * @since 4.0
 */
export var kCFURLVolumeAvailableCapacityKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeCreationDateKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeIdentifierKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeIsAutomountedKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeIsBrowsableKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeIsEjectableKey: string;

/**
 * @since 10.0
 */
export var kCFURLVolumeIsEncryptedKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeIsInternalKey: string;

/**
 * @since 4.0
 */
export var kCFURLVolumeIsJournalingKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeIsLocalKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeIsReadOnlyKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeIsRemovableKey: string;

/**
 * @since 10.0
 */
export var kCFURLVolumeIsRootFileSystemKey: string;

/**
 * @since 4.0
 */
export var kCFURLVolumeLocalizedFormatDescriptionKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeLocalizedNameKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeMaximumFileSizeKey: string;

/**
 * @since 16.4
 */
export var kCFURLVolumeMountFromLocationKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeNameKey: string;

/**
 * @since 4.0
 */
export var kCFURLVolumeResourceCountKey: string;

/**
 * @since 16.4
 */
export var kCFURLVolumeSubtypeKey: string;

/**
 * @since 11.0
 */
export var kCFURLVolumeSupportsAccessPermissionsKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeSupportsAdvisoryFileLockingKey: string;

/**
 * @since 4.0
 */
export var kCFURLVolumeSupportsCasePreservedNamesKey: string;

/**
 * @since 4.0
 */
export var kCFURLVolumeSupportsCaseSensitiveNamesKey: string;

/**
 * @since 10.0
 */
export var kCFURLVolumeSupportsCompressionKey: string;

/**
 * @since 10.0
 */
export var kCFURLVolumeSupportsExclusiveRenamingKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeSupportsExtendedSecurityKey: string;

/**
 * @since 10.0
 */
export var kCFURLVolumeSupportsFileCloningKey: string;

/**
 * @since 14.0
 */
export var kCFURLVolumeSupportsFileProtectionKey: string;

/**
 * @since 4.0
 */
export var kCFURLVolumeSupportsHardLinksKey: string;

/**
 * @since 11.0
 */
export var kCFURLVolumeSupportsImmutableFilesKey: string;

/**
 * @since 4.0
 */
export var kCFURLVolumeSupportsJournalingKey: string;

/**
 * @since 4.0
 */
export var kCFURLVolumeSupportsPersistentIDsKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeSupportsRenamingKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeSupportsRootDirectoryDatesKey: string;

/**
 * @since 4.0
 */
export var kCFURLVolumeSupportsSparseFilesKey: string;

/**
 * @since 10.0
 */
export var kCFURLVolumeSupportsSwapRenamingKey: string;

/**
 * @since 4.0
 */
export var kCFURLVolumeSupportsSymbolicLinksKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeSupportsVolumeSizesKey: string;

/**
 * @since 4.0
 */
export var kCFURLVolumeSupportsZeroRunsKey: string;

/**
 * @since 4.0
 */
export var kCFURLVolumeTotalCapacityKey: string;

/**
 * @since 16.4
 */
export var kCFURLVolumeTypeNameKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeURLForRemountingKey: string;

/**
 * @since 4.0
 */
export var kCFURLVolumeURLKey: string;

/**
 * @since 5.0
 */
export var kCFURLVolumeUUIDStringKey: string;

/**
 * @since 26.0
 */
export var kCFVietnameseCalendar: string;

/**
 * @since 26.0
 */
export var kCFVikramCalendar: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreFoundation": typeof import("ns:native/ios/CoreFoundation");
	}
}

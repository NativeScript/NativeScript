/// <reference path="./ns!CFNetwork.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!Security.d.ts" />
/// <reference path="./ns!UniformTypeIdentifiers.d.ts" />
/// <reference path="./ns!XPC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { SSLProtocol, tls_protocol_version_t } from "ns:native/ios/Security";
import { UTType } from "ns:native/ios/UniformTypeIdentifiers";
import { OS_xpc_object } from "ns:native/ios/XPC";
export * from "ns:native/ios/CFNetwork";
export * from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/Security";
export * from "ns:native/ios/XPC";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

export const NSASCIIStringEncoding: number;

/**
 * @since 7.0
 */
export const enum NSActivityOptions {

	IdleDisplaySleepDisabled = 1099511627776,

	IdleSystemSleepDisabled = 1048576,

	SuddenTerminationDisabled = 16384,

	AutomaticTerminationDisabled = 32768,

	AnimationTrackingEnabled = 35184372088832,

	TrackingEnabled = 70368744177664,

	UserInitiated = 16777215,

	UserInitiatedAllowingIdleSystemSleep = 15728639,

	Background = 255,

	LatencyCritical = 1095216660480,

	UserInteractive = 1095233437695
}

export function NSAllHashTableObjects(table: NSHashTable<any>): NSArray<any>;

export function NSAllMapTableKeys(table: NSMapTable<any, any>): NSArray<any>;

export function NSAllMapTableValues(table: NSMapTable<any, any>): NSArray<any>;

export function NSAllocateMemoryPages(bytes: number): interop.Pointer | interop.Reference<any> | null;

export function NSAllocateObject(aClass: typeof NSObject, extraBytes: number, zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

/**
 * @since 15.0
 */
export var NSAlternateDescriptionAttributeName: string;

export var NSArgumentDomain: string;

export class NSArray<ObjectType> extends NSObject implements NSCopying, NSFastEnumeration, NSMutableCopying, NSSecureCoding {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ObjectType>(): NSArray<ObjectType>; // inherited from NSObject

	static array<ObjectType>(): NSArray<ObjectType>;

	static arrayWithArray<ObjectType>(array: NSArray<any> | any[]): NSArray<ObjectType>;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	static arrayWithContentsOfFile<ObjectType>(path: string): NSArray<any> | null;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	static arrayWithContentsOfURL<ObjectType>(url: NSURL): NSArray<any> | null;

	/**
	 * @since 11.0
	 */
	static arrayWithContentsOfURLError<ObjectType>(url: NSURL, error?: interop.Reference<NSError>): NSArray<any> | null;

	static arrayWithObject<ObjectType>(anObject: any): NSArray<ObjectType>;

	static arrayWithObjects<ObjectType>(firstObj: any): NSArray<ObjectType>;

	static arrayWithObjectsCount<ObjectType>(objects: interop.Reference<any>, cnt: number): NSArray<ObjectType>;

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ObjectType>(): NSArray<ObjectType>; // inherited from NSObject

	readonly count: number;

	/**
	 * @since 4.0
	 */
	readonly firstObject: any | null;

	readonly lastObject: any | null;

	readonly sortedArrayHint: NSData;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding
	[index: number]: any;
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(o: { array: NSArray<any> | any[]; });

	constructor(o: { array: NSArray<any> | any[]; copyItems: boolean; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	constructor(o: { contentsOfFile: string; });

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	constructor(o: { contentsOfURL: NSURL; });

	constructor(o: { objects: any; });

	constructor(o: { objects: interop.Reference<any> | null; count: number; });

	constructor(args: interop.Args<{}, NSArray.Initializers<ObjectType>>);

	addObserverToObjectsAtIndexesForKeyPathOptionsContext(observer: NSObject, indexes: NSIndexSet, keyPath: string, options: NSKeyValueObservingOptions, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

	arrayByAddingObject(anObject: any): NSArray<any>;

	arrayByAddingObjectsFromArray(otherArray: NSArray<any> | any[]): NSArray<any>;

	arrayByApplyingDifference(difference: NSOrderedCollectionDifference<any>): NSArray<any> | null;

	componentsJoinedByString(separator: string): string;

	containsObject(anObject: any): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	descriptionWithLocale(locale: any | null): string;

	descriptionWithLocaleIndent(locale: any | null, level: number): string;

	differenceFromArray(other: NSArray<any> | any[]): NSOrderedCollectionDifference<any>;

	differenceFromArrayWithOptions(other: NSArray<any> | any[], options: NSOrderedCollectionDifferenceCalculationOptions): NSOrderedCollectionDifference<any>;

	differenceFromArrayWithOptionsUsingEquivalenceTest(other: NSArray<any> | any[], options: NSOrderedCollectionDifferenceCalculationOptions, block: (p1: any, p2: any) => boolean): NSOrderedCollectionDifference<any>;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 4.0
	 */
	enumerateObjectsAtIndexesOptionsUsingBlock(s: NSIndexSet, opts: NSEnumerationOptions, block: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 4.0
	 */
	enumerateObjectsUsingBlock(block: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 4.0
	 */
	enumerateObjectsWithOptionsUsingBlock(opts: NSEnumerationOptions, block: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	filteredArrayUsingPredicate(predicate: NSPredicate): NSArray<any>;

	firstObjectCommonWithArray(otherArray: NSArray<any> | any[]): any | null;

	/**
	 * @since 2.0
	 * @deprecated 11.0
	 */
	getObjects(objects: interop.Reference<any>): void;

	getObjectsRange(objects: interop.Reference<any>, range: NSRange): void;

	indexOfObject(anObject: any): number;

	/**
	 * @since 4.0
	 */
	indexOfObjectAtIndexesOptionsPassingTest(s: NSIndexSet, opts: NSEnumerationOptions, predicate: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => boolean): number;

	indexOfObjectIdenticalTo(anObject: any): number;

	indexOfObjectIdenticalToInRange(anObject: any, range: NSRange): number;

	indexOfObjectInRange(anObject: any, range: NSRange): number;

	/**
	 * @since 4.0
	 */
	indexOfObjectInSortedRangeOptionsUsingComparator(obj: any, r: NSRange, opts: NSBinarySearchingOptions, cmp: (p1: any, p2: any) => NSComparisonResult): number;

	/**
	 * @since 4.0
	 */
	indexOfObjectPassingTest(predicate: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => boolean): number;

	/**
	 * @since 4.0
	 */
	indexOfObjectWithOptionsPassingTest(opts: NSEnumerationOptions, predicate: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => boolean): number;

	/**
	 * @since 4.0
	 */
	indexesOfObjectsAtIndexesOptionsPassingTest(s: NSIndexSet, opts: NSEnumerationOptions, predicate: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => boolean): NSIndexSet;

	/**
	 * @since 4.0
	 */
	indexesOfObjectsPassingTest(predicate: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => boolean): NSIndexSet;

	/**
	 * @since 4.0
	 */
	indexesOfObjectsWithOptionsPassingTest(opts: NSEnumerationOptions, predicate: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => boolean): NSIndexSet;

	initWithArray(array: NSArray<any> | any[]): this;

	initWithArrayCopyItems(array: NSArray<any> | any[], flag: boolean): this;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	initWithContentsOfFile(path: string): this;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	initWithContentsOfURL(url: NSURL): this;

	/**
	 * @since 11.0
	 */
	initWithContentsOfURLError(url: NSURL, error?: interop.Reference<NSError>): this;

	initWithObjects(firstObj: any): this;

	initWithObjectsCount(objects: interop.Reference<any> | null, cnt: number): this;

	isEqualToArray(otherArray: NSArray<any> | any[]): boolean;

	makeObjectsPerformSelector(aSelector: string): void;

	makeObjectsPerformSelectorWithObject(aSelector: string, argument: any | null): void;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	objectAtIndex(index: number): any;

	/**
	 * @since 6.0
	 */
	objectAtIndexedSubscript(idx: number): any;

	objectEnumerator(): NSEnumerator<any>;

	objectsAtIndexes(indexes: NSIndexSet): NSArray<any>;

	pathsMatchingExtensions(filterTypes: NSArray<string> | string[]): NSArray<string>;

	removeObserverFromObjectsAtIndexesForKeyPath(observer: NSObject, indexes: NSIndexSet, keyPath: string): void;

	/**
	 * @since 5.0
	 */
	removeObserverFromObjectsAtIndexesForKeyPathContext(observer: NSObject, indexes: NSIndexSet, keyPath: string, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

	reverseObjectEnumerator(): NSEnumerator<any>;

	/**
	 * @since 4.0
	 */
	sortedArrayUsingComparator(cmptr: (p1: any, p2: any) => NSComparisonResult): NSArray<any>;

	sortedArrayUsingDescriptors(sortDescriptors: NSArray<NSSortDescriptor> | NSSortDescriptor[]): NSArray<any>;

	sortedArrayUsingFunctionContext(comparator: interop.FunctionReference<(p1: any, p2: any, p3: interop.Pointer | interop.Reference<any> | null) => number>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSArray<any>;

	sortedArrayUsingFunctionContextHint(comparator: interop.FunctionReference<(p1: any, p2: any, p3: interop.Pointer | interop.Reference<any> | null) => number>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, hint: NSData | null): NSArray<any>;

	sortedArrayUsingSelector(comparator: string): NSArray<any>;

	/**
	 * @since 4.0
	 */
	sortedArrayWithOptionsUsingComparator(opts: NSSortOptions, cmptr: (p1: any, p2: any) => NSComparisonResult): NSArray<any>;

	subarrayWithRange(range: NSRange): NSArray<any>;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	writeToFileAtomically(path: string, useAuxiliaryFile: boolean): boolean;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	writeToURLAtomically(url: NSURL, atomically: boolean): boolean;

	/**
	 * @since 11.0
	 */
	writeToURLError(url: NSURL, error?: interop.Reference<NSError>): boolean;
}

export namespace NSArray {
	/** The initializer token objects NSArray answers to, for [interop.initializer.args]. */
	type Initializers<ObjectType> = Record<string, never> | { array: NSArray<any> | any[]; } | { array: NSArray<any> | any[]; copyItems: boolean; } | { coder: NSCoder; } | { contentsOfFile: string; } | { contentsOfURL: NSURL; } | { objects: any; } | { objects: interop.Reference<any> | null; count: number; };
}

export class NSAssertionHandler extends NSObject {

	static readonly currentHandler: NSAssertionHandler;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSAssertionHandler.Initializers>);
}

export namespace NSAssertionHandler {
	/** The initializer token objects NSAssertionHandler answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export var NSAssertionHandlerKey: string;

/**
 * @since 3.2
 */
export class NSAttributedString extends NSObject implements NSCopying, NSMutableCopying, NSSecureCoding {

	readonly length: number;

	readonly string: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { attributedString: NSAttributedString; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 15.0
	 */
	constructor(o: { contentsOfMarkdownFileAtURL: NSURL; options: NSAttributedStringMarkdownParsingOptions | null; baseURL: NSURL | null; });

	/**
	 * @since 7.0
	 */
	constructor(o: { data: NSData; options: NSDictionary<string, any>; documentAttributes: interop.Pointer | interop.Reference<NSDictionary<string, any> | null> | ArrayBufferLike | ArrayBufferView | null; });

	/**
	 * @since 7.0
	 * @deprecated 9.0
	 */
	constructor(o: { fileURL: NSURL; options: NSDictionary<any, any>; documentAttributes: interop.Pointer | interop.Reference<NSDictionary<any, any> | null> | ArrayBufferLike | ArrayBufferView | null; });

	/**
	 * @since 15.0
	 */
	constructor(o: { markdown: NSData; options: NSAttributedStringMarkdownParsingOptions | null; baseURL: NSURL | null; });

	/**
	 * @since 15.0
	 */
	constructor(o: { markdownString: string; options: NSAttributedStringMarkdownParsingOptions | null; baseURL: NSURL | null; });

	constructor(o: { string: string; });

	constructor(o: { string: string; attributes: NSDictionary<string, any> | null; });

	/**
	 * @since 9.0
	 */
	constructor(o: { URL: NSURL; options: NSDictionary<string, any>; documentAttributes: interop.Pointer | interop.Reference<NSDictionary<string, any> | null> | ArrayBufferLike | ArrayBufferView | null; });

	constructor(args: interop.Args<{}, NSAttributedString.Initializers>);

	attributeAtIndexEffectiveRange(attrName: string, location: number, range: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): any | null;

	attributeAtIndexLongestEffectiveRangeInRange(attrName: string, location: number, range: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null, rangeLimit: NSRange): any | null;

	/**
	 * @since 15.0
	 */
	attributedStringByInflectingString(): NSAttributedString;

	attributedSubstringFromRange(range: NSRange): NSAttributedString;

	attributesAtIndexEffectiveRange(location: number, range: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): NSDictionary<string, any>;

	attributesAtIndexLongestEffectiveRangeInRange(location: number, range: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null, rangeLimit: NSRange): NSDictionary<string, any>;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 4.0
	 */
	enumerateAttributeInRangeOptionsUsingBlock(attrName: string, enumerationRange: NSRange, opts: NSAttributedStringEnumerationOptions, block: (p1: any | null, p2: NSRange, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 4.0
	 */
	enumerateAttributesInRangeOptionsUsingBlock(enumerationRange: NSRange, opts: NSAttributedStringEnumerationOptions, block: (p1: NSDictionary<string, any>, p2: NSRange, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	initWithAttributedString(attrStr: NSAttributedString): this;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 15.0
	 */
	initWithContentsOfMarkdownFileAtURLOptionsBaseURLError(markdownFile: NSURL, options: NSAttributedStringMarkdownParsingOptions | null, baseURL: NSURL | null, error?: interop.Reference<NSError>): this;

	/**
	 * @since 15.0
	 */
	initWithMarkdownOptionsBaseURLError(markdown: NSData, options: NSAttributedStringMarkdownParsingOptions | null, baseURL: NSURL | null, error?: interop.Reference<NSError>): this;

	/**
	 * @since 15.0
	 */
	initWithMarkdownStringOptionsBaseURLError(markdownString: string, options: NSAttributedStringMarkdownParsingOptions | null, baseURL: NSURL | null, error?: interop.Reference<NSError>): this;

	initWithString(str: string): this;

	initWithStringAttributes(str: string, attrs: NSDictionary<string, any> | null): this;

	isEqualToAttributedString(other: NSAttributedString): boolean;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace NSAttributedString {
	/** The initializer token objects NSAttributedString answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { attributedString: NSAttributedString; } | { coder: NSCoder; } | { contentsOfMarkdownFileAtURL: NSURL; options: NSAttributedStringMarkdownParsingOptions | null; baseURL: NSURL | null; } | { data: NSData; options: NSDictionary<string, any>; documentAttributes: interop.Pointer | interop.Reference<NSDictionary<string, any> | null> | ArrayBufferLike | ArrayBufferView | null; } | { fileURL: NSURL; options: NSDictionary<any, any>; documentAttributes: interop.Pointer | interop.Reference<NSDictionary<any, any> | null> | ArrayBufferLike | ArrayBufferView | null; } | { markdown: NSData; options: NSAttributedStringMarkdownParsingOptions | null; baseURL: NSURL | null; } | { markdownString: string; options: NSAttributedStringMarkdownParsingOptions | null; baseURL: NSURL | null; } | { string: string; } | { string: string; attributes: NSDictionary<string, any> | null; } | { URL: NSURL; options: NSDictionary<string, any>; documentAttributes: interop.Pointer | interop.Reference<NSDictionary<string, any> | null> | ArrayBufferLike | ArrayBufferView | null; };
}

export const enum NSAttributedStringEnumerationOptions {

	Reverse = 2,

	LongestEffectiveRangeNotRequired = 1048576
}

export const enum NSAttributedStringFormattingOptions {

	InsertArgumentAttributesWithoutMerging = 1,

	ApplyReplacementIndexAttribute = 2
}

/**
 * @since 15.0
 */
export const enum NSAttributedStringMarkdownInterpretedSyntax {

	Full = 0,

	InlineOnly = 1,

	InlineOnlyPreservingWhitespace = 2
}

/**
 * @since 15.0
 */
export const enum NSAttributedStringMarkdownParsingFailurePolicy {

	ReturnError = 0,

	ReturnPartiallyParsedIfPossible = 1
}

/**
 * @since 15.0
 */
export class NSAttributedStringMarkdownParsingOptions extends NSObject implements NSCopying {

	allowsExtendedAttributes: boolean;

	/**
	 * @since 16.0
	 */
	appliesSourcePositionAttributes: boolean;

	failurePolicy: NSAttributedStringMarkdownParsingFailurePolicy;

	interpretedSyntax: NSAttributedStringMarkdownInterpretedSyntax;

	languageCode: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSAttributedStringMarkdownParsingOptions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace NSAttributedStringMarkdownParsingOptions {
	/** The initializer token objects NSAttributedStringMarkdownParsingOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 16.0
 */
export class NSAttributedStringMarkdownSourcePosition extends NSObject implements NSCopying, NSSecureCoding {

	readonly endColumn: number;

	readonly endLine: number;

	readonly startColumn: number;

	readonly startLine: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { startLine: number; startColumn: number; endLine: number; endColumn: number; });

	constructor(args: interop.Args<{}, NSAttributedStringMarkdownSourcePosition.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithStartLineStartColumnEndLineEndColumn(startLine: number, startColumn: number, endLine: number, endColumn: number): this;

	rangeInString(string: string): NSRange;
}

export namespace NSAttributedStringMarkdownSourcePosition {
	/** The initializer token objects NSAttributedStringMarkdownSourcePosition answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { startLine: number; startColumn: number; endLine: number; endColumn: number; };
}

export class NSAutoreleasePool extends NSObject {

	static addObject(anObject: any): void;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSAutoreleasePool.Initializers>);

	addObject(anObject: any): void;

	drain(): void;
}

export namespace NSAutoreleasePool {
	/** The initializer token objects NSAutoreleasePool answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export var NSAverageKeyValueOperator: string;

export const enum NSBinarySearchingOptions {

	FirstEqual = 256,

	LastEqual = 512,

	InsertionIndex = 1024
}

/**
 * @since 4.0
 */
export class NSBlockOperation extends NSOperation {

	static blockOperationWithBlock(block: () => void): NSBlockOperation;

	readonly executionBlocks: NSArray<() => void>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSBlockOperation.Initializers>);

	addExecutionBlock(block: () => void): void;
}

export namespace NSBlockOperation {
	/** The initializer token objects NSBlockOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 2.0
 * @deprecated 8.0
 */
export var NSBuddhistCalendar: string;

export class NSBundle extends NSObject {

	/**
	 * @since 4.0
	 */
	static URLForResourceWithExtensionSubdirectoryInBundleWithURL(name: string | null, ext: string | null, subpath: string | null, bundleURL: NSURL): NSURL | null;

	/**
	 * @since 4.0
	 */
	static URLsForResourcesWithExtensionSubdirectoryInBundleWithURL(ext: string | null, subpath: string | null, bundleURL: NSURL): NSArray<NSURL> | null;

	static bundleForClass(aClass: typeof NSObject): NSBundle;

	static bundleWithIdentifier(identifier: string): NSBundle | null;

	static bundleWithPath(path: string): NSBundle;

	/**
	 * @since 4.0
	 */
	static bundleWithURL(url: NSURL): NSBundle;

	static pathForResourceOfTypeInDirectory(name: string | null, ext: string | null, bundlePath: string): string | null;

	static pathsForResourcesOfTypeInDirectory(ext: string | null, bundlePath: string): NSArray<string>;

	static preferredLocalizationsFromArray(localizationsArray: NSArray<string> | string[]): NSArray<string>;

	static preferredLocalizationsFromArrayForPreferences(localizationsArray: NSArray<string> | string[], preferencesArray: NSArray<string> | string[] | null): NSArray<string>;

	/**
	 * @since 7.0
	 */
	readonly appStoreReceiptURL: NSURL | null;

	readonly builtInPlugInsPath: string | null;

	/**
	 * @since 4.0
	 */
	readonly builtInPlugInsURL: NSURL | null;

	readonly bundleIdentifier: string | null;

	readonly bundlePath: string;

	/**
	 * @since 4.0
	 */
	readonly bundleURL: NSURL;

	readonly developmentLocalization: string | null;

	/**
	 * @since 2.0
	 */
	readonly executableArchitectures: NSArray<number> | null;

	readonly executablePath: string | null;

	/**
	 * @since 4.0
	 */
	readonly executableURL: NSURL | null;

	readonly infoDictionary: NSDictionary<string, any> | null;

	readonly loaded: boolean;

	readonly localizations: NSArray<string>;

	readonly localizedInfoDictionary: NSDictionary<string, any> | null;

	readonly preferredLocalizations: NSArray<string>;

	readonly principalClass: typeof NSObject | null;

	readonly privateFrameworksPath: string | null;

	/**
	 * @since 4.0
	 */
	readonly privateFrameworksURL: NSURL | null;

	readonly resourcePath: string | null;

	/**
	 * @since 4.0
	 */
	readonly resourceURL: NSURL | null;

	readonly sharedFrameworksPath: string | null;

	/**
	 * @since 4.0
	 */
	readonly sharedFrameworksURL: NSURL | null;

	readonly sharedSupportPath: string | null;

	/**
	 * @since 4.0
	 */
	readonly sharedSupportURL: NSURL | null;

	static readonly allBundles: NSArray<NSBundle>;

	static readonly allFrameworks: NSArray<NSBundle>;

	static readonly mainBundle: NSBundle;

	constructor(); // inherited from NSObject

	constructor(o: { path: string; });

	/**
	 * @since 4.0
	 */
	constructor(o: { URL: NSURL; });

	constructor(args: interop.Args<{}, NSBundle.Initializers>);

	/**
	 * @since 4.0
	 */
	URLForAuxiliaryExecutable(executableName: string): NSURL | null;

	/**
	 * @since 4.0
	 */
	URLForResourceWithExtension(name: string | null, ext: string | null): NSURL | null;

	/**
	 * @since 4.0
	 */
	URLForResourceWithExtensionSubdirectory(name: string | null, ext: string | null, subpath: string | null): NSURL | null;

	/**
	 * @since 4.0
	 */
	URLForResourceWithExtensionSubdirectoryLocalization(name: string | null, ext: string | null, subpath: string | null, localizationName: string | null): NSURL | null;

	/**
	 * @since 4.0
	 */
	URLsForResourcesWithExtensionSubdirectory(ext: string | null, subpath: string | null): NSArray<NSURL> | null;

	/**
	 * @since 4.0
	 */
	URLsForResourcesWithExtensionSubdirectoryLocalization(ext: string | null, subpath: string | null, localizationName: string | null): NSArray<NSURL> | null;

	classNamed(className: string): typeof NSObject | null;

	initWithPath(path: string): this;

	/**
	 * @since 4.0
	 */
	initWithURL(url: NSURL): this;

	load(): boolean;

	/**
	 * @since 2.0
	 */
	loadAndReturnError(error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 15.0
	 */
	localizedAttributedStringForKeyValueTable(key: string, value: string | null, tableName: string | null): NSAttributedString;

	localizedStringForKeyValueTable(key: string, value: string | null, tableName: string | null): string;

	/**
	 * @since 18.4
	 */
	localizedStringForKeyValueTableLocalizations(key: string, value: string | null, tableName: string | null, localizations: NSArray<string> | string[]): string;

	objectForInfoDictionaryKey(key: string): any | null;

	pathForAuxiliaryExecutable(executableName: string): string | null;

	pathForResourceOfType(name: string | null, ext: string | null): string | null;

	pathForResourceOfTypeInDirectory(name: string | null, ext: string | null, subpath: string | null): string | null;

	pathForResourceOfTypeInDirectoryForLocalization(name: string | null, ext: string | null, subpath: string | null, localizationName: string | null): string | null;

	pathsForResourcesOfTypeInDirectory(ext: string | null, subpath: string | null): NSArray<string>;

	pathsForResourcesOfTypeInDirectoryForLocalization(ext: string | null, subpath: string | null, localizationName: string | null): NSArray<string>;

	/**
	 * @since 2.0
	 */
	preflightAndReturnError(error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 9.0
	 * @deprecated 27.0
	 */
	preservationPriorityForTag(tag: string): number;

	/**
	 * @since 9.0
	 * @deprecated 27.0
	 */
	setPreservationPriorityForTags(priority: number, tags: NSSet<string>): void;

	unload(): boolean;
}

export namespace NSBundle {
	/** The initializer token objects NSBundle answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { path: string; } | { URL: NSURL; };
}

export var NSBundleDidLoadNotification: string;

export const NSBundleErrorMaximum: number;

export const NSBundleErrorMinimum: number;

export const NSBundleExecutableArchitectureARM64: number;

export const NSBundleExecutableArchitectureI386: number;

export const NSBundleExecutableArchitecturePPC: number;

export const NSBundleExecutableArchitecturePPC64: number;

export const NSBundleExecutableArchitectureX86_64: number;

export const NSBundleOnDemandResourceExceededMaximumSizeError: number;

export const NSBundleOnDemandResourceInvalidTagError: number;

export const NSBundleOnDemandResourceOutOfSpaceError: number;

/**
 * @since 9.0
 * @deprecated 27.0
 */
export class NSBundleResourceRequest extends NSObject implements NSProgressReporting {

	readonly bundle: NSBundle;

	loadingPriority: number;

	readonly tags: NSSet<string>;

	readonly progress: NSProgress; // inherited from NSProgressReporting

	constructor(o: { tags: NSSet<string>; });

	constructor(o: { tags: NSSet<string>; bundle: NSBundle; });

	constructor(args: interop.Args<{}, NSBundleResourceRequest.Initializers>);

	beginAccessingResourcesWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;

	conditionallyBeginAccessingResourcesWithCompletionHandler(completionHandler: (p1: boolean) => void): void;

	endAccessingResources(): void;

	initWithTags(tags: NSSet<string>): this;

	initWithTagsBundle(tags: NSSet<string>, bundle: NSBundle): this;
}

export namespace NSBundleResourceRequest {
	/** The initializer token objects NSBundleResourceRequest answers to, for [interop.initializer.args]. */
	type Initializers = { tags: NSSet<string>; } | { tags: NSSet<string>; bundle: NSBundle; };
}

/**
 * @since 9.0
 * @deprecated 27.0
 */
export var NSBundleResourceRequestLoadingPriorityUrgent: number;

/**
 * @since 9.0
 * @deprecated 27.0
 */
export var NSBundleResourceRequestLowDiskSpaceNotification: string;

/**
 * @since 6.0
 */
export class NSByteCountFormatter extends NSFormatter {

	static stringFromByteCountCountStyle(byteCount: number, countStyle: NSByteCountFormatterCountStyle): string;

	/**
	 * @since 13.0
	 */
	static stringFromMeasurementCountStyle(measurement: NSMeasurement<NSUnitInformationStorage>, countStyle: NSByteCountFormatterCountStyle): string;

	adaptive: boolean;

	allowedUnits: NSByteCountFormatterUnits;

	allowsNonnumericFormatting: boolean;

	countStyle: NSByteCountFormatterCountStyle;

	/**
	 * @since 8.0
	 */
	formattingContext: NSFormattingContext;

	includesActualByteCount: boolean;

	includesCount: boolean;

	includesUnit: boolean;

	zeroPadsFractionDigits: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSByteCountFormatter.Initializers>);

	stringFromByteCount(byteCount: number): string;

	/**
	 * @since 13.0
	 */
	stringFromMeasurement(measurement: NSMeasurement<NSUnitInformationStorage>): string;
}

export namespace NSByteCountFormatter {
	/** The initializer token objects NSByteCountFormatter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum NSByteCountFormatterCountStyle {

	File = 0,

	Memory = 1,

	Decimal = 2,

	Binary = 3
}

export const enum NSByteCountFormatterUnits {

	UseDefault = 0,

	UseBytes = 1,

	UseKB = 2,

	UseMB = 4,

	UseGB = 8,

	UseTB = 16,

	UsePB = 32,

	UseEB = 64,

	UseZB = 128,

	UseYBOrHigher = 65280,

	UseAll = 65535
}

/**
 * @since 4.0
 */
export class NSCache<KeyType, ObjectType> extends NSObject {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<KeyType, ObjectType>(): NSCache<KeyType, ObjectType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<KeyType, ObjectType>(): NSCache<KeyType, ObjectType>; // inherited from NSObject

	countLimit: number;

	delegate: NSCacheDelegate | null;

	evictsObjectsWithDiscardedContent: boolean;

	name: string;

	totalCostLimit: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSCache.Initializers<KeyType, ObjectType>>);

	objectForKey(key: any): any | null;

	removeAllObjects(): void;

	removeObjectForKey(key: any): void;

	setObjectForKey(obj: any, key: any): void;

	setObjectForKeyCost(obj: any, key: any, g: number): void;
}

export namespace NSCache {
	/** The initializer token objects NSCache answers to, for [interop.initializer.args]. */
	type Initializers<KeyType, ObjectType> = Record<string, never>;
}

export interface NSCacheDelegate extends NSObjectProtocol {

	cacheWillEvictObject?(cache: NSCache<any, any>, obj: any): void;
}
export var NSCacheDelegate: {

	prototype: NSCacheDelegate;
};

/**
 * @since 2.0
 */
export class NSCachedURLResponse extends NSObject implements NSCopying, NSSecureCoding {

	readonly data: NSData;

	readonly response: NSURLResponse;

	readonly storagePolicy: NSURLCacheStoragePolicy;

	readonly userInfo: NSDictionary<any, any> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { response: NSURLResponse; data: NSData; });

	constructor(o: { response: NSURLResponse; data: NSData; userInfo: NSDictionary<any, any> | null; storagePolicy: NSURLCacheStoragePolicy; });

	constructor(args: interop.Args<{}, NSCachedURLResponse.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithResponseData(response: NSURLResponse, data: NSData): this;

	initWithResponseDataUserInfoStoragePolicy(response: NSURLResponse, data: NSData, userInfo: NSDictionary<any, any> | null, storagePolicy: NSURLCacheStoragePolicy): this;
}

export namespace NSCachedURLResponse {
	/** The initializer token objects NSCachedURLResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { response: NSURLResponse; data: NSData; } | { response: NSURLResponse; data: NSData; userInfo: NSDictionary<any, any> | null; storagePolicy: NSURLCacheStoragePolicy; };
}

export const enum NSCalculationError {

	NoError = 0,

	LossOfPrecision = 1,

	Underflow = 2,

	Overflow = 3,

	DivideByZero = 4
}

export class NSCalendar extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 8.0
	 */
	static calendarWithIdentifier(calendarIdentifierConstant: string): NSCalendar | null;

	/**
	 * @since 5.0
	 */
	readonly AMSymbol: string;

	/**
	 * @since 5.0
	 */
	readonly PMSymbol: string;

	readonly calendarIdentifier: string;

	/**
	 * @since 5.0
	 */
	readonly eraSymbols: NSArray<string>;

	firstWeekday: number;

	locale: NSLocale | null;

	/**
	 * @since 5.0
	 */
	readonly longEraSymbols: NSArray<string>;

	minimumDaysInFirstWeek: number;

	/**
	 * @since 5.0
	 */
	readonly monthSymbols: NSArray<string>;

	/**
	 * @since 5.0
	 */
	readonly quarterSymbols: NSArray<string>;

	/**
	 * @since 5.0
	 */
	readonly shortMonthSymbols: NSArray<string>;

	/**
	 * @since 5.0
	 */
	readonly shortQuarterSymbols: NSArray<string>;

	/**
	 * @since 5.0
	 */
	readonly shortStandaloneMonthSymbols: NSArray<string>;

	/**
	 * @since 5.0
	 */
	readonly shortStandaloneQuarterSymbols: NSArray<string>;

	/**
	 * @since 5.0
	 */
	readonly shortStandaloneWeekdaySymbols: NSArray<string>;

	/**
	 * @since 5.0
	 */
	readonly shortWeekdaySymbols: NSArray<string>;

	/**
	 * @since 5.0
	 */
	readonly standaloneMonthSymbols: NSArray<string>;

	/**
	 * @since 5.0
	 */
	readonly standaloneQuarterSymbols: NSArray<string>;

	/**
	 * @since 5.0
	 */
	readonly standaloneWeekdaySymbols: NSArray<string>;

	timeZone: NSTimeZone;

	/**
	 * @since 5.0
	 */
	readonly veryShortMonthSymbols: NSArray<string>;

	/**
	 * @since 5.0
	 */
	readonly veryShortStandaloneMonthSymbols: NSArray<string>;

	/**
	 * @since 5.0
	 */
	readonly veryShortStandaloneWeekdaySymbols: NSArray<string>;

	/**
	 * @since 5.0
	 */
	readonly veryShortWeekdaySymbols: NSArray<string>;

	/**
	 * @since 5.0
	 */
	readonly weekdaySymbols: NSArray<string>;

	/**
	 * @since 2.0
	 */
	static readonly autoupdatingCurrentCalendar: NSCalendar;

	static readonly currentCalendar: NSCalendar;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { calendarIdentifier: string; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSCalendar.Initializers>);

	/**
	 * @since 8.0
	 */
	compareDateToDateToUnitGranularity(date1: Date, date2: Date, unit: NSCalendarUnit): NSComparisonResult;

	/**
	 * @since 8.0
	 */
	componentFromDate(unit: NSCalendarUnit, date: Date): number;

	componentsFromDate(unitFlags: NSCalendarUnit, date: Date): NSDateComponents;

	/**
	 * @since 8.0
	 */
	componentsFromDateComponentsToDateComponentsOptions(unitFlags: NSCalendarUnit, startingDateComp: NSDateComponents, resultDateComp: NSDateComponents, options: NSCalendarOptions): NSDateComponents;

	componentsFromDateToDateOptions(unitFlags: NSCalendarUnit, startingDate: Date, resultDate: Date, opts: NSCalendarOptions): NSDateComponents;

	/**
	 * @since 8.0
	 */
	componentsInTimeZoneFromDate(timezone: NSTimeZone, date: Date): NSDateComponents;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	dateByAddingComponentsToDateOptions(comps: NSDateComponents, date: Date, opts: NSCalendarOptions): Date | null;

	/**
	 * @since 8.0
	 */
	dateByAddingUnitValueToDateOptions(unit: NSCalendarUnit, value: number, date: Date, options: NSCalendarOptions): Date | null;

	/**
	 * @since 8.0
	 */
	dateBySettingHourMinuteSecondOfDateOptions(h: number, m: number, s: number, date: Date, opts: NSCalendarOptions): Date | null;

	/**
	 * @since 8.0
	 */
	dateBySettingUnitValueOfDateOptions(unit: NSCalendarUnit, v: number, date: Date, opts: NSCalendarOptions): Date | null;

	dateFromComponents(comps: NSDateComponents): Date | null;

	/**
	 * @since 8.0
	 */
	dateMatchesComponents(date: Date, components: NSDateComponents): boolean;

	/**
	 * @since 8.0
	 */
	dateWithEraYearForWeekOfYearWeekOfYearWeekdayHourMinuteSecondNanosecond(eraValue: number, yearValue: number, weekValue: number, weekdayValue: number, hourValue: number, minuteValue: number, secondValue: number, nanosecondValue: number): Date | null;

	/**
	 * @since 8.0
	 */
	dateWithEraYearMonthDayHourMinuteSecondNanosecond(eraValue: number, yearValue: number, monthValue: number, dayValue: number, hourValue: number, minuteValue: number, secondValue: number, nanosecondValue: number): Date | null;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 8.0
	 */
	enumerateDatesStartingAfterDateMatchingComponentsOptionsUsingBlock(start: Date, comps: NSDateComponents, opts: NSCalendarOptions, block: (p1: Date | null, p2: boolean, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 8.0
	 */
	getEraYearForWeekOfYearWeekOfYearWeekdayFromDate(eraValuePointer: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, yearValuePointer: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, weekValuePointer: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, weekdayValuePointer: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, date: Date): void;

	/**
	 * @since 8.0
	 */
	getEraYearMonthDayFromDate(eraValuePointer: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, yearValuePointer: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, monthValuePointer: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, dayValuePointer: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, date: Date): void;

	/**
	 * @since 8.0
	 */
	getHourMinuteSecondNanosecondFromDate(hourValuePointer: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, minuteValuePointer: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, secondValuePointer: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, nanosecondValuePointer: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, date: Date): void;

	initWithCalendarIdentifier(ident: string): this;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 8.0
	 */
	isDateEqualToDateToUnitGranularity(date1: Date, date2: Date, unit: NSCalendarUnit): boolean;

	/**
	 * @since 8.0
	 */
	isDateInSameDayAsDate(date1: Date, date2: Date): boolean;

	/**
	 * @since 8.0
	 */
	isDateInToday(date: Date): boolean;

	/**
	 * @since 8.0
	 */
	isDateInTomorrow(date: Date): boolean;

	/**
	 * @since 8.0
	 */
	isDateInWeekend(date: Date): boolean;

	/**
	 * @since 8.0
	 */
	isDateInYesterday(date: Date): boolean;

	maximumRangeOfUnit(unit: NSCalendarUnit): NSRange;

	minimumRangeOfUnit(unit: NSCalendarUnit): NSRange;

	/**
	 * @since 8.0
	 */
	nextDateAfterDateMatchingComponentsOptions(date: Date, comps: NSDateComponents, options: NSCalendarOptions): Date | null;

	/**
	 * @since 8.0
	 */
	nextDateAfterDateMatchingHourMinuteSecondOptions(date: Date, hourValue: number, minuteValue: number, secondValue: number, options: NSCalendarOptions): Date | null;

	/**
	 * @since 8.0
	 */
	nextDateAfterDateMatchingUnitValueOptions(date: Date, unit: NSCalendarUnit, value: number, options: NSCalendarOptions): Date | null;

	/**
	 * @since 8.0
	 */
	nextWeekendStartDateIntervalOptionsAfterDate(datep: interop.Pointer | interop.Reference<Date | null> | ArrayBufferLike | ArrayBufferView | null, tip: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, options: NSCalendarOptions, date: Date): boolean;

	ordinalityOfUnitInUnitForDate(smaller: NSCalendarUnit, larger: NSCalendarUnit, date: Date): number;

	rangeOfUnitInUnitForDate(smaller: NSCalendarUnit, larger: NSCalendarUnit, date: Date): NSRange;

	/**
	 * @since 2.0
	 */
	rangeOfUnitStartDateIntervalForDate(unit: NSCalendarUnit, datep: interop.Pointer | interop.Reference<Date | null> | ArrayBufferLike | ArrayBufferView | null, tip: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, date: Date): boolean;

	/**
	 * @since 8.0
	 */
	rangeOfWeekendStartDateIntervalContainingDate(datep: interop.Pointer | interop.Reference<Date | null> | ArrayBufferLike | ArrayBufferView | null, tip: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, date: Date): boolean;

	/**
	 * @since 8.0
	 */
	startOfDayForDate(date: Date): Date;
}

export namespace NSCalendar {
	/** The initializer token objects NSCalendar answers to, for [interop.initializer.args]. */
	type Initializers = { calendarIdentifier: string; } | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export var NSCalendarDayChangedNotification: string;

/**
 * @since 26.0
 */
export var NSCalendarIdentifierBangla: string;

/**
 * @since 4.0
 */
export var NSCalendarIdentifierBuddhist: string;

/**
 * @since 4.0
 */
export var NSCalendarIdentifierChinese: string;

/**
 * @since 4.0
 */
export var NSCalendarIdentifierCoptic: string;

/**
 * @since 26.0
 */
export var NSCalendarIdentifierDangi: string;

/**
 * @since 4.0
 */
export var NSCalendarIdentifierEthiopicAmeteAlem: string;

/**
 * @since 4.0
 */
export var NSCalendarIdentifierEthiopicAmeteMihret: string;

/**
 * @since 4.0
 */
export var NSCalendarIdentifierGregorian: string;

/**
 * @since 26.0
 */
export var NSCalendarIdentifierGujarati: string;

/**
 * @since 4.0
 */
export var NSCalendarIdentifierHebrew: string;

/**
 * @since 4.0
 */
export var NSCalendarIdentifierISO8601: string;

/**
 * @since 4.0
 */
export var NSCalendarIdentifierIndian: string;

/**
 * @since 4.0
 */
export var NSCalendarIdentifierIslamic: string;

/**
 * @since 4.0
 */
export var NSCalendarIdentifierIslamicCivil: string;

/**
 * @since 8.0
 */
export var NSCalendarIdentifierIslamicTabular: string;

/**
 * @since 8.0
 */
export var NSCalendarIdentifierIslamicUmmAlQura: string;

/**
 * @since 4.0
 */
export var NSCalendarIdentifierJapanese: string;

/**
 * @since 26.0
 */
export var NSCalendarIdentifierKannada: string;

/**
 * @since 26.0
 */
export var NSCalendarIdentifierMalayalam: string;

/**
 * @since 26.0
 */
export var NSCalendarIdentifierMarathi: string;

/**
 * @since 26.0
 */
export var NSCalendarIdentifierOdia: string;

/**
 * @since 4.0
 */
export var NSCalendarIdentifierPersian: string;

/**
 * @since 4.0
 */
export var NSCalendarIdentifierRepublicOfChina: string;

/**
 * @since 26.0
 */
export var NSCalendarIdentifierTamil: string;

/**
 * @since 26.0
 */
export var NSCalendarIdentifierTelugu: string;

/**
 * @since 26.0
 */
export var NSCalendarIdentifierVietnamese: string;

/**
 * @since 26.0
 */
export var NSCalendarIdentifierVikram: string;

export const enum NSCalendarOptions {

	WrapComponents = 1,

	MatchStrictly = 2,

	SearchBackwards = 4,

	MatchPreviousTimePreservingSmallerUnits = 256,

	MatchNextTimePreservingSmallerUnits = 512,

	MatchNextTime = 1024,

	MatchFirst = 4096,

	MatchLast = 8192
}

export const enum NSCalendarUnit {

	CalendarUnitEra = 2,

	CalendarUnitYear = 4,

	CalendarUnitMonth = 8,

	CalendarUnitDay = 16,

	CalendarUnitHour = 32,

	CalendarUnitMinute = 64,

	CalendarUnitSecond = 128,

	CalendarUnitWeekday = 512,

	CalendarUnitWeekdayOrdinal = 1024,

	CalendarUnitQuarter = 2048,

	CalendarUnitWeekOfMonth = 4096,

	CalendarUnitWeekOfYear = 8192,

	CalendarUnitYearForWeekOfYear = 16384,

	CalendarUnitNanosecond = 32768,

	CalendarUnitDayOfYear = 65536,

	CalendarUnitCalendar = 1048576,

	CalendarUnitTimeZone = 2097152,

	CalendarUnitIsLeapMonth = 1073741824,

	CalendarUnitIsRepeatedDay = 2147483648,

	EraCalendarUnit = 2,

	YearCalendarUnit = 4,

	MonthCalendarUnit = 8,

	DayCalendarUnit = 16,

	HourCalendarUnit = 32,

	MinuteCalendarUnit = 64,

	SecondCalendarUnit = 128,

	WeekCalendarUnit = 256,

	WeekdayCalendarUnit = 512,

	WeekdayOrdinalCalendarUnit = 1024,

	QuarterCalendarUnit = 2048,

	WeekOfMonthCalendarUnit = 4096,

	WeekOfYearCalendarUnit = 8192,

	YearForWeekOfYearCalendarUnit = 16384,

	CalendarCalendarUnit = 1048576,

	TimeZoneCalendarUnit = 2097152
}

export var NSCharacterConversionException: string;

export class NSCharacterSet extends NSObject implements NSCopying, NSMutableCopying, NSSecureCoding {

	static characterSetWithBitmapRepresentation(data: NSData): NSCharacterSet;

	static characterSetWithCharactersInString(aString: string): NSCharacterSet;

	static characterSetWithContentsOfFile(fName: string): NSCharacterSet | null;

	static characterSetWithRange(aRange: NSRange): NSCharacterSet;

	readonly bitmapRepresentation: NSData;

	readonly invertedSet: NSCharacterSet;

	/**
	 * @since 7.0
	 */
	static readonly URLFragmentAllowedCharacterSet: NSCharacterSet;

	/**
	 * @since 7.0
	 */
	static readonly URLHostAllowedCharacterSet: NSCharacterSet;

	/**
	 * @since 7.0
	 */
	static readonly URLPasswordAllowedCharacterSet: NSCharacterSet;

	/**
	 * @since 7.0
	 */
	static readonly URLPathAllowedCharacterSet: NSCharacterSet;

	/**
	 * @since 7.0
	 */
	static readonly URLQueryAllowedCharacterSet: NSCharacterSet;

	/**
	 * @since 7.0
	 */
	static readonly URLUserAllowedCharacterSet: NSCharacterSet;

	static readonly alphanumericCharacterSet: NSCharacterSet;

	static readonly capitalizedLetterCharacterSet: NSCharacterSet;

	static readonly controlCharacterSet: NSCharacterSet;

	static readonly decimalDigitCharacterSet: NSCharacterSet;

	static readonly decomposableCharacterSet: NSCharacterSet;

	static readonly illegalCharacterSet: NSCharacterSet;

	static readonly letterCharacterSet: NSCharacterSet;

	static readonly lowercaseLetterCharacterSet: NSCharacterSet;

	/**
	 * @since 2.0
	 */
	static readonly newlineCharacterSet: NSCharacterSet;

	static readonly nonBaseCharacterSet: NSCharacterSet;

	static readonly punctuationCharacterSet: NSCharacterSet;

	static readonly symbolCharacterSet: NSCharacterSet;

	static readonly uppercaseLetterCharacterSet: NSCharacterSet;

	static readonly whitespaceAndNewlineCharacterSet: NSCharacterSet;

	static readonly whitespaceCharacterSet: NSCharacterSet;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSCharacterSet.Initializers>);

	characterIsMember(aCharacter: string): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	hasMemberInPlane(thePlane: number): boolean;

	initWithCoder(coder: NSCoder): this;

	isSupersetOfSet(theOtherSet: NSCharacterSet): boolean;

	longCharacterIsMember(theLongChar: number): boolean;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace NSCharacterSet {
	/** The initializer token objects NSCharacterSet answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 2.0
 * @deprecated 8.0
 */
export var NSChineseCalendar: string;

export function NSClassFromString(aClassName: string): typeof NSObject | null;

export const NSCloudSharingConflictError: number;

export const NSCloudSharingErrorMaximum: number;

export const NSCloudSharingErrorMinimum: number;

export const NSCloudSharingNetworkFailureError: number;

export const NSCloudSharingNoPermissionError: number;

export const NSCloudSharingOtherError: number;

export const NSCloudSharingQuotaExceededError: number;

export const NSCloudSharingTooManyParticipantsError: number;

export var NSCocoaErrorDomain: string;

export class NSCoder extends NSObject {

	/**
	 * @since 6.0
	 */
	readonly allowedClasses: NSSet<typeof NSObject> | null;

	readonly allowsKeyedCoding: boolean;

	/**
	 * @since 9.0
	 */
	readonly decodingFailurePolicy: NSDecodingFailurePolicy;

	/**
	 * @since 9.0
	 */
	readonly error: NSError | null;

	/**
	 * @since 6.0
	 */
	readonly requiresSecureCoding: boolean;

	readonly systemVersion: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSCoder.Initializers>);

	containsValueForKey(key: string): boolean;

	decodeArrayOfObjCTypeCountAt(itemType: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, count: number, array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

	/**
	 * @since 14.0
	 */
	decodeArrayOfObjectsOfClassForKey(cls: typeof NSObject, key: string): NSArray<any> | null;

	/**
	 * @since 14.0
	 */
	decodeArrayOfObjectsOfClassesForKey(classes: NSSet<typeof NSObject>, key: string): NSArray<any> | null;

	decodeBoolForKey(key: string): boolean;

	/**
	 * @since 18.4
	 */
	decodeBytesForKeyMinimumLength(key: string, length: number): interop.Pointer | interop.Reference<any> | null | null;

	decodeBytesForKeyReturnedLength(key: string, lengthp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null | null;

	/**
	 * @since 18.4
	 */
	decodeBytesWithMinimumLength(length: number): interop.Pointer | interop.Reference<any> | null;

	decodeBytesWithReturnedLength(lengthp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null;

	decodeDataObject(): NSData | null;

	/**
	 * @since 14.0
	 */
	decodeDictionaryWithKeysOfClassObjectsOfClassForKey(keyCls: typeof NSObject, objectCls: typeof NSObject, key: string): NSDictionary<any, any> | null;

	/**
	 * @since 14.0
	 */
	decodeDictionaryWithKeysOfClassesObjectsOfClassesForKey(keyClasses: NSSet<typeof NSObject>, objectClasses: NSSet<typeof NSObject>, key: string): NSDictionary<any, any> | null;

	decodeDoubleForKey(key: string): number;

	decodeFloatForKey(key: string): number;

	decodeInt32ForKey(key: string): number;

	decodeInt64ForKey(key: string): number;

	decodeIntForKey(key: string): number;

	/**
	 * @since 2.0
	 */
	decodeIntegerForKey(key: string): number;

	decodeObject(): any | null;

	decodeObjectForKey(key: string): any | null;

	/**
	 * @since 6.0
	 */
	decodeObjectOfClassForKey(aClass: typeof NSObject, key: string): any | null;

	/**
	 * @since 6.0
	 */
	decodeObjectOfClassesForKey(classes: NSSet<typeof NSObject> | null, key: string): any | null;

	/**
	 * @since 6.0
	 */
	decodePropertyListForKey(key: string): any | null;

	/**
	 * @since 9.0
	 */
	decodeTopLevelObjectAndReturnError(error?: interop.Reference<NSError>): any | null;

	/**
	 * @since 9.0
	 */
	decodeTopLevelObjectForKeyError(key: string, error?: interop.Reference<NSError>): any | null;

	/**
	 * @since 9.0
	 */
	decodeTopLevelObjectOfClassForKeyError(aClass: typeof NSObject, key: string, error?: interop.Reference<NSError>): any | null;

	/**
	 * @since 9.0
	 */
	decodeTopLevelObjectOfClassesForKeyError(classes: NSSet<typeof NSObject> | null, key: string, error?: interop.Reference<NSError>): any | null;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	decodeValueOfObjCTypeAt(type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

	/**
	 * @since 11.0
	 */
	decodeValueOfObjCTypeAtSize(type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, size: number): void;

	encodeArrayOfObjCTypeCountAt(type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, count: number, array: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

	encodeBoolForKey(value: boolean, key: string): void;

	encodeBycopyObject(anObject: any | null): void;

	encodeByrefObject(anObject: any | null): void;

	encodeBytesLength(byteaddr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): void;

	encodeBytesLengthForKey(bytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, length: number, key: string): void;

	encodeConditionalObject(object: any | null): void;

	encodeConditionalObjectForKey(object: any | null, key: string): void;

	encodeDataObject(data: NSData): void;

	encodeDoubleForKey(value: number, key: string): void;

	encodeFloatForKey(value: number, key: string): void;

	encodeInt32ForKey(value: number, key: string): void;

	encodeInt64ForKey(value: number, key: string): void;

	encodeIntForKey(value: number, key: string): void;

	/**
	 * @since 2.0
	 */
	encodeIntegerForKey(value: number, key: string): void;

	encodeObject(object: any | null): void;

	encodeObjectForKey(object: any | null, key: string): void;

	encodeRootObject(rootObject: any): void;

	encodeValueOfObjCTypeAt(type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, addr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

	/**
	 * @since 9.0
	 */
	failWithError(error: NSError): void;

	objectZone(): interop.Pointer | interop.Reference<any> | null;

	setObjectZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

	versionForClassName(className: string): number;
}

export namespace NSCoder {
	/** The initializer token objects NSCoder answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const NSCoderErrorMaximum: number;

export const NSCoderErrorMinimum: number;

export const NSCoderInvalidValueError: number;

export const NSCoderReadCorruptError: number;

export const NSCoderValueNotFoundError: number;

export interface NSCoding {

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder?(coder: NSCoder): NSCoding;
}
export var NSCoding: {

	prototype: NSCoding;
};

/**
 * @since 13.0
 */
export const enum NSCollectionChangeType {

	Insert = 0,

	Remove = 1
}

export function NSCompareHashTables(table1: NSHashTable<any>, table2: NSHashTable<any>): boolean;

export function NSCompareMapTables(table1: NSMapTable<any, any>, table2: NSMapTable<any, any>): boolean;

/**
 * @since 3.0
 */
export class NSComparisonPredicate extends NSPredicate {

	static predicateWithLeftExpressionRightExpressionCustomSelector(lhs: NSExpression, rhs: NSExpression, selector: string): NSComparisonPredicate;

	static predicateWithLeftExpressionRightExpressionModifierTypeOptions(lhs: NSExpression, rhs: NSExpression, modifier: NSComparisonPredicateModifier, type: NSPredicateOperatorType, options: NSComparisonPredicateOptions): NSComparisonPredicate;

	readonly comparisonPredicateModifier: NSComparisonPredicateModifier;

	readonly customSelector: string | null;

	readonly leftExpression: NSExpression;

	readonly options: NSComparisonPredicateOptions;

	readonly predicateOperatorType: NSPredicateOperatorType;

	readonly rightExpression: NSExpression;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { leftExpression: NSExpression; rightExpression: NSExpression; customSelector: string; });

	constructor(o: { leftExpression: NSExpression; rightExpression: NSExpression; modifier: NSComparisonPredicateModifier; type: NSPredicateOperatorType; options: NSComparisonPredicateOptions; });

	constructor(args: interop.Args<{}, NSComparisonPredicate.Initializers>);

	initWithLeftExpressionRightExpressionCustomSelector(lhs: NSExpression, rhs: NSExpression, selector: string): this;

	initWithLeftExpressionRightExpressionModifierTypeOptions(lhs: NSExpression, rhs: NSExpression, modifier: NSComparisonPredicateModifier, type: NSPredicateOperatorType, options: NSComparisonPredicateOptions): this;
}

export namespace NSComparisonPredicate {
	/** The initializer token objects NSComparisonPredicate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { leftExpression: NSExpression; rightExpression: NSExpression; customSelector: string; } | { leftExpression: NSExpression; rightExpression: NSExpression; modifier: NSComparisonPredicateModifier; type: NSPredicateOperatorType; options: NSComparisonPredicateOptions; };
}

export const enum NSComparisonPredicateModifier {

	DirectPredicateModifier = 0,

	AllPredicateModifier = 1,

	AnyPredicateModifier = 2
}

export const enum NSComparisonPredicateOptions {

	CaseInsensitivePredicateOption = 1,

	DiacriticInsensitivePredicateOption = 2,

	NormalizedPredicateOption = 4
}

export const enum NSComparisonResult {

	OrderedAscending = -1,

	OrderedSame = 0,

	OrderedDescending = 1
}

/**
 * @since 3.0
 */
export class NSCompoundPredicate extends NSPredicate {

	static andPredicateWithSubpredicates(subpredicates: NSArray<NSPredicate> | NSPredicate[]): NSCompoundPredicate;

	static notPredicateWithSubpredicate(predicate: NSPredicate): NSCompoundPredicate;

	static orPredicateWithSubpredicates(subpredicates: NSArray<NSPredicate> | NSPredicate[]): NSCompoundPredicate;

	readonly compoundPredicateType: NSCompoundPredicateType;

	readonly subpredicates: NSArray<any>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { type: NSCompoundPredicateType; subpredicates: NSArray<NSPredicate> | NSPredicate[]; });

	constructor(args: interop.Args<{}, NSCompoundPredicate.Initializers>);

	initWithTypeSubpredicates(type: NSCompoundPredicateType, subpredicates: NSArray<NSPredicate> | NSPredicate[]): this;
}

export namespace NSCompoundPredicate {
	/** The initializer token objects NSCompoundPredicate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { type: NSCompoundPredicateType; subpredicates: NSArray<NSPredicate> | NSPredicate[]; };
}

export const enum NSCompoundPredicateType {

	NotPredicateType = 0,

	AndPredicateType = 1,

	OrPredicateType = 2
}

export const NSCompressionErrorMaximum: number;

export const NSCompressionErrorMinimum: number;

export const NSCompressionFailedError: number;

/**
 * @since 2.0
 */
export class NSCondition extends NSObject implements NSLocking {

	/**
	 * @since 2.0
	 */
	name: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSCondition.Initializers>);

	broadcast(): void;

	lock(): void;

	signal(): void;

	unlock(): void;

	wait(): void;

	waitUntilDate(limit: Date): boolean;
}

export namespace NSCondition {
	/** The initializer token objects NSCondition answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export class NSConditionLock extends NSObject implements NSLocking {

	readonly condition: number;

	/**
	 * @since 2.0
	 */
	name: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { condition: number; });

	constructor(args: interop.Args<{}, NSConditionLock.Initializers>);

	initWithCondition(condition: number): this;

	lock(): void;

	lockBeforeDate(limit: Date): boolean;

	lockWhenCondition(condition: number): void;

	lockWhenConditionBeforeDate(condition: number, limit: Date): boolean;

	tryLock(): boolean;

	tryLockWhenCondition(condition: number): boolean;

	unlock(): void;

	unlockWithCondition(condition: number): void;
}

export namespace NSConditionLock {
	/** The initializer token objects NSConditionLock answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { condition: number; };
}

export class NSConstantString extends NSSimpleCString {

	static objectWithItemProviderDataTypeIdentifierError(data: NSData, typeIdentifier: string, error?: interop.Reference<NSError>): NSConstantString; // inherited from NSItemProviderReading

	static string(): NSConstantString; // inherited from NSString

	static stringWithCStringEncoding(cString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, enc: number): NSConstantString; // inherited from NSString

	static stringWithCharactersLength(characters: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView, length: number): NSConstantString; // inherited from NSString

	static stringWithContentsOfFileEncodingError(path: string, enc: number, error?: interop.Reference<NSError>): NSConstantString; // inherited from NSString

	static stringWithContentsOfFileUsedEncodingError(path: string, enc: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): NSConstantString; // inherited from NSString

	static stringWithContentsOfURLEncodingError(url: NSURL, enc: number, error?: interop.Reference<NSError>): NSConstantString; // inherited from NSString

	static stringWithContentsOfURLUsedEncodingError(url: NSURL, enc: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): NSConstantString; // inherited from NSString

	static stringWithString(string: string): NSConstantString; // inherited from NSString

	static stringWithUTF8String(nullTerminatedCString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSConstantString; // inherited from NSString

	constructor(); // inherited from NSObject

	constructor(o: { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; }); // inherited from NSString

	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null; }); // inherited from NSString

	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; freeWhenDone: boolean; }); // inherited from NSString

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSString

	constructor(o: { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; encoding: number; }); // inherited from NSString

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; }); // inherited from NSString

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { CStringNoCopy: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; freeWhenDone: boolean; }); // inherited from NSString

	constructor(o: { characters: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; }); // inherited from NSString

	constructor(o: { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; deallocator: (p1: interop.Pointer | interop.Reference<string> | null, p2: number) => void | null; }); // inherited from NSString

	constructor(o: { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; freeWhenDone: boolean; }); // inherited from NSString

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { contentsOfFile: string; }); // inherited from NSString

	constructor(o: { contentsOfFile: string; encoding: number; }); // inherited from NSString

	constructor(o: { contentsOfFile: string; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSString

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { contentsOfURL: NSURL; }); // inherited from NSString

	constructor(o: { contentsOfURL: NSURL; encoding: number; }); // inherited from NSString

	constructor(o: { contentsOfURL: NSURL; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSString

	constructor(o: { data: NSData; encoding: number; }); // inherited from NSString

	constructor(o: { string: string; }); // inherited from NSString

	constructor(o: { UTF8String: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSString

	constructor(args: interop.Args<{}, NSConstantString.Initializers>);
}

export namespace NSConstantString {
	/** The initializer token objects NSConstantString answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; freeWhenDone: boolean; } | { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; } | { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; encoding: number; } | { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; } | { CStringNoCopy: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; freeWhenDone: boolean; } | { characters: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; } | { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; deallocator: (p1: interop.Pointer | interop.Reference<string> | null, p2: number) => void | null; } | { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; freeWhenDone: boolean; } | { coder: NSCoder; } | { contentsOfFile: string; } | { contentsOfFile: string; encoding: number; } | { contentsOfFile: string; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; } | { contentsOfURL: NSURL; } | { contentsOfURL: NSURL; encoding: number; } | { contentsOfURL: NSURL; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; } | { data: NSData; encoding: number; } | { string: string; } | { UTF8String: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; };
}

export function NSCopyHashTableWithZone(table: NSHashTable<any>, zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSHashTable<any>;

export function NSCopyMapTableWithZone(table: NSMapTable<any, any>, zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSMapTable<any, any>;

export function NSCopyMemoryPages(source: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, dest: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, bytes: number): void;

/**
 * @since 2.0
 * @deprecated 6.0
 */
export function NSCopyObject(object: any, extraBytes: number, zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

export interface NSCopying {

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}
export var NSCopying: {

	prototype: NSCopying;
};

export function NSCountHashTable(table: NSHashTable<any>): number;

export var NSCountKeyValueOperator: string;

export function NSCountMapTable(table: NSMapTable<any, any>): number;

export class NSCountedSet<ObjectType> extends NSMutableSet<any> {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ObjectType>(): NSCountedSet<ObjectType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ObjectType>(): NSCountedSet<ObjectType>; // inherited from NSObject

	static set<ObjectType>(): NSCountedSet<ObjectType>; // inherited from NSSet

	static setWithArray<ObjectType>(array: NSArray<any> | any[]): NSCountedSet<ObjectType>; // inherited from NSSet

	static setWithCapacity<ObjectType>(numItems: number): NSCountedSet<ObjectType>; // inherited from NSMutableSet

	static setWithObject<ObjectType>(object: any): NSCountedSet<ObjectType>; // inherited from NSSet

	static setWithObjects<ObjectType>(firstObj: any): NSCountedSet<ObjectType>; // inherited from NSSet

	static setWithObjectsCount<ObjectType>(objects: interop.Reference<any>, cnt: number): NSCountedSet<ObjectType>; // inherited from NSSet

	static setWithSet<ObjectType>(set: NSSet<any>): NSCountedSet<ObjectType>; // inherited from NSSet

	constructor(); // inherited from NSObject

	constructor(o: { array: NSArray<any> | any[]; }); // inherited from NSSet

	constructor(o: { capacity: number; }); // inherited from NSMutableSet

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { objects: any; }); // inherited from NSSet

	constructor(o: { objects: interop.Reference<any> | null; count: number; }); // inherited from NSSet

	constructor(o: { set: NSSet<any>; }); // inherited from NSSet

	constructor(o: { set: NSSet<any>; copyItems: boolean; }); // inherited from NSSet

	constructor(args: interop.Args<{}, NSCountedSet.Initializers<ObjectType>>);

	countForObject(object: any): number;
}

export namespace NSCountedSet {
	/** The initializer token objects NSCountedSet answers to, for [interop.initializer.args]. */
	type Initializers<ObjectType> = Record<string, never> | { array: NSArray<any> | any[]; } | { capacity: number; } | { coder: NSCoder; } | { objects: any; } | { objects: interop.Reference<any> | null; count: number; } | { set: NSSet<any>; } | { set: NSSet<any>; copyItems: boolean; };
}

export function NSCreateHashTable(callBacks: NSHashTableCallBacks, capacity: number): NSHashTable<any>;

export function NSCreateHashTableWithZone(callBacks: NSHashTableCallBacks, capacity: number, zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSHashTable<any>;

export function NSCreateMapTable(keyCallBacks: NSMapTableKeyCallBacks, valueCallBacks: NSMapTableValueCallBacks, capacity: number): NSMapTable<any, any>;

export function NSCreateMapTableWithZone(keyCallBacks: NSMapTableKeyCallBacks, valueCallBacks: NSMapTableValueCallBacks, capacity: number, zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSMapTable<any, any>;

export function NSCreateZone(startSize: number, granularity: number, canFree: boolean): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 2.0
 */
export var NSCurrentLocaleDidChangeNotification: string;

export class NSData extends NSObject implements NSCopying, NSMutableCopying, NSSecureCoding {

	static data(): NSData;

	static dataWithBytesLength(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): NSData;

	static dataWithBytesNoCopyLength(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number): NSData;

	static dataWithBytesNoCopyLengthFreeWhenDone(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number, b: boolean): NSData;

	static dataWithContentsOfFile(path: string): NSData;

	static dataWithContentsOfFileOptionsError(path: string, readOptionsMask: NSDataReadingOptions, error?: interop.Reference<NSError>): NSData;

	/**
	 * @since 2.0
	 * @deprecated 8.0
	 */
	static dataWithContentsOfMappedFile(path: string): any | null;

	static dataWithContentsOfURL(url: NSURL): NSData;

	static dataWithContentsOfURLOptionsError(url: NSURL, readOptionsMask: NSDataReadingOptions, error?: interop.Reference<NSError>): NSData;

	static dataWithData(data: NSData): NSData;

	readonly bytes: interop.Pointer | interop.Reference<any> | null;

	readonly length: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	/**
	 * @since 7.0
	 */
	constructor(o: { base64EncodedData: NSData; options: NSDataBase64DecodingOptions; });

	/**
	 * @since 7.0
	 */
	constructor(o: { base64EncodedString: string; options: NSDataBase64DecodingOptions; });

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	constructor(o: { base64Encoding: string; });

	constructor(o: { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; });

	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; });

	/**
	 * @since 7.0
	 */
	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null; });

	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; freeWhenDone: boolean; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { contentsOfFile: string; });

	constructor(o: { contentsOfFile: string; options: NSDataReadingOptions; });

	/**
	 * @since 2.0
	 * @deprecated 8.0
	 */
	constructor(o: { contentsOfMappedFile: string; });

	constructor(o: { contentsOfURL: NSURL; });

	constructor(o: { contentsOfURL: NSURL; options: NSDataReadingOptions; });

	constructor(o: { data: NSData; });

	constructor(args: interop.Args<{}, NSData.Initializers>);

	/**
	 * @since 7.0
	 */
	base64EncodedDataWithOptions(options: NSDataBase64EncodingOptions): NSData;

	/**
	 * @since 7.0
	 */
	base64EncodedStringWithOptions(options: NSDataBase64EncodingOptions): string;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	base64Encoding(): string;

	/**
	 * @since 13.0
	 */
	compressedDataUsingAlgorithmError(algorithm: NSDataCompressionAlgorithm, error?: interop.Reference<NSError>): this;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 13.0
	 */
	decompressedDataUsingAlgorithmError(algorithm: NSDataCompressionAlgorithm, error?: interop.Reference<NSError>): this;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 7.0
	 */
	enumerateByteRangesUsingBlock(block: (p1: interop.Pointer | interop.Reference<any> | null, p2: NSRange, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 2.0
	 * @deprecated 8.0
	 */
	getBytes(buffer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

	getBytesLength(buffer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number): void;

	getBytesRange(buffer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, range: NSRange): void;

	/**
	 * @since 7.0
	 */
	initWithBase64EncodedDataOptions(base64Data: NSData, options: NSDataBase64DecodingOptions): this;

	/**
	 * @since 7.0
	 */
	initWithBase64EncodedStringOptions(base64String: string, options: NSDataBase64DecodingOptions): this;

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	initWithBase64Encoding(base64String: string): this;

	initWithBytesLength(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): this;

	initWithBytesNoCopyLength(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number): this;

	/**
	 * @since 7.0
	 */
	initWithBytesNoCopyLengthDeallocator(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number, deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null): this;

	initWithBytesNoCopyLengthFreeWhenDone(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number, b: boolean): this;

	initWithCoder(coder: NSCoder): this;

	initWithContentsOfFile(path: string): this;

	initWithContentsOfFileOptionsError(path: string, readOptionsMask: NSDataReadingOptions, error?: interop.Reference<NSError>): this;

	/**
	 * @since 2.0
	 * @deprecated 8.0
	 */
	initWithContentsOfMappedFile(path: string): this;

	initWithContentsOfURL(url: NSURL): this;

	initWithContentsOfURLOptionsError(url: NSURL, readOptionsMask: NSDataReadingOptions, error?: interop.Reference<NSError>): this;

	initWithData(data: NSData): this;

	isEqualToData(other: NSData): boolean;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 4.0
	 */
	rangeOfDataOptionsRange(dataToFind: NSData, mask: NSDataSearchOptions, searchRange: NSRange): NSRange;

	subdataWithRange(range: NSRange): NSData;

	writeToFileAtomically(path: string, useAuxiliaryFile: boolean): boolean;

	writeToFileOptionsError(path: string, writeOptionsMask: NSDataWritingOptions, error?: interop.Reference<NSError>): boolean;

	writeToURLAtomically(url: NSURL, atomically: boolean): boolean;

	writeToURLOptionsError(url: NSURL, writeOptionsMask: NSDataWritingOptions, error?: interop.Reference<NSError>): boolean;
}

export namespace NSData {
	/** The initializer token objects NSData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { base64EncodedData: NSData; options: NSDataBase64DecodingOptions; } | { base64EncodedString: string; options: NSDataBase64DecodingOptions; } | { base64Encoding: string; } | { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; freeWhenDone: boolean; } | { coder: NSCoder; } | { contentsOfFile: string; } | { contentsOfFile: string; options: NSDataReadingOptions; } | { contentsOfMappedFile: string; } | { contentsOfURL: NSURL; } | { contentsOfURL: NSURL; options: NSDataReadingOptions; } | { data: NSData; };
}

/**
 * @since 7.0
 */
export const enum NSDataBase64DecodingOptions {

	IgnoreUnknownCharacters = 1
}

/**
 * @since 7.0
 */
export const enum NSDataBase64EncodingOptions {

	Encoding64CharacterLineLength = 1,

	Encoding76CharacterLineLength = 2,

	EncodingEndLineWithCarriageReturn = 16,

	EncodingEndLineWithLineFeed = 32
}

/**
 * @since 13.0
 */
export const enum NSDataCompressionAlgorithm {

	LZFSE = 0,

	LZ4 = 1,

	LZMA = 2,

	Zlib = 3
}

/**
 * @since 4.0
 */
export class NSDataDetector extends NSRegularExpression {

	static dataDetectorWithTypesError(checkingTypes: number, error?: interop.Reference<NSError>): NSDataDetector | null;

	readonly checkingTypes: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { pattern: string; options: NSRegularExpressionOptions; }); // inherited from NSRegularExpression

	constructor(o: { types: number; });

	constructor(args: interop.Args<{}, NSDataDetector.Initializers>);

	initWithTypesError(checkingTypes: number, error?: interop.Reference<NSError>): this;
}

export namespace NSDataDetector {
	/** The initializer token objects NSDataDetector answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { pattern: string; options: NSRegularExpressionOptions; } | { types: number; };
}

export const enum NSDataReadingOptions {

	DataReadingMappedIfSafe = 1,

	DataReadingUncached = 2,

	DataReadingMappedAlways = 8,

	DataReadingMapped = 1,

	MappedRead = 1,

	UncachedRead = 2
}

/**
 * @since 4.0
 */
export const enum NSDataSearchOptions {

	Backwards = 1,

	Anchored = 2
}

export const enum NSDataWritingOptions {

	DataWritingAtomic = 1,

	DataWritingWithoutOverwriting = 2,

	DataWritingFileProtectionNone = 268435456,

	DataWritingFileProtectionComplete = 536870912,

	DataWritingFileProtectionCompleteUnlessOpen = 805306368,

	DataWritingFileProtectionCompleteUntilFirstUserAuthentication = 1073741824,

	DataWritingFileProtectionCompleteWhenUserInactive = 1342177280,

	DataWritingFileProtectionMask = 4026531840,

	AtomicWrite = 1
}

export class NSDate extends NSObject implements NSCopying, NSSecureCoding {

	static date(): NSDate;

	static dateWithTimeIntervalSince1970(secs: number): NSDate;

	static dateWithTimeIntervalSinceDate(secsToBeAdded: number, date: Date): NSDate;

	static dateWithTimeIntervalSinceNow(secs: number): NSDate;

	static dateWithTimeIntervalSinceReferenceDate(ti: number): NSDate;

	readonly timeIntervalSince1970: number;

	readonly timeIntervalSinceNow: number;

	readonly timeIntervalSinceReferenceDate: number;

	static readonly distantFuture: Date;

	static readonly distantPast: Date;

	/**
	 * @since 13.0
	 */
	static readonly now: Date;

	static readonly timeIntervalSinceReferenceDate: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { SRAbsoluteTime: number; });

	constructor(o: { timeIntervalSince1970: number; });

	constructor(o: { timeInterval: number; sinceDate: Date; });

	constructor(o: { timeIntervalSinceNow: number; });

	constructor(o: { timeIntervalSinceReferenceDate: number; });

	constructor(args: interop.Args<{}, NSDate.Initializers>);

	/**
	 * @since 2.0
	 * @deprecated 4.0
	 */
	addTimeInterval(seconds: number): any;

	compare(other: Date): NSComparisonResult;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 2.0
	 */
	dateByAddingTimeInterval(ti: number): this;

	descriptionWithLocale(locale: any | null): string;

	earlierDate(anotherDate: Date): Date;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTimeIntervalSince1970(secs: number): this;

	initWithTimeIntervalSinceDate(secsToBeAdded: number, date: Date): this;

	initWithTimeIntervalSinceNow(secs: number): this;

	initWithTimeIntervalSinceReferenceDate(ti: number): this;

	isEqualToDate(otherDate: Date): boolean;

	laterDate(anotherDate: Date): Date;

	timeIntervalSinceDate(anotherDate: Date): number;
}

export namespace NSDate {
	/** The initializer token objects NSDate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { SRAbsoluteTime: number; } | { timeIntervalSince1970: number; } | { timeInterval: number; sinceDate: Date; } | { timeIntervalSinceNow: number; } | { timeIntervalSinceReferenceDate: number; };
}

export const NSDateComponentUndefined: number;

export class NSDateComponents extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 4.0
	 */
	calendar: NSCalendar | null;

	/**
	 * @since 4.0
	 */
	readonly date: Date | null;

	day: number;

	/**
	 * @since 18.0
	 */
	dayOfYear: number;

	era: number;

	hour: number;

	/**
	 * @since 6.0
	 */
	leapMonth: boolean;

	minute: number;

	month: number;

	/**
	 * @since 5.0
	 */
	nanosecond: number;

	/**
	 * @since 4.0
	 */
	quarter: number;

	/**
	 * @since 26.0
	 */
	repeatedDay: boolean;

	second: number;

	/**
	 * @since 4.0
	 */
	timeZone: NSTimeZone | null;

	/**
	 * @since 8.0
	 */
	readonly validDate: boolean;

	/**
	 * @since 5.0
	 */
	weekOfMonth: number;

	/**
	 * @since 5.0
	 */
	weekOfYear: number;

	weekday: number;

	weekdayOrdinal: number;

	year: number;

	/**
	 * @since 5.0
	 */
	yearForWeekOfYear: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSDateComponents.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 8.0
	 */
	isValidDateInCalendar(calendar: NSCalendar): boolean;

	/**
	 * @since 8.0
	 */
	setValueForComponent(value: number, unit: NSCalendarUnit): void;

	/**
	 * @since 2.0
	 * @deprecated 7.0
	 */
	setWeek(v: number): void;

	/**
	 * @since 8.0
	 */
	valueForComponent(unit: NSCalendarUnit): number;

	/**
	 * @since 2.0
	 * @deprecated 7.0
	 */
	week(): number;
}

export namespace NSDateComponents {
	/** The initializer token objects NSDateComponents answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class NSDateComponentsFormatter extends NSFormatter {

	static localizedStringFromDateComponentsUnitsStyle(components: NSDateComponents, unitsStyle: NSDateComponentsFormatterUnitsStyle): string | null;

	allowedUnits: NSCalendarUnit;

	allowsFractionalUnits: boolean;

	calendar: NSCalendar | null;

	collapsesLargestUnit: boolean;

	formattingContext: NSFormattingContext;

	includesApproximationPhrase: boolean;

	includesTimeRemainingPhrase: boolean;

	maximumUnitCount: number;

	/**
	 * @since 11.0
	 */
	referenceDate: Date | null;

	unitsStyle: NSDateComponentsFormatterUnitsStyle;

	zeroFormattingBehavior: NSDateComponentsFormatterZeroFormattingBehavior;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSDateComponentsFormatter.Initializers>);

	stringFromDateComponents(components: NSDateComponents): string | null;

	stringFromDateToDate(startDate: Date, endDate: Date): string | null;

	stringFromTimeInterval(ti: number): string | null;
}

export namespace NSDateComponentsFormatter {
	/** The initializer token objects NSDateComponentsFormatter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum NSDateComponentsFormatterUnitsStyle {

	Positional = 0,

	Abbreviated = 1,

	Short = 2,

	Full = 3,

	SpellOut = 4,

	Brief = 5
}

export const enum NSDateComponentsFormatterZeroFormattingBehavior {

	None = 0,

	Default = 1,

	DropLeading = 2,

	DropMiddle = 4,

	DropTrailing = 8,

	DropAll = 14,

	Pad = 65536
}

export class NSDateFormatter extends NSFormatter {

	/**
	 * @since 4.0
	 */
	static dateFormatFromTemplateOptionsLocale(tmplate: string, opts: number, locale: NSLocale | null): string | null;

	/**
	 * @since 4.0
	 */
	static localizedStringFromDateDateStyleTimeStyle(date: Date, dstyle: NSDateFormatterStyle, tstyle: NSDateFormatterStyle): string;

	AMSymbol: string;

	PMSymbol: string;

	calendar: NSCalendar;

	dateFormat: string;

	dateStyle: NSDateFormatterStyle;

	defaultDate: Date | null;

	/**
	 * @since 4.0
	 */
	doesRelativeDateFormatting: boolean;

	eraSymbols: NSArray<string>;

	formatterBehavior: NSDateFormatterBehavior;

	/**
	 * @since 8.0
	 */
	formattingContext: NSFormattingContext;

	generatesCalendarDates: boolean;

	/**
	 * @since 2.0
	 */
	gregorianStartDate: Date | null;

	lenient: boolean;

	locale: NSLocale;

	/**
	 * @since 2.0
	 */
	longEraSymbols: NSArray<string>;

	monthSymbols: NSArray<string>;

	/**
	 * @since 2.0
	 */
	quarterSymbols: NSArray<string>;

	shortMonthSymbols: NSArray<string>;

	/**
	 * @since 2.0
	 */
	shortQuarterSymbols: NSArray<string>;

	/**
	 * @since 2.0
	 */
	shortStandaloneMonthSymbols: NSArray<string>;

	/**
	 * @since 2.0
	 */
	shortStandaloneQuarterSymbols: NSArray<string>;

	/**
	 * @since 2.0
	 */
	shortStandaloneWeekdaySymbols: NSArray<string>;

	shortWeekdaySymbols: NSArray<string>;

	/**
	 * @since 2.0
	 */
	standaloneMonthSymbols: NSArray<string>;

	/**
	 * @since 2.0
	 */
	standaloneQuarterSymbols: NSArray<string>;

	/**
	 * @since 2.0
	 */
	standaloneWeekdaySymbols: NSArray<string>;

	timeStyle: NSDateFormatterStyle;

	timeZone: NSTimeZone;

	twoDigitStartDate: Date | null;

	/**
	 * @since 2.0
	 */
	veryShortMonthSymbols: NSArray<string>;

	/**
	 * @since 2.0
	 */
	veryShortStandaloneMonthSymbols: NSArray<string>;

	/**
	 * @since 2.0
	 */
	veryShortStandaloneWeekdaySymbols: NSArray<string>;

	/**
	 * @since 2.0
	 */
	veryShortWeekdaySymbols: NSArray<string>;

	weekdaySymbols: NSArray<string>;

	static defaultFormatterBehavior: NSDateFormatterBehavior;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSDateFormatter.Initializers>);

	dateFromString(string: string): Date | null;

	getObjectValueForStringRangeError(obj: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView | null, string: string, rangep: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 8.0
	 */
	setLocalizedDateFormatFromTemplate(dateFormatTemplate: string): void;

	stringFromDate(date: Date): string;
}

export namespace NSDateFormatter {
	/** The initializer token objects NSDateFormatter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum NSDateFormatterBehavior {

	BehaviorDefault = 0,

	Behavior10_4 = 1040
}

export const enum NSDateFormatterStyle {

	NoStyle = 0,

	ShortStyle = 1,

	MediumStyle = 2,

	LongStyle = 3,

	FullStyle = 4
}

/**
 * @since 10.0
 */
export class NSDateInterval extends NSObject implements NSCopying, NSSecureCoding {

	readonly duration: number;

	readonly endDate: Date;

	readonly startDate: Date;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { startDate: Date; duration: number; });

	constructor(o: { startDate: Date; endDate: Date; });

	constructor(args: interop.Args<{}, NSDateInterval.Initializers>);

	compare(dateInterval: NSDateInterval): NSComparisonResult;

	containsDate(date: Date): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithStartDateDuration(startDate: Date, duration: number): this;

	initWithStartDateEndDate(startDate: Date, endDate: Date): this;

	intersectionWithDateInterval(dateInterval: NSDateInterval): NSDateInterval | null;

	intersectsDateInterval(dateInterval: NSDateInterval): boolean;

	isEqualToDateInterval(dateInterval: NSDateInterval): boolean;
}

export namespace NSDateInterval {
	/** The initializer token objects NSDateInterval answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { startDate: Date; duration: number; } | { startDate: Date; endDate: Date; };
}

/**
 * @since 8.0
 */
export class NSDateIntervalFormatter extends NSFormatter {

	calendar: NSCalendar;

	dateStyle: NSDateIntervalFormatterStyle;

	dateTemplate: string;

	locale: NSLocale;

	timeStyle: NSDateIntervalFormatterStyle;

	timeZone: NSTimeZone;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSDateIntervalFormatter.Initializers>);

	/**
	 * @since 10.0
	 */
	stringFromDateInterval(dateInterval: NSDateInterval): string | null;

	stringFromDateToDate(fromDate: Date, toDate: Date): string;
}

export namespace NSDateIntervalFormatter {
	/** The initializer token objects NSDateIntervalFormatter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export const enum NSDateIntervalFormatterStyle {

	NoStyle = 0,

	ShortStyle = 1,

	MediumStyle = 2,

	LongStyle = 3,

	FullStyle = 4
}

export function NSDeallocateMemoryPages(ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, bytes: number): void;

export function NSDeallocateObject(object: any): void;

/**
 * @since 2.0
 */
export var NSDebugDescriptionErrorKey: string;

export interface NSDecimal {
	_exponent: number;
	_length: number;
	_isNegative: number;
	_isCompact: number;
	_reserved: number;
	_mantissa: interop.Reference<number>;
}
export var NSDecimal: interop.StructType<NSDecimal>;

export function NSDecimalAdd(result: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, leftOperand: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, rightOperand: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, roundingMode: NSRoundingMode): NSCalculationError;

export function NSDecimalCompact(number: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView): void;

export function NSDecimalCompare(leftOperand: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, rightOperand: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView): NSComparisonResult;

export function NSDecimalCopy(destination: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, source: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView): void;

export function NSDecimalDivide(result: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, leftOperand: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, rightOperand: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, roundingMode: NSRoundingMode): NSCalculationError;

export function NSDecimalMultiply(result: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, leftOperand: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, rightOperand: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, roundingMode: NSRoundingMode): NSCalculationError;

export function NSDecimalMultiplyByPowerOf10(result: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, number: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, power: number, roundingMode: NSRoundingMode): NSCalculationError;

export function NSDecimalNormalize(number1: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, number2: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, roundingMode: NSRoundingMode): NSCalculationError;

export class NSDecimalNumber extends NSNumber {

	static decimalNumberWithDecimal(dcm: NSDecimal): NSDecimalNumber;

	static decimalNumberWithMantissaExponentIsNegative(mantissa: number, exponent: number, flag: boolean): NSDecimalNumber;

	static decimalNumberWithString(numberValue: string | null): NSDecimalNumber;

	static decimalNumberWithStringLocale(numberValue: string | null, locale: any | null): NSDecimalNumber;

	static defaultBehavior: NSDecimalNumberBehaviors;

	static readonly maximumDecimalNumber: NSDecimalNumber;

	static readonly minimumDecimalNumber: NSDecimalNumber;

	static readonly notANumber: NSDecimalNumber;

	static readonly one: NSDecimalNumber;

	static readonly zero: NSDecimalNumber;

	constructor(); // inherited from NSObject

	constructor(o: { bool: boolean; }); // inherited from NSNumber

	constructor(o: { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; objCType: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSValue

	constructor(o: { char: number; }); // inherited from NSNumber

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { decimal: NSDecimal; });

	constructor(o: { double: number; }); // inherited from NSNumber

	constructor(o: { float: number; }); // inherited from NSNumber

	constructor(o: { int: number; }); // inherited from NSNumber

	/**
	 * @since 2.0
	 */
	constructor(o: { integer: number; }); // inherited from NSNumber

	constructor(o: { long: number; }); // inherited from NSNumber

	constructor(o: { longLong: number; }); // inherited from NSNumber

	constructor(o: { mantissa: number; exponent: number; isNegative: boolean; });

	constructor(o: { short: number; }); // inherited from NSNumber

	constructor(o: { string: string | null; });

	constructor(o: { string: string | null; locale: any | null; });

	constructor(o: { unsignedChar: number; }); // inherited from NSNumber

	constructor(o: { unsignedInt: number; }); // inherited from NSNumber

	/**
	 * @since 2.0
	 */
	constructor(o: { unsignedInteger: number; }); // inherited from NSNumber

	constructor(o: { unsignedLong: number; }); // inherited from NSNumber

	constructor(o: { unsignedLongLong: number; }); // inherited from NSNumber

	constructor(o: { unsignedShort: number; }); // inherited from NSNumber

	constructor(args: interop.Args<{}, NSDecimalNumber.Initializers>);

	decimalNumberByAdding(decimalNumber: NSDecimalNumber): NSDecimalNumber;

	decimalNumberByAddingWithBehavior(decimalNumber: NSDecimalNumber, behavior: NSDecimalNumberBehaviors | null): NSDecimalNumber;

	decimalNumberByDividingBy(decimalNumber: NSDecimalNumber): NSDecimalNumber;

	decimalNumberByDividingByWithBehavior(decimalNumber: NSDecimalNumber, behavior: NSDecimalNumberBehaviors | null): NSDecimalNumber;

	decimalNumberByMultiplyingBy(decimalNumber: NSDecimalNumber): NSDecimalNumber;

	decimalNumberByMultiplyingByPowerOf10(power: number): NSDecimalNumber;

	decimalNumberByMultiplyingByPowerOf10WithBehavior(power: number, behavior: NSDecimalNumberBehaviors | null): NSDecimalNumber;

	decimalNumberByMultiplyingByWithBehavior(decimalNumber: NSDecimalNumber, behavior: NSDecimalNumberBehaviors | null): NSDecimalNumber;

	decimalNumberByRaisingToPower(power: number): NSDecimalNumber;

	decimalNumberByRaisingToPowerWithBehavior(power: number, behavior: NSDecimalNumberBehaviors | null): NSDecimalNumber;

	decimalNumberByRoundingAccordingToBehavior(behavior: NSDecimalNumberBehaviors | null): NSDecimalNumber;

	decimalNumberBySubtracting(decimalNumber: NSDecimalNumber): NSDecimalNumber;

	decimalNumberBySubtractingWithBehavior(decimalNumber: NSDecimalNumber, behavior: NSDecimalNumberBehaviors | null): NSDecimalNumber;

	initWithDecimal(dcm: NSDecimal): this;

	initWithMantissaExponentIsNegative(mantissa: number, exponent: number, flag: boolean): this;

	initWithString(numberValue: string | null): this;

	initWithStringLocale(numberValue: string | null, locale: any | null): this;
}

export namespace NSDecimalNumber {
	/** The initializer token objects NSDecimalNumber answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bool: boolean; } | { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; objCType: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; } | { char: number; } | { coder: NSCoder; } | { decimal: NSDecimal; } | { double: number; } | { float: number; } | { int: number; } | { integer: number; } | { long: number; } | { longLong: number; } | { mantissa: number; exponent: number; isNegative: boolean; } | { short: number; } | { string: string | null; } | { string: string | null; locale: any | null; } | { unsignedChar: number; } | { unsignedInt: number; } | { unsignedInteger: number; } | { unsignedLong: number; } | { unsignedLongLong: number; } | { unsignedShort: number; };
}

export interface NSDecimalNumberBehaviors {

	exceptionDuringOperationErrorLeftOperandRightOperand(operation: string, error: NSCalculationError, leftOperand: NSDecimalNumber, rightOperand: NSDecimalNumber | null): NSDecimalNumber | null;

	roundingMode(): NSRoundingMode;

	scale(): number;
}
export var NSDecimalNumberBehaviors: {

	prototype: NSDecimalNumberBehaviors;
};

export var NSDecimalNumberDivideByZeroException: string;

export var NSDecimalNumberExactnessException: string;

export class NSDecimalNumberHandler extends NSObject implements NSCoding, NSDecimalNumberBehaviors {

	static decimalNumberHandlerWithRoundingModeScaleRaiseOnExactnessRaiseOnOverflowRaiseOnUnderflowRaiseOnDivideByZero(roundingMode: NSRoundingMode, scale: number, exact: boolean, overflow: boolean, underflow: boolean, divideByZero: boolean): NSDecimalNumberHandler;

	static readonly defaultDecimalNumberHandler: NSDecimalNumberHandler;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { roundingMode: NSRoundingMode; scale: number; raiseOnExactness: boolean; raiseOnOverflow: boolean; raiseOnUnderflow: boolean; raiseOnDivideByZero: boolean; });

	constructor(args: interop.Args<{}, NSDecimalNumberHandler.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	exceptionDuringOperationErrorLeftOperandRightOperand(operation: string, error: NSCalculationError, leftOperand: NSDecimalNumber, rightOperand: NSDecimalNumber | null): NSDecimalNumber | null;

	initWithCoder(coder: NSCoder): this;

	initWithRoundingModeScaleRaiseOnExactnessRaiseOnOverflowRaiseOnUnderflowRaiseOnDivideByZero(roundingMode: NSRoundingMode, scale: number, exact: boolean, overflow: boolean, underflow: boolean, divideByZero: boolean): this;

	roundingMode(): NSRoundingMode;

	scale(): number;
}

export namespace NSDecimalNumberHandler {
	/** The initializer token objects NSDecimalNumberHandler answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { roundingMode: NSRoundingMode; scale: number; raiseOnExactness: boolean; raiseOnOverflow: boolean; raiseOnUnderflow: boolean; raiseOnDivideByZero: boolean; };
}

export var NSDecimalNumberOverflowException: string;

export var NSDecimalNumberUnderflowException: string;

export function NSDecimalPower(result: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, number: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, power: number, roundingMode: NSRoundingMode): NSCalculationError;

export function NSDecimalRound(result: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, number: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, scale: number, roundingMode: NSRoundingMode): void;

export function NSDecimalString(dcm: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, locale: any | null): string;

export function NSDecimalSubtract(result: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, leftOperand: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, rightOperand: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView, roundingMode: NSRoundingMode): NSCalculationError;

/**
 * @since 9.0
 */
export const enum NSDecodingFailurePolicy {

	RaiseException = 0,

	SetErrorAndReturn = 1
}

export const NSDecompressionFailedError: number;

export function NSDecrementExtraRefCountWasZero(object: any): boolean;

export function NSDefaultMallocZone(): interop.Pointer | interop.Reference<any> | null;

export var NSDefaultRunLoopMode: string;

export var NSDestinationInvalidException: string;

export class NSDictionary<KeyType, ObjectType> extends NSObject implements NSCopying, NSFastEnumeration, NSFastEnumeration, NSMutableCopying, NSSecureCoding {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<KeyType, ObjectType>(): NSDictionary<KeyType, ObjectType>; // inherited from NSObject

	static dictionary<KeyType, ObjectType>(): NSDictionary<KeyType, ObjectType>;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	static dictionaryWithContentsOfFile<KeyType, ObjectType>(path: string): NSDictionary<any, any> | null;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	static dictionaryWithContentsOfURL<KeyType, ObjectType>(url: NSURL): NSDictionary<any, any> | null;

	/**
	 * @since 11.0
	 */
	static dictionaryWithContentsOfURLError<KeyType, ObjectType>(url: NSURL, error?: interop.Reference<NSError>): NSDictionary<string, any> | null;

	static dictionaryWithDictionary<KeyType, ObjectType>(dict: NSDictionary<any, any>): NSDictionary<KeyType, ObjectType>;

	static dictionaryWithObjectForKey<KeyType, ObjectType>(object: any, key: any): NSDictionary<KeyType, ObjectType>;

	static dictionaryWithObjectsAndKeys<KeyType, ObjectType>(firstObject: any): NSDictionary<KeyType, ObjectType>;

	static dictionaryWithObjectsForKeys<KeyType, ObjectType>(objects: NSArray<any> | any[], keys: NSArray<any> | any[]): NSDictionary<KeyType, ObjectType>;

	static dictionaryWithObjectsForKeysCount<KeyType, ObjectType>(objects: interop.Reference<any> | null, keys: interop.Reference<any> | null, cnt: number): NSDictionary<KeyType, ObjectType>;

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<KeyType, ObjectType>(): NSDictionary<KeyType, ObjectType>; // inherited from NSObject

	/**
	 * @since 6.0
	 */
	static sharedKeySetForKeys(keys: NSArray<any> | any[]): any;

	readonly allKeys: NSArray<any>;

	readonly allValues: NSArray<any>;

	readonly count: number;

	readonly descriptionInStringsFileFormat: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	constructor(o: { contentsOfFile: string; });

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	constructor(o: { contentsOfURL: NSURL; });

	constructor(o: { dictionary: NSDictionary<any, any>; });

	constructor(o: { dictionary: NSDictionary<any, any>; copyItems: boolean; });

	constructor(o: { objectsAndKeys: any; });

	constructor(o: { objects: NSArray<any> | any[]; forKeys: NSArray<any> | any[]; });

	constructor(o: { objects: interop.Reference<any> | null; forKeys: interop.Reference<any> | null; count: number; });

	constructor(args: interop.Args<{}, NSDictionary.Initializers<KeyType, ObjectType>>);

	allKeysForObject(anObject: any): NSArray<any>;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	descriptionWithLocale(locale: any | null): string;

	descriptionWithLocaleIndent(locale: any | null, level: number): string;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 4.0
	 */
	enumerateKeysAndObjectsUsingBlock(block: (p1: any, p2: any, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 4.0
	 */
	enumerateKeysAndObjectsWithOptionsUsingBlock(opts: NSEnumerationOptions, block: (p1: any, p2: any, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	fileCreationDate(): Date | null;

	fileExtensionHidden(): boolean;

	fileGroupOwnerAccountID(): number | null;

	fileGroupOwnerAccountName(): string | null;

	fileHFSCreatorCode(): number;

	fileHFSTypeCode(): number;

	fileIsAppendOnly(): boolean;

	fileIsImmutable(): boolean;

	fileModificationDate(): Date | null;

	fileOwnerAccountID(): number | null;

	fileOwnerAccountName(): string | null;

	filePosixPermissions(): number;

	fileSize(): number;

	fileSystemFileNumber(): number;

	fileSystemNumber(): number;

	fileType(): string | null;

	/**
	 * @since 2.0
	 * @deprecated 11.0
	 */
	getObjectsAndKeys(objects: interop.Reference<any> | null, keys: interop.Reference<any> | null): void;

	/**
	 * @since 5.0
	 */
	getObjectsAndKeysCount(objects: interop.Reference<any> | null, keys: interop.Reference<any> | null, count: number): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	initWithContentsOfFile(path: string): this;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	initWithContentsOfURL(url: NSURL): this;

	/**
	 * @since 11.0
	 */
	initWithContentsOfURLError(url: NSURL, error?: interop.Reference<NSError>): this;

	initWithDictionary(otherDictionary: NSDictionary<any, any>): this;

	initWithDictionaryCopyItems(otherDictionary: NSDictionary<any, any>, flag: boolean): this;

	initWithObjectsAndKeys(firstObject: any): this;

	initWithObjectsForKeys(objects: NSArray<any> | any[], keys: NSArray<any> | any[]): this;

	initWithObjectsForKeysCount(objects: interop.Reference<any> | null, keys: interop.Reference<any> | null, cnt: number): this;

	isEqualToDictionary(otherDictionary: NSDictionary<any, any>): boolean;

	keyEnumerator(): NSEnumerator<any>;

	/**
	 * @since 4.0
	 */
	keysOfEntriesPassingTest(predicate: (p1: any, p2: any, p3: interop.Pointer | interop.Reference<boolean> | null) => boolean): NSSet<any>;

	/**
	 * @since 4.0
	 */
	keysOfEntriesWithOptionsPassingTest(opts: NSEnumerationOptions, predicate: (p1: any, p2: any, p3: interop.Pointer | interop.Reference<boolean> | null) => boolean): NSSet<any>;

	/**
	 * @since 4.0
	 */
	keysSortedByValueUsingComparator(cmptr: (p1: any, p2: any) => NSComparisonResult): NSArray<any>;

	keysSortedByValueUsingSelector(comparator: string): NSArray<any>;

	/**
	 * @since 4.0
	 */
	keysSortedByValueWithOptionsUsingComparator(opts: NSSortOptions, cmptr: (p1: any, p2: any) => NSComparisonResult): NSArray<any>;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	objectEnumerator(): NSEnumerator<any>;

	objectForKey(aKey: any): any | null;

	/**
	 * @since 6.0
	 */
	objectForKeyedSubscript(key: any): any | null;

	objectsForKeysNotFoundMarker(keys: NSArray<any> | any[], marker: any): NSArray<any>;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	writeToFileAtomically(path: string, useAuxiliaryFile: boolean): boolean;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	writeToURLAtomically(url: NSURL, atomically: boolean): boolean;

	/**
	 * @since 11.0
	 */
	writeToURLError(url: NSURL, error?: interop.Reference<NSError>): boolean;
}

export namespace NSDictionary {
	/** The initializer token objects NSDictionary answers to, for [interop.initializer.args]. */
	type Initializers<KeyType, ObjectType> = Record<string, never> | { coder: NSCoder; } | { contentsOfFile: string; } | { contentsOfURL: NSURL; } | { dictionary: NSDictionary<any, any>; } | { dictionary: NSDictionary<any, any>; copyItems: boolean; } | { objectsAndKeys: any; } | { objects: NSArray<any> | any[]; forKeys: NSArray<any> | any[]; } | { objects: interop.Reference<any> | null; forKeys: interop.Reference<any> | null; count: number; };
}

/**
 * @since 2.0
 * @deprecated 26.0
 */
export var NSDidBecomeSingleThreadedNotification: string;

/**
 * @since 10.0
 */
export class NSDimension extends NSUnit implements NSSecureCoding {

	static baseUnit(): NSDimension;

	readonly converter: NSUnitConverter;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; });

	constructor(args: interop.Args<{}, NSDimension.Initializers>);

	initWithSymbolConverter(symbol: string, converter: NSUnitConverter): this;
}

export namespace NSDimension {
	/** The initializer token objects NSDimension answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 4.0
 */
export const enum NSDirectoryEnumerationOptions {

	SkipsSubdirectoryDescendants = 1,

	SkipsPackageDescendants = 2,

	SkipsHiddenFiles = 4,

	IncludesDirectoriesPostOrder = 8,

	ProducesRelativePathURLs = 16
}

export class NSDirectoryEnumerator<ObjectType> extends NSEnumerator<any> {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ObjectType>(): NSDirectoryEnumerator<ObjectType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ObjectType>(): NSDirectoryEnumerator<ObjectType>; // inherited from NSObject

	readonly directoryAttributes: NSDictionary<string, any> | null;

	readonly fileAttributes: NSDictionary<string, any> | null;

	/**
	 * @since 13.0
	 */
	readonly isEnumeratingDirectoryPostOrder: boolean;

	/**
	 * @since 4.0
	 */
	readonly level: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSDirectoryEnumerator.Initializers<ObjectType>>);

	/**
	 * @since 4.0
	 */
	skipDescendants(): void;

	skipDescendents(): void;
}

export namespace NSDirectoryEnumerator {
	/** The initializer token objects NSDirectoryEnumerator answers to, for [interop.initializer.args]. */
	type Initializers<ObjectType> = Record<string, never>;
}

export interface NSDiscardableContent {

	beginContentAccess(): boolean;

	discardContentIfPossible(): void;

	endContentAccess(): void;

	isContentDiscarded(): boolean;
}
export var NSDiscardableContent: {

	prototype: NSDiscardableContent;
};

export var NSDistinctUnionOfArraysKeyValueOperator: string;

export var NSDistinctUnionOfObjectsKeyValueOperator: string;

export var NSDistinctUnionOfSetsKeyValueOperator: string;

export function NSEndHashTableEnumeration(enumerator: interop.Pointer | interop.Reference<NSHashEnumerator> | ArrayBufferLike | ArrayBufferView): void;

export function NSEndMapTableEnumeration(enumerator: interop.Pointer | interop.Reference<NSMapEnumerator> | ArrayBufferLike | ArrayBufferView): void;

/**
 * @since 8.0
 */
export class NSEnergyFormatter extends NSFormatter {

	forFoodEnergyUse: boolean;

	numberFormatter: NSNumberFormatter;

	unitStyle: NSFormattingUnitStyle;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSEnergyFormatter.Initializers>);

	stringFromJoules(numberInJoules: number): string;

	stringFromValueUnit(value: number, unit: NSEnergyFormatterUnit): string;

	unitStringFromJoulesUsedUnit(numberInJoules: number, unitp: interop.Pointer | interop.Reference<NSEnergyFormatterUnit> | ArrayBufferLike | ArrayBufferView | null): string;

	unitStringFromValueUnit(value: number, unit: NSEnergyFormatterUnit): string;
}

export namespace NSEnergyFormatter {
	/** The initializer token objects NSEnergyFormatter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export const enum NSEnergyFormatterUnit {

	Joule = 11,

	Kilojoule = 14,

	Calorie = 1793,

	Kilocalorie = 1794
}

export function NSEnumerateHashTable(table: NSHashTable<any>): NSHashEnumerator;

export function NSEnumerateMapTable(table: NSMapTable<any, any>): NSMapEnumerator;

export const enum NSEnumerationOptions {

	Concurrent = 1,

	Reverse = 2
}

export class NSEnumerator<ObjectType> extends NSObject implements NSFastEnumeration {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ObjectType>(): NSEnumerator<ObjectType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ObjectType>(): NSEnumerator<ObjectType>; // inherited from NSObject

	readonly allObjects: NSArray<any>;
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSEnumerator.Initializers<ObjectType>>);

	nextObject(): any | null;
}

export namespace NSEnumerator {
	/** The initializer token objects NSEnumerator answers to, for [interop.initializer.args]. */
	type Initializers<ObjectType> = Record<string, never>;
}

export class NSError extends NSObject implements NSCopying, NSSecureCoding {

	static errorWithDomainCodeUserInfo(domain: string, code: number, dict: NSDictionary<string, any> | null): NSError;

	/**
	 * @since 9.0
	 */
	static setUserInfoValueProviderForDomainProvider(errorDomain: string, provider: (p1: NSError, p2: string) => any | null | null): void;

	/**
	 * @since 9.0
	 */
	static userInfoValueProviderForDomain(errorDomain: string): (p1: NSError, p2: string) => any | null | null;

	readonly code: number;

	readonly domain: string;

	readonly helpAnchor: string | null;

	readonly localizedDescription: string;

	readonly localizedFailureReason: string | null;

	readonly localizedRecoveryOptions: NSArray<string> | null;

	readonly localizedRecoverySuggestion: string | null;

	readonly recoveryAttempter: any | null;

	/**
	 * @since 14.5
	 */
	readonly underlyingErrors: NSArray<NSError>;

	readonly userInfo: NSDictionary<string, any>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { domain: string; code: number; userInfo: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, NSError.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithDomainCodeUserInfo(domain: string, code: number, dict: NSDictionary<string, any> | null): this;
}

export namespace NSError {
	/** The initializer token objects NSError answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { domain: string; code: number; userInfo: NSDictionary<string, any> | null; };
}

/**
 * @since 2.0
 * @deprecated 4.0
 */
export var NSErrorFailingURLStringKey: string;

export class NSException extends NSObject implements NSCopying, NSSecureCoding {

	static exceptionWithNameReasonUserInfo(name: string, reason: string | null, userInfo: NSDictionary<any, any> | null): NSException;

	/**
	 * @since 2.0
	 */
	readonly callStackReturnAddresses: NSArray<number>;

	/**
	 * @since 4.0
	 */
	readonly callStackSymbols: NSArray<string>;

	readonly name: string;

	readonly reason: string | null;

	readonly userInfo: NSDictionary<any, any> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { name: string; reason: string | null; userInfo: NSDictionary<any, any> | null; });

	constructor(args: interop.Args<{}, NSException.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithNameReasonUserInfo(aName: string, aReason: string | null, aUserInfo: NSDictionary<any, any> | null): this;

	raise(): void;
}

export namespace NSException {
	/** The initializer token objects NSException answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { name: string; reason: string | null; userInfo: NSDictionary<any, any> | null; };
}

export const NSExecutableArchitectureMismatchError: number;

export const NSExecutableErrorMaximum: number;

export const NSExecutableErrorMinimum: number;

export const NSExecutableLinkError: number;

export const NSExecutableLoadError: number;

export const NSExecutableNotLoadableError: number;

export const NSExecutableRuntimeMismatchError: number;

/**
 * @since 3.0
 */
export class NSExpression extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 3.0
	 */
	static expressionForAggregate(subexpressions: NSArray<NSExpression> | NSExpression[]): NSExpression;

	/**
	 * @since 7.0
	 */
	static expressionForAnyKey(): NSExpression;

	/**
	 * @since 4.0
	 */
	static expressionForBlockArguments(block: (p1: any | null, p2: NSArray<NSExpression>, p3: NSMutableDictionary<any, any> | null) => any, _arguments: NSArray<NSExpression> | NSExpression[] | null): NSExpression;

	/**
	 * @since 9.0
	 */
	static expressionForConditionalTrueExpressionFalseExpression(predicate: NSPredicate, trueExpression: NSExpression, falseExpression: NSExpression): NSExpression;

	static expressionForConstantValue(obj: any | null): NSExpression;

	static expressionForEvaluatedObject(): NSExpression;

	static expressionForFunctionArguments(name: string, parameters: NSArray<any> | any[]): NSExpression;

	/**
	 * @since 3.0
	 */
	static expressionForFunctionSelectorNameArguments(target: NSExpression, name: string, parameters: NSArray<any> | any[] | null): NSExpression;

	/**
	 * @since 3.0
	 */
	static expressionForIntersectSetWith(left: NSExpression, right: NSExpression): NSExpression;

	static expressionForKeyPath(keyPath: string): NSExpression;

	/**
	 * @since 3.0
	 */
	static expressionForMinusSetWith(left: NSExpression, right: NSExpression): NSExpression;

	/**
	 * @since 3.0
	 */
	static expressionForSubqueryUsingIteratorVariablePredicate(expression: NSExpression, variable: string, predicate: NSPredicate): NSExpression;

	/**
	 * @since 3.0
	 */
	static expressionForUnionSetWith(left: NSExpression, right: NSExpression): NSExpression;

	static expressionForVariable(string: string): NSExpression;

	/**
	 * @since 4.0
	 */
	static expressionWithFormatArgumentArray(expressionFormat: string, _arguments: NSArray<any> | any[]): NSExpression;

	readonly arguments: NSArray<NSExpression> | null;

	/**
	 * @since 3.0
	 */
	readonly collection: any;

	readonly constantValue: any | null;

	/**
	 * @since 4.0
	 */
	readonly expressionBlock: (p1: any | null, p2: NSArray<NSExpression>, p3: NSMutableDictionary<any, any> | null) => any;

	readonly expressionType: NSExpressionType;

	/**
	 * @since 9.0
	 */
	readonly falseExpression: NSExpression;

	readonly function: string;

	readonly keyPath: string;

	/**
	 * @since 3.0
	 */
	readonly leftExpression: NSExpression;

	readonly operand: NSExpression;

	/**
	 * @since 3.0
	 */
	readonly predicate: NSPredicate;

	/**
	 * @since 3.0
	 */
	readonly rightExpression: NSExpression;

	/**
	 * @since 9.0
	 */
	readonly trueExpression: NSExpression;

	readonly variable: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { expressionType: NSExpressionType; });

	constructor(args: interop.Args<{}, NSExpression.Initializers>);

	/**
	 * @since 7.0
	 */
	allowEvaluation(): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	expressionValueWithObjectContext(object: any | null, context: NSMutableDictionary<any, any> | null): any | null;

	initWithCoder(coder: NSCoder): this;

	initWithExpressionType(type: NSExpressionType): this;
}

export namespace NSExpression {
	/** The initializer token objects NSExpression answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { expressionType: NSExpressionType; };
}

export const enum NSExpressionType {

	ConstantValueExpressionType = 0,

	EvaluatedObjectExpressionType = 1,

	VariableExpressionType = 2,

	KeyPathExpressionType = 3,

	FunctionExpressionType = 4,

	UnionSetExpressionType = 5,

	IntersectSetExpressionType = 6,

	MinusSetExpressionType = 7,

	SubqueryExpressionType = 13,

	AggregateExpressionType = 14,

	AnyKeyExpressionType = 15,

	BlockExpressionType = 19,

	ConditionalExpressionType = 20
}

/**
 * @since 8.0
 */
export class NSExtensionContext extends NSObject {

	readonly inputItems: NSArray<any>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSExtensionContext.Initializers>);

	cancelRequestWithError(error: NSError): void;

	completeRequestReturningItemsCompletionHandler(items: NSArray<any> | any[] | null, completionHandler: (p1: boolean) => void | null): void;

	openURLCompletionHandler(URL: NSURL, completionHandler: (p1: boolean) => void | null): void;
}

export namespace NSExtensionContext {
	/** The initializer token objects NSExtensionContext answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.2
 */
export var NSExtensionHostDidBecomeActiveNotification: string;

/**
 * @since 8.2
 */
export var NSExtensionHostDidEnterBackgroundNotification: string;

/**
 * @since 8.2
 */
export var NSExtensionHostWillEnterForegroundNotification: string;

/**
 * @since 8.2
 */
export var NSExtensionHostWillResignActiveNotification: string;

/**
 * @since 8.0
 */
export class NSExtensionItem extends NSObject implements NSCopying, NSSecureCoding {

	attachments: NSArray<NSItemProvider> | null;

	attributedContentText: NSAttributedString | null;

	attributedTitle: NSAttributedString | null;

	userInfo: NSDictionary<any, any> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSExtensionItem.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NSExtensionItem {
	/** The initializer token objects NSExtensionItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export var NSExtensionItemAttachmentsKey: string;

/**
 * @since 8.0
 */
export var NSExtensionItemAttributedContentTextKey: string;

/**
 * @since 8.0
 */
export var NSExtensionItemAttributedTitleKey: string;

/**
 * @since 8.0
 */
export var NSExtensionItemsAndErrorsKey: string;

/**
 * @since 8.0
 */
export var NSExtensionJavaScriptFinalizeArgumentKey: string;

/**
 * @since 8.0
 */
export var NSExtensionJavaScriptPreprocessingResultsKey: string;

export interface NSExtensionRequestHandling extends NSObjectProtocol {

	beginRequestWithExtensionContext(context: NSExtensionContext): void;
}
export var NSExtensionRequestHandling: {

	prototype: NSExtensionRequestHandling;
};

export function NSExtraRefCount(object: any): number;

export interface NSFastEnumeration {
}
export var NSFastEnumeration: {

	prototype: NSFastEnumeration;
};

export interface NSFastEnumerationState {
	state: number;
	itemsPtr: interop.Pointer | interop.Reference<any | null> | null;
	mutationsPtr: interop.Pointer | interop.Reference<number> | null;
	extra: interop.Reference<number>;
}
export var NSFastEnumerationState: interop.StructType<NSFastEnumerationState>;

export const NSFeatureUnsupportedError: number;

/**
 * @since 8.0
 */
export class NSFileAccessIntent extends NSObject {

	static readingIntentWithURLOptions(url: NSURL, options: NSFileCoordinatorReadingOptions): NSFileAccessIntent;

	static writingIntentWithURLOptions(url: NSURL, options: NSFileCoordinatorWritingOptions): NSFileAccessIntent;

	readonly URL: NSURL;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSFileAccessIntent.Initializers>);
}

export namespace NSFileAccessIntent {
	/** The initializer token objects NSFileAccessIntent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export var NSFileAppendOnly: string;

export var NSFileBusy: string;

/**
 * @since 5.0
 */
export class NSFileCoordinator extends NSObject {

	static addFilePresenter(filePresenter: NSFilePresenter): void;

	static removeFilePresenter(filePresenter: NSFilePresenter): void;

	/**
	 * @since 5.0
	 */
	purposeIdentifier: string;

	static readonly filePresenters: NSArray<NSFilePresenter>;

	constructor(); // inherited from NSObject

	constructor(o: { filePresenter: NSFilePresenter | null; });

	constructor(args: interop.Args<{}, NSFileCoordinator.Initializers>);

	cancel(): void;

	/**
	 * @since 8.0
	 */
	coordinateAccessWithIntentsQueueByAccessor(intents: NSArray<NSFileAccessIntent> | NSFileAccessIntent[], queue: NSOperationQueue, accessor: (p1: NSError | null) => void): void;

	coordinateReadingItemAtURLOptionsErrorByAccessor(url: NSURL, options: NSFileCoordinatorReadingOptions, outError: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null, reader: (p1: NSURL) => void): void;

	coordinateReadingItemAtURLOptionsWritingItemAtURLOptionsErrorByAccessor(readingURL: NSURL, readingOptions: NSFileCoordinatorReadingOptions, writingURL: NSURL, writingOptions: NSFileCoordinatorWritingOptions, outError: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null, readerWriter: (p1: NSURL, p2: NSURL) => void): void;

	coordinateWritingItemAtURLOptionsErrorByAccessor(url: NSURL, options: NSFileCoordinatorWritingOptions, outError: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null, writer: (p1: NSURL) => void): void;

	coordinateWritingItemAtURLOptionsWritingItemAtURLOptionsErrorByAccessor(url1: NSURL, options1: NSFileCoordinatorWritingOptions, url2: NSURL, options2: NSFileCoordinatorWritingOptions, outError: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null, writer: (p1: NSURL, p2: NSURL) => void): void;

	initWithFilePresenter(filePresenterOrNil: NSFilePresenter | null): this;

	/**
	 * @since 11.0
	 */
	itemAtURLDidChangeUbiquityAttributes(url: NSURL, attributes: NSSet<string>): void;

	itemAtURLDidMoveToURL(oldURL: NSURL, newURL: NSURL): void;

	/**
	 * @since 6.0
	 */
	itemAtURLWillMoveToURL(oldURL: NSURL, newURL: NSURL): void;

	prepareForReadingItemsAtURLsOptionsWritingItemsAtURLsOptionsErrorByAccessor(readingURLs: NSArray<NSURL> | NSURL[], readingOptions: NSFileCoordinatorReadingOptions, writingURLs: NSArray<NSURL> | NSURL[], writingOptions: NSFileCoordinatorWritingOptions, outError: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null, batchAccessor: (p1: () => void) => void): void;
}

export namespace NSFileCoordinator {
	/** The initializer token objects NSFileCoordinator answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { filePresenter: NSFilePresenter | null; };
}

export const enum NSFileCoordinatorReadingOptions {

	WithoutChanges = 1,

	ResolvesSymbolicLink = 2,

	ImmediatelyAvailableMetadataOnly = 4,

	ForUploading = 8
}

export const enum NSFileCoordinatorWritingOptions {

	ForDeleting = 1,

	ForMoving = 2,

	ForMerging = 4,

	ForReplacing = 8,

	ContentIndependentMetadataOnly = 16
}

export var NSFileCreationDate: string;

export var NSFileDeviceIdentifier: string;

export const NSFileErrorMaximum: number;

export const NSFileErrorMinimum: number;

export var NSFileExtensionHidden: string;

export var NSFileGroupOwnerAccountID: string;

export var NSFileGroupOwnerAccountName: string;

export var NSFileHFSCreatorCode: string;

export var NSFileHFSTypeCode: string;

export class NSFileHandle extends NSObject implements NSSecureCoding {

	static fileHandleForReadingAtPath(path: string): NSFileHandle;

	/**
	 * @since 4.0
	 */
	static fileHandleForReadingFromURLError(url: NSURL, error?: interop.Reference<NSError>): NSFileHandle;

	static fileHandleForUpdatingAtPath(path: string): NSFileHandle;

	/**
	 * @since 4.0
	 */
	static fileHandleForUpdatingURLError(url: NSURL, error?: interop.Reference<NSError>): NSFileHandle;

	static fileHandleForWritingAtPath(path: string): NSFileHandle;

	/**
	 * @since 4.0
	 */
	static fileHandleForWritingToURLError(url: NSURL, error?: interop.Reference<NSError>): NSFileHandle;

	readonly availableData: NSData;

	readonly fileDescriptor: number;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	readonly offsetInFile: number;

	/**
	 * @since 5.0
	 */
	readabilityHandler: (p1: NSFileHandle) => void | null;

	/**
	 * @since 5.0
	 */
	writeabilityHandler: (p1: NSFileHandle) => void | null;

	static readonly fileHandleWithNullDevice: NSFileHandle;

	static readonly fileHandleWithStandardError: NSFileHandle;

	static readonly fileHandleWithStandardInput: NSFileHandle;

	static readonly fileHandleWithStandardOutput: NSFileHandle;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { fileDescriptor: number; });

	constructor(o: { fileDescriptor: number; closeOnDealloc: boolean; });

	constructor(args: interop.Args<{}, NSFileHandle.Initializers>);

	acceptConnectionInBackgroundAndNotify(): void;

	acceptConnectionInBackgroundAndNotifyForModes(modes: NSArray<string> | string[] | null): void;

	/**
	 * @since 13.0
	 */
	closeAndReturnError(error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	closeFile(): void;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 13.0
	 */
	getOffsetError(offsetInFile: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, error?: interop.Reference<NSError>): boolean;

	initWithCoder(coder: NSCoder): this;

	initWithFileDescriptor(fd: number): this;

	initWithFileDescriptorCloseOnDealloc(fd: number, closeopt: boolean): this;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	readDataOfLength(length: number): NSData;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	readDataToEndOfFile(): NSData;

	/**
	 * @since 13.0
	 */
	readDataToEndOfFileAndReturnError(error?: interop.Reference<NSError>): NSData | null;

	/**
	 * @since 13.0
	 */
	readDataUpToLengthError(length: number, error?: interop.Reference<NSError>): NSData | null;

	readInBackgroundAndNotify(): void;

	readInBackgroundAndNotifyForModes(modes: NSArray<string> | string[] | null): void;

	readToEndOfFileInBackgroundAndNotify(): void;

	readToEndOfFileInBackgroundAndNotifyForModes(modes: NSArray<string> | string[] | null): void;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	seekToEndOfFile(): number;

	/**
	 * @since 13.0
	 */
	seekToEndReturningOffsetError(offsetInFile: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	seekToFileOffset(offset: number): void;

	/**
	 * @since 13.0
	 */
	seekToOffsetError(offset: number, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 13.0
	 */
	synchronizeAndReturnError(error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	synchronizeFile(): void;

	/**
	 * @since 13.0
	 */
	truncateAtOffsetError(offset: number, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	truncateFileAtOffset(offset: number): void;

	waitForDataInBackgroundAndNotify(): void;

	waitForDataInBackgroundAndNotifyForModes(modes: NSArray<string> | string[] | null): void;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	writeData(data: NSData): void;

	/**
	 * @since 13.0
	 */
	writeDataError(data: NSData, error?: interop.Reference<NSError>): boolean;
}

export namespace NSFileHandle {
	/** The initializer token objects NSFileHandle answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { fileDescriptor: number; } | { fileDescriptor: number; closeOnDealloc: boolean; };
}

export var NSFileHandleConnectionAcceptedNotification: string;

export var NSFileHandleDataAvailableNotification: string;

export var NSFileHandleNotificationDataItem: string;

export var NSFileHandleNotificationFileHandleItem: string;

/**
 * @since 2.0
 * @deprecated 5.0
 */
export var NSFileHandleNotificationMonitorModes: string;

export var NSFileHandleOperationException: string;

export var NSFileHandleReadCompletionNotification: string;

export var NSFileHandleReadToEndOfFileCompletionNotification: string;

export var NSFileImmutable: string;

export const NSFileLockingError: number;

export class NSFileManager extends NSObject {

	readonly currentDirectoryPath: string;

	/**
	 * @since 2.0
	 */
	delegate: NSFileManagerDelegate | null;

	/**
	 * @since 10.0
	 */
	readonly temporaryDirectory: NSURL;

	/**
	 * @since 6.0
	 */
	readonly ubiquityIdentityToken: any | null;

	static readonly defaultManager: NSFileManager;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSFileManager.Initializers>);

	/**
	 * @since 4.0
	 */
	URLForDirectoryInDomainAppropriateForURLCreateError(directory: NSSearchPathDirectory, domain: NSSearchPathDomainMask, url: NSURL | null, shouldCreate: boolean, error?: interop.Reference<NSError>): NSURL | null;

	/**
	 * @since 5.0
	 */
	URLForPublishingUbiquitousItemAtURLExpirationDateError(url: NSURL, outDate: interop.Pointer | interop.Reference<Date | null> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): NSURL | null;

	/**
	 * @since 5.0
	 */
	URLForUbiquityContainerIdentifier(containerIdentifier: string | null): NSURL | null;

	/**
	 * @since 4.0
	 */
	URLsForDirectoryInDomains(directory: NSSearchPathDirectory, domainMask: NSSearchPathDomainMask): NSArray<NSURL>;

	/**
	 * @since 2.0
	 */
	attributesOfFileSystemForPathError(path: string, error?: interop.Reference<NSError>): NSDictionary<string, any> | null;

	/**
	 * @since 2.0
	 */
	attributesOfItemAtPathError(path: string, error?: interop.Reference<NSError>): NSDictionary<string, any> | null;

	changeCurrentDirectoryPath(path: string): boolean;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	changeFileAttributesAtPath(attributes: NSDictionary<any, any>, path: string): boolean;

	componentsToDisplayForPath(path: string): NSArray<string> | null;

	/**
	 * @since 7.0
	 */
	containerURLForSecurityApplicationGroupIdentifier(groupIdentifier: string): NSURL | null;

	contentsAtPath(path: string): NSData | null;

	contentsEqualAtPathAndPath(path1: string, path2: string): boolean;

	/**
	 * @since 2.0
	 */
	contentsOfDirectoryAtPathError(path: string, error?: interop.Reference<NSError>): NSArray<string> | null;

	/**
	 * @since 4.0
	 */
	contentsOfDirectoryAtURLIncludingPropertiesForKeysOptionsError(url: NSURL, keys: NSArray<string> | string[] | null, mask: NSDirectoryEnumerationOptions, error?: interop.Reference<NSError>): NSArray<NSURL> | null;

	/**
	 * @since 2.0
	 */
	copyItemAtPathToPathError(srcPath: string, dstPath: string, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 4.0
	 */
	copyItemAtURLToURLError(srcURL: NSURL, dstURL: NSURL, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	createDirectoryAtPathAttributes(path: string, attributes: NSDictionary<any, any>): boolean;

	/**
	 * @since 2.0
	 */
	createDirectoryAtPathWithIntermediateDirectoriesAttributesError(path: string, createIntermediates: boolean, attributes: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 5.0
	 */
	createDirectoryAtURLWithIntermediateDirectoriesAttributesError(url: NSURL, createIntermediates: boolean, attributes: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): boolean;

	createFileAtPathContentsAttributes(path: string, data: NSData | null, attr: NSDictionary<string, any> | null): boolean;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	createSymbolicLinkAtPathPathContent(path: string, otherpath: string): boolean;

	/**
	 * @since 2.0
	 */
	createSymbolicLinkAtPathWithDestinationPathError(path: string, destPath: string, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 5.0
	 */
	createSymbolicLinkAtURLWithDestinationURLError(url: NSURL, destURL: NSURL, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 2.0
	 */
	destinationOfSymbolicLinkAtPathError(path: string, error?: interop.Reference<NSError>): string | null;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	directoryContentsAtPath(path: string): NSArray<any> | null;

	displayNameAtPath(path: string): string;

	enumeratorAtPath(path: string): NSDirectoryEnumerator<string> | null;

	/**
	 * @since 4.0
	 */
	enumeratorAtURLIncludingPropertiesForKeysOptionsErrorHandler(url: NSURL, keys: NSArray<string> | string[] | null, mask: NSDirectoryEnumerationOptions, handler: (p1: NSURL, p2: NSError) => boolean | null): NSDirectoryEnumerator<NSURL> | null;

	/**
	 * @since 5.0
	 */
	evictUbiquitousItemAtURLError(url: NSURL, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 26.0
	 */
	fetchLatestRemoteVersionOfItemAtURLCompletionHandler(url: NSURL, completionHandler: (p1: NSFileVersion | null, p2: NSError | null) => void): void;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	fileAttributesAtPathTraverseLink(path: string, yorn: boolean): NSDictionary<any, any> | null;

	fileExistsAtPath(path: string): boolean;

	fileExistsAtPathIsDirectory(path: string, isDirectory: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): boolean;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	fileSystemAttributesAtPath(path: string): NSDictionary<any, any> | null;

	fileSystemRepresentationWithPath(path: string): interop.Pointer | interop.Reference<any> | null;

	/**
	 * @since 11.0
	 */
	getFileProviderServicesForItemAtURLCompletionHandler(url: NSURL, completionHandler: (p1: NSDictionary<string, NSFileProviderService> | null, p2: NSError | null) => void): void;

	/**
	 * @since 8.0
	 */
	getRelationshipOfDirectoryAtURLToItemAtURLError(outRelationship: interop.Pointer | interop.Reference<NSURLRelationship> | ArrayBufferLike | ArrayBufferView, directoryURL: NSURL, otherURL: NSURL, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 8.0
	 */
	getRelationshipOfDirectoryInDomainToItemAtURLError(outRelationship: interop.Pointer | interop.Reference<NSURLRelationship> | ArrayBufferLike | ArrayBufferView, directory: NSSearchPathDirectory, domainMask: NSSearchPathDomainMask, url: NSURL, error?: interop.Reference<NSError>): boolean;

	isDeletableFileAtPath(path: string): boolean;

	isExecutableFileAtPath(path: string): boolean;

	isReadableFileAtPath(path: string): boolean;

	/**
	 * @since 5.0
	 */
	isUbiquitousItemAtURL(url: NSURL): boolean;

	isWritableFileAtPath(path: string): boolean;

	/**
	 * @since 2.0
	 */
	linkItemAtPathToPathError(srcPath: string, dstPath: string, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 4.0
	 */
	linkItemAtURLToURLError(srcURL: NSURL, dstURL: NSURL, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 4.0
	 */
	mountedVolumeURLsIncludingResourceValuesForKeysOptions(propertyKeys: NSArray<string> | string[] | null, options: NSVolumeEnumerationOptions): NSArray<NSURL> | null;

	/**
	 * @since 2.0
	 */
	moveItemAtPathToPathError(srcPath: string, dstPath: string, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 4.0
	 */
	moveItemAtURLToURLError(srcURL: NSURL, dstURL: NSURL, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	pathContentOfSymbolicLinkAtPath(path: string): string | null;

	/**
	 * @since 26.0
	 */
	pauseSyncForUbiquitousItemAtURLCompletionHandler(url: NSURL, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 2.0
	 */
	removeItemAtPathError(path: string, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 4.0
	 */
	removeItemAtURLError(URL: NSURL, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 4.0
	 */
	replaceItemAtURLWithItemAtURLBackupItemNameOptionsResultingItemURLError(originalItemURL: NSURL, newItemURL: NSURL, backupItemName: string | null, options: NSFileManagerItemReplacementOptions, resultingURL: interop.Pointer | interop.Reference<NSURL | null> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 26.0
	 */
	resumeSyncForUbiquitousItemAtURLWithBehaviorCompletionHandler(url: NSURL, behavior: NSFileManagerResumeSyncBehavior, completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 2.0
	 */
	setAttributesOfItemAtPathError(attributes: NSDictionary<string, any>, path: string, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 5.0
	 */
	setUbiquitousItemAtURLDestinationURLError(flag: boolean, url: NSURL, destinationURL: NSURL, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 5.0
	 */
	startDownloadingUbiquitousItemAtURLError(url: NSURL, error?: interop.Reference<NSError>): boolean;

	stringWithFileSystemRepresentationLength(str: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): string;

	subpathsAtPath(path: string): NSArray<string> | null;

	/**
	 * @since 2.0
	 */
	subpathsOfDirectoryAtPathError(path: string, error?: interop.Reference<NSError>): NSArray<string> | null;

	/**
	 * @since 11.0
	 */
	trashItemAtURLResultingItemURLError(url: NSURL, outResultingURL: interop.Pointer | interop.Reference<NSURL | null> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 26.0
	 */
	uploadLocalVersionOfUbiquitousItemAtURLWithConflictResolutionPolicyCompletionHandler(url: NSURL, conflictResolutionPolicy: NSFileManagerUploadLocalVersionConflictPolicy, completionHandler: (p1: NSFileVersion | null, p2: NSError | null) => void): void;
}

export namespace NSFileManager {
	/** The initializer token objects NSFileManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface NSFileManagerDelegate extends NSObjectProtocol {

	fileManagerShouldCopyItemAtPathToPath?(fileManager: NSFileManager, srcPath: string, dstPath: string): boolean;

	/**
	 * @since 4.0
	 */
	fileManagerShouldCopyItemAtURLToURL?(fileManager: NSFileManager, srcURL: NSURL, dstURL: NSURL): boolean;

	fileManagerShouldLinkItemAtPathToPath?(fileManager: NSFileManager, srcPath: string, dstPath: string): boolean;

	/**
	 * @since 4.0
	 */
	fileManagerShouldLinkItemAtURLToURL?(fileManager: NSFileManager, srcURL: NSURL, dstURL: NSURL): boolean;

	fileManagerShouldMoveItemAtPathToPath?(fileManager: NSFileManager, srcPath: string, dstPath: string): boolean;

	/**
	 * @since 4.0
	 */
	fileManagerShouldMoveItemAtURLToURL?(fileManager: NSFileManager, srcURL: NSURL, dstURL: NSURL): boolean;

	fileManagerShouldProceedAfterErrorCopyingItemAtPathToPath?(fileManager: NSFileManager, error: NSError, srcPath: string, dstPath: string): boolean;

	/**
	 * @since 4.0
	 */
	fileManagerShouldProceedAfterErrorCopyingItemAtURLToURL?(fileManager: NSFileManager, error: NSError, srcURL: NSURL, dstURL: NSURL): boolean;

	fileManagerShouldProceedAfterErrorLinkingItemAtPathToPath?(fileManager: NSFileManager, error: NSError, srcPath: string, dstPath: string): boolean;

	/**
	 * @since 4.0
	 */
	fileManagerShouldProceedAfterErrorLinkingItemAtURLToURL?(fileManager: NSFileManager, error: NSError, srcURL: NSURL, dstURL: NSURL): boolean;

	fileManagerShouldProceedAfterErrorMovingItemAtPathToPath?(fileManager: NSFileManager, error: NSError, srcPath: string, dstPath: string): boolean;

	/**
	 * @since 4.0
	 */
	fileManagerShouldProceedAfterErrorMovingItemAtURLToURL?(fileManager: NSFileManager, error: NSError, srcURL: NSURL, dstURL: NSURL): boolean;

	fileManagerShouldProceedAfterErrorRemovingItemAtPath?(fileManager: NSFileManager, error: NSError, path: string): boolean;

	/**
	 * @since 4.0
	 */
	fileManagerShouldProceedAfterErrorRemovingItemAtURL?(fileManager: NSFileManager, error: NSError, URL: NSURL): boolean;

	fileManagerShouldRemoveItemAtPath?(fileManager: NSFileManager, path: string): boolean;

	/**
	 * @since 4.0
	 */
	fileManagerShouldRemoveItemAtURL?(fileManager: NSFileManager, URL: NSURL): boolean;
}
export var NSFileManagerDelegate: {

	prototype: NSFileManagerDelegate;
};

/**
 * @since 4.0
 */
export const enum NSFileManagerItemReplacementOptions {

	UsingNewMetadataOnly = 1,

	WithoutDeletingBackupItem = 2
}

/**
 * @since 26.0
 */
export const enum NSFileManagerResumeSyncBehavior {

	PreserveLocalChanges = 0,

	AfterUploadWithFailOnConflict = 1,

	DropLocalChanges = 2
}

/**
 * @since 26.0
 */
export const enum NSFileManagerSupportedSyncControls {

	PauseSync = 1,

	FailUploadOnConflict = 2
}

/**
 * @since 26.0
 */
export const enum NSFileManagerUploadLocalVersionConflictPolicy {

	ConflictPolicyDefault = 0,

	ConflictPolicyFailOnConflict = 1
}

export var NSFileModificationDate: string;

export const NSFileNoSuchFileError: number;

export var NSFileOwnerAccountID: string;

export var NSFileOwnerAccountName: string;

export var NSFilePathErrorKey: string;

export var NSFilePosixPermissions: string;

export interface NSFilePresenter extends NSObjectProtocol {

	/**
	 * @since 11.0
	 */
	observedPresentedItemUbiquityAttributes?: NSSet<string>;

	presentedItemOperationQueue: NSOperationQueue;

	presentedItemURL: NSURL | null;

	accommodatePresentedItemDeletionWithCompletionHandler?(completionHandler: (p1: NSError | null) => void): void;

	/**
	 * @since 17.4
	 */
	accommodatePresentedItemEvictionWithCompletionHandler?(completionHandler: (p1: NSError | null) => void): void;

	accommodatePresentedSubitemDeletionAtURLCompletionHandler?(url: NSURL, completionHandler: (p1: NSError | null) => void): void;

	presentedItemDidChange?(): void;

	/**
	 * @since 11.0
	 */
	presentedItemDidChangeUbiquityAttributes?(attributes: NSSet<string>): void;

	presentedItemDidGainVersion?(version: NSFileVersion): void;

	presentedItemDidLoseVersion?(version: NSFileVersion): void;

	presentedItemDidMoveToURL?(newURL: NSURL): void;

	presentedItemDidResolveConflictVersion?(version: NSFileVersion): void;

	presentedSubitemAtURLDidGainVersion?(url: NSURL, version: NSFileVersion): void;

	presentedSubitemAtURLDidLoseVersion?(url: NSURL, version: NSFileVersion): void;

	presentedSubitemAtURLDidMoveToURL?(oldURL: NSURL, newURL: NSURL): void;

	presentedSubitemAtURLDidResolveConflictVersion?(url: NSURL, version: NSFileVersion): void;

	presentedSubitemDidAppearAtURL?(url: NSURL): void;

	presentedSubitemDidChangeAtURL?(url: NSURL): void;

	relinquishPresentedItemToReader?(reader: (p1: () => void | null) => void): void;

	relinquishPresentedItemToWriter?(writer: (p1: () => void | null) => void): void;

	savePresentedItemChangesWithCompletionHandler?(completionHandler: (p1: NSError | null) => void): void;
}
export var NSFilePresenter: {

	prototype: NSFilePresenter;
};

/**
 * @since 4.0
 */
export var NSFileProtectionComplete: string;

/**
 * @since 5.0
 */
export var NSFileProtectionCompleteUnlessOpen: string;

/**
 * @since 5.0
 */
export var NSFileProtectionCompleteUntilFirstUserAuthentication: string;

/**
 * @since 17.0
 */
export var NSFileProtectionCompleteWhenUserInactive: string;

/**
 * @since 4.0
 */
export var NSFileProtectionKey: string;

/**
 * @since 4.0
 */
export var NSFileProtectionNone: string;

/**
 * @since 11.0
 */
export class NSFileProviderService extends NSObject {

	readonly name: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSFileProviderService.Initializers>);

	getFileProviderConnectionWithCompletionHandler(completionHandler: (p1: NSXPCConnection | null, p2: NSError | null) => void): void;
}

export namespace NSFileProviderService {
	/** The initializer token objects NSFileProviderService answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const NSFileReadCorruptFileError: number;

export const NSFileReadInapplicableStringEncodingError: number;

export const NSFileReadInvalidFileNameError: number;

export const NSFileReadNoPermissionError: number;

export const NSFileReadNoSuchFileError: number;

export const NSFileReadTooLargeError: number;

export const NSFileReadUnknownError: number;

export const NSFileReadUnknownStringEncodingError: number;

export const NSFileReadUnsupportedSchemeError: number;

export var NSFileReferenceCount: string;

/**
 * @since 5.0
 */
export class NSFileSecurity extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSFileSecurity.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NSFileSecurity {
	/** The initializer token objects NSFileSecurity answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export var NSFileSize: string;

export var NSFileSystemFileNumber: string;

export var NSFileSystemFreeNodes: string;

export var NSFileSystemFreeSize: string;

export var NSFileSystemNodes: string;

export var NSFileSystemNumber: string;

export var NSFileSystemSize: string;

export var NSFileType: string;

export var NSFileTypeBlockSpecial: string;

export var NSFileTypeCharacterSpecial: string;

export var NSFileTypeDirectory: string;

export var NSFileTypeRegular: string;

export var NSFileTypeSocket: string;

export var NSFileTypeSymbolicLink: string;

export var NSFileTypeUnknown: string;

/**
 * @since 5.0
 */
export class NSFileVersion extends NSObject {

	static currentVersionOfItemAtURL(url: NSURL): NSFileVersion | null;

	/**
	 * @since 8.0
	 */
	static getNonlocalVersionsOfItemAtURLCompletionHandler(url: NSURL, completionHandler: (p1: NSArray<NSFileVersion> | null, p2: NSError | null) => void): void;

	static otherVersionsOfItemAtURL(url: NSURL): NSArray<NSFileVersion> | null;

	static removeOtherVersionsOfItemAtURLError(url: NSURL, error?: interop.Reference<NSError>): boolean;

	static unresolvedConflictVersionsOfItemAtURL(url: NSURL): NSArray<NSFileVersion> | null;

	static versionOfItemAtURLForPersistentIdentifier(url: NSURL, persistentIdentifier: any): NSFileVersion | null;

	readonly URL: NSURL;

	readonly conflict: boolean;

	/**
	 * @since 8.0
	 */
	readonly hasLocalContents: boolean;

	/**
	 * @since 8.0
	 */
	readonly hasThumbnail: boolean;

	readonly localizedName: string | null;

	readonly localizedNameOfSavingComputer: string | null;

	readonly modificationDate: Date | null;

	/**
	 * @since 10.0
	 */
	readonly originatorNameComponents: NSPersonNameComponents | null;

	readonly persistentIdentifier: NSCoding;

	resolved: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSFileVersion.Initializers>);

	removeAndReturnError(error?: interop.Reference<NSError>): boolean;

	replaceItemAtURLOptionsError(url: NSURL, options: NSFileVersionReplacingOptions, error?: interop.Reference<NSError>): NSURL | null;
}

export namespace NSFileVersion {
	/** The initializer token objects NSFileVersion answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum NSFileVersionAddingOptions {

	ByMoving = 1
}

export const enum NSFileVersionReplacingOptions {

	ByMoving = 1
}

/**
 * @since 4.0
 */
export class NSFileWrapper extends NSObject implements NSSecureCoding {

	readonly directory: boolean;

	fileAttributes: NSDictionary<string, any>;

	readonly fileWrappers: NSDictionary<string, NSFileWrapper> | null;

	filename: string | null;

	preferredFilename: string | null;

	readonly regularFile: boolean;

	readonly regularFileContents: NSData | null;

	readonly serializedRepresentation: NSData | null;

	readonly symbolicLink: boolean;

	/**
	 * @since 4.0
	 */
	readonly symbolicLinkDestinationURL: NSURL | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { directoryWithFileWrappers: NSDictionary<string, NSFileWrapper>; });

	constructor(o: { regularFileWithContents: NSData; });

	/**
	 * @since 4.0
	 */
	constructor(o: { symbolicLinkWithDestinationURL: NSURL; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { serializedRepresentation: NSData; });

	/**
	 * @since 4.0
	 */
	constructor(o: { URL: NSURL; options: NSFileWrapperReadingOptions; });

	constructor(args: interop.Args<{}, NSFileWrapper.Initializers>);

	addFileWrapper(child: NSFileWrapper): string;

	addRegularFileWithContentsPreferredFilename(data: NSData, fileName: string): string;

	encodeWithCoder(coder: NSCoder): void;

	initDirectoryWithFileWrappers(childrenByPreferredName: NSDictionary<string, NSFileWrapper>): this;

	initRegularFileWithContents(contents: NSData): this;

	/**
	 * @since 4.0
	 */
	initSymbolicLinkWithDestinationURL(url: NSURL): this;

	initWithCoder(coder: NSCoder): this;

	initWithSerializedRepresentation(serializeRepresentation: NSData): this;

	/**
	 * @since 4.0
	 */
	initWithURLOptionsError(url: NSURL, options: NSFileWrapperReadingOptions, error?: interop.Reference<NSError>): this;

	keyForFileWrapper(child: NSFileWrapper): string | null;

	/**
	 * @since 4.0
	 */
	matchesContentsOfURL(url: NSURL): boolean;

	/**
	 * @since 4.0
	 */
	readFromURLOptionsError(url: NSURL, options: NSFileWrapperReadingOptions, error?: interop.Reference<NSError>): boolean;

	removeFileWrapper(child: NSFileWrapper): void;

	/**
	 * @since 4.0
	 */
	writeToURLOptionsOriginalContentsURLError(url: NSURL, options: NSFileWrapperWritingOptions, originalContentsURL: NSURL | null, error?: interop.Reference<NSError>): boolean;
}

export namespace NSFileWrapper {
	/** The initializer token objects NSFileWrapper answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { directoryWithFileWrappers: NSDictionary<string, NSFileWrapper>; } | { regularFileWithContents: NSData; } | { symbolicLinkWithDestinationURL: NSURL; } | { coder: NSCoder; } | { serializedRepresentation: NSData; } | { URL: NSURL; options: NSFileWrapperReadingOptions; };
}

/**
 * @since 4.0
 */
export const enum NSFileWrapperReadingOptions {

	Immediate = 1,

	WithoutMapping = 2
}

/**
 * @since 4.0
 */
export const enum NSFileWrapperWritingOptions {

	Atomic = 1,

	WithNameUpdating = 2
}

export const NSFileWriteFileExistsError: number;

export const NSFileWriteInapplicableStringEncodingError: number;

export const NSFileWriteInvalidFileNameError: number;

export const NSFileWriteNoPermissionError: number;

export const NSFileWriteOutOfSpaceError: number;

export const NSFileWriteUnknownError: number;

export const NSFileWriteUnsupportedSchemeError: number;

export const NSFileWriteVolumeReadOnlyError: number;

export class NSFormatter extends NSObject implements NSCoding, NSCopying {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSFormatter.Initializers>);

	attributedStringForObjectValueWithDefaultAttributes(obj: any, attrs: NSDictionary<string, any> | null): NSAttributedString | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	editingStringForObjectValue(obj: any): string | null;

	encodeWithCoder(coder: NSCoder): void;

	getObjectValueForStringErrorDescription(obj: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView | null, string: string, error: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

	initWithCoder(coder: NSCoder): this;

	isPartialStringValidNewEditingStringErrorDescription(partialString: string, newString: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null, error: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

	isPartialStringValidProposedSelectedRangeOriginalStringOriginalSelectedRangeErrorDescription(partialStringPtr: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView, proposedSelRangePtr: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null, origString: string, origSelRange: NSRange, error: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

	stringForObjectValue(obj: any | null): string | null;
}

export namespace NSFormatter {
	/** The initializer token objects NSFormatter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export const enum NSFormattingContext {

	Unknown = 0,

	Dynamic = 1,

	Standalone = 2,

	ListItem = 3,

	BeginningOfSentence = 4,

	MiddleOfSentence = 5
}

export const NSFormattingError: number;

export const NSFormattingErrorMaximum: number;

export const NSFormattingErrorMinimum: number;

/**
 * @since 8.0
 */
export const enum NSFormattingUnitStyle {

	Short = 1,

	Medium = 2,

	Long = 3
}

export var NSFoundationVersionNumber: number;

export function NSFreeHashTable(table: NSHashTable<any>): void;

export function NSFreeMapTable(table: NSMapTable<any, any>): void;

export function NSFullUserName(): string;

export var NSGenericException: string;

export function NSGetSizeAndAlignment(typePtr: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, sizep: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, alignp: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function NSGetUncaughtExceptionHandler(): interop.Pointer | interop.Reference<interop.FunctionReference<(p1: NSException) => void>> | null;

export var NSGlobalDomain: string;

/**
 * @since 17.0
 */
export const enum NSGrammaticalCase {

	NotSet = 0,

	Nominative = 1,

	Accusative = 2,

	Dative = 3,

	Genitive = 4,

	Prepositional = 5,

	Ablative = 6,

	Adessive = 7,

	Allative = 8,

	Elative = 9,

	Illative = 10,

	Essive = 11,

	Inessive = 12,

	Locative = 13,

	Translative = 14
}

/**
 * @since 17.0
 */
export const enum NSGrammaticalDefiniteness {

	NotSet = 0,

	Indefinite = 1,

	Definite = 2
}

/**
 * @since 17.0
 */
export const enum NSGrammaticalDetermination {

	NotSet = 0,

	Independent = 1,

	Dependent = 2
}

/**
 * @since 15.0
 */
export const enum NSGrammaticalGender {

	NotSet = 0,

	Feminine = 1,

	Masculine = 2,

	Neuter = 3
}

/**
 * @since 15.0
 */
export const enum NSGrammaticalNumber {

	NotSet = 0,

	Singular = 1,

	Zero = 2,

	Plural = 3,

	PluralTwo = 4,

	PluralFew = 5,

	PluralMany = 6
}

/**
 * @since 15.0
 */
export const enum NSGrammaticalPartOfSpeech {

	NotSet = 0,

	Determiner = 1,

	Pronoun = 2,

	Letter = 3,

	Adverb = 4,

	Particle = 5,

	Adjective = 6,

	Adposition = 7,

	Verb = 8,

	Noun = 9,

	Conjunction = 10,

	Numeral = 11,

	Interjection = 12,

	Preposition = 13,

	Abbreviation = 14
}

/**
 * @since 17.0
 */
export const enum NSGrammaticalPerson {

	NotSet = 0,

	First = 1,

	Second = 2,

	Third = 3
}

/**
 * @since 17.0
 */
export const enum NSGrammaticalPronounType {

	NotSet = 0,

	Personal = 1,

	Reflexive = 2,

	Possessive = 3
}

/**
 * @since 2.0
 * @deprecated 8.0
 */
export var NSGregorianCalendar: string;

export const NSHPUXOperatingSystem: number;

/**
 * @since 2.0
 */
export class NSHTTPCookie extends NSObject {

	static cookieWithProperties(properties: NSDictionary<string, any>): NSHTTPCookie | null;

	static cookiesWithResponseHeaderFieldsForURL(headerFields: NSDictionary<string, string>, URL: NSURL): NSArray<NSHTTPCookie>;

	static requestHeaderFieldsWithCookies(cookies: NSArray<NSHTTPCookie> | NSHTTPCookie[]): NSDictionary<string, string>;

	readonly HTTPOnly: boolean;

	readonly comment: string | null;

	readonly commentURL: NSURL | null;

	readonly domain: string;

	readonly expiresDate: Date | null;

	readonly name: string;

	readonly path: string;

	readonly portList: NSArray<number> | null;

	readonly properties: NSDictionary<string, any> | null;

	/**
	 * @since 13.0
	 */
	readonly sameSitePolicy: string | null;

	readonly secure: boolean;

	readonly sessionOnly: boolean;

	readonly value: string;

	readonly version: number;

	constructor(); // inherited from NSObject

	constructor(o: { properties: NSDictionary<string, any>; });

	constructor(args: interop.Args<{}, NSHTTPCookie.Initializers>);

	initWithProperties(properties: NSDictionary<string, any>): this;
}

export namespace NSHTTPCookie {
	/** The initializer token objects NSHTTPCookie answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { properties: NSDictionary<string, any>; };
}

export const enum NSHTTPCookieAcceptPolicy {

	Always = 0,

	Never = 1,

	OnlyFromMainDocumentDomain = 2
}

/**
 * @since 2.0
 */
export var NSHTTPCookieComment: string;

/**
 * @since 2.0
 */
export var NSHTTPCookieCommentURL: string;

/**
 * @since 2.0
 */
export var NSHTTPCookieDiscard: string;

/**
 * @since 2.0
 */
export var NSHTTPCookieDomain: string;

/**
 * @since 2.0
 */
export var NSHTTPCookieExpires: string;

/**
 * @since 2.0
 * @deprecated 9.0
 */
export var NSHTTPCookieManagerAcceptPolicyChangedNotification: string;

/**
 * @since 2.0
 */
export var NSHTTPCookieManagerCookiesChangedNotification: string;

/**
 * @since 2.0
 */
export var NSHTTPCookieMaximumAge: string;

/**
 * @since 2.0
 */
export var NSHTTPCookieName: string;

/**
 * @since 2.0
 */
export var NSHTTPCookieOriginURL: string;

/**
 * @since 2.0
 */
export var NSHTTPCookiePath: string;

/**
 * @since 2.0
 */
export var NSHTTPCookiePort: string;

/**
 * @since 13.0
 */
export var NSHTTPCookieSameSiteLax: string;

/**
 * @since 13.0
 */
export var NSHTTPCookieSameSitePolicy: string;

/**
 * @since 13.0
 */
export var NSHTTPCookieSameSiteStrict: string;

/**
 * @since 2.0
 */
export var NSHTTPCookieSecure: string;

/**
 * @since 18.2
 */
export var NSHTTPCookieSetByJavaScript: string;

/**
 * @since 2.0
 */
export class NSHTTPCookieStorage extends NSObject {

	/**
	 * @since 9.0
	 */
	static sharedCookieStorageForGroupContainerIdentifier(identifier: string): NSHTTPCookieStorage;

	cookieAcceptPolicy: NSHTTPCookieAcceptPolicy;

	readonly cookies: NSArray<NSHTTPCookie> | null;

	static readonly sharedHTTPCookieStorage: NSHTTPCookieStorage;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSHTTPCookieStorage.Initializers>);

	cookiesForURL(URL: NSURL): NSArray<NSHTTPCookie> | null;

	deleteCookie(cookie: NSHTTPCookie): void;

	/**
	 * @since 8.0
	 */
	getCookiesForTaskCompletionHandler(task: NSURLSessionTask, completionHandler: (p1: NSArray<NSHTTPCookie> | null) => void): void;

	/**
	 * @since 8.0
	 */
	removeCookiesSinceDate(date: Date): void;

	setCookie(cookie: NSHTTPCookie): void;

	setCookiesForURLMainDocumentURL(cookies: NSArray<NSHTTPCookie> | NSHTTPCookie[], URL: NSURL | null, mainDocumentURL: NSURL | null): void;

	/**
	 * @since 5.0
	 */
	sortedCookiesUsingDescriptors(sortOrder: NSArray<NSSortDescriptor> | NSSortDescriptor[]): NSArray<NSHTTPCookie>;

	/**
	 * @since 8.0
	 */
	storeCookiesForTask(cookies: NSArray<NSHTTPCookie> | NSHTTPCookie[], task: NSURLSessionTask): void;
}

export namespace NSHTTPCookieStorage {
	/** The initializer token objects NSHTTPCookieStorage answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 2.0
 */
export var NSHTTPCookieValue: string;

/**
 * @since 2.0
 */
export var NSHTTPCookieVersion: string;

/**
 * @since 2.0
 */
export class NSHTTPURLResponse extends NSURLResponse {

	static localizedStringForStatusCode(statusCode: number): string;

	readonly allHeaderFields: NSDictionary<any, any>;

	readonly statusCode: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { URL: NSURL; MIMEType: string | null; expectedContentLength: number; textEncodingName: string | null; }); // inherited from NSURLResponse

	/**
	 * @since 5.0
	 */
	constructor(o: { URL: NSURL; statusCode: number; HTTPVersion: string | null; headerFields: NSDictionary<string, string> | null; });

	constructor(args: interop.Args<{}, NSHTTPURLResponse.Initializers>);

	/**
	 * @since 5.0
	 */
	initWithURLStatusCodeHTTPVersionHeaderFields(url: NSURL, statusCode: number, HTTPVersion: string | null, headerFields: NSDictionary<string, string> | null): this;

	/**
	 * @since 13.0
	 */
	valueForHTTPHeaderField(field: string): string | null;
}

export namespace NSHTTPURLResponse {
	/** The initializer token objects NSHTTPURLResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { URL: NSURL; MIMEType: string | null; expectedContentLength: number; textEncodingName: string | null; } | { URL: NSURL; statusCode: number; HTTPVersion: string | null; headerFields: NSDictionary<string, string> | null; };
}

export interface NSHashEnumerator {
	_pi: number;
	_si: number;
	_bs: interop.Pointer | interop.Reference<any> | null;
}
export var NSHashEnumerator: interop.StructType<NSHashEnumerator>;

export function NSHashGet(table: NSHashTable<any>, pointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function NSHashInsert(table: NSHashTable<any>, pointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function NSHashInsertIfAbsent(table: NSHashTable<any>, pointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function NSHashInsertKnownAbsent(table: NSHashTable<any>, pointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function NSHashRemove(table: NSHashTable<any>, pointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 6.0
 */
export class NSHashTable<ObjectType> extends NSObject implements NSCopying, NSFastEnumeration, NSSecureCoding {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ObjectType>(): NSHashTable<ObjectType>; // inherited from NSObject

	static hashTableWithOptions<ObjectType>(options: NSPointerFunctionsOptions): NSHashTable<any>;

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ObjectType>(): NSHashTable<ObjectType>; // inherited from NSObject

	/**
	 * @since 6.0
	 */
	static weakObjectsHashTable<ObjectType>(): NSHashTable<any>;

	readonly allObjects: NSArray<any>;

	readonly anyObject: any | null;

	readonly count: number;

	readonly pointerFunctions: NSPointerFunctions;

	readonly setRepresentation: NSSet<any>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { options: NSPointerFunctionsOptions; capacity: number; });

	constructor(o: { pointerFunctions: NSPointerFunctions; capacity: number; });

	constructor(args: interop.Args<{}, NSHashTable.Initializers<ObjectType>>);

	addObject(object: any | null): void;

	containsObject(anObject: any | null): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithOptionsCapacity(options: NSPointerFunctionsOptions, initialCapacity: number): this;

	initWithPointerFunctionsCapacity(functions: NSPointerFunctions, initialCapacity: number): this;

	intersectHashTable(other: NSHashTable<any>): void;

	intersectsHashTable(other: NSHashTable<any>): boolean;

	isEqualToHashTable(other: NSHashTable<any>): boolean;

	isSubsetOfHashTable(other: NSHashTable<any>): boolean;

	member(object: any | null): any | null;

	minusHashTable(other: NSHashTable<any>): void;

	objectEnumerator(): NSEnumerator<any>;

	removeAllObjects(): void;

	removeObject(object: any | null): void;

	unionHashTable(other: NSHashTable<any>): void;
}

export namespace NSHashTable {
	/** The initializer token objects NSHashTable answers to, for [interop.initializer.args]. */
	type Initializers<ObjectType> = Record<string, never> | { coder: NSCoder; } | { options: NSPointerFunctionsOptions; capacity: number; } | { pointerFunctions: NSPointerFunctions; capacity: number; };
}

export interface NSHashTableCallBacks {
	hash: interop.FunctionReference<(p1: NSHashTable<any>, p2: interop.Pointer | interop.Reference<any> | null) => number> | null;
	isEqual: interop.FunctionReference<(p1: NSHashTable<any>, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => boolean> | null;
	retain: interop.FunctionReference<(p1: NSHashTable<any>, p2: interop.Pointer | interop.Reference<any> | null) => void> | null;
	release: interop.FunctionReference<(p1: NSHashTable<any>, p2: interop.Pointer | interop.Reference<any> | null) => void> | null;
	describe: interop.FunctionReference<(p1: NSHashTable<any>, p2: interop.Pointer | interop.Reference<any> | null) => string | null> | null;
}
export var NSHashTableCallBacks: interop.StructType<NSHashTableCallBacks>;

/**
 * @since 6.0
 */
export var NSHashTableCopyIn: NSPointerFunctionsOptions;

/**
 * @since 6.0
 */
export var NSHashTableObjectPointerPersonality: NSPointerFunctionsOptions;

/**
 * @since 6.0
 */
export var NSHashTableStrongMemory: NSPointerFunctionsOptions;

/**
 * @since 6.0
 */
export var NSHashTableWeakMemory: NSPointerFunctionsOptions;

/**
 * @since 2.0
 * @deprecated 8.0
 */
export var NSHebrewCalendar: string;

export var NSHelpAnchorErrorKey: string;

export function NSHomeDirectory(): string;

export function NSHomeDirectoryForUser(userName: string | null): string | null;

export const NSISO2022JPStringEncoding: number;

/**
 * @since 4.0
 * @deprecated 8.0
 */
export var NSISO8601Calendar: string;

export const enum NSISO8601DateFormatOptions {

	WithYear = 1,

	WithMonth = 2,

	WithWeekOfYear = 4,

	WithDay = 16,

	WithTime = 32,

	WithTimeZone = 64,

	WithSpaceBetweenDateAndTime = 128,

	WithDashSeparatorInDate = 256,

	WithColonSeparatorInTime = 512,

	WithColonSeparatorInTimeZone = 1024,

	WithFractionalSeconds = 2048,

	WithFullDate = 275,

	WithFullTime = 1632,

	WithInternetDateTime = 1907
}

/**
 * @since 10.0
 */
export class NSISO8601DateFormatter extends NSFormatter implements NSSecureCoding {

	static stringFromDateTimeZoneFormatOptions(date: Date, timeZone: NSTimeZone, formatOptions: NSISO8601DateFormatOptions): string;

	formatOptions: NSISO8601DateFormatOptions;

	timeZone: NSTimeZone;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSISO8601DateFormatter.Initializers>);

	dateFromString(string: string): Date | null;

	stringFromDate(date: Date): string;
}

export namespace NSISO8601DateFormatter {
	/** The initializer token objects NSISO8601DateFormatter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const NSISOLatin1StringEncoding: number;

export const NSISOLatin2StringEncoding: number;

/**
 * @since 15.0
 */
export var NSImageURLAttributeName: string;

export var NSInconsistentArchiveException: string;

export function NSIncrementExtraRefCount(object: any): void;

export class NSIndexPath extends NSObject implements NSCopying, NSSecureCoding {

	static indexPathWithIndex(index: number): NSIndexPath;

	static indexPathWithIndexesLength(indexes: interop.Reference<number> | null, length: number): NSIndexPath;

	readonly length: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { index: number; });

	constructor(o: { indexes: interop.Reference<number> | null; length: number; });

	constructor(args: interop.Args<{}, NSIndexPath.Initializers>);

	compare(otherObject: NSIndexPath): NSComparisonResult;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	getIndexes(indexes: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): void;

	/**
	 * @since 7.0
	 */
	getIndexesRange(indexes: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, positionRange: NSRange): void;

	indexAtPosition(position: number): number;

	indexPathByAddingIndex(index: number): NSIndexPath;

	indexPathByRemovingLastIndex(): NSIndexPath;

	initWithCoder(coder: NSCoder): this;

	initWithIndex(index: number): this;

	initWithIndexesLength(indexes: interop.Reference<number> | null, length: number): this;
}

export namespace NSIndexPath {
	/** The initializer token objects NSIndexPath answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { index: number; } | { indexes: interop.Reference<number> | null; length: number; };
}

export class NSIndexSet extends NSObject implements NSCopying, NSMutableCopying, NSSecureCoding {

	static indexSet(): NSIndexSet;

	static indexSetWithIndex(value: number): NSIndexSet;

	static indexSetWithIndexesInRange(range: NSRange): NSIndexSet;

	readonly count: number;

	readonly firstIndex: number;

	readonly lastIndex: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { index: number; });

	constructor(o: { indexSet: NSIndexSet; });

	constructor(o: { indexesInRange: NSRange; });

	constructor(args: interop.Args<{}, NSIndexSet.Initializers>);

	containsIndex(value: number): boolean;

	containsIndexes(indexSet: NSIndexSet): boolean;

	containsIndexesInRange(range: NSRange): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 2.0
	 */
	countOfIndexesInRange(range: NSRange): number;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 4.0
	 */
	enumerateIndexesInRangeOptionsUsingBlock(range: NSRange, opts: NSEnumerationOptions, block: (p1: number, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 4.0
	 */
	enumerateIndexesUsingBlock(block: (p1: number, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 4.0
	 */
	enumerateIndexesWithOptionsUsingBlock(opts: NSEnumerationOptions, block: (p1: number, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 5.0
	 */
	enumerateRangesInRangeOptionsUsingBlock(range: NSRange, opts: NSEnumerationOptions, block: (p1: NSRange, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 5.0
	 */
	enumerateRangesUsingBlock(block: (p1: NSRange, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 5.0
	 */
	enumerateRangesWithOptionsUsingBlock(opts: NSEnumerationOptions, block: (p1: NSRange, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	getIndexesMaxCountInIndexRange(indexBuffer: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, bufferSize: number, range: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): number;

	indexGreaterThanIndex(value: number): number;

	indexGreaterThanOrEqualToIndex(value: number): number;

	/**
	 * @since 4.0
	 */
	indexInRangeOptionsPassingTest(range: NSRange, opts: NSEnumerationOptions, predicate: (p1: number, p2: interop.Pointer | interop.Reference<boolean> | null) => boolean): number;

	indexLessThanIndex(value: number): number;

	indexLessThanOrEqualToIndex(value: number): number;

	/**
	 * @since 4.0
	 */
	indexPassingTest(predicate: (p1: number, p2: interop.Pointer | interop.Reference<boolean> | null) => boolean): number;

	/**
	 * @since 4.0
	 */
	indexWithOptionsPassingTest(opts: NSEnumerationOptions, predicate: (p1: number, p2: interop.Pointer | interop.Reference<boolean> | null) => boolean): number;

	/**
	 * @since 4.0
	 */
	indexesInRangeOptionsPassingTest(range: NSRange, opts: NSEnumerationOptions, predicate: (p1: number, p2: interop.Pointer | interop.Reference<boolean> | null) => boolean): NSIndexSet;

	/**
	 * @since 4.0
	 */
	indexesPassingTest(predicate: (p1: number, p2: interop.Pointer | interop.Reference<boolean> | null) => boolean): NSIndexSet;

	/**
	 * @since 4.0
	 */
	indexesWithOptionsPassingTest(opts: NSEnumerationOptions, predicate: (p1: number, p2: interop.Pointer | interop.Reference<boolean> | null) => boolean): NSIndexSet;

	initWithCoder(coder: NSCoder): this;

	initWithIndex(value: number): this;

	initWithIndexSet(indexSet: NSIndexSet): this;

	initWithIndexesInRange(range: NSRange): this;

	intersectsIndexesInRange(range: NSRange): boolean;

	isEqualToIndexSet(indexSet: NSIndexSet): boolean;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace NSIndexSet {
	/** The initializer token objects NSIndexSet answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { index: number; } | { indexSet: NSIndexSet; } | { indexesInRange: NSRange; };
}

/**
 * @since 4.0
 * @deprecated 8.0
 */
export var NSIndianCalendar: string;

/**
 * @since 17.0
 */
export var NSInflectionAgreementArgumentAttributeName: string;

/**
 * @since 17.0
 */
export var NSInflectionAgreementConceptAttributeName: string;

/**
 * @since 15.0
 */
export var NSInflectionAlternativeAttributeName: string;

/**
 * @since 17.0
 */
export var NSInflectionConceptsKey: string;

/**
 * @since 17.0
 */
export var NSInflectionReferentConceptAttributeName: string;

/**
 * @since 15.0
 */
export class NSInflectionRule extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 15.0
	 */
	static canInflectLanguage(language: string): boolean;

	static readonly automaticRule: NSInflectionRule;

	/**
	 * @since 15.0
	 */
	static readonly canInflectPreferredLocalization: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSInflectionRule.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NSInflectionRule {
	/** The initializer token objects NSInflectionRule answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export var NSInflectionRuleAttributeName: string;

/**
 * @since 15.0
 */
export class NSInflectionRuleExplicit extends NSInflectionRule {

	readonly morphology: NSMorphology;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { morphology: NSMorphology; });

	constructor(args: interop.Args<{}, NSInflectionRuleExplicit.Initializers>);

	initWithMorphology(morphology: NSMorphology): this;
}

export namespace NSInflectionRuleExplicit {
	/** The initializer token objects NSInflectionRuleExplicit answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { morphology: NSMorphology; };
}

/**
 * @since 15.0
 */
export const enum NSInlinePresentationIntent {

	Emphasized = 1,

	StronglyEmphasized = 2,

	Code = 4,

	Strikethrough = 32,

	SoftBreak = 64,

	LineBreak = 128,

	InlineHTML = 256,

	BlockHTML = 512
}

/**
 * @since 15.0
 */
export var NSInlinePresentationIntentAttributeName: string;

export class NSInputStream extends NSStream {

	static inputStreamWithData(data: NSData): NSInputStream;

	static inputStreamWithFileAtPath(path: string): NSInputStream;

	/**
	 * @since 4.0
	 */
	static inputStreamWithURL(url: NSURL): NSInputStream;

	readonly hasBytesAvailable: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { data: NSData; });

	constructor(o: { fileAtPath: string; });

	/**
	 * @since 4.0
	 */
	constructor(o: { URL: NSURL; });

	constructor(args: interop.Args<{}, NSInputStream.Initializers>);

	getBufferLength(buffer: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null | null> | ArrayBufferLike | ArrayBufferView, len: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): boolean;

	initWithData(data: NSData): this;

	initWithFileAtPath(path: string): this;

	/**
	 * @since 4.0
	 */
	initWithURL(url: NSURL): this;

	readMaxLength(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;
}

export namespace NSInputStream {
	/** The initializer token objects NSInputStream answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { data: NSData; } | { fileAtPath: string; } | { URL: NSURL; };
}

/**
 * @since 2.0
 * @deprecated 2.0
 */
export var NSIntMapKeyCallBacks: NSMapTableKeyCallBacks;

/**
 * @since 2.0
 * @deprecated 2.0
 */
export var NSIntMapValueCallBacks: NSMapTableValueCallBacks;

export var NSInternalInconsistencyException: string;

export function NSIntersectionRange(range1: NSRange, range2: NSRange): NSRange;

export var NSInvalidArchiveOperationException: string;

export var NSInvalidArgumentException: string;

export var NSInvalidReceivePortException: string;

export var NSInvalidSendPortException: string;

export var NSInvalidUnarchiveOperationException: string;

export class NSInvocation extends NSObject {

	static invocationWithMethodSignature(sig: NSMethodSignature): NSInvocation;

	readonly argumentsRetained: boolean;

	readonly methodSignature: NSMethodSignature;

	selector: string;

	target: any | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSInvocation.Initializers>);

	getArgumentAtIndex(argumentLocation: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, idx: number): void;

	getReturnValue(retLoc: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

	invoke(): void;

	invokeUsingIMP(imp: interop.FunctionReference<() => void>): void;

	invokeWithTarget(target: any): void;

	retainArguments(): void;

	setArgumentAtIndex(argumentLocation: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, idx: number): void;

	setReturnValue(retLoc: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;
}

export namespace NSInvocation {
	/** The initializer token objects NSInvocation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 2.0
 */
export class NSInvocationOperation extends NSOperation {

	readonly invocation: NSInvocation;

	readonly result: any | null;

	constructor(); // inherited from NSObject

	constructor(o: { invocation: NSInvocation; });

	constructor(o: { target: any; selector: string; object: any | null; });

	constructor(args: interop.Args<{}, NSInvocationOperation.Initializers>);

	initWithInvocation(inv: NSInvocation): this;

	initWithTargetSelectorObject(target: any, sel: string, arg: any | null): this;
}

export namespace NSInvocationOperation {
	/** The initializer token objects NSInvocationOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { invocation: NSInvocation; } | { target: any; selector: string; object: any | null; };
}

/**
 * @since 2.0
 */
export var NSInvocationOperationCancelledException: string;

/**
 * @since 2.0
 */
export var NSInvocationOperationVoidResultException: string;

/**
 * @since 3.0
 */
export var NSIsNilTransformerName: string;

/**
 * @since 3.0
 */
export var NSIsNotNilTransformerName: string;

/**
 * @since 2.0
 * @deprecated 8.0
 */
export var NSIslamicCalendar: string;

/**
 * @since 2.0
 * @deprecated 8.0
 */
export var NSIslamicCivilCalendar: string;

/**
 * @since 8.0
 */
export class NSItemProvider extends NSObject implements NSCopying {

	/**
	 * @since 8.0
	 */
	previewImageHandler: (p1: (p1: NSSecureCoding | null, p2: NSError) => void, p2: typeof NSObject, p3: NSDictionary<any, any>) => void | null;

	readonly registeredTypeIdentifiers: NSArray<string>;

	/**
	 * @since 11.0
	 */
	suggestedName: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { contentsOfURL: NSURL; });

	/**
	 * @since 16.0
	 */
	constructor(o: { contentsOfURL: NSURL; contentType: UTType | null; openInPlace: boolean; coordinated: boolean; visibility: NSItemProviderRepresentationVisibility; });

	/**
	 * @since 8.0
	 * @deprecated 27.0
	 */
	constructor(o: { item: NSSecureCoding | null; typeIdentifier: string | null; });

	/**
	 * @since 11.0
	 */
	constructor(o: { object: NSItemProviderWriting; });

	constructor(args: interop.Args<{}, NSItemProvider.Initializers>);

	/**
	 * @since 11.0
	 */
	canLoadObjectOfClass(aClass: typeof NSObject): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	hasItemConformingToTypeIdentifier(typeIdentifier: string): boolean;

	/**
	 * @since 11.0
	 */
	hasRepresentationConformingToTypeIdentifierFileOptions(typeIdentifier: string, fileOptions: NSItemProviderFileOptions): boolean;

	initWithContentsOfURL(fileURL: NSURL): this;

	/**
	 * @since 8.0
	 * @deprecated 27.0
	 */
	initWithItemTypeIdentifier(item: NSSecureCoding | null, typeIdentifier: string | null): this;

	/**
	 * @since 11.0
	 */
	initWithObject(object: NSItemProviderWriting): this;

	/**
	 * @since 11.0
	 */
	loadDataRepresentationForTypeIdentifierCompletionHandler(typeIdentifier: string, completionHandler: (p1: NSData | null, p2: NSError | null) => void): NSProgress;

	/**
	 * @since 11.0
	 */
	loadFileRepresentationForTypeIdentifierCompletionHandler(typeIdentifier: string, completionHandler: (p1: NSURL | null, p2: NSError | null) => void): NSProgress;

	/**
	 * @since 11.0
	 */
	loadInPlaceFileRepresentationForTypeIdentifierCompletionHandler(typeIdentifier: string, completionHandler: (p1: NSURL | null, p2: boolean, p3: NSError | null) => void): NSProgress;

	/**
	 * @since 8.0
	 * @deprecated 27.0
	 */
	loadItemForTypeIdentifierOptionsCompletionHandler(typeIdentifier: string, options: NSDictionary<any, any> | null, completionHandler: (p1: NSSecureCoding | null, p2: NSError) => void | null): void;

	/**
	 * @since 11.0
	 */
	loadObjectOfClassCompletionHandler(aClass: typeof NSObject, completionHandler: (p1: NSItemProviderReading | null, p2: NSError | null) => void): NSProgress;

	/**
	 * @since 8.0
	 */
	loadPreviewImageWithOptionsCompletionHandler(options: NSDictionary<any, any>, completionHandler: (p1: NSSecureCoding | null, p2: NSError) => void): void;

	/**
	 * @since 11.0
	 */
	registerDataRepresentationForTypeIdentifierVisibilityLoadHandler(typeIdentifier: string, visibility: NSItemProviderRepresentationVisibility, loadHandler: (p1: (p1: NSData | null, p2: NSError | null) => void) => NSProgress | null): void;

	/**
	 * @since 11.0
	 */
	registerFileRepresentationForTypeIdentifierFileOptionsVisibilityLoadHandler(typeIdentifier: string, fileOptions: NSItemProviderFileOptions, visibility: NSItemProviderRepresentationVisibility, loadHandler: (p1: (p1: NSURL | null, p2: boolean, p3: NSError | null) => void) => NSProgress | null): void;

	/**
	 * @since 8.0
	 * @deprecated 27.0
	 */
	registerItemForTypeIdentifierLoadHandler(typeIdentifier: string, loadHandler: (p1: (p1: NSSecureCoding | null, p2: NSError) => void, p2: typeof NSObject, p3: NSDictionary<any, any>) => void): void;

	/**
	 * @since 11.0
	 */
	registerObjectOfClassVisibilityLoadHandler(aClass: typeof NSObject, visibility: NSItemProviderRepresentationVisibility, loadHandler: (p1: (p1: NSItemProviderWriting | null, p2: NSError | null) => void) => NSProgress | null): void;

	/**
	 * @since 11.0
	 */
	registerObjectVisibility(object: NSItemProviderWriting, visibility: NSItemProviderRepresentationVisibility): void;

	/**
	 * @since 11.0
	 */
	registeredTypeIdentifiersWithFileOptions(fileOptions: NSItemProviderFileOptions): NSArray<string>;
}

export namespace NSItemProvider {
	/** The initializer token objects NSItemProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { contentsOfURL: NSURL; } | { contentsOfURL: NSURL; contentType: UTType | null; openInPlace: boolean; coordinated: boolean; visibility: NSItemProviderRepresentationVisibility; } | { item: NSSecureCoding | null; typeIdentifier: string | null; } | { object: NSItemProviderWriting; };
}

/**
 * @since 8.0
 */
export const enum NSItemProviderErrorCode {

	UnknownError = -1,

	ItemUnavailableError = -1000,

	UnexpectedValueClassError = -1100,

	UnavailableCoercionError = -1200
}

/**
 * @since 8.0
 */
export var NSItemProviderErrorDomain: string;

/**
 * @since 11.0
 */
export const enum NSItemProviderFileOptions {

	OpenInPlace = 1
}

/**
 * @since 8.0
 */
export var NSItemProviderPreferredImageSizeKey: string;

/**
 * @since 11.0
 */
export interface NSItemProviderReading extends NSObjectProtocol {
}
export var NSItemProviderReading: {

	prototype: NSItemProviderReading;

	objectWithItemProviderDataTypeIdentifierError(data: NSData, typeIdentifier: string, error?: interop.Reference<NSError>): NSItemProviderReading;
};

/**
 * @since 11.0
 */
export const enum NSItemProviderRepresentationVisibility {

	All = 0,

	Team = 1,

	Group = 2,

	OwnProcess = 3
}

/**
 * @since 11.0
 */
export interface NSItemProviderWriting extends NSObjectProtocol {

	writableTypeIdentifiersForItemProvider?: NSArray<string>;

	itemProviderVisibilityForRepresentationWithTypeIdentifier?(typeIdentifier: string): NSItemProviderRepresentationVisibility;

	loadDataWithTypeIdentifierForItemProviderCompletionHandler(typeIdentifier: string, completionHandler: (p1: NSData | null, p2: NSError | null) => void): NSProgress | null;
}
export var NSItemProviderWriting: {

	prototype: NSItemProviderWriting;

	itemProviderVisibilityForRepresentationWithTypeIdentifier?(typeIdentifier: string): NSItemProviderRepresentationVisibility;
};

/**
 * @since 5.0
 */
export const enum NSJSONReadingOptions {

	MutableContainers = 1,

	MutableLeaves = 2,

	FragmentsAllowed = 4,

	JSON5Allowed = 8,

	TopLevelDictionaryAssumed = 16,

	AllowFragments = 4
}

/**
 * @since 5.0
 */
export class NSJSONSerialization extends NSObject {

	static JSONObjectWithDataOptionsError(data: NSData, opt: NSJSONReadingOptions, error?: interop.Reference<NSError>): any | null;

	static JSONObjectWithStreamOptionsError(stream: NSInputStream, opt: NSJSONReadingOptions, error?: interop.Reference<NSError>): any | null;

	static dataWithJSONObjectOptionsError(obj: any, opt: NSJSONWritingOptions, error?: interop.Reference<NSError>): NSData | null;

	static isValidJSONObject(obj: any): boolean;

	static writeJSONObjectToStreamOptionsError(obj: any, stream: NSOutputStream, opt: NSJSONWritingOptions, error?: interop.Reference<NSError>): number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSJSONSerialization.Initializers>);
}

export namespace NSJSONSerialization {
	/** The initializer token objects NSJSONSerialization answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 */
export const enum NSJSONWritingOptions {

	PrettyPrinted = 1,

	SortedKeys = 2,

	FragmentsAllowed = 4,

	WithoutEscapingSlashes = 8
}

/**
 * @since 2.0
 * @deprecated 8.0
 */
export var NSJapaneseCalendar: string;

export const NSJapaneseEUCStringEncoding: number;

export const enum NSKeyValueChange {

	Setting = 1,

	Insertion = 2,

	Removal = 3,

	Replacement = 4
}

export var NSKeyValueChangeIndexesKey: string;

export var NSKeyValueChangeKindKey: string;

export var NSKeyValueChangeNewKey: string;

/**
 * @since 2.0
 */
export var NSKeyValueChangeNotificationIsPriorKey: string;

export var NSKeyValueChangeOldKey: string;

export const enum NSKeyValueObservingOptions {

	New = 1,

	Old = 2,

	Initial = 4,

	Prior = 8
}

export const enum NSKeyValueSetMutationKind {

	UnionSetMutation = 1,

	MinusSetMutation = 2,

	IntersectSetMutation = 3,

	SetSetMutation = 4
}

/**
 * @since 18.0
 */
export class NSKeyValueSharedObservers extends NSObject {

	constructor(o: { observableClass: typeof NSObject; });

	constructor(args: interop.Args<{}, NSKeyValueSharedObservers.Initializers>);

	addSharedObserverForKeyOptionsContext(observer: NSObject, key: string, options: NSKeyValueObservingOptions, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

	initWithObservableClass(observableClass: typeof NSObject): this;

	snapshot(): NSKeyValueSharedObserversSnapshot;
}

export namespace NSKeyValueSharedObservers {
	/** The initializer token objects NSKeyValueSharedObservers answers to, for [interop.initializer.args]. */
	type Initializers = { observableClass: typeof NSObject; };
}

/**
 * @since 18.0
 */
export class NSKeyValueSharedObserversSnapshot extends NSObject {
}

export namespace NSKeyValueSharedObserversSnapshot {
	/** The initializer token objects NSKeyValueSharedObserversSnapshot answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const NSKeyValueValidationError: number;

/**
 * @since 7.0
 */
export var NSKeyedArchiveRootObjectKey: string;

export class NSKeyedArchiver extends NSCoder {

	/**
	 * @since 2.0
	 * @deprecated 12.0
	 */
	static archiveRootObjectToFile(rootObject: any, path: string): boolean;

	/**
	 * @since 2.0
	 * @deprecated 12.0
	 */
	static archivedDataWithRootObject(rootObject: any): NSData;

	/**
	 * @since 11.0
	 */
	static archivedDataWithRootObjectRequiringSecureCodingError(object: any, requiresSecureCoding: boolean, error?: interop.Reference<NSError>): NSData | null;

	static classNameForClass(cls: typeof NSObject): string | null;

	static setClassNameForClass(codedName: string | null, cls: typeof NSObject): void;

	delegate: NSKeyedArchiverDelegate | null;

	/**
	 * @since 10.0
	 */
	readonly encodedData: NSData;

	outputFormat: NSPropertyListFormat;

	/**
	 * @since 6.0
	 */
	requiresSecureCoding: boolean;

	constructor(); // inherited from NSObject

	/**
	 * @since 2.0
	 * @deprecated 12.0
	 */
	constructor(o: { forWritingWithMutableData: NSMutableData; });

	/**
	 * @since 11.0
	 */
	constructor(o: { requiringSecureCoding: boolean; });

	constructor(args: interop.Args<{}, NSKeyedArchiver.Initializers>);

	classNameForClass(cls: typeof NSObject): string | null;

	finishEncoding(): void;

	/**
	 * @since 2.0
	 * @deprecated 12.0
	 */
	initForWritingWithMutableData(data: NSMutableData): this;

	/**
	 * @since 11.0
	 */
	initRequiringSecureCoding(requiresSecureCoding: boolean): this;

	setClassNameForClass(codedName: string | null, cls: typeof NSObject): void;
}

export namespace NSKeyedArchiver {
	/** The initializer token objects NSKeyedArchiver answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { forWritingWithMutableData: NSMutableData; } | { requiringSecureCoding: boolean; };
}

export interface NSKeyedArchiverDelegate extends NSObjectProtocol {

	archiverDidEncodeObject?(archiver: NSKeyedArchiver, object: any | null): void;

	archiverDidFinish?(archiver: NSKeyedArchiver): void;

	archiverWillEncodeObject?(archiver: NSKeyedArchiver, object: any): any | null;

	archiverWillFinish?(archiver: NSKeyedArchiver): void;

	archiverWillReplaceObjectWithObject?(archiver: NSKeyedArchiver, object: any | null, newObject: any | null): void;
}
export var NSKeyedArchiverDelegate: {

	prototype: NSKeyedArchiverDelegate;
};

/**
 * @since 3.0
 * @deprecated 12.0
 */
export var NSKeyedUnarchiveFromDataTransformerName: string;

export class NSKeyedUnarchiver extends NSCoder {

	static classForClassName(codedName: string): typeof NSObject | null;

	static setClassForClassName(cls: typeof NSObject | null, codedName: string): void;

	/**
	 * @since 2.0
	 * @deprecated 12.0
	 */
	static unarchiveObjectWithData(data: NSData): any | null;

	/**
	 * @since 2.0
	 * @deprecated 12.0
	 */
	static unarchiveObjectWithFile(path: string): any | null;

	/**
	 * @since 2.0
	 * @deprecated 12.0
	 */
	static unarchiveTopLevelObjectWithDataError(data: NSData, error?: interop.Reference<NSError>): any | null;

	/**
	 * @since 14.0
	 */
	static unarchivedArrayOfObjectsOfClassFromDataError(cls: typeof NSObject, data: NSData, error?: interop.Reference<NSError>): NSArray<any> | null;

	/**
	 * @since 14.0
	 */
	static unarchivedArrayOfObjectsOfClassesFromDataError(classes: NSSet<typeof NSObject>, data: NSData, error?: interop.Reference<NSError>): NSArray<any> | null;

	/**
	 * @since 14.0
	 */
	static unarchivedDictionaryWithKeysOfClassObjectsOfClassFromDataError(keyCls: typeof NSObject, valueCls: typeof NSObject, data: NSData, error?: interop.Reference<NSError>): NSDictionary<any, any> | null;

	/**
	 * @since 14.0
	 */
	static unarchivedDictionaryWithKeysOfClassesObjectsOfClassesFromDataError(keyClasses: NSSet<typeof NSObject>, valueClasses: NSSet<typeof NSObject>, data: NSData, error?: interop.Reference<NSError>): NSDictionary<any, any> | null;

	/**
	 * @since 11.0
	 */
	static unarchivedObjectOfClassFromDataError(cls: typeof NSObject, data: NSData, error?: interop.Reference<NSError>): any | null;

	/**
	 * @since 11.0
	 */
	static unarchivedObjectOfClassesFromDataError(classes: NSSet<typeof NSObject>, data: NSData, error?: interop.Reference<NSError>): any | null;

	/**
	 * @since 9.0
	 */
	decodingFailurePolicy: NSDecodingFailurePolicy;

	delegate: NSKeyedUnarchiverDelegate | null;

	/**
	 * @since 6.0
	 */
	requiresSecureCoding: boolean;

	constructor(); // inherited from NSObject

	/**
	 * @since 11.0
	 */
	constructor(o: { forReadingFromData: NSData; });

	/**
	 * @since 2.0
	 * @deprecated 12.0
	 */
	constructor(o: { forReadingWithData: NSData; });

	constructor(args: interop.Args<{}, NSKeyedUnarchiver.Initializers>);

	classForClassName(codedName: string): typeof NSObject | null;

	finishDecoding(): void;

	/**
	 * @since 11.0
	 */
	initForReadingFromDataError(data: NSData, error?: interop.Reference<NSError>): this;

	/**
	 * @since 2.0
	 * @deprecated 12.0
	 */
	initForReadingWithData(data: NSData): this;

	setClassForClassName(cls: typeof NSObject | null, codedName: string): void;
}

export namespace NSKeyedUnarchiver {
	/** The initializer token objects NSKeyedUnarchiver answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { forReadingFromData: NSData; } | { forReadingWithData: NSData; };
}

export interface NSKeyedUnarchiverDelegate extends NSObjectProtocol {

	unarchiverCannotDecodeObjectOfClassNameOriginalClasses?(unarchiver: NSKeyedUnarchiver, name: string, classNames: NSArray<string> | string[]): typeof NSObject | null;

	unarchiverDidDecodeObject?(unarchiver: NSKeyedUnarchiver, object: any | null): any | null;

	unarchiverDidFinish?(unarchiver: NSKeyedUnarchiver): void;

	unarchiverWillFinish?(unarchiver: NSKeyedUnarchiver): void;

	unarchiverWillReplaceObjectWithObject?(unarchiver: NSKeyedUnarchiver, object: any, newObject: any): void;
}
export var NSKeyedUnarchiverDelegate: {

	prototype: NSKeyedUnarchiverDelegate;
};

/**
 * @since 15.0
 */
export var NSLanguageIdentifierAttributeName: string;

/**
 * @since 8.0
 */
export class NSLengthFormatter extends NSFormatter {

	forPersonHeightUse: boolean;

	numberFormatter: NSNumberFormatter;

	unitStyle: NSFormattingUnitStyle;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSLengthFormatter.Initializers>);

	stringFromMeters(numberInMeters: number): string;

	stringFromValueUnit(value: number, unit: NSLengthFormatterUnit): string;

	unitStringFromMetersUsedUnit(numberInMeters: number, unitp: interop.Pointer | interop.Reference<NSLengthFormatterUnit> | ArrayBufferLike | ArrayBufferView | null): string;

	unitStringFromValueUnit(value: number, unit: NSLengthFormatterUnit): string;
}

export namespace NSLengthFormatter {
	/** The initializer token objects NSLengthFormatter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export const enum NSLengthFormatterUnit {

	Millimeter = 8,

	Centimeter = 9,

	Meter = 11,

	Kilometer = 14,

	Inch = 1281,

	Foot = 1282,

	Yard = 1283,

	Mile = 1284
}

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagAdjective: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagAdverb: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagClassifier: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagCloseParenthesis: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagCloseQuote: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagConjunction: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagDash: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagDeterminer: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagIdiom: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagInterjection: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagNoun: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagNumber: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagOpenParenthesis: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagOpenQuote: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagOrganizationName: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagOther: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagOtherPunctuation: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagOtherWhitespace: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagOtherWord: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagParagraphBreak: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagParticle: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagPersonalName: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagPlaceName: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagPreposition: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagPronoun: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagPunctuation: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagSchemeLanguage: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagSchemeLemma: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagSchemeLexicalClass: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagSchemeNameType: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagSchemeNameTypeOrLexicalClass: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagSchemeScript: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagSchemeTokenType: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagSentenceTerminator: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagVerb: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagWhitespace: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagWord: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export var NSLinguisticTagWordJoiner: string;

/**
 * @since 5.0
 * @deprecated 100000
 */
export class NSLinguisticTagger extends NSObject {

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	static availableTagSchemesForLanguage(language: string): NSArray<string>;

	/**
	 * @since 11.0
	 * @deprecated 100000
	 */
	static availableTagSchemesForUnitLanguage(unit: NSLinguisticTaggerUnit, language: string): NSArray<string>;

	/**
	 * @since 11.0
	 * @deprecated 100000
	 */
	static dominantLanguageForString(string: string): string | null;

	/**
	 * @since 11.0
	 * @deprecated 100000
	 */
	static enumerateTagsForStringRangeUnitSchemeOptionsOrthographyUsingBlock(string: string, range: NSRange, unit: NSLinguisticTaggerUnit, scheme: string, options: NSLinguisticTaggerOptions, orthography: NSOrthography | null, block: (p1: string | null, p2: NSRange, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 11.0
	 * @deprecated 100000
	 */
	static tagForStringAtIndexUnitSchemeOrthographyTokenRange(string: string, charIndex: number, unit: NSLinguisticTaggerUnit, scheme: string, orthography: NSOrthography | null, tokenRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): string | null;

	/**
	 * @since 11.0
	 * @deprecated 100000
	 */
	static tagsForStringRangeUnitSchemeOptionsOrthographyTokenRanges(string: string, range: NSRange, unit: NSLinguisticTaggerUnit, scheme: string, options: NSLinguisticTaggerOptions, orthography: NSOrthography | null, tokenRanges: interop.Pointer | interop.Reference<NSArray<NSValue> | null> | ArrayBufferLike | ArrayBufferView | null): NSArray<string>;

	/**
	 * @since 11.0
	 * @deprecated 100000
	 */
	readonly dominantLanguage: string | null;

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	string: string | null;

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	readonly tagSchemes: NSArray<string>;

	constructor(); // inherited from NSObject

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	constructor(o: { tagSchemes: NSArray<string> | string[]; options: number; });

	constructor(args: interop.Args<{}, NSLinguisticTagger.Initializers>);

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	enumerateTagsInRangeSchemeOptionsUsingBlock(range: NSRange, tagScheme: string, opts: NSLinguisticTaggerOptions, block: (p1: string | null, p2: NSRange, p3: NSRange, p4: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 11.0
	 * @deprecated 100000
	 */
	enumerateTagsInRangeUnitSchemeOptionsUsingBlock(range: NSRange, unit: NSLinguisticTaggerUnit, scheme: string, options: NSLinguisticTaggerOptions, block: (p1: string | null, p2: NSRange, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	initWithTagSchemesOptions(tagSchemes: NSArray<string> | string[], opts: number): this;

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	orthographyAtIndexEffectiveRange(charIndex: number, effectiveRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): NSOrthography | null;

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	possibleTagsAtIndexSchemeTokenRangeSentenceRangeScores(charIndex: number, tagScheme: string, tokenRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null, sentenceRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null, scores: interop.Pointer | interop.Reference<NSArray<NSValue> | null> | ArrayBufferLike | ArrayBufferView | null): NSArray<string> | null;

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	sentenceRangeForRange(range: NSRange): NSRange;

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	setOrthographyRange(orthography: NSOrthography | null, range: NSRange): void;

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	stringEditedInRangeChangeInLength(newRange: NSRange, delta: number): void;

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	tagAtIndexSchemeTokenRangeSentenceRange(charIndex: number, scheme: string, tokenRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null, sentenceRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): string | null;

	/**
	 * @since 11.0
	 * @deprecated 100000
	 */
	tagAtIndexUnitSchemeTokenRange(charIndex: number, unit: NSLinguisticTaggerUnit, scheme: string, tokenRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): string | null;

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	tagsInRangeSchemeOptionsTokenRanges(range: NSRange, tagScheme: string, opts: NSLinguisticTaggerOptions, tokenRanges: interop.Pointer | interop.Reference<NSArray<NSValue> | null> | ArrayBufferLike | ArrayBufferView | null): NSArray<string>;

	/**
	 * @since 11.0
	 * @deprecated 100000
	 */
	tagsInRangeUnitSchemeOptionsTokenRanges(range: NSRange, unit: NSLinguisticTaggerUnit, scheme: string, options: NSLinguisticTaggerOptions, tokenRanges: interop.Pointer | interop.Reference<NSArray<NSValue> | null> | ArrayBufferLike | ArrayBufferView | null): NSArray<string>;

	/**
	 * @since 11.0
	 * @deprecated 100000
	 */
	tokenRangeAtIndexUnit(charIndex: number, unit: NSLinguisticTaggerUnit): NSRange;
}

export namespace NSLinguisticTagger {
	/** The initializer token objects NSLinguisticTagger answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { tagSchemes: NSArray<string> | string[]; options: number; };
}

export const enum NSLinguisticTaggerOptions {

	OmitWords = 1,

	OmitPunctuation = 2,

	OmitWhitespace = 4,

	OmitOther = 8,

	JoinNames = 16
}

export const enum NSLinguisticTaggerUnit {

	Word = 0,

	Sentence = 1,

	Paragraph = 2,

	Document = 3
}

/**
 * @since 13.0
 */
export class NSListFormatter extends NSFormatter {

	static localizedStringByJoiningStrings(strings: NSArray<string> | string[]): string;

	itemFormatter: NSFormatter | null;

	locale: NSLocale;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSListFormatter.Initializers>);

	stringFromItems(items: NSArray<any> | any[]): string | null;
}

export namespace NSListFormatter {
	/** The initializer token objects NSListFormatter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export var NSListItemDelimiterAttributeName: string;

export var NSLoadedClasses: string;

export class NSLocale extends NSObject implements NSCopying, NSSecureCoding {

	static canonicalLanguageIdentifierFromString(string: string): string;

	static canonicalLocaleIdentifierFromString(string: string): string;

	/**
	 * @since 4.0
	 */
	static characterDirectionForLanguage(isoLangCode: string): NSLocaleLanguageDirection;

	static componentsFromLocaleIdentifier(string: string): NSDictionary<string, string>;

	/**
	 * @since 4.0
	 */
	static lineDirectionForLanguage(isoLangCode: string): NSLocaleLanguageDirection;

	static localeIdentifierFromComponents(dict: NSDictionary<string, string>): string;

	/**
	 * @since 4.0
	 */
	static localeIdentifierFromWindowsLocaleCode(lcid: number): string | null;

	/**
	 * @since 4.0
	 */
	static localeWithLocaleIdentifier(ident: string): NSLocale;

	/**
	 * @since 4.0
	 */
	static windowsLocaleCodeFromLocaleIdentifier(localeIdentifier: string): number;

	/**
	 * @since 10.0
	 */
	readonly alternateQuotationBeginDelimiter: string;

	/**
	 * @since 10.0
	 */
	readonly alternateQuotationEndDelimiter: string;

	/**
	 * @since 10.0
	 */
	readonly calendarIdentifier: string;

	/**
	 * @since 10.0
	 */
	readonly collationIdentifier: string | null;

	/**
	 * @since 10.0
	 */
	readonly collatorIdentifier: string;

	/**
	 * @since 10.0
	 * @deprecated 100000
	 */
	readonly countryCode: string | null;

	/**
	 * @since 10.0
	 */
	readonly currencyCode: string | null;

	/**
	 * @since 10.0
	 */
	readonly currencySymbol: string;

	/**
	 * @since 10.0
	 */
	readonly decimalSeparator: string;

	/**
	 * @since 10.0
	 */
	readonly exemplarCharacterSet: NSCharacterSet;

	/**
	 * @since 10.0
	 */
	readonly groupingSeparator: string;

	/**
	 * @since 10.0
	 */
	readonly languageCode: string;

	/**
	 * @since 17.0
	 */
	readonly languageIdentifier: string;

	readonly localeIdentifier: string;

	/**
	 * @since 10.0
	 */
	readonly quotationBeginDelimiter: string;

	/**
	 * @since 10.0
	 */
	readonly quotationEndDelimiter: string;

	/**
	 * @since 17.0
	 */
	readonly regionCode: string | null;

	/**
	 * @since 10.0
	 */
	readonly scriptCode: string | null;

	/**
	 * @since 10.0
	 */
	readonly usesMetricSystem: boolean;

	/**
	 * @since 10.0
	 */
	readonly variantCode: string | null;

	static readonly ISOCountryCodes: NSArray<string>;

	static readonly ISOCurrencyCodes: NSArray<string>;

	static readonly ISOLanguageCodes: NSArray<string>;

	/**
	 * @since 2.0
	 */
	static readonly autoupdatingCurrentLocale: NSLocale;

	static readonly availableLocaleIdentifiers: NSArray<string>;

	/**
	 * @since 2.0
	 */
	static readonly commonISOCurrencyCodes: NSArray<string>;

	static readonly currentLocale: NSLocale;

	/**
	 * @since 2.0
	 */
	static readonly preferredLanguages: NSArray<string>;

	static readonly systemLocale: NSLocale;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { localeIdentifier: string; });

	constructor(args: interop.Args<{}, NSLocale.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	displayNameForKeyValue(key: string, value: any): string | null;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithLocaleIdentifier(string: string): this;

	/**
	 * @since 10.0
	 */
	localizedStringForCalendarIdentifier(calendarIdentifier: string): string | null;

	/**
	 * @since 10.0
	 */
	localizedStringForCollationIdentifier(collationIdentifier: string): string | null;

	/**
	 * @since 10.0
	 */
	localizedStringForCollatorIdentifier(collatorIdentifier: string): string | null;

	/**
	 * @since 10.0
	 */
	localizedStringForCountryCode(countryCode: string): string | null;

	/**
	 * @since 10.0
	 */
	localizedStringForCurrencyCode(currencyCode: string): string | null;

	/**
	 * @since 10.0
	 */
	localizedStringForLanguageCode(languageCode: string): string | null;

	/**
	 * @since 10.0
	 */
	localizedStringForLocaleIdentifier(localeIdentifier: string): string;

	/**
	 * @since 10.0
	 */
	localizedStringForScriptCode(scriptCode: string): string | null;

	/**
	 * @since 10.0
	 */
	localizedStringForVariantCode(variantCode: string): string | null;

	objectForKey(key: string): any | null;
}

export namespace NSLocale {
	/** The initializer token objects NSLocale answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { localeIdentifier: string; };
}

/**
 * @since 4.0
 */
export var NSLocaleAlternateQuotationBeginDelimiterKey: string;

/**
 * @since 4.0
 */
export var NSLocaleAlternateQuotationEndDelimiterKey: string;

export var NSLocaleCalendar: string;

export var NSLocaleCollationIdentifier: string;

/**
 * @since 4.0
 */
export var NSLocaleCollatorIdentifier: string;

export var NSLocaleCountryCode: string;

export var NSLocaleCurrencyCode: string;

export var NSLocaleCurrencySymbol: string;

export var NSLocaleDecimalSeparator: string;

export var NSLocaleExemplarCharacterSet: string;

export var NSLocaleGroupingSeparator: string;

export var NSLocaleIdentifier: string;

export var NSLocaleLanguageCode: string;

export const enum NSLocaleLanguageDirection {

	Unknown = 0,

	LeftToRight = 1,

	RightToLeft = 2,

	TopToBottom = 3,

	BottomToTop = 4
}

export var NSLocaleMeasurementSystem: string;

/**
 * @since 4.0
 */
export var NSLocaleQuotationBeginDelimiterKey: string;

/**
 * @since 4.0
 */
export var NSLocaleQuotationEndDelimiterKey: string;

export var NSLocaleScriptCode: string;

export var NSLocaleUsesMetricSystem: string;

export var NSLocaleVariantCode: string;

export var NSLocalizedDescriptionKey: string;

/**
 * @since 11.0
 */
export var NSLocalizedFailureErrorKey: string;

export var NSLocalizedFailureReasonErrorKey: string;

/**
 * @since 18.0
 */
export var NSLocalizedNumberFormatAttributeName: string;

/**
 * @since 18.0
 */
export class NSLocalizedNumberFormatRule extends NSObject implements NSCopying, NSSecureCoding {

	static automatic(): NSLocalizedNumberFormatRule;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSLocalizedNumberFormatRule.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NSLocalizedNumberFormatRule {
	/** The initializer token objects NSLocalizedNumberFormatRule answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

export var NSLocalizedRecoveryOptionsErrorKey: string;

export var NSLocalizedRecoverySuggestionErrorKey: string;

export class NSLock extends NSObject implements NSLocking {

	/**
	 * @since 2.0
	 */
	name: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSLock.Initializers>);

	lock(): void;

	lockBeforeDate(limit: Date): boolean;

	tryLock(): boolean;

	unlock(): void;
}

export namespace NSLock {
	/** The initializer token objects NSLock answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface NSLocking {

	lock(): void;

	unlock(): void;
}
export var NSLocking: {

	prototype: NSLocking;
};

export function NSLogPageSize(): number;

export const NSMACHOperatingSystem: number;

export const NSMacOSRomanStringEncoding: number;

export var NSMachErrorDomain: string;

export class NSMachPort extends NSPort {

	static portWithMachPort(machPort: number): NSPort;

	/**
	 * @since 2.0
	 */
	static portWithMachPortOptions(machPort: number, f: NSMachPortOptions): NSPort;

	readonly machPort: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { machPort: number; });

	/**
	 * @since 2.0
	 */
	constructor(o: { machPort: number; options: NSMachPortOptions; });

	constructor(args: interop.Args<{}, NSMachPort.Initializers>);

	delegate(): NSMachPortDelegate | null;

	initWithMachPort(machPort: number): this;

	/**
	 * @since 2.0
	 */
	initWithMachPortOptions(machPort: number, f: NSMachPortOptions): this;

	setDelegate(anObject: NSMachPortDelegate | null): void;
}

export namespace NSMachPort {
	/** The initializer token objects NSMachPort answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { machPort: number; } | { machPort: number; options: NSMachPortOptions; };
}

export interface NSMachPortDelegate extends NSPortDelegate {

	handleMachMessage?(msg: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;
}
export var NSMachPortDelegate: {

	prototype: NSMachPortDelegate;
};

/**
 * @since 2.0
 */
export const enum NSMachPortOptions {

	DeallocateNone = 0,

	DeallocateSendRight = 1,

	DeallocateReceiveRight = 2
}

export function NSMakeCollectable(cf: any | null): any | null;

export var NSMallocException: string;

export interface NSMapEnumerator {
	_pi: number;
	_si: number;
	_bs: interop.Pointer | interop.Reference<any> | null;
}
export var NSMapEnumerator: interop.StructType<NSMapEnumerator>;

export function NSMapGet(table: NSMapTable<any, any>, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function NSMapInsert(table: NSMapTable<any, any>, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function NSMapInsertIfAbsent(table: NSMapTable<any, any>, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): interop.Pointer | interop.Reference<any> | null;

export function NSMapInsertKnownAbsent(table: NSMapTable<any, any>, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

export function NSMapMember(table: NSMapTable<any, any>, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, originalKey: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

export function NSMapRemove(table: NSMapTable<any, any>, key: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 6.0
 */
export class NSMapTable<KeyType, ObjectType> extends NSObject implements NSCopying, NSFastEnumeration, NSSecureCoding {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<KeyType, ObjectType>(): NSMapTable<KeyType, ObjectType>; // inherited from NSObject

	static mapTableWithKeyOptionsValueOptions<KeyType, ObjectType>(keyOptions: NSPointerFunctionsOptions, valueOptions: NSPointerFunctionsOptions): NSMapTable<any, any>;

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<KeyType, ObjectType>(): NSMapTable<KeyType, ObjectType>; // inherited from NSObject

	/**
	 * @since 6.0
	 */
	static strongToStrongObjectsMapTable<KeyType, ObjectType>(): NSMapTable<any, any>;

	/**
	 * @since 6.0
	 */
	static strongToWeakObjectsMapTable<KeyType, ObjectType>(): NSMapTable<any, any>;

	/**
	 * @since 6.0
	 */
	static weakToStrongObjectsMapTable<KeyType, ObjectType>(): NSMapTable<any, any>;

	/**
	 * @since 6.0
	 */
	static weakToWeakObjectsMapTable<KeyType, ObjectType>(): NSMapTable<any, any>;

	readonly count: number;

	readonly keyPointerFunctions: NSPointerFunctions;

	readonly valuePointerFunctions: NSPointerFunctions;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { keyOptions: NSPointerFunctionsOptions; valueOptions: NSPointerFunctionsOptions; capacity: number; });

	constructor(o: { keyPointerFunctions: NSPointerFunctions; valuePointerFunctions: NSPointerFunctions; capacity: number; });

	constructor(args: interop.Args<{}, NSMapTable.Initializers<KeyType, ObjectType>>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	dictionaryRepresentation(): NSDictionary<any, any>;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithKeyOptionsValueOptionsCapacity(keyOptions: NSPointerFunctionsOptions, valueOptions: NSPointerFunctionsOptions, initialCapacity: number): this;

	initWithKeyPointerFunctionsValuePointerFunctionsCapacity(keyFunctions: NSPointerFunctions, valueFunctions: NSPointerFunctions, initialCapacity: number): this;

	keyEnumerator(): NSEnumerator<any>;

	objectEnumerator(): NSEnumerator<any> | null;

	objectForKey(aKey: any | null): any | null;

	removeAllObjects(): void;

	removeObjectForKey(aKey: any | null): void;

	setObjectForKey(anObject: any | null, aKey: any | null): void;
}

export namespace NSMapTable {
	/** The initializer token objects NSMapTable answers to, for [interop.initializer.args]. */
	type Initializers<KeyType, ObjectType> = Record<string, never> | { coder: NSCoder; } | { keyOptions: NSPointerFunctionsOptions; valueOptions: NSPointerFunctionsOptions; capacity: number; } | { keyPointerFunctions: NSPointerFunctions; valuePointerFunctions: NSPointerFunctions; capacity: number; };
}

/**
 * @since 6.0
 */
export var NSMapTableCopyIn: NSPointerFunctionsOptions;

export interface NSMapTableKeyCallBacks {
	hash: interop.FunctionReference<(p1: NSMapTable<any, any>, p2: interop.Pointer | interop.Reference<any> | null) => number> | null;
	isEqual: interop.FunctionReference<(p1: NSMapTable<any, any>, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.Pointer | interop.Reference<any> | null) => boolean> | null;
	retain: interop.FunctionReference<(p1: NSMapTable<any, any>, p2: interop.Pointer | interop.Reference<any> | null) => void> | null;
	release: interop.FunctionReference<(p1: NSMapTable<any, any>, p2: interop.Pointer | interop.Reference<any> | null) => void> | null;
	describe: interop.FunctionReference<(p1: NSMapTable<any, any>, p2: interop.Pointer | interop.Reference<any> | null) => string | null> | null;
	notAKeyMarker: interop.Pointer | interop.Reference<any> | null;
}
export var NSMapTableKeyCallBacks: interop.StructType<NSMapTableKeyCallBacks>;

/**
 * @since 6.0
 */
export var NSMapTableObjectPointerPersonality: NSPointerFunctionsOptions;

/**
 * @since 6.0
 */
export var NSMapTableStrongMemory: NSPointerFunctionsOptions;

export interface NSMapTableValueCallBacks {
	retain: interop.FunctionReference<(p1: NSMapTable<any, any>, p2: interop.Pointer | interop.Reference<any> | null) => void> | null;
	release: interop.FunctionReference<(p1: NSMapTable<any, any>, p2: interop.Pointer | interop.Reference<any> | null) => void> | null;
	describe: interop.FunctionReference<(p1: NSMapTable<any, any>, p2: interop.Pointer | interop.Reference<any> | null) => string | null> | null;
}
export var NSMapTableValueCallBacks: interop.StructType<NSMapTableValueCallBacks>;

/**
 * @since 6.0
 */
export var NSMapTableWeakMemory: NSPointerFunctionsOptions;

/**
 * @since 16.0
 */
export var NSMarkdownSourcePositionAttributeName: string;

/**
 * @since 8.0
 */
export class NSMassFormatter extends NSFormatter {

	forPersonMassUse: boolean;

	numberFormatter: NSNumberFormatter;

	unitStyle: NSFormattingUnitStyle;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSMassFormatter.Initializers>);

	stringFromKilograms(numberInKilograms: number): string;

	stringFromValueUnit(value: number, unit: NSMassFormatterUnit): string;

	unitStringFromKilogramsUsedUnit(numberInKilograms: number, unitp: interop.Pointer | interop.Reference<NSMassFormatterUnit> | ArrayBufferLike | ArrayBufferView | null): string;

	unitStringFromValueUnit(value: number, unit: NSMassFormatterUnit): string;
}

export namespace NSMassFormatter {
	/** The initializer token objects NSMassFormatter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export const enum NSMassFormatterUnit {

	Gram = 11,

	Kilogram = 14,

	Ounce = 1537,

	Pound = 1538,

	Stone = 1539
}

export const enum NSMatchingFlags {

	Progress = 1,

	Completed = 2,

	HitEnd = 4,

	RequiredEnd = 8,

	InternalError = 16
}

export const enum NSMatchingOptions {

	ReportProgress = 1,

	ReportCompletion = 2,

	Anchored = 4,

	WithTransparentBounds = 8,

	WithoutAnchoringBounds = 16
}

export var NSMaximumKeyValueOperator: string;

/**
 * @since 10.0
 */
export class NSMeasurement<UnitType> extends NSObject implements NSCopying, NSSecureCoding {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<UnitType>(): NSMeasurement<UnitType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<UnitType>(): NSMeasurement<UnitType>; // inherited from NSObject

	readonly doubleValue: number;

	readonly unit: NSUnit;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { doubleValue: number; unit: NSUnit; });

	constructor(args: interop.Args<{}, NSMeasurement.Initializers<UnitType>>);

	canBeConvertedToUnit(unit: NSUnit): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithDoubleValueUnit(doubleValue: number, unit: NSUnit): this;

	measurementByAddingMeasurement(measurement: NSMeasurement<NSUnit>): NSMeasurement<NSUnit>;

	measurementByConvertingToUnit(unit: NSUnit): NSMeasurement<any>;

	measurementBySubtractingMeasurement(measurement: NSMeasurement<NSUnit>): NSMeasurement<NSUnit>;
}

export namespace NSMeasurement {
	/** The initializer token objects NSMeasurement answers to, for [interop.initializer.args]. */
	type Initializers<UnitType> = { coder: NSCoder; } | { doubleValue: number; unit: NSUnit; };
}

/**
 * @since 10.0
 */
export class NSMeasurementFormatter extends NSFormatter implements NSSecureCoding {

	locale: NSLocale;

	numberFormatter: NSNumberFormatter;

	unitOptions: NSMeasurementFormatterUnitOptions;

	unitStyle: NSFormattingUnitStyle;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSMeasurementFormatter.Initializers>);

	stringFromMeasurement(measurement: NSMeasurement<any>): string;

	stringFromUnit(unit: NSUnit): string;
}

export namespace NSMeasurementFormatter {
	/** The initializer token objects NSMeasurementFormatter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export const enum NSMeasurementFormatterUnitOptions {

	ProvidedUnit = 1,

	NaturalScale = 2,

	TemperatureWithoutUnit = 4
}

export class NSMessagePort extends NSPort {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSMessagePort.Initializers>);
}

export namespace NSMessagePort {
	/** The initializer token objects NSMessagePort answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 5.0
 */
export class NSMetadataItem extends NSObject {

	readonly attributes: NSArray<string>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSMetadataItem.Initializers>);

	valueForAttribute(key: string): any | null;

	valuesForAttributes(keys: NSArray<string> | string[]): NSDictionary<string, any> | null;
}

export namespace NSMetadataItem {
	/** The initializer token objects NSMetadataItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export var NSMetadataItemContentTypeKey: string;

/**
 * @since 8.0
 */
export var NSMetadataItemContentTypeTreeKey: string;

/**
 * @since 5.0
 */
export var NSMetadataItemDisplayNameKey: string;

/**
 * @since 5.0
 */
export var NSMetadataItemFSContentChangeDateKey: string;

/**
 * @since 5.0
 */
export var NSMetadataItemFSCreationDateKey: string;

/**
 * @since 5.0
 */
export var NSMetadataItemFSNameKey: string;

/**
 * @since 5.0
 */
export var NSMetadataItemFSSizeKey: string;

/**
 * @since 5.0
 */
export var NSMetadataItemIsUbiquitousKey: string;

/**
 * @since 5.0
 */
export var NSMetadataItemPathKey: string;

/**
 * @since 5.0
 */
export var NSMetadataItemURLKey: string;

/**
 * @since 5.0
 */
export class NSMetadataQuery extends NSObject {

	delegate: NSMetadataQueryDelegate | null;

	readonly gathering: boolean;

	readonly groupedResults: NSArray<NSMetadataQueryResultGroup>;

	groupingAttributes: NSArray<string> | null;

	notificationBatchingInterval: number;

	/**
	 * @since 7.0
	 */
	operationQueue: NSOperationQueue | null;

	predicate: NSPredicate | null;

	readonly resultCount: number;

	readonly results: NSArray<any>;

	/**
	 * @since 7.0
	 */
	searchItems: NSArray<any> | null;

	searchScopes: NSArray<any>;

	sortDescriptors: NSArray<NSSortDescriptor>;

	readonly started: boolean;

	readonly stopped: boolean;

	valueListAttributes: NSArray<string>;

	readonly valueLists: NSDictionary<string, NSArray<NSMetadataQueryAttributeValueTuple>>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSMetadataQuery.Initializers>);

	disableUpdates(): void;

	enableUpdates(): void;

	/**
	 * @since 7.0
	 */
	enumerateResultsUsingBlock(block: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 7.0
	 */
	enumerateResultsWithOptionsUsingBlock(opts: NSEnumerationOptions, block: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	indexOfResult(result: any): number;

	resultAtIndex(idx: number): any;

	startQuery(): boolean;

	stopQuery(): void;

	valueOfAttributeForResultAtIndex(attrName: string, idx: number): any | null;
}

export namespace NSMetadataQuery {
	/** The initializer token objects NSMetadataQuery answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 8.0
 */
export var NSMetadataQueryAccessibleUbiquitousExternalDocumentsScope: string;

/**
 * @since 5.0
 */
export class NSMetadataQueryAttributeValueTuple extends NSObject {

	readonly attribute: string;

	readonly count: number;

	readonly value: any | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSMetadataQueryAttributeValueTuple.Initializers>);
}

export namespace NSMetadataQueryAttributeValueTuple {
	/** The initializer token objects NSMetadataQueryAttributeValueTuple answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface NSMetadataQueryDelegate extends NSObjectProtocol {

	metadataQueryReplacementObjectForResultObject?(query: NSMetadataQuery, result: NSMetadataItem): any;

	metadataQueryReplacementValueForAttributeValue?(query: NSMetadataQuery, attrName: string, attrValue: any): any;
}
export var NSMetadataQueryDelegate: {

	prototype: NSMetadataQueryDelegate;
};

/**
 * @since 5.0
 */
export var NSMetadataQueryDidFinishGatheringNotification: string;

/**
 * @since 5.0
 */
export var NSMetadataQueryDidStartGatheringNotification: string;

/**
 * @since 5.0
 */
export var NSMetadataQueryDidUpdateNotification: string;

/**
 * @since 5.0
 */
export var NSMetadataQueryGatheringProgressNotification: string;

/**
 * @since 5.0
 */
export var NSMetadataQueryResultContentRelevanceAttribute: string;

/**
 * @since 5.0
 */
export class NSMetadataQueryResultGroup extends NSObject {

	readonly attribute: string;

	readonly resultCount: number;

	readonly results: NSArray<any>;

	readonly subgroups: NSArray<NSMetadataQueryResultGroup> | null;

	readonly value: any;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSMetadataQueryResultGroup.Initializers>);

	resultAtIndex(idx: number): any;
}

export namespace NSMetadataQueryResultGroup {
	/** The initializer token objects NSMetadataQueryResultGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 */
export var NSMetadataQueryUbiquitousDataScope: string;

/**
 * @since 5.0
 */
export var NSMetadataQueryUbiquitousDocumentsScope: string;

/**
 * @since 8.0
 */
export var NSMetadataQueryUpdateAddedItemsKey: string;

/**
 * @since 8.0
 */
export var NSMetadataQueryUpdateChangedItemsKey: string;

/**
 * @since 8.0
 */
export var NSMetadataQueryUpdateRemovedItemsKey: string;

/**
 * @since 8.0
 */
export var NSMetadataUbiquitousItemContainerDisplayNameKey: string;

/**
 * @since 8.0
 */
export var NSMetadataUbiquitousItemDownloadRequestedKey: string;

/**
 * @since 7.0
 */
export var NSMetadataUbiquitousItemDownloadingErrorKey: string;

/**
 * @since 7.0
 */
export var NSMetadataUbiquitousItemDownloadingStatusCurrent: string;

/**
 * @since 7.0
 */
export var NSMetadataUbiquitousItemDownloadingStatusDownloaded: string;

/**
 * @since 7.0
 */
export var NSMetadataUbiquitousItemDownloadingStatusKey: string;

/**
 * @since 7.0
 */
export var NSMetadataUbiquitousItemDownloadingStatusNotDownloaded: string;

/**
 * @since 5.0
 */
export var NSMetadataUbiquitousItemHasUnresolvedConflictsKey: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var NSMetadataUbiquitousItemIsDownloadedKey: string;

/**
 * @since 5.0
 */
export var NSMetadataUbiquitousItemIsDownloadingKey: string;

/**
 * @since 8.0
 */
export var NSMetadataUbiquitousItemIsExternalDocumentKey: string;

/**
 * @since 10.0
 */
export var NSMetadataUbiquitousItemIsSharedKey: string;

/**
 * @since 5.0
 */
export var NSMetadataUbiquitousItemIsUploadedKey: string;

/**
 * @since 5.0
 */
export var NSMetadataUbiquitousItemIsUploadingKey: string;

/**
 * @since 5.0
 */
export var NSMetadataUbiquitousItemPercentDownloadedKey: string;

/**
 * @since 5.0
 */
export var NSMetadataUbiquitousItemPercentUploadedKey: string;

/**
 * @since 8.0
 */
export var NSMetadataUbiquitousItemURLInLocalContainerKey: string;

/**
 * @since 7.0
 */
export var NSMetadataUbiquitousItemUploadingErrorKey: string;

/**
 * @since 10.0
 */
export var NSMetadataUbiquitousSharedItemCurrentUserPermissionsKey: string;

/**
 * @since 10.0
 */
export var NSMetadataUbiquitousSharedItemCurrentUserRoleKey: string;

/**
 * @since 10.0
 */
export var NSMetadataUbiquitousSharedItemMostRecentEditorNameComponentsKey: string;

/**
 * @since 10.0
 */
export var NSMetadataUbiquitousSharedItemOwnerNameComponentsKey: string;

/**
 * @since 10.0
 */
export var NSMetadataUbiquitousSharedItemPermissionsReadOnly: string;

/**
 * @since 10.0
 */
export var NSMetadataUbiquitousSharedItemPermissionsReadWrite: string;

/**
 * @since 10.0
 */
export var NSMetadataUbiquitousSharedItemRoleOwner: string;

/**
 * @since 10.0
 */
export var NSMetadataUbiquitousSharedItemRoleParticipant: string;

export class NSMethodSignature extends NSObject {

	static signatureWithObjCTypes(types: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSMethodSignature | null;

	readonly frameLength: number;

	readonly methodReturnLength: number;

	readonly methodReturnType: interop.Pointer | interop.Reference<any> | null;

	readonly numberOfArguments: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSMethodSignature.Initializers>);

	getArgumentTypeAtIndex(idx: number): interop.Pointer | interop.Reference<any> | null;

	isOneway(): boolean;
}

export namespace NSMethodSignature {
	/** The initializer token objects NSMethodSignature answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export var NSMinimumKeyValueOperator: string;

/**
 * @since 15.0
 */
export class NSMorphology extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 17.0
	 */
	definiteness: NSGrammaticalDefiniteness;

	/**
	 * @since 17.0
	 */
	determination: NSGrammaticalDetermination;

	/**
	 * @since 17.0
	 */
	grammaticalCase: NSGrammaticalCase;

	grammaticalGender: NSGrammaticalGender;

	/**
	 * @since 17.0
	 */
	grammaticalPerson: NSGrammaticalPerson;

	number: NSGrammaticalNumber;

	partOfSpeech: NSGrammaticalPartOfSpeech;

	/**
	 * @since 17.0
	 */
	pronounType: NSGrammaticalPronounType;

	/**
	 * @since 15.0
	 */
	readonly unspecified: boolean;

	/**
	 * @since 15.0
	 */
	static readonly userMorphology: NSMorphology;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSMorphology.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 15.0
	 * @deprecated 17.0
	 */
	customPronounForLanguage(language: string): NSMorphologyCustomPronoun | null;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 15.0
	 * @deprecated 17.0
	 */
	setCustomPronounForLanguageError(features: NSMorphologyCustomPronoun | null, language: string, error?: interop.Reference<NSError>): boolean;
}

export namespace NSMorphology {
	/** The initializer token objects NSMorphology answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export var NSMorphologyAttributeName: string;

/**
 * @since 15.0
 * @deprecated 17.0
 */
export class NSMorphologyCustomPronoun extends NSObject implements NSCopying, NSSecureCoding {

	static isSupportedForLanguage(language: string): boolean;

	static requiredKeysForLanguage(language: string): NSArray<string>;

	objectForm: string | null;

	possessiveAdjectiveForm: string | null;

	possessiveForm: string | null;

	reflexiveForm: string | null;

	subjectForm: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSMorphologyCustomPronoun.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NSMorphologyCustomPronoun {
	/** The initializer token objects NSMorphologyCustomPronoun answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class NSMorphologyPronoun extends NSObject implements NSCopying, NSSecureCoding {

	readonly dependentMorphology: NSMorphology | null;

	readonly morphology: NSMorphology;

	readonly pronoun: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { pronoun: string; morphology: NSMorphology; dependentMorphology: NSMorphology | null; });

	constructor(args: interop.Args<{}, NSMorphologyPronoun.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithPronounMorphologyDependentMorphology(pronoun: string, morphology: NSMorphology, dependentMorphology: NSMorphology | null): this;
}

export namespace NSMorphologyPronoun {
	/** The initializer token objects NSMorphologyPronoun answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { pronoun: string; morphology: NSMorphology; dependentMorphology: NSMorphology | null; };
}

/**
 * @since 14.5
 */
export var NSMultipleUnderlyingErrorsKey: string;

export class NSMutableArray<ObjectType> extends NSArray<any> {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ObjectType>(): NSMutableArray<ObjectType>; // inherited from NSObject

	static array<ObjectType>(): NSMutableArray<ObjectType>; // inherited from NSArray

	static arrayWithArray<ObjectType>(array: NSArray<any> | any[]): NSMutableArray<ObjectType>; // inherited from NSArray

	static arrayWithCapacity<ObjectType>(numItems: number): NSMutableArray<ObjectType>;

	static arrayWithContentsOfFile<ObjectType>(path: string): NSMutableArray<any> | null;

	static arrayWithContentsOfURL<ObjectType>(url: NSURL): NSMutableArray<any> | null;

	static arrayWithObject<ObjectType>(anObject: any): NSMutableArray<ObjectType>; // inherited from NSArray

	static arrayWithObjects<ObjectType>(firstObj: any): NSMutableArray<ObjectType>; // inherited from NSArray

	static arrayWithObjectsCount<ObjectType>(objects: interop.Reference<any>, cnt: number): NSMutableArray<ObjectType>; // inherited from NSArray

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ObjectType>(): NSMutableArray<ObjectType>; // inherited from NSObject

	constructor(); // inherited from NSObject

	constructor(o: { array: NSArray<any> | any[]; }); // inherited from NSArray

	constructor(o: { array: NSArray<any> | any[]; copyItems: boolean; }); // inherited from NSArray

	constructor(o: { capacity: number; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	constructor(o: { contentsOfFile: string; }); // inherited from NSArray

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	constructor(o: { contentsOfURL: NSURL; }); // inherited from NSArray

	constructor(o: { objects: any; }); // inherited from NSArray

	constructor(o: { objects: interop.Reference<any> | null; count: number; }); // inherited from NSArray

	constructor(args: interop.Args<{}, NSMutableArray.Initializers<ObjectType>>);

	addObject(anObject: any): void;

	addObjectsFromArray(otherArray: NSArray<any> | any[]): void;

	applyDifference(difference: NSOrderedCollectionDifference<any>): void;

	exchangeObjectAtIndexWithObjectAtIndex(idx1: number, idx2: number): void;

	filterUsingPredicate(predicate: NSPredicate): void;

	initWithCapacity(numItems: number): this;

	insertObjectAtIndex(anObject: any, index: number): void;

	insertObjectsAtIndexes(objects: NSArray<any> | any[], indexes: NSIndexSet): void;

	removeAllObjects(): void;

	removeLastObject(): void;

	removeObject(anObject: any): void;

	removeObjectAtIndex(index: number): void;

	removeObjectIdenticalTo(anObject: any): void;

	removeObjectIdenticalToInRange(anObject: any, range: NSRange): void;

	removeObjectInRange(anObject: any, range: NSRange): void;

	removeObjectsAtIndexes(indexes: NSIndexSet): void;

	/**
	 * @since 2.0
	 * @deprecated 4.0
	 */
	removeObjectsFromIndicesNumIndices(indices: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, cnt: number): void;

	removeObjectsInArray(otherArray: NSArray<any> | any[]): void;

	removeObjectsInRange(range: NSRange): void;

	replaceObjectAtIndexWithObject(index: number, anObject: any): void;

	replaceObjectsAtIndexesWithObjects(indexes: NSIndexSet, objects: NSArray<any> | any[]): void;

	replaceObjectsInRangeWithObjectsFromArray(range: NSRange, otherArray: NSArray<any> | any[]): void;

	replaceObjectsInRangeWithObjectsFromArrayRange(range: NSRange, otherArray: NSArray<any> | any[], otherRange: NSRange): void;

	setArray(otherArray: NSArray<any> | any[]): void;

	/**
	 * @since 6.0
	 */
	setObjectAtIndexedSubscript(obj: any, idx: number): void;

	/**
	 * @since 4.0
	 */
	sortUsingComparator(cmptr: (p1: any, p2: any) => NSComparisonResult): void;

	sortUsingDescriptors(sortDescriptors: NSArray<NSSortDescriptor> | NSSortDescriptor[]): void;

	sortUsingFunctionContext(compare: interop.FunctionReference<(p1: any, p2: any, p3: interop.Pointer | interop.Reference<any> | null) => number>, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

	sortUsingSelector(comparator: string): void;

	/**
	 * @since 4.0
	 */
	sortWithOptionsUsingComparator(opts: NSSortOptions, cmptr: (p1: any, p2: any) => NSComparisonResult): void;
}

export namespace NSMutableArray {
	/** The initializer token objects NSMutableArray answers to, for [interop.initializer.args]. */
	type Initializers<ObjectType> = Record<string, never> | { array: NSArray<any> | any[]; } | { array: NSArray<any> | any[]; copyItems: boolean; } | { capacity: number; } | { coder: NSCoder; } | { contentsOfFile: string; } | { contentsOfURL: NSURL; } | { objects: any; } | { objects: interop.Reference<any> | null; count: number; };
}

/**
 * @since 3.2
 */
export class NSMutableAttributedString extends NSAttributedString {

	static objectWithItemProviderDataTypeIdentifierError(data: NSData, typeIdentifier: string, error?: interop.Reference<NSError>): NSMutableAttributedString; // inherited from NSItemProviderReading

	readonly mutableString: NSMutableString;

	constructor(); // inherited from NSObject

	constructor(o: { attributedString: NSAttributedString; }); // inherited from NSAttributedString

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 15.0
	 */
	constructor(o: { contentsOfMarkdownFileAtURL: NSURL; options: NSAttributedStringMarkdownParsingOptions | null; baseURL: NSURL | null; }); // inherited from NSAttributedString

	/**
	 * @since 7.0
	 */
	constructor(o: { data: NSData; options: NSDictionary<string, any>; documentAttributes: interop.Pointer | interop.Reference<NSDictionary<string, any> | null> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSAttributedString

	/**
	 * @since 7.0
	 * @deprecated 9.0
	 */
	constructor(o: { fileURL: NSURL; options: NSDictionary<any, any>; documentAttributes: interop.Pointer | interop.Reference<NSDictionary<any, any> | null> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSAttributedString

	/**
	 * @since 15.0
	 */
	constructor(o: { markdown: NSData; options: NSAttributedStringMarkdownParsingOptions | null; baseURL: NSURL | null; }); // inherited from NSAttributedString

	/**
	 * @since 15.0
	 */
	constructor(o: { markdownString: string; options: NSAttributedStringMarkdownParsingOptions | null; baseURL: NSURL | null; }); // inherited from NSAttributedString

	constructor(o: { string: string; }); // inherited from NSAttributedString

	constructor(o: { string: string; attributes: NSDictionary<string, any> | null; }); // inherited from NSAttributedString

	/**
	 * @since 9.0
	 */
	constructor(o: { URL: NSURL; options: NSDictionary<string, any>; documentAttributes: interop.Pointer | interop.Reference<NSDictionary<string, any> | null> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSAttributedString

	constructor(args: interop.Args<{}, NSMutableAttributedString.Initializers>);

	addAttributeValueRange(name: string, value: any, range: NSRange): void;

	addAttributesRange(attrs: NSDictionary<string, any>, range: NSRange): void;

	appendAttributedString(attrString: NSAttributedString): void;

	beginEditing(): void;

	deleteCharactersInRange(range: NSRange): void;

	endEditing(): void;

	insertAttributedStringAtIndex(attrString: NSAttributedString, loc: number): void;

	removeAttributeRange(name: string, range: NSRange): void;

	replaceCharactersInRangeWithAttributedString(range: NSRange, attrString: NSAttributedString): void;

	replaceCharactersInRangeWithString(range: NSRange, str: string): void;

	setAttributedString(attrString: NSAttributedString): void;

	setAttributesRange(attrs: NSDictionary<string, any> | null, range: NSRange): void;
}

export namespace NSMutableAttributedString {
	/** The initializer token objects NSMutableAttributedString answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { attributedString: NSAttributedString; } | { coder: NSCoder; } | { contentsOfMarkdownFileAtURL: NSURL; options: NSAttributedStringMarkdownParsingOptions | null; baseURL: NSURL | null; } | { data: NSData; options: NSDictionary<string, any>; documentAttributes: interop.Pointer | interop.Reference<NSDictionary<string, any> | null> | ArrayBufferLike | ArrayBufferView | null; } | { fileURL: NSURL; options: NSDictionary<any, any>; documentAttributes: interop.Pointer | interop.Reference<NSDictionary<any, any> | null> | ArrayBufferLike | ArrayBufferView | null; } | { markdown: NSData; options: NSAttributedStringMarkdownParsingOptions | null; baseURL: NSURL | null; } | { markdownString: string; options: NSAttributedStringMarkdownParsingOptions | null; baseURL: NSURL | null; } | { string: string; } | { string: string; attributes: NSDictionary<string, any> | null; } | { URL: NSURL; options: NSDictionary<string, any>; documentAttributes: interop.Pointer | interop.Reference<NSDictionary<string, any> | null> | ArrayBufferLike | ArrayBufferView | null; };
}

export class NSMutableCharacterSet extends NSCharacterSet implements NSCopying, NSMutableCopying, NSSecureCoding {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSMutableCharacterSet.Initializers>);

	addCharactersInRange(aRange: NSRange): void;

	addCharactersInString(aString: string): void;

	formIntersectionWithCharacterSet(otherSet: NSCharacterSet): void;

	formUnionWithCharacterSet(otherSet: NSCharacterSet): void;

	invert(): void;

	removeCharactersInRange(aRange: NSRange): void;

	removeCharactersInString(aString: string): void;
}

export namespace NSMutableCharacterSet {
	/** The initializer token objects NSMutableCharacterSet answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface NSMutableCopying {

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}
export var NSMutableCopying: {

	prototype: NSMutableCopying;
};

export class NSMutableData extends NSData {

	static data(): NSMutableData; // inherited from NSData

	static dataWithBytesLength(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): NSMutableData; // inherited from NSData

	static dataWithBytesNoCopyLength(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number): NSMutableData; // inherited from NSData

	static dataWithBytesNoCopyLengthFreeWhenDone(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number, b: boolean): NSMutableData; // inherited from NSData

	static dataWithCapacity(aNumItems: number): NSMutableData;

	static dataWithContentsOfFile(path: string): NSMutableData; // inherited from NSData

	static dataWithContentsOfFileOptionsError(path: string, readOptionsMask: NSDataReadingOptions, error?: interop.Reference<NSError>): NSMutableData; // inherited from NSData

	static dataWithContentsOfURL(url: NSURL): NSMutableData; // inherited from NSData

	static dataWithContentsOfURLOptionsError(url: NSURL, readOptionsMask: NSDataReadingOptions, error?: interop.Reference<NSError>): NSMutableData; // inherited from NSData

	static dataWithData(data: NSData): NSMutableData; // inherited from NSData

	static dataWithLength(length: number): NSMutableData;

	length: number;

	readonly mutableBytes: interop.Pointer | interop.Reference<any> | null;

	constructor(); // inherited from NSObject

	/**
	 * @since 7.0
	 */
	constructor(o: { base64EncodedData: NSData; options: NSDataBase64DecodingOptions; }); // inherited from NSData

	/**
	 * @since 7.0
	 */
	constructor(o: { base64EncodedString: string; options: NSDataBase64DecodingOptions; }); // inherited from NSData

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	constructor(o: { base64Encoding: string; }); // inherited from NSData

	constructor(o: { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; }); // inherited from NSData

	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; }); // inherited from NSData

	/**
	 * @since 7.0
	 */
	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null; }); // inherited from NSData

	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; freeWhenDone: boolean; }); // inherited from NSData

	constructor(o: { capacity: number; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { contentsOfFile: string; }); // inherited from NSData

	constructor(o: { contentsOfFile: string; options: NSDataReadingOptions; }); // inherited from NSData

	/**
	 * @since 2.0
	 * @deprecated 8.0
	 */
	constructor(o: { contentsOfMappedFile: string; }); // inherited from NSData

	constructor(o: { contentsOfURL: NSURL; }); // inherited from NSData

	constructor(o: { contentsOfURL: NSURL; options: NSDataReadingOptions; }); // inherited from NSData

	constructor(o: { data: NSData; }); // inherited from NSData

	constructor(o: { length: number; });

	constructor(args: interop.Args<{}, NSMutableData.Initializers>);

	appendBytesLength(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number): void;

	appendData(other: NSData): void;

	/**
	 * @since 13.0
	 */
	compressUsingAlgorithmError(algorithm: NSDataCompressionAlgorithm, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 13.0
	 */
	decompressUsingAlgorithmError(algorithm: NSDataCompressionAlgorithm, error?: interop.Reference<NSError>): boolean;

	increaseLengthBy(extraLength: number): void;

	initWithCapacity(capacity: number): this;

	initWithLength(length: number): this;

	replaceBytesInRangeWithBytes(range: NSRange, bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

	replaceBytesInRangeWithBytesLength(range: NSRange, replacementBytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, replacementLength: number): void;

	resetBytesInRange(range: NSRange): void;

	setData(data: NSData): void;
}

export namespace NSMutableData {
	/** The initializer token objects NSMutableData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { base64EncodedData: NSData; options: NSDataBase64DecodingOptions; } | { base64EncodedString: string; options: NSDataBase64DecodingOptions; } | { base64Encoding: string; } | { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; freeWhenDone: boolean; } | { capacity: number; } | { coder: NSCoder; } | { contentsOfFile: string; } | { contentsOfFile: string; options: NSDataReadingOptions; } | { contentsOfMappedFile: string; } | { contentsOfURL: NSURL; } | { contentsOfURL: NSURL; options: NSDataReadingOptions; } | { data: NSData; } | { length: number; };
}

export class NSMutableDictionary<KeyType, ObjectType> extends NSDictionary<any, any> {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<KeyType, ObjectType>(): NSMutableDictionary<KeyType, ObjectType>; // inherited from NSObject

	static dictionary<KeyType, ObjectType>(): NSMutableDictionary<KeyType, ObjectType>; // inherited from NSDictionary

	static dictionaryWithCapacity<KeyType, ObjectType>(numItems: number): NSMutableDictionary<KeyType, ObjectType>;

	static dictionaryWithContentsOfFile<KeyType, ObjectType>(path: string): NSMutableDictionary<any, any> | null;

	static dictionaryWithContentsOfURL<KeyType, ObjectType>(url: NSURL): NSMutableDictionary<any, any> | null;

	static dictionaryWithDictionary<KeyType, ObjectType>(dict: NSDictionary<any, any>): NSMutableDictionary<KeyType, ObjectType>; // inherited from NSDictionary

	static dictionaryWithObjectForKey<KeyType, ObjectType>(object: any, key: any): NSMutableDictionary<KeyType, ObjectType>; // inherited from NSDictionary

	static dictionaryWithObjectsAndKeys<KeyType, ObjectType>(firstObject: any): NSMutableDictionary<KeyType, ObjectType>; // inherited from NSDictionary

	static dictionaryWithObjectsForKeys<KeyType, ObjectType>(objects: NSArray<any> | any[], keys: NSArray<any> | any[]): NSMutableDictionary<KeyType, ObjectType>; // inherited from NSDictionary

	static dictionaryWithObjectsForKeysCount<KeyType, ObjectType>(objects: interop.Reference<any> | null, keys: interop.Reference<any> | null, cnt: number): NSMutableDictionary<KeyType, ObjectType>; // inherited from NSDictionary

	/**
	 * @since 6.0
	 */
	static dictionaryWithSharedKeySet<KeyType, ObjectType>(keyset: any): NSMutableDictionary<any, any>;

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<KeyType, ObjectType>(): NSMutableDictionary<KeyType, ObjectType>; // inherited from NSObject

	constructor(); // inherited from NSObject

	constructor(o: { capacity: number; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	constructor(o: { contentsOfFile: string; }); // inherited from NSDictionary

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	constructor(o: { contentsOfURL: NSURL; }); // inherited from NSDictionary

	constructor(o: { dictionary: NSDictionary<any, any>; }); // inherited from NSDictionary

	constructor(o: { dictionary: NSDictionary<any, any>; copyItems: boolean; }); // inherited from NSDictionary

	constructor(o: { objectsAndKeys: any; }); // inherited from NSDictionary

	constructor(o: { objects: NSArray<any> | any[]; forKeys: NSArray<any> | any[]; }); // inherited from NSDictionary

	constructor(o: { objects: interop.Reference<any> | null; forKeys: interop.Reference<any> | null; count: number; }); // inherited from NSDictionary

	constructor(args: interop.Args<{}, NSMutableDictionary.Initializers<KeyType, ObjectType>>);

	addEntriesFromDictionary(otherDictionary: NSDictionary<any, any>): void;

	initWithCapacity(numItems: number): this;

	removeAllObjects(): void;

	removeObjectForKey(aKey: any): void;

	removeObjectsForKeys(keyArray: NSArray<any> | any[]): void;

	setDictionary(otherDictionary: NSDictionary<any, any>): void;

	setObjectForKey(anObject: any, aKey: any): void;

	/**
	 * @since 6.0
	 */
	setObjectForKeyedSubscript(obj: any | null, key: any): void;
}

export namespace NSMutableDictionary {
	/** The initializer token objects NSMutableDictionary answers to, for [interop.initializer.args]. */
	type Initializers<KeyType, ObjectType> = Record<string, never> | { capacity: number; } | { coder: NSCoder; } | { contentsOfFile: string; } | { contentsOfURL: NSURL; } | { dictionary: NSDictionary<any, any>; } | { dictionary: NSDictionary<any, any>; copyItems: boolean; } | { objectsAndKeys: any; } | { objects: NSArray<any> | any[]; forKeys: NSArray<any> | any[]; } | { objects: interop.Reference<any> | null; forKeys: interop.Reference<any> | null; count: number; };
}

export class NSMutableIndexSet extends NSIndexSet {

	static indexSet(): NSMutableIndexSet; // inherited from NSIndexSet

	static indexSetWithIndex(value: number): NSMutableIndexSet; // inherited from NSIndexSet

	static indexSetWithIndexesInRange(range: NSRange): NSMutableIndexSet; // inherited from NSIndexSet

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { index: number; }); // inherited from NSIndexSet

	constructor(o: { indexSet: NSIndexSet; }); // inherited from NSIndexSet

	constructor(o: { indexesInRange: NSRange; }); // inherited from NSIndexSet

	constructor(args: interop.Args<{}, NSMutableIndexSet.Initializers>);

	addIndex(value: number): void;

	addIndexes(indexSet: NSIndexSet): void;

	addIndexesInRange(range: NSRange): void;

	removeAllIndexes(): void;

	removeIndex(value: number): void;

	removeIndexes(indexSet: NSIndexSet): void;

	removeIndexesInRange(range: NSRange): void;

	shiftIndexesStartingAtIndexBy(index: number, delta: number): void;
}

export namespace NSMutableIndexSet {
	/** The initializer token objects NSMutableIndexSet answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { index: number; } | { indexSet: NSIndexSet; } | { indexesInRange: NSRange; };
}

/**
 * @since 5.0
 */
export class NSMutableOrderedSet<ObjectType> extends NSOrderedSet<any> {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ObjectType>(): NSMutableOrderedSet<ObjectType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ObjectType>(): NSMutableOrderedSet<ObjectType>; // inherited from NSObject

	static orderedSet<ObjectType>(): NSMutableOrderedSet<ObjectType>; // inherited from NSOrderedSet

	static orderedSetWithArray<ObjectType>(array: NSArray<any> | any[]): NSMutableOrderedSet<ObjectType>; // inherited from NSOrderedSet

	static orderedSetWithArrayRangeCopyItems<ObjectType>(array: NSArray<any> | any[], range: NSRange, flag: boolean): NSMutableOrderedSet<ObjectType>; // inherited from NSOrderedSet

	static orderedSetWithCapacity<ObjectType>(numItems: number): NSMutableOrderedSet<ObjectType>;

	static orderedSetWithObject<ObjectType>(object: any): NSMutableOrderedSet<ObjectType>; // inherited from NSOrderedSet

	static orderedSetWithObjects<ObjectType>(firstObj: any): NSMutableOrderedSet<ObjectType>; // inherited from NSOrderedSet

	static orderedSetWithObjectsCount<ObjectType>(objects: interop.Reference<any>, cnt: number): NSMutableOrderedSet<ObjectType>; // inherited from NSOrderedSet

	static orderedSetWithOrderedSet<ObjectType>(set: NSOrderedSet<any>): NSMutableOrderedSet<ObjectType>; // inherited from NSOrderedSet

	static orderedSetWithOrderedSetRangeCopyItems<ObjectType>(set: NSOrderedSet<any>, range: NSRange, flag: boolean): NSMutableOrderedSet<ObjectType>; // inherited from NSOrderedSet

	static orderedSetWithSet<ObjectType>(set: NSSet<any>): NSMutableOrderedSet<ObjectType>; // inherited from NSOrderedSet

	static orderedSetWithSetCopyItems<ObjectType>(set: NSSet<any>, flag: boolean): NSMutableOrderedSet<ObjectType>; // inherited from NSOrderedSet

	constructor(); // inherited from NSObject

	constructor(o: { array: NSArray<any> | any[]; }); // inherited from NSOrderedSet

	constructor(o: { array: NSArray<any> | any[]; copyItems: boolean; }); // inherited from NSOrderedSet

	constructor(o: { array: NSArray<any> | any[]; range: NSRange; copyItems: boolean; }); // inherited from NSOrderedSet

	constructor(o: { capacity: number; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { object: any; }); // inherited from NSOrderedSet

	constructor(o: { objects: any; }); // inherited from NSOrderedSet

	constructor(o: { objects: interop.Reference<any> | null; count: number; }); // inherited from NSOrderedSet

	constructor(o: { orderedSet: NSOrderedSet<any>; }); // inherited from NSOrderedSet

	constructor(o: { orderedSet: NSOrderedSet<any>; copyItems: boolean; }); // inherited from NSOrderedSet

	constructor(o: { orderedSet: NSOrderedSet<any>; range: NSRange; copyItems: boolean; }); // inherited from NSOrderedSet

	constructor(o: { set: NSSet<any>; }); // inherited from NSOrderedSet

	constructor(o: { set: NSSet<any>; copyItems: boolean; }); // inherited from NSOrderedSet

	constructor(args: interop.Args<{}, NSMutableOrderedSet.Initializers<ObjectType>>);

	addObject(object: any): void;

	addObjectsCount(objects: interop.Reference<any> | null, count: number): void;

	addObjectsFromArray(array: NSArray<any> | any[]): void;

	applyDifference(difference: NSOrderedCollectionDifference<any>): void;

	exchangeObjectAtIndexWithObjectAtIndex(idx1: number, idx2: number): void;

	/**
	 * @since 5.0
	 */
	filterUsingPredicate(p: NSPredicate): void;

	initWithCapacity(numItems: number): this;

	insertObjectAtIndex(object: any, idx: number): void;

	insertObjectsAtIndexes(objects: NSArray<any> | any[], indexes: NSIndexSet): void;

	intersectOrderedSet(other: NSOrderedSet<any>): void;

	intersectSet(other: NSSet<any>): void;

	minusOrderedSet(other: NSOrderedSet<any>): void;

	minusSet(other: NSSet<any>): void;

	moveObjectsAtIndexesToIndex(indexes: NSIndexSet, idx: number): void;

	removeAllObjects(): void;

	removeObject(object: any): void;

	removeObjectAtIndex(idx: number): void;

	removeObjectsAtIndexes(indexes: NSIndexSet): void;

	removeObjectsInArray(array: NSArray<any> | any[]): void;

	removeObjectsInRange(range: NSRange): void;

	replaceObjectAtIndexWithObject(idx: number, object: any): void;

	replaceObjectsAtIndexesWithObjects(indexes: NSIndexSet, objects: NSArray<any> | any[]): void;

	replaceObjectsInRangeWithObjectsCount(range: NSRange, objects: interop.Reference<any> | null, count: number): void;

	setObjectAtIndex(obj: any, idx: number): void;

	/**
	 * @since 6.0
	 */
	setObjectAtIndexedSubscript(obj: any, idx: number): void;

	sortRangeOptionsUsingComparator(range: NSRange, opts: NSSortOptions, cmptr: (p1: any, p2: any) => NSComparisonResult): void;

	sortUsingComparator(cmptr: (p1: any, p2: any) => NSComparisonResult): void;

	/**
	 * @since 5.0
	 */
	sortUsingDescriptors(sortDescriptors: NSArray<NSSortDescriptor> | NSSortDescriptor[]): void;

	sortWithOptionsUsingComparator(opts: NSSortOptions, cmptr: (p1: any, p2: any) => NSComparisonResult): void;

	unionOrderedSet(other: NSOrderedSet<any>): void;

	unionSet(other: NSSet<any>): void;
}

export namespace NSMutableOrderedSet {
	/** The initializer token objects NSMutableOrderedSet answers to, for [interop.initializer.args]. */
	type Initializers<ObjectType> = Record<string, never> | { array: NSArray<any> | any[]; } | { array: NSArray<any> | any[]; copyItems: boolean; } | { array: NSArray<any> | any[]; range: NSRange; copyItems: boolean; } | { capacity: number; } | { coder: NSCoder; } | { object: any; } | { objects: any; } | { objects: interop.Reference<any> | null; count: number; } | { orderedSet: NSOrderedSet<any>; } | { orderedSet: NSOrderedSet<any>; copyItems: boolean; } | { orderedSet: NSOrderedSet<any>; range: NSRange; copyItems: boolean; } | { set: NSSet<any>; } | { set: NSSet<any>; copyItems: boolean; };
}

export class NSMutableSet<ObjectType> extends NSSet<any> {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ObjectType>(): NSMutableSet<ObjectType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ObjectType>(): NSMutableSet<ObjectType>; // inherited from NSObject

	static set<ObjectType>(): NSMutableSet<ObjectType>; // inherited from NSSet

	static setWithArray<ObjectType>(array: NSArray<any> | any[]): NSMutableSet<ObjectType>; // inherited from NSSet

	static setWithCapacity<ObjectType>(numItems: number): NSMutableSet<ObjectType>;

	static setWithObject<ObjectType>(object: any): NSMutableSet<ObjectType>; // inherited from NSSet

	static setWithObjects<ObjectType>(firstObj: any): NSMutableSet<ObjectType>; // inherited from NSSet

	static setWithObjectsCount<ObjectType>(objects: interop.Reference<any>, cnt: number): NSMutableSet<ObjectType>; // inherited from NSSet

	static setWithSet<ObjectType>(set: NSSet<any>): NSMutableSet<ObjectType>; // inherited from NSSet

	constructor(); // inherited from NSObject

	constructor(o: { array: NSArray<any> | any[]; }); // inherited from NSSet

	constructor(o: { capacity: number; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { objects: any; }); // inherited from NSSet

	constructor(o: { objects: interop.Reference<any> | null; count: number; }); // inherited from NSSet

	constructor(o: { set: NSSet<any>; }); // inherited from NSSet

	constructor(o: { set: NSSet<any>; copyItems: boolean; }); // inherited from NSSet

	constructor(args: interop.Args<{}, NSMutableSet.Initializers<ObjectType>>);

	addObject(object: any): void;

	addObjectsFromArray(array: NSArray<any> | any[]): void;

	/**
	 * @since 3.0
	 */
	filterUsingPredicate(predicate: NSPredicate): void;

	initWithCapacity(numItems: number): this;

	intersectSet(otherSet: NSSet<any>): void;

	minusSet(otherSet: NSSet<any>): void;

	removeAllObjects(): void;

	removeObject(object: any): void;

	setSet(otherSet: NSSet<any>): void;

	unionSet(otherSet: NSSet<any>): void;
}

export namespace NSMutableSet {
	/** The initializer token objects NSMutableSet answers to, for [interop.initializer.args]. */
	type Initializers<ObjectType> = Record<string, never> | { array: NSArray<any> | any[]; } | { capacity: number; } | { coder: NSCoder; } | { objects: any; } | { objects: interop.Reference<any> | null; count: number; } | { set: NSSet<any>; } | { set: NSSet<any>; copyItems: boolean; };
}

export class NSMutableString extends NSString {

	static objectWithItemProviderDataTypeIdentifierError(data: NSData, typeIdentifier: string, error?: interop.Reference<NSError>): NSMutableString; // inherited from NSItemProviderReading

	static string(): NSMutableString; // inherited from NSString

	static stringWithCStringEncoding(cString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, enc: number): NSMutableString; // inherited from NSString

	static stringWithCapacity(capacity: number): NSMutableString;

	static stringWithCharactersLength(characters: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView, length: number): NSMutableString; // inherited from NSString

	static stringWithContentsOfFileEncodingError(path: string, enc: number, error?: interop.Reference<NSError>): NSMutableString; // inherited from NSString

	static stringWithContentsOfFileUsedEncodingError(path: string, enc: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): NSMutableString; // inherited from NSString

	static stringWithContentsOfURLEncodingError(url: NSURL, enc: number, error?: interop.Reference<NSError>): NSMutableString; // inherited from NSString

	static stringWithContentsOfURLUsedEncodingError(url: NSURL, enc: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): NSMutableString; // inherited from NSString

	static stringWithString(string: string): NSMutableString; // inherited from NSString

	static stringWithUTF8String(nullTerminatedCString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSMutableString; // inherited from NSString

	constructor(); // inherited from NSObject

	constructor(o: { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; }); // inherited from NSString

	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null; }); // inherited from NSString

	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; freeWhenDone: boolean; }); // inherited from NSString

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSString

	constructor(o: { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; encoding: number; }); // inherited from NSString

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; }); // inherited from NSString

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { CStringNoCopy: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; freeWhenDone: boolean; }); // inherited from NSString

	constructor(o: { capacity: number; });

	constructor(o: { characters: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; }); // inherited from NSString

	constructor(o: { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; deallocator: (p1: interop.Pointer | interop.Reference<string> | null, p2: number) => void | null; }); // inherited from NSString

	constructor(o: { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; freeWhenDone: boolean; }); // inherited from NSString

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { contentsOfFile: string; }); // inherited from NSString

	constructor(o: { contentsOfFile: string; encoding: number; }); // inherited from NSString

	constructor(o: { contentsOfFile: string; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSString

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { contentsOfURL: NSURL; }); // inherited from NSString

	constructor(o: { contentsOfURL: NSURL; encoding: number; }); // inherited from NSString

	constructor(o: { contentsOfURL: NSURL; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSString

	constructor(o: { data: NSData; encoding: number; }); // inherited from NSString

	constructor(o: { string: string; }); // inherited from NSString

	constructor(o: { UTF8String: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSString

	constructor(args: interop.Args<{}, NSMutableString.Initializers>);

	appendString(aString: string): void;

	/**
	 * @since 9.0
	 */
	applyTransformReverseRangeUpdatedRange(transform: string, reverse: boolean, range: NSRange, resultingRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): boolean;

	deleteCharactersInRange(range: NSRange): void;

	initWithCapacity(capacity: number): this;

	insertStringAtIndex(aString: string, loc: number): void;

	replaceCharactersInRangeWithString(range: NSRange, aString: string): void;

	replaceOccurrencesOfStringWithStringOptionsRange(target: string, replacement: string, options: NSStringCompareOptions, searchRange: NSRange): number;

	setString(aString: string): void;
}

export namespace NSMutableString {
	/** The initializer token objects NSMutableString answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; freeWhenDone: boolean; } | { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; } | { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; encoding: number; } | { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; } | { CStringNoCopy: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; freeWhenDone: boolean; } | { capacity: number; } | { characters: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; } | { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; deallocator: (p1: interop.Pointer | interop.Reference<string> | null, p2: number) => void | null; } | { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; freeWhenDone: boolean; } | { coder: NSCoder; } | { contentsOfFile: string; } | { contentsOfFile: string; encoding: number; } | { contentsOfFile: string; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; } | { contentsOfURL: NSURL; } | { contentsOfURL: NSURL; encoding: number; } | { contentsOfURL: NSURL; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; } | { data: NSData; encoding: number; } | { string: string; } | { UTF8String: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; };
}

/**
 * @since 2.0
 */
export class NSMutableURLRequest extends NSURLRequest {

	static requestWithURL(URL: NSURL): NSMutableURLRequest; // inherited from NSURLRequest

	static requestWithURLCachePolicyTimeoutInterval(URL: NSURL, cachePolicy: NSURLRequestCachePolicy, timeoutInterval: number): NSMutableURLRequest; // inherited from NSURLRequest

	HTTPBody: NSData | null;

	HTTPBodyStream: NSInputStream | null;

	HTTPMethod: string;

	HTTPShouldHandleCookies: boolean;

	/**
	 * @since 4.0
	 * @deprecated 18.4
	 */
	HTTPShouldUsePipelining: boolean;

	URL: NSURL | null;

	allHTTPHeaderFields: NSDictionary<string, string> | null;

	/**
	 * @since 6.0
	 */
	allowsCellularAccess: boolean;

	/**
	 * @since 13.0
	 */
	allowsConstrainedNetworkAccess: boolean;

	/**
	 * @since 13.0
	 */
	allowsExpensiveNetworkAccess: boolean;

	/**
	 * @since 18.0
	 */
	allowsPersistentDNS: boolean;

	/**
	 * @since 26.1
	 */
	allowsUltraConstrainedNetworkAccess: boolean;

	/**
	 * @since 14.5
	 */
	assumesHTTP3Capable: boolean;

	/**
	 * @since 15.0
	 */
	attribution: NSURLRequestAttribution;

	cachePolicy: NSURLRequestCachePolicy;

	/**
	 * @since 18.2
	 */
	cookiePartitionIdentifier: string | null;

	mainDocumentURL: NSURL | null;

	/**
	 * @since 4.0
	 */
	networkServiceType: NSURLRequestNetworkServiceType;

	/**
	 * @since 16.1
	 */
	requiresDNSSECValidation: boolean;

	timeoutInterval: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { URL: NSURL; }); // inherited from NSURLRequest

	constructor(o: { URL: NSURL; cachePolicy: NSURLRequestCachePolicy; timeoutInterval: number; }); // inherited from NSURLRequest

	constructor(args: interop.Args<{}, NSMutableURLRequest.Initializers>);

	addValueForHTTPHeaderField(value: string, field: string): void;

	setValueForHTTPHeaderField(value: string | null, field: string): void;
}

export namespace NSMutableURLRequest {
	/** The initializer token objects NSMutableURLRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { URL: NSURL; } | { URL: NSURL; cachePolicy: NSURLRequestCachePolicy; timeoutInterval: number; };
}

export const NSNEXTSTEPStringEncoding: number;

/**
 * @since 3.0
 */
export var NSNegateBooleanTransformerName: string;

/**
 * @since 2.0
 * @deprecated 100000
 */
export class NSNetService extends NSObject {

	static dataFromTXTRecordDictionary(txtDictionary: NSDictionary<string, NSData>): NSData;

	static dictionaryFromTXTRecordData(txtData: NSData): NSDictionary<string, NSData>;

	readonly addresses: NSArray<NSData> | null;

	delegate: NSNetServiceDelegate | null;

	readonly domain: string;

	readonly hostName: string | null;

	/**
	 * @since 7.0
	 */
	includesPeerToPeer: boolean;

	readonly name: string;

	/**
	 * @since 2.0
	 */
	readonly port: number;

	readonly type: string;

	constructor(); // inherited from NSObject

	constructor(o: { domain: string; type: string; name: string; });

	constructor(o: { domain: string; type: string; name: string; port: number; });

	constructor(args: interop.Args<{}, NSNetService.Initializers>);

	TXTRecordData(): NSData | null;

	getInputStreamOutputStream(inputStream: interop.Pointer | interop.Reference<NSInputStream | null> | ArrayBufferLike | ArrayBufferView | null, outputStream: interop.Pointer | interop.Reference<NSOutputStream | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

	initWithDomainTypeName(domain: string, type: string, name: string): this;

	initWithDomainTypeNamePort(domain: string, type: string, name: string, port: number): this;

	publish(): void;

	/**
	 * @since 2.0
	 */
	publishWithOptions(options: NSNetServiceOptions): void;

	removeFromRunLoopForMode(aRunLoop: NSRunLoop, mode: string): void;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	resolve(): void;

	resolveWithTimeout(timeout: number): void;

	scheduleInRunLoopForMode(aRunLoop: NSRunLoop, mode: string): void;

	setTXTRecordData(recordData: NSData | null): boolean;

	startMonitoring(): void;

	stop(): void;

	stopMonitoring(): void;
}

export namespace NSNetService {
	/** The initializer token objects NSNetService answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { domain: string; type: string; name: string; } | { domain: string; type: string; name: string; port: number; };
}

/**
 * @since 2.0
 * @deprecated 100000
 */
export class NSNetServiceBrowser extends NSObject {

	delegate: NSNetServiceBrowserDelegate | null;

	/**
	 * @since 7.0
	 */
	includesPeerToPeer: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSNetServiceBrowser.Initializers>);

	removeFromRunLoopForMode(aRunLoop: NSRunLoop, mode: string): void;

	scheduleInRunLoopForMode(aRunLoop: NSRunLoop, mode: string): void;

	searchForBrowsableDomains(): void;

	searchForRegistrationDomains(): void;

	searchForServicesOfTypeInDomain(type: string, domainString: string): void;

	stop(): void;
}

export namespace NSNetServiceBrowser {
	/** The initializer token objects NSNetServiceBrowser answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 2.0
 */
export interface NSNetServiceBrowserDelegate extends NSObjectProtocol {

	netServiceBrowserDidFindDomainMoreComing?(browser: NSNetServiceBrowser, domainString: string, moreComing: boolean): void;

	netServiceBrowserDidFindServiceMoreComing?(browser: NSNetServiceBrowser, service: NSNetService, moreComing: boolean): void;

	netServiceBrowserDidNotSearch?(browser: NSNetServiceBrowser, errorDict: NSDictionary<string, number>): void;

	netServiceBrowserDidRemoveDomainMoreComing?(browser: NSNetServiceBrowser, domainString: string, moreComing: boolean): void;

	netServiceBrowserDidRemoveServiceMoreComing?(browser: NSNetServiceBrowser, service: NSNetService, moreComing: boolean): void;

	netServiceBrowserDidStopSearch?(browser: NSNetServiceBrowser): void;

	netServiceBrowserWillSearch?(browser: NSNetServiceBrowser): void;
}
export var NSNetServiceBrowserDelegate: {

	prototype: NSNetServiceBrowserDelegate;
};

/**
 * @since 2.0
 */
export interface NSNetServiceDelegate extends NSObjectProtocol {

	/**
	 * @since 7.0
	 */
	netServiceDidAcceptConnectionWithInputStreamOutputStream?(sender: NSNetService, inputStream: NSInputStream, outputStream: NSOutputStream): void;

	netServiceDidNotPublish?(sender: NSNetService, errorDict: NSDictionary<string, number>): void;

	netServiceDidNotResolve?(sender: NSNetService, errorDict: NSDictionary<string, number>): void;

	netServiceDidPublish?(sender: NSNetService): void;

	netServiceDidResolveAddress?(sender: NSNetService): void;

	netServiceDidStop?(sender: NSNetService): void;

	netServiceDidUpdateTXTRecordData?(sender: NSNetService, data: NSData): void;

	netServiceWillPublish?(sender: NSNetService): void;

	netServiceWillResolve?(sender: NSNetService): void;
}
export var NSNetServiceDelegate: {

	prototype: NSNetServiceDelegate;
};

/**
 * @since 2.0
 */
export const enum NSNetServiceOptions {

	NoAutoRename = 1,

	ListenForConnections = 2
}

/**
 * @since 2.0
 */
export const enum NSNetServicesError {

	UnknownError = -72000,

	CollisionError = -72001,

	NotFoundError = -72002,

	ActivityInProgress = -72003,

	BadArgumentError = -72004,

	CancelledError = -72005,

	InvalidError = -72006,

	TimeoutError = -72007,

	MissingRequiredConfigurationError = -72008
}

/**
 * @since 2.0
 */
export var NSNetServicesErrorCode: string;

/**
 * @since 2.0
 */
export var NSNetServicesErrorDomain: string;

export function NSNextHashEnumeratorItem(enumerator: interop.Pointer | interop.Reference<NSHashEnumerator> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null;

export function NSNextMapEnumeratorPair(enumerator: interop.Pointer | interop.Reference<NSMapEnumerator> | ArrayBufferLike | ArrayBufferView, key: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null, value: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

export const NSNonLossyASCIIStringEncoding: number;

export var NSNonOwnedPointerHashCallBacks: NSHashTableCallBacks;

export var NSNonOwnedPointerMapKeyCallBacks: NSMapTableKeyCallBacks;

export var NSNonOwnedPointerMapValueCallBacks: NSMapTableValueCallBacks;

export var NSNonOwnedPointerOrNullMapKeyCallBacks: NSMapTableKeyCallBacks;

export var NSNonRetainedObjectHashCallBacks: NSHashTableCallBacks;

export var NSNonRetainedObjectMapKeyCallBacks: NSMapTableKeyCallBacks;

export var NSNonRetainedObjectMapValueCallBacks: NSMapTableValueCallBacks;

export var NSNotFound: number;

export class NSNotification extends NSObject implements NSCoding, NSCopying {

	static notificationWithNameObject(aName: string, anObject: any | null): NSNotification;

	static notificationWithNameObjectUserInfo(aName: string, anObject: any | null, aUserInfo: NSDictionary<any, any> | null): NSNotification;

	readonly name: string;

	readonly object: any | null;

	readonly userInfo: NSDictionary<any, any> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 4.0
	 */
	constructor(o: { name: string; object: any | null; userInfo: NSDictionary<any, any> | null; });

	constructor(args: interop.Args<{}, NSNotification.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 4.0
	 */
	initWithNameObjectUserInfo(name: string, object: any | null, userInfo: NSDictionary<any, any> | null): this;
}

export namespace NSNotification {
	/** The initializer token objects NSNotification answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { name: string; object: any | null; userInfo: NSDictionary<any, any> | null; };
}

export class NSNotificationCenter extends NSObject {

	static readonly defaultCenter: NSNotificationCenter;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSNotificationCenter.Initializers>);

	/**
	 * @since 4.0
	 */
	addObserverForNameObjectQueueUsingBlock(name: string | null, obj: any | null, queue: NSOperationQueue | null, block: (p1: NSNotification) => void): NSObjectProtocol;

	addObserverSelectorNameObject(observer: any, aSelector: string, aName: string | null, anObject: any | null): void;

	postNotification(notification: NSNotification): void;

	postNotificationNameObject(aName: string, anObject: any | null): void;

	postNotificationNameObjectUserInfo(aName: string, anObject: any | null, aUserInfo: NSDictionary<any, any> | null): void;

	removeObserver(observer: any): void;

	removeObserverNameObject(observer: any, aName: string | null, anObject: any | null): void;
}

export namespace NSNotificationCenter {
	/** The initializer token objects NSNotificationCenter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum NSNotificationCoalescing {

	NoCoalescing = 0,

	CoalescingOnName = 1,

	CoalescingOnSender = 2
}

export class NSNotificationQueue extends NSObject {

	static readonly defaultQueue: NSNotificationQueue;

	constructor(); // inherited from NSObject

	constructor(o: { notificationCenter: NSNotificationCenter; });

	constructor(args: interop.Args<{}, NSNotificationQueue.Initializers>);

	dequeueNotificationsMatchingCoalesceMask(notification: NSNotification, coalesceMask: number): void;

	enqueueNotificationPostingStyle(notification: NSNotification, postingStyle: NSPostingStyle): void;

	enqueueNotificationPostingStyleCoalesceMaskForModes(notification: NSNotification, postingStyle: NSPostingStyle, coalesceMask: NSNotificationCoalescing, modes: NSArray<string> | string[] | null): void;

	initWithNotificationCenter(notificationCenter: NSNotificationCenter): this;
}

export namespace NSNotificationQueue {
	/** The initializer token objects NSNotificationQueue answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { notificationCenter: NSNotificationCenter; };
}

export class NSNull extends NSObject implements NSCopying, NSSecureCoding {

	static null(): NSNull;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSNull.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NSNull {
	/** The initializer token objects NSNull answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class NSNumber extends NSValue {

	static numberWithBool(value: boolean): number;

	static numberWithChar(value: number): number;

	static numberWithDouble(value: number): number;

	static numberWithFloat(value: number): number;

	static numberWithInt(value: number): number;

	/**
	 * @since 2.0
	 */
	static numberWithInteger(value: number): number;

	static numberWithLong(value: number): number;

	static numberWithLongLong(value: number): number;

	static numberWithShort(value: number): number;

	static numberWithUnsignedChar(value: number): number;

	static numberWithUnsignedInt(value: number): number;

	/**
	 * @since 2.0
	 */
	static numberWithUnsignedInteger(value: number): number;

	static numberWithUnsignedLong(value: number): number;

	static numberWithUnsignedLongLong(value: number): number;

	static numberWithUnsignedShort(value: number): number;

	readonly boolValue: boolean;

	readonly charValue: number;

	readonly decimalValue: NSDecimal;

	readonly doubleValue: number;

	readonly floatValue: number;

	readonly intValue: number;

	/**
	 * @since 2.0
	 */
	readonly integerValue: number;

	readonly longLongValue: number;

	readonly longValue: number;

	readonly shortValue: number;

	readonly stringValue: string;

	readonly unsignedCharValue: number;

	readonly unsignedIntValue: number;

	/**
	 * @since 2.0
	 */
	readonly unsignedIntegerValue: number;

	readonly unsignedLongLongValue: number;

	readonly unsignedLongValue: number;

	readonly unsignedShortValue: number;

	constructor(); // inherited from NSObject

	constructor(o: { bool: boolean; });

	constructor(o: { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; objCType: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSValue

	constructor(o: { char: number; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { double: number; });

	constructor(o: { float: number; });

	constructor(o: { int: number; });

	/**
	 * @since 2.0
	 */
	constructor(o: { integer: number; });

	constructor(o: { long: number; });

	constructor(o: { longLong: number; });

	constructor(o: { short: number; });

	constructor(o: { unsignedChar: number; });

	constructor(o: { unsignedInt: number; });

	/**
	 * @since 2.0
	 */
	constructor(o: { unsignedInteger: number; });

	constructor(o: { unsignedLong: number; });

	constructor(o: { unsignedLongLong: number; });

	constructor(o: { unsignedShort: number; });

	constructor(args: interop.Args<{}, NSNumber.Initializers>);

	compare(otherNumber: number): NSComparisonResult;

	descriptionWithLocale(locale: any | null): string;

	initWithBool(value: boolean): this;

	initWithChar(value: number): this;

	initWithDouble(value: number): this;

	initWithFloat(value: number): this;

	initWithInt(value: number): this;

	/**
	 * @since 2.0
	 */
	initWithInteger(value: number): this;

	initWithLong(value: number): this;

	initWithLongLong(value: number): this;

	initWithShort(value: number): this;

	initWithUnsignedChar(value: number): this;

	initWithUnsignedInt(value: number): this;

	/**
	 * @since 2.0
	 */
	initWithUnsignedInteger(value: number): this;

	initWithUnsignedLong(value: number): this;

	initWithUnsignedLongLong(value: number): this;

	initWithUnsignedShort(value: number): this;

	isEqualToNumber(number: number): boolean;
}

export namespace NSNumber {
	/** The initializer token objects NSNumber answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bool: boolean; } | { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; objCType: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; } | { char: number; } | { coder: NSCoder; } | { double: number; } | { float: number; } | { int: number; } | { integer: number; } | { long: number; } | { longLong: number; } | { short: number; } | { unsignedChar: number; } | { unsignedInt: number; } | { unsignedInteger: number; } | { unsignedLong: number; } | { unsignedLongLong: number; } | { unsignedShort: number; };
}

export class NSNumberFormatter extends NSFormatter {

	static defaultFormatterBehavior(): NSNumberFormatterBehavior;

	/**
	 * @since 4.0
	 */
	static localizedStringFromNumberNumberStyle(num: number, nstyle: NSNumberFormatterStyle): string;

	static setDefaultFormatterBehavior(behavior: NSNumberFormatterBehavior): void;

	allowsFloats: boolean;

	alwaysShowsDecimalSeparator: boolean;

	currencyCode: string;

	currencyDecimalSeparator: string;

	/**
	 * @since 2.0
	 */
	currencyGroupingSeparator: string;

	currencySymbol: string;

	decimalSeparator: string;

	exponentSymbol: string;

	formatWidth: number;

	formatterBehavior: NSNumberFormatterBehavior;

	/**
	 * @since 8.0
	 */
	formattingContext: NSFormattingContext;

	generatesDecimalNumbers: boolean;

	groupingSeparator: string;

	groupingSize: number;

	internationalCurrencySymbol: string;

	/**
	 * @since 2.0
	 */
	lenient: boolean;

	locale: NSLocale;

	maximum: number | null;

	maximumFractionDigits: number;

	maximumIntegerDigits: number;

	/**
	 * @since 2.0
	 */
	maximumSignificantDigits: number;

	minimum: number | null;

	minimumFractionDigits: number;

	/**
	 * @since 18.0
	 */
	minimumGroupingDigits: number;

	minimumIntegerDigits: number;

	/**
	 * @since 2.0
	 */
	minimumSignificantDigits: number;

	minusSign: string;

	multiplier: number | null;

	negativeFormat: string;

	negativeInfinitySymbol: string;

	negativePrefix: string;

	negativeSuffix: string;

	nilSymbol: string;

	notANumberSymbol: string;

	numberStyle: NSNumberFormatterStyle;

	paddingCharacter: string;

	paddingPosition: NSNumberFormatterPadPosition;

	/**
	 * @since 2.0
	 */
	partialStringValidationEnabled: boolean;

	perMillSymbol: string;

	percentSymbol: string;

	plusSign: string;

	positiveFormat: string;

	positiveInfinitySymbol: string;

	positivePrefix: string;

	positiveSuffix: string;

	roundingIncrement: number;

	roundingMode: NSNumberFormatterRoundingMode;

	secondaryGroupingSize: number;

	textAttributesForNegativeInfinity: NSDictionary<string, any> | null;

	textAttributesForNegativeValues: NSDictionary<string, any> | null;

	textAttributesForNil: NSDictionary<string, any> | null;

	textAttributesForNotANumber: NSDictionary<string, any> | null;

	textAttributesForPositiveInfinity: NSDictionary<string, any> | null;

	textAttributesForPositiveValues: NSDictionary<string, any> | null;

	textAttributesForZero: NSDictionary<string, any> | null;

	usesGroupingSeparator: boolean;

	/**
	 * @since 2.0
	 */
	usesSignificantDigits: boolean;

	zeroSymbol: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSNumberFormatter.Initializers>);

	getObjectValueForStringRangeError(obj: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView | null, string: string, rangep: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): boolean;

	numberFromString(string: string): number | null;

	stringFromNumber(number: number): string | null;
}

export namespace NSNumberFormatter {
	/** The initializer token objects NSNumberFormatter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum NSNumberFormatterBehavior {

	BehaviorDefault = 0,

	Behavior10_4 = 1040
}

export const enum NSNumberFormatterPadPosition {

	BeforePrefix = 0,

	AfterPrefix = 1,

	BeforeSuffix = 2,

	AfterSuffix = 3
}

export const enum NSNumberFormatterRoundingMode {

	Ceiling = 0,

	Floor = 1,

	Down = 2,

	Up = 3,

	HalfEven = 4,

	HalfDown = 5,

	HalfUp = 6
}

export const enum NSNumberFormatterStyle {

	NoStyle = 0,

	DecimalStyle = 1,

	CurrencyStyle = 2,

	PercentStyle = 3,

	ScientificStyle = 4,

	SpellOutStyle = 5,

	OrdinalStyle = 6,

	CurrencyISOCodeStyle = 8,

	CurrencyPluralStyle = 9,

	CurrencyAccountingStyle = 10
}

export const NSOSF1OperatingSystem: number;

export var NSOSStatusErrorDomain: string;

export var NSObjectHashCallBacks: NSHashTableCallBacks;

export var NSObjectInaccessibleException: string;

export var NSObjectMapKeyCallBacks: NSMapTableKeyCallBacks;

export var NSObjectMapValueCallBacks: NSMapTableValueCallBacks;

export var NSObjectNotAvailableException: string;

export var NSOldStyleException: string;

export function NSOpenStepRootDirectory(): string;

export const NSOpenStepUnicodeReservedBase: number;

export interface NSOperatingSystemVersion {
	majorVersion: number;
	minorVersion: number;
	patchVersion: number;
}
export var NSOperatingSystemVersion: interop.StructType<NSOperatingSystemVersion>;

/**
 * @since 2.0
 */
export class NSOperation extends NSObject {

	/**
	 * @since 7.0
	 */
	readonly asynchronous: boolean;

	readonly cancelled: boolean;

	/**
	 * @since 4.0
	 */
	completionBlock: () => void | null;

	readonly concurrent: boolean;

	readonly dependencies: NSArray<NSOperation>;

	readonly executing: boolean;

	readonly finished: boolean;

	/**
	 * @since 8.0
	 */
	name: string | null;

	/**
	 * @since 8.0
	 */
	qualityOfService: NSQualityOfService;

	queuePriority: NSOperationQueuePriority;

	readonly ready: boolean;

	/**
	 * @since 4.0
	 * @deprecated 8.0
	 */
	threadPriority: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSOperation.Initializers>);

	addDependency(op: NSOperation): void;

	cancel(): void;

	main(): void;

	removeDependency(op: NSOperation): void;

	start(): void;

	/**
	 * @since 4.0
	 */
	waitUntilFinished(): void;
}

export namespace NSOperation {
	/** The initializer token objects NSOperation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 2.0
 */
export class NSOperationQueue extends NSObject implements NSProgressReporting {

	maxConcurrentOperationCount: number;

	/**
	 * @since 4.0
	 */
	name: string | null;

	/**
	 * @since 4.0
	 * @deprecated 100000
	 */
	readonly operationCount: number;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	readonly operations: NSArray<NSOperation>;

	/**
	 * @since 8.0
	 */
	qualityOfService: NSQualityOfService;

	suspended: boolean;

	/**
	 * @since 8.0
	 */
	underlyingQueue: NSObject & OS_dispatch_queue | null;

	/**
	 * @since 4.0
	 */
	static readonly currentQueue: NSOperationQueue | null;

	/**
	 * @since 4.0
	 */
	static readonly mainQueue: NSOperationQueue;

	readonly progress: NSProgress; // inherited from NSProgressReporting

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSOperationQueue.Initializers>);

	/**
	 * @since 13.0
	 */
	addBarrierBlock(barrier: () => void): void;

	addOperation(op: NSOperation): void;

	/**
	 * @since 4.0
	 */
	addOperationWithBlock(block: () => void): void;

	/**
	 * @since 4.0
	 */
	addOperationsWaitUntilFinished(ops: NSArray<NSOperation> | NSOperation[], wait: boolean): void;

	cancelAllOperations(): void;

	waitUntilAllOperationsAreFinished(): void;
}

export namespace NSOperationQueue {
	/** The initializer token objects NSOperationQueue answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export var NSOperationQueueDefaultMaxConcurrentOperationCount: number;

export const enum NSOperationQueuePriority {

	VeryLow = -8,

	Low = -4,

	Normal = 0,

	High = 4,

	VeryHigh = 8
}

/**
 * @since 13.0
 */
export class NSOrderedCollectionChange<ObjectType> extends NSObject {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ObjectType>(): NSOrderedCollectionChange<ObjectType>; // inherited from NSObject

	static changeWithObjectTypeIndex<ObjectType>(anObject: any | null, type: NSCollectionChangeType, index: number): NSOrderedCollectionChange<any>;

	static changeWithObjectTypeIndexAssociatedIndex<ObjectType>(anObject: any | null, type: NSCollectionChangeType, index: number, associatedIndex: number): NSOrderedCollectionChange<any>;

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ObjectType>(): NSOrderedCollectionChange<ObjectType>; // inherited from NSObject

	readonly associatedIndex: number;

	readonly changeType: NSCollectionChangeType;

	readonly index: number;

	readonly object: any | null;

	constructor(o: { object: any | null; type: NSCollectionChangeType; index: number; });

	constructor(o: { object: any | null; type: NSCollectionChangeType; index: number; associatedIndex: number; });

	constructor(args: interop.Args<{}, NSOrderedCollectionChange.Initializers<ObjectType>>);

	initWithObjectTypeIndex(anObject: any | null, type: NSCollectionChangeType, index: number): this;

	initWithObjectTypeIndexAssociatedIndex(anObject: any | null, type: NSCollectionChangeType, index: number, associatedIndex: number): this;
}

export namespace NSOrderedCollectionChange {
	/** The initializer token objects NSOrderedCollectionChange answers to, for [interop.initializer.args]. */
	type Initializers<ObjectType> = { object: any | null; type: NSCollectionChangeType; index: number; } | { object: any | null; type: NSCollectionChangeType; index: number; associatedIndex: number; };
}

/**
 * @since 13.0
 */
export class NSOrderedCollectionDifference<ObjectType> extends NSObject implements NSFastEnumeration {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ObjectType>(): NSOrderedCollectionDifference<ObjectType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ObjectType>(): NSOrderedCollectionDifference<ObjectType>; // inherited from NSObject

	readonly hasChanges: boolean;

	/**
	 * @since 13.0
	 */
	readonly insertions: NSArray<NSOrderedCollectionChange<any>>;

	/**
	 * @since 13.0
	 */
	readonly removals: NSArray<NSOrderedCollectionChange<any>>;
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(o: { changes: NSArray<NSOrderedCollectionChange<any>> | NSOrderedCollectionChange<any>[]; });

	constructor(o: { insertIndexes: NSIndexSet; insertedObjects: NSArray<any> | any[] | null; removeIndexes: NSIndexSet; removedObjects: NSArray<any> | any[] | null; });

	constructor(o: { insertIndexes: NSIndexSet; insertedObjects: NSArray<any> | any[] | null; removeIndexes: NSIndexSet; removedObjects: NSArray<any> | any[] | null; additionalChanges: NSArray<NSOrderedCollectionChange<any>> | NSOrderedCollectionChange<any>[]; });

	constructor(args: interop.Args<{}, NSOrderedCollectionDifference.Initializers<ObjectType>>);

	differenceByTransformingChangesWithBlock(block: (p1: NSOrderedCollectionChange<any>) => NSOrderedCollectionChange<any>): NSOrderedCollectionDifference<any>;

	initWithChanges(changes: NSArray<NSOrderedCollectionChange<any>> | NSOrderedCollectionChange<any>[]): this;

	initWithInsertIndexesInsertedObjectsRemoveIndexesRemovedObjects(inserts: NSIndexSet, insertedObjects: NSArray<any> | any[] | null, removes: NSIndexSet, removedObjects: NSArray<any> | any[] | null): this;

	initWithInsertIndexesInsertedObjectsRemoveIndexesRemovedObjectsAdditionalChanges(inserts: NSIndexSet, insertedObjects: NSArray<any> | any[] | null, removes: NSIndexSet, removedObjects: NSArray<any> | any[] | null, changes: NSArray<NSOrderedCollectionChange<any>> | NSOrderedCollectionChange<any>[]): this;

	/**
	 * @since 13.0
	 */
	inverseDifference(): this;
}

export namespace NSOrderedCollectionDifference {
	/** The initializer token objects NSOrderedCollectionDifference answers to, for [interop.initializer.args]. */
	type Initializers<ObjectType> = Record<string, never> | { changes: NSArray<NSOrderedCollectionChange<any>> | NSOrderedCollectionChange<any>[]; } | { insertIndexes: NSIndexSet; insertedObjects: NSArray<any> | any[] | null; removeIndexes: NSIndexSet; removedObjects: NSArray<any> | any[] | null; } | { insertIndexes: NSIndexSet; insertedObjects: NSArray<any> | any[] | null; removeIndexes: NSIndexSet; removedObjects: NSArray<any> | any[] | null; additionalChanges: NSArray<NSOrderedCollectionChange<any>> | NSOrderedCollectionChange<any>[]; };
}

/**
 * @since 13.0
 */
export const enum NSOrderedCollectionDifferenceCalculationOptions {

	OmitInsertedObjects = 1,

	OmitRemovedObjects = 2,

	InferMoves = 4
}

/**
 * @since 5.0
 */
export class NSOrderedSet<ObjectType> extends NSObject implements NSCopying, NSFastEnumeration, NSMutableCopying, NSSecureCoding {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ObjectType>(): NSOrderedSet<ObjectType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ObjectType>(): NSOrderedSet<ObjectType>; // inherited from NSObject

	static orderedSet<ObjectType>(): NSOrderedSet<ObjectType>;

	static orderedSetWithArray<ObjectType>(array: NSArray<any> | any[]): NSOrderedSet<ObjectType>;

	static orderedSetWithArrayRangeCopyItems<ObjectType>(array: NSArray<any> | any[], range: NSRange, flag: boolean): NSOrderedSet<ObjectType>;

	static orderedSetWithObject<ObjectType>(object: any): NSOrderedSet<ObjectType>;

	static orderedSetWithObjects<ObjectType>(firstObj: any): NSOrderedSet<ObjectType>;

	static orderedSetWithObjectsCount<ObjectType>(objects: interop.Reference<any>, cnt: number): NSOrderedSet<ObjectType>;

	static orderedSetWithOrderedSet<ObjectType>(set: NSOrderedSet<any>): NSOrderedSet<ObjectType>;

	static orderedSetWithOrderedSetRangeCopyItems<ObjectType>(set: NSOrderedSet<any>, range: NSRange, flag: boolean): NSOrderedSet<ObjectType>;

	static orderedSetWithSet<ObjectType>(set: NSSet<any>): NSOrderedSet<ObjectType>;

	static orderedSetWithSetCopyItems<ObjectType>(set: NSSet<any>, flag: boolean): NSOrderedSet<ObjectType>;

	readonly array: NSArray<any>;

	readonly count: number;

	readonly firstObject: any | null;

	readonly lastObject: any | null;

	readonly reversedOrderedSet: NSOrderedSet<any>;

	readonly set: NSSet<any>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding
	[index: number]: any;
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(o: { array: NSArray<any> | any[]; });

	constructor(o: { array: NSArray<any> | any[]; copyItems: boolean; });

	constructor(o: { array: NSArray<any> | any[]; range: NSRange; copyItems: boolean; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { object: any; });

	constructor(o: { objects: any; });

	constructor(o: { objects: interop.Reference<any> | null; count: number; });

	constructor(o: { orderedSet: NSOrderedSet<any>; });

	constructor(o: { orderedSet: NSOrderedSet<any>; copyItems: boolean; });

	constructor(o: { orderedSet: NSOrderedSet<any>; range: NSRange; copyItems: boolean; });

	constructor(o: { set: NSSet<any>; });

	constructor(o: { set: NSSet<any>; copyItems: boolean; });

	constructor(args: interop.Args<{}, NSOrderedSet.Initializers<ObjectType>>);

	containsObject(object: any): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	descriptionWithLocale(locale: any | null): string;

	descriptionWithLocaleIndent(locale: any | null, level: number): string;

	differenceFromOrderedSet(other: NSOrderedSet<any>): NSOrderedCollectionDifference<any>;

	differenceFromOrderedSetWithOptions(other: NSOrderedSet<any>, options: NSOrderedCollectionDifferenceCalculationOptions): NSOrderedCollectionDifference<any>;

	differenceFromOrderedSetWithOptionsUsingEquivalenceTest(other: NSOrderedSet<any>, options: NSOrderedCollectionDifferenceCalculationOptions, block: (p1: any, p2: any) => boolean): NSOrderedCollectionDifference<any>;

	encodeWithCoder(coder: NSCoder): void;

	enumerateObjectsAtIndexesOptionsUsingBlock(s: NSIndexSet, opts: NSEnumerationOptions, block: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	enumerateObjectsUsingBlock(block: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	enumerateObjectsWithOptionsUsingBlock(opts: NSEnumerationOptions, block: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 5.0
	 */
	filteredOrderedSetUsingPredicate(p: NSPredicate): NSOrderedSet<any>;

	getObjectsRange(objects: interop.Reference<any> | null, range: NSRange): void;

	indexOfObject(object: any): number;

	indexOfObjectAtIndexesOptionsPassingTest(s: NSIndexSet, opts: NSEnumerationOptions, predicate: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => boolean): number;

	indexOfObjectInSortedRangeOptionsUsingComparator(object: any, range: NSRange, opts: NSBinarySearchingOptions, cmp: (p1: any, p2: any) => NSComparisonResult): number;

	indexOfObjectPassingTest(predicate: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => boolean): number;

	indexOfObjectWithOptionsPassingTest(opts: NSEnumerationOptions, predicate: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => boolean): number;

	indexesOfObjectsAtIndexesOptionsPassingTest(s: NSIndexSet, opts: NSEnumerationOptions, predicate: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => boolean): NSIndexSet;

	indexesOfObjectsPassingTest(predicate: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => boolean): NSIndexSet;

	indexesOfObjectsWithOptionsPassingTest(opts: NSEnumerationOptions, predicate: (p1: any, p2: number, p3: interop.Pointer | interop.Reference<boolean> | null) => boolean): NSIndexSet;

	initWithArray(array: NSArray<any> | any[]): this;

	initWithArrayCopyItems(set: NSArray<any> | any[], flag: boolean): this;

	initWithArrayRangeCopyItems(set: NSArray<any> | any[], range: NSRange, flag: boolean): this;

	initWithCoder(coder: NSCoder): this;

	initWithObject(object: any): this;

	initWithObjects(firstObj: any): this;

	initWithObjectsCount(objects: interop.Reference<any> | null, cnt: number): this;

	initWithOrderedSet(set: NSOrderedSet<any>): this;

	initWithOrderedSetCopyItems(set: NSOrderedSet<any>, flag: boolean): this;

	initWithOrderedSetRangeCopyItems(set: NSOrderedSet<any>, range: NSRange, flag: boolean): this;

	initWithSet(set: NSSet<any>): this;

	initWithSetCopyItems(set: NSSet<any>, flag: boolean): this;

	intersectsOrderedSet(other: NSOrderedSet<any>): boolean;

	intersectsSet(set: NSSet<any>): boolean;

	isEqualToOrderedSet(other: NSOrderedSet<any>): boolean;

	isSubsetOfOrderedSet(other: NSOrderedSet<any>): boolean;

	isSubsetOfSet(set: NSSet<any>): boolean;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	objectAtIndex(idx: number): any;

	/**
	 * @since 6.0
	 */
	objectAtIndexedSubscript(idx: number): any;

	objectEnumerator(): NSEnumerator<any>;

	objectsAtIndexes(indexes: NSIndexSet): NSArray<any>;

	orderedSetByApplyingDifference(difference: NSOrderedCollectionDifference<any>): NSOrderedSet<any> | null;

	reverseObjectEnumerator(): NSEnumerator<any>;

	sortedArrayUsingComparator(cmptr: (p1: any, p2: any) => NSComparisonResult): NSArray<any>;

	/**
	 * @since 5.0
	 */
	sortedArrayUsingDescriptors(sortDescriptors: NSArray<NSSortDescriptor> | NSSortDescriptor[]): NSArray<any>;

	sortedArrayWithOptionsUsingComparator(opts: NSSortOptions, cmptr: (p1: any, p2: any) => NSComparisonResult): NSArray<any>;
}

export namespace NSOrderedSet {
	/** The initializer token objects NSOrderedSet answers to, for [interop.initializer.args]. */
	type Initializers<ObjectType> = Record<string, never> | { array: NSArray<any> | any[]; } | { array: NSArray<any> | any[]; copyItems: boolean; } | { array: NSArray<any> | any[]; range: NSRange; copyItems: boolean; } | { coder: NSCoder; } | { object: any; } | { objects: any; } | { objects: interop.Reference<any> | null; count: number; } | { orderedSet: NSOrderedSet<any>; } | { orderedSet: NSOrderedSet<any>; copyItems: boolean; } | { orderedSet: NSOrderedSet<any>; range: NSRange; copyItems: boolean; } | { set: NSSet<any>; } | { set: NSSet<any>; copyItems: boolean; };
}

/**
 * @since 4.0
 */
export class NSOrthography extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 11.0
	 */
	static defaultOrthographyForLanguage(language: string): NSOrthography;

	/**
	 * @since 4.0
	 */
	static orthographyWithDominantScriptLanguageMap(script: string, map: NSDictionary<string, NSArray<string>>): NSOrthography;

	/**
	 * @since 4.0
	 */
	readonly allLanguages: NSArray<string>;

	/**
	 * @since 4.0
	 */
	readonly allScripts: NSArray<string>;

	/**
	 * @since 4.0
	 */
	readonly dominantLanguage: string;

	readonly dominantScript: string;

	readonly languageMap: NSDictionary<string, NSArray<string>>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 4.0
	 */
	constructor(o: { dominantScript: string; languageMap: NSDictionary<string, NSArray<string>>; });

	constructor(args: interop.Args<{}, NSOrthography.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 4.0
	 */
	dominantLanguageForScript(script: string): string | null;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 4.0
	 */
	initWithDominantScriptLanguageMap(script: string, map: NSDictionary<string, NSArray<string>>): this;

	/**
	 * @since 4.0
	 */
	languagesForScript(script: string): NSArray<string> | null;
}

export namespace NSOrthography {
	/** The initializer token objects NSOrthography answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { dominantScript: string; languageMap: NSDictionary<string, NSArray<string>>; };
}

export class NSOutputStream extends NSStream {

	static outputStreamToBufferCapacity(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, capacity: number): NSOutputStream;

	static outputStreamToFileAtPathAppend(path: string, shouldAppend: boolean): NSOutputStream;

	static outputStreamToMemory(): NSOutputStream;

	/**
	 * @since 4.0
	 */
	static outputStreamWithURLAppend(url: NSURL, shouldAppend: boolean): NSOutputStream;

	readonly hasSpaceAvailable: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { toBuffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; capacity: number; });

	constructor(o: { toFileAtPath: string; append: boolean; });

	constructor(o: { toMemory: void; });

	/**
	 * @since 4.0
	 */
	constructor(o: { URL: NSURL; append: boolean; });

	constructor(args: interop.Args<{}, NSOutputStream.Initializers>);

	initToBufferCapacity(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, capacity: number): this;

	initToFileAtPathAppend(path: string, shouldAppend: boolean): this;

	initToMemory(): this;

	/**
	 * @since 4.0
	 */
	initWithURLAppend(url: NSURL, shouldAppend: boolean): this;

	writeMaxLength(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, len: number): number;
}

export namespace NSOutputStream {
	/** The initializer token objects NSOutputStream answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { toBuffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; capacity: number; } | { toFileAtPath: string; append: boolean; } | { toMemory: void; } | { URL: NSURL; append: boolean; };
}

export var NSOwnedObjectIdentityHashCallBacks: NSHashTableCallBacks;

export var NSOwnedPointerHashCallBacks: NSHashTableCallBacks;

export var NSOwnedPointerMapKeyCallBacks: NSMapTableKeyCallBacks;

export var NSOwnedPointerMapValueCallBacks: NSMapTableValueCallBacks;

export var NSPOSIXErrorDomain: string;

export function NSPageSize(): number;

export var NSParseErrorException: string;

/**
 * @since 4.0
 * @deprecated 8.0
 */
export var NSPersianCalendar: string;

/**
 * @since 9.0
 */
export var NSPersonNameComponentDelimiter: string;

/**
 * @since 9.0
 */
export var NSPersonNameComponentFamilyName: string;

/**
 * @since 9.0
 */
export var NSPersonNameComponentGivenName: string;

/**
 * @since 9.0
 */
export var NSPersonNameComponentKey: string;

/**
 * @since 9.0
 */
export var NSPersonNameComponentMiddleName: string;

/**
 * @since 9.0
 */
export var NSPersonNameComponentNickname: string;

/**
 * @since 9.0
 */
export var NSPersonNameComponentPrefix: string;

/**
 * @since 9.0
 */
export var NSPersonNameComponentSuffix: string;

/**
 * @since 9.0
 */
export class NSPersonNameComponents extends NSObject implements NSCopying, NSSecureCoding {

	familyName: string | null;

	givenName: string | null;

	middleName: string | null;

	namePrefix: string | null;

	nameSuffix: string | null;

	nickname: string | null;

	phoneticRepresentation: NSPersonNameComponents | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSPersonNameComponents.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NSPersonNameComponents {
	/** The initializer token objects NSPersonNameComponents answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class NSPersonNameComponentsFormatter extends NSFormatter {

	static localizedStringFromPersonNameComponentsStyleOptions(components: NSPersonNameComponents, nameFormatStyle: NSPersonNameComponentsFormatterStyle, nameOptions: NSPersonNameComponentsFormatterOptions): string;

	/**
	 * @since 15.0
	 */
	locale: NSLocale;

	phonetic: boolean;

	style: NSPersonNameComponentsFormatterStyle;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSPersonNameComponentsFormatter.Initializers>);

	annotatedStringFromPersonNameComponents(components: NSPersonNameComponents): NSAttributedString;

	/**
	 * @since 10.0
	 */
	personNameComponentsFromString(string: string): NSPersonNameComponents | null;

	stringFromPersonNameComponents(components: NSPersonNameComponents): string;
}

export namespace NSPersonNameComponentsFormatter {
	/** The initializer token objects NSPersonNameComponentsFormatter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export const enum NSPersonNameComponentsFormatterOptions {

	Phonetic = 2
}

/**
 * @since 9.0
 */
export const enum NSPersonNameComponentsFormatterStyle {

	Default = 0,

	Short = 1,

	Medium = 2,

	Long = 3,

	Abbreviated = 4
}

export class NSPipe extends NSObject {

	static pipe(): NSPipe;

	readonly fileHandleForReading: NSFileHandle;

	readonly fileHandleForWriting: NSFileHandle;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSPipe.Initializers>);
}

export namespace NSPipe {
	/** The initializer token objects NSPipe answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 6.0
 */
export class NSPointerArray extends NSObject implements NSCopying, NSFastEnumeration, NSSecureCoding {

	static pointerArrayWithOptions(options: NSPointerFunctionsOptions): NSPointerArray;

	static pointerArrayWithPointerFunctions(functions: NSPointerFunctions): NSPointerArray;

	/**
	 * @since 6.0
	 */
	static strongObjectsPointerArray(): NSPointerArray;

	/**
	 * @since 6.0
	 */
	static weakObjectsPointerArray(): NSPointerArray;

	readonly allObjects: NSArray<any>;

	count: number;

	readonly pointerFunctions: NSPointerFunctions;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { options: NSPointerFunctionsOptions; });

	constructor(o: { pointerFunctions: NSPointerFunctions; });

	constructor(args: interop.Args<{}, NSPointerArray.Initializers>);

	addPointer(pointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

	compact(): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithOptions(options: NSPointerFunctionsOptions): this;

	initWithPointerFunctions(functions: NSPointerFunctions): this;

	insertPointerAtIndex(item: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, index: number): void;

	pointerAtIndex(index: number): interop.Pointer | interop.Reference<any> | null;

	removePointerAtIndex(index: number): void;

	replacePointerAtIndexWithPointer(index: number, item: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;
}

export namespace NSPointerArray {
	/** The initializer token objects NSPointerArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { options: NSPointerFunctionsOptions; } | { pointerFunctions: NSPointerFunctions; };
}

/**
 * @since 6.0
 */
export class NSPointerFunctions extends NSObject implements NSCopying {

	static pointerFunctionsWithOptions(options: NSPointerFunctionsOptions): NSPointerFunctions;

	acquireFunction: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number> | null, p3: boolean) => interop.Pointer | interop.Reference<any> | null> | null;

	descriptionFunction: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => string | null> | null;

	hashFunction: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number> | null) => number> | null;

	isEqualFunction: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number> | null) => boolean> | null;

	relinquishFunction: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number> | null) => void> | null;

	sizeFunction: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null) => number> | null;

	/**
	 * @since 2.0
	 * @deprecated 10.0
	 */
	usesStrongWriteBarrier: boolean;

	/**
	 * @since 2.0
	 * @deprecated 10.0
	 */
	usesWeakReadAndWriteBarriers: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { options: NSPointerFunctionsOptions; });

	constructor(args: interop.Args<{}, NSPointerFunctions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithOptions(options: NSPointerFunctionsOptions): this;
}

export namespace NSPointerFunctions {
	/** The initializer token objects NSPointerFunctions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { options: NSPointerFunctionsOptions; };
}

export const enum NSPointerFunctionsOptions {

	StrongMemory = 0,

	ZeroingWeakMemory = 1,

	OpaqueMemory = 2,

	MallocMemory = 3,

	MachVirtualMemory = 4,

	WeakMemory = 5,

	ObjectPersonality = 0,

	OpaquePersonality = 256,

	ObjectPointerPersonality = 512,

	CStringPersonality = 768,

	StructPersonality = 1024,

	IntegerPersonality = 1280,

	CopyIn = 65536
}

export var NSPointerToStructHashCallBacks: NSHashTableCallBacks;

export class NSPort extends NSObject implements NSCoding, NSCopying {

	static port(): NSPort;

	readonly reservedSpaceLength: number;

	readonly valid: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSPort.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	delegate(): NSPortDelegate | null;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	invalidate(): void;

	removeFromRunLoopForMode(runLoop: NSRunLoop, mode: string): void;

	scheduleInRunLoopForMode(runLoop: NSRunLoop, mode: string): void;

	sendBeforeDateComponentsFromReserved(limitDate: Date, components: NSMutableArray<any> | null, receivePort: NSPort | null, headerSpaceReserved: number): boolean;

	sendBeforeDateMsgidComponentsFromReserved(limitDate: Date, msgID: number, components: NSMutableArray<any> | null, receivePort: NSPort | null, headerSpaceReserved: number): boolean;

	setDelegate(anObject: NSPortDelegate | null): void;
}

export namespace NSPort {
	/** The initializer token objects NSPort answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface NSPortDelegate extends NSObjectProtocol {
}
export var NSPortDelegate: {

	prototype: NSPortDelegate;
};

export var NSPortDidBecomeInvalidNotification: string;

export var NSPortReceiveException: string;

export var NSPortSendException: string;

export var NSPortTimeoutException: string;

export const enum NSPostingStyle {

	WhenIdle = 1,

	ASAP = 2,

	Now = 3
}

/**
 * @since 3.0
 */
export class NSPredicate extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 4.0
	 */
	static predicateWithBlock(block: (p1: any | null, p2: NSDictionary<string, any> | null) => boolean): NSPredicate;

	static predicateWithFormatArgumentArray(predicateFormat: string, _arguments: NSArray<any> | any[] | null): NSPredicate;

	static predicateWithValue(value: boolean): NSPredicate;

	readonly predicateFormat: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSPredicate.Initializers>);

	/**
	 * @since 7.0
	 */
	allowEvaluation(): void;

	/**
	 * @since 26.4
	 */
	allowEvaluationWithValidatorError(validator: NSPredicateValidating, error?: interop.Reference<NSError>): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	evaluateWithObject(object: any | null): boolean;

	/**
	 * @since 3.0
	 */
	evaluateWithObjectSubstitutionVariables(object: any | null, bindings: NSDictionary<string, any> | null): boolean;

	initWithCoder(coder: NSCoder): this;

	predicateWithSubstitutionVariables(variables: NSDictionary<string, any>): this;
}

export namespace NSPredicate {
	/** The initializer token objects NSPredicate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum NSPredicateOperatorType {

	LessThanPredicateOperatorType = 0,

	LessThanOrEqualToPredicateOperatorType = 1,

	GreaterThanPredicateOperatorType = 2,

	GreaterThanOrEqualToPredicateOperatorType = 3,

	EqualToPredicateOperatorType = 4,

	NotEqualToPredicateOperatorType = 5,

	MatchesPredicateOperatorType = 6,

	LikePredicateOperatorType = 7,

	BeginsWithPredicateOperatorType = 8,

	EndsWithPredicateOperatorType = 9,

	InPredicateOperatorType = 10,

	CustomSelectorPredicateOperatorType = 11,

	ContainsPredicateOperatorType = 99,

	BetweenPredicateOperatorType = 100
}

/**
 * @since 26.4
 */
export interface NSPredicateValidating extends NSObjectProtocol {

	visitExpressionError?(expression: NSExpression, error?: interop.Reference<NSError>): boolean;

	visitExpressionKeyPathScopeKeyError?(expression: NSExpression, scope: string | null, key: string | null, error?: interop.Reference<NSError>): boolean;

	visitOperatorTypeError?(operatorType: NSPredicateOperatorType, error?: interop.Reference<NSError>): boolean;

	visitPredicateError?(predicate: NSPredicate, error?: interop.Reference<NSError>): boolean;
}
export var NSPredicateValidating: {

	prototype: NSPredicateValidating;
};

/**
 * @since 15.0
 */
export class NSPresentationIntent extends NSObject implements NSCopying, NSSecureCoding {

	static blockQuoteIntentWithIdentityNestedInsideIntent(identity: number, parent: NSPresentationIntent | null): NSPresentationIntent;

	static codeBlockIntentWithIdentityLanguageHintNestedInsideIntent(identity: number, languageHint: string | null, parent: NSPresentationIntent | null): NSPresentationIntent;

	static headerIntentWithIdentityLevelNestedInsideIntent(identity: number, level: number, parent: NSPresentationIntent | null): NSPresentationIntent;

	static listItemIntentWithIdentityOrdinalNestedInsideIntent(identity: number, ordinal: number, parent: NSPresentationIntent | null): NSPresentationIntent;

	static orderedListIntentWithIdentityNestedInsideIntent(identity: number, parent: NSPresentationIntent | null): NSPresentationIntent;

	static paragraphIntentWithIdentityNestedInsideIntent(identity: number, parent: NSPresentationIntent | null): NSPresentationIntent;

	static tableCellIntentWithIdentityColumnNestedInsideIntent(identity: number, column: number, parent: NSPresentationIntent | null): NSPresentationIntent;

	static tableHeaderRowIntentWithIdentityNestedInsideIntent(identity: number, parent: NSPresentationIntent | null): NSPresentationIntent;

	static tableIntentWithIdentityColumnCountAlignmentsNestedInsideIntent(identity: number, columnCount: number, alignments: NSArray<number> | number[], parent: NSPresentationIntent | null): NSPresentationIntent;

	static tableRowIntentWithIdentityRowNestedInsideIntent(identity: number, row: number, parent: NSPresentationIntent | null): NSPresentationIntent;

	static thematicBreakIntentWithIdentityNestedInsideIntent(identity: number, parent: NSPresentationIntent | null): NSPresentationIntent;

	static unorderedListIntentWithIdentityNestedInsideIntent(identity: number, parent: NSPresentationIntent | null): NSPresentationIntent;

	readonly column: number;

	readonly columnAlignments: NSArray<number> | null;

	readonly columnCount: number;

	readonly headerLevel: number;

	readonly identity: number;

	readonly indentationLevel: number;

	readonly intentKind: NSPresentationIntentKind;

	readonly languageHint: string | null;

	readonly ordinal: number;

	readonly parentIntent: NSPresentationIntent | null;

	readonly row: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSPresentationIntent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	isEquivalentToPresentationIntent(other: NSPresentationIntent): boolean;
}

export namespace NSPresentationIntent {
	/** The initializer token objects NSPresentationIntent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 15.0
 */
export var NSPresentationIntentAttributeName: string;

/**
 * @since 15.0
 */
export const enum NSPresentationIntentKind {

	Paragraph = 0,

	Header = 1,

	OrderedList = 2,

	UnorderedList = 3,

	ListItem = 4,

	CodeBlock = 5,

	BlockQuote = 6,

	ThematicBreak = 7,

	Table = 8,

	TableHeaderRow = 9,

	TableRow = 10,

	TableCell = 11
}

/**
 * @since 15.0
 */
export const enum NSPresentationIntentTableColumnAlignment {

	Left = 0,

	Center = 1,

	Right = 2
}

export class NSProcessInfo extends NSObject {

	/**
	 * @since 2.0
	 */
	readonly activeProcessorCount: number;

	readonly arguments: NSArray<string>;

	readonly environment: NSDictionary<string, string>;

	readonly globallyUniqueString: string;

	readonly hostName: string;

	/**
	 * @since 14.0
	 */
	readonly iOSAppOnMac: boolean;

	/**
	 * @since 26.1
	 */
	readonly iOSAppOnVision: boolean;

	/**
	 * @since 9.0
	 */
	readonly lowPowerModeEnabled: boolean;

	/**
	 * @since 13.0
	 */
	readonly macCatalystApp: boolean;

	/**
	 * @since 8.0
	 */
	readonly operatingSystemVersion: NSOperatingSystemVersion;

	readonly operatingSystemVersionString: string;

	/**
	 * @since 2.0
	 */
	readonly physicalMemory: number;

	readonly processIdentifier: number;

	processName: string;

	/**
	 * @since 2.0
	 */
	readonly processorCount: number;

	/**
	 * @since 4.0
	 */
	readonly systemUptime: number;

	/**
	 * @since 11.0
	 */
	readonly thermalState: NSProcessInfoThermalState;

	static readonly processInfo: NSProcessInfo;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSProcessInfo.Initializers>);

	/**
	 * @since 7.0
	 */
	beginActivityWithOptionsReason(options: NSActivityOptions, reason: string): NSObjectProtocol;

	/**
	 * @since 7.0
	 */
	endActivity(activity: NSObjectProtocol): void;

	/**
	 * @since 8.0
	 */
	isOperatingSystemAtLeastVersion(version: NSOperatingSystemVersion): boolean;

	/**
	 * @since 2.0
	 * @deprecated 8.0
	 */
	operatingSystem(): number;

	/**
	 * @since 2.0
	 * @deprecated 8.0
	 */
	operatingSystemName(): string;

	/**
	 * @since 7.0
	 */
	performActivityWithOptionsReasonUsingBlock(options: NSActivityOptions, reason: string, block: () => void): void;

	/**
	 * @since 8.2
	 */
	performExpiringActivityWithReasonUsingBlock(reason: string, block: (p1: boolean) => void): void;
}

export namespace NSProcessInfo {
	/** The initializer token objects NSProcessInfo answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export var NSProcessInfoPowerStateDidChangeNotification: string;

/**
 * @since 11.0
 */
export const enum NSProcessInfoThermalState {

	Nominal = 0,

	Fair = 1,

	Serious = 2,

	Critical = 3
}

/**
 * @since 11.0
 */
export var NSProcessInfoThermalStateDidChangeNotification: string;

/**
 * @since 7.0
 */
export class NSProgress extends NSObject {

	static currentProgress(): NSProgress | null;

	/**
	 * @since 9.0
	 */
	static discreteProgressWithTotalUnitCount(unitCount: number): NSProgress;

	static progressWithTotalUnitCount(unitCount: number): NSProgress;

	/**
	 * @since 9.0
	 */
	static progressWithTotalUnitCountParentPendingUnitCount(unitCount: number, parent: NSProgress, portionOfParentTotalUnitCount: number): NSProgress;

	cancellable: boolean;

	cancellationHandler: () => void | null;

	readonly cancelled: boolean;

	completedUnitCount: number;

	/**
	 * @since 11.0
	 */
	estimatedTimeRemaining: number | null;

	/**
	 * @since 11.0
	 */
	fileCompletedCount: number | null;

	/**
	 * @since 11.0
	 */
	fileOperationKind: string | null;

	/**
	 * @since 11.0
	 */
	fileTotalCount: number | null;

	/**
	 * @since 11.0
	 */
	fileURL: NSURL | null;

	readonly finished: boolean;

	readonly fractionCompleted: number;

	readonly indeterminate: boolean;

	kind: string | null;

	localizedAdditionalDescription: string;

	localizedDescription: string;

	pausable: boolean;

	readonly paused: boolean;

	pausingHandler: () => void | null;

	/**
	 * @since 9.0
	 */
	resumingHandler: () => void | null;

	/**
	 * @since 11.0
	 */
	throughput: number | null;

	totalUnitCount: number;

	readonly userInfo: NSDictionary<string, any>;

	constructor(); // inherited from NSObject

	constructor(o: { parent: NSProgress | null; userInfo: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, NSProgress.Initializers>);

	/**
	 * @since 9.0
	 */
	addChildWithPendingUnitCount(child: NSProgress, inUnitCount: number): void;

	becomeCurrentWithPendingUnitCount(unitCount: number): void;

	cancel(): void;

	initWithParentUserInfo(parentProgressOrNil: NSProgress | null, userInfoOrNil: NSDictionary<string, any> | null): this;

	pause(): void;

	/**
	 * @since 11.0
	 */
	performAsCurrentWithPendingUnitCountUsingBlock(unitCount: number, work: () => void): void;

	resignCurrent(): void;

	/**
	 * @since 9.0
	 */
	resume(): void;

	setUserInfoObjectForKey(objectOrNil: any | null, key: string): void;
}

export namespace NSProgress {
	/** The initializer token objects NSProgress answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { parent: NSProgress | null; userInfo: NSDictionary<string, any> | null; };
}

/**
 * @since 7.0
 */
export var NSProgressEstimatedTimeRemainingKey: string;

/**
 * @since 7.0
 */
export var NSProgressFileCompletedCountKey: string;

/**
 * @since 7.0
 */
export var NSProgressFileOperationKindCopying: string;

/**
 * @since 7.0
 */
export var NSProgressFileOperationKindDecompressingAfterDownloading: string;

/**
 * @since 7.0
 */
export var NSProgressFileOperationKindDownloading: string;

/**
 * @since 15.0
 */
export var NSProgressFileOperationKindDuplicating: string;

/**
 * @since 7.0
 */
export var NSProgressFileOperationKindKey: string;

/**
 * @since 7.0
 */
export var NSProgressFileOperationKindReceiving: string;

/**
 * @since 8.0
 */
export var NSProgressFileOperationKindUploading: string;

/**
 * @since 7.0
 */
export var NSProgressFileTotalCountKey: string;

/**
 * @since 7.0
 */
export var NSProgressFileURLKey: string;

/**
 * @since 7.0
 */
export var NSProgressKindFile: string;

export interface NSProgressReporting extends NSObjectProtocol {

	progress: NSProgress;
}
export var NSProgressReporting: {

	prototype: NSProgressReporting;
};

/**
 * @since 7.0
 */
export var NSProgressThroughputKey: string;

export const NSPropertyListErrorMaximum: number;

export const NSPropertyListErrorMinimum: number;

export const enum NSPropertyListFormat {

	OpenStepFormat = 1,

	XMLFormat_v1_0 = 100,

	BinaryFormat_v1_0 = 200
}

export const enum NSPropertyListMutabilityOptions {

	Immutable = 0,

	MutableContainers = 1,

	MutableContainersAndLeaves = 2
}

export const NSPropertyListReadCorruptError: number;

export const NSPropertyListReadStreamError: number;

export const NSPropertyListReadUnknownVersionError: number;

export class NSPropertyListSerialization extends NSObject {

	/**
	 * @since 2.0
	 * @deprecated 8.0
	 */
	static dataFromPropertyListFormatErrorDescription(plist: any, format: NSPropertyListFormat, errorString: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): NSData | null;

	/**
	 * @since 4.0
	 */
	static dataWithPropertyListFormatOptionsError(plist: any, format: NSPropertyListFormat, opt: number, error?: interop.Reference<NSError>): NSData | null;

	/**
	 * @since 2.0
	 * @deprecated 8.0
	 */
	static propertyListFromDataMutabilityOptionFormatErrorDescription(data: NSData, opt: NSPropertyListMutabilityOptions, format: interop.Pointer | interop.Reference<NSPropertyListFormat> | ArrayBufferLike | ArrayBufferView | null, errorString: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): any | null;

	static propertyListIsValidForFormat(plist: any, format: NSPropertyListFormat): boolean;

	/**
	 * @since 4.0
	 */
	static propertyListWithDataOptionsFormatError(data: NSData, opt: NSPropertyListMutabilityOptions, format: interop.Pointer | interop.Reference<NSPropertyListFormat> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): any | null;

	/**
	 * @since 4.0
	 */
	static propertyListWithStreamOptionsFormatError(stream: NSInputStream, opt: NSPropertyListMutabilityOptions, format: interop.Pointer | interop.Reference<NSPropertyListFormat> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): any | null;

	/**
	 * @since 4.0
	 */
	static writePropertyListToStreamFormatOptionsError(plist: any, stream: NSOutputStream, format: NSPropertyListFormat, opt: number, error?: interop.Reference<NSError>): number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSPropertyListSerialization.Initializers>);
}

export namespace NSPropertyListSerialization {
	/** The initializer token objects NSPropertyListSerialization answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const NSPropertyListWriteInvalidError: number;

export const NSPropertyListWriteStreamError: number;

export const NSProprietaryStringEncoding: number;

/**
 * @since 2.0
 */
export function NSProtocolFromString(namestr: string): any /* Protocol */ | null;

export class NSProxy implements NSObjectProtocol {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;

	static class(): typeof NSObject;

	static respondsToSelector(aSelector: string): boolean;

	readonly debugDescription: string; // inherited from NSObjectProtocol

	readonly description: string; // inherited from NSObjectProtocol

	readonly hash: number; // inherited from NSObjectProtocol

	readonly isProxy: boolean; // inherited from NSObjectProtocol

	readonly superclass: typeof NSObject; // inherited from NSObjectProtocol

	class(): typeof NSObject;

	conformsToProtocol(aProtocol: any /* Protocol */): boolean;

	dealloc(): void;

	finalize(): void;

	forwardInvocation(invocation: NSInvocation): void;

	isEqual(object: any): boolean;

	isKindOfClass(aClass: typeof NSObject): boolean;

	isMemberOfClass(aClass: typeof NSObject): boolean;

	methodSignatureForSelector(sel: string): NSMethodSignature | null;

	performSelector(aSelector: string): any;

	performSelectorWithObject(aSelector: string, object: any): any;

	performSelectorWithObjectWithObject(aSelector: string, object1: any, object2: any): any;

	respondsToSelector(aSelector: string): boolean;

	retainCount(): number;

	self(): this;
}

export namespace NSProxy {
	/** The initializer token objects NSProxy answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 4.0
 */
export class NSPurgeableData extends NSMutableData implements NSDiscardableContent {

	static data(): NSPurgeableData; // inherited from NSData

	static dataWithBytesLength(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): NSPurgeableData; // inherited from NSData

	static dataWithBytesNoCopyLength(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number): NSPurgeableData; // inherited from NSData

	static dataWithBytesNoCopyLengthFreeWhenDone(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number, b: boolean): NSPurgeableData; // inherited from NSData

	static dataWithCapacity(aNumItems: number): NSPurgeableData; // inherited from NSMutableData

	static dataWithContentsOfFile(path: string): NSPurgeableData; // inherited from NSData

	static dataWithContentsOfFileOptionsError(path: string, readOptionsMask: NSDataReadingOptions, error?: interop.Reference<NSError>): NSPurgeableData; // inherited from NSData

	static dataWithContentsOfURL(url: NSURL): NSPurgeableData; // inherited from NSData

	static dataWithContentsOfURLOptionsError(url: NSURL, readOptionsMask: NSDataReadingOptions, error?: interop.Reference<NSError>): NSPurgeableData; // inherited from NSData

	static dataWithData(data: NSData): NSPurgeableData; // inherited from NSData

	static dataWithLength(length: number): NSPurgeableData; // inherited from NSMutableData

	constructor(); // inherited from NSObject

	/**
	 * @since 7.0
	 */
	constructor(o: { base64EncodedData: NSData; options: NSDataBase64DecodingOptions; }); // inherited from NSData

	/**
	 * @since 7.0
	 */
	constructor(o: { base64EncodedString: string; options: NSDataBase64DecodingOptions; }); // inherited from NSData

	/**
	 * @since 4.0
	 * @deprecated 7.0
	 */
	constructor(o: { base64Encoding: string; }); // inherited from NSData

	constructor(o: { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; }); // inherited from NSData

	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; }); // inherited from NSData

	/**
	 * @since 7.0
	 */
	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null; }); // inherited from NSData

	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; freeWhenDone: boolean; }); // inherited from NSData

	constructor(o: { capacity: number; }); // inherited from NSMutableData

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { contentsOfFile: string; }); // inherited from NSData

	constructor(o: { contentsOfFile: string; options: NSDataReadingOptions; }); // inherited from NSData

	/**
	 * @since 2.0
	 * @deprecated 8.0
	 */
	constructor(o: { contentsOfMappedFile: string; }); // inherited from NSData

	constructor(o: { contentsOfURL: NSURL; }); // inherited from NSData

	constructor(o: { contentsOfURL: NSURL; options: NSDataReadingOptions; }); // inherited from NSData

	constructor(o: { data: NSData; }); // inherited from NSData

	constructor(o: { length: number; }); // inherited from NSMutableData

	constructor(args: interop.Args<{}, NSPurgeableData.Initializers>);

	beginContentAccess(): boolean;

	discardContentIfPossible(): void;

	endContentAccess(): void;

	isContentDiscarded(): boolean;
}

export namespace NSPurgeableData {
	/** The initializer token objects NSPurgeableData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { base64EncodedData: NSData; options: NSDataBase64DecodingOptions; } | { base64EncodedString: string; options: NSDataBase64DecodingOptions; } | { base64Encoding: string; } | { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; freeWhenDone: boolean; } | { capacity: number; } | { coder: NSCoder; } | { contentsOfFile: string; } | { contentsOfFile: string; options: NSDataReadingOptions; } | { contentsOfMappedFile: string; } | { contentsOfURL: NSURL; } | { contentsOfURL: NSURL; options: NSDataReadingOptions; } | { data: NSData; } | { length: number; };
}

/**
 * @since 8.0
 */
export const enum NSQualityOfService {

	UserInteractive = 33,

	UserInitiated = 25,

	Utility = 17,

	Background = 9,

	Default = -1
}

export interface NSRange {
	location: number;
	length: number;
}
export var NSRange: interop.StructType<NSRange>;

export var NSRangeException: string;

export function NSRangeFromString(aString: string): NSRange;

/**
 * @since 2.0
 * @deprecated 6.0
 */
export function NSRealMemoryAvailable(): number;

export var NSRecoveryAttempterErrorKey: string;

export class NSRecursiveLock extends NSObject implements NSLocking {

	/**
	 * @since 2.0
	 */
	name: string | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSRecursiveLock.Initializers>);

	lock(): void;

	lockBeforeDate(limit: Date): boolean;

	tryLock(): boolean;

	unlock(): void;
}

export namespace NSRecursiveLock {
	/** The initializer token objects NSRecursiveLock answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export function NSRecycleZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

export var NSRegistrationDomain: string;

/**
 * @since 4.0
 */
export class NSRegularExpression extends NSObject implements NSCopying, NSSecureCoding {

	static escapedPatternForString(string: string): string;

	static escapedTemplateForString(string: string): string;

	static regularExpressionWithPatternOptionsError(pattern: string, options: NSRegularExpressionOptions, error?: interop.Reference<NSError>): NSRegularExpression | null;

	readonly numberOfCaptureGroups: number;

	readonly options: NSRegularExpressionOptions;

	readonly pattern: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { pattern: string; options: NSRegularExpressionOptions; });

	constructor(args: interop.Args<{}, NSRegularExpression.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	enumerateMatchesInStringOptionsRangeUsingBlock(string: string, options: NSMatchingOptions, range: NSRange, block: (p1: NSTextCheckingResult | null, p2: NSMatchingFlags, p3: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	firstMatchInStringOptionsRange(string: string, options: NSMatchingOptions, range: NSRange): NSTextCheckingResult | null;

	initWithCoder(coder: NSCoder): this;

	initWithPatternOptionsError(pattern: string, options: NSRegularExpressionOptions, error?: interop.Reference<NSError>): this;

	matchesInStringOptionsRange(string: string, options: NSMatchingOptions, range: NSRange): NSArray<NSTextCheckingResult>;

	numberOfMatchesInStringOptionsRange(string: string, options: NSMatchingOptions, range: NSRange): number;

	rangeOfFirstMatchInStringOptionsRange(string: string, options: NSMatchingOptions, range: NSRange): NSRange;

	replaceMatchesInStringOptionsRangeWithTemplate(string: NSMutableString, options: NSMatchingOptions, range: NSRange, templ: string): number;

	replacementStringForResultInStringOffsetTemplate(result: NSTextCheckingResult, string: string, offset: number, templ: string): string;

	stringByReplacingMatchesInStringOptionsRangeWithTemplate(string: string, options: NSMatchingOptions, range: NSRange, templ: string): string;
}

export namespace NSRegularExpression {
	/** The initializer token objects NSRegularExpression answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { pattern: string; options: NSRegularExpressionOptions; };
}

export const enum NSRegularExpressionOptions {

	CaseInsensitive = 1,

	AllowCommentsAndWhitespace = 2,

	IgnoreMetacharacters = 4,

	DotMatchesLineSeparators = 8,

	AnchorsMatchLines = 16,

	UseUnixLineSeparators = 32,

	UseUnicodeWordBoundaries = 64
}

/**
 * @since 13.0
 */
export class NSRelativeDateTimeFormatter extends NSFormatter {

	calendar: NSCalendar;

	dateTimeStyle: NSRelativeDateTimeFormatterStyle;

	formattingContext: NSFormattingContext;

	locale: NSLocale;

	unitsStyle: NSRelativeDateTimeFormatterUnitsStyle;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSRelativeDateTimeFormatter.Initializers>);

	localizedStringForDateRelativeToDate(date: Date, referenceDate: Date): string;

	localizedStringFromDateComponents(dateComponents: NSDateComponents): string;

	localizedStringFromTimeInterval(timeInterval: number): string;
}

export namespace NSRelativeDateTimeFormatter {
	/** The initializer token objects NSRelativeDateTimeFormatter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export const enum NSRelativeDateTimeFormatterStyle {

	Numeric = 0,

	Named = 1
}

/**
 * @since 13.0
 */
export const enum NSRelativeDateTimeFormatterUnitsStyle {

	Full = 0,

	SpellOut = 1,

	Short = 2,

	Abbreviated = 3
}

/**
 * @since 15.0
 */
export var NSReplacementIndexAttributeName: string;

/**
 * @since 4.0
 * @deprecated 8.0
 */
export var NSRepublicOfChinaCalendar: string;

export function NSResetHashTable(table: NSHashTable<any>): void;

export function NSResetMapTable(table: NSMapTable<any, any>): void;

export function NSRoundDownToMultipleOfPageSize(bytes: number): number;

export function NSRoundUpToMultipleOfPageSize(bytes: number): number;

export const enum NSRoundingMode {

	Plain = 0,

	Down = 1,

	Up = 2,

	Bankers = 3
}

export class NSRunLoop extends NSObject {

	readonly currentMode: string | null;

	static readonly currentRunLoop: NSRunLoop;

	/**
	 * @since 2.0
	 */
	static readonly mainRunLoop: NSRunLoop;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSRunLoop.Initializers>);

	acceptInputForModeBeforeDate(mode: string, limitDate: Date): void;

	addPortForMode(aPort: NSPort, mode: string): void;

	addTimerForMode(timer: NSTimer, mode: string): void;

	cancelPerformSelectorTargetArgument(aSelector: string, target: any, arg: any | null): void;

	cancelPerformSelectorsWithTarget(target: any): void;

	getCFRunLoop(): any;

	limitDateForMode(mode: string): Date | null;

	/**
	 * @since 10.0
	 */
	performBlock(block: () => void): void;

	/**
	 * @since 10.0
	 */
	performInModesBlock(modes: NSArray<string> | string[], block: () => void): void;

	performSelectorTargetArgumentOrderModes(aSelector: string, target: any, arg: any | null, order: number, modes: NSArray<string> | string[]): void;

	removePortForMode(aPort: NSPort, mode: string): void;

	run(): void;

	runModeBeforeDate(mode: string, limitDate: Date): boolean;

	runUntilDate(limitDate: Date): void;
}

export namespace NSRunLoop {
	/** The initializer token objects NSRunLoop answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 2.0
 */
export var NSRunLoopCommonModes: string;

export class NSScanner extends NSObject implements NSCopying {

	static localizedScannerWithString(string: string): any;

	static scannerWithString(string: string): NSScanner;

	readonly atEnd: boolean;

	caseSensitive: boolean;

	charactersToBeSkipped: NSCharacterSet | null;

	locale: any | null;

	scanLocation: number;

	readonly string: string;

	constructor(); // inherited from NSObject

	constructor(o: { string: string; });

	constructor(args: interop.Args<{}, NSScanner.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithString(string: string): this;

	scanCharactersFromSetIntoString(set: NSCharacterSet, result: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

	scanDecimal(dcm: interop.Pointer | interop.Reference<NSDecimal> | ArrayBufferLike | ArrayBufferView | null): boolean;

	scanDouble(result: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

	scanFloat(result: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

	/**
	 * @since 2.0
	 */
	scanHexDouble(result: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

	/**
	 * @since 2.0
	 */
	scanHexFloat(result: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

	scanHexInt(result: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

	/**
	 * @since 2.0
	 */
	scanHexLongLong(result: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

	scanInt(result: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

	/**
	 * @since 2.0
	 */
	scanInteger(result: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

	scanLongLong(result: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

	scanStringIntoString(string: string, result: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

	/**
	 * @since 7.0
	 */
	scanUnsignedLongLong(result: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

	scanUpToCharactersFromSetIntoString(set: NSCharacterSet, result: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

	scanUpToStringIntoString(string: string, result: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null): boolean;
}

export namespace NSScanner {
	/** The initializer token objects NSScanner answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { string: string; };
}

export const enum NSSearchPathDirectory {

	ApplicationDirectory = 1,

	DemoApplicationDirectory = 2,

	DeveloperApplicationDirectory = 3,

	AdminApplicationDirectory = 4,

	LibraryDirectory = 5,

	DeveloperDirectory = 6,

	UserDirectory = 7,

	DocumentationDirectory = 8,

	DocumentDirectory = 9,

	CoreServiceDirectory = 10,

	AutosavedInformationDirectory = 11,

	DesktopDirectory = 12,

	CachesDirectory = 13,

	ApplicationSupportDirectory = 14,

	DownloadsDirectory = 15,

	InputMethodsDirectory = 16,

	MoviesDirectory = 17,

	MusicDirectory = 18,

	PicturesDirectory = 19,

	PrinterDescriptionDirectory = 20,

	SharedPublicDirectory = 21,

	PreferencePanesDirectory = 22,

	ApplicationScriptsDirectory = 23,

	ItemReplacementDirectory = 99,

	AllApplicationsDirectory = 100,

	AllLibrariesDirectory = 101,

	TrashDirectory = 102
}

export const enum NSSearchPathDomainMask {

	UserDomainMask = 1,

	LocalDomainMask = 2,

	NetworkDomainMask = 4,

	SystemDomainMask = 8,

	AllDomainsMask = 65535
}

export function NSSearchPathForDirectoriesInDomains(directory: NSSearchPathDirectory, domainMask: NSSearchPathDomainMask, expandTilde: boolean): NSArray<string>;

export interface NSSecureCoding extends NSCoding {
}
export var NSSecureCoding: {

	prototype: NSSecureCoding;
};

/**
 * @since 12.0
 */
export class NSSecureUnarchiveFromDataTransformer extends NSValueTransformer {

	static readonly allowedTopLevelClasses: NSArray<typeof NSObject>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSSecureUnarchiveFromDataTransformer.Initializers>);
}

export namespace NSSecureUnarchiveFromDataTransformer {
	/** The initializer token objects NSSecureUnarchiveFromDataTransformer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.0
 */
export var NSSecureUnarchiveFromDataTransformerName: string;

export function NSSelectorFromString(aSelectorName: string): string;

export class NSSet<ObjectType> extends NSObject implements NSCopying, NSFastEnumeration, NSMutableCopying, NSSecureCoding {

	static alloc<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static alloc<ObjectType>(): NSSet<ObjectType>; // inherited from NSObject

	static new<T extends abstract new (...args: any) => any>(this: T): InstanceType<T>;
	static new<ObjectType>(): NSSet<ObjectType>; // inherited from NSObject

	static set<ObjectType>(): NSSet<ObjectType>;

	static setWithArray<ObjectType>(array: NSArray<any> | any[]): NSSet<ObjectType>;

	static setWithObject<ObjectType>(object: any): NSSet<ObjectType>;

	static setWithObjects<ObjectType>(firstObj: any): NSSet<ObjectType>;

	static setWithObjectsCount<ObjectType>(objects: interop.Reference<any>, cnt: number): NSSet<ObjectType>;

	static setWithSet<ObjectType>(set: NSSet<any>): NSSet<ObjectType>;

	readonly allObjects: NSArray<any>;

	readonly count: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(o: { array: NSArray<any> | any[]; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { objects: any; });

	constructor(o: { objects: interop.Reference<any> | null; count: number; });

	constructor(o: { set: NSSet<any>; });

	constructor(o: { set: NSSet<any>; copyItems: boolean; });

	constructor(args: interop.Args<{}, NSSet.Initializers<ObjectType>>);

	anyObject(): any | null;

	containsObject(anObject: any): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	descriptionWithLocale(locale: any | null): string;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 4.0
	 */
	enumerateObjectsUsingBlock(block: (p1: any, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 4.0
	 */
	enumerateObjectsWithOptionsUsingBlock(opts: NSEnumerationOptions, block: (p1: any, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 3.0
	 */
	filteredSetUsingPredicate(predicate: NSPredicate): NSSet<any>;

	initWithArray(array: NSArray<any> | any[]): this;

	initWithCoder(coder: NSCoder): this;

	initWithObjects(firstObj: any): this;

	initWithObjectsCount(objects: interop.Reference<any> | null, cnt: number): this;

	initWithSet(set: NSSet<any>): this;

	initWithSetCopyItems(set: NSSet<any>, flag: boolean): this;

	intersectsSet(otherSet: NSSet<any>): boolean;

	isEqualToSet(otherSet: NSSet<any>): boolean;

	isSubsetOfSet(otherSet: NSSet<any>): boolean;

	makeObjectsPerformSelector(aSelector: string): void;

	makeObjectsPerformSelectorWithObject(aSelector: string, argument: any | null): void;

	member(object: any): any | null;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	objectEnumerator(): NSEnumerator<any>;

	/**
	 * @since 4.0
	 */
	objectsPassingTest(predicate: (p1: any, p2: interop.Pointer | interop.Reference<boolean> | null) => boolean): NSSet<any>;

	/**
	 * @since 4.0
	 */
	objectsWithOptionsPassingTest(opts: NSEnumerationOptions, predicate: (p1: any, p2: interop.Pointer | interop.Reference<boolean> | null) => boolean): NSSet<any>;

	/**
	 * @since 2.0
	 */
	setByAddingObject(anObject: any): NSSet<any>;

	/**
	 * @since 2.0
	 */
	setByAddingObjectsFromArray(other: NSArray<any> | any[]): NSSet<any>;

	/**
	 * @since 2.0
	 */
	setByAddingObjectsFromSet(other: NSSet<any>): NSSet<any>;

	/**
	 * @since 4.0
	 */
	sortedArrayUsingDescriptors(sortDescriptors: NSArray<NSSortDescriptor> | NSSortDescriptor[]): NSArray<any>;
}

export namespace NSSet {
	/** The initializer token objects NSSet answers to, for [interop.initializer.args]. */
	type Initializers<ObjectType> = Record<string, never> | { array: NSArray<any> | any[]; } | { coder: NSCoder; } | { objects: any; } | { objects: interop.Reference<any> | null; count: number; } | { set: NSSet<any>; } | { set: NSSet<any>; copyItems: boolean; };
}

export function NSSetUncaughtExceptionHandler(p1: interop.Pointer | interop.Reference<interop.FunctionReference<(p1: NSException) => void>> | ArrayBufferLike | ArrayBufferView | null): void;

export function NSSetZoneName(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, name: string): void;

export const NSShiftJISStringEncoding: number;

export function NSShouldRetainWithZone(anObject: any, requestedZone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): boolean;

export class NSSimpleCString extends NSString {

	static objectWithItemProviderDataTypeIdentifierError(data: NSData, typeIdentifier: string, error?: interop.Reference<NSError>): NSSimpleCString; // inherited from NSItemProviderReading

	static string(): NSSimpleCString; // inherited from NSString

	static stringWithCStringEncoding(cString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, enc: number): NSSimpleCString; // inherited from NSString

	static stringWithCharactersLength(characters: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView, length: number): NSSimpleCString; // inherited from NSString

	static stringWithContentsOfFileEncodingError(path: string, enc: number, error?: interop.Reference<NSError>): NSSimpleCString; // inherited from NSString

	static stringWithContentsOfFileUsedEncodingError(path: string, enc: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): NSSimpleCString; // inherited from NSString

	static stringWithContentsOfURLEncodingError(url: NSURL, enc: number, error?: interop.Reference<NSError>): NSSimpleCString; // inherited from NSString

	static stringWithContentsOfURLUsedEncodingError(url: NSURL, enc: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): NSSimpleCString; // inherited from NSString

	static stringWithString(string: string): NSSimpleCString; // inherited from NSString

	static stringWithUTF8String(nullTerminatedCString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSSimpleCString; // inherited from NSString

	constructor(); // inherited from NSObject

	constructor(o: { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; }); // inherited from NSString

	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null; }); // inherited from NSString

	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; freeWhenDone: boolean; }); // inherited from NSString

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSString

	constructor(o: { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; encoding: number; }); // inherited from NSString

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; }); // inherited from NSString

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { CStringNoCopy: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; freeWhenDone: boolean; }); // inherited from NSString

	constructor(o: { characters: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; }); // inherited from NSString

	constructor(o: { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; deallocator: (p1: interop.Pointer | interop.Reference<string> | null, p2: number) => void | null; }); // inherited from NSString

	constructor(o: { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; freeWhenDone: boolean; }); // inherited from NSString

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { contentsOfFile: string; }); // inherited from NSString

	constructor(o: { contentsOfFile: string; encoding: number; }); // inherited from NSString

	constructor(o: { contentsOfFile: string; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSString

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { contentsOfURL: NSURL; }); // inherited from NSString

	constructor(o: { contentsOfURL: NSURL; encoding: number; }); // inherited from NSString

	constructor(o: { contentsOfURL: NSURL; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSString

	constructor(o: { data: NSData; encoding: number; }); // inherited from NSString

	constructor(o: { string: string; }); // inherited from NSString

	constructor(o: { UTF8String: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; }); // inherited from NSString

	constructor(args: interop.Args<{}, NSSimpleCString.Initializers>);
}

export namespace NSSimpleCString {
	/** The initializer token objects NSSimpleCString answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; freeWhenDone: boolean; } | { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; } | { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; encoding: number; } | { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; } | { CStringNoCopy: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; freeWhenDone: boolean; } | { characters: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; } | { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; deallocator: (p1: interop.Pointer | interop.Reference<string> | null, p2: number) => void | null; } | { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; freeWhenDone: boolean; } | { coder: NSCoder; } | { contentsOfFile: string; } | { contentsOfFile: string; encoding: number; } | { contentsOfFile: string; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; } | { contentsOfURL: NSURL; } | { contentsOfURL: NSURL; encoding: number; } | { contentsOfURL: NSURL; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; } | { data: NSData; encoding: number; } | { string: string; } | { UTF8String: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; };
}

export class NSSocketPort extends NSPort {

	readonly address: NSData;

	readonly protocol: number;

	readonly protocolFamily: number;

	readonly socket: number;

	readonly socketType: number;

	constructor(); // inherited from NSObject

	constructor(o: { remoteWithProtocolFamily: number; socketType: number; protocol: number; address: NSData; });

	constructor(o: { remoteWithTCPPort: number; host: string | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { protocolFamily: number; socketType: number; protocol: number; address: NSData; });

	constructor(o: { protocolFamily: number; socketType: number; protocol: number; socket: number; });

	constructor(o: { TCPPort: number; });

	constructor(args: interop.Args<{}, NSSocketPort.Initializers>);

	initRemoteWithProtocolFamilySocketTypeProtocolAddress(family: number, type: number, protocol: number, address: NSData): this;

	initRemoteWithTCPPortHost(port: number, hostName: string | null): this;

	initWithProtocolFamilySocketTypeProtocolAddress(family: number, type: number, protocol: number, address: NSData): this;

	initWithProtocolFamilySocketTypeProtocolSocket(family: number, type: number, protocol: number, sock: number): this;

	initWithTCPPort(port: number): this;
}

export namespace NSSocketPort {
	/** The initializer token objects NSSocketPort answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { remoteWithProtocolFamily: number; socketType: number; protocol: number; address: NSData; } | { remoteWithTCPPort: number; host: string | null; } | { coder: NSCoder; } | { protocolFamily: number; socketType: number; protocol: number; address: NSData; } | { protocolFamily: number; socketType: number; protocol: number; socket: number; } | { TCPPort: number; };
}

export const NSSolarisOperatingSystem: number;

export class NSSortDescriptor extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 4.0
	 */
	static sortDescriptorWithKeyAscending(key: string | null, ascending: boolean): NSSortDescriptor;

	/**
	 * @since 4.0
	 */
	static sortDescriptorWithKeyAscendingComparator(key: string | null, ascending: boolean, cmptr: (p1: any, p2: any) => NSComparisonResult): NSSortDescriptor;

	/**
	 * @since 4.0
	 */
	static sortDescriptorWithKeyAscendingSelector(key: string | null, ascending: boolean, selector: string | null): NSSortDescriptor;

	readonly ascending: boolean;

	/**
	 * @since 4.0
	 */
	readonly comparator: (p1: any, p2: any) => NSComparisonResult;

	readonly key: string | null;

	readonly reversedSortDescriptor: any;

	readonly selector: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { key: string | null; ascending: boolean; });

	/**
	 * @since 4.0
	 */
	constructor(o: { key: string | null; ascending: boolean; comparator: (p1: any, p2: any) => NSComparisonResult; });

	constructor(o: { key: string | null; ascending: boolean; selector: string | null; });

	constructor(args: interop.Args<{}, NSSortDescriptor.Initializers>);

	/**
	 * @since 7.0
	 */
	allowEvaluation(): void;

	compareObjectToObject(object1: any, object2: any): NSComparisonResult;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithKeyAscending(key: string | null, ascending: boolean): this;

	/**
	 * @since 4.0
	 */
	initWithKeyAscendingComparator(key: string | null, ascending: boolean, cmptr: (p1: any, p2: any) => NSComparisonResult): this;

	initWithKeyAscendingSelector(key: string | null, ascending: boolean, selector: string | null): this;
}

export namespace NSSortDescriptor {
	/** The initializer token objects NSSortDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { key: string | null; ascending: boolean; } | { key: string | null; ascending: boolean; comparator: (p1: any, p2: any) => NSComparisonResult; } | { key: string | null; ascending: boolean; selector: string | null; };
}

export const enum NSSortOptions {

	Concurrent = 1,

	Stable = 16
}

export class NSStream extends NSObject {

	/**
	 * @since 8.0
	 */
	static getBoundStreamsWithBufferSizeInputStreamOutputStream(bufferSize: number, inputStream: interop.Pointer | interop.Reference<NSInputStream | null> | ArrayBufferLike | ArrayBufferView | null, outputStream: interop.Pointer | interop.Reference<NSOutputStream | null> | ArrayBufferLike | ArrayBufferView | null): void;

	/**
	 * @since 8.0
	 * @deprecated 100000
	 */
	static getStreamsToHostWithNamePortInputStreamOutputStream(hostname: string, port: number, inputStream: interop.Pointer | interop.Reference<NSInputStream | null> | ArrayBufferLike | ArrayBufferView | null, outputStream: interop.Pointer | interop.Reference<NSOutputStream | null> | ArrayBufferLike | ArrayBufferView | null): void;

	delegate: NSStreamDelegate | null;

	readonly streamError: NSError | null;

	readonly streamStatus: NSStreamStatus;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSStream.Initializers>);

	close(): void;

	open(): void;

	propertyForKey(key: string): any | null;

	removeFromRunLoopForMode(aRunLoop: NSRunLoop, mode: string): void;

	scheduleInRunLoopForMode(aRunLoop: NSRunLoop, mode: string): void;

	setPropertyForKey(property: any | null, key: string): boolean;
}

export namespace NSStream {
	/** The initializer token objects NSStream answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 2.0
 */
export var NSStreamDataWrittenToMemoryStreamKey: string;

export interface NSStreamDelegate extends NSObjectProtocol {

	streamHandleEvent?(aStream: NSStream, eventCode: NSStreamEvent): void;
}
export var NSStreamDelegate: {

	prototype: NSStreamDelegate;
};

export const enum NSStreamEvent {

	None = 0,

	OpenCompleted = 1,

	HasBytesAvailable = 2,

	HasSpaceAvailable = 4,

	ErrorOccurred = 8,

	EndEncountered = 16
}

/**
 * @since 2.0
 */
export var NSStreamFileCurrentOffsetKey: string;

/**
 * @since 4.0
 */
export var NSStreamNetworkServiceType: string;

/**
 * @since 5.0
 */
export var NSStreamNetworkServiceTypeBackground: string;

/**
 * @since 10.0
 */
export var NSStreamNetworkServiceTypeCallSignaling: string;

/**
 * @since 5.0
 */
export var NSStreamNetworkServiceTypeVideo: string;

/**
 * @since 4.0
 */
export var NSStreamNetworkServiceTypeVoIP: string;

/**
 * @since 5.0
 */
export var NSStreamNetworkServiceTypeVoice: string;

/**
 * @since 2.0
 */
export var NSStreamSOCKSErrorDomain: string;

/**
 * @since 2.0
 */
export var NSStreamSOCKSProxyConfigurationKey: string;

/**
 * @since 2.0
 */
export var NSStreamSOCKSProxyHostKey: string;

/**
 * @since 2.0
 */
export var NSStreamSOCKSProxyPasswordKey: string;

/**
 * @since 2.0
 */
export var NSStreamSOCKSProxyPortKey: string;

/**
 * @since 2.0
 */
export var NSStreamSOCKSProxyUserKey: string;

/**
 * @since 2.0
 */
export var NSStreamSOCKSProxyVersion4: string;

/**
 * @since 2.0
 */
export var NSStreamSOCKSProxyVersion5: string;

/**
 * @since 2.0
 */
export var NSStreamSOCKSProxyVersionKey: string;

/**
 * @since 2.0
 */
export var NSStreamSocketSSLErrorDomain: string;

/**
 * @since 2.0
 */
export var NSStreamSocketSecurityLevelKey: string;

/**
 * @since 2.0
 */
export var NSStreamSocketSecurityLevelNegotiatedSSL: string;

/**
 * @since 2.0
 */
export var NSStreamSocketSecurityLevelNone: string;

/**
 * @since 2.0
 */
export var NSStreamSocketSecurityLevelSSLv2: string;

/**
 * @since 2.0
 */
export var NSStreamSocketSecurityLevelSSLv3: string;

/**
 * @since 2.0
 */
export var NSStreamSocketSecurityLevelTLSv1: string;

export const enum NSStreamStatus {

	NotOpen = 0,

	Opening = 1,

	Open = 2,

	Reading = 3,

	Writing = 4,

	AtEnd = 5,

	Closed = 6,

	Error = 7
}

export class NSString extends NSObject implements NSCopying, NSItemProviderReading, NSItemProviderWriting, NSMutableCopying, NSSecureCoding {

	static itemProviderVisibilityForRepresentationWithTypeIdentifier(typeIdentifier: string): NSItemProviderRepresentationVisibility;

	static localizedNameOfStringEncoding(encoding: number): string;

	static objectWithItemProviderDataTypeIdentifierError(data: NSData, typeIdentifier: string, error?: interop.Reference<NSError>): NSString;

	static pathWithComponents(components: NSArray<string> | string[]): string;

	static string(): NSString;

	/**
	 * @since 8.0
	 */
	static stringEncodingForDataEncodingOptionsConvertedStringUsedLossyConversion(data: NSData, opts: NSDictionary<string, any> | null, string: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null, usedLossyConversion: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null): number;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	static stringWithCString(bytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any | null;

	static stringWithCStringEncoding(cString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, enc: number): NSString;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	static stringWithCStringLength(bytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): any | null;

	static stringWithCharactersLength(characters: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView, length: number): NSString;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	static stringWithContentsOfFile(path: string): any | null;

	static stringWithContentsOfFileEncodingError(path: string, enc: number, error?: interop.Reference<NSError>): NSString;

	static stringWithContentsOfFileUsedEncodingError(path: string, enc: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): NSString;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	static stringWithContentsOfURL(url: NSURL): any | null;

	static stringWithContentsOfURLEncodingError(url: NSURL, enc: number, error?: interop.Reference<NSError>): NSString;

	static stringWithContentsOfURLUsedEncodingError(url: NSURL, enc: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): NSString;

	static stringWithString(string: string): NSString;

	static stringWithUTF8String(nullTerminatedCString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSString;

	readonly UTF8String: interop.Pointer | interop.Reference<any> | null | null;

	readonly absolutePath: boolean;

	/**
	 * @since 2.0
	 */
	readonly boolValue: boolean;

	readonly capitalizedString: string;

	readonly decomposedStringWithCanonicalMapping: string;

	readonly decomposedStringWithCompatibilityMapping: string;

	readonly doubleValue: number;

	readonly fastestEncoding: number;

	readonly fileSystemRepresentation: interop.Pointer | interop.Reference<any> | null;

	readonly floatValue: number;

	readonly intValue: number;

	/**
	 * @since 2.0
	 */
	readonly integerValue: number;

	readonly lastPathComponent: string;

	readonly length: number;

	/**
	 * @since 9.0
	 */
	readonly localizedCapitalizedString: string;

	/**
	 * @since 9.0
	 */
	readonly localizedLowercaseString: string;

	/**
	 * @since 9.0
	 */
	readonly localizedUppercaseString: string;

	/**
	 * @since 2.0
	 */
	readonly longLongValue: number;

	readonly lowercaseString: string;

	readonly pathComponents: NSArray<string>;

	readonly pathExtension: string;

	readonly precomposedStringWithCanonicalMapping: string;

	readonly precomposedStringWithCompatibilityMapping: string;

	readonly smallestEncoding: number;

	readonly stringByAbbreviatingWithTildeInPath: string;

	readonly stringByDeletingLastPathComponent: string;

	readonly stringByDeletingPathExtension: string;

	readonly stringByExpandingTildeInPath: string;

	/**
	 * @since 7.0
	 */
	readonly stringByRemovingPercentEncoding: string | null;

	readonly stringByResolvingSymlinksInPath: string;

	readonly stringByStandardizingPath: string;

	readonly uppercaseString: string;

	static readonly availableStringEncodings: interop.Pointer | interop.Reference<number> | null;

	static readonly defaultCStringEncoding: number;

	readonly writableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderWriting

	static readonly readableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderReading

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	static readonly writableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderWriting

	constructor(); // inherited from NSObject

	constructor(o: { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; });

	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null; });

	constructor(o: { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; freeWhenDone: boolean; });

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; });

	constructor(o: { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; encoding: number; });

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; });

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { CStringNoCopy: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; freeWhenDone: boolean; });

	constructor(o: { characters: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; });

	constructor(o: { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; deallocator: (p1: interop.Pointer | interop.Reference<string> | null, p2: number) => void | null; });

	constructor(o: { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; freeWhenDone: boolean; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { contentsOfFile: string; });

	constructor(o: { contentsOfFile: string; encoding: number; });

	constructor(o: { contentsOfFile: string; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; });

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	constructor(o: { contentsOfURL: NSURL; });

	constructor(o: { contentsOfURL: NSURL; encoding: number; });

	constructor(o: { contentsOfURL: NSURL; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; });

	constructor(o: { data: NSData; encoding: number; });

	constructor(o: { string: string; });

	constructor(o: { UTF8String: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; });

	constructor(args: interop.Args<{}, NSString.Initializers>);

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	cString(): interop.Pointer | interop.Reference<any> | null | null;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	cStringLength(): number;

	cStringUsingEncoding(encoding: number): interop.Pointer | interop.Reference<any> | null | null;

	canBeConvertedToEncoding(encoding: number): boolean;

	/**
	 * @since 6.0
	 */
	capitalizedStringWithLocale(locale: NSLocale | null): string;

	caseInsensitiveCompare(string: string): NSComparisonResult;

	characterAtIndex(index: number): string;

	commonPrefixWithStringOptions(str: string, mask: NSStringCompareOptions): string;

	compare(string: string): NSComparisonResult;

	compareOptions(string: string, mask: NSStringCompareOptions): NSComparisonResult;

	compareOptionsRange(string: string, mask: NSStringCompareOptions, rangeOfReceiverToCompare: NSRange): NSComparisonResult;

	compareOptionsRangeLocale(string: string, mask: NSStringCompareOptions, rangeOfReceiverToCompare: NSRange, locale: any | null): NSComparisonResult;

	completePathIntoStringCaseSensitiveMatchesIntoArrayFilterTypes(outputName: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null, flag: boolean, outputArray: interop.Pointer | interop.Reference<NSArray<string> | null> | ArrayBufferLike | ArrayBufferView | null, filterTypes: NSArray<string> | string[] | null): number;

	/**
	 * @since 2.0
	 */
	componentsSeparatedByCharactersInSet(separator: NSCharacterSet): NSArray<string>;

	componentsSeparatedByString(separator: string): NSArray<string>;

	/**
	 * @since 8.0
	 */
	containsString(str: string): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	dataUsingEncoding(encoding: number): NSData | null;

	dataUsingEncodingAllowLossyConversion(encoding: number, lossy: boolean): NSData | null;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 4.0
	 */
	enumerateLinesUsingBlock(block: (p1: string, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	enumerateLinguisticTagsInRangeSchemeOptionsOrthographyUsingBlock(range: NSRange, scheme: string, options: NSLinguisticTaggerOptions, orthography: NSOrthography | null, block: (p1: string | null, p2: NSRange, p3: NSRange, p4: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 4.0
	 */
	enumerateSubstringsInRangeOptionsUsingBlock(range: NSRange, opts: NSStringEnumerationOptions, block: (p1: string | null, p2: NSRange, p3: NSRange, p4: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	getBytesMaxLengthUsedLengthEncodingOptionsRangeRemainingRange(buffer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, maxBufferCount: number, usedBufferCount: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, encoding: number, options: NSStringEncodingConversionOptions, range: NSRange, leftover: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): boolean;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	getCString(bytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	getCStringMaxLength(bytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, maxLength: number): void;

	getCStringMaxLengthEncoding(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, maxBufferCount: number, encoding: number): boolean;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	getCStringMaxLengthRangeRemainingRange(bytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, maxLength: number, aRange: NSRange, leftoverRange: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView | null): void;

	getCharacters(buffer: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView): void;

	getCharactersRange(buffer: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView, range: NSRange): void;

	getFileSystemRepresentationMaxLength(cname: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, max: number): boolean;

	getLineStartEndContentsEndForRange(startPtr: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, lineEndPtr: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, contentsEndPtr: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, range: NSRange): void;

	getParagraphStartEndContentsEndForRange(startPtr: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, parEndPtr: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, contentsEndPtr: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, range: NSRange): void;

	hasPrefix(str: string): boolean;

	hasSuffix(str: string): boolean;

	initWithBytesLengthEncoding(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, len: number, encoding: number): this;

	initWithBytesNoCopyLengthEncodingDeallocator(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, len: number, encoding: number, deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null): this;

	initWithBytesNoCopyLengthEncodingFreeWhenDone(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, len: number, encoding: number, freeBuffer: boolean): this;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	initWithCString(bytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): this;

	initWithCStringEncoding(nullTerminatedCString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, encoding: number): this;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	initWithCStringLength(bytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number): this;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	initWithCStringNoCopyLengthFreeWhenDone(bytes: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, length: number, freeBuffer: boolean): this;

	initWithCharactersLength(characters: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView, length: number): this;

	initWithCharactersNoCopyLengthDeallocator(chars: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView, len: number, deallocator: (p1: interop.Pointer | interop.Reference<string> | null, p2: number) => void | null): this;

	initWithCharactersNoCopyLengthFreeWhenDone(characters: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView, length: number, freeBuffer: boolean): this;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	initWithContentsOfFile(path: string): this;

	initWithContentsOfFileEncodingError(path: string, enc: number, error?: interop.Reference<NSError>): this;

	initWithContentsOfFileUsedEncodingError(path: string, enc: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): this;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	initWithContentsOfURL(url: NSURL): this;

	initWithContentsOfURLEncodingError(url: NSURL, enc: number, error?: interop.Reference<NSError>): this;

	initWithContentsOfURLUsedEncodingError(url: NSURL, enc: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): this;

	initWithDataEncoding(data: NSData, encoding: number): this;

	initWithString(aString: string): this;

	initWithUTF8String(nullTerminatedCString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): this;

	isEqualToString(aString: string): boolean;

	itemProviderVisibilityForRepresentationWithTypeIdentifier(typeIdentifier: string): NSItemProviderRepresentationVisibility;

	lengthOfBytesUsingEncoding(enc: number): number;

	lineRangeForRange(range: NSRange): NSRange;

	/**
	 * @since 5.0
	 * @deprecated 100000
	 */
	linguisticTagsInRangeSchemeOptionsOrthographyTokenRanges(range: NSRange, scheme: string, options: NSLinguisticTaggerOptions, orthography: NSOrthography | null, tokenRanges: interop.Pointer | interop.Reference<NSArray<NSValue> | null> | ArrayBufferLike | ArrayBufferView | null): NSArray<string>;

	loadDataWithTypeIdentifierForItemProviderCompletionHandler(typeIdentifier: string, completionHandler: (p1: NSData | null, p2: NSError | null) => void): NSProgress | null;

	localizedCaseInsensitiveCompare(string: string): NSComparisonResult;

	/**
	 * @since 8.0
	 */
	localizedCaseInsensitiveContainsString(str: string): boolean;

	localizedCompare(string: string): NSComparisonResult;

	/**
	 * @since 4.0
	 */
	localizedStandardCompare(string: string): NSComparisonResult;

	/**
	 * @since 9.0
	 */
	localizedStandardContainsString(str: string): boolean;

	/**
	 * @since 9.0
	 */
	localizedStandardRangeOfString(str: string): NSRange;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	lossyCString(): interop.Pointer | interop.Reference<any> | null | null;

	/**
	 * @since 6.0
	 */
	lowercaseStringWithLocale(locale: NSLocale | null): string;

	maximumLengthOfBytesUsingEncoding(enc: number): number;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	paragraphRangeForRange(range: NSRange): NSRange;

	propertyList(): any;

	propertyListFromStringsFileFormat(): NSDictionary<any, any> | null;

	rangeOfCharacterFromSet(searchSet: NSCharacterSet): NSRange;

	rangeOfCharacterFromSetOptions(searchSet: NSCharacterSet, mask: NSStringCompareOptions): NSRange;

	rangeOfCharacterFromSetOptionsRange(searchSet: NSCharacterSet, mask: NSStringCompareOptions, rangeOfReceiverToSearch: NSRange): NSRange;

	rangeOfComposedCharacterSequenceAtIndex(index: number): NSRange;

	/**
	 * @since 2.0
	 */
	rangeOfComposedCharacterSequencesForRange(range: NSRange): NSRange;

	rangeOfString(searchString: string): NSRange;

	rangeOfStringOptions(searchString: string, mask: NSStringCompareOptions): NSRange;

	rangeOfStringOptionsRange(searchString: string, mask: NSStringCompareOptions, rangeOfReceiverToSearch: NSRange): NSRange;

	/**
	 * @since 2.0
	 */
	rangeOfStringOptionsRangeLocale(searchString: string, mask: NSStringCompareOptions, rangeOfReceiverToSearch: NSRange, locale: NSLocale | null): NSRange;

	/**
	 * @since 7.0
	 */
	stringByAddingPercentEncodingWithAllowedCharacters(allowedCharacters: NSCharacterSet): string | null;

	/**
	 * @since 2.0
	 * @deprecated 9.0
	 */
	stringByAddingPercentEscapesUsingEncoding(enc: number): string | null;

	stringByAppendingPathComponent(str: string): string;

	stringByAppendingPathExtension(str: string): string | null;

	stringByAppendingString(aString: string): string;

	/**
	 * @since 9.0
	 */
	stringByApplyingTransformReverse(transform: string, reverse: boolean): string | null;

	/**
	 * @since 2.0
	 */
	stringByFoldingWithOptionsLocale(options: NSStringCompareOptions, locale: NSLocale | null): string;

	stringByPaddingToLengthWithStringStartingAtIndex(newLength: number, padString: string, padIndex: number): string;

	/**
	 * @since 2.0
	 */
	stringByReplacingCharactersInRangeWithString(range: NSRange, replacement: string): string;

	/**
	 * @since 2.0
	 */
	stringByReplacingOccurrencesOfStringWithString(target: string, replacement: string): string;

	/**
	 * @since 2.0
	 */
	stringByReplacingOccurrencesOfStringWithStringOptionsRange(target: string, replacement: string, options: NSStringCompareOptions, searchRange: NSRange): string;

	/**
	 * @since 2.0
	 * @deprecated 9.0
	 */
	stringByReplacingPercentEscapesUsingEncoding(enc: number): string | null;

	stringByTrimmingCharactersInSet(set: NSCharacterSet): string;

	stringsByAppendingPaths(paths: NSArray<string> | string[]): NSArray<string>;

	substringFromIndex(from: number): string;

	substringToIndex(to: number): string;

	substringWithRange(range: NSRange): string;

	/**
	 * @since 6.0
	 */
	uppercaseStringWithLocale(locale: NSLocale | null): string;

	/**
	 * @since 9.0
	 */
	variantFittingPresentationWidth(width: number): string;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	writeToFileAtomically(path: string, useAuxiliaryFile: boolean): boolean;

	writeToFileAtomicallyEncodingError(path: string, useAuxiliaryFile: boolean, enc: number, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	writeToURLAtomically(url: NSURL, atomically: boolean): boolean;

	writeToURLAtomicallyEncodingError(url: NSURL, useAuxiliaryFile: boolean, enc: number, error?: interop.Reference<NSError>): boolean;
}

export namespace NSString {
	/** The initializer token objects NSString answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; deallocator: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void | null; } | { bytesNoCopy: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; length: number; encoding: number; freeWhenDone: boolean; } | { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; } | { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; encoding: number; } | { CString: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; } | { CStringNoCopy: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; length: number; freeWhenDone: boolean; } | { characters: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; } | { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; deallocator: (p1: interop.Pointer | interop.Reference<string> | null, p2: number) => void | null; } | { charactersNoCopy: interop.Pointer | interop.Reference<string> | ArrayBufferLike | ArrayBufferView; length: number; freeWhenDone: boolean; } | { coder: NSCoder; } | { contentsOfFile: string; } | { contentsOfFile: string; encoding: number; } | { contentsOfFile: string; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; } | { contentsOfURL: NSURL; } | { contentsOfURL: NSURL; encoding: number; } | { contentsOfURL: NSURL; usedEncoding: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null; } | { data: NSData; encoding: number; } | { string: string; } | { UTF8String: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; };
}

export const enum NSStringCompareOptions {

	CaseInsensitiveSearch = 1,

	LiteralSearch = 2,

	BackwardsSearch = 4,

	AnchoredSearch = 8,

	NumericSearch = 64,

	DiacriticInsensitiveSearch = 128,

	WidthInsensitiveSearch = 256,

	ForcedOrderingSearch = 512,

	RegularExpressionSearch = 1024
}

export const enum NSStringEncodingConversionOptions {

	AllowLossy = 1,

	ExternalRepresentation = 2
}

/**
 * @since 8.0
 */
export var NSStringEncodingDetectionAllowLossyKey: string;

/**
 * @since 8.0
 */
export var NSStringEncodingDetectionDisallowedEncodingsKey: string;

/**
 * @since 8.0
 */
export var NSStringEncodingDetectionFromWindowsKey: string;

/**
 * @since 8.0
 */
export var NSStringEncodingDetectionLikelyLanguageKey: string;

/**
 * @since 8.0
 */
export var NSStringEncodingDetectionLossySubstitutionKey: string;

/**
 * @since 8.0
 */
export var NSStringEncodingDetectionSuggestedEncodingsKey: string;

/**
 * @since 8.0
 */
export var NSStringEncodingDetectionUseOnlySuggestedEncodingsKey: string;

export var NSStringEncodingErrorKey: string;

export const enum NSStringEnumerationOptions {

	ByLines = 0,

	ByParagraphs = 1,

	ByComposedCharacterSequences = 2,

	ByWords = 3,

	BySentences = 4,

	ByCaretPositions = 5,

	ByDeletionClusters = 6,

	Reverse = 256,

	SubstringNotRequired = 512,

	Localized = 1024
}

export function NSStringFromClass(aClass: typeof NSObject): string;

export function NSStringFromHashTable(table: NSHashTable<any>): string;

export function NSStringFromMapTable(table: NSMapTable<any, any>): string;

/**
 * @since 2.0
 */
export function NSStringFromProtocol(proto: any /* Protocol */): string;

export function NSStringFromRange(range: NSRange): string;

export function NSStringFromSelector(aSelector: string): string;

/**
 * @since 9.0
 */
export var NSStringTransformFullwidthToHalfwidth: string;

/**
 * @since 9.0
 */
export var NSStringTransformHiraganaToKatakana: string;

/**
 * @since 9.0
 */
export var NSStringTransformLatinToArabic: string;

/**
 * @since 9.0
 */
export var NSStringTransformLatinToCyrillic: string;

/**
 * @since 9.0
 */
export var NSStringTransformLatinToGreek: string;

/**
 * @since 9.0
 */
export var NSStringTransformLatinToHangul: string;

/**
 * @since 9.0
 */
export var NSStringTransformLatinToHebrew: string;

/**
 * @since 9.0
 */
export var NSStringTransformLatinToHiragana: string;

/**
 * @since 9.0
 */
export var NSStringTransformLatinToKatakana: string;

/**
 * @since 9.0
 */
export var NSStringTransformLatinToThai: string;

/**
 * @since 9.0
 */
export var NSStringTransformMandarinToLatin: string;

/**
 * @since 9.0
 */
export var NSStringTransformStripCombiningMarks: string;

/**
 * @since 9.0
 */
export var NSStringTransformStripDiacritics: string;

/**
 * @since 9.0
 */
export var NSStringTransformToLatin: string;

/**
 * @since 9.0
 */
export var NSStringTransformToUnicodeName: string;

/**
 * @since 9.0
 */
export var NSStringTransformToXMLHex: string;

export var NSSumKeyValueOperator: string;

export const NSSunOSOperatingSystem: number;

export interface NSSwappedDouble {
	v: number;
}
export var NSSwappedDouble: interop.StructType<NSSwappedDouble>;

export interface NSSwappedFloat {
	v: number;
}
export var NSSwappedFloat: interop.StructType<NSSwappedFloat>;

export const NSSymbolStringEncoding: number;

/**
 * @since 4.0
 */
export var NSSystemClockDidChangeNotification: string;

/**
 * @since 2.0
 */
export var NSSystemTimeZoneDidChangeNotification: string;

export function NSTemporaryDirectory(): string;

/**
 * @since 17.0
 */
export class NSTermOfAddress extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 18.0
	 */
	static currentUser(): NSTermOfAddress;

	static feminine(): NSTermOfAddress;

	static localizedForLanguageIdentifierWithPronouns(language: string, pronouns: NSArray<NSMorphologyPronoun> | NSMorphologyPronoun[]): NSTermOfAddress;

	static masculine(): NSTermOfAddress;

	static neutral(): NSTermOfAddress;

	readonly languageIdentifier: string | null;

	readonly pronouns: NSArray<NSMorphologyPronoun> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSTermOfAddress.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NSTermOfAddress {
	/** The initializer token objects NSTermOfAddress answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 4.0
 */
export var NSTextCheckingAirlineKey: string;

export const NSTextCheckingAllCustomTypes: number;

export const NSTextCheckingAllSystemTypes: number;

export const NSTextCheckingAllTypes: number;

/**
 * @since 4.0
 */
export var NSTextCheckingCityKey: string;

/**
 * @since 4.0
 */
export var NSTextCheckingCountryKey: string;

/**
 * @since 4.0
 */
export var NSTextCheckingFlightKey: string;

/**
 * @since 4.0
 */
export var NSTextCheckingJobTitleKey: string;

/**
 * @since 4.0
 */
export var NSTextCheckingNameKey: string;

/**
 * @since 4.0
 */
export var NSTextCheckingOrganizationKey: string;

/**
 * @since 4.0
 */
export var NSTextCheckingPhoneKey: string;

/**
 * @since 4.0
 */
export class NSTextCheckingResult extends NSObject implements NSCopying, NSSecureCoding {

	static addressCheckingResultWithRangeComponents(range: NSRange, components: NSDictionary<string, string>): NSTextCheckingResult;

	static correctionCheckingResultWithRangeReplacementString(range: NSRange, replacementString: string): NSTextCheckingResult;

	/**
	 * @since 7.0
	 */
	static correctionCheckingResultWithRangeReplacementStringAlternativeStrings(range: NSRange, replacementString: string, alternativeStrings: NSArray<string> | string[]): NSTextCheckingResult;

	static dashCheckingResultWithRangeReplacementString(range: NSRange, replacementString: string): NSTextCheckingResult;

	static dateCheckingResultWithRangeDate(range: NSRange, date: Date): NSTextCheckingResult;

	static dateCheckingResultWithRangeDateTimeZoneDuration(range: NSRange, date: Date, timeZone: NSTimeZone, duration: number): NSTextCheckingResult;

	static grammarCheckingResultWithRangeDetails(range: NSRange, details: NSArray<NSDictionary<string, any>> | NSDictionary<string, any>[]): NSTextCheckingResult;

	static linkCheckingResultWithRangeURL(range: NSRange, url: NSURL): NSTextCheckingResult;

	static orthographyCheckingResultWithRangeOrthography(range: NSRange, orthography: NSOrthography): NSTextCheckingResult;

	/**
	 * @since 4.0
	 */
	static phoneNumberCheckingResultWithRangePhoneNumber(range: NSRange, phoneNumber: string): NSTextCheckingResult;

	static quoteCheckingResultWithRangeReplacementString(range: NSRange, replacementString: string): NSTextCheckingResult;

	/**
	 * @since 4.0
	 */
	static regularExpressionCheckingResultWithRangesCountRegularExpression(ranges: interop.Pointer | interop.Reference<NSRange> | ArrayBufferLike | ArrayBufferView, count: number, regularExpression: NSRegularExpression): NSTextCheckingResult;

	static replacementCheckingResultWithRangeReplacementString(range: NSRange, replacementString: string): NSTextCheckingResult;

	static spellCheckingResultWithRange(range: NSRange): NSTextCheckingResult;

	/**
	 * @since 4.0
	 */
	static transitInformationCheckingResultWithRangeComponents(range: NSRange, components: NSDictionary<string, string>): NSTextCheckingResult;

	readonly URL: NSURL | null;

	readonly addressComponents: NSDictionary<string, string> | null;

	/**
	 * @since 7.0
	 */
	readonly alternativeStrings: NSArray<string> | null;

	/**
	 * @since 4.0
	 */
	readonly components: NSDictionary<string, string> | null;

	readonly date: Date | null;

	readonly duration: number;

	readonly grammarDetails: NSArray<NSDictionary<string, any>> | null;

	/**
	 * @since 4.0
	 */
	readonly numberOfRanges: number;

	readonly orthography: NSOrthography | null;

	/**
	 * @since 4.0
	 */
	readonly phoneNumber: string | null;

	readonly range: NSRange;

	/**
	 * @since 4.0
	 */
	readonly regularExpression: NSRegularExpression | null;

	readonly replacementString: string | null;

	readonly resultType: NSTextCheckingType;

	readonly timeZone: NSTimeZone | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSTextCheckingResult.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 4.0
	 */
	rangeAtIndex(idx: number): NSRange;

	/**
	 * @since 11.0
	 */
	rangeWithName(name: string): NSRange;

	/**
	 * @since 5.0
	 */
	resultByAdjustingRangesWithOffset(offset: number): NSTextCheckingResult;
}

export namespace NSTextCheckingResult {
	/** The initializer token objects NSTextCheckingResult answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 4.0
 */
export var NSTextCheckingStateKey: string;

/**
 * @since 4.0
 */
export var NSTextCheckingStreetKey: string;

export const enum NSTextCheckingType {

	Orthography = 1,

	Spelling = 2,

	Grammar = 4,

	Date = 8,

	Address = 16,

	Link = 32,

	Quote = 64,

	Dash = 128,

	Replacement = 256,

	Correction = 512,

	RegularExpression = 1024,

	PhoneNumber = 2048,

	TransitInformation = 4096
}

/**
 * @since 4.0
 */
export var NSTextCheckingZIPKey: string;

export class NSThread extends NSObject {

	static detachNewThreadSelectorToTargetWithObject(selector: string, target: any, argument: any | null): void;

	/**
	 * @since 10.0
	 */
	static detachNewThreadWithBlock(block: () => void): void;

	static exit(): void;

	static isMultiThreaded(): boolean;

	static setThreadPriority(p: number): boolean;

	static sleepForTimeInterval(ti: number): void;

	static sleepUntilDate(date: Date): void;

	static threadPriority(): number;

	/**
	 * @since 2.0
	 */
	readonly cancelled: boolean;

	/**
	 * @since 2.0
	 */
	readonly executing: boolean;

	/**
	 * @since 2.0
	 */
	readonly finished: boolean;

	/**
	 * @since 2.0
	 */
	readonly isMainThread: boolean;

	/**
	 * @since 2.0
	 */
	name: string | null;

	/**
	 * @since 8.0
	 */
	qualityOfService: NSQualityOfService;

	/**
	 * @since 2.0
	 */
	stackSize: number;

	readonly threadDictionary: NSMutableDictionary<any, any>;

	/**
	 * @since 4.0
	 */
	threadPriority: number;

	/**
	 * @since 2.0
	 */
	static readonly callStackReturnAddresses: NSArray<number>;

	/**
	 * @since 4.0
	 */
	static readonly callStackSymbols: NSArray<string>;

	static readonly currentThread: NSThread;

	/**
	 * @since 2.0
	 */
	static readonly isMainThread: boolean;

	/**
	 * @since 2.0
	 */
	static readonly mainThread: NSThread;

	constructor(); // inherited from NSObject

	/**
	 * @since 10.0
	 */
	constructor(o: { block: () => void; });

	/**
	 * @since 2.0
	 */
	constructor(o: { target: any; selector: string; object: any | null; });

	constructor(args: interop.Args<{}, NSThread.Initializers>);

	/**
	 * @since 2.0
	 */
	cancel(): void;

	/**
	 * @since 10.0
	 */
	initWithBlock(block: () => void): this;

	/**
	 * @since 2.0
	 */
	initWithTargetSelectorObject(target: any, selector: string, argument: any | null): this;

	/**
	 * @since 2.0
	 */
	main(): void;

	/**
	 * @since 2.0
	 */
	start(): void;
}

export namespace NSThread {
	/** The initializer token objects NSThread answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { block: () => void; } | { target: any; selector: string; object: any | null; };
}

/**
 * @since 2.0
 * @deprecated 26.0
 */
export var NSThreadWillExitNotification: string;

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var NSThumbnail1024x1024SizeKey: string;

export class NSTimeZone extends NSObject implements NSCopying, NSSecureCoding {

	static resetSystemTimeZone(): void;

	static timeZoneForSecondsFromGMT(seconds: number): NSTimeZone;

	static timeZoneWithAbbreviation(abbreviation: string): NSTimeZone;

	static timeZoneWithName(tzName: string): NSTimeZone;

	static timeZoneWithNameData(tzName: string, aData: NSData | null): NSTimeZone;

	readonly abbreviation: string | null;

	readonly data: NSData;

	readonly daylightSavingTime: boolean;

	/**
	 * @since 2.0
	 */
	readonly daylightSavingTimeOffset: number;

	readonly name: string;

	/**
	 * @since 2.0
	 */
	readonly nextDaylightSavingTimeTransition: Date | null;

	readonly secondsFromGMT: number;

	/**
	 * @since 4.0
	 */
	static abbreviationDictionary: NSDictionary<string, string>;

	static defaultTimeZone: NSTimeZone;

	static readonly knownTimeZoneNames: NSArray<string>;

	static readonly localTimeZone: NSTimeZone;

	static readonly systemTimeZone: NSTimeZone;

	/**
	 * @since 4.0
	 */
	static readonly timeZoneDataVersion: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { name: string; });

	constructor(o: { name: string; data: NSData | null; });

	constructor(args: interop.Args<{}, NSTimeZone.Initializers>);

	abbreviationForDate(aDate: Date): string | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 2.0
	 */
	daylightSavingTimeOffsetForDate(aDate: Date): number;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithName(tzName: string): this;

	initWithNameData(tzName: string, aData: NSData | null): this;

	isDaylightSavingTimeForDate(aDate: Date): boolean;

	isEqualToTimeZone(aTimeZone: NSTimeZone): boolean;

	/**
	 * @since 2.0
	 */
	localizedNameLocale(style: NSTimeZoneNameStyle, locale: NSLocale | null): string | null;

	/**
	 * @since 2.0
	 */
	nextDaylightSavingTimeTransitionAfterDate(aDate: Date): Date | null;

	secondsFromGMTForDate(aDate: Date): number;
}

export namespace NSTimeZone {
	/** The initializer token objects NSTimeZone answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { name: string; } | { name: string; data: NSData | null; };
}

export const enum NSTimeZoneNameStyle {

	Standard = 0,

	ShortStandard = 1,

	DaylightSaving = 2,

	ShortDaylightSaving = 3,

	Generic = 4,

	ShortGeneric = 5
}

export class NSTimer extends NSObject {

	static scheduledTimerWithTimeIntervalInvocationRepeats(ti: number, invocation: NSInvocation, yesOrNo: boolean): NSTimer;

	/**
	 * @since 10.0
	 */
	static scheduledTimerWithTimeIntervalRepeatsBlock(interval: number, repeats: boolean, block: (p1: NSTimer) => void): NSTimer;

	static scheduledTimerWithTimeIntervalTargetSelectorUserInfoRepeats(ti: number, aTarget: any, aSelector: string, userInfo: any | null, yesOrNo: boolean): NSTimer;

	static timerWithTimeIntervalInvocationRepeats(ti: number, invocation: NSInvocation, yesOrNo: boolean): NSTimer;

	/**
	 * @since 10.0
	 */
	static timerWithTimeIntervalRepeatsBlock(interval: number, repeats: boolean, block: (p1: NSTimer) => void): NSTimer;

	static timerWithTimeIntervalTargetSelectorUserInfoRepeats(ti: number, aTarget: any, aSelector: string, userInfo: any | null, yesOrNo: boolean): NSTimer;

	fireDate: Date;

	readonly timeInterval: number;

	/**
	 * @since 7.0
	 */
	tolerance: number;

	readonly userInfo: any | null;

	readonly valid: boolean;

	constructor(); // inherited from NSObject

	/**
	 * @since 10.0
	 */
	constructor(o: { fireDate: Date; interval: number; repeats: boolean; block: (p1: NSTimer) => void; });

	constructor(o: { fireDate: Date; interval: number; target: any; selector: string; userInfo: any | null; repeats: boolean; });

	constructor(args: interop.Args<{}, NSTimer.Initializers>);

	fire(): void;

	/**
	 * @since 10.0
	 */
	initWithFireDateIntervalRepeatsBlock(date: Date, interval: number, repeats: boolean, block: (p1: NSTimer) => void): this;

	initWithFireDateIntervalTargetSelectorUserInfoRepeats(date: Date, ti: number, t: any, s: string, ui: any | null, rep: boolean): this;

	invalidate(): void;
}

export namespace NSTimer {
	/** The initializer token objects NSTimer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { fireDate: Date; interval: number; repeats: boolean; block: (p1: NSTimer) => void; } | { fireDate: Date; interval: number; target: any; selector: string; userInfo: any | null; repeats: boolean; };
}

export class NSURL extends NSObject implements NSCopying, NSItemProviderReading, NSItemProviderWriting, NSSecureCoding {

	/**
	 * @since 8.0
	 */
	static URLByResolvingAliasFileAtURLOptionsError(url: NSURL, options: NSURLBookmarkResolutionOptions, error?: interop.Reference<NSError>): NSURL;

	/**
	 * @since 4.0
	 */
	static URLByResolvingBookmarkDataOptionsRelativeToURLBookmarkDataIsStaleError(bookmarkData: NSData, options: NSURLBookmarkResolutionOptions, relativeURL: NSURL | null, isStale: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): NSURL;

	/**
	 * @since 9.0
	 */
	static URLWithDataRepresentationRelativeToURL(data: NSData, baseURL: NSURL | null): NSURL;

	static URLWithString(URLString: string): NSURL;

	/**
	 * @since 17.0
	 */
	static URLWithStringEncodingInvalidCharacters(URLString: string, encodingInvalidCharacters: boolean): NSURL;

	static URLWithStringRelativeToURL(URLString: string, baseURL: NSURL | null): NSURL;

	/**
	 * @since 9.0
	 */
	static absoluteURLWithDataRepresentationRelativeToURL(data: NSData, baseURL: NSURL | null): NSURL;

	/**
	 * @since 4.0
	 */
	static bookmarkDataWithContentsOfURLError(bookmarkFileURL: NSURL, error?: interop.Reference<NSError>): NSData | null;

	/**
	 * @since 7.0
	 */
	static fileURLWithFileSystemRepresentationIsDirectoryRelativeToURL(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, isDir: boolean, baseURL: NSURL | null): NSURL;

	static fileURLWithPath(path: string): NSURL;

	/**
	 * @since 4.0
	 */
	static fileURLWithPathComponents(components: NSArray<string> | string[]): NSURL | null;

	/**
	 * @since 2.0
	 */
	static fileURLWithPathIsDirectory(path: string, isDir: boolean): NSURL;

	/**
	 * @since 9.0
	 */
	static fileURLWithPathIsDirectoryRelativeToURL(path: string, isDir: boolean, baseURL: NSURL | null): NSURL;

	/**
	 * @since 9.0
	 */
	static fileURLWithPathRelativeToURL(path: string, baseURL: NSURL | null): NSURL;

	static itemProviderVisibilityForRepresentationWithTypeIdentifier(typeIdentifier: string): NSItemProviderRepresentationVisibility;

	static objectWithItemProviderDataTypeIdentifierError(data: NSData, typeIdentifier: string, error?: interop.Reference<NSError>): NSURL;

	/**
	 * @since 4.0
	 */
	static resourceValuesForKeysFromBookmarkData(keys: NSArray<string> | string[], bookmarkData: NSData): NSDictionary<string, any> | null;

	/**
	 * @since 4.0
	 */
	static writeBookmarkDataToURLOptionsError(bookmarkData: NSData, bookmarkFileURL: NSURL, options: number, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 4.0
	 */
	readonly URLByDeletingLastPathComponent: NSURL | null;

	/**
	 * @since 4.0
	 */
	readonly URLByDeletingPathExtension: NSURL | null;

	/**
	 * @since 4.0
	 */
	readonly URLByResolvingSymlinksInPath: NSURL | null;

	/**
	 * @since 4.0
	 */
	readonly URLByStandardizingPath: NSURL | null;

	readonly absoluteString: string | null;

	readonly absoluteURL: NSURL | null;

	readonly baseURL: NSURL | null;

	/**
	 * @since 9.0
	 */
	readonly dataRepresentation: NSData;

	/**
	 * @since 4.0
	 */
	readonly filePathURL: NSURL | null;

	/**
	 * @since 7.0
	 */
	readonly fileSystemRepresentation: interop.Pointer | interop.Reference<any> | null;

	readonly fileURL: boolean;

	readonly fragment: string | null;

	/**
	 * @since 9.0
	 */
	readonly hasDirectoryPath: boolean;

	readonly host: string | null;

	/**
	 * @since 4.0
	 */
	readonly lastPathComponent: string | null;

	/**
	 * @since 2.0
	 * @deprecated 13.0
	 */
	readonly parameterString: string | null;

	readonly password: string | null;

	readonly path: string | null;

	/**
	 * @since 4.0
	 */
	readonly pathComponents: NSArray<string> | null;

	/**
	 * @since 4.0
	 */
	readonly pathExtension: string | null;

	readonly port: number | null;

	readonly query: string | null;

	readonly relativePath: string | null;

	readonly relativeString: string;

	readonly resourceSpecifier: string | null;

	readonly scheme: string | null;

	readonly standardizedURL: NSURL | null;

	readonly user: string | null;

	readonly writableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderWriting

	static readonly readableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderReading

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	static readonly writableTypeIdentifiersForItemProvider: NSArray<string>; // inherited from NSItemProviderWriting

	constructor(); // inherited from NSObject

	/**
	 * @since 9.0
	 */
	constructor(o: { absoluteURLWithDataRepresentation: NSData; relativeToURL: NSURL | null; });

	/**
	 * @since 4.0
	 */
	constructor(o: { byResolvingBookmarkData: NSData; options: NSURLBookmarkResolutionOptions; relativeToURL: NSURL | null; bookmarkDataIsStale: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null; });

	/**
	 * @since 7.0
	 */
	constructor(o: { fileURLWithFileSystemRepresentation: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; isDirectory: boolean; relativeToURL: NSURL | null; });

	constructor(o: { fileURLWithPath: string; });

	/**
	 * @since 2.0
	 */
	constructor(o: { fileURLWithPath: string; isDirectory: boolean; });

	/**
	 * @since 9.0
	 */
	constructor(o: { fileURLWithPath: string; isDirectory: boolean; relativeToURL: NSURL | null; });

	/**
	 * @since 9.0
	 */
	constructor(o: { fileURLWithPath: string; relativeToURL: NSURL | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 9.0
	 */
	constructor(o: { dataRepresentation: NSData; relativeToURL: NSURL | null; });

	/**
	 * @since 2.0
	 * @deprecated 9.0
	 */
	constructor(o: { scheme: string; host: string | null; path: string; });

	constructor(o: { string: string; });

	/**
	 * @since 17.0
	 */
	constructor(o: { string: string; encodingInvalidCharacters: boolean; });

	constructor(o: { string: string; relativeToURL: NSURL | null; });

	constructor(args: interop.Args<{}, NSURL.Initializers>);

	/**
	 * @since 4.0
	 */
	URLByAppendingPathComponent(pathComponent: string): NSURL | null;

	/**
	 * @since 5.0
	 */
	URLByAppendingPathComponentIsDirectory(pathComponent: string, isDirectory: boolean): NSURL | null;

	/**
	 * @since 4.0
	 */
	URLByAppendingPathExtension(pathExtension: string): NSURL | null;

	/**
	 * @since 4.0
	 */
	bookmarkDataWithOptionsIncludingResourceValuesForKeysRelativeToURLError(options: NSURLBookmarkCreationOptions, keys: NSArray<string> | string[] | null, relativeURL: NSURL | null, error?: interop.Reference<NSError>): NSData | null;

	/**
	 * @since 8.0
	 */
	checkPromisedItemIsReachableAndReturnError(error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 4.0
	 */
	checkResourceIsReachableAndReturnError(error?: interop.Reference<NSError>): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 4.0
	 */
	fileReferenceURL(): NSURL | null;

	/**
	 * @since 7.0
	 */
	getFileSystemRepresentationMaxLength(buffer: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, maxBufferLength: number): boolean;

	/**
	 * @since 8.0
	 */
	getPromisedItemResourceValueForKeyError(value: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView, key: string, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 4.0
	 */
	getResourceValueForKeyError(value: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView, key: string, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 9.0
	 */
	initAbsoluteURLWithDataRepresentationRelativeToURL(data: NSData, baseURL: NSURL | null): this;

	/**
	 * @since 4.0
	 */
	initByResolvingBookmarkDataOptionsRelativeToURLBookmarkDataIsStaleError(bookmarkData: NSData, options: NSURLBookmarkResolutionOptions, relativeURL: NSURL | null, isStale: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): this;

	/**
	 * @since 7.0
	 */
	initFileURLWithFileSystemRepresentationIsDirectoryRelativeToURL(path: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, isDir: boolean, baseURL: NSURL | null): this;

	initFileURLWithPath(path: string): this;

	/**
	 * @since 2.0
	 */
	initFileURLWithPathIsDirectory(path: string, isDir: boolean): this;

	/**
	 * @since 9.0
	 */
	initFileURLWithPathIsDirectoryRelativeToURL(path: string, isDir: boolean, baseURL: NSURL | null): this;

	/**
	 * @since 9.0
	 */
	initFileURLWithPathRelativeToURL(path: string, baseURL: NSURL | null): this;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 9.0
	 */
	initWithDataRepresentationRelativeToURL(data: NSData, baseURL: NSURL | null): this;

	/**
	 * @since 2.0
	 * @deprecated 9.0
	 */
	initWithSchemeHostPath(scheme: string, host: string | null, path: string): this;

	initWithString(URLString: string): this;

	/**
	 * @since 17.0
	 */
	initWithStringEncodingInvalidCharacters(URLString: string, encodingInvalidCharacters: boolean): this;

	initWithStringRelativeToURL(URLString: string, baseURL: NSURL | null): this;

	/**
	 * @since 4.0
	 */
	isFileReferenceURL(): boolean;

	itemProviderVisibilityForRepresentationWithTypeIdentifier(typeIdentifier: string): NSItemProviderRepresentationVisibility;

	loadDataWithTypeIdentifierForItemProviderCompletionHandler(typeIdentifier: string, completionHandler: (p1: NSData | null, p2: NSError | null) => void): NSProgress | null;

	/**
	 * @since 8.0
	 */
	promisedItemResourceValuesForKeysError(keys: NSArray<string> | string[], error?: interop.Reference<NSError>): NSDictionary<string, any> | null;

	/**
	 * @since 7.0
	 */
	removeAllCachedResourceValues(): void;

	/**
	 * @since 7.0
	 */
	removeCachedResourceValueForKey(key: string): void;

	/**
	 * @since 4.0
	 */
	resourceValuesForKeysError(keys: NSArray<string> | string[], error?: interop.Reference<NSError>): NSDictionary<string, any> | null;

	/**
	 * @since 4.0
	 */
	setResourceValueForKeyError(value: any | null, key: string, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 4.0
	 */
	setResourceValuesError(keyedValues: NSDictionary<string, any>, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 7.0
	 */
	setTemporaryResourceValueForKey(value: any | null, key: string): void;

	/**
	 * @since 8.0
	 */
	startAccessingSecurityScopedResource(): boolean;

	/**
	 * @since 8.0
	 */
	stopAccessingSecurityScopedResource(): void;
}

export namespace NSURL {
	/** The initializer token objects NSURL answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { absoluteURLWithDataRepresentation: NSData; relativeToURL: NSURL | null; } | { byResolvingBookmarkData: NSData; options: NSURLBookmarkResolutionOptions; relativeToURL: NSURL | null; bookmarkDataIsStale: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView | null; } | { fileURLWithFileSystemRepresentation: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; isDirectory: boolean; relativeToURL: NSURL | null; } | { fileURLWithPath: string; } | { fileURLWithPath: string; isDirectory: boolean; } | { fileURLWithPath: string; isDirectory: boolean; relativeToURL: NSURL | null; } | { fileURLWithPath: string; relativeToURL: NSURL | null; } | { coder: NSCoder; } | { dataRepresentation: NSData; relativeToURL: NSURL | null; } | { scheme: string; host: string | null; path: string; } | { string: string; } | { string: string; encodingInvalidCharacters: boolean; } | { string: string; relativeToURL: NSURL | null; };
}

/**
 * @since 8.0
 */
export var NSURLAddedToDirectoryDateKey: string;

/**
 * @since 4.0
 */
export var NSURLAttributeModificationDateKey: string;

/**
 * @since 2.0
 */
export class NSURLAuthenticationChallenge extends NSObject implements NSSecureCoding {

	readonly error: NSError | null;

	readonly failureResponse: NSURLResponse | null;

	readonly previousFailureCount: number;

	readonly proposedCredential: NSURLCredential | null;

	readonly protectionSpace: NSURLProtectionSpace;

	readonly sender: NSURLAuthenticationChallengeSender | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { authenticationChallenge: NSURLAuthenticationChallenge; sender: NSURLAuthenticationChallengeSender; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { protectionSpace: NSURLProtectionSpace; proposedCredential: NSURLCredential | null; previousFailureCount: number; failureResponse: NSURLResponse | null; error: NSError | null; sender: NSURLAuthenticationChallengeSender; });

	constructor(args: interop.Args<{}, NSURLAuthenticationChallenge.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithAuthenticationChallengeSender(challenge: NSURLAuthenticationChallenge, sender: NSURLAuthenticationChallengeSender): this;

	initWithCoder(coder: NSCoder): this;

	initWithProtectionSpaceProposedCredentialPreviousFailureCountFailureResponseErrorSender(space: NSURLProtectionSpace, credential: NSURLCredential | null, previousFailureCount: number, response: NSURLResponse | null, error: NSError | null, sender: NSURLAuthenticationChallengeSender): this;
}

export namespace NSURLAuthenticationChallenge {
	/** The initializer token objects NSURLAuthenticationChallenge answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { authenticationChallenge: NSURLAuthenticationChallenge; sender: NSURLAuthenticationChallengeSender; } | { coder: NSCoder; } | { protectionSpace: NSURLProtectionSpace; proposedCredential: NSURLCredential | null; previousFailureCount: number; failureResponse: NSURLResponse | null; error: NSError | null; sender: NSURLAuthenticationChallengeSender; };
}

/**
 * @since 2.0
 */
export interface NSURLAuthenticationChallengeSender extends NSObjectProtocol {

	cancelAuthenticationChallenge(challenge: NSURLAuthenticationChallenge): void;

	continueWithoutCredentialForAuthenticationChallenge(challenge: NSURLAuthenticationChallenge): void;

	performDefaultHandlingForAuthenticationChallenge?(challenge: NSURLAuthenticationChallenge): void;

	rejectProtectionSpaceAndContinueWithChallenge?(challenge: NSURLAuthenticationChallenge): void;

	useCredentialForAuthenticationChallenge(credential: NSURLCredential, challenge: NSURLAuthenticationChallenge): void;
}
export var NSURLAuthenticationChallengeSender: {

	prototype: NSURLAuthenticationChallengeSender;
};

/**
 * @since 3.0
 */
export var NSURLAuthenticationMethodClientCertificate: string;

/**
 * @since 2.0
 */
export var NSURLAuthenticationMethodDefault: string;

/**
 * @since 2.0
 */
export var NSURLAuthenticationMethodHTMLForm: string;

/**
 * @since 2.0
 */
export var NSURLAuthenticationMethodHTTPBasic: string;

/**
 * @since 2.0
 */
export var NSURLAuthenticationMethodHTTPDigest: string;

/**
 * @since 2.0
 */
export var NSURLAuthenticationMethodNTLM: string;

/**
 * @since 2.0
 */
export var NSURLAuthenticationMethodNegotiate: string;

/**
 * @since 3.0
 */
export var NSURLAuthenticationMethodServerTrust: string;

/**
 * @since 4.0
 */
export const enum NSURLBookmarkCreationOptions {

	PreferFileIDResolution = 256,

	MinimalBookmark = 512,

	SuitableForBookmarkFile = 1024,

	WithSecurityScope = 2048,

	SecurityScopeAllowOnlyReadAccess = 4096,

	WithoutImplicitSecurityScope = 536870912
}

/**
 * @since 4.0
 */
export const enum NSURLBookmarkResolutionOptions {

	WithoutUI = 256,

	WithoutMounting = 512,

	WithSecurityScope = 1024,

	WithoutImplicitStartAccessing = 32768
}

/**
 * @since 2.0
 */
export class NSURLCache extends NSObject {

	readonly currentDiskUsage: number;

	readonly currentMemoryUsage: number;

	diskCapacity: number;

	memoryCapacity: number;

	static sharedURLCache: NSURLCache;

	constructor(); // inherited from NSObject

	/**
	 * @since 13.0
	 */
	constructor(o: { memoryCapacity: number; diskCapacity: number; directoryURL: NSURL | null; });

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	constructor(o: { memoryCapacity: number; diskCapacity: number; diskPath: string | null; });

	constructor(args: interop.Args<{}, NSURLCache.Initializers>);

	cachedResponseForRequest(request: NSURLRequest): NSCachedURLResponse | null;

	/**
	 * @since 8.0
	 */
	getCachedResponseForDataTaskCompletionHandler(dataTask: NSURLSessionDataTask, completionHandler: (p1: NSCachedURLResponse | null) => void): void;

	/**
	 * @since 13.0
	 */
	initWithMemoryCapacityDiskCapacityDirectoryURL(memoryCapacity: number, diskCapacity: number, directoryURL: NSURL | null): this;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	initWithMemoryCapacityDiskCapacityDiskPath(memoryCapacity: number, diskCapacity: number, path: string | null): this;

	removeAllCachedResponses(): void;

	/**
	 * @since 8.0
	 */
	removeCachedResponseForDataTask(dataTask: NSURLSessionDataTask): void;

	removeCachedResponseForRequest(request: NSURLRequest): void;

	/**
	 * @since 8.0
	 */
	removeCachedResponsesSinceDate(date: Date): void;

	/**
	 * @since 8.0
	 */
	storeCachedResponseForDataTask(cachedResponse: NSCachedURLResponse, dataTask: NSURLSessionDataTask): void;

	storeCachedResponseForRequest(cachedResponse: NSCachedURLResponse, request: NSURLRequest): void;
}

export namespace NSURLCache {
	/** The initializer token objects NSURLCache answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { memoryCapacity: number; diskCapacity: number; directoryURL: NSURL | null; } | { memoryCapacity: number; diskCapacity: number; diskPath: string | null; };
}

export const enum NSURLCacheStoragePolicy {

	Allowed = 0,

	AllowedInMemoryOnly = 1,

	NotAllowed = 2
}

/**
 * @since 10.0
 */
export var NSURLCanonicalPathKey: string;

/**
 * @since 7.0
 */
export class NSURLComponents extends NSObject implements NSCopying {

	static componentsWithString(URLString: string): NSURLComponents;

	/**
	 * @since 17.0
	 */
	static componentsWithStringEncodingInvalidCharacters(URLString: string, encodingInvalidCharacters: boolean): NSURLComponents;

	static componentsWithURLResolvingAgainstBaseURL(url: NSURL, resolve: boolean): NSURLComponents;

	readonly URL: NSURL | null;

	/**
	 * @since 16.0
	 */
	encodedHost: string | null;

	fragment: string | null;

	host: string | null;

	password: string | null;

	path: string | null;

	percentEncodedFragment: string | null;

	/**
	 * @since 7.0
	 * @deprecated 100000
	 */
	percentEncodedHost: string | null;

	percentEncodedPassword: string | null;

	percentEncodedPath: string | null;

	percentEncodedQuery: string | null;

	/**
	 * @since 11.0
	 */
	percentEncodedQueryItems: NSArray<NSURLQueryItem> | null;

	percentEncodedUser: string | null;

	port: number | null;

	query: string | null;

	/**
	 * @since 8.0
	 */
	queryItems: NSArray<NSURLQueryItem> | null;

	/**
	 * @since 9.0
	 */
	readonly rangeOfFragment: NSRange;

	/**
	 * @since 9.0
	 */
	readonly rangeOfHost: NSRange;

	/**
	 * @since 9.0
	 */
	readonly rangeOfPassword: NSRange;

	/**
	 * @since 9.0
	 */
	readonly rangeOfPath: NSRange;

	/**
	 * @since 9.0
	 */
	readonly rangeOfPort: NSRange;

	/**
	 * @since 9.0
	 */
	readonly rangeOfQuery: NSRange;

	/**
	 * @since 9.0
	 */
	readonly rangeOfScheme: NSRange;

	/**
	 * @since 9.0
	 */
	readonly rangeOfUser: NSRange;

	scheme: string | null;

	/**
	 * @since 8.0
	 */
	readonly string: string | null;

	user: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { string: string; });

	/**
	 * @since 17.0
	 */
	constructor(o: { string: string; encodingInvalidCharacters: boolean; });

	constructor(o: { URL: NSURL; resolvingAgainstBaseURL: boolean; });

	constructor(args: interop.Args<{}, NSURLComponents.Initializers>);

	URLRelativeToURL(baseURL: NSURL | null): NSURL | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithString(URLString: string): this;

	/**
	 * @since 17.0
	 */
	initWithStringEncodingInvalidCharacters(URLString: string, encodingInvalidCharacters: boolean): this;

	initWithURLResolvingAgainstBaseURL(url: NSURL, resolve: boolean): this;
}

export namespace NSURLComponents {
	/** The initializer token objects NSURLComponents answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { string: string; } | { string: string; encodingInvalidCharacters: boolean; } | { URL: NSURL; resolvingAgainstBaseURL: boolean; };
}

/**
 * @since 2.0
 */
export class NSURLConnection extends NSObject {

	static canHandleRequest(request: NSURLRequest): boolean;

	/**
	 * @since 2.0
	 * @deprecated 9.0
	 */
	static connectionWithRequestDelegate(request: NSURLRequest, delegate: any | null): NSURLConnection | null;

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static sendAsynchronousRequestQueueCompletionHandler(request: NSURLRequest, queue: NSOperationQueue, handler: (p1: NSURLResponse | null, p2: NSData | null, p3: NSError | null) => void): void;

	/**
	 * @since 2.0
	 * @deprecated 9.0
	 */
	static sendSynchronousRequestReturningResponseError(request: NSURLRequest, response: interop.Pointer | interop.Reference<NSURLResponse | null> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): NSData | null;

	/**
	 * @since 5.0
	 */
	readonly currentRequest: NSURLRequest;

	/**
	 * @since 5.0
	 */
	readonly originalRequest: NSURLRequest;

	constructor(); // inherited from NSObject

	/**
	 * @since 2.0
	 * @deprecated 9.0
	 */
	constructor(o: { request: NSURLRequest; delegate: any | null; });

	/**
	 * @since 2.0
	 * @deprecated 9.0
	 */
	constructor(o: { request: NSURLRequest; delegate: any | null; startImmediately: boolean; });

	constructor(args: interop.Args<{}, NSURLConnection.Initializers>);

	cancel(): void;

	/**
	 * @since 2.0
	 * @deprecated 9.0
	 */
	initWithRequestDelegate(request: NSURLRequest, delegate: any | null): this;

	/**
	 * @since 2.0
	 * @deprecated 9.0
	 */
	initWithRequestDelegateStartImmediately(request: NSURLRequest, delegate: any | null, startImmediately: boolean): this;

	/**
	 * @since 2.0
	 */
	scheduleInRunLoopForMode(aRunLoop: NSRunLoop, mode: string): void;

	/**
	 * @since 5.0
	 */
	setDelegateQueue(queue: NSOperationQueue | null): void;

	/**
	 * @since 2.0
	 */
	start(): void;

	/**
	 * @since 2.0
	 */
	unscheduleFromRunLoopForMode(aRunLoop: NSRunLoop, mode: string): void;
}

export namespace NSURLConnection {
	/** The initializer token objects NSURLConnection answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { request: NSURLRequest; delegate: any | null; } | { request: NSURLRequest; delegate: any | null; startImmediately: boolean; };
}

/**
 * @since 2.0
 */
export interface NSURLConnectionDataDelegate extends NSURLConnectionDelegate {

	connectionDidFinishLoading?(connection: NSURLConnection): void;

	connectionDidReceiveData?(connection: NSURLConnection, data: NSData): void;

	connectionDidReceiveResponse?(connection: NSURLConnection, response: NSURLResponse): void;

	connectionDidSendBodyDataTotalBytesWrittenTotalBytesExpectedToWrite?(connection: NSURLConnection, bytesWritten: number, totalBytesWritten: number, totalBytesExpectedToWrite: number): void;

	connectionNeedNewBodyStream?(connection: NSURLConnection, request: NSURLRequest): NSInputStream | null;

	connectionWillCacheResponse?(connection: NSURLConnection, cachedResponse: NSCachedURLResponse): NSCachedURLResponse | null;

	connectionWillSendRequestRedirectResponse?(connection: NSURLConnection, request: NSURLRequest, response: NSURLResponse | null): NSURLRequest | null;
}
export var NSURLConnectionDataDelegate: {

	prototype: NSURLConnectionDataDelegate;
};

/**
 * @since 2.0
 */
export interface NSURLConnectionDelegate extends NSObjectProtocol {

	/**
	 * @since 3.0
	 * @deprecated 8.0
	 */
	connectionCanAuthenticateAgainstProtectionSpace?(connection: NSURLConnection, protectionSpace: NSURLProtectionSpace): boolean;

	/**
	 * @since 2.0
	 * @deprecated 8.0
	 */
	connectionDidCancelAuthenticationChallenge?(connection: NSURLConnection, challenge: NSURLAuthenticationChallenge): void;

	connectionDidFailWithError?(connection: NSURLConnection, error: NSError): void;

	/**
	 * @since 2.0
	 * @deprecated 8.0
	 */
	connectionDidReceiveAuthenticationChallenge?(connection: NSURLConnection, challenge: NSURLAuthenticationChallenge): void;

	connectionShouldUseCredentialStorage?(connection: NSURLConnection): boolean;

	connectionWillSendRequestForAuthenticationChallenge?(connection: NSURLConnection, challenge: NSURLAuthenticationChallenge): void;
}
export var NSURLConnectionDelegate: {

	prototype: NSURLConnectionDelegate;
};

/**
 * @since 2.0
 */
export interface NSURLConnectionDownloadDelegate extends NSURLConnectionDelegate {

	connectionDidFinishDownloadingDestinationURL(connection: NSURLConnection, destinationURL: NSURL): void;

	connectionDidResumeDownloadingTotalBytesWrittenExpectedTotalBytes?(connection: NSURLConnection, totalBytesWritten: number, expectedTotalBytes: number): void;

	connectionDidWriteDataTotalBytesWrittenExpectedTotalBytes?(connection: NSURLConnection, bytesWritten: number, totalBytesWritten: number, expectedTotalBytes: number): void;
}
export var NSURLConnectionDownloadDelegate: {

	prototype: NSURLConnectionDownloadDelegate;
};

/**
 * @since 4.0
 */
export var NSURLContentAccessDateKey: string;

/**
 * @since 4.0
 */
export var NSURLContentModificationDateKey: string;

/**
 * @since 14.0
 */
export var NSURLContentTypeKey: string;

/**
 * @since 4.0
 */
export var NSURLCreationDateKey: string;

/**
 * @since 2.0
 */
export class NSURLCredential extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 3.0
	 */
	static credentialForTrust(trust: any): NSURLCredential;

	/**
	 * @since 3.0
	 */
	static credentialWithIdentityCertificatesPersistence(identity: any, certArray: NSArray<any> | any[] | null, persistence: NSURLCredentialPersistence): NSURLCredential;

	static credentialWithUserPasswordPersistence(user: string, password: string, persistence: NSURLCredentialPersistence): NSURLCredential;

	/**
	 * @since 3.0
	 */
	readonly certificates: NSArray<any>;

	readonly hasPassword: boolean;

	readonly identity: any | null;

	readonly password: string | null;

	readonly persistence: NSURLCredentialPersistence;

	readonly user: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 3.0
	 */
	constructor(o: { identity: any; certificates: NSArray<any> | any[] | null; persistence: NSURLCredentialPersistence; });

	/**
	 * @since 3.0
	 */
	constructor(o: { trust: any; });

	constructor(o: { user: string; password: string; persistence: NSURLCredentialPersistence; });

	constructor(args: interop.Args<{}, NSURLCredential.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 3.0
	 */
	initWithIdentityCertificatesPersistence(identity: any, certArray: NSArray<any> | any[] | null, persistence: NSURLCredentialPersistence): this;

	/**
	 * @since 3.0
	 */
	initWithTrust(trust: any): this;

	initWithUserPasswordPersistence(user: string, password: string, persistence: NSURLCredentialPersistence): this;
}

export namespace NSURLCredential {
	/** The initializer token objects NSURLCredential answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { identity: any; certificates: NSArray<any> | any[] | null; persistence: NSURLCredentialPersistence; } | { trust: any; } | { user: string; password: string; persistence: NSURLCredentialPersistence; };
}

export const enum NSURLCredentialPersistence {

	None = 0,

	ForSession = 1,

	Permanent = 2,

	Synchronizable = 3
}

/**
 * @since 2.0
 */
export class NSURLCredentialStorage extends NSObject {

	readonly allCredentials: NSDictionary<NSURLProtectionSpace, NSDictionary<string, NSURLCredential>>;

	static readonly sharedCredentialStorage: NSURLCredentialStorage;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSURLCredentialStorage.Initializers>);

	credentialsForProtectionSpace(space: NSURLProtectionSpace): NSDictionary<string, NSURLCredential> | null;

	defaultCredentialForProtectionSpace(space: NSURLProtectionSpace): NSURLCredential | null;

	/**
	 * @since 8.0
	 */
	getCredentialsForProtectionSpaceTaskCompletionHandler(protectionSpace: NSURLProtectionSpace, task: NSURLSessionTask, completionHandler: (p1: NSDictionary<string, NSURLCredential> | null) => void): void;

	/**
	 * @since 8.0
	 */
	getDefaultCredentialForProtectionSpaceTaskCompletionHandler(space: NSURLProtectionSpace, task: NSURLSessionTask, completionHandler: (p1: NSURLCredential | null) => void): void;

	removeCredentialForProtectionSpace(credential: NSURLCredential, space: NSURLProtectionSpace): void;

	/**
	 * @since 7.0
	 */
	removeCredentialForProtectionSpaceOptions(credential: NSURLCredential, space: NSURLProtectionSpace, options: NSDictionary<string, any> | null): void;

	/**
	 * @since 8.0
	 */
	removeCredentialForProtectionSpaceOptionsTask(credential: NSURLCredential, protectionSpace: NSURLProtectionSpace, options: NSDictionary<string, any> | null, task: NSURLSessionTask): void;

	setCredentialForProtectionSpace(credential: NSURLCredential, space: NSURLProtectionSpace): void;

	/**
	 * @since 8.0
	 */
	setCredentialForProtectionSpaceTask(credential: NSURLCredential, protectionSpace: NSURLProtectionSpace, task: NSURLSessionTask): void;

	setDefaultCredentialForProtectionSpace(credential: NSURLCredential, space: NSURLProtectionSpace): void;

	/**
	 * @since 8.0
	 */
	setDefaultCredentialForProtectionSpaceTask(credential: NSURLCredential, protectionSpace: NSURLProtectionSpace, task: NSURLSessionTask): void;
}

export namespace NSURLCredentialStorage {
	/** The initializer token objects NSURLCredentialStorage answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 2.0
 * @deprecated 12.0
 */
export var NSURLCredentialStorageChangedNotification: string;

/**
 * @since 7.0
 */
export var NSURLCredentialStorageRemoveSynchronizableCredentials: string;

/**
 * @since 4.0
 */
export var NSURLCustomIconKey: string;

/**
 * @since 17.0
 */
export var NSURLDirectoryEntryCountKey: string;

/**
 * @since 8.0
 */
export var NSURLDocumentIdentifierKey: string;

/**
 * @since 4.0
 */
export var NSURLEffectiveIconKey: string;

export const NSURLErrorAppTransportSecurityRequiresSecureConnection: number;

export const NSURLErrorBackgroundSessionInUseByAnotherProcess: number;

export const NSURLErrorBackgroundSessionRequiresSharedContainer: number;

export const NSURLErrorBackgroundSessionWasDisconnected: number;

/**
 * @since 8.0
 */
export var NSURLErrorBackgroundTaskCancelledReasonKey: string;

export const NSURLErrorBadServerResponse: number;

export const NSURLErrorBadURL: number;

export const NSURLErrorCallIsActive: number;

export const NSURLErrorCancelled: number;

export const NSURLErrorCancelledReasonBackgroundUpdatesDisabled: number;

export const NSURLErrorCancelledReasonInsufficientSystemResources: number;

export const NSURLErrorCancelledReasonUserForceQuitApplication: number;

export const NSURLErrorCannotCloseFile: number;

export const NSURLErrorCannotConnectToHost: number;

export const NSURLErrorCannotCreateFile: number;

export const NSURLErrorCannotDecodeContentData: number;

export const NSURLErrorCannotDecodeRawData: number;

export const NSURLErrorCannotFindHost: number;

export const NSURLErrorCannotLoadFromNetwork: number;

export const NSURLErrorCannotMoveFile: number;

export const NSURLErrorCannotOpenFile: number;

export const NSURLErrorCannotParseResponse: number;

export const NSURLErrorCannotRemoveFile: number;

export const NSURLErrorCannotWriteToFile: number;

export const NSURLErrorClientCertificateRejected: number;

export const NSURLErrorClientCertificateRequired: number;

export const NSURLErrorDNSLookupFailed: number;

export const NSURLErrorDataLengthExceedsMaximum: number;

export const NSURLErrorDataNotAllowed: number;

export var NSURLErrorDomain: string;

export const NSURLErrorDownloadDecodingFailedMidStream: number;

export const NSURLErrorDownloadDecodingFailedToComplete: number;

/**
 * @since 4.0
 */
export var NSURLErrorFailingURLErrorKey: string;

/**
 * @since 4.0
 */
export var NSURLErrorFailingURLPeerTrustErrorKey: string;

/**
 * @since 4.0
 * @deprecated 18.4
 */
export var NSURLErrorFailingURLStringErrorKey: string;

export const NSURLErrorFileDoesNotExist: number;

export const NSURLErrorFileIsDirectory: number;

export const NSURLErrorFileOutsideSafeArea: number;

export const NSURLErrorHTTPTooManyRedirects: number;

export const NSURLErrorInternationalRoamingOff: number;

export var NSURLErrorKey: string;

export const NSURLErrorNetworkConnectionLost: number;

/**
 * @since 13.0
 */
export const enum NSURLErrorNetworkUnavailableReason {

	Cellular = 0,

	Expensive = 1,

	Constrained = 2,

	UltraConstrained = 3
}

/**
 * @since 13.0
 */
export var NSURLErrorNetworkUnavailableReasonKey: string;

export const NSURLErrorNoPermissionsToReadFile: number;

export const NSURLErrorNotConnectedToInternet: number;

export const NSURLErrorRedirectToNonExistentLocation: number;

export const NSURLErrorRequestBodyStreamExhausted: number;

export const NSURLErrorResourceUnavailable: number;

export const NSURLErrorSecureConnectionFailed: number;

export const NSURLErrorServerCertificateHasBadDate: number;

export const NSURLErrorServerCertificateHasUnknownRoot: number;

export const NSURLErrorServerCertificateNotYetValid: number;

export const NSURLErrorServerCertificateUntrusted: number;

export const NSURLErrorTimedOut: number;

export const NSURLErrorUnknown: number;

export const NSURLErrorUnsupportedURL: number;

export const NSURLErrorUserAuthenticationRequired: number;

export const NSURLErrorUserCancelledAuthentication: number;

export const NSURLErrorZeroByteResource: number;

/**
 * @since 4.0
 */
export var NSURLFileAllocatedSizeKey: string;

/**
 * @since 14.0
 */
export var NSURLFileContentIdentifierKey: string;

/**
 * @since 16.4
 */
export var NSURLFileIdentifierKey: string;

/**
 * @since 9.0
 */
export var NSURLFileProtectionComplete: string;

/**
 * @since 9.0
 */
export var NSURLFileProtectionCompleteUnlessOpen: string;

/**
 * @since 9.0
 */
export var NSURLFileProtectionCompleteUntilFirstUserAuthentication: string;

/**
 * @since 17.0
 */
export var NSURLFileProtectionCompleteWhenUserInactive: string;

/**
 * @since 9.0
 */
export var NSURLFileProtectionKey: string;

/**
 * @since 9.0
 */
export var NSURLFileProtectionNone: string;

/**
 * @since 5.0
 */
export var NSURLFileResourceIdentifierKey: string;

/**
 * @since 5.0
 */
export var NSURLFileResourceTypeBlockSpecial: string;

/**
 * @since 5.0
 */
export var NSURLFileResourceTypeCharacterSpecial: string;

/**
 * @since 5.0
 */
export var NSURLFileResourceTypeDirectory: string;

/**
 * @since 5.0
 */
export var NSURLFileResourceTypeKey: string;

/**
 * @since 5.0
 */
export var NSURLFileResourceTypeNamedPipe: string;

/**
 * @since 5.0
 */
export var NSURLFileResourceTypeRegular: string;

/**
 * @since 5.0
 */
export var NSURLFileResourceTypeSocket: string;

/**
 * @since 5.0
 */
export var NSURLFileResourceTypeSymbolicLink: string;

/**
 * @since 5.0
 */
export var NSURLFileResourceTypeUnknown: string;

export var NSURLFileScheme: string;

/**
 * @since 5.0
 */
export var NSURLFileSecurityKey: string;

/**
 * @since 4.0
 */
export var NSURLFileSizeKey: string;

/**
 * @since 8.0
 */
export var NSURLGenerationIdentifierKey: string;

/**
 * @since 4.0
 */
export var NSURLHasHiddenExtensionKey: string;

/**
 * @since 4.0
 */
export var NSURLIsAliasFileKey: string;

/**
 * @since 9.0
 */
export var NSURLIsApplicationKey: string;

/**
 * @since 4.0
 */
export var NSURLIsDirectoryKey: string;

/**
 * @since 5.1
 */
export var NSURLIsExcludedFromBackupKey: string;

/**
 * @since 5.0
 */
export var NSURLIsExecutableKey: string;

/**
 * @since 4.0
 */
export var NSURLIsHiddenKey: string;

/**
 * @since 5.0
 */
export var NSURLIsMountTriggerKey: string;

/**
 * @since 4.0
 */
export var NSURLIsPackageKey: string;

/**
 * @since 14.0
 */
export var NSURLIsPurgeableKey: string;

/**
 * @since 5.0
 */
export var NSURLIsReadableKey: string;

/**
 * @since 4.0
 */
export var NSURLIsRegularFileKey: string;

/**
 * @since 14.0
 */
export var NSURLIsSparseKey: string;

/**
 * @since 4.0
 */
export var NSURLIsSymbolicLinkKey: string;

/**
 * @since 4.0
 */
export var NSURLIsSystemImmutableKey: string;

/**
 * @since 5.0
 */
export var NSURLIsUbiquitousItemKey: string;

/**
 * @since 4.0
 */
export var NSURLIsUserImmutableKey: string;

/**
 * @since 4.0
 */
export var NSURLIsVolumeKey: string;

/**
 * @since 5.0
 */
export var NSURLIsWritableKey: string;

/**
 * @since 5.0
 */
export var NSURLKeysOfUnsetValuesKey: string;

/**
 * @since 4.0
 */
export var NSURLLabelColorKey: string;

/**
 * @since 4.0
 */
export var NSURLLabelNumberKey: string;

/**
 * @since 4.0
 */
export var NSURLLinkCountKey: string;

/**
 * @since 4.0
 */
export var NSURLLocalizedLabelKey: string;

/**
 * @since 4.0
 */
export var NSURLLocalizedNameKey: string;

/**
 * @since 4.0
 */
export var NSURLLocalizedTypeDescriptionKey: string;

/**
 * @since 14.0
 */
export var NSURLMayHaveExtendedAttributesKey: string;

/**
 * @since 14.0
 */
export var NSURLMayShareFileContentKey: string;

/**
 * @since 4.0
 */
export var NSURLNameKey: string;

/**
 * @since 4.0
 */
export var NSURLParentDirectoryURLKey: string;

/**
 * @since 6.0
 */
export var NSURLPathKey: string;

/**
 * @since 5.0
 */
export var NSURLPreferredIOBlockSizeKey: string;

/**
 * @since 2.0
 */
export class NSURLProtectionSpace extends NSObject implements NSCopying, NSSecureCoding {

	readonly authenticationMethod: string;

	/**
	 * @since 3.0
	 */
	readonly distinguishedNames: NSArray<NSData> | null;

	readonly host: string;

	readonly isProxy: boolean;

	readonly port: number;

	readonly protocol: string | null;

	readonly proxyType: string | null;

	readonly realm: string | null;

	readonly receivesCredentialSecurely: boolean;

	/**
	 * @since 3.0
	 */
	readonly serverTrust: any | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { host: string; port: number; protocol: string | null; realm: string | null; authenticationMethod: string | null; });

	constructor(o: { proxyHost: string; port: number; type: string | null; realm: string | null; authenticationMethod: string | null; });

	constructor(args: interop.Args<{}, NSURLProtectionSpace.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithHostPortProtocolRealmAuthenticationMethod(host: string, port: number, protocol: string | null, realm: string | null, authenticationMethod: string | null): this;

	initWithProxyHostPortTypeRealmAuthenticationMethod(host: string, port: number, type: string | null, realm: string | null, authenticationMethod: string | null): this;
}

export namespace NSURLProtectionSpace {
	/** The initializer token objects NSURLProtectionSpace answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { host: string; port: number; protocol: string | null; realm: string | null; authenticationMethod: string | null; } | { proxyHost: string; port: number; type: string | null; realm: string | null; authenticationMethod: string | null; };
}

/**
 * @since 2.0
 * @deprecated 18.4
 */
export var NSURLProtectionSpaceFTP: string;

/**
 * @since 2.0
 * @deprecated 18.4
 */
export var NSURLProtectionSpaceFTPProxy: string;

/**
 * @since 2.0
 */
export var NSURLProtectionSpaceHTTP: string;

/**
 * @since 2.0
 */
export var NSURLProtectionSpaceHTTPProxy: string;

/**
 * @since 2.0
 */
export var NSURLProtectionSpaceHTTPS: string;

/**
 * @since 2.0
 */
export var NSURLProtectionSpaceHTTPSProxy: string;

/**
 * @since 2.0
 */
export var NSURLProtectionSpaceSOCKSProxy: string;

/**
 * @since 2.0
 */
export class NSURLProtocol extends NSObject {

	static canInitWithRequest(request: NSURLRequest): boolean;

	/**
	 * @since 8.0
	 */
	static canInitWithTask(task: NSURLSessionTask): boolean;

	static canonicalRequestForRequest(request: NSURLRequest): NSURLRequest;

	static propertyForKeyInRequest(key: string, request: NSURLRequest): any | null;

	static registerClass(protocolClass: typeof NSObject): boolean;

	static removePropertyForKeyInRequest(key: string, request: NSMutableURLRequest): void;

	static requestIsCacheEquivalentToRequest(a: NSURLRequest, b: NSURLRequest): boolean;

	static setPropertyForKeyInRequest(value: any, key: string, request: NSMutableURLRequest): void;

	static unregisterClass(protocolClass: typeof NSObject): void;

	readonly cachedResponse: NSCachedURLResponse | null;

	readonly client: NSURLProtocolClient | null;

	readonly request: NSURLRequest;

	/**
	 * @since 8.0
	 */
	readonly task: NSURLSessionTask | null;

	constructor(); // inherited from NSObject

	constructor(o: { request: NSURLRequest; cachedResponse: NSCachedURLResponse | null; client: NSURLProtocolClient | null; });

	/**
	 * @since 8.0
	 */
	constructor(o: { task: NSURLSessionTask; cachedResponse: NSCachedURLResponse | null; client: NSURLProtocolClient | null; });

	constructor(args: interop.Args<{}, NSURLProtocol.Initializers>);

	initWithRequestCachedResponseClient(request: NSURLRequest, cachedResponse: NSCachedURLResponse | null, client: NSURLProtocolClient | null): this;

	/**
	 * @since 8.0
	 */
	initWithTaskCachedResponseClient(task: NSURLSessionTask, cachedResponse: NSCachedURLResponse | null, client: NSURLProtocolClient | null): this;

	startLoading(): void;

	stopLoading(): void;
}

export namespace NSURLProtocol {
	/** The initializer token objects NSURLProtocol answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { request: NSURLRequest; cachedResponse: NSCachedURLResponse | null; client: NSURLProtocolClient | null; } | { task: NSURLSessionTask; cachedResponse: NSCachedURLResponse | null; client: NSURLProtocolClient | null; };
}

/**
 * @since 2.0
 */
export interface NSURLProtocolClient extends NSObjectProtocol {

	URLProtocolCachedResponseIsValid(protocol: NSURLProtocol, cachedResponse: NSCachedURLResponse): void;

	URLProtocolDidCancelAuthenticationChallenge(protocol: NSURLProtocol, challenge: NSURLAuthenticationChallenge): void;

	URLProtocolDidFailWithError(protocol: NSURLProtocol, error: NSError): void;

	URLProtocolDidFinishLoading(protocol: NSURLProtocol): void;

	URLProtocolDidLoadData(protocol: NSURLProtocol, data: NSData): void;

	URLProtocolDidReceiveAuthenticationChallenge(protocol: NSURLProtocol, challenge: NSURLAuthenticationChallenge): void;

	URLProtocolDidReceiveResponseCacheStoragePolicy(protocol: NSURLProtocol, response: NSURLResponse, policy: NSURLCacheStoragePolicy): void;

	URLProtocolWasRedirectedToRequestRedirectResponse(protocol: NSURLProtocol, request: NSURLRequest, redirectResponse: NSURLResponse): void;
}
export var NSURLProtocolClient: {

	prototype: NSURLProtocolClient;
};

/**
 * @since 8.0
 */
export class NSURLQueryItem extends NSObject implements NSCopying, NSSecureCoding {

	static queryItemWithNameValue(name: string, value: string | null): NSURLQueryItem;

	readonly name: string;

	readonly value: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { name: string; value: string | null; });

	constructor(args: interop.Args<{}, NSURLQueryItem.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithNameValue(name: string, value: string | null): this;
}

export namespace NSURLQueryItem {
	/** The initializer token objects NSURLQueryItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { name: string; value: string | null; };
}

/**
 * @since 8.0
 */
export const enum NSURLRelationship {

	Contains = 0,

	Same = 1,

	Other = 2
}

/**
 * @since 2.0
 */
export class NSURLRequest extends NSObject implements NSCopying, NSMutableCopying, NSSecureCoding {

	static requestWithURL(URL: NSURL): NSURLRequest;

	static requestWithURLCachePolicyTimeoutInterval(URL: NSURL, cachePolicy: NSURLRequestCachePolicy, timeoutInterval: number): NSURLRequest;

	readonly HTTPBody: NSData | null;

	readonly HTTPBodyStream: NSInputStream | null;

	readonly HTTPMethod: string | null;

	readonly HTTPShouldHandleCookies: boolean;

	/**
	 * @since 4.0
	 * @deprecated 18.4
	 */
	readonly HTTPShouldUsePipelining: boolean;

	readonly URL: NSURL | null;

	readonly allHTTPHeaderFields: NSDictionary<string, string> | null;

	/**
	 * @since 6.0
	 */
	readonly allowsCellularAccess: boolean;

	/**
	 * @since 13.0
	 */
	readonly allowsConstrainedNetworkAccess: boolean;

	/**
	 * @since 13.0
	 */
	readonly allowsExpensiveNetworkAccess: boolean;

	/**
	 * @since 18.0
	 */
	readonly allowsPersistentDNS: boolean;

	/**
	 * @since 26.1
	 */
	readonly allowsUltraConstrainedNetworkAccess: boolean;

	/**
	 * @since 14.5
	 */
	readonly assumesHTTP3Capable: boolean;

	/**
	 * @since 15.0
	 */
	readonly attribution: NSURLRequestAttribution;

	readonly cachePolicy: NSURLRequestCachePolicy;

	/**
	 * @since 18.2
	 */
	readonly cookiePartitionIdentifier: string | null;

	readonly mainDocumentURL: NSURL | null;

	/**
	 * @since 4.0
	 */
	readonly networkServiceType: NSURLRequestNetworkServiceType;

	/**
	 * @since 16.1
	 */
	readonly requiresDNSSECValidation: boolean;

	readonly timeoutInterval: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { URL: NSURL; });

	constructor(o: { URL: NSURL; cachePolicy: NSURLRequestCachePolicy; timeoutInterval: number; });

	constructor(args: interop.Args<{}, NSURLRequest.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithURL(URL: NSURL): this;

	initWithURLCachePolicyTimeoutInterval(URL: NSURL, cachePolicy: NSURLRequestCachePolicy, timeoutInterval: number): this;

	mutableCopyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	valueForHTTPHeaderField(field: string): string | null;
}

export namespace NSURLRequest {
	/** The initializer token objects NSURLRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { URL: NSURL; } | { URL: NSURL; cachePolicy: NSURLRequestCachePolicy; timeoutInterval: number; };
}

/**
 * @since 15.0
 */
export const enum NSURLRequestAttribution {

	Developer = 0,

	User = 1
}

export const enum NSURLRequestCachePolicy {

	UseProtocolCachePolicy = 0,

	ReloadIgnoringLocalCacheData = 1,

	ReloadIgnoringLocalAndRemoteCacheData = 4,

	ReloadIgnoringCacheData = 1,

	ReturnCacheDataElseLoad = 2,

	ReturnCacheDataDontLoad = 3,

	ReloadRevalidatingCacheData = 5
}

export const enum NSURLRequestNetworkServiceType {

	NetworkServiceTypeDefault = 0,

	NetworkServiceTypeVoIP = 1,

	NetworkServiceTypeVideo = 2,

	NetworkServiceTypeBackground = 3,

	NetworkServiceTypeVoice = 4,

	NetworkServiceTypeResponsiveData = 6,

	NetworkServiceTypeAVStreaming = 8,

	NetworkServiceTypeResponsiveAV = 9,

	NetworkServiceTypeCallSignaling = 11
}

/**
 * @since 2.0
 */
export class NSURLResponse extends NSObject implements NSCopying, NSSecureCoding {

	readonly MIMEType: string | null;

	readonly URL: NSURL | null;

	readonly expectedContentLength: number;

	readonly suggestedFilename: string | null;

	readonly textEncodingName: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { URL: NSURL; MIMEType: string | null; expectedContentLength: number; textEncodingName: string | null; });

	constructor(args: interop.Args<{}, NSURLResponse.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithURLMIMETypeExpectedContentLengthTextEncodingName(URL: NSURL, MIMEType: string | null, length: number, name: string | null): this;
}

export namespace NSURLResponse {
	/** The initializer token objects NSURLResponse answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { URL: NSURL; MIMEType: string | null; expectedContentLength: number; textEncodingName: string | null; };
}

/**
 * @since 7.0
 */
export class NSURLSession extends NSObject {

	static sessionWithConfiguration(configuration: NSURLSessionConfiguration): NSURLSession;

	static sessionWithConfigurationDelegateDelegateQueue(configuration: NSURLSessionConfiguration, delegate: NSURLSessionDelegate | null, queue: NSOperationQueue | null): NSURLSession;

	readonly configuration: NSURLSessionConfiguration;

	readonly delegate: NSURLSessionDelegate | null;

	readonly delegateQueue: NSOperationQueue;

	sessionDescription: string | null;

	static readonly sharedSession: NSURLSession;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSURLSession.Initializers>);

	dataTaskWithRequest(request: NSURLRequest): NSURLSessionDataTask;

	dataTaskWithRequestCompletionHandler(request: NSURLRequest, completionHandler: (p1: NSData | null, p2: NSURLResponse | null, p3: NSError | null) => void): NSURLSessionDataTask;

	dataTaskWithURL(url: NSURL): NSURLSessionDataTask;

	dataTaskWithURLCompletionHandler(url: NSURL, completionHandler: (p1: NSData | null, p2: NSURLResponse | null, p3: NSError | null) => void): NSURLSessionDataTask;

	downloadTaskWithRequest(request: NSURLRequest): NSURLSessionDownloadTask;

	downloadTaskWithRequestCompletionHandler(request: NSURLRequest, completionHandler: (p1: NSURL | null, p2: NSURLResponse | null, p3: NSError | null) => void): NSURLSessionDownloadTask;

	downloadTaskWithResumeData(resumeData: NSData): NSURLSessionDownloadTask;

	downloadTaskWithResumeDataCompletionHandler(resumeData: NSData, completionHandler: (p1: NSURL | null, p2: NSURLResponse | null, p3: NSError | null) => void): NSURLSessionDownloadTask;

	downloadTaskWithURL(url: NSURL): NSURLSessionDownloadTask;

	downloadTaskWithURLCompletionHandler(url: NSURL, completionHandler: (p1: NSURL | null, p2: NSURLResponse | null, p3: NSError | null) => void): NSURLSessionDownloadTask;

	finishTasksAndInvalidate(): void;

	flushWithCompletionHandler(completionHandler: () => void): void;

	/**
	 * @since 9.0
	 */
	getAllTasksWithCompletionHandler(completionHandler: (p1: NSArray<NSURLSessionTask>) => void): void;

	getTasksWithCompletionHandler(completionHandler: (p1: NSArray<NSURLSessionDataTask>, p2: NSArray<NSURLSessionUploadTask>, p3: NSArray<NSURLSessionDownloadTask>) => void): void;

	invalidateAndCancel(): void;

	resetWithCompletionHandler(completionHandler: () => void): void;

	/**
	 * @since 9.0
	 */
	streamTaskWithHostNamePort(hostname: string, port: number): NSURLSessionStreamTask;

	/**
	 * @since 9.0
	 * @deprecated 100000
	 */
	streamTaskWithNetService(service: NSNetService): NSURLSessionStreamTask;

	uploadTaskWithRequestFromData(request: NSURLRequest, bodyData: NSData): NSURLSessionUploadTask;

	uploadTaskWithRequestFromDataCompletionHandler(request: NSURLRequest, bodyData: NSData | null, completionHandler: (p1: NSData | null, p2: NSURLResponse | null, p3: NSError | null) => void): NSURLSessionUploadTask;

	uploadTaskWithRequestFromFile(request: NSURLRequest, fileURL: NSURL): NSURLSessionUploadTask;

	uploadTaskWithRequestFromFileCompletionHandler(request: NSURLRequest, fileURL: NSURL, completionHandler: (p1: NSData | null, p2: NSURLResponse | null, p3: NSError | null) => void): NSURLSessionUploadTask;

	/**
	 * @since 17.0
	 */
	uploadTaskWithResumeData(resumeData: NSData): NSURLSessionUploadTask;

	/**
	 * @since 17.0
	 */
	uploadTaskWithResumeDataCompletionHandler(resumeData: NSData, completionHandler: (p1: NSData | null, p2: NSURLResponse | null, p3: NSError | null) => void): NSURLSessionUploadTask;

	uploadTaskWithStreamedRequest(request: NSURLRequest): NSURLSessionUploadTask;

	/**
	 * @since 13.0
	 */
	webSocketTaskWithRequest(request: NSURLRequest): NSURLSessionWebSocketTask;

	/**
	 * @since 13.0
	 */
	webSocketTaskWithURL(url: NSURL): NSURLSessionWebSocketTask;

	/**
	 * @since 13.0
	 */
	webSocketTaskWithURLProtocols(url: NSURL, protocols: NSArray<string> | string[]): NSURLSessionWebSocketTask;
}

export namespace NSURLSession {
	/** The initializer token objects NSURLSession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export const enum NSURLSessionAuthChallengeDisposition {

	UseCredential = 0,

	PerformDefaultHandling = 1,

	CancelAuthenticationChallenge = 2,

	RejectProtectionSpace = 3
}

/**
 * @since 7.0
 */
export class NSURLSessionConfiguration extends NSObject implements NSCopying {

	/**
	 * @since 7.0
	 * @deprecated 8.0
	 */
	static backgroundSessionConfiguration(identifier: string): NSURLSessionConfiguration;

	/**
	 * @since 8.0
	 */
	static backgroundSessionConfigurationWithIdentifier(identifier: string): NSURLSessionConfiguration;

	HTTPAdditionalHeaders: NSDictionary<any, any> | null;

	HTTPCookieAcceptPolicy: NSHTTPCookieAcceptPolicy;

	HTTPCookieStorage: NSHTTPCookieStorage | null;

	HTTPMaximumConnectionsPerHost: number;

	HTTPShouldSetCookies: boolean;

	/**
	 * @since 7.0
	 * @deprecated 18.4
	 */
	HTTPShouldUsePipelining: boolean;

	/**
	 * @since 7.0
	 * @deprecated 100000
	 */
	TLSMaximumSupportedProtocol: SSLProtocol;

	/**
	 * @since 13.0
	 */
	TLSMaximumSupportedProtocolVersion: tls_protocol_version_t;

	/**
	 * @since 7.0
	 * @deprecated 100000
	 */
	TLSMinimumSupportedProtocol: SSLProtocol;

	/**
	 * @since 13.0
	 */
	TLSMinimumSupportedProtocolVersion: tls_protocol_version_t;

	URLCache: NSURLCache | null;

	URLCredentialStorage: NSURLCredentialStorage | null;

	allowsCellularAccess: boolean;

	/**
	 * @since 13.0
	 */
	allowsConstrainedNetworkAccess: boolean;

	/**
	 * @since 13.0
	 */
	allowsExpensiveNetworkAccess: boolean;

	/**
	 * @since 26.1
	 */
	allowsUltraConstrainedNetworkAccess: boolean;

	connectionProxyDictionary: NSDictionary<any, any> | null;

	/**
	 * @since 7.0
	 */
	discretionary: boolean;

	/**
	 * @since 26.0
	 */
	enablesEarlyData: boolean;

	readonly identifier: string | null;

	/**
	 * @since 11.0
	 */
	multipathServiceType: NSURLSessionMultipathServiceType;

	networkServiceType: NSURLRequestNetworkServiceType;

	protocolClasses: NSArray<typeof NSObject> | null;

	requestCachePolicy: NSURLRequestCachePolicy;

	/**
	 * @since 16.0
	 */
	requiresDNSSECValidation: boolean;

	/**
	 * @since 7.0
	 */
	sessionSendsLaunchEvents: boolean;

	/**
	 * @since 8.0
	 */
	sharedContainerIdentifier: string | null;

	/**
	 * @since 9.0
	 * @deprecated 18.4
	 */
	shouldUseExtendedBackgroundIdleMode: boolean;

	timeoutIntervalForRequest: number;

	timeoutIntervalForResource: number;

	/**
	 * @since 18.4
	 */
	usesClassicLoadingMode: boolean;

	/**
	 * @since 11.0
	 */
	waitsForConnectivity: boolean;

	static readonly defaultSessionConfiguration: NSURLSessionConfiguration;

	static readonly ephemeralSessionConfiguration: NSURLSessionConfiguration;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSURLSessionConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace NSURLSessionConfiguration {
	/** The initializer token objects NSURLSessionConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export interface NSURLSessionDataDelegate extends NSURLSessionTaskDelegate {

	URLSessionDataTaskDidBecomeDownloadTask?(session: NSURLSession, dataTask: NSURLSessionDataTask, downloadTask: NSURLSessionDownloadTask): void;

	/**
	 * @since 9.0
	 */
	URLSessionDataTaskDidBecomeStreamTask?(session: NSURLSession, dataTask: NSURLSessionDataTask, streamTask: NSURLSessionStreamTask): void;

	URLSessionDataTaskDidReceiveData?(session: NSURLSession, dataTask: NSURLSessionDataTask, data: NSData): void;

	URLSessionDataTaskDidReceiveResponseCompletionHandler?(session: NSURLSession, dataTask: NSURLSessionDataTask, response: NSURLResponse, completionHandler: (p1: NSURLSessionResponseDisposition) => void): void;

	URLSessionDataTaskWillCacheResponseCompletionHandler?(session: NSURLSession, dataTask: NSURLSessionDataTask, proposedResponse: NSCachedURLResponse, completionHandler: (p1: NSCachedURLResponse | null) => void): void;
}
export var NSURLSessionDataDelegate: {

	prototype: NSURLSessionDataDelegate;
};

/**
 * @since 7.0
 */
export class NSURLSessionDataTask extends NSURLSessionTask {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSURLSessionDataTask.Initializers>);
}

export namespace NSURLSessionDataTask {
	/** The initializer token objects NSURLSessionDataTask answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export const enum NSURLSessionDelayedRequestDisposition {

	ContinueLoading = 0,

	UseNewRequest = 1,

	Cancel = 2
}

/**
 * @since 7.0
 */
export interface NSURLSessionDelegate extends NSObjectProtocol {

	URLSessionDidBecomeInvalidWithError?(session: NSURLSession, error: NSError | null): void;

	/**
	 * @since 7.0
	 */
	URLSessionDidFinishEventsForBackgroundURLSession?(session: NSURLSession): void;

	URLSessionDidReceiveChallengeCompletionHandler?(session: NSURLSession, challenge: NSURLAuthenticationChallenge, completionHandler: (p1: NSURLSessionAuthChallengeDisposition, p2: NSURLCredential | null) => void): void;
}
export var NSURLSessionDelegate: {

	prototype: NSURLSessionDelegate;
};

/**
 * @since 7.0
 */
export interface NSURLSessionDownloadDelegate extends NSURLSessionTaskDelegate {

	URLSessionDownloadTaskDidFinishDownloadingToURL(session: NSURLSession, downloadTask: NSURLSessionDownloadTask, location: NSURL): void;

	URLSessionDownloadTaskDidResumeAtOffsetExpectedTotalBytes?(session: NSURLSession, downloadTask: NSURLSessionDownloadTask, fileOffset: number, expectedTotalBytes: number): void;

	URLSessionDownloadTaskDidWriteDataTotalBytesWrittenTotalBytesExpectedToWrite?(session: NSURLSession, downloadTask: NSURLSessionDownloadTask, bytesWritten: number, totalBytesWritten: number, totalBytesExpectedToWrite: number): void;
}
export var NSURLSessionDownloadDelegate: {

	prototype: NSURLSessionDownloadDelegate;
};

/**
 * @since 7.0
 */
export class NSURLSessionDownloadTask extends NSURLSessionTask {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSURLSessionDownloadTask.Initializers>);

	cancelByProducingResumeData(completionHandler: (p1: NSData | null) => void): void;
}

export namespace NSURLSessionDownloadTask {
	/** The initializer token objects NSURLSessionDownloadTask answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export var NSURLSessionDownloadTaskResumeData: string;

/**
 * @since 11.0
 */
export const enum NSURLSessionMultipathServiceType {

	None = 0,

	Handover = 1,

	Interactive = 2,

	Aggregate = 3
}

/**
 * @since 7.0
 */
export const enum NSURLSessionResponseDisposition {

	Cancel = 0,

	Allow = 1,

	BecomeDownload = 2,

	BecomeStream = 3
}

/**
 * @since 9.0
 */
export interface NSURLSessionStreamDelegate extends NSURLSessionTaskDelegate {

	URLSessionBetterRouteDiscoveredForStreamTask?(session: NSURLSession, streamTask: NSURLSessionStreamTask): void;

	URLSessionReadClosedForStreamTask?(session: NSURLSession, streamTask: NSURLSessionStreamTask): void;

	URLSessionStreamTaskDidBecomeInputStreamOutputStream?(session: NSURLSession, streamTask: NSURLSessionStreamTask, inputStream: NSInputStream, outputStream: NSOutputStream): void;

	URLSessionWriteClosedForStreamTask?(session: NSURLSession, streamTask: NSURLSessionStreamTask): void;
}
export var NSURLSessionStreamDelegate: {

	prototype: NSURLSessionStreamDelegate;
};

/**
 * @since 9.0
 */
export class NSURLSessionStreamTask extends NSURLSessionTask {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSURLSessionStreamTask.Initializers>);

	captureStreams(): void;

	closeRead(): void;

	closeWrite(): void;

	readDataOfMinLengthMaxLengthTimeoutCompletionHandler(minBytes: number, maxBytes: number, timeout: number, completionHandler: (p1: NSData, p2: boolean, p3: NSError | null) => void): void;

	startSecureConnection(): void;

	/**
	 * @since 7.0
	 * @deprecated 13.0
	 */
	stopSecureConnection(): void;

	writeDataTimeoutCompletionHandler(data: NSData, timeout: number, completionHandler: (p1: NSError | null) => void): void;
}

export namespace NSURLSessionStreamTask {
	/** The initializer token objects NSURLSessionStreamTask answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export class NSURLSessionTask extends NSObject implements NSCopying, NSProgressReporting {

	/**
	 * @since 11.0
	 */
	countOfBytesClientExpectsToReceive: number;

	/**
	 * @since 11.0
	 */
	countOfBytesClientExpectsToSend: number;

	readonly countOfBytesExpectedToReceive: number;

	readonly countOfBytesExpectedToSend: number;

	readonly countOfBytesReceived: number;

	readonly countOfBytesSent: number;

	readonly currentRequest: NSURLRequest | null;

	/**
	 * @since 15.0
	 */
	delegate: NSURLSessionTaskDelegate | null;

	/**
	 * @since 11.0
	 */
	earliestBeginDate: Date | null;

	readonly error: NSError | null;

	readonly originalRequest: NSURLRequest | null;

	/**
	 * @since 14.5
	 */
	prefersIncrementalDelivery: boolean;

	/**
	 * @since 8.0
	 */
	priority: number;

	readonly response: NSURLResponse | null;

	readonly state: NSURLSessionTaskState;

	taskDescription: string | null;

	readonly taskIdentifier: number;

	readonly progress: NSProgress; // inherited from NSProgressReporting

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSURLSessionTask.Initializers>);

	cancel(): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	resume(): void;

	suspend(): void;
}

export namespace NSURLSessionTask {
	/** The initializer token objects NSURLSessionTask answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export interface NSURLSessionTaskDelegate extends NSURLSessionDelegate {

	/**
	 * @since 16.0
	 */
	URLSessionDidCreateTask?(session: NSURLSession, task: NSURLSessionTask): void;

	URLSessionTaskDidCompleteWithError?(session: NSURLSession, task: NSURLSessionTask, error: NSError | null): void;

	/**
	 * @since 10.0
	 */
	URLSessionTaskDidFinishCollectingMetrics?(session: NSURLSession, task: NSURLSessionTask, metrics: NSURLSessionTaskMetrics): void;

	URLSessionTaskDidReceiveChallengeCompletionHandler?(session: NSURLSession, task: NSURLSessionTask, challenge: NSURLAuthenticationChallenge, completionHandler: (p1: NSURLSessionAuthChallengeDisposition, p2: NSURLCredential | null) => void): void;

	/**
	 * @since 17.0
	 */
	URLSessionTaskDidReceiveInformationalResponse?(session: NSURLSession, task: NSURLSessionTask, response: NSHTTPURLResponse): void;

	URLSessionTaskDidSendBodyDataTotalBytesSentTotalBytesExpectedToSend?(session: NSURLSession, task: NSURLSessionTask, bytesSent: number, totalBytesSent: number, totalBytesExpectedToSend: number): void;

	/**
	 * @since 11.0
	 */
	URLSessionTaskIsWaitingForConnectivity?(session: NSURLSession, task: NSURLSessionTask): void;

	URLSessionTaskNeedNewBodyStream?(session: NSURLSession, task: NSURLSessionTask, completionHandler: (p1: NSInputStream | null) => void): void;

	/**
	 * @since 17.0
	 */
	URLSessionTaskNeedNewBodyStreamFromOffsetCompletionHandler?(session: NSURLSession, task: NSURLSessionTask, offset: number, completionHandler: (p1: NSInputStream | null) => void): void;

	/**
	 * @since 11.0
	 */
	URLSessionTaskWillBeginDelayedRequestCompletionHandler?(session: NSURLSession, task: NSURLSessionTask, request: NSURLRequest, completionHandler: (p1: NSURLSessionDelayedRequestDisposition, p2: NSURLRequest | null) => void): void;

	URLSessionTaskWillPerformHTTPRedirectionNewRequestCompletionHandler?(session: NSURLSession, task: NSURLSessionTask, response: NSHTTPURLResponse, request: NSURLRequest, completionHandler: (p1: NSURLRequest | null) => void): void;
}
export var NSURLSessionTaskDelegate: {

	prototype: NSURLSessionTaskDelegate;
};

/**
 * @since 10.0
 */
export class NSURLSessionTaskMetrics extends NSObject {

	readonly redirectCount: number;

	readonly taskInterval: NSDateInterval;

	readonly transactionMetrics: NSArray<NSURLSessionTaskTransactionMetrics>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSURLSessionTaskMetrics.Initializers>);
}

export namespace NSURLSessionTaskMetrics {
	/** The initializer token objects NSURLSessionTaskMetrics answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export const enum NSURLSessionTaskMetricsDomainResolutionProtocol {

	Unknown = 0,

	UDP = 1,

	TCP = 2,

	TLS = 3,

	HTTPS = 4
}

/**
 * @since 10.0
 */
export const enum NSURLSessionTaskMetricsResourceFetchType {

	Unknown = 0,

	NetworkLoad = 1,

	ServerPush = 2,

	LocalCache = 3
}

/**
 * @since 8.0
 */
export var NSURLSessionTaskPriorityDefault: number;

/**
 * @since 8.0
 */
export var NSURLSessionTaskPriorityHigh: number;

/**
 * @since 8.0
 */
export var NSURLSessionTaskPriorityLow: number;

/**
 * @since 7.0
 */
export const enum NSURLSessionTaskState {

	Running = 0,

	Suspended = 1,

	Canceling = 2,

	Completed = 3
}

/**
 * @since 10.0
 */
export class NSURLSessionTaskTransactionMetrics extends NSObject {

	/**
	 * @since 13.0
	 */
	readonly cellular: boolean;

	readonly connectEndDate: Date | null;

	readonly connectStartDate: Date | null;

	/**
	 * @since 13.0
	 */
	readonly constrained: boolean;

	/**
	 * @since 13.0
	 */
	readonly countOfRequestBodyBytesBeforeEncoding: number;

	/**
	 * @since 13.0
	 */
	readonly countOfRequestBodyBytesSent: number;

	/**
	 * @since 13.0
	 */
	readonly countOfRequestHeaderBytesSent: number;

	/**
	 * @since 13.0
	 */
	readonly countOfResponseBodyBytesAfterDecoding: number;

	/**
	 * @since 13.0
	 */
	readonly countOfResponseBodyBytesReceived: number;

	/**
	 * @since 13.0
	 */
	readonly countOfResponseHeaderBytesReceived: number;

	readonly domainLookupEndDate: Date | null;

	readonly domainLookupStartDate: Date | null;

	/**
	 * @since 14.0
	 */
	readonly domainResolutionProtocol: NSURLSessionTaskMetricsDomainResolutionProtocol;

	/**
	 * @since 13.0
	 */
	readonly expensive: boolean;

	readonly fetchStartDate: Date | null;

	/**
	 * @since 13.0
	 */
	readonly localAddress: string | null;

	/**
	 * @since 13.0
	 */
	readonly localPort: number | null;

	/**
	 * @since 13.0
	 */
	readonly multipath: boolean;

	/**
	 * @since 13.0
	 */
	readonly negotiatedTLSCipherSuite: number | null;

	/**
	 * @since 13.0
	 */
	readonly negotiatedTLSProtocolVersion: number | null;

	readonly networkProtocolName: string | null;

	readonly proxyConnection: boolean;

	/**
	 * @since 13.0
	 */
	readonly remoteAddress: string | null;

	/**
	 * @since 13.0
	 */
	readonly remotePort: number | null;

	readonly request: NSURLRequest;

	readonly requestEndDate: Date | null;

	readonly requestStartDate: Date | null;

	readonly resourceFetchType: NSURLSessionTaskMetricsResourceFetchType;

	readonly response: NSURLResponse | null;

	readonly responseEndDate: Date | null;

	readonly responseStartDate: Date | null;

	readonly reusedConnection: boolean;

	readonly secureConnectionEndDate: Date | null;

	readonly secureConnectionStartDate: Date | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSURLSessionTaskTransactionMetrics.Initializers>);
}

export namespace NSURLSessionTaskTransactionMetrics {
	/** The initializer token objects NSURLSessionTaskTransactionMetrics answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export var NSURLSessionTransferSizeUnknown: number;

/**
 * @since 7.0
 */
export class NSURLSessionUploadTask extends NSURLSessionDataTask {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSURLSessionUploadTask.Initializers>);

	/**
	 * @since 17.0
	 */
	cancelByProducingResumeData(completionHandler: (p1: NSData | null) => void): void;
}

export namespace NSURLSessionUploadTask {
	/** The initializer token objects NSURLSessionUploadTask answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 17.0
 */
export var NSURLSessionUploadTaskResumeData: string;

/**
 * @since 13.0
 */
export const enum NSURLSessionWebSocketCloseCode {

	Invalid = 0,

	NormalClosure = 1000,

	GoingAway = 1001,

	ProtocolError = 1002,

	UnsupportedData = 1003,

	NoStatusReceived = 1005,

	AbnormalClosure = 1006,

	InvalidFramePayloadData = 1007,

	PolicyViolation = 1008,

	MessageTooBig = 1009,

	MandatoryExtensionMissing = 1010,

	InternalServerError = 1011,

	TLSHandshakeFailure = 1015
}

/**
 * @since 13.0
 */
export interface NSURLSessionWebSocketDelegate extends NSURLSessionTaskDelegate {

	URLSessionWebSocketTaskDidCloseWithCodeReason?(session: NSURLSession, webSocketTask: NSURLSessionWebSocketTask, closeCode: NSURLSessionWebSocketCloseCode, reason: NSData | null): void;

	URLSessionWebSocketTaskDidOpenWithProtocol?(session: NSURLSession, webSocketTask: NSURLSessionWebSocketTask, protocol: string | null): void;
}
export var NSURLSessionWebSocketDelegate: {

	prototype: NSURLSessionWebSocketDelegate;
};

/**
 * @since 13.0
 */
export class NSURLSessionWebSocketMessage extends NSObject {

	readonly data: NSData | null;

	readonly string: string | null;

	readonly type: NSURLSessionWebSocketMessageType;

	constructor(o: { data: NSData; });

	constructor(o: { string: string; });

	constructor(args: interop.Args<{}, NSURLSessionWebSocketMessage.Initializers>);

	initWithData(data: NSData): this;

	initWithString(string: string): this;
}

export namespace NSURLSessionWebSocketMessage {
	/** The initializer token objects NSURLSessionWebSocketMessage answers to, for [interop.initializer.args]. */
	type Initializers = { data: NSData; } | { string: string; };
}

/**
 * @since 13.0
 */
export const enum NSURLSessionWebSocketMessageType {

	Data = 0,

	String = 1
}

/**
 * @since 13.0
 */
export class NSURLSessionWebSocketTask extends NSURLSessionTask {

	readonly closeCode: NSURLSessionWebSocketCloseCode;

	readonly closeReason: NSData | null;

	maximumMessageSize: number;

	cancelWithCloseCodeReason(closeCode: NSURLSessionWebSocketCloseCode, reason: NSData | null): void;

	receiveMessageWithCompletionHandler(completionHandler: (p1: NSURLSessionWebSocketMessage | null, p2: NSError | null) => void): void;

	sendMessageCompletionHandler(message: NSURLSessionWebSocketMessage, completionHandler: (p1: NSError | null) => void): void;

	sendPingWithPongReceiveHandler(pongReceiveHandler: (p1: NSError | null) => void): void;
}

export namespace NSURLSessionWebSocketTask {
	/** The initializer token objects NSURLSessionWebSocketTask answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 8.0
 * @deprecated 15.0
 */
export var NSURLThumbnailDictionaryKey: string;

/**
 * @since 5.0
 */
export var NSURLTotalFileAllocatedSizeKey: string;

/**
 * @since 5.0
 */
export var NSURLTotalFileSizeKey: string;

/**
 * @since 4.0
 * @deprecated 100000
 */
export var NSURLTypeIdentifierKey: string;

/**
 * @since 8.0
 */
export var NSURLUbiquitousItemContainerDisplayNameKey: string;

/**
 * @since 8.0
 */
export var NSURLUbiquitousItemDownloadRequestedKey: string;

/**
 * @since 7.0
 */
export var NSURLUbiquitousItemDownloadingErrorKey: string;

/**
 * @since 7.0
 */
export var NSURLUbiquitousItemDownloadingStatusCurrent: string;

/**
 * @since 7.0
 */
export var NSURLUbiquitousItemDownloadingStatusDownloaded: string;

/**
 * @since 7.0
 */
export var NSURLUbiquitousItemDownloadingStatusKey: string;

/**
 * @since 7.0
 */
export var NSURLUbiquitousItemDownloadingStatusNotDownloaded: string;

/**
 * @since 5.0
 */
export var NSURLUbiquitousItemHasUnresolvedConflictsKey: string;

/**
 * @since 5.0
 * @deprecated 7.0
 */
export var NSURLUbiquitousItemIsDownloadedKey: string;

/**
 * @since 5.0
 */
export var NSURLUbiquitousItemIsDownloadingKey: string;

/**
 * @since 14.5
 */
export var NSURLUbiquitousItemIsExcludedFromSyncKey: string;

/**
 * @since 10.0
 */
export var NSURLUbiquitousItemIsSharedKey: string;

/**
 * @since 26.0
 */
export var NSURLUbiquitousItemIsSyncPausedKey: string;

/**
 * @since 5.0
 */
export var NSURLUbiquitousItemIsUploadedKey: string;

/**
 * @since 5.0
 */
export var NSURLUbiquitousItemIsUploadingKey: string;

/**
 * @since 5.0
 * @deprecated 6.0
 */
export var NSURLUbiquitousItemPercentDownloadedKey: string;

/**
 * @since 5.0
 * @deprecated 6.0
 */
export var NSURLUbiquitousItemPercentUploadedKey: string;

/**
 * @since 26.0
 */
export var NSURLUbiquitousItemSupportedSyncControlsKey: string;

/**
 * @since 7.0
 */
export var NSURLUbiquitousItemUploadingErrorKey: string;

/**
 * @since 10.0
 */
export var NSURLUbiquitousSharedItemCurrentUserPermissionsKey: string;

/**
 * @since 10.0
 */
export var NSURLUbiquitousSharedItemCurrentUserRoleKey: string;

/**
 * @since 10.0
 */
export var NSURLUbiquitousSharedItemMostRecentEditorNameComponentsKey: string;

/**
 * @since 10.0
 */
export var NSURLUbiquitousSharedItemOwnerNameComponentsKey: string;

/**
 * @since 10.0
 */
export var NSURLUbiquitousSharedItemPermissionsReadOnly: string;

/**
 * @since 10.0
 */
export var NSURLUbiquitousSharedItemPermissionsReadWrite: string;

/**
 * @since 10.0
 */
export var NSURLUbiquitousSharedItemRoleOwner: string;

/**
 * @since 10.0
 */
export var NSURLUbiquitousSharedItemRoleParticipant: string;

/**
 * @since 11.0
 */
export var NSURLVolumeAvailableCapacityForImportantUsageKey: string;

/**
 * @since 11.0
 */
export var NSURLVolumeAvailableCapacityForOpportunisticUsageKey: string;

/**
 * @since 4.0
 */
export var NSURLVolumeAvailableCapacityKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeCreationDateKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeIdentifierKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeIsAutomountedKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeIsBrowsableKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeIsEjectableKey: string;

/**
 * @since 10.0
 */
export var NSURLVolumeIsEncryptedKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeIsInternalKey: string;

/**
 * @since 4.0
 */
export var NSURLVolumeIsJournalingKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeIsLocalKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeIsReadOnlyKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeIsRemovableKey: string;

/**
 * @since 10.0
 */
export var NSURLVolumeIsRootFileSystemKey: string;

/**
 * @since 4.0
 */
export var NSURLVolumeLocalizedFormatDescriptionKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeLocalizedNameKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeMaximumFileSizeKey: string;

/**
 * @since 16.4
 */
export var NSURLVolumeMountFromLocationKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeNameKey: string;

/**
 * @since 4.0
 */
export var NSURLVolumeResourceCountKey: string;

/**
 * @since 16.4
 */
export var NSURLVolumeSubtypeKey: string;

/**
 * @since 11.0
 */
export var NSURLVolumeSupportsAccessPermissionsKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeSupportsAdvisoryFileLockingKey: string;

/**
 * @since 4.0
 */
export var NSURLVolumeSupportsCasePreservedNamesKey: string;

/**
 * @since 4.0
 */
export var NSURLVolumeSupportsCaseSensitiveNamesKey: string;

/**
 * @since 10.0
 */
export var NSURLVolumeSupportsCompressionKey: string;

/**
 * @since 10.0
 */
export var NSURLVolumeSupportsExclusiveRenamingKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeSupportsExtendedSecurityKey: string;

/**
 * @since 10.0
 */
export var NSURLVolumeSupportsFileCloningKey: string;

/**
 * @since 14.0
 */
export var NSURLVolumeSupportsFileProtectionKey: string;

/**
 * @since 4.0
 */
export var NSURLVolumeSupportsHardLinksKey: string;

/**
 * @since 11.0
 */
export var NSURLVolumeSupportsImmutableFilesKey: string;

/**
 * @since 4.0
 */
export var NSURLVolumeSupportsJournalingKey: string;

/**
 * @since 4.0
 */
export var NSURLVolumeSupportsPersistentIDsKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeSupportsRenamingKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeSupportsRootDirectoryDatesKey: string;

/**
 * @since 4.0
 */
export var NSURLVolumeSupportsSparseFilesKey: string;

/**
 * @since 10.0
 */
export var NSURLVolumeSupportsSwapRenamingKey: string;

/**
 * @since 4.0
 */
export var NSURLVolumeSupportsSymbolicLinksKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeSupportsVolumeSizesKey: string;

/**
 * @since 4.0
 */
export var NSURLVolumeSupportsZeroRunsKey: string;

/**
 * @since 4.0
 */
export var NSURLVolumeTotalCapacityKey: string;

/**
 * @since 16.4
 */
export var NSURLVolumeTypeNameKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeURLForRemountingKey: string;

/**
 * @since 4.0
 */
export var NSURLVolumeURLKey: string;

/**
 * @since 5.0
 */
export var NSURLVolumeUUIDStringKey: string;

export const NSUTF16BigEndianStringEncoding: number;

export const NSUTF16LittleEndianStringEncoding: number;

export const NSUTF16StringEncoding: number;

export const NSUTF32BigEndianStringEncoding: number;

export const NSUTF32LittleEndianStringEncoding: number;

export const NSUTF32StringEncoding: number;

export const NSUTF8StringEncoding: number;

/**
 * @since 6.0
 */
export class NSUUID extends NSObject implements NSCopying, NSSecureCoding {

	static UUID(): NSUUID;

	readonly UUIDString: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { UUIDBytes: interop.Reference<number> | null; });

	constructor(o: { UUIDString: string; });

	constructor(args: interop.Args<{}, NSUUID.Initializers>);

	/**
	 * @since 15.0
	 */
	compare(otherUUID: NSUUID): NSComparisonResult;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	getUUIDBytes(uuid: interop.Reference<number>): void;

	initWithCoder(coder: NSCoder): this;

	initWithUUIDBytes(bytes: interop.Reference<number> | null): this;

	initWithUUIDString(string: string): this;
}

export namespace NSUUID {
	/** The initializer token objects NSUUID answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { UUIDBytes: interop.Reference<number> | null; } | { UUIDString: string; };
}

export const NSUbiquitousFileErrorMaximum: number;

export const NSUbiquitousFileErrorMinimum: number;

export const NSUbiquitousFileNotUploadedDueToQuotaError: number;

export const NSUbiquitousFileUbiquityServerNotAvailable: number;

export const NSUbiquitousFileUnavailableError: number;

/**
 * @since 5.0
 */
export class NSUbiquitousKeyValueStore extends NSObject {

	readonly dictionaryRepresentation: NSDictionary<string, any>;

	static readonly defaultStore: NSUbiquitousKeyValueStore;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSUbiquitousKeyValueStore.Initializers>);

	arrayForKey(aKey: string): NSArray<any> | null;

	boolForKey(aKey: string): boolean;

	dataForKey(aKey: string): NSData | null;

	dictionaryForKey(aKey: string): NSDictionary<string, any> | null;

	doubleForKey(aKey: string): number;

	longLongForKey(aKey: string): number;

	objectForKey(aKey: string): any | null;

	removeObjectForKey(aKey: string): void;

	setArrayForKey(anArray: NSArray<any> | any[] | null, aKey: string): void;

	setBoolForKey(value: boolean, aKey: string): void;

	setDataForKey(aData: NSData | null, aKey: string): void;

	setDictionaryForKey(aDictionary: NSDictionary<string, any> | null, aKey: string): void;

	setDoubleForKey(value: number, aKey: string): void;

	setLongLongForKey(value: number, aKey: string): void;

	setObjectForKey(anObject: any | null, aKey: string): void;

	setStringForKey(aString: string | null, aKey: string): void;

	stringForKey(aKey: string): string | null;

	synchronize(): boolean;
}

export namespace NSUbiquitousKeyValueStore {
	/** The initializer token objects NSUbiquitousKeyValueStore answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const NSUbiquitousKeyValueStoreAccountChange: number;

/**
 * @since 5.0
 */
export var NSUbiquitousKeyValueStoreChangeReasonKey: string;

/**
 * @since 5.0
 */
export var NSUbiquitousKeyValueStoreChangedKeysKey: string;

/**
 * @since 5.0
 */
export var NSUbiquitousKeyValueStoreDidChangeExternallyNotification: string;

export const NSUbiquitousKeyValueStoreInitialSyncChange: number;

export const NSUbiquitousKeyValueStoreQuotaViolationChange: number;

export const NSUbiquitousKeyValueStoreServerChange: number;

/**
 * @since 9.3
 * @deprecated 9.3
 */
export var NSUbiquitousUserDefaultsCompletedInitialSyncNotification: string;

/**
 * @since 9.3
 * @deprecated 9.3
 */
export var NSUbiquitousUserDefaultsDidChangeAccountsNotification: string;

/**
 * @since 9.3
 * @deprecated 9.3
 */
export var NSUbiquitousUserDefaultsNoCloudAccountNotification: string;

/**
 * @since 6.0
 */
export var NSUbiquityIdentityDidChangeNotification: string;

/**
 * @since 3.0
 * @deprecated 12.0
 */
export var NSUnarchiveFromDataTransformerName: string;

export const NSUndefinedDateComponent: number;

export var NSUndefinedKeyException: string;

export var NSUnderlyingErrorKey: string;

export var NSUndoCloseGroupingRunLoopOrdering: number;

/**
 * @since 3.0
 */
export class NSUndoManager extends NSObject {

	readonly canRedo: boolean;

	readonly canUndo: boolean;

	readonly groupingLevel: number;

	groupsByEvent: boolean;

	levelsOfUndo: number;

	/**
	 * @since 5.0
	 */
	readonly redoActionIsDiscardable: boolean;

	readonly redoActionName: string;

	/**
	 * @since 17.4
	 */
	readonly redoCount: number;

	readonly redoMenuItemTitle: string;

	readonly redoing: boolean;

	runLoopModes: NSArray<string>;

	/**
	 * @since 5.0
	 */
	readonly undoActionIsDiscardable: boolean;

	readonly undoActionName: string;

	/**
	 * @since 17.4
	 */
	readonly undoCount: number;

	readonly undoMenuItemTitle: string;

	readonly undoRegistrationEnabled: boolean;

	readonly undoing: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSUndoManager.Initializers>);

	beginUndoGrouping(): void;

	disableUndoRegistration(): void;

	enableUndoRegistration(): void;

	endUndoGrouping(): void;

	prepareWithInvocationTarget(target: any): any;

	redo(): void;

	/**
	 * @since 18.0
	 */
	redoActionUserInfoValueForKey(key: string): any | null;

	redoMenuTitleForUndoActionName(actionName: string): string;

	/**
	 * @since 9.0
	 */
	registerUndoWithTargetHandler(target: any, undoHandler: (p1: any) => void): void;

	registerUndoWithTargetSelectorObject(target: any, selector: string, object: any | null): void;

	removeAllActions(): void;

	removeAllActionsWithTarget(target: any): void;

	/**
	 * @since 5.0
	 */
	setActionIsDiscardable(discardable: boolean): void;

	setActionName(actionName: string): void;

	/**
	 * @since 18.0
	 */
	setActionUserInfoValueForKey(info: any | null, key: string): void;

	undo(): void;

	/**
	 * @since 18.0
	 */
	undoActionUserInfoValueForKey(key: string): any | null;

	undoMenuTitleForUndoActionName(actionName: string): string;

	undoNestedGroup(): void;
}

export namespace NSUndoManager {
	/** The initializer token objects NSUndoManager answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 3.0
 */
export var NSUndoManagerCheckpointNotification: string;

/**
 * @since 5.0
 */
export var NSUndoManagerDidCloseUndoGroupNotification: string;

/**
 * @since 3.0
 */
export var NSUndoManagerDidOpenUndoGroupNotification: string;

/**
 * @since 3.0
 */
export var NSUndoManagerDidRedoChangeNotification: string;

/**
 * @since 3.0
 */
export var NSUndoManagerDidUndoChangeNotification: string;

/**
 * @since 5.0
 */
export var NSUndoManagerGroupIsDiscardableKey: string;

/**
 * @since 3.0
 */
export var NSUndoManagerWillCloseUndoGroupNotification: string;

/**
 * @since 3.0
 */
export var NSUndoManagerWillRedoChangeNotification: string;

/**
 * @since 3.0
 */
export var NSUndoManagerWillUndoChangeNotification: string;

export const NSUnicodeStringEncoding: number;

export var NSUnionOfArraysKeyValueOperator: string;

export var NSUnionOfObjectsKeyValueOperator: string;

export var NSUnionOfSetsKeyValueOperator: string;

export function NSUnionRange(range1: NSRange, range2: NSRange): NSRange;

/**
 * @since 10.0
 */
export class NSUnit extends NSObject implements NSCopying, NSSecureCoding {

	readonly symbol: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; });

	constructor(args: interop.Args<{}, NSUnit.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSymbol(symbol: string): this;
}

export namespace NSUnit {
	/** The initializer token objects NSUnit answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; };
}

/**
 * @since 10.0
 */
export class NSUnitAcceleration extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitAcceleration; // inherited from NSDimension

	static readonly gravity: NSUnitAcceleration;

	static readonly metersPerSecondSquared: NSUnitAcceleration;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitAcceleration.Initializers>);
}

export namespace NSUnitAcceleration {
	/** The initializer token objects NSUnitAcceleration answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitAngle extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitAngle; // inherited from NSDimension

	static readonly arcMinutes: NSUnitAngle;

	static readonly arcSeconds: NSUnitAngle;

	static readonly degrees: NSUnitAngle;

	static readonly gradians: NSUnitAngle;

	static readonly radians: NSUnitAngle;

	static readonly revolutions: NSUnitAngle;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitAngle.Initializers>);
}

export namespace NSUnitAngle {
	/** The initializer token objects NSUnitAngle answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitArea extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitArea; // inherited from NSDimension

	static readonly acres: NSUnitArea;

	static readonly ares: NSUnitArea;

	static readonly hectares: NSUnitArea;

	static readonly squareCentimeters: NSUnitArea;

	static readonly squareFeet: NSUnitArea;

	static readonly squareInches: NSUnitArea;

	static readonly squareKilometers: NSUnitArea;

	static readonly squareMegameters: NSUnitArea;

	static readonly squareMeters: NSUnitArea;

	static readonly squareMicrometers: NSUnitArea;

	static readonly squareMiles: NSUnitArea;

	static readonly squareMillimeters: NSUnitArea;

	static readonly squareNanometers: NSUnitArea;

	static readonly squareYards: NSUnitArea;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitArea.Initializers>);
}

export namespace NSUnitArea {
	/** The initializer token objects NSUnitArea answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitConcentrationMass extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitConcentrationMass; // inherited from NSDimension

	static millimolesPerLiterWithGramsPerMole(gramsPerMole: number): NSUnitConcentrationMass;

	static readonly gramsPerLiter: NSUnitConcentrationMass;

	static readonly milligramsPerDeciliter: NSUnitConcentrationMass;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitConcentrationMass.Initializers>);
}

export namespace NSUnitConcentrationMass {
	/** The initializer token objects NSUnitConcentrationMass answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitConverter extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSUnitConverter.Initializers>);

	baseUnitValueFromValue(value: number): number;

	valueFromBaseUnitValue(baseUnitValue: number): number;
}

export namespace NSUnitConverter {
	/** The initializer token objects NSUnitConverter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export class NSUnitConverterLinear extends NSUnitConverter implements NSSecureCoding {

	readonly coefficient: number;

	readonly constant: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { coefficient: number; });

	constructor(o: { coefficient: number; constant: number; });

	constructor(args: interop.Args<{}, NSUnitConverterLinear.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithCoefficient(coefficient: number): this;

	initWithCoefficientConstant(coefficient: number, constant: number): this;
}

export namespace NSUnitConverterLinear {
	/** The initializer token objects NSUnitConverterLinear answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { coefficient: number; } | { coefficient: number; constant: number; };
}

/**
 * @since 10.0
 */
export class NSUnitDispersion extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitDispersion; // inherited from NSDimension

	static readonly partsPerMillion: NSUnitDispersion;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitDispersion.Initializers>);
}

export namespace NSUnitDispersion {
	/** The initializer token objects NSUnitDispersion answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitDuration extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitDuration; // inherited from NSDimension

	static readonly hours: NSUnitDuration;

	/**
	 * @since 13.0
	 */
	static readonly microseconds: NSUnitDuration;

	/**
	 * @since 13.0
	 */
	static readonly milliseconds: NSUnitDuration;

	static readonly minutes: NSUnitDuration;

	/**
	 * @since 13.0
	 */
	static readonly nanoseconds: NSUnitDuration;

	/**
	 * @since 13.0
	 */
	static readonly picoseconds: NSUnitDuration;

	static readonly seconds: NSUnitDuration;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitDuration.Initializers>);
}

export namespace NSUnitDuration {
	/** The initializer token objects NSUnitDuration answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitElectricCharge extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitElectricCharge; // inherited from NSDimension

	static readonly ampereHours: NSUnitElectricCharge;

	static readonly coulombs: NSUnitElectricCharge;

	static readonly kiloampereHours: NSUnitElectricCharge;

	static readonly megaampereHours: NSUnitElectricCharge;

	static readonly microampereHours: NSUnitElectricCharge;

	static readonly milliampereHours: NSUnitElectricCharge;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitElectricCharge.Initializers>);
}

export namespace NSUnitElectricCharge {
	/** The initializer token objects NSUnitElectricCharge answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitElectricCurrent extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitElectricCurrent; // inherited from NSDimension

	static readonly amperes: NSUnitElectricCurrent;

	static readonly kiloamperes: NSUnitElectricCurrent;

	static readonly megaamperes: NSUnitElectricCurrent;

	static readonly microamperes: NSUnitElectricCurrent;

	static readonly milliamperes: NSUnitElectricCurrent;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitElectricCurrent.Initializers>);
}

export namespace NSUnitElectricCurrent {
	/** The initializer token objects NSUnitElectricCurrent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitElectricPotentialDifference extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitElectricPotentialDifference; // inherited from NSDimension

	static readonly kilovolts: NSUnitElectricPotentialDifference;

	static readonly megavolts: NSUnitElectricPotentialDifference;

	static readonly microvolts: NSUnitElectricPotentialDifference;

	static readonly millivolts: NSUnitElectricPotentialDifference;

	static readonly volts: NSUnitElectricPotentialDifference;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitElectricPotentialDifference.Initializers>);
}

export namespace NSUnitElectricPotentialDifference {
	/** The initializer token objects NSUnitElectricPotentialDifference answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitElectricResistance extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitElectricResistance; // inherited from NSDimension

	static readonly kiloohms: NSUnitElectricResistance;

	static readonly megaohms: NSUnitElectricResistance;

	static readonly microohms: NSUnitElectricResistance;

	static readonly milliohms: NSUnitElectricResistance;

	static readonly ohms: NSUnitElectricResistance;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitElectricResistance.Initializers>);
}

export namespace NSUnitElectricResistance {
	/** The initializer token objects NSUnitElectricResistance answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitEnergy extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitEnergy; // inherited from NSDimension

	static readonly calories: NSUnitEnergy;

	static readonly joules: NSUnitEnergy;

	static readonly kilocalories: NSUnitEnergy;

	static readonly kilojoules: NSUnitEnergy;

	static readonly kilowattHours: NSUnitEnergy;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitEnergy.Initializers>);
}

export namespace NSUnitEnergy {
	/** The initializer token objects NSUnitEnergy answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitFrequency extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitFrequency; // inherited from NSDimension

	/**
	 * @since 13.0
	 */
	static readonly framesPerSecond: NSUnitFrequency;

	static readonly gigahertz: NSUnitFrequency;

	static readonly hertz: NSUnitFrequency;

	static readonly kilohertz: NSUnitFrequency;

	static readonly megahertz: NSUnitFrequency;

	static readonly microhertz: NSUnitFrequency;

	static readonly millihertz: NSUnitFrequency;

	static readonly nanohertz: NSUnitFrequency;

	static readonly terahertz: NSUnitFrequency;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitFrequency.Initializers>);
}

export namespace NSUnitFrequency {
	/** The initializer token objects NSUnitFrequency answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitFuelEfficiency extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitFuelEfficiency; // inherited from NSDimension

	static readonly litersPer100Kilometers: NSUnitFuelEfficiency;

	static readonly milesPerGallon: NSUnitFuelEfficiency;

	static readonly milesPerImperialGallon: NSUnitFuelEfficiency;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitFuelEfficiency.Initializers>);
}

export namespace NSUnitFuelEfficiency {
	/** The initializer token objects NSUnitFuelEfficiency answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitIlluminance extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitIlluminance; // inherited from NSDimension

	static readonly lux: NSUnitIlluminance;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitIlluminance.Initializers>);
}

export namespace NSUnitIlluminance {
	/** The initializer token objects NSUnitIlluminance answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 13.0
 */
export class NSUnitInformationStorage extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitInformationStorage; // inherited from NSDimension

	static readonly bits: NSUnitInformationStorage;

	static readonly bytes: NSUnitInformationStorage;

	static readonly exabits: NSUnitInformationStorage;

	static readonly exabytes: NSUnitInformationStorage;

	static readonly exbibits: NSUnitInformationStorage;

	static readonly exbibytes: NSUnitInformationStorage;

	static readonly gibibits: NSUnitInformationStorage;

	static readonly gibibytes: NSUnitInformationStorage;

	static readonly gigabits: NSUnitInformationStorage;

	static readonly gigabytes: NSUnitInformationStorage;

	static readonly kibibits: NSUnitInformationStorage;

	static readonly kibibytes: NSUnitInformationStorage;

	static readonly kilobits: NSUnitInformationStorage;

	static readonly kilobytes: NSUnitInformationStorage;

	static readonly mebibits: NSUnitInformationStorage;

	static readonly mebibytes: NSUnitInformationStorage;

	static readonly megabits: NSUnitInformationStorage;

	static readonly megabytes: NSUnitInformationStorage;

	static readonly nibbles: NSUnitInformationStorage;

	static readonly pebibits: NSUnitInformationStorage;

	static readonly pebibytes: NSUnitInformationStorage;

	static readonly petabits: NSUnitInformationStorage;

	static readonly petabytes: NSUnitInformationStorage;

	static readonly tebibits: NSUnitInformationStorage;

	static readonly tebibytes: NSUnitInformationStorage;

	static readonly terabits: NSUnitInformationStorage;

	static readonly terabytes: NSUnitInformationStorage;

	static readonly yobibits: NSUnitInformationStorage;

	static readonly yobibytes: NSUnitInformationStorage;

	static readonly yottabits: NSUnitInformationStorage;

	static readonly yottabytes: NSUnitInformationStorage;

	static readonly zebibits: NSUnitInformationStorage;

	static readonly zebibytes: NSUnitInformationStorage;

	static readonly zettabits: NSUnitInformationStorage;

	static readonly zettabytes: NSUnitInformationStorage;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitInformationStorage.Initializers>);
}

export namespace NSUnitInformationStorage {
	/** The initializer token objects NSUnitInformationStorage answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitLength extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitLength; // inherited from NSDimension

	static readonly astronomicalUnits: NSUnitLength;

	static readonly centimeters: NSUnitLength;

	static readonly decameters: NSUnitLength;

	static readonly decimeters: NSUnitLength;

	static readonly fathoms: NSUnitLength;

	static readonly feet: NSUnitLength;

	static readonly furlongs: NSUnitLength;

	static readonly hectometers: NSUnitLength;

	static readonly inches: NSUnitLength;

	static readonly kilometers: NSUnitLength;

	static readonly lightyears: NSUnitLength;

	static readonly megameters: NSUnitLength;

	static readonly meters: NSUnitLength;

	static readonly micrometers: NSUnitLength;

	static readonly miles: NSUnitLength;

	static readonly millimeters: NSUnitLength;

	static readonly nanometers: NSUnitLength;

	static readonly nauticalMiles: NSUnitLength;

	static readonly parsecs: NSUnitLength;

	static readonly picometers: NSUnitLength;

	static readonly scandinavianMiles: NSUnitLength;

	static readonly yards: NSUnitLength;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitLength.Initializers>);
}

export namespace NSUnitLength {
	/** The initializer token objects NSUnitLength answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitMass extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitMass; // inherited from NSDimension

	static readonly carats: NSUnitMass;

	static readonly centigrams: NSUnitMass;

	static readonly decigrams: NSUnitMass;

	static readonly grams: NSUnitMass;

	static readonly kilograms: NSUnitMass;

	static readonly metricTons: NSUnitMass;

	static readonly micrograms: NSUnitMass;

	static readonly milligrams: NSUnitMass;

	static readonly nanograms: NSUnitMass;

	static readonly ounces: NSUnitMass;

	static readonly ouncesTroy: NSUnitMass;

	static readonly picograms: NSUnitMass;

	static readonly poundsMass: NSUnitMass;

	static readonly shortTons: NSUnitMass;

	static readonly slugs: NSUnitMass;

	static readonly stones: NSUnitMass;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitMass.Initializers>);
}

export namespace NSUnitMass {
	/** The initializer token objects NSUnitMass answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitPower extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitPower; // inherited from NSDimension

	static readonly femtowatts: NSUnitPower;

	static readonly gigawatts: NSUnitPower;

	static readonly horsepower: NSUnitPower;

	static readonly kilowatts: NSUnitPower;

	static readonly megawatts: NSUnitPower;

	static readonly microwatts: NSUnitPower;

	static readonly milliwatts: NSUnitPower;

	static readonly nanowatts: NSUnitPower;

	static readonly picowatts: NSUnitPower;

	static readonly terawatts: NSUnitPower;

	static readonly watts: NSUnitPower;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitPower.Initializers>);
}

export namespace NSUnitPower {
	/** The initializer token objects NSUnitPower answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitPressure extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitPressure; // inherited from NSDimension

	static readonly bars: NSUnitPressure;

	static readonly gigapascals: NSUnitPressure;

	static readonly hectopascals: NSUnitPressure;

	static readonly inchesOfMercury: NSUnitPressure;

	static readonly kilopascals: NSUnitPressure;

	static readonly megapascals: NSUnitPressure;

	static readonly millibars: NSUnitPressure;

	static readonly millimetersOfMercury: NSUnitPressure;

	static readonly newtonsPerMetersSquared: NSUnitPressure;

	static readonly poundsForcePerSquareInch: NSUnitPressure;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitPressure.Initializers>);
}

export namespace NSUnitPressure {
	/** The initializer token objects NSUnitPressure answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitSpeed extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitSpeed; // inherited from NSDimension

	static readonly kilometersPerHour: NSUnitSpeed;

	static readonly knots: NSUnitSpeed;

	static readonly metersPerSecond: NSUnitSpeed;

	static readonly milesPerHour: NSUnitSpeed;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitSpeed.Initializers>);
}

export namespace NSUnitSpeed {
	/** The initializer token objects NSUnitSpeed answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitTemperature extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitTemperature; // inherited from NSDimension

	static readonly celsius: NSUnitTemperature;

	static readonly fahrenheit: NSUnitTemperature;

	static readonly kelvin: NSUnitTemperature;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitTemperature.Initializers>);
}

export namespace NSUnitTemperature {
	/** The initializer token objects NSUnitTemperature answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 10.0
 */
export class NSUnitVolume extends NSDimension implements NSSecureCoding {

	static baseUnit(): NSUnitVolume; // inherited from NSDimension

	static readonly acreFeet: NSUnitVolume;

	static readonly bushels: NSUnitVolume;

	static readonly centiliters: NSUnitVolume;

	static readonly cubicCentimeters: NSUnitVolume;

	static readonly cubicDecimeters: NSUnitVolume;

	static readonly cubicFeet: NSUnitVolume;

	static readonly cubicInches: NSUnitVolume;

	static readonly cubicKilometers: NSUnitVolume;

	static readonly cubicMeters: NSUnitVolume;

	static readonly cubicMiles: NSUnitVolume;

	static readonly cubicMillimeters: NSUnitVolume;

	static readonly cubicYards: NSUnitVolume;

	static readonly cups: NSUnitVolume;

	static readonly deciliters: NSUnitVolume;

	static readonly fluidOunces: NSUnitVolume;

	static readonly gallons: NSUnitVolume;

	static readonly imperialFluidOunces: NSUnitVolume;

	static readonly imperialGallons: NSUnitVolume;

	static readonly imperialPints: NSUnitVolume;

	static readonly imperialQuarts: NSUnitVolume;

	static readonly imperialTablespoons: NSUnitVolume;

	static readonly imperialTeaspoons: NSUnitVolume;

	static readonly kiloliters: NSUnitVolume;

	static readonly liters: NSUnitVolume;

	static readonly megaliters: NSUnitVolume;

	static readonly metricCups: NSUnitVolume;

	static readonly milliliters: NSUnitVolume;

	static readonly pints: NSUnitVolume;

	static readonly quarts: NSUnitVolume;

	static readonly tablespoons: NSUnitVolume;

	static readonly teaspoons: NSUnitVolume;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { symbol: string; }); // inherited from NSUnit

	constructor(o: { symbol: string; converter: NSUnitConverter; }); // inherited from NSDimension

	constructor(args: interop.Args<{}, NSUnitVolume.Initializers>);
}

export namespace NSUnitVolume {
	/** The initializer token objects NSUnitVolume answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { symbol: string; } | { symbol: string; converter: NSUnitConverter; };
}

/**
 * @since 8.0
 */
export class NSUserActivity extends NSObject {

	/**
	 * @since 12.0
	 */
	static deleteAllSavedUserActivitiesWithCompletionHandler(handler: () => void): void;

	/**
	 * @since 12.0
	 */
	static deleteSavedUserActivitiesWithPersistentIdentifiersCompletionHandler(persistentIdentifiers: NSArray<string> | string[], handler: () => void): void;

	readonly activityType: string;

	delegate: NSUserActivityDelegate | null;

	/**
	 * @since 9.0
	 */
	eligibleForHandoff: boolean;

	/**
	 * @since 12.0
	 */
	eligibleForPrediction: boolean;

	/**
	 * @since 9.0
	 */
	eligibleForPublicIndexing: boolean;

	/**
	 * @since 9.0
	 */
	eligibleForSearch: boolean;

	/**
	 * @since 9.0
	 */
	expirationDate: Date | null;

	/**
	 * @since 9.0
	 */
	keywords: NSSet<string>;

	needsSave: boolean;

	/**
	 * @since 12.0
	 */
	persistentIdentifier: string | null;

	/**
	 * @since 11.0
	 */
	referrerURL: NSURL | null;

	/**
	 * @since 9.0
	 */
	requiredUserInfoKeys: NSSet<string> | null;

	supportsContinuationStreams: boolean;

	title: string | null;

	userInfo: NSDictionary<any, any> | null;

	webpageURL: NSURL | null;

	constructor(); // inherited from NSObject

	constructor(o: { activityType: string; });

	constructor(args: interop.Args<{}, NSUserActivity.Initializers>);

	addUserInfoEntriesFromDictionary(otherDictionary: NSDictionary<any, any>): void;

	becomeCurrent(): void;

	getContinuationStreamsWithCompletionHandler(completionHandler: (p1: NSInputStream | null, p2: NSOutputStream | null, p3: NSError | null) => void): void;

	initWithActivityType(activityType: string): this;

	invalidate(): void;

	/**
	 * @since 9.0
	 */
	resignCurrent(): void;
}

export namespace NSUserActivity {
	/** The initializer token objects NSUserActivity answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { activityType: string; };
}

export const NSUserActivityConnectionUnavailableError: number;

/**
 * @since 8.0
 */
export interface NSUserActivityDelegate extends NSObjectProtocol {

	userActivityDidReceiveInputStreamOutputStream?(userActivity: NSUserActivity, inputStream: NSInputStream, outputStream: NSOutputStream): void;

	userActivityWasContinued?(userActivity: NSUserActivity): void;

	userActivityWillSave?(userActivity: NSUserActivity): void;
}
export var NSUserActivityDelegate: {

	prototype: NSUserActivityDelegate;
};

export const NSUserActivityErrorMaximum: number;

export const NSUserActivityErrorMinimum: number;

export const NSUserActivityHandoffFailedError: number;

export const NSUserActivityHandoffUserInfoTooLargeError: number;

export const NSUserActivityRemoteApplicationTimedOutError: number;

export var NSUserActivityTypeBrowsingWeb: string;

export const NSUserCancelledError: number;

export class NSUserDefaults extends NSObject {

	static resetStandardUserDefaults(): void;

	readonly volatileDomainNames: NSArray<string>;

	static readonly standardUserDefaults: NSUserDefaults;

	constructor(); // inherited from NSObject

	/**
	 * @since 7.0
	 */
	constructor(o: { suiteName: string | null; });

	/**
	 * @since 2.0
	 * @deprecated 7.0
	 */
	constructor(o: { user: string; });

	constructor(args: interop.Args<{}, NSUserDefaults.Initializers>);

	/**
	 * @since 4.0
	 */
	URLForKey(defaultName: string): NSURL | null;

	addSuiteNamed(suiteName: string): void;

	arrayForKey(defaultName: string): NSArray<any> | null;

	boolForKey(defaultName: string): boolean;

	dataForKey(defaultName: string): NSData | null;

	dictionaryForKey(defaultName: string): NSDictionary<string, any> | null;

	dictionaryRepresentation(): NSDictionary<string, any>;

	doubleForKey(defaultName: string): number;

	floatForKey(defaultName: string): number;

	/**
	 * @since 7.0
	 */
	initWithSuiteName(suitename: string | null): this;

	/**
	 * @since 2.0
	 * @deprecated 7.0
	 */
	initWithUser(username: string): this;

	integerForKey(defaultName: string): number;

	objectForKey(defaultName: string): any | null;

	objectIsForcedForKey(key: string): boolean;

	objectIsForcedForKeyInDomain(key: string, domain: string): boolean;

	persistentDomainForName(domainName: string): NSDictionary<string, any> | null;

	/**
	 * @since 2.0
	 * @deprecated 7.0
	 */
	persistentDomainNames(): NSArray<any>;

	registerDefaults(registrationDictionary: NSDictionary<string, any>): void;

	removeObjectForKey(defaultName: string): void;

	removePersistentDomainForName(domainName: string): void;

	removeSuiteNamed(suiteName: string): void;

	removeVolatileDomainForName(domainName: string): void;

	setBoolForKey(value: boolean, defaultName: string): void;

	setDoubleForKey(value: number, defaultName: string): void;

	setFloatForKey(value: number, defaultName: string): void;

	setIntegerForKey(value: number, defaultName: string): void;

	setObjectForKey(value: any | null, defaultName: string): void;

	setPersistentDomainForName(domain: NSDictionary<string, any>, domainName: string): void;

	/**
	 * @since 4.0
	 */
	setURLForKey(url: NSURL | null, defaultName: string): void;

	setVolatileDomainForName(domain: NSDictionary<string, any>, domainName: string): void;

	stringArrayForKey(defaultName: string): NSArray<string> | null;

	stringForKey(defaultName: string): string | null;

	synchronize(): boolean;

	volatileDomainForName(domainName: string): NSDictionary<string, any>;
}

export namespace NSUserDefaults {
	/** The initializer token objects NSUserDefaults answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { suiteName: string | null; } | { user: string; };
}

export var NSUserDefaultsDidChangeNotification: string;

/**
 * @since 9.3
 */
export var NSUserDefaultsSizeLimitExceededNotification: string;

export function NSUserName(): string;

export const NSValidationErrorMaximum: number;

export const NSValidationErrorMinimum: number;

export class NSValue extends NSObject implements NSCopying, NSSecureCoding {

	static valueWithBytesObjCType(value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSValue;

	static valueWithNonretainedObject(anObject: any | null): NSValue;

	static valueWithObjCType(value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSValue;

	static valueWithPointer(pointer: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): NSValue;

	static valueWithRange(range: NSRange): NSValue;

	readonly nonretainedObjectValue: any | null;

	readonly objCType: interop.Pointer | interop.Reference<any> | null;

	readonly pointerValue: interop.Pointer | interop.Reference<any> | null;

	readonly rangeValue: NSRange;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; objCType: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSValue.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	getValue(value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

	/**
	 * @since 11.0
	 */
	getValueSize(value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, size: number): void;

	initWithBytesObjCType(value: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, type: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): this;

	initWithCoder(coder: NSCoder): this;

	isEqualToValue(value: NSValue): boolean;
}

export namespace NSValue {
	/** The initializer token objects NSValue answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; objCType: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null; } | { coder: NSCoder; };
}

/**
 * @since 3.0
 */
export class NSValueTransformer extends NSObject {

	static allowsReverseTransformation(): boolean;

	static setValueTransformerForName(transformer: NSValueTransformer | null, name: string): void;

	static transformedValueClass(): typeof NSObject;

	static valueTransformerForName(name: string): NSValueTransformer | null;

	static valueTransformerNames(): NSArray<string>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSValueTransformer.Initializers>);

	reverseTransformedValue(value: any | null): any | null;

	transformedValue(value: any | null): any | null;
}

export namespace NSValueTransformer {
	/** The initializer token objects NSValueTransformer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export const enum NSVolumeEnumerationOptions {

	SkipHiddenVolumes = 2,

	ProduceFileReferenceURLs = 4
}

/**
 * @since 2.0
 * @deprecated 26.0
 */
export var NSWillBecomeMultiThreadedNotification: string;

export const NSWindows95OperatingSystem: number;

export const NSWindowsCP1250StringEncoding: number;

export const NSWindowsCP1251StringEncoding: number;

export const NSWindowsCP1252StringEncoding: number;

export const NSWindowsCP1253StringEncoding: number;

export const NSWindowsCP1254StringEncoding: number;

export const NSWindowsNTOperatingSystem: number;

export const NSWrapCalendarComponents: number;

export class NSXMLParser extends NSObject {

	/**
	 * @since 8.0
	 */
	allowedExternalEntityURLs: NSSet<NSURL> | null;

	readonly columnNumber: number;

	delegate: NSXMLParserDelegate | null;

	/**
	 * @since 8.0
	 */
	externalEntityResolvingPolicy: NSXMLParserExternalEntityResolvingPolicy;

	readonly lineNumber: number;

	readonly parserError: NSError | null;

	readonly publicID: string | null;

	shouldProcessNamespaces: boolean;

	shouldReportNamespacePrefixes: boolean;

	shouldResolveExternalEntities: boolean;

	readonly systemID: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { contentsOfURL: NSURL; });

	constructor(o: { data: NSData; });

	/**
	 * @since 5.0
	 */
	constructor(o: { stream: NSInputStream; });

	constructor(args: interop.Args<{}, NSXMLParser.Initializers>);

	abortParsing(): void;

	initWithContentsOfURL(url: NSURL): this;

	initWithData(data: NSData): this;

	/**
	 * @since 5.0
	 */
	initWithStream(stream: NSInputStream): this;

	parse(): boolean;
}

export namespace NSXMLParser {
	/** The initializer token objects NSXMLParser answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { contentsOfURL: NSURL; } | { data: NSData; } | { stream: NSInputStream; };
}

export interface NSXMLParserDelegate extends NSObjectProtocol {

	parserDidEndDocument?(parser: NSXMLParser): void;

	parserDidEndElementNamespaceURIQualifiedName?(parser: NSXMLParser, elementName: string, namespaceURI: string | null, qName: string | null): void;

	parserDidEndMappingPrefix?(parser: NSXMLParser, prefix: string): void;

	parserDidStartDocument?(parser: NSXMLParser): void;

	parserDidStartElementNamespaceURIQualifiedNameAttributes?(parser: NSXMLParser, elementName: string, namespaceURI: string | null, qName: string | null, attributeDict: NSDictionary<string, string>): void;

	parserDidStartMappingPrefixToURI?(parser: NSXMLParser, prefix: string, namespaceURI: string): void;

	parserFoundAttributeDeclarationWithNameForElementTypeDefaultValue?(parser: NSXMLParser, attributeName: string, elementName: string, type: string | null, defaultValue: string | null): void;

	parserFoundCDATA?(parser: NSXMLParser, CDATABlock: NSData): void;

	parserFoundCharacters?(parser: NSXMLParser, string: string): void;

	parserFoundComment?(parser: NSXMLParser, comment: string): void;

	parserFoundElementDeclarationWithNameModel?(parser: NSXMLParser, elementName: string, model: string): void;

	parserFoundExternalEntityDeclarationWithNamePublicIDSystemID?(parser: NSXMLParser, name: string, publicID: string | null, systemID: string | null): void;

	parserFoundIgnorableWhitespace?(parser: NSXMLParser, whitespaceString: string): void;

	parserFoundInternalEntityDeclarationWithNameValue?(parser: NSXMLParser, name: string, value: string | null): void;

	parserFoundNotationDeclarationWithNamePublicIDSystemID?(parser: NSXMLParser, name: string, publicID: string | null, systemID: string | null): void;

	parserFoundProcessingInstructionWithTargetData?(parser: NSXMLParser, target: string, data: string | null): void;

	parserFoundUnparsedEntityDeclarationWithNamePublicIDSystemIDNotationName?(parser: NSXMLParser, name: string, publicID: string | null, systemID: string | null, notationName: string | null): void;

	parserParseErrorOccurred?(parser: NSXMLParser, parseError: NSError): void;

	parserResolveExternalEntityNameSystemID?(parser: NSXMLParser, name: string, systemID: string | null): NSData | null;

	parserValidationErrorOccurred?(parser: NSXMLParser, validationError: NSError): void;
}
export var NSXMLParserDelegate: {

	prototype: NSXMLParserDelegate;
};

export const enum NSXMLParserError {

	InternalError = 1,

	OutOfMemoryError = 2,

	DocumentStartError = 3,

	EmptyDocumentError = 4,

	PrematureDocumentEndError = 5,

	InvalidHexCharacterRefError = 6,

	InvalidDecimalCharacterRefError = 7,

	InvalidCharacterRefError = 8,

	InvalidCharacterError = 9,

	CharacterRefAtEOFError = 10,

	CharacterRefInPrologError = 11,

	CharacterRefInEpilogError = 12,

	CharacterRefInDTDError = 13,

	EntityRefAtEOFError = 14,

	EntityRefInPrologError = 15,

	EntityRefInEpilogError = 16,

	EntityRefInDTDError = 17,

	ParsedEntityRefAtEOFError = 18,

	ParsedEntityRefInPrologError = 19,

	ParsedEntityRefInEpilogError = 20,

	ParsedEntityRefInInternalSubsetError = 21,

	EntityReferenceWithoutNameError = 22,

	EntityReferenceMissingSemiError = 23,

	ParsedEntityRefNoNameError = 24,

	ParsedEntityRefMissingSemiError = 25,

	UndeclaredEntityError = 26,

	UnparsedEntityError = 28,

	EntityIsExternalError = 29,

	EntityIsParameterError = 30,

	UnknownEncodingError = 31,

	EncodingNotSupportedError = 32,

	StringNotStartedError = 33,

	StringNotClosedError = 34,

	NamespaceDeclarationError = 35,

	EntityNotStartedError = 36,

	EntityNotFinishedError = 37,

	LessThanSymbolInAttributeError = 38,

	AttributeNotStartedError = 39,

	AttributeNotFinishedError = 40,

	AttributeHasNoValueError = 41,

	AttributeRedefinedError = 42,

	LiteralNotStartedError = 43,

	LiteralNotFinishedError = 44,

	CommentNotFinishedError = 45,

	ProcessingInstructionNotStartedError = 46,

	ProcessingInstructionNotFinishedError = 47,

	NotationNotStartedError = 48,

	NotationNotFinishedError = 49,

	AttributeListNotStartedError = 50,

	AttributeListNotFinishedError = 51,

	MixedContentDeclNotStartedError = 52,

	MixedContentDeclNotFinishedError = 53,

	ElementContentDeclNotStartedError = 54,

	ElementContentDeclNotFinishedError = 55,

	XMLDeclNotStartedError = 56,

	XMLDeclNotFinishedError = 57,

	ConditionalSectionNotStartedError = 58,

	ConditionalSectionNotFinishedError = 59,

	ExternalSubsetNotFinishedError = 60,

	DOCTYPEDeclNotFinishedError = 61,

	MisplacedCDATAEndStringError = 62,

	CDATANotFinishedError = 63,

	MisplacedXMLDeclarationError = 64,

	SpaceRequiredError = 65,

	SeparatorRequiredError = 66,

	NMTOKENRequiredError = 67,

	NAMERequiredError = 68,

	PCDATARequiredError = 69,

	URIRequiredError = 70,

	PublicIdentifierRequiredError = 71,

	LTRequiredError = 72,

	GTRequiredError = 73,

	LTSlashRequiredError = 74,

	EqualExpectedError = 75,

	TagNameMismatchError = 76,

	UnfinishedTagError = 77,

	StandaloneValueError = 78,

	InvalidEncodingNameError = 79,

	CommentContainsDoubleHyphenError = 80,

	InvalidEncodingError = 81,

	ExternalStandaloneEntityError = 82,

	InvalidConditionalSectionError = 83,

	EntityValueRequiredError = 84,

	NotWellBalancedError = 85,

	ExtraContentError = 86,

	InvalidCharacterInEntityError = 87,

	ParsedEntityRefInInternalError = 88,

	EntityRefLoopError = 89,

	EntityBoundaryError = 90,

	InvalidURIError = 91,

	URIFragmentError = 92,

	NoDTDError = 94,

	DelegateAbortedParseError = 512
}

/**
 * @since 2.0
 */
export var NSXMLParserErrorDomain: string;

export const enum NSXMLParserExternalEntityResolvingPolicy {

	ResolveExternalEntitiesNever = 0,

	ResolveExternalEntitiesNoNetwork = 1,

	ResolveExternalEntitiesSameOriginOnly = 2,

	ResolveExternalEntitiesAlways = 3
}

/**
 * @since 6.0
 */
export class NSXPCCoder extends NSCoder {

	/**
	 * @since 10.0
	 */
	readonly connection: NSXPCConnection | null;

	userInfo: NSObjectProtocol | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSXPCCoder.Initializers>);

	/**
	 * @since 7.0
	 */
	decodeXPCObjectOfTypeForKey(type: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, key: string): NSObject & OS_xpc_object | null;

	encodeXPCObjectForKey(xpcObject: NSObject & OS_xpc_object, key: string): void;
}

export namespace NSXPCCoder {
	/** The initializer token objects NSXPCCoder answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 6.0
 */
export class NSXPCConnection extends NSObject implements NSXPCProxyCreating {

	/**
	 * @since 6.0
	 */
	static currentConnection(): NSXPCConnection | null;

	readonly auditSessionIdentifier: number;

	readonly effectiveGroupIdentifier: number;

	readonly effectiveUserIdentifier: number;

	readonly endpoint: NSXPCListenerEndpoint;

	exportedInterface: NSXPCInterface | null;

	exportedObject: any | null;

	interruptionHandler: () => void | null;

	invalidationHandler: () => void | null;

	readonly processIdentifier: number;

	remoteObjectInterface: NSXPCInterface | null;

	readonly remoteObjectProxy: any;

	readonly serviceName: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { listenerEndpoint: NSXPCListenerEndpoint; });

	constructor(args: interop.Args<{}, NSXPCConnection.Initializers>);

	/**
	 * @since 14.0
	 */
	activate(): void;

	initWithListenerEndpoint(endpoint: NSXPCListenerEndpoint): this;

	invalidate(): void;

	remoteObjectProxyWithErrorHandler(handler: (p1: NSError) => void): any;

	resume(): void;

	/**
	 * @since 13.0
	 */
	scheduleSendBarrierBlock(block: () => void): void;

	suspend(): void;

	/**
	 * @since 9.0
	 */
	synchronousRemoteObjectProxyWithErrorHandler(handler: (p1: NSError) => void): any;
}

export namespace NSXPCConnection {
	/** The initializer token objects NSXPCConnection answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { listenerEndpoint: NSXPCListenerEndpoint; };
}

export const NSXPCConnectionCodeSigningRequirementFailure: number;

export const NSXPCConnectionErrorMaximum: number;

export const NSXPCConnectionErrorMinimum: number;

export const NSXPCConnectionInterrupted: number;

export const NSXPCConnectionInvalid: number;

/**
 * @since 6.0
 */
export const enum NSXPCConnectionOptions {

	Privileged = 4096
}

export const NSXPCConnectionReplyInvalid: number;

/**
 * @since 6.0
 */
export class NSXPCInterface extends NSObject {

	static interfaceWithProtocol(protocol: any /* Protocol */): NSXPCInterface;

	protocol: any /* Protocol */;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSXPCInterface.Initializers>);

	/**
	 * @since 13.0
	 */
	XPCTypeForSelectorArgumentIndexOfReply(sel: string, arg: number, ofReply: boolean): interop.Pointer | interop.Reference<any> | null;

	classesForSelectorArgumentIndexOfReply(sel: string, arg: number, ofReply: boolean): NSSet<typeof NSObject>;

	interfaceForSelectorArgumentIndexOfReply(sel: string, arg: number, ofReply: boolean): NSXPCInterface | null;

	setClassesForSelectorArgumentIndexOfReply(classes: NSSet<typeof NSObject>, sel: string, arg: number, ofReply: boolean): void;

	setInterfaceForSelectorArgumentIndexOfReply(ifc: NSXPCInterface, sel: string, arg: number, ofReply: boolean): void;

	/**
	 * @since 13.0
	 */
	setXPCTypeForSelectorArgumentIndexOfReply(type: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, sel: string, arg: number, ofReply: boolean): void;
}

export namespace NSXPCInterface {
	/** The initializer token objects NSXPCInterface answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 6.0
 */
export class NSXPCListener extends NSObject {

	static anonymousListener(): NSXPCListener;

	static serviceListener(): NSXPCListener;

	delegate: NSXPCListenerDelegate | null;

	readonly endpoint: NSXPCListenerEndpoint;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, NSXPCListener.Initializers>);

	/**
	 * @since 14.0
	 */
	activate(): void;

	invalidate(): void;

	resume(): void;

	suspend(): void;
}

export namespace NSXPCListener {
	/** The initializer token objects NSXPCListener answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface NSXPCListenerDelegate extends NSObjectProtocol {

	listenerShouldAcceptNewConnection?(listener: NSXPCListener, newConnection: NSXPCConnection): boolean;
}
export var NSXPCListenerDelegate: {

	prototype: NSXPCListenerDelegate;
};

/**
 * @since 6.0
 */
export class NSXPCListenerEndpoint extends NSObject implements NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, NSXPCListenerEndpoint.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace NSXPCListenerEndpoint {
	/** The initializer token objects NSXPCListenerEndpoint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface NSXPCProxyCreating {

	remoteObjectProxy: any;

	remoteObjectProxyWithErrorHandler(handler: (p1: NSError) => void): any;

	/**
	 * @since 9.0
	 */
	synchronousRemoteObjectProxyWithErrorHandler?(handler: (p1: NSError) => void): any;
}
export var NSXPCProxyCreating: {

	prototype: NSXPCProxyCreating;
};

export function NSZoneCalloc(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, numElems: number, byteSize: number): interop.Pointer | interop.Reference<any> | null;

export function NSZoneFree(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): void;

export function NSZoneFromPointer(ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView): interop.Pointer | interop.Reference<any> | null;

export function NSZoneMalloc(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): interop.Pointer | interop.Reference<any> | null;

export function NSZoneName(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): string;

export function NSZoneRealloc(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, ptr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, size: number): interop.Pointer | interop.Reference<any> | null;

export const NS_BigEndian: number;

export const NS_LittleEndian: number;

export const NS_UnknownByteOrder: number;

export interface _expressionFlags {
	_evaluationBlocked: number;
	_usesKVC: number;
	_validatedExpression: number;
	_validatedKeys: number;
	_reservedExpressionFlags: number;
}
export var _expressionFlags: interop.StructType<_expressionFlags>;

export interface _predicateFlags {
	_evaluationBlocked: number;
	_reservedPredicateFlags: number;
}
export var _predicateFlags: interop.StructType<_predicateFlags>;
}

declare module "ns:native/ios/ObjectiveC" {
import type * as interop from "ns:interop";
import { NSArray, NSCoder, NSDictionary, NSError, NSFileManager, NSIndexSet, NSKeyValueChange, NSKeyValueObservingOptions, NSKeyValueSetMutationKind, NSKeyValueSharedObserversSnapshot, NSKeyedArchiver, NSMutableArray, NSMutableOrderedSet, NSMutableSet, NSSet, NSThread } from "ns:native/ios/Foundation";

export interface NSObject {

	/**
	 * @since 4.0
	 */
	readonly autoContentAccessingProxy: any;

	readonly classForCoder: typeof NSObject;

	readonly classForKeyedArchiver: typeof NSObject | null;

	observationInfo: interop.Pointer | interop.Reference<any> | null;

	addObserverForKeyPathOptionsContext(observer: NSObject, keyPath: string, options: NSKeyValueObservingOptions, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

	attemptRecoveryFromErrorOptionIndex(error: NSError, recoveryOptionIndex: number): boolean;

	attemptRecoveryFromErrorOptionIndexDelegateDidRecoverSelectorContextInfo(error: NSError, recoveryOptionIndex: number, delegate: any | null, didRecoverSelector: string | null, contextInfo: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

	awakeAfterUsingCoder(coder: NSCoder): any | null;

	dictionaryWithValuesForKeys(keys: NSArray<string> | string[]): NSDictionary<string, any>;

	didChangeValueForKey(key: string): void;

	didChangeValueForKeyWithSetMutationUsingObjects(key: string, mutationKind: NSKeyValueSetMutationKind, objects: NSSet<any>): void;

	didChangeValuesAtIndexesForKey(changeKind: NSKeyValueChange, indexes: NSIndexSet, key: string): void;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	fileManagerShouldProceedAfterError(fm: NSFileManager, errorInfo: NSDictionary<any, any>): boolean;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	fileManagerWillProcessPath(fm: NSFileManager, path: string): void;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	handleQueryWithUnboundKey(key: string): any | null;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	handleTakeValueForUnboundKey(value: any | null, key: string): void;

	mutableArrayValueForKey(key: string): NSMutableArray<any>;

	mutableArrayValueForKeyPath(keyPath: string): NSMutableArray<any>;

	/**
	 * @since 5.0
	 */
	mutableOrderedSetValueForKey(key: string): NSMutableOrderedSet<any>;

	/**
	 * @since 5.0
	 */
	mutableOrderedSetValueForKeyPath(keyPath: string): NSMutableOrderedSet<any>;

	mutableSetValueForKey(key: string): NSMutableSet<any>;

	mutableSetValueForKeyPath(keyPath: string): NSMutableSet<any>;

	observeValueForKeyPathOfObjectChangeContext(keyPath: string | null, object: any | null, change: NSDictionary<string, any> | null, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

	/**
	 * @since 2.0
	 */
	performSelectorInBackgroundWithObject(aSelector: string, arg: any | null): void;

	performSelectorOnMainThreadWithObjectWaitUntilDone(aSelector: string, arg: any | null, wait: boolean): void;

	performSelectorOnMainThreadWithObjectWaitUntilDoneModes(aSelector: string, arg: any | null, wait: boolean, array: NSArray<string> | string[] | null): void;

	/**
	 * @since 2.0
	 */
	performSelectorOnThreadWithObjectWaitUntilDone(aSelector: string, thr: NSThread, arg: any | null, wait: boolean): void;

	/**
	 * @since 2.0
	 */
	performSelectorOnThreadWithObjectWaitUntilDoneModes(aSelector: string, thr: NSThread, arg: any | null, wait: boolean, array: NSArray<string> | string[] | null): void;

	performSelectorWithObjectAfterDelay(aSelector: string, anArgument: any | null, delay: number): void;

	performSelectorWithObjectAfterDelayInModes(aSelector: string, anArgument: any | null, delay: number, modes: NSArray<string> | string[]): void;

	removeObserverForKeyPath(observer: NSObject, keyPath: string): void;

	/**
	 * @since 5.0
	 */
	removeObserverForKeyPathContext(observer: NSObject, keyPath: string, context: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): void;

	replacementObjectForCoder(coder: NSCoder): any | null;

	replacementObjectForKeyedArchiver(archiver: NSKeyedArchiver): any | null;

	setNilValueForKey(key: string): void;

	/**
	 * @since 18.0
	 */
	setSharedObservers(sharedObservers: NSKeyValueSharedObserversSnapshot | null): void;

	setValueForKey(value: any | null, key: string): void;

	setValueForKeyPath(value: any | null, keyPath: string): void;

	setValueForUndefinedKey(value: any | null, key: string): void;

	setValuesForKeysWithDictionary(keyedValues: NSDictionary<string, any>): void;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	storedValueForKey(key: string): any | null;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	takeStoredValueForKey(value: any | null, key: string): void;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	takeValueForKey(value: any | null, key: string): void;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	takeValueForKeyPath(value: any | null, keyPath: string): void;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	takeValuesFromDictionary(properties: NSDictionary<any, any>): void;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	unableToSetNilForKey(key: string): void;

	validateValueForKeyError(ioValue: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView, inKey: string, error?: interop.Reference<NSError>): boolean;

	validateValueForKeyPathError(ioValue: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView, inKeyPath: string, error?: interop.Reference<NSError>): boolean;

	valueForKey(key: string): any | null;

	valueForKeyPath(keyPath: string): any | null;

	valueForUndefinedKey(key: string): any | null;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	valuesForKeys(keys: NSArray<any> | any[]): NSDictionary<any, any>;

	willChangeValueForKey(key: string): void;

	willChangeValueForKeyWithSetMutationUsingObjects(key: string, mutationKind: NSKeyValueSetMutationKind, objects: NSSet<any>): void;

	willChangeValuesAtIndexesForKey(changeKind: NSKeyValueChange, indexes: NSIndexSet, key: string): void;
}

export namespace NSObject {

	function automaticallyNotifiesObserversForKey(key: string): boolean;

	function cancelPreviousPerformRequestsWithTarget(aTarget: any): void;

	function cancelPreviousPerformRequestsWithTargetSelectorObject(aTarget: any, aSelector: string, anArgument: any | null): void;

	function classFallbacksForKeyedArchiver(): NSArray<string>;

	function classForKeyedUnarchiver(): typeof NSObject;

	/**
	 * @since 2.0
	 */
	function keyPathsForValuesAffectingValueForKey(key: string): NSSet<string>;

	function setVersion(aVersion: number): void;

	/**
	 * @since 2.0
	 * @deprecated 2.0
	 */
	function useStoredAccessor(): boolean;

	function version(): number;

	const accessInstanceVariablesDirectly: boolean;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/Foundation": typeof import("ns:native/ios/Foundation");
	}
}

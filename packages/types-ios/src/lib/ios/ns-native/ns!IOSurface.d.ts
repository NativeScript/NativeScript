/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/IOSurface" {
import type * as interop from "ns:interop";
import { NSCoder, NSDictionary, NSSecureCoding } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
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
 * @since 11.0
 */
export class IOSurface extends NSObject implements NSSecureCoding {

	readonly allocationSize: number;

	readonly allowsPixelSizeCasting: boolean;

	readonly baseAddress: interop.Pointer | interop.Reference<any> | null;

	readonly bytesPerElement: number;

	readonly bytesPerRow: number;

	readonly elementHeight: number;

	readonly elementWidth: number;

	readonly height: number;

	readonly inUse: boolean;

	readonly localUseCount: number;

	readonly pixelFormat: number;

	readonly planeCount: number;

	readonly seed: number;

	/**
	 * @since 18.0
	 */
	readonly surfaceID: number;

	readonly width: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { properties: NSDictionary<string, any>; });

	constructor(args: interop.Args<{}, IOSurface.Initializers>);

	allAttachments(): NSDictionary<string, any> | null;

	attachmentForKey(key: string): any | null;

	baseAddressOfPlaneAtIndex(planeIndex: number): interop.Pointer | interop.Reference<any> | null;

	bytesPerElementOfPlaneAtIndex(planeIndex: number): number;

	bytesPerRowOfPlaneAtIndex(planeIndex: number): number;

	decrementUseCount(): void;

	elementHeightOfPlaneAtIndex(planeIndex: number): number;

	elementWidthOfPlaneAtIndex(planeIndex: number): number;

	encodeWithCoder(coder: NSCoder): void;

	heightOfPlaneAtIndex(planeIndex: number): number;

	incrementUseCount(): void;

	initWithCoder(coder: NSCoder): this;

	initWithProperties(properties: NSDictionary<string, any>): this;

	lockWithOptionsSeed(options: IOSurfaceLockOptions, seed: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

	removeAllAttachments(): void;

	removeAttachmentForKey(key: string): void;

	setAllAttachments(dict: NSDictionary<string, any>): void;

	setAttachmentForKey(anObject: any, key: string): void;

	/**
	 * @since 11.0
	 */
	setPurgeableOldState(newState: IOSurfacePurgeabilityState, oldState: interop.Pointer | interop.Reference<IOSurfacePurgeabilityState> | ArrayBufferLike | ArrayBufferView | null): number;

	unlockWithOptionsSeed(options: IOSurfaceLockOptions, seed: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

	widthOfPlaneAtIndex(planeIndex: number): number;
}

export namespace IOSurface {
	/** The initializer token objects IOSurface answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { properties: NSDictionary<string, any>; };
}

/**
 * @since 11.0
 */
export function IOSurfaceAlignProperty(property: string, value: number): number;

/**
 * @since 11.0
 */
export function IOSurfaceAllowsPixelSizeCasting(buffer: IOSurface): boolean;

export const enum IOSurfaceComponentName {

	kIOSurfaceComponentNameUnknown = 0,

	kIOSurfaceComponentNameAlpha = 1,

	kIOSurfaceComponentNameRed = 2,

	kIOSurfaceComponentNameGreen = 3,

	kIOSurfaceComponentNameBlue = 4,

	kIOSurfaceComponentNameLuma = 5,

	kIOSurfaceComponentNameChromaRed = 6,

	kIOSurfaceComponentNameChromaBlue = 7
}

export const enum IOSurfaceComponentRange {

	kIOSurfaceComponentRangeUnknown = 0,

	kIOSurfaceComponentRangeFullRange = 1,

	kIOSurfaceComponentRangeVideoRange = 2,

	kIOSurfaceComponentRangeWideRange = 3
}

export const enum IOSurfaceComponentType {

	kIOSurfaceComponentTypeUnknown = 0,

	kIOSurfaceComponentTypeUnsignedInteger = 1,

	kIOSurfaceComponentTypeSignedInteger = 2,

	kIOSurfaceComponentTypeFloat = 3,

	kIOSurfaceComponentTypeSignedNormalized = 4
}

/**
 * @since 11.0
 */
export function IOSurfaceCopyAllValues(buffer: IOSurface): NSDictionary<any, any> | null;

/**
 * @since 11.0
 */
export function IOSurfaceCopyValue(buffer: IOSurface, key: string): any | null;

/**
 * @since 11.0
 */
export function IOSurfaceCreate(properties: NSDictionary<any, any>): IOSurface | null;

/**
 * @since 11.0
 */
export function IOSurfaceCreateMachPort(buffer: IOSurface): number;

/**
 * @since 11.0
 */
export function IOSurfaceDecrementUseCount(buffer: IOSurface): void;

/**
 * @since 11.0
 */
export function IOSurfaceGetAllocSize(buffer: IOSurface): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetBaseAddress(buffer: IOSurface): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 11.0
 */
export function IOSurfaceGetBaseAddressOfPlane(buffer: IOSurface, planeIndex: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 11.0
 */
export function IOSurfaceGetBitDepthOfComponentOfPlane(buffer: IOSurface, planeIndex: number, componentIndex: number): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetBitOffsetOfComponentOfPlane(buffer: IOSurface, planeIndex: number, componentIndex: number): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetBytesPerElement(buffer: IOSurface): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetBytesPerElementOfPlane(buffer: IOSurface, planeIndex: number): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetBytesPerRow(buffer: IOSurface): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetBytesPerRowOfPlane(buffer: IOSurface, planeIndex: number): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetElementHeight(buffer: IOSurface): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetElementHeightOfPlane(buffer: IOSurface, planeIndex: number): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetElementWidth(buffer: IOSurface): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetElementWidthOfPlane(buffer: IOSurface, planeIndex: number): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetHeight(buffer: IOSurface): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetHeightOfPlane(buffer: IOSurface, planeIndex: number): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetID(buffer: IOSurface): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetNameOfComponentOfPlane(buffer: IOSurface, planeIndex: number, componentIndex: number): IOSurfaceComponentName;

/**
 * @since 11.0
 */
export function IOSurfaceGetNumberOfComponentsOfPlane(buffer: IOSurface, planeIndex: number): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetPixelFormat(buffer: IOSurface): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetPlaneCount(buffer: IOSurface): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetPropertyAlignment(property: string): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetPropertyMaximum(property: string): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetRangeOfComponentOfPlane(buffer: IOSurface, planeIndex: number, componentIndex: number): IOSurfaceComponentRange;

/**
 * @since 11.0
 */
export function IOSurfaceGetSeed(buffer: IOSurface): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetSubsampling(buffer: IOSurface): IOSurfaceSubsampling;

/**
 * @since 11.0
 */
export function IOSurfaceGetTypeID(): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetTypeOfComponentOfPlane(buffer: IOSurface, planeIndex: number, componentIndex: number): IOSurfaceComponentType;

/**
 * @since 11.0
 */
export function IOSurfaceGetUseCount(buffer: IOSurface): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetWidth(buffer: IOSurface): number;

/**
 * @since 11.0
 */
export function IOSurfaceGetWidthOfPlane(buffer: IOSurface, planeIndex: number): number;

/**
 * @since 11.0
 */
export function IOSurfaceIncrementUseCount(buffer: IOSurface): void;

/**
 * @since 11.0
 */
export function IOSurfaceIsInUse(buffer: IOSurface): boolean;

/**
 * @since 11.0
 */
export function IOSurfaceLock(buffer: IOSurface, options: IOSurfaceLockOptions, seed: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

export const enum IOSurfaceLockOptions {

	kIOSurfaceLockReadOnly = 1,

	kIOSurfaceLockAvoidSync = 2
}

/**
 * @since 11.0
 */
export function IOSurfaceLookup(csid: number): IOSurface | null;

/**
 * @since 11.0
 */
export function IOSurfaceLookupFromMachPort(port: number): IOSurface | null;

export const enum IOSurfaceMemoryLedgerFlags {

	kIOSurfaceMemoryLedgerFlagNoFootprint = 1
}

export const enum IOSurfaceMemoryLedgerTags {

	kIOSurfaceMemoryLedgerTagDefault = 1,

	kIOSurfaceMemoryLedgerTagNetwork = 2,

	kIOSurfaceMemoryLedgerTagMedia = 3,

	kIOSurfaceMemoryLedgerTagGraphics = 4,

	kIOSurfaceMemoryLedgerTagNeural = 5
}

/**
 * @since 11.0
 * @deprecated 12.0
 */
export var IOSurfacePropertyAllocSizeKey: string;

/**
 * @since 12.0
 */
export var IOSurfacePropertyKeyAllocSize: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyBytesPerElement: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyBytesPerRow: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyCacheMode: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyElementHeight: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyElementWidth: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyHeight: string;

/**
 * @since 16.0
 */
export var IOSurfacePropertyKeyName: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyOffset: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyPixelFormat: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyPixelSizeCastingAllowed: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyPlaneBase: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyPlaneBytesPerElement: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyPlaneBytesPerRow: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyPlaneElementHeight: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyPlaneElementWidth: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyPlaneHeight: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyPlaneInfo: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyPlaneOffset: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyPlaneSize: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyPlaneWidth: string;

/**
 * @since 11.0
 */
export var IOSurfacePropertyKeyWidth: string;

export const enum IOSurfacePurgeabilityState {

	kIOSurfacePurgeableNonVolatile = 0,

	kIOSurfacePurgeableVolatile = 1,

	kIOSurfacePurgeableEmpty = 2,

	kIOSurfacePurgeableKeepCurrent = 3
}

/**
 * @since 11.0
 */
export function IOSurfaceRemoveAllValues(buffer: IOSurface): void;

/**
 * @since 11.0
 */
export function IOSurfaceRemoveValue(buffer: IOSurface, key: string): void;

/**
 * @since 17.4
 */
export function IOSurfaceSetOwnershipIdentity(buffer: IOSurface, task_id_token: number, newLedgerTag: number, newLedgerOptions: number): number;

/**
 * @since 11.0
 */
export function IOSurfaceSetPurgeable(buffer: IOSurface, newState: number, oldState: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 11.0
 */
export function IOSurfaceSetValue(buffer: IOSurface, key: string, value: any): void;

/**
 * @since 11.0
 */
export function IOSurfaceSetValues(buffer: IOSurface, keysAndValues: NSDictionary<any, any>): void;

export const enum IOSurfaceSubsampling {

	kIOSurfaceSubsamplingUnknown = 0,

	kIOSurfaceSubsamplingNone = 1,

	kIOSurfaceSubsampling422 = 2,

	kIOSurfaceSubsampling420 = 3,

	kIOSurfaceSubsampling411 = 4
}

/**
 * @since 11.0
 */
export function IOSurfaceUnlock(buffer: IOSurface, options: IOSurfaceLockOptions, seed: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 11.0
 */
export var kIOSurfaceAllocSize: string;

/**
 * @since 11.0
 */
export var kIOSurfaceBytesPerElement: string;

/**
 * @since 11.0
 */
export var kIOSurfaceBytesPerRow: string;

/**
 * @since 11.0
 */
export var kIOSurfaceCacheMode: string;

/**
 * @since 11.0
 */
export var kIOSurfaceColorSpace: string;

/**
 * @since 18.0
 */
export var kIOSurfaceContentHeadroom: string;

export const kIOSurfaceCopybackCache: number;

export const kIOSurfaceCopybackInnerCache: number;

export const kIOSurfaceDefaultCache: number;

/**
 * @since 11.0
 */
export var kIOSurfaceElementHeight: string;

/**
 * @since 11.0
 */
export var kIOSurfaceElementWidth: string;

/**
 * @since 11.0
 */
export var kIOSurfaceHeight: string;

/**
 * @since 11.0
 */
export var kIOSurfaceICCProfile: string;

export const kIOSurfaceInhibitCache: number;

/**
 * @since 11.0
 * @deprecated 11.0
 */
export var kIOSurfaceIsGlobal: string;

export const kIOSurfaceMapCacheShift: number;

export const kIOSurfaceMapCopybackCache: number;

export const kIOSurfaceMapCopybackInnerCache: number;

export const kIOSurfaceMapDefaultCache: number;

export const kIOSurfaceMapInhibitCache: number;

export const kIOSurfaceMapWriteCombineCache: number;

export const kIOSurfaceMapWriteThruCache: number;

/**
 * @since 14.0
 */
export var kIOSurfaceName: string;

/**
 * @since 11.0
 */
export var kIOSurfaceOffset: string;

/**
 * @since 11.0
 */
export var kIOSurfacePixelFormat: string;

/**
 * @since 11.0
 */
export var kIOSurfacePixelSizeCastingAllowed: string;

/**
 * @since 11.0
 */
export var kIOSurfacePlaneBase: string;

/**
 * @since 11.0
 */
export var kIOSurfacePlaneBitsPerElement: string;

/**
 * @since 11.0
 */
export var kIOSurfacePlaneBytesPerElement: string;

/**
 * @since 11.0
 */
export var kIOSurfacePlaneBytesPerRow: string;

/**
 * @since 11.0
 */
export var kIOSurfacePlaneComponentBitDepths: string;

/**
 * @since 11.0
 */
export var kIOSurfacePlaneComponentBitOffsets: string;

/**
 * @since 11.0
 */
export var kIOSurfacePlaneComponentNames: string;

/**
 * @since 11.0
 */
export var kIOSurfacePlaneComponentRanges: string;

/**
 * @since 11.0
 */
export var kIOSurfacePlaneComponentTypes: string;

/**
 * @since 11.0
 */
export var kIOSurfacePlaneElementHeight: string;

/**
 * @since 11.0
 */
export var kIOSurfacePlaneElementWidth: string;

/**
 * @since 11.0
 */
export var kIOSurfacePlaneHeight: string;

/**
 * @since 11.0
 */
export var kIOSurfacePlaneInfo: string;

/**
 * @since 11.0
 */
export var kIOSurfacePlaneOffset: string;

/**
 * @since 11.0
 */
export var kIOSurfacePlaneSize: string;

/**
 * @since 11.0
 */
export var kIOSurfacePlaneWidth: string;

/**
 * @since 11.0
 */
export var kIOSurfaceSubsampling: string;

/**
 * @since 11.0
 */
export var kIOSurfaceWidth: string;

export const kIOSurfaceWriteCombineCache: number;

export const kIOSurfaceWriteThruCache: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/IOSurface": typeof import("ns:native/ios/IOSurface");
	}
}

/// <reference path="./ns!CoreGraphics.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!simd.d.ts" />
declare module "ns:native/ios/ModelIO" {
import type * as interop from "ns:interop";
import { NSArray, NSBundle, NSCopying, NSData, NSError, NSFastEnumeration, NSMutableArray, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { simd_double4x4, simd_float4x4, simd_quatd, simd_quatf } from "ns:native/ios/simd";
export * from "ns:native/ios/CoreGraphics";
export * from "ns:native/ios/Foundation";
export * from "ns:native/ios/simd";
export { __tg_promote } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction2 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction3 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction4 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction5 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction6 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction7 } from "ns:native/ios/_DarwinFoundation2";
export { __tg_promoteFunction8 } from "ns:native/ios/_DarwinFoundation2";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { posix_memalign } from "ns:native/ios/_Builtin_intrinsics";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

/**
 * @since 11.0
 */
export class MDLAnimatedMatrix4x4 extends MDLAnimatedValue {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLAnimatedMatrix4x4.Initializers>);

	double4x4AtTime(time: number): simd_double4x4;

	float4x4AtTime(time: number): simd_float4x4;

	getDouble4x4ArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<simd_double4x4> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	getFloat4x4ArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<simd_float4x4> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	resetWithDouble4x4ArrayAtTimesCount(valuesArray: interop.Pointer | interop.Reference<simd_double4x4> | ArrayBufferLike | ArrayBufferView, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number): void;

	resetWithFloat4x4ArrayAtTimesCount(valuesArray: interop.Pointer | interop.Reference<simd_float4x4> | ArrayBufferLike | ArrayBufferView, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number): void;

	setDouble4x4AtTime(value: simd_double4x4, time: number): void;

	setFloat4x4AtTime(value: simd_float4x4, time: number): void;
}

export namespace MDLAnimatedMatrix4x4 {
	/** The initializer token objects MDLAnimatedMatrix4x4 answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 12.0
 */
export class MDLAnimatedQuaternion extends MDLAnimatedValue {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLAnimatedQuaternion.Initializers>);

	doubleQuaternionAtTime(time: number): simd_quatd;

	floatQuaternionAtTime(time: number): simd_quatf;

	getDoubleQuaternionArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<simd_quatd> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	getFloatQuaternionArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<simd_quatf> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	resetWithDoubleQuaternionArrayAtTimesCount(valuesArray: interop.Pointer | interop.Reference<simd_quatd> | ArrayBufferLike | ArrayBufferView, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number): void;

	resetWithFloatQuaternionArrayAtTimesCount(valuesArray: interop.Pointer | interop.Reference<simd_quatf> | ArrayBufferLike | ArrayBufferView, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number): void;

	setDoubleQuaternionAtTime(value: simd_quatd, time: number): void;

	setFloatQuaternionAtTime(value: simd_quatf, time: number): void;
}

export namespace MDLAnimatedQuaternion {
	/** The initializer token objects MDLAnimatedQuaternion answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MDLAnimatedQuaternionArray extends MDLAnimatedValue {

	readonly elementCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { elementCount: number; });

	constructor(args: interop.Args<{}, MDLAnimatedQuaternionArray.Initializers>);

	getDoubleQuaternionArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<simd_quatd> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	getDoubleQuaternionArrayMaxCountAtTime(array: interop.Pointer | interop.Reference<simd_quatd> | ArrayBufferLike | ArrayBufferView, maxCount: number, time: number): number;

	getFloatQuaternionArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<simd_quatf> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	getFloatQuaternionArrayMaxCountAtTime(array: interop.Pointer | interop.Reference<simd_quatf> | ArrayBufferLike | ArrayBufferView, maxCount: number, time: number): number;

	initWithElementCount(arrayElementCount: number): this;

	resetWithDoubleQuaternionArrayCountAtTimesCount(valuesArray: interop.Pointer | interop.Reference<simd_quatd> | ArrayBufferLike | ArrayBufferView, valuesCount: number, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, timesCount: number): void;

	resetWithFloatQuaternionArrayCountAtTimesCount(valuesArray: interop.Pointer | interop.Reference<simd_quatf> | ArrayBufferLike | ArrayBufferView, valuesCount: number, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, timesCount: number): void;

	setDoubleQuaternionArrayCountAtTime(array: interop.Pointer | interop.Reference<simd_quatd> | ArrayBufferLike | ArrayBufferView, count: number, time: number): void;

	setFloatQuaternionArrayCountAtTime(array: interop.Pointer | interop.Reference<simd_quatf> | ArrayBufferLike | ArrayBufferView, count: number, time: number): void;
}

export namespace MDLAnimatedQuaternionArray {
	/** The initializer token objects MDLAnimatedQuaternionArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { elementCount: number; };
}

/**
 * @since 11.0
 */
export class MDLAnimatedScalar extends MDLAnimatedValue {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLAnimatedScalar.Initializers>);

	doubleAtTime(time: number): number;

	floatAtTime(time: number): number;

	getDoubleArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	getFloatArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	resetWithDoubleArrayAtTimesCount(valuesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number): void;

	resetWithFloatArrayAtTimesCount(valuesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number): void;

	setDoubleAtTime(value: number, time: number): void;

	setFloatAtTime(value: number, time: number): void;
}

export namespace MDLAnimatedScalar {
	/** The initializer token objects MDLAnimatedScalar answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MDLAnimatedScalarArray extends MDLAnimatedValue {

	readonly elementCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { elementCount: number; });

	constructor(args: interop.Args<{}, MDLAnimatedScalarArray.Initializers>);

	getDoubleArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	getDoubleArrayMaxCountAtTime(array: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, maxCount: number, time: number): number;

	getFloatArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	getFloatArrayMaxCountAtTime(array: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, maxCount: number, time: number): number;

	initWithElementCount(arrayElementCount: number): this;

	resetWithDoubleArrayCountAtTimesCount(valuesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, valuesCount: number, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, timesCount: number): void;

	resetWithFloatArrayCountAtTimesCount(valuesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, valuesCount: number, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, timesCount: number): void;

	setDoubleArrayCountAtTime(array: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number, time: number): void;

	setFloatArrayCountAtTime(array: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number, time: number): void;
}

export namespace MDLAnimatedScalarArray {
	/** The initializer token objects MDLAnimatedScalarArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { elementCount: number; };
}

/**
 * @since 11.0
 */
export class MDLAnimatedValue extends NSObject implements NSCopying {

	interpolation: MDLAnimatedValueInterpolation;

	readonly keyTimes: NSArray<number>;

	readonly maximumTime: number;

	readonly minimumTime: number;

	readonly precision: MDLDataPrecision;

	readonly timeSampleCount: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLAnimatedValue.Initializers>);

	clear(): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	getTimesMaxCount(timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	isAnimated(): boolean;
}

export namespace MDLAnimatedValue {
	/** The initializer token objects MDLAnimatedValue answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum MDLAnimatedValueInterpolation {

	Constant = 0,

	Linear = 1
}

/**
 * @since 11.0
 */
export class MDLAnimatedVector2 extends MDLAnimatedValue {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLAnimatedVector2.Initializers>);

	double2AtTime(time: number): interop.Reference<number>;

	float2AtTime(time: number): interop.Reference<number>;

	getDouble2ArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	getFloat2ArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	resetWithDouble2ArrayAtTimesCount(valuesArray: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number): void;

	resetWithFloat2ArrayAtTimesCount(valuesArray: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number): void;

	setDouble2AtTime(value: interop.Reference<number>, time: number): void;

	setFloat2AtTime(value: interop.Reference<number>, time: number): void;
}

export namespace MDLAnimatedVector2 {
	/** The initializer token objects MDLAnimatedVector2 answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MDLAnimatedVector3 extends MDLAnimatedValue {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLAnimatedVector3.Initializers>);

	double3AtTime(time: number): interop.Reference<number>;

	float3AtTime(time: number): interop.Reference<number>;

	getDouble3ArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	getFloat3ArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	resetWithDouble3ArrayAtTimesCount(valuesArray: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number): void;

	resetWithFloat3ArrayAtTimesCount(valuesArray: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number): void;

	setDouble3AtTime(value: interop.Reference<number>, time: number): void;

	setFloat3AtTime(value: interop.Reference<number>, time: number): void;
}

export namespace MDLAnimatedVector3 {
	/** The initializer token objects MDLAnimatedVector3 answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MDLAnimatedVector3Array extends MDLAnimatedValue {

	readonly elementCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { elementCount: number; });

	constructor(args: interop.Args<{}, MDLAnimatedVector3Array.Initializers>);

	getDouble3ArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	getDouble3ArrayMaxCountAtTime(array: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, maxCount: number, time: number): number;

	getFloat3ArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	getFloat3ArrayMaxCountAtTime(array: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, maxCount: number, time: number): number;

	initWithElementCount(arrayElementCount: number): this;

	resetWithDouble3ArrayCountAtTimesCount(valuesArray: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, valuesCount: number, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, timesCount: number): void;

	resetWithFloat3ArrayCountAtTimesCount(valuesArray: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, valuesCount: number, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, timesCount: number): void;

	setDouble3ArrayCountAtTime(array: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, count: number, time: number): void;

	setFloat3ArrayCountAtTime(array: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, count: number, time: number): void;
}

export namespace MDLAnimatedVector3Array {
	/** The initializer token objects MDLAnimatedVector3Array answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { elementCount: number; };
}

/**
 * @since 11.0
 */
export class MDLAnimatedVector4 extends MDLAnimatedValue {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLAnimatedVector4.Initializers>);

	double4AtTime(time: number): interop.Reference<number>;

	float4AtTime(time: number): interop.Reference<number>;

	getDouble4ArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	getFloat4ArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	resetWithDouble4ArrayAtTimesCount(valuesArray: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number): void;

	resetWithFloat4ArrayAtTimesCount(valuesArray: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, timesArray: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number): void;

	setDouble4AtTime(value: interop.Reference<number>, time: number): void;

	setFloat4AtTime(value: interop.Reference<number>, time: number): void;
}

export namespace MDLAnimatedVector4 {
	/** The initializer token objects MDLAnimatedVector4 answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MDLAnimationBindComponent extends NSObject implements MDLComponent, NSCopying {

	geometryBindTransform: simd_double4x4;

	jointAnimation: MDLJointAnimation | null;

	jointPaths: NSArray<string> | null;

	skeleton: MDLSkeleton | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLAnimationBindComponent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace MDLAnimationBindComponent {
	/** The initializer token objects MDLAnimationBindComponent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class MDLAreaLight extends MDLPhysicallyPlausibleLight {

	areaRadius: number;

	aspect: number;

	superEllipticPower: interop.Reference<number>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLAreaLight.Initializers>);
}

export namespace MDLAreaLight {
	/** The initializer token objects MDLAreaLight answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class MDLAsset extends NSObject implements NSCopying, NSFastEnumeration {

	static canExportFileExtension(extension: string): boolean;

	static canImportFileExtension(extension: string): boolean;

	static placeLightProbesWithDensityHeuristicUsingIrradianceDataSource(value: number, type: MDLProbePlacement, dataSource: MDLLightProbeIrradianceDataSource): NSArray<MDLLightProbe>;

	readonly URL: NSURL | null;

	/**
	 * @since 11.0
	 */
	animations: MDLObjectContainerComponent;

	readonly boundingBox: MDLAxisAlignedBoundingBox;

	readonly bufferAllocator: MDLMeshBufferAllocator;

	readonly count: number;

	endTime: number;

	frameInterval: number;

	/**
	 * @since 10.0
	 * @deprecated 15.0
	 */
	masters: MDLObjectContainerComponent;

	/**
	 * @since 15.0
	 */
	originals: MDLObjectContainerComponent;

	/**
	 * @since 11.0
	 */
	resolver: MDLAssetResolver | null;

	startTime: number;

	/**
	 * @since 11.0
	 */
	upAxis: interop.Reference<number>;

	readonly vertexDescriptor: MDLVertexDescriptor | null;
	[index: number]: MDLObject | null;
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(o: { bufferAllocator: MDLMeshBufferAllocator | null; });

	constructor(o: { URL: NSURL; });

	constructor(o: { URL: NSURL | null; vertexDescriptor: MDLVertexDescriptor | null; bufferAllocator: MDLMeshBufferAllocator | null; });

	constructor(o: { URL: NSURL; vertexDescriptor: MDLVertexDescriptor | null; bufferAllocator: MDLMeshBufferAllocator | null; preserveTopology: boolean; });

	constructor(args: interop.Args<{}, MDLAsset.Initializers>);

	addObject(object: MDLObject): void;

	boundingBoxAtTime(time: number): MDLAxisAlignedBoundingBox;

	childObjectsOfClass(objectClass: typeof NSObject): NSArray<MDLObject>;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	exportAssetToURL(URL: NSURL): boolean;

	exportAssetToURLError(URL: NSURL, error?: interop.Reference<NSError>): boolean;

	initWithBufferAllocator(bufferAllocator: MDLMeshBufferAllocator | null): this;

	initWithURL(URL: NSURL): this;

	initWithURLVertexDescriptorBufferAllocator(URL: NSURL | null, vertexDescriptor: MDLVertexDescriptor | null, bufferAllocator: MDLMeshBufferAllocator | null): this;

	initWithURLVertexDescriptorBufferAllocatorPreserveTopologyError(URL: NSURL, vertexDescriptor: MDLVertexDescriptor | null, bufferAllocator: MDLMeshBufferAllocator | null, preserveTopology: boolean, error?: interop.Reference<NSError>): this;

	/**
	 * @since 11.0
	 */
	loadTextures(): void;

	objectAtIndex(index: number): MDLObject;

	objectAtIndexedSubscript(index: number): MDLObject | null;

	/**
	 * @since 11.0
	 */
	objectAtPath(path: string): MDLObject;

	removeObject(object: MDLObject): void;
}

export namespace MDLAsset {
	/** The initializer token objects MDLAsset answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bufferAllocator: MDLMeshBufferAllocator | null; } | { URL: NSURL; } | { URL: NSURL | null; vertexDescriptor: MDLVertexDescriptor | null; bufferAllocator: MDLMeshBufferAllocator | null; } | { URL: NSURL; vertexDescriptor: MDLVertexDescriptor | null; bufferAllocator: MDLMeshBufferAllocator | null; preserveTopology: boolean; };
}

/**
 * @since 11.0
 */
export interface MDLAssetResolver extends NSObjectProtocol {

	canResolveAssetNamed(name: string): boolean;

	resolveAssetNamed(name: string): NSURL;
}
export var MDLAssetResolver: {

	prototype: MDLAssetResolver;
};

export interface MDLAxisAlignedBoundingBox {
	maxBounds: interop.Reference<number>;
	minBounds: interop.Reference<number>;
}
export var MDLAxisAlignedBoundingBox: interop.StructType<MDLAxisAlignedBoundingBox>;

/**
 * @since 11.0
 */
export class MDLBundleAssetResolver extends NSObject implements MDLAssetResolver {

	path: string;

	constructor(); // inherited from NSObject

	constructor(o: { bundle: string; });

	constructor(args: interop.Args<{}, MDLBundleAssetResolver.Initializers>);

	canResolveAssetNamed(name: string): boolean;

	initWithBundle(path: string): this;

	resolveAssetNamed(name: string): NSURL;
}

export namespace MDLBundleAssetResolver {
	/** The initializer token objects MDLBundleAssetResolver answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bundle: string; };
}

/**
 * @since 9.0
 */
export class MDLCamera extends MDLObject {

	apertureBladeCount: number;

	barrelDistortion: number;

	chromaticAberration: number;

	exposure: interop.Reference<number>;

	exposureCompression: interop.Reference<number>;

	fStop: number;

	farVisibilityDistance: number;

	fieldOfView: number;

	fisheyeDistortion: number;

	flash: interop.Reference<number>;

	focalLength: number;

	focusDistance: number;

	maximumCircleOfConfusion: number;

	nearVisibilityDistance: number;

	opticalVignetting: number;

	projection: MDLCameraProjection;

	readonly projectionMatrix: simd_float4x4;

	sensorAspect: number;

	sensorEnlargement: interop.Reference<number>;

	sensorShift: interop.Reference<number>;

	sensorVerticalAperture: number;

	shutterOpenInterval: number;

	worldToMetersConversionScale: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLCamera.Initializers>);

	bokehKernelWithSize(size: interop.Reference<number>): MDLTexture;

	frameBoundingBoxSetNearAndFar(boundingBox: MDLAxisAlignedBoundingBox, setNearAndFar: boolean): void;

	lookAt(focusPosition: interop.Reference<number>): void;

	lookAtFrom(focusPosition: interop.Reference<number>, cameraPosition: interop.Reference<number>): void;

	rayToForViewPort(pixel: interop.Reference<number>, size: interop.Reference<number>): interop.Reference<number>;
}

export namespace MDLCamera {
	/** The initializer token objects MDLCamera answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum MDLCameraProjection {

	Perspective = 0,

	Orthographic = 1
}

/**
 * @since 9.0
 */
export class MDLCheckerboardTexture extends MDLTexture {

	static irradianceTextureCubeWithTextureNameDimensions(texture: MDLTexture, name: string | null, dimensions: interop.Reference<number>): MDLCheckerboardTexture; // inherited from MDLTexture

	static irradianceTextureCubeWithTextureNameDimensionsRoughness(texture: MDLTexture, name: string | null, dimensions: interop.Reference<number>, roughness: number): MDLCheckerboardTexture; // inherited from MDLTexture

	static textureCubeWithImagesNamed(names: NSArray<string> | string[]): MDLCheckerboardTexture; // inherited from MDLTexture

	static textureCubeWithImagesNamedBundle(names: NSArray<string> | string[], bundleOrNil: NSBundle | null): MDLCheckerboardTexture; // inherited from MDLTexture

	static textureNamed(name: string): MDLCheckerboardTexture; // inherited from MDLTexture

	/**
	 * @since 12.0
	 */
	static textureNamedAssetResolver(name: string, resolver: MDLAssetResolver): MDLCheckerboardTexture; // inherited from MDLTexture

	static textureNamedBundle(name: string, bundleOrNil: NSBundle | null): MDLCheckerboardTexture; // inherited from MDLTexture

	color1: any | null;

	color2: any | null;

	divisions: number;

	constructor(); // inherited from NSObject

	constructor(o: { data: NSData | null; topLeftOrigin: boolean; name: string | null; dimensions: interop.Reference<number>; rowStride: number; channelCount: number; channelEncoding: MDLTextureChannelEncoding; isCube: boolean; }); // inherited from MDLTexture

	constructor(o: { divisions: number; name: string | null; dimensions: interop.Reference<number>; channelCount: number; channelEncoding: MDLTextureChannelEncoding; color1: any; color2: any; });

	constructor(args: interop.Args<{}, MDLCheckerboardTexture.Initializers>);

	initWithDivisionsNameDimensionsChannelCountChannelEncodingColor1Color2(divisions: number, name: string | null, dimensions: interop.Reference<number>, channelCount: number, channelEncoding: MDLTextureChannelEncoding, color1: any, color2: any): this;
}

export namespace MDLCheckerboardTexture {
	/** The initializer token objects MDLCheckerboardTexture answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { data: NSData | null; topLeftOrigin: boolean; name: string | null; dimensions: interop.Reference<number>; rowStride: number; channelCount: number; channelEncoding: MDLTextureChannelEncoding; isCube: boolean; } | { divisions: number; name: string | null; dimensions: interop.Reference<number>; channelCount: number; channelEncoding: MDLTextureChannelEncoding; color1: any; color2: any; };
}

/**
 * @since 9.0
 */
export class MDLColorSwatchTexture extends MDLTexture {

	static irradianceTextureCubeWithTextureNameDimensions(texture: MDLTexture, name: string | null, dimensions: interop.Reference<number>): MDLColorSwatchTexture; // inherited from MDLTexture

	static irradianceTextureCubeWithTextureNameDimensionsRoughness(texture: MDLTexture, name: string | null, dimensions: interop.Reference<number>, roughness: number): MDLColorSwatchTexture; // inherited from MDLTexture

	static textureCubeWithImagesNamed(names: NSArray<string> | string[]): MDLColorSwatchTexture; // inherited from MDLTexture

	static textureCubeWithImagesNamedBundle(names: NSArray<string> | string[], bundleOrNil: NSBundle | null): MDLColorSwatchTexture; // inherited from MDLTexture

	static textureNamed(name: string): MDLColorSwatchTexture; // inherited from MDLTexture

	/**
	 * @since 12.0
	 */
	static textureNamedAssetResolver(name: string, resolver: MDLAssetResolver): MDLColorSwatchTexture; // inherited from MDLTexture

	static textureNamedBundle(name: string, bundleOrNil: NSBundle | null): MDLColorSwatchTexture; // inherited from MDLTexture

	constructor(); // inherited from NSObject

	constructor(o: { colorGradientFrom: any; toColor: any; name: string | null; textureDimensions: interop.Reference<number>; });

	constructor(o: { colorTemperatureGradientFrom: number; toColorTemperature: number; name: string | null; textureDimensions: interop.Reference<number>; });

	constructor(o: { data: NSData | null; topLeftOrigin: boolean; name: string | null; dimensions: interop.Reference<number>; rowStride: number; channelCount: number; channelEncoding: MDLTextureChannelEncoding; isCube: boolean; }); // inherited from MDLTexture

	constructor(args: interop.Args<{}, MDLColorSwatchTexture.Initializers>);

	initWithColorGradientFromToColorNameTextureDimensions(color1: any, color2: any, name: string | null, textureDimensions: interop.Reference<number>): this;

	initWithColorTemperatureGradientFromToColorTemperatureNameTextureDimensions(colorTemperature1: number, colorTemperature2: number, name: string | null, textureDimensions: interop.Reference<number>): this;
}

export namespace MDLColorSwatchTexture {
	/** The initializer token objects MDLColorSwatchTexture answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { colorGradientFrom: any; toColor: any; name: string | null; textureDimensions: interop.Reference<number>; } | { colorTemperatureGradientFrom: number; toColorTemperature: number; name: string | null; textureDimensions: interop.Reference<number>; } | { data: NSData | null; topLeftOrigin: boolean; name: string | null; dimensions: interop.Reference<number>; rowStride: number; channelCount: number; channelEncoding: MDLTextureChannelEncoding; isCube: boolean; };
}

/**
 * @since 9.0
 */
export interface MDLComponent extends NSObjectProtocol {
}
export var MDLComponent: {

	prototype: MDLComponent;
};

/**
 * @since 11.0
 */
export const enum MDLDataPrecision {

	Undefined = 0,

	Float = 1,

	Double = 2
}

export const enum MDLGeometryType {

	Points = 0,

	Lines = 1,

	Triangles = 2,

	TriangleStrips = 3,

	Quads = 4,

	VariableTopology = 5
}

export const enum MDLIndexBitDepth {

	Invalid = 0,

	UInt8 = 8,

	Uint8 = 8,

	UInt16 = 16,

	Uint16 = 16,

	UInt32 = 32,

	Uint32 = 32
}

/**
 * @since 11.0
 */
export interface MDLJointAnimation {
}
export var MDLJointAnimation: {

	prototype: MDLJointAnimation;
};

/**
 * @since 9.0
 */
export class MDLLight extends MDLObject {

	colorSpace: string;

	lightType: MDLLightType;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLLight.Initializers>);

	irradianceAtPoint(point: interop.Reference<number>): any;

	irradianceAtPointColorSpace(point: interop.Reference<number>, colorSpace: any): any;
}

export namespace MDLLight {
	/** The initializer token objects MDLLight answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class MDLLightProbe extends MDLLight {

	static lightProbeWithTextureSizeForLocationLightsToConsiderObjectsToConsiderReflectiveCubemapIrradianceCubemap(textureSize: number, transform: MDLTransform, lightsToConsider: NSArray<MDLLight> | MDLLight[], objectsToConsider: NSArray<MDLObject> | MDLObject[], reflectiveCubemap: MDLTexture | null, irradianceCubemap: MDLTexture | null): MDLLightProbe | null;

	readonly irradianceTexture: MDLTexture | null;

	readonly reflectiveTexture: MDLTexture | null;

	readonly sphericalHarmonicsCoefficients: NSData | null;

	readonly sphericalHarmonicsLevel: number;

	constructor(); // inherited from NSObject

	constructor(o: { reflectiveTexture: MDLTexture | null; irradianceTexture: MDLTexture | null; });

	constructor(args: interop.Args<{}, MDLLightProbe.Initializers>);

	generateSphericalHarmonicsFromIrradiance(sphericalHarmonicsLevel: number): void;

	initWithReflectiveTextureIrradianceTexture(reflectiveTexture: MDLTexture | null, irradianceTexture: MDLTexture | null): this;
}

export namespace MDLLightProbe {
	/** The initializer token objects MDLLightProbe answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { reflectiveTexture: MDLTexture | null; irradianceTexture: MDLTexture | null; };
}

export interface MDLLightProbeIrradianceDataSource extends NSObjectProtocol {

	boundingBox: MDLAxisAlignedBoundingBox;

	sphericalHarmonicsLevel?: number;

	sphericalHarmonicsCoefficientsAtPosition?(position: interop.Reference<number>): NSData;
}
export var MDLLightProbeIrradianceDataSource: {

	prototype: MDLLightProbeIrradianceDataSource;
};

export const enum MDLLightType {

	Unknown = 0,

	Ambient = 1,

	Directional = 2,

	Spot = 3,

	Point = 4,

	Linear = 5,

	DiscArea = 6,

	RectangularArea = 7,

	SuperElliptical = 8,

	Photometric = 9,

	Probe = 10,

	Environment = 11
}

/**
 * @since 9.0
 */
export class MDLMaterial extends NSObject implements MDLNamed, NSFastEnumeration {

	baseMaterial: MDLMaterial | null;

	readonly count: number;

	materialFace: MDLMaterialFace;

	readonly scatteringFunction: MDLScatteringFunction;

	name: string; // inherited from MDLNamed
	[index: number]: MDLMaterialProperty | null;
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(o: { name: string; scatteringFunction: MDLScatteringFunction; });

	constructor(args: interop.Args<{}, MDLMaterial.Initializers>);

	initWithNameScatteringFunction(name: string, scatteringFunction: MDLScatteringFunction): this;

	/**
	 * @since 11.0
	 */
	loadTexturesUsingResolver(resolver: MDLAssetResolver): void;

	objectAtIndexedSubscript(idx: number): MDLMaterialProperty | null;

	objectForKeyedSubscript(name: string): MDLMaterialProperty | null;

	/**
	 * @since 11.0
	 */
	propertiesWithSemantic(semantic: MDLMaterialSemantic): NSArray<MDLMaterialProperty>;

	propertyNamed(name: string): MDLMaterialProperty | null;

	propertyWithSemantic(semantic: MDLMaterialSemantic): MDLMaterialProperty | null;

	removeAllProperties(): void;

	removeProperty(property: MDLMaterialProperty): void;

	/**
	 * @since 11.0
	 */
	resolveTexturesWithResolver(resolver: MDLAssetResolver): void;

	setProperty(property: MDLMaterialProperty): void;
}

export namespace MDLMaterial {
	/** The initializer token objects MDLMaterial answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { name: string; scatteringFunction: MDLScatteringFunction; };
}

export const enum MDLMaterialFace {

	Front = 0,

	Back = 1,

	DoubleSided = 2
}

export const enum MDLMaterialMipMapFilterMode {

	Nearest = 0,

	Linear = 1
}

/**
 * @since 9.0
 */
export class MDLMaterialProperty extends NSObject implements MDLNamed, NSCopying {

	URLValue: NSURL | null;

	color: any | null;

	float2Value: interop.Reference<number>;

	float3Value: interop.Reference<number>;

	float4Value: interop.Reference<number>;

	floatValue: number;

	luminance: number;

	matrix4x4: simd_float4x4;

	semantic: MDLMaterialSemantic;

	stringValue: string | null;

	textureSamplerValue: MDLTextureSampler | null;

	type: MDLMaterialPropertyType;

	name: string; // inherited from MDLNamed

	constructor(o: { name: string; semantic: MDLMaterialSemantic; });

	constructor(o: { name: string; semantic: MDLMaterialSemantic; color: any; });

	constructor(o: { name: string; semantic: MDLMaterialSemantic; float: number; });

	constructor(o: { name: string; semantic: MDLMaterialSemantic; float2: interop.Reference<number>; });

	constructor(o: { name: string; semantic: MDLMaterialSemantic; float3: interop.Reference<number>; });

	constructor(o: { name: string; semantic: MDLMaterialSemantic; float4: interop.Reference<number>; });

	constructor(o: { name: string; semantic: MDLMaterialSemantic; matrix4x4: simd_float4x4; });

	constructor(o: { name: string; semantic: MDLMaterialSemantic; string: string | null; });

	constructor(o: { name: string; semantic: MDLMaterialSemantic; textureSampler: MDLTextureSampler | null; });

	constructor(o: { name: string; semantic: MDLMaterialSemantic; URL: NSURL | null; });

	constructor(args: interop.Args<{}, MDLMaterialProperty.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithNameSemantic(name: string, semantic: MDLMaterialSemantic): this;

	initWithNameSemanticColor(name: string, semantic: MDLMaterialSemantic, color: any): this;

	initWithNameSemanticFloat(name: string, semantic: MDLMaterialSemantic, value: number): this;

	initWithNameSemanticFloat2(name: string, semantic: MDLMaterialSemantic, value: interop.Reference<number>): this;

	initWithNameSemanticFloat3(name: string, semantic: MDLMaterialSemantic, value: interop.Reference<number>): this;

	initWithNameSemanticFloat4(name: string, semantic: MDLMaterialSemantic, value: interop.Reference<number>): this;

	initWithNameSemanticMatrix4x4(name: string, semantic: MDLMaterialSemantic, value: simd_float4x4): this;

	initWithNameSemanticString(name: string, semantic: MDLMaterialSemantic, string: string | null): this;

	initWithNameSemanticTextureSampler(name: string, semantic: MDLMaterialSemantic, textureSampler: MDLTextureSampler | null): this;

	initWithNameSemanticURL(name: string, semantic: MDLMaterialSemantic, URL: NSURL | null): this;

	setProperties(property: MDLMaterialProperty): void;
}

export namespace MDLMaterialProperty {
	/** The initializer token objects MDLMaterialProperty answers to, for [interop.initializer.args]. */
	type Initializers = { name: string; semantic: MDLMaterialSemantic; } | { name: string; semantic: MDLMaterialSemantic; color: any; } | { name: string; semantic: MDLMaterialSemantic; float: number; } | { name: string; semantic: MDLMaterialSemantic; float2: interop.Reference<number>; } | { name: string; semantic: MDLMaterialSemantic; float3: interop.Reference<number>; } | { name: string; semantic: MDLMaterialSemantic; float4: interop.Reference<number>; } | { name: string; semantic: MDLMaterialSemantic; matrix4x4: simd_float4x4; } | { name: string; semantic: MDLMaterialSemantic; string: string | null; } | { name: string; semantic: MDLMaterialSemantic; textureSampler: MDLTextureSampler | null; } | { name: string; semantic: MDLMaterialSemantic; URL: NSURL | null; };
}

/**
 * @since 10.0
 */
export class MDLMaterialPropertyConnection extends NSObject implements MDLNamed {

	readonly input: MDLMaterialProperty | null;

	readonly output: MDLMaterialProperty | null;

	name: string; // inherited from MDLNamed

	constructor(o: { output: MDLMaterialProperty; input: MDLMaterialProperty; });

	constructor(args: interop.Args<{}, MDLMaterialPropertyConnection.Initializers>);

	initWithOutputInput(output: MDLMaterialProperty, input: MDLMaterialProperty): this;
}

export namespace MDLMaterialPropertyConnection {
	/** The initializer token objects MDLMaterialPropertyConnection answers to, for [interop.initializer.args]. */
	type Initializers = { output: MDLMaterialProperty; input: MDLMaterialProperty; };
}

/**
 * @since 10.0
 */
export class MDLMaterialPropertyGraph extends MDLMaterialPropertyNode {

	readonly connections: NSArray<MDLMaterialPropertyConnection>;

	readonly nodes: NSArray<MDLMaterialPropertyNode>;

	constructor(o: { inputs: NSArray<MDLMaterialProperty> | MDLMaterialProperty[]; outputs: NSArray<MDLMaterialProperty> | MDLMaterialProperty[]; evaluationFunction: (p1: MDLMaterialPropertyNode) => void; }); // inherited from MDLMaterialPropertyNode

	constructor(o: { nodes: NSArray<MDLMaterialPropertyNode> | MDLMaterialPropertyNode[]; connections: NSArray<MDLMaterialPropertyConnection> | MDLMaterialPropertyConnection[]; });

	constructor(args: interop.Args<{}, MDLMaterialPropertyGraph.Initializers>);

	evaluate(): void;

	initWithNodesConnections(nodes: NSArray<MDLMaterialPropertyNode> | MDLMaterialPropertyNode[], connections: NSArray<MDLMaterialPropertyConnection> | MDLMaterialPropertyConnection[]): this;
}

export namespace MDLMaterialPropertyGraph {
	/** The initializer token objects MDLMaterialPropertyGraph answers to, for [interop.initializer.args]. */
	type Initializers = { inputs: NSArray<MDLMaterialProperty> | MDLMaterialProperty[]; outputs: NSArray<MDLMaterialProperty> | MDLMaterialProperty[]; evaluationFunction: (p1: MDLMaterialPropertyNode) => void; } | { nodes: NSArray<MDLMaterialPropertyNode> | MDLMaterialPropertyNode[]; connections: NSArray<MDLMaterialPropertyConnection> | MDLMaterialPropertyConnection[]; };
}

/**
 * @since 10.0
 */
export class MDLMaterialPropertyNode extends NSObject implements MDLNamed {

	evaluationFunction: (p1: MDLMaterialPropertyNode) => void;

	readonly inputs: NSArray<MDLMaterialProperty>;

	readonly outputs: NSArray<MDLMaterialProperty>;

	name: string; // inherited from MDLNamed

	constructor(o: { inputs: NSArray<MDLMaterialProperty> | MDLMaterialProperty[]; outputs: NSArray<MDLMaterialProperty> | MDLMaterialProperty[]; evaluationFunction: (p1: MDLMaterialPropertyNode) => void; });

	constructor(args: interop.Args<{}, MDLMaterialPropertyNode.Initializers>);

	initWithInputsOutputsEvaluationFunction(inputs: NSArray<MDLMaterialProperty> | MDLMaterialProperty[], outputs: NSArray<MDLMaterialProperty> | MDLMaterialProperty[], _function: (p1: MDLMaterialPropertyNode) => void): this;
}

export namespace MDLMaterialPropertyNode {
	/** The initializer token objects MDLMaterialPropertyNode answers to, for [interop.initializer.args]. */
	type Initializers = { inputs: NSArray<MDLMaterialProperty> | MDLMaterialProperty[]; outputs: NSArray<MDLMaterialProperty> | MDLMaterialProperty[]; evaluationFunction: (p1: MDLMaterialPropertyNode) => void; };
}

export const enum MDLMaterialPropertyType {

	None = 0,

	String = 1,

	URL = 2,

	Texture = 3,

	Color = 4,

	Float = 5,

	Float2 = 6,

	Float3 = 7,

	Float4 = 8,

	Matrix44 = 9,

	Buffer = 10
}

export const enum MDLMaterialSemantic {

	BaseColor = 0,

	Subsurface = 1,

	Metallic = 2,

	Specular = 3,

	SpecularExponent = 4,

	SpecularTint = 5,

	Roughness = 6,

	Anisotropic = 7,

	AnisotropicRotation = 8,

	Sheen = 9,

	SheenTint = 10,

	Clearcoat = 11,

	ClearcoatGloss = 12,

	Emission = 13,

	Bump = 14,

	Opacity = 15,

	InterfaceIndexOfRefraction = 16,

	MaterialIndexOfRefraction = 17,

	ObjectSpaceNormal = 18,

	TangentSpaceNormal = 19,

	Displacement = 20,

	DisplacementScale = 21,

	AmbientOcclusion = 22,

	AmbientOcclusionScale = 23,

	None = 32768,

	UserDefined = 32769
}

export const enum MDLMaterialTextureFilterMode {

	Nearest = 0,

	Linear = 1
}

export const enum MDLMaterialTextureWrapMode {

	Clamp = 0,

	Repeat = 1,

	Mirror = 2
}

/**
 * @since 11.0
 */
export class MDLMatrix4x4Array extends NSObject implements NSCopying {

	readonly elementCount: number;

	readonly precision: MDLDataPrecision;

	constructor(); // inherited from NSObject

	constructor(o: { elementCount: number; });

	constructor(args: interop.Args<{}, MDLMatrix4x4Array.Initializers>);

	clear(): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	getDouble4x4ArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<simd_double4x4> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	getFloat4x4ArrayMaxCount(valuesArray: interop.Pointer | interop.Reference<simd_float4x4> | ArrayBufferLike | ArrayBufferView, maxCount: number): number;

	initWithElementCount(arrayElementCount: number): this;

	setDouble4x4ArrayCount(valuesArray: interop.Pointer | interop.Reference<simd_double4x4> | ArrayBufferLike | ArrayBufferView, count: number): void;

	setFloat4x4ArrayCount(valuesArray: interop.Pointer | interop.Reference<simd_float4x4> | ArrayBufferLike | ArrayBufferView, count: number): void;
}

export namespace MDLMatrix4x4Array {
	/** The initializer token objects MDLMatrix4x4Array answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { elementCount: number; };
}

/**
 * @since 9.0
 */
export class MDLMesh extends MDLObject {

	static newBoxWithDimensionsSegmentsGeometryTypeInwardNormalsAllocator(dimensions: interop.Reference<number>, segments: interop.Reference<number>, geometryType: MDLGeometryType, inwardNormals: boolean, allocator: MDLMeshBufferAllocator | null): MDLMesh;

	/**
	 * @since 11.0
	 */
	static newCapsuleWithHeightRadiiRadialSegmentsVerticalSegmentsHemisphereSegmentsGeometryTypeInwardNormalsAllocator(height: number, radii: interop.Reference<number>, radialSegments: number, verticalSegments: number, hemisphereSegments: number, geometryType: MDLGeometryType, inwardNormals: boolean, allocator: MDLMeshBufferAllocator | null): MDLMesh;

	static newCylinderWithHeightRadiiRadialSegmentsVerticalSegmentsGeometryTypeInwardNormalsAllocator(height: number, radii: interop.Reference<number>, radialSegments: number, verticalSegments: number, geometryType: MDLGeometryType, inwardNormals: boolean, allocator: MDLMeshBufferAllocator | null): MDLMesh;

	static newEllipsoidWithRadiiRadialSegmentsVerticalSegmentsGeometryTypeInwardNormalsHemisphereAllocator(radii: interop.Reference<number>, radialSegments: number, verticalSegments: number, geometryType: MDLGeometryType, inwardNormals: boolean, hemisphere: boolean, allocator: MDLMeshBufferAllocator | null): MDLMesh;

	static newEllipticalConeWithHeightRadiiRadialSegmentsVerticalSegmentsGeometryTypeInwardNormalsAllocator(height: number, radii: interop.Reference<number>, radialSegments: number, verticalSegments: number, geometryType: MDLGeometryType, inwardNormals: boolean, allocator: MDLMeshBufferAllocator | null): MDLMesh;

	static newIcosahedronWithRadiusInwardNormalsAllocator(radius: number, inwardNormals: boolean, allocator: MDLMeshBufferAllocator | null): MDLMesh;

	/**
	 * @since 11.0
	 */
	static newIcosahedronWithRadiusInwardNormalsGeometryTypeAllocator(radius: number, inwardNormals: boolean, geometryType: MDLGeometryType, allocator: MDLMeshBufferAllocator | null): MDLMesh;

	static newPlaneWithDimensionsSegmentsGeometryTypeAllocator(dimensions: interop.Reference<number>, segments: interop.Reference<number>, geometryType: MDLGeometryType, allocator: MDLMeshBufferAllocator | null): MDLMesh;

	static newSubdividedMeshSubmeshIndexSubdivisionLevels(mesh: MDLMesh, submeshIndex: number, subdivisionLevels: number): MDLMesh;

	readonly allocator: MDLMeshBufferAllocator;

	readonly boundingBox: MDLAxisAlignedBoundingBox;

	submeshes: NSMutableArray<MDLSubmesh> | null;

	vertexBuffers: NSArray<MDLMeshBuffer>;

	vertexCount: number;

	vertexDescriptor: MDLVertexDescriptor;

	constructor(); // inherited from NSObject

	constructor(o: { boxWithExtent: interop.Reference<number>; segments: interop.Reference<number>; inwardNormals: boolean; geometryType: MDLGeometryType; allocator: MDLMeshBufferAllocator | null; });

	constructor(o: { capsuleWithExtent: interop.Reference<number>; cylinderSegments: interop.Reference<number>; hemisphereSegments: number; inwardNormals: boolean; geometryType: MDLGeometryType; allocator: MDLMeshBufferAllocator | null; });

	constructor(o: { coneWithExtent: interop.Reference<number>; segments: interop.Reference<number>; inwardNormals: boolean; cap: boolean; geometryType: MDLGeometryType; allocator: MDLMeshBufferAllocator | null; });

	constructor(o: { cylinderWithExtent: interop.Reference<number>; segments: interop.Reference<number>; inwardNormals: boolean; topCap: boolean; bottomCap: boolean; geometryType: MDLGeometryType; allocator: MDLMeshBufferAllocator | null; });

	constructor(o: { hemisphereWithExtent: interop.Reference<number>; segments: interop.Reference<number>; inwardNormals: boolean; cap: boolean; geometryType: MDLGeometryType; allocator: MDLMeshBufferAllocator | null; });

	constructor(o: { icosahedronWithExtent: interop.Reference<number>; inwardNormals: boolean; geometryType: MDLGeometryType; allocator: MDLMeshBufferAllocator | null; });

	constructor(o: { meshBySubdividingMesh: MDLMesh; submeshIndex: number; subdivisionLevels: number; allocator: MDLMeshBufferAllocator | null; });

	constructor(o: { planeWithExtent: interop.Reference<number>; segments: interop.Reference<number>; geometryType: MDLGeometryType; allocator: MDLMeshBufferAllocator | null; });

	constructor(o: { sphereWithExtent: interop.Reference<number>; segments: interop.Reference<number>; inwardNormals: boolean; geometryType: MDLGeometryType; allocator: MDLMeshBufferAllocator | null; });

	constructor(o: { bufferAllocator: MDLMeshBufferAllocator | null; });

	constructor(o: { vertexBuffer: MDLMeshBuffer; vertexCount: number; descriptor: MDLVertexDescriptor; submeshes: NSArray<MDLSubmesh> | MDLSubmesh[]; });

	constructor(o: { vertexBuffers: NSArray<MDLMeshBuffer> | MDLMeshBuffer[]; vertexCount: number; descriptor: MDLVertexDescriptor; submeshes: NSArray<MDLSubmesh> | MDLSubmesh[]; });

	constructor(args: interop.Args<{}, MDLMesh.Initializers>);

	addAttributeWithNameFormat(name: string, format: MDLVertexFormat): void;

	addAttributeWithNameFormatTypeDataStride(name: string, format: MDLVertexFormat, type: string, data: NSData, stride: number): void;

	addAttributeWithNameFormatTypeDataStrideTime(name: string, format: MDLVertexFormat, type: string, data: NSData, stride: number, time: number): void;

	addNormalsWithAttributeNamedCreaseThreshold(attributeName: string | null, creaseThreshold: number): void;

	/**
	 * @since 11.0
	 */
	addOrthTanBasisForTextureCoordinateAttributeNamedNormalAttributeNamedTangentAttributeNamed(textureCoordinateAttributeName: string, normalAttributeName: string, tangentAttributeName: string): void;

	addTangentBasisForTextureCoordinateAttributeNamedNormalAttributeNamedTangentAttributeNamed(textureCoordinateAttributeName: string, normalAttributeName: string, tangentAttributeName: string): void;

	addTangentBasisForTextureCoordinateAttributeNamedTangentAttributeNamedBitangentAttributeNamed(textureCoordinateAttributeName: string, tangentAttributeName: string, bitangentAttributeName: string | null): void;

	addUnwrappedTextureCoordinatesForAttributeNamed(textureCoordinateAttributeName: string): void;

	/**
	 * @since 11.0
	 */
	flipTextureCoordinatesInAttributeNamed(textureCoordinateAttributeName: string): void;

	generateAmbientOcclusionTextureWithQualityAttenuationFactorObjectsToConsiderVertexAttributeNamedMaterialPropertyNamed(bakeQuality: number, attenuationFactor: number, objectsToConsider: NSArray<MDLObject> | MDLObject[], vertexAttributeName: string, materialPropertyName: string): boolean;

	generateAmbientOcclusionTextureWithSizeRaysPerSampleAttenuationFactorObjectsToConsiderVertexAttributeNamedMaterialPropertyNamed(textureSize: interop.Reference<number>, raysPerSample: number, attenuationFactor: number, objectsToConsider: NSArray<MDLObject> | MDLObject[], vertexAttributeName: string, materialPropertyName: string): boolean;

	generateAmbientOcclusionVertexColorsWithQualityAttenuationFactorObjectsToConsiderVertexAttributeNamed(bakeQuality: number, attenuationFactor: number, objectsToConsider: NSArray<MDLObject> | MDLObject[], vertexAttributeName: string): boolean;

	generateAmbientOcclusionVertexColorsWithRaysPerSampleAttenuationFactorObjectsToConsiderVertexAttributeNamed(raysPerSample: number, attenuationFactor: number, objectsToConsider: NSArray<MDLObject> | MDLObject[], vertexAttributeName: string): boolean;

	generateLightMapTextureWithQualityLightsToConsiderObjectsToConsiderVertexAttributeNamedMaterialPropertyNamed(bakeQuality: number, lightsToConsider: NSArray<MDLLight> | MDLLight[], objectsToConsider: NSArray<MDLObject> | MDLObject[], vertexAttributeName: string, materialPropertyName: string): boolean;

	generateLightMapTextureWithTextureSizeLightsToConsiderObjectsToConsiderVertexAttributeNamedMaterialPropertyNamed(textureSize: interop.Reference<number>, lightsToConsider: NSArray<MDLLight> | MDLLight[], objectsToConsider: NSArray<MDLObject> | MDLObject[], vertexAttributeName: string, materialPropertyName: string): boolean;

	generateLightMapVertexColorsWithLightsToConsiderObjectsToConsiderVertexAttributeNamed(lightsToConsider: NSArray<MDLLight> | MDLLight[], objectsToConsider: NSArray<MDLObject> | MDLObject[], vertexAttributeName: string): boolean;

	initBoxWithExtentSegmentsInwardNormalsGeometryTypeAllocator(extent: interop.Reference<number>, segments: interop.Reference<number>, inwardNormals: boolean, geometryType: MDLGeometryType, allocator: MDLMeshBufferAllocator | null): this;

	initCapsuleWithExtentCylinderSegmentsHemisphereSegmentsInwardNormalsGeometryTypeAllocator(extent: interop.Reference<number>, segments: interop.Reference<number>, hemisphereSegments: number, inwardNormals: boolean, geometryType: MDLGeometryType, allocator: MDLMeshBufferAllocator | null): this;

	initConeWithExtentSegmentsInwardNormalsCapGeometryTypeAllocator(extent: interop.Reference<number>, segments: interop.Reference<number>, inwardNormals: boolean, cap: boolean, geometryType: MDLGeometryType, allocator: MDLMeshBufferAllocator | null): this;

	initCylinderWithExtentSegmentsInwardNormalsTopCapBottomCapGeometryTypeAllocator(extent: interop.Reference<number>, segments: interop.Reference<number>, inwardNormals: boolean, topCap: boolean, bottomCap: boolean, geometryType: MDLGeometryType, allocator: MDLMeshBufferAllocator | null): this;

	initHemisphereWithExtentSegmentsInwardNormalsCapGeometryTypeAllocator(extent: interop.Reference<number>, segments: interop.Reference<number>, inwardNormals: boolean, cap: boolean, geometryType: MDLGeometryType, allocator: MDLMeshBufferAllocator | null): this;

	initIcosahedronWithExtentInwardNormalsGeometryTypeAllocator(extent: interop.Reference<number>, inwardNormals: boolean, geometryType: MDLGeometryType, allocator: MDLMeshBufferAllocator | null): this;

	initMeshBySubdividingMeshSubmeshIndexSubdivisionLevelsAllocator(mesh: MDLMesh, submeshIndex: number, subdivisionLevels: number, allocator: MDLMeshBufferAllocator | null): this;

	initPlaneWithExtentSegmentsGeometryTypeAllocator(extent: interop.Reference<number>, segments: interop.Reference<number>, geometryType: MDLGeometryType, allocator: MDLMeshBufferAllocator | null): this;

	initSphereWithExtentSegmentsInwardNormalsGeometryTypeAllocator(extent: interop.Reference<number>, segments: interop.Reference<number>, inwardNormals: boolean, geometryType: MDLGeometryType, allocator: MDLMeshBufferAllocator | null): this;

	initWithBufferAllocator(bufferAllocator: MDLMeshBufferAllocator | null): this;

	initWithVertexBufferVertexCountDescriptorSubmeshes(vertexBuffer: MDLMeshBuffer, vertexCount: number, descriptor: MDLVertexDescriptor, submeshes: NSArray<MDLSubmesh> | MDLSubmesh[]): this;

	initWithVertexBuffersVertexCountDescriptorSubmeshes(vertexBuffers: NSArray<MDLMeshBuffer> | MDLMeshBuffer[], vertexCount: number, descriptor: MDLVertexDescriptor, submeshes: NSArray<MDLSubmesh> | MDLSubmesh[]): this;

	/**
	 * @since 9.0
	 * @deprecated 11.0
	 */
	makeVerticesUnique(): void;

	/**
	 * @since 11.0
	 */
	makeVerticesUniqueAndReturnError(error?: interop.Reference<NSError>): boolean;

	removeAttributeNamed(name: string): void;

	replaceAttributeNamedWithData(name: string, newData: MDLVertexAttributeData): void;

	updateAttributeNamedWithData(name: string, newData: MDLVertexAttributeData): void;

	vertexAttributeDataForAttributeNamed(name: string): MDLVertexAttributeData | null;

	vertexAttributeDataForAttributeNamedAsFormat(name: string, format: MDLVertexFormat): MDLVertexAttributeData | null;
}

export namespace MDLMesh {
	/** The initializer token objects MDLMesh answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { boxWithExtent: interop.Reference<number>; segments: interop.Reference<number>; inwardNormals: boolean; geometryType: MDLGeometryType; allocator: MDLMeshBufferAllocator | null; } | { capsuleWithExtent: interop.Reference<number>; cylinderSegments: interop.Reference<number>; hemisphereSegments: number; inwardNormals: boolean; geometryType: MDLGeometryType; allocator: MDLMeshBufferAllocator | null; } | { coneWithExtent: interop.Reference<number>; segments: interop.Reference<number>; inwardNormals: boolean; cap: boolean; geometryType: MDLGeometryType; allocator: MDLMeshBufferAllocator | null; } | { cylinderWithExtent: interop.Reference<number>; segments: interop.Reference<number>; inwardNormals: boolean; topCap: boolean; bottomCap: boolean; geometryType: MDLGeometryType; allocator: MDLMeshBufferAllocator | null; } | { hemisphereWithExtent: interop.Reference<number>; segments: interop.Reference<number>; inwardNormals: boolean; cap: boolean; geometryType: MDLGeometryType; allocator: MDLMeshBufferAllocator | null; } | { icosahedronWithExtent: interop.Reference<number>; inwardNormals: boolean; geometryType: MDLGeometryType; allocator: MDLMeshBufferAllocator | null; } | { meshBySubdividingMesh: MDLMesh; submeshIndex: number; subdivisionLevels: number; allocator: MDLMeshBufferAllocator | null; } | { planeWithExtent: interop.Reference<number>; segments: interop.Reference<number>; geometryType: MDLGeometryType; allocator: MDLMeshBufferAllocator | null; } | { sphereWithExtent: interop.Reference<number>; segments: interop.Reference<number>; inwardNormals: boolean; geometryType: MDLGeometryType; allocator: MDLMeshBufferAllocator | null; } | { bufferAllocator: MDLMeshBufferAllocator | null; } | { vertexBuffer: MDLMeshBuffer; vertexCount: number; descriptor: MDLVertexDescriptor; submeshes: NSArray<MDLSubmesh> | MDLSubmesh[]; } | { vertexBuffers: NSArray<MDLMeshBuffer> | MDLMeshBuffer[]; vertexCount: number; descriptor: MDLVertexDescriptor; submeshes: NSArray<MDLSubmesh> | MDLSubmesh[]; };
}

/**
 * @since 9.0
 */
export interface MDLMeshBuffer extends NSCopying, NSObjectProtocol {

	allocator: MDLMeshBufferAllocator;

	length: number;

	type: MDLMeshBufferType;

	

	fillDataOffset(data: NSData, offset: number): void;

	map(): MDLMeshBufferMap;
}
export var MDLMeshBuffer: {

	prototype: MDLMeshBuffer;
};

/**
 * @since 9.0
 */
export interface MDLMeshBufferAllocator extends NSObjectProtocol {

	newBufferFromZoneDataType(zone: MDLMeshBufferZone | null, data: NSData, type: MDLMeshBufferType): MDLMeshBuffer | null;

	newBufferFromZoneLengthType(zone: MDLMeshBufferZone | null, length: number, type: MDLMeshBufferType): MDLMeshBuffer | null;

	newBufferType(length: number, type: MDLMeshBufferType): MDLMeshBuffer;

	newBufferWithDataType(data: NSData, type: MDLMeshBufferType): MDLMeshBuffer;

	newZone(capacity: number): MDLMeshBufferZone;

	newZoneForBuffersWithSizeAndType(sizes: NSArray<number> | number[], types: NSArray<number> | number[]): MDLMeshBufferZone;
}
export var MDLMeshBufferAllocator: {

	prototype: MDLMeshBufferAllocator;
};

/**
 * @since 9.0
 */
export class MDLMeshBufferData extends NSObject implements MDLMeshBuffer {

	readonly data: NSData;

	readonly allocator: MDLMeshBufferAllocator; // inherited from MDLMeshBuffer

	readonly length: number; // inherited from MDLMeshBuffer

	readonly type: MDLMeshBufferType; // inherited from MDLMeshBuffer

	constructor(); // inherited from NSObject

	constructor(o: { type: MDLMeshBufferType; data: NSData | null; });

	constructor(o: { type: MDLMeshBufferType; length: number; });

	constructor(args: interop.Args<{}, MDLMeshBufferData.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	fillDataOffset(data: NSData, offset: number): void;

	initWithTypeData(type: MDLMeshBufferType, data: NSData | null): this;

	initWithTypeLength(type: MDLMeshBufferType, length: number): this;

	map(): MDLMeshBufferMap;
}

export namespace MDLMeshBufferData {
	/** The initializer token objects MDLMeshBufferData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { type: MDLMeshBufferType; data: NSData | null; } | { type: MDLMeshBufferType; length: number; };
}

/**
 * @since 9.0
 */
export class MDLMeshBufferDataAllocator extends NSObject implements MDLMeshBufferAllocator {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLMeshBufferDataAllocator.Initializers>);

	newBufferFromZoneDataType(zone: MDLMeshBufferZone | null, data: NSData, type: MDLMeshBufferType): MDLMeshBuffer | null;

	newBufferFromZoneLengthType(zone: MDLMeshBufferZone | null, length: number, type: MDLMeshBufferType): MDLMeshBuffer | null;

	newBufferType(length: number, type: MDLMeshBufferType): MDLMeshBuffer;

	newBufferWithDataType(data: NSData, type: MDLMeshBufferType): MDLMeshBuffer;

	newZone(capacity: number): MDLMeshBufferZone;

	newZoneForBuffersWithSizeAndType(sizes: NSArray<number> | number[], types: NSArray<number> | number[]): MDLMeshBufferZone;
}

export namespace MDLMeshBufferDataAllocator {
	/** The initializer token objects MDLMeshBufferDataAllocator answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class MDLMeshBufferMap extends NSObject {

	readonly bytes: interop.Pointer | interop.Reference<any> | null;

	constructor(); // inherited from NSObject

	constructor(o: { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; deallocator: () => void | null; });

	constructor(args: interop.Args<{}, MDLMeshBufferMap.Initializers>);

	initWithBytesDeallocator(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, deallocator: () => void | null): this;
}

export namespace MDLMeshBufferMap {
	/** The initializer token objects MDLMeshBufferMap answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; deallocator: () => void | null; };
}

export const enum MDLMeshBufferType {

	Vertex = 1,

	Index = 2,

	Custom = 3
}

/**
 * @since 9.0
 */
export interface MDLMeshBufferZone extends NSObjectProtocol {

	allocator: MDLMeshBufferAllocator;

	capacity: number;
}
export var MDLMeshBufferZone: {

	prototype: MDLMeshBufferZone;
};

/**
 * @since 11.0
 */
export class MDLMeshBufferZoneDefault extends NSObject implements MDLMeshBufferZone {

	readonly allocator: MDLMeshBufferAllocator; // inherited from MDLMeshBufferZone

	readonly capacity: number; // inherited from MDLMeshBufferZone

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLMeshBufferZoneDefault.Initializers>);
}

export namespace MDLMeshBufferZoneDefault {
	/** The initializer token objects MDLMeshBufferZoneDefault answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export interface MDLNamed {

	name: string;
}
export var MDLNamed: {

	prototype: MDLNamed;
};

/**
 * @since 9.0
 */
export class MDLNoiseTexture extends MDLTexture {

	static irradianceTextureCubeWithTextureNameDimensions(texture: MDLTexture, name: string | null, dimensions: interop.Reference<number>): MDLNoiseTexture; // inherited from MDLTexture

	static irradianceTextureCubeWithTextureNameDimensionsRoughness(texture: MDLTexture, name: string | null, dimensions: interop.Reference<number>, roughness: number): MDLNoiseTexture; // inherited from MDLTexture

	static textureCubeWithImagesNamed(names: NSArray<string> | string[]): MDLNoiseTexture; // inherited from MDLTexture

	static textureCubeWithImagesNamedBundle(names: NSArray<string> | string[], bundleOrNil: NSBundle | null): MDLNoiseTexture; // inherited from MDLTexture

	static textureNamed(name: string): MDLNoiseTexture; // inherited from MDLTexture

	/**
	 * @since 12.0
	 */
	static textureNamedAssetResolver(name: string, resolver: MDLAssetResolver): MDLNoiseTexture; // inherited from MDLTexture

	static textureNamedBundle(name: string, bundleOrNil: NSBundle | null): MDLNoiseTexture; // inherited from MDLTexture

	constructor(); // inherited from NSObject

	/**
	 * @since 11.0
	 */
	constructor(o: { cellularNoiseWithFrequency: number; name: string | null; textureDimensions: interop.Reference<number>; channelEncoding: MDLTextureChannelEncoding; });

	constructor(o: { scalarNoiseWithSmoothness: number; name: string | null; textureDimensions: interop.Reference<number>; channelCount: number; channelEncoding: MDLTextureChannelEncoding; grayscale: boolean; });

	constructor(o: { vectorNoiseWithSmoothness: number; name: string | null; textureDimensions: interop.Reference<number>; channelEncoding: MDLTextureChannelEncoding; });

	constructor(o: { data: NSData | null; topLeftOrigin: boolean; name: string | null; dimensions: interop.Reference<number>; rowStride: number; channelCount: number; channelEncoding: MDLTextureChannelEncoding; isCube: boolean; }); // inherited from MDLTexture

	constructor(args: interop.Args<{}, MDLNoiseTexture.Initializers>);

	/**
	 * @since 11.0
	 */
	initCellularNoiseWithFrequencyNameTextureDimensionsChannelEncoding(frequency: number, name: string | null, textureDimensions: interop.Reference<number>, channelEncoding: MDLTextureChannelEncoding): this;

	initScalarNoiseWithSmoothnessNameTextureDimensionsChannelCountChannelEncodingGrayscale(smoothness: number, name: string | null, textureDimensions: interop.Reference<number>, channelCount: number, channelEncoding: MDLTextureChannelEncoding, grayscale: boolean): this;

	initVectorNoiseWithSmoothnessNameTextureDimensionsChannelEncoding(smoothness: number, name: string | null, textureDimensions: interop.Reference<number>, channelEncoding: MDLTextureChannelEncoding): this;
}

export namespace MDLNoiseTexture {
	/** The initializer token objects MDLNoiseTexture answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { cellularNoiseWithFrequency: number; name: string | null; textureDimensions: interop.Reference<number>; channelEncoding: MDLTextureChannelEncoding; } | { scalarNoiseWithSmoothness: number; name: string | null; textureDimensions: interop.Reference<number>; channelCount: number; channelEncoding: MDLTextureChannelEncoding; grayscale: boolean; } | { vectorNoiseWithSmoothness: number; name: string | null; textureDimensions: interop.Reference<number>; channelEncoding: MDLTextureChannelEncoding; } | { data: NSData | null; topLeftOrigin: boolean; name: string | null; dimensions: interop.Reference<number>; rowStride: number; channelCount: number; channelEncoding: MDLTextureChannelEncoding; isCube: boolean; };
}

/**
 * @since 9.0
 */
export class MDLNormalMapTexture extends MDLTexture {

	static irradianceTextureCubeWithTextureNameDimensions(texture: MDLTexture, name: string | null, dimensions: interop.Reference<number>): MDLNormalMapTexture; // inherited from MDLTexture

	static irradianceTextureCubeWithTextureNameDimensionsRoughness(texture: MDLTexture, name: string | null, dimensions: interop.Reference<number>, roughness: number): MDLNormalMapTexture; // inherited from MDLTexture

	static textureCubeWithImagesNamed(names: NSArray<string> | string[]): MDLNormalMapTexture; // inherited from MDLTexture

	static textureCubeWithImagesNamedBundle(names: NSArray<string> | string[], bundleOrNil: NSBundle | null): MDLNormalMapTexture; // inherited from MDLTexture

	static textureNamed(name: string): MDLNormalMapTexture; // inherited from MDLTexture

	/**
	 * @since 12.0
	 */
	static textureNamedAssetResolver(name: string, resolver: MDLAssetResolver): MDLNormalMapTexture; // inherited from MDLTexture

	static textureNamedBundle(name: string, bundleOrNil: NSBundle | null): MDLNormalMapTexture; // inherited from MDLTexture

	constructor(); // inherited from NSObject

	constructor(o: { byGeneratingNormalMapWithTexture: MDLTexture; name: string | null; smoothness: number; contrast: number; });

	constructor(o: { data: NSData | null; topLeftOrigin: boolean; name: string | null; dimensions: interop.Reference<number>; rowStride: number; channelCount: number; channelEncoding: MDLTextureChannelEncoding; isCube: boolean; }); // inherited from MDLTexture

	constructor(args: interop.Args<{}, MDLNormalMapTexture.Initializers>);

	initByGeneratingNormalMapWithTextureNameSmoothnessContrast(sourceTexture: MDLTexture, name: string | null, smoothness: number, contrast: number): this;
}

export namespace MDLNormalMapTexture {
	/** The initializer token objects MDLNormalMapTexture answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { byGeneratingNormalMapWithTexture: MDLTexture; name: string | null; smoothness: number; contrast: number; } | { data: NSData | null; topLeftOrigin: boolean; name: string | null; dimensions: interop.Reference<number>; rowStride: number; channelCount: number; channelEncoding: MDLTextureChannelEncoding; isCube: boolean; };
}

/**
 * @since 9.0
 */
export class MDLObject extends NSObject implements MDLNamed {

	children: MDLObjectContainerComponent;

	readonly components: NSArray<MDLComponent>;

	hidden: boolean;

	instance: MDLObject | null;

	parent: MDLObject | null;

	readonly path: string;

	transform: MDLTransformComponent | null;

	name: string; // inherited from MDLNamed

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLObject.Initializers>);

	addChild(child: MDLObject): void;

	boundingBoxAtTime(time: number): MDLAxisAlignedBoundingBox;

	componentConformingToProtocol(protocol: any /* Protocol */): MDLComponent | null;

	/**
	 * @since 11.0
	 */
	enumerateChildObjectsOfClassRootUsingBlockStopPointer(objectClass: typeof NSObject, root: MDLObject, block: (p1: MDLObject, p2: interop.Pointer | interop.Reference<boolean> | null) => void, stopPointer: interop.Pointer | interop.Reference<boolean> | ArrayBufferLike | ArrayBufferView): void;

	objectAtPath(path: string): MDLObject;

	objectForKeyedSubscript(key: any /* Protocol */): MDLComponent | null;

	setComponentForProtocol(component: MDLComponent, protocol: any /* Protocol */): void;

	setObjectForKeyedSubscript(obj: MDLComponent | null, key: any /* Protocol */): void;
}

export namespace MDLObject {
	/** The initializer token objects MDLObject answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class MDLObjectContainer extends NSObject implements MDLObjectContainerComponent {

	/**
	 * @since 11.0
	 */
	readonly count: number; // inherited from MDLObjectContainerComponent

	readonly objects: NSArray<MDLObject>; // inherited from MDLObjectContainerComponent
	[index: number]: MDLObject;
	[Symbol.iterator](): Iterator<any>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLObjectContainer.Initializers>);

	addObject(object: MDLObject): void;

	/**
	 * @since 11.0
	 */
	objectAtIndexedSubscript(index: number): MDLObject;

	removeObject(object: MDLObject): void;
}

export namespace MDLObjectContainer {
	/** The initializer token objects MDLObjectContainer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export interface MDLObjectContainerComponent extends MDLComponent, NSFastEnumeration {

	/**
	 * @since 11.0
	 */
	count: number;

	objects: NSArray<MDLObject>;

	addObject(object: MDLObject): void;

	/**
	 * @since 11.0
	 */
	objectAtIndexedSubscript(index: number): MDLObject;

	removeObject(object: MDLObject): void;
}
export var MDLObjectContainerComponent: {

	prototype: MDLObjectContainerComponent;
};

/**
 * @since 11.0
 */
export class MDLPackedJointAnimation extends MDLObject implements MDLJointAnimation, NSCopying {

	readonly jointPaths: NSArray<string>;

	readonly rotations: MDLAnimatedQuaternionArray;

	readonly scales: MDLAnimatedVector3Array;

	readonly translations: MDLAnimatedVector3Array;

	constructor(); // inherited from NSObject

	constructor(o: { name: string; jointPaths: NSArray<string> | string[]; });

	constructor(args: interop.Args<{}, MDLPackedJointAnimation.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithNameJointPaths(name: string, jointPaths: NSArray<string> | string[]): this;
}

export namespace MDLPackedJointAnimation {
	/** The initializer token objects MDLPackedJointAnimation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { name: string; jointPaths: NSArray<string> | string[]; };
}

/**
 * @since 11.0
 */
export class MDLPathAssetResolver extends NSObject implements MDLAssetResolver {

	path: string;

	constructor(); // inherited from NSObject

	constructor(o: { path: string; });

	constructor(args: interop.Args<{}, MDLPathAssetResolver.Initializers>);

	canResolveAssetNamed(name: string): boolean;

	initWithPath(path: string): this;

	resolveAssetNamed(name: string): NSURL;
}

export namespace MDLPathAssetResolver {
	/** The initializer token objects MDLPathAssetResolver answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { path: string; };
}

/**
 * @since 9.0
 */
export class MDLPhotometricLight extends MDLPhysicallyPlausibleLight {

	readonly lightCubeMap: MDLTexture | null;

	readonly sphericalHarmonicsCoefficients: NSData | null;

	readonly sphericalHarmonicsLevel: number;

	constructor(); // inherited from NSObject

	constructor(o: { IESProfile: NSURL; });

	constructor(args: interop.Args<{}, MDLPhotometricLight.Initializers>);

	generateCubemapFromLight(textureSize: number): void;

	generateSphericalHarmonicsFromLight(sphericalHarmonicsLevel: number): void;

	/**
	 * @since 11.0
	 */
	generateTexture(textureSize: number): MDLTexture;

	initWithIESProfile(URL: NSURL): this;
}

export namespace MDLPhotometricLight {
	/** The initializer token objects MDLPhotometricLight answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { IESProfile: NSURL; };
}

/**
 * @since 9.0
 */
export class MDLPhysicallyPlausibleLight extends MDLLight {

	attenuationEndDistance: number;

	attenuationStartDistance: number;

	color: any | null;

	innerConeAngle: number;

	lumens: number;

	outerConeAngle: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLPhysicallyPlausibleLight.Initializers>);

	setColorByTemperature(temperature: number): void;
}

export namespace MDLPhysicallyPlausibleLight {
	/** The initializer token objects MDLPhysicallyPlausibleLight answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class MDLPhysicallyPlausibleScatteringFunction extends MDLScatteringFunction {

	readonly anisotropic: MDLMaterialProperty;

	readonly anisotropicRotation: MDLMaterialProperty;

	readonly clearcoat: MDLMaterialProperty;

	readonly clearcoatGloss: MDLMaterialProperty;

	readonly metallic: MDLMaterialProperty;

	readonly roughness: MDLMaterialProperty;

	readonly sheen: MDLMaterialProperty;

	readonly sheenTint: MDLMaterialProperty;

	readonly specularAmount: MDLMaterialProperty;

	readonly specularTint: MDLMaterialProperty;

	readonly subsurface: MDLMaterialProperty;

	readonly version: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLPhysicallyPlausibleScatteringFunction.Initializers>);
}

export namespace MDLPhysicallyPlausibleScatteringFunction {
	/** The initializer token objects MDLPhysicallyPlausibleScatteringFunction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum MDLProbePlacement {

	UniformGrid = 0,

	IrradianceDistribution = 1
}

/**
 * @since 11.0
 */
export class MDLRelativeAssetResolver extends NSObject implements MDLAssetResolver {

	asset: MDLAsset | null;

	constructor(); // inherited from NSObject

	constructor(o: { asset: MDLAsset; });

	constructor(args: interop.Args<{}, MDLRelativeAssetResolver.Initializers>);

	canResolveAssetNamed(name: string): boolean;

	initWithAsset(asset: MDLAsset): this;

	resolveAssetNamed(name: string): NSURL;
}

export namespace MDLRelativeAssetResolver {
	/** The initializer token objects MDLRelativeAssetResolver answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { asset: MDLAsset; };
}

/**
 * @since 9.0
 */
export class MDLScatteringFunction extends NSObject implements MDLNamed {

	readonly ambientOcclusion: MDLMaterialProperty;

	readonly ambientOcclusionScale: MDLMaterialProperty;

	readonly baseColor: MDLMaterialProperty;

	readonly emission: MDLMaterialProperty;

	readonly interfaceIndexOfRefraction: MDLMaterialProperty;

	readonly materialIndexOfRefraction: MDLMaterialProperty;

	readonly normal: MDLMaterialProperty;

	readonly specular: MDLMaterialProperty;

	name: string; // inherited from MDLNamed

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLScatteringFunction.Initializers>);
}

export namespace MDLScatteringFunction {
	/** The initializer token objects MDLScatteringFunction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MDLSkeleton extends MDLObject implements NSCopying {

	readonly jointBindTransforms: MDLMatrix4x4Array;

	readonly jointPaths: NSArray<string>;

	readonly jointRestTransforms: MDLMatrix4x4Array;

	constructor(); // inherited from NSObject

	constructor(o: { name: string; jointPaths: NSArray<string> | string[]; });

	constructor(args: interop.Args<{}, MDLSkeleton.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithNameJointPaths(name: string, jointPaths: NSArray<string> | string[]): this;
}

export namespace MDLSkeleton {
	/** The initializer token objects MDLSkeleton answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { name: string; jointPaths: NSArray<string> | string[]; };
}

/**
 * @since 9.0
 */
export class MDLSkyCubeTexture extends MDLTexture {

	static irradianceTextureCubeWithTextureNameDimensions(texture: MDLTexture, name: string | null, dimensions: interop.Reference<number>): MDLSkyCubeTexture; // inherited from MDLTexture

	static irradianceTextureCubeWithTextureNameDimensionsRoughness(texture: MDLTexture, name: string | null, dimensions: interop.Reference<number>, roughness: number): MDLSkyCubeTexture; // inherited from MDLTexture

	static textureCubeWithImagesNamed(names: NSArray<string> | string[]): MDLSkyCubeTexture; // inherited from MDLTexture

	static textureCubeWithImagesNamedBundle(names: NSArray<string> | string[], bundleOrNil: NSBundle | null): MDLSkyCubeTexture; // inherited from MDLTexture

	static textureNamed(name: string): MDLSkyCubeTexture; // inherited from MDLTexture

	/**
	 * @since 12.0
	 */
	static textureNamedAssetResolver(name: string, resolver: MDLAssetResolver): MDLSkyCubeTexture; // inherited from MDLTexture

	static textureNamedBundle(name: string, bundleOrNil: NSBundle | null): MDLSkyCubeTexture; // inherited from MDLTexture

	brightness: number;

	contrast: number;

	exposure: number;

	gamma: number;

	groundAlbedo: number;

	groundColor: any | null;

	highDynamicRangeCompression: interop.Reference<number>;

	horizonElevation: number;

	saturation: number;

	/**
	 * @since 11.0
	 */
	sunAzimuth: number;

	sunElevation: number;

	turbidity: number;

	upperAtmosphereScattering: number;

	constructor(); // inherited from NSObject

	constructor(o: { data: NSData | null; topLeftOrigin: boolean; name: string | null; dimensions: interop.Reference<number>; rowStride: number; channelCount: number; channelEncoding: MDLTextureChannelEncoding; isCube: boolean; }); // inherited from MDLTexture

	/**
	 * @since 11.0
	 */
	constructor(o: { name: string | null; channelEncoding: MDLTextureChannelEncoding; textureDimensions: interop.Reference<number>; turbidity: number; sunElevation: number; sunAzimuth: number; upperAtmosphereScattering: number; groundAlbedo: number; });

	constructor(o: { name: string | null; channelEncoding: MDLTextureChannelEncoding; textureDimensions: interop.Reference<number>; turbidity: number; sunElevation: number; upperAtmosphereScattering: number; groundAlbedo: number; });

	constructor(args: interop.Args<{}, MDLSkyCubeTexture.Initializers>);

	/**
	 * @since 11.0
	 */
	initWithNameChannelEncodingTextureDimensionsTurbiditySunElevationSunAzimuthUpperAtmosphereScatteringGroundAlbedo(name: string | null, channelEncoding: MDLTextureChannelEncoding, textureDimensions: interop.Reference<number>, turbidity: number, sunElevation: number, sunAzimuth: number, upperAtmosphereScattering: number, groundAlbedo: number): this;

	initWithNameChannelEncodingTextureDimensionsTurbiditySunElevationUpperAtmosphereScatteringGroundAlbedo(name: string | null, channelEncoding: MDLTextureChannelEncoding, textureDimensions: interop.Reference<number>, turbidity: number, sunElevation: number, upperAtmosphereScattering: number, groundAlbedo: number): this;

	updateTexture(): void;
}

export namespace MDLSkyCubeTexture {
	/** The initializer token objects MDLSkyCubeTexture answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { data: NSData | null; topLeftOrigin: boolean; name: string | null; dimensions: interop.Reference<number>; rowStride: number; channelCount: number; channelEncoding: MDLTextureChannelEncoding; isCube: boolean; } | { name: string | null; channelEncoding: MDLTextureChannelEncoding; textureDimensions: interop.Reference<number>; turbidity: number; sunElevation: number; sunAzimuth: number; upperAtmosphereScattering: number; groundAlbedo: number; } | { name: string | null; channelEncoding: MDLTextureChannelEncoding; textureDimensions: interop.Reference<number>; turbidity: number; sunElevation: number; upperAtmosphereScattering: number; groundAlbedo: number; };
}

/**
 * @since 9.0
 */
export class MDLStereoscopicCamera extends MDLCamera {

	interPupillaryDistance: number;

	readonly leftProjectionMatrix: simd_float4x4;

	leftVergence: number;

	readonly leftViewMatrix: simd_float4x4;

	overlap: number;

	readonly rightProjectionMatrix: simd_float4x4;

	rightVergence: number;

	readonly rightViewMatrix: simd_float4x4;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLStereoscopicCamera.Initializers>);
}

export namespace MDLStereoscopicCamera {
	/** The initializer token objects MDLStereoscopicCamera answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class MDLSubmesh extends NSObject implements MDLNamed {

	readonly geometryType: MDLGeometryType;

	readonly indexBuffer: MDLMeshBuffer;

	readonly indexCount: number;

	readonly indexType: MDLIndexBitDepth;

	material: MDLMaterial | null;

	topology: MDLSubmeshTopology | null;

	name: string; // inherited from MDLNamed

	constructor(); // inherited from NSObject

	constructor(o: { indexBuffer: MDLMeshBuffer; indexCount: number; indexType: MDLIndexBitDepth; geometryType: MDLGeometryType; material: MDLMaterial | null; });

	constructor(o: { MDLSubmesh: MDLSubmesh; indexType: MDLIndexBitDepth; geometryType: MDLGeometryType; });

	constructor(o: { name: string; indexBuffer: MDLMeshBuffer; indexCount: number; indexType: MDLIndexBitDepth; geometryType: MDLGeometryType; material: MDLMaterial | null; });

	constructor(o: { name: string; indexBuffer: MDLMeshBuffer; indexCount: number; indexType: MDLIndexBitDepth; geometryType: MDLGeometryType; material: MDLMaterial | null; topology: MDLSubmeshTopology | null; });

	constructor(args: interop.Args<{}, MDLSubmesh.Initializers>);

	indexBufferAsIndexType(indexType: MDLIndexBitDepth): MDLMeshBuffer;

	initWithIndexBufferIndexCountIndexTypeGeometryTypeMaterial(indexBuffer: MDLMeshBuffer, indexCount: number, indexType: MDLIndexBitDepth, geometryType: MDLGeometryType, material: MDLMaterial | null): this;

	initWithMDLSubmeshIndexTypeGeometryType(submesh: MDLSubmesh, indexType: MDLIndexBitDepth, geometryType: MDLGeometryType): this;

	initWithNameIndexBufferIndexCountIndexTypeGeometryTypeMaterial(name: string, indexBuffer: MDLMeshBuffer, indexCount: number, indexType: MDLIndexBitDepth, geometryType: MDLGeometryType, material: MDLMaterial | null): this;

	initWithNameIndexBufferIndexCountIndexTypeGeometryTypeMaterialTopology(name: string, indexBuffer: MDLMeshBuffer, indexCount: number, indexType: MDLIndexBitDepth, geometryType: MDLGeometryType, material: MDLMaterial | null, topology: MDLSubmeshTopology | null): this;
}

export namespace MDLSubmesh {
	/** The initializer token objects MDLSubmesh answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { indexBuffer: MDLMeshBuffer; indexCount: number; indexType: MDLIndexBitDepth; geometryType: MDLGeometryType; material: MDLMaterial | null; } | { MDLSubmesh: MDLSubmesh; indexType: MDLIndexBitDepth; geometryType: MDLGeometryType; } | { name: string; indexBuffer: MDLMeshBuffer; indexCount: number; indexType: MDLIndexBitDepth; geometryType: MDLGeometryType; material: MDLMaterial | null; } | { name: string; indexBuffer: MDLMeshBuffer; indexCount: number; indexType: MDLIndexBitDepth; geometryType: MDLGeometryType; material: MDLMaterial | null; topology: MDLSubmeshTopology | null; };
}

/**
 * @since 9.0
 */
export class MDLSubmeshTopology extends NSObject {

	edgeCreaseCount: number;

	edgeCreaseIndices: MDLMeshBuffer | null;

	edgeCreases: MDLMeshBuffer | null;

	faceCount: number;

	faceTopology: MDLMeshBuffer | null;

	holeCount: number;

	holes: MDLMeshBuffer | null;

	vertexCreaseCount: number;

	vertexCreaseIndices: MDLMeshBuffer | null;

	vertexCreases: MDLMeshBuffer | null;

	constructor(); // inherited from NSObject

	constructor(o: { submesh: MDLSubmesh; });

	constructor(args: interop.Args<{}, MDLSubmeshTopology.Initializers>);

	initWithSubmesh(submesh: MDLSubmesh): this;
}

export namespace MDLSubmeshTopology {
	/** The initializer token objects MDLSubmeshTopology answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { submesh: MDLSubmesh; };
}

/**
 * @since 9.0
 */
export class MDLTexture extends NSObject implements MDLNamed {

	static irradianceTextureCubeWithTextureNameDimensions(texture: MDLTexture, name: string | null, dimensions: interop.Reference<number>): MDLTexture;

	static irradianceTextureCubeWithTextureNameDimensionsRoughness(texture: MDLTexture, name: string | null, dimensions: interop.Reference<number>, roughness: number): MDLTexture;

	static textureCubeWithImagesNamed(names: NSArray<string> | string[]): MDLTexture;

	static textureCubeWithImagesNamedBundle(names: NSArray<string> | string[], bundleOrNil: NSBundle | null): MDLTexture;

	static textureNamed(name: string): MDLTexture;

	/**
	 * @since 12.0
	 */
	static textureNamedAssetResolver(name: string, resolver: MDLAssetResolver): MDLTexture;

	static textureNamedBundle(name: string, bundleOrNil: NSBundle | null): MDLTexture;

	readonly channelCount: number;

	readonly channelEncoding: MDLTextureChannelEncoding;

	readonly dimensions: interop.Reference<number>;

	hasAlphaValues: boolean;

	isCube: boolean;

	readonly mipLevelCount: number;

	readonly rowStride: number;

	name: string; // inherited from MDLNamed

	constructor(); // inherited from NSObject

	constructor(o: { data: NSData | null; topLeftOrigin: boolean; name: string | null; dimensions: interop.Reference<number>; rowStride: number; channelCount: number; channelEncoding: MDLTextureChannelEncoding; isCube: boolean; });

	constructor(args: interop.Args<{}, MDLTexture.Initializers>);

	imageFromTexture(): any | null;

	/**
	 * @since 11.0
	 */
	imageFromTextureAtLevel(level: number): any | null;

	initWithDataTopLeftOriginNameDimensionsRowStrideChannelCountChannelEncodingIsCube(pixelData: NSData | null, topLeftOrigin: boolean, name: string | null, dimensions: interop.Reference<number>, rowStride: number, channelCount: number, channelEncoding: MDLTextureChannelEncoding, isCube: boolean): this;

	texelDataWithBottomLeftOrigin(): NSData | null;

	texelDataWithBottomLeftOriginAtMipLevelCreate(level: number, create: boolean): NSData | null;

	texelDataWithTopLeftOrigin(): NSData | null;

	texelDataWithTopLeftOriginAtMipLevelCreate(level: number, create: boolean): NSData | null;

	writeToURL(URL: NSURL): boolean;

	/**
	 * @since 11.0
	 */
	writeToURLLevel(URL: NSURL, level: number): boolean;

	writeToURLType(nsurl: NSURL, type: string): boolean;

	/**
	 * @since 11.0
	 */
	writeToURLTypeLevel(nsurl: NSURL, type: string, level: number): boolean;
}

export namespace MDLTexture {
	/** The initializer token objects MDLTexture answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { data: NSData | null; topLeftOrigin: boolean; name: string | null; dimensions: interop.Reference<number>; rowStride: number; channelCount: number; channelEncoding: MDLTextureChannelEncoding; isCube: boolean; };
}

export const enum MDLTextureChannelEncoding {

	UInt8 = 1,

	Uint8 = 1,

	UInt16 = 2,

	Uint16 = 2,

	UInt24 = 3,

	Uint24 = 3,

	UInt32 = 4,

	Uint32 = 4,

	Float16 = 258,

	Float16SR = 770,

	Float32 = 260
}

/**
 * @since 9.0
 */
export class MDLTextureFilter extends NSObject {

	magFilter: MDLMaterialTextureFilterMode;

	minFilter: MDLMaterialTextureFilterMode;

	mipFilter: MDLMaterialMipMapFilterMode;

	rWrapMode: MDLMaterialTextureWrapMode;

	sWrapMode: MDLMaterialTextureWrapMode;

	tWrapMode: MDLMaterialTextureWrapMode;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLTextureFilter.Initializers>);
}

export namespace MDLTextureFilter {
	/** The initializer token objects MDLTextureFilter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class MDLTextureSampler extends NSObject {

	hardwareFilter: MDLTextureFilter | null;

	texture: MDLTexture | null;

	transform: MDLTransform | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLTextureSampler.Initializers>);
}

export namespace MDLTextureSampler {
	/** The initializer token objects MDLTextureSampler answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class MDLTransform extends NSObject implements MDLTransformComponent, NSCopying {

	static globalTransformWithObjectAtTime(object: MDLObject, time: number): simd_float4x4;

	rotation: interop.Reference<number>;

	scale: interop.Reference<number>;

	shear: interop.Reference<number>;

	translation: interop.Reference<number>;

	readonly keyTimes: NSArray<number>; // inherited from MDLTransformComponent

	matrix: simd_float4x4; // inherited from MDLTransformComponent

	readonly maximumTime: number; // inherited from MDLTransformComponent

	readonly minimumTime: number; // inherited from MDLTransformComponent

	resetsTransform: boolean; // inherited from MDLTransformComponent

	constructor(); // inherited from NSObject

	/**
	 * @since 9.0
	 * @deprecated 11.0
	 */
	constructor(o: { identity: void; });

	constructor(o: { matrix: simd_float4x4; });

	constructor(o: { matrix: simd_float4x4; resetsTransform: boolean; });

	constructor(o: { transformComponent: MDLTransformComponent; });

	constructor(o: { transformComponent: MDLTransformComponent; resetsTransform: boolean; });

	constructor(args: interop.Args<{}, MDLTransform.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 9.0
	 * @deprecated 11.0
	 */
	initWithIdentity(): this;

	initWithMatrix(matrix: simd_float4x4): this;

	initWithMatrixResetsTransform(matrix: simd_float4x4, resetsTransform: boolean): this;

	initWithTransformComponent(component: MDLTransformComponent): this;

	initWithTransformComponentResetsTransform(component: MDLTransformComponent, resetsTransform: boolean): this;

	localTransformAtTime(time: number): simd_float4x4;

	rotationAtTime(time: number): interop.Reference<number>;

	rotationMatrixAtTime(time: number): simd_float4x4;

	scaleAtTime(time: number): interop.Reference<number>;

	setIdentity(): void;

	setLocalTransform(transform: simd_float4x4): void;

	setLocalTransformForTime(transform: simd_float4x4, time: number): void;

	/**
	 * @since 11.0
	 */
	setMatrixForTime(matrix: simd_float4x4, time: number): void;

	setRotationForTime(rotation: interop.Reference<number>, time: number): void;

	setScaleForTime(scale: interop.Reference<number>, time: number): void;

	setShearForTime(shear: interop.Reference<number>, time: number): void;

	setTranslationForTime(translation: interop.Reference<number>, time: number): void;

	shearAtTime(time: number): interop.Reference<number>;

	translationAtTime(time: number): interop.Reference<number>;
}

export namespace MDLTransform {
	/** The initializer token objects MDLTransform answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { identity: void; } | { matrix: simd_float4x4; } | { matrix: simd_float4x4; resetsTransform: boolean; } | { transformComponent: MDLTransformComponent; } | { transformComponent: MDLTransformComponent; resetsTransform: boolean; };
}

/**
 * @since 9.0
 */
export interface MDLTransformComponent extends MDLComponent {

	keyTimes: NSArray<number>;

	matrix: simd_float4x4;

	maximumTime: number;

	minimumTime: number;

	resetsTransform: boolean;

	localTransformAtTime?(time: number): simd_float4x4;

	setLocalTransform?(transform: simd_float4x4): void;

	setLocalTransformForTime?(transform: simd_float4x4, time: number): void;
}
export var MDLTransformComponent: {

	prototype: MDLTransformComponent;

	globalTransformWithObjectAtTime?(object: MDLObject, time: number): simd_float4x4;
};

/**
 * @since 11.0
 */
export class MDLTransformMatrixOp extends NSObject implements MDLTransformOp {

	readonly animatedValue: MDLAnimatedMatrix4x4;

	readonly name: string; // inherited from MDLTransformOp

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLTransformMatrixOp.Initializers>);

	IsInverseOp(): boolean;

	double4x4AtTime(time: number): simd_double4x4;

	float4x4AtTime(time: number): simd_float4x4;
}

export namespace MDLTransformMatrixOp {
	/** The initializer token objects MDLTransformMatrixOp answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export interface MDLTransformOp {

	name: string;

	IsInverseOp(): boolean;

	double4x4AtTime(time: number): simd_double4x4;

	float4x4AtTime(time: number): simd_float4x4;
}
export var MDLTransformOp: {

	prototype: MDLTransformOp;
};

export const enum MDLTransformOpRotationOrder {

	XYZ = 1,

	XZY = 2,

	YXZ = 3,

	YZX = 4,

	ZXY = 5,

	ZYX = 6
}

/**
 * @since 12.0
 */
export class MDLTransformOrientOp extends NSObject implements MDLTransformOp {

	readonly animatedValue: MDLAnimatedQuaternion;

	readonly name: string; // inherited from MDLTransformOp

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLTransformOrientOp.Initializers>);

	IsInverseOp(): boolean;

	double4x4AtTime(time: number): simd_double4x4;

	float4x4AtTime(time: number): simd_float4x4;
}

export namespace MDLTransformOrientOp {
	/** The initializer token objects MDLTransformOrientOp answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MDLTransformRotateOp extends NSObject implements MDLTransformOp {

	readonly animatedValue: MDLAnimatedVector3;

	readonly name: string; // inherited from MDLTransformOp

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLTransformRotateOp.Initializers>);

	IsInverseOp(): boolean;

	double4x4AtTime(time: number): simd_double4x4;

	float4x4AtTime(time: number): simd_float4x4;
}

export namespace MDLTransformRotateOp {
	/** The initializer token objects MDLTransformRotateOp answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MDLTransformRotateXOp extends NSObject implements MDLTransformOp {

	readonly animatedValue: MDLAnimatedScalar;

	readonly name: string; // inherited from MDLTransformOp

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLTransformRotateXOp.Initializers>);

	IsInverseOp(): boolean;

	double4x4AtTime(time: number): simd_double4x4;

	float4x4AtTime(time: number): simd_float4x4;
}

export namespace MDLTransformRotateXOp {
	/** The initializer token objects MDLTransformRotateXOp answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MDLTransformRotateYOp extends NSObject implements MDLTransformOp {

	readonly animatedValue: MDLAnimatedScalar;

	readonly name: string; // inherited from MDLTransformOp

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLTransformRotateYOp.Initializers>);

	IsInverseOp(): boolean;

	double4x4AtTime(time: number): simd_double4x4;

	float4x4AtTime(time: number): simd_float4x4;
}

export namespace MDLTransformRotateYOp {
	/** The initializer token objects MDLTransformRotateYOp answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MDLTransformRotateZOp extends NSObject implements MDLTransformOp {

	readonly animatedValue: MDLAnimatedScalar;

	readonly name: string; // inherited from MDLTransformOp

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLTransformRotateZOp.Initializers>);

	IsInverseOp(): boolean;

	double4x4AtTime(time: number): simd_double4x4;

	float4x4AtTime(time: number): simd_float4x4;
}

export namespace MDLTransformRotateZOp {
	/** The initializer token objects MDLTransformRotateZOp answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MDLTransformScaleOp extends NSObject implements MDLTransformOp {

	readonly animatedValue: MDLAnimatedVector3;

	readonly name: string; // inherited from MDLTransformOp

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLTransformScaleOp.Initializers>);

	IsInverseOp(): boolean;

	double4x4AtTime(time: number): simd_double4x4;

	float4x4AtTime(time: number): simd_float4x4;
}

export namespace MDLTransformScaleOp {
	/** The initializer token objects MDLTransformScaleOp answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MDLTransformStack extends NSObject implements MDLTransformComponent, NSCopying {

	static globalTransformWithObjectAtTime(object: MDLObject, time: number): simd_float4x4;

	readonly transformOps: NSArray<MDLTransformOp>;

	readonly keyTimes: NSArray<number>; // inherited from MDLTransformComponent

	matrix: simd_float4x4; // inherited from MDLTransformComponent

	readonly maximumTime: number; // inherited from MDLTransformComponent

	readonly minimumTime: number; // inherited from MDLTransformComponent

	resetsTransform: boolean; // inherited from MDLTransformComponent

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLTransformStack.Initializers>);

	addMatrixOpInverse(animatedValueName: string, inverse: boolean): MDLTransformMatrixOp;

	addOrientOpInverse(animatedValueName: string, inverse: boolean): MDLTransformOrientOp;

	addRotateOpOrderInverse(animatedValueName: string, order: MDLTransformOpRotationOrder, inverse: boolean): MDLTransformRotateOp;

	addRotateXOpInverse(animatedValueName: string, inverse: boolean): MDLTransformRotateXOp;

	addRotateYOpInverse(animatedValueName: string, inverse: boolean): MDLTransformRotateYOp;

	addRotateZOpInverse(animatedValueName: string, inverse: boolean): MDLTransformRotateZOp;

	addScaleOpInverse(animatedValueName: string, inverse: boolean): MDLTransformScaleOp;

	addTranslateOpInverse(animatedValueName: string, inverse: boolean): MDLTransformTranslateOp;

	animatedValueWithName(name: string): MDLAnimatedValue;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	count(): number;

	double4x4AtTime(time: number): simd_double4x4;

	float4x4AtTime(time: number): simd_float4x4;

	localTransformAtTime(time: number): simd_float4x4;

	setLocalTransform(transform: simd_float4x4): void;

	setLocalTransformForTime(transform: simd_float4x4, time: number): void;
}

export namespace MDLTransformStack {
	/** The initializer token objects MDLTransformStack answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class MDLTransformTranslateOp extends NSObject implements MDLTransformOp {

	readonly animatedValue: MDLAnimatedVector3;

	readonly name: string; // inherited from MDLTransformOp

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLTransformTranslateOp.Initializers>);

	IsInverseOp(): boolean;

	double4x4AtTime(time: number): simd_double4x4;

	float4x4AtTime(time: number): simd_float4x4;
}

export namespace MDLTransformTranslateOp {
	/** The initializer token objects MDLTransformTranslateOp answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class MDLURLTexture extends MDLTexture {

	static irradianceTextureCubeWithTextureNameDimensions(texture: MDLTexture, name: string | null, dimensions: interop.Reference<number>): MDLURLTexture; // inherited from MDLTexture

	static irradianceTextureCubeWithTextureNameDimensionsRoughness(texture: MDLTexture, name: string | null, dimensions: interop.Reference<number>, roughness: number): MDLURLTexture; // inherited from MDLTexture

	static textureCubeWithImagesNamed(names: NSArray<string> | string[]): MDLURLTexture; // inherited from MDLTexture

	static textureCubeWithImagesNamedBundle(names: NSArray<string> | string[], bundleOrNil: NSBundle | null): MDLURLTexture; // inherited from MDLTexture

	static textureNamed(name: string): MDLURLTexture; // inherited from MDLTexture

	/**
	 * @since 12.0
	 */
	static textureNamedAssetResolver(name: string, resolver: MDLAssetResolver): MDLURLTexture; // inherited from MDLTexture

	static textureNamedBundle(name: string, bundleOrNil: NSBundle | null): MDLURLTexture; // inherited from MDLTexture

	URL: NSURL;

	constructor(); // inherited from NSObject

	constructor(o: { data: NSData | null; topLeftOrigin: boolean; name: string | null; dimensions: interop.Reference<number>; rowStride: number; channelCount: number; channelEncoding: MDLTextureChannelEncoding; isCube: boolean; }); // inherited from MDLTexture

	constructor(o: { URL: NSURL; name: string | null; });

	constructor(args: interop.Args<{}, MDLURLTexture.Initializers>);

	initWithURLName(URL: NSURL, name: string | null): this;
}

export namespace MDLURLTexture {
	/** The initializer token objects MDLURLTexture answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { data: NSData | null; topLeftOrigin: boolean; name: string | null; dimensions: interop.Reference<number>; rowStride: number; channelCount: number; channelEncoding: MDLTextureChannelEncoding; isCube: boolean; } | { URL: NSURL; name: string | null; };
}

/**
 * @since 18.0
 */
export class MDLUtility extends NSObject {

	static convertToUSDZWriteToURL(inputURL: NSURL, outputURL: NSURL): void;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLUtility.Initializers>);
}

export namespace MDLUtility {
	/** The initializer token objects MDLUtility answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export class MDLVertexAttribute extends NSObject implements NSCopying {

	bufferIndex: number;

	format: MDLVertexFormat;

	initializationValue: interop.Reference<number>;

	name: string;

	offset: number;

	time: number;

	constructor(); // inherited from NSObject

	constructor(o: { name: string; format: MDLVertexFormat; offset: number; bufferIndex: number; });

	constructor(args: interop.Args<{}, MDLVertexAttribute.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithNameFormatOffsetBufferIndex(name: string, format: MDLVertexFormat, offset: number, bufferIndex: number): this;
}

export namespace MDLVertexAttribute {
	/** The initializer token objects MDLVertexAttribute answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { name: string; format: MDLVertexFormat; offset: number; bufferIndex: number; };
}

export var MDLVertexAttributeAnisotropy: string;

export var MDLVertexAttributeBinormal: string;

export var MDLVertexAttributeBitangent: string;

export var MDLVertexAttributeColor: string;

/**
 * @since 9.0
 */
export class MDLVertexAttributeData extends NSObject {

	/**
	 * @since 11.0
	 */
	bufferSize: number;

	dataStart: interop.Pointer | interop.Reference<any> | null;

	format: MDLVertexFormat;

	map: MDLMeshBufferMap;

	stride: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, MDLVertexAttributeData.Initializers>);
}

export namespace MDLVertexAttributeData {
	/** The initializer token objects MDLVertexAttributeData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export var MDLVertexAttributeEdgeCrease: string;

export var MDLVertexAttributeJointIndices: string;

export var MDLVertexAttributeJointWeights: string;

export var MDLVertexAttributeNormal: string;

export var MDLVertexAttributeOcclusionValue: string;

export var MDLVertexAttributePosition: string;

export var MDLVertexAttributeShadingBasisU: string;

export var MDLVertexAttributeShadingBasisV: string;

export var MDLVertexAttributeSubdivisionStencil: string;

export var MDLVertexAttributeTangent: string;

export var MDLVertexAttributeTextureCoordinate: string;

/**
 * @since 9.0
 */
export class MDLVertexBufferLayout extends NSObject implements NSCopying {

	stride: number;

	constructor(); // inherited from NSObject

	constructor(o: { stride: number; });

	constructor(args: interop.Args<{}, MDLVertexBufferLayout.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithStride(stride: number): this;
}

export namespace MDLVertexBufferLayout {
	/** The initializer token objects MDLVertexBufferLayout answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { stride: number; };
}

/**
 * @since 9.0
 */
export class MDLVertexDescriptor extends NSObject implements NSCopying {

	attributes: NSMutableArray<MDLVertexAttribute>;

	layouts: NSMutableArray<MDLVertexBufferLayout>;

	constructor(); // inherited from NSObject

	constructor(o: { vertexDescriptor: MDLVertexDescriptor; });

	constructor(args: interop.Args<{}, MDLVertexDescriptor.Initializers>);

	addOrReplaceAttribute(attribute: MDLVertexAttribute): void;

	attributeNamed(name: string): MDLVertexAttribute | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithVertexDescriptor(vertexDescriptor: MDLVertexDescriptor): this;

	removeAttributeNamed(name: string): void;

	reset(): void;

	setPackedOffsets(): void;

	setPackedStrides(): void;
}

export namespace MDLVertexDescriptor {
	/** The initializer token objects MDLVertexDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { vertexDescriptor: MDLVertexDescriptor; };
}

export const enum MDLVertexFormat {

	Invalid = 0,

	PackedBit = 4096,

	UCharBits = 65536,

	CharBits = 131072,

	UCharNormalizedBits = 196608,

	CharNormalizedBits = 262144,

	UShortBits = 327680,

	ShortBits = 393216,

	UShortNormalizedBits = 458752,

	ShortNormalizedBits = 524288,

	UIntBits = 589824,

	IntBits = 655360,

	HalfBits = 720896,

	FloatBits = 786432,

	UChar = 65537,

	UChar2 = 65538,

	UChar3 = 65539,

	UChar4 = 65540,

	Char = 131073,

	Char2 = 131074,

	Char3 = 131075,

	Char4 = 131076,

	UCharNormalized = 196609,

	UChar2Normalized = 196610,

	UChar3Normalized = 196611,

	UChar4Normalized = 196612,

	CharNormalized = 262145,

	Char2Normalized = 262146,

	Char3Normalized = 262147,

	Char4Normalized = 262148,

	UShort = 327681,

	UShort2 = 327682,

	UShort3 = 327683,

	UShort4 = 327684,

	Short = 393217,

	Short2 = 393218,

	Short3 = 393219,

	Short4 = 393220,

	UShortNormalized = 458753,

	UShort2Normalized = 458754,

	UShort3Normalized = 458755,

	UShort4Normalized = 458756,

	ShortNormalized = 524289,

	Short2Normalized = 524290,

	Short3Normalized = 524291,

	Short4Normalized = 524292,

	UInt = 589825,

	UInt2 = 589826,

	UInt3 = 589827,

	UInt4 = 589828,

	Int = 655361,

	Int2 = 655362,

	Int3 = 655363,

	Int4 = 655364,

	Half = 720897,

	Half2 = 720898,

	Half3 = 720899,

	Half4 = 720900,

	Float = 786433,

	Float2 = 786434,

	Float3 = 786435,

	Float4 = 786436,

	Int1010102Normalized = 659460,

	UInt1010102Normalized = 593924
}

/**
 * @since 9.0
 */
export class MDLVoxelArray extends MDLObject {

	readonly boundingBox: MDLAxisAlignedBoundingBox;

	readonly count: number;

	readonly isValidSignedShellField: boolean;

	shellFieldExteriorThickness: number;

	shellFieldInteriorThickness: number;

	readonly voxelIndexExtent: MDLVoxelIndexExtent;

	constructor(); // inherited from NSObject

	constructor(o: { asset: MDLAsset; divisions: number; patchRadius: number; });

	constructor(o: { data: NSData; boundingBox: MDLAxisAlignedBoundingBox; voxelExtent: number; });

	constructor(args: interop.Args<{}, MDLVoxelArray.Initializers>);

	coarseMesh(): MDLMesh | null;

	coarseMeshUsingAllocator(allocator: MDLMeshBufferAllocator | null): MDLMesh | null;

	convertToSignedShellField(): void;

	differenceWithVoxels(voxels: MDLVoxelArray): void;

	indexOfSpatialLocation(location: interop.Reference<number>): interop.Reference<number>;

	initWithAssetDivisionsPatchRadius(asset: MDLAsset, divisions: number, patchRadius: number): this;

	initWithDataBoundingBoxVoxelExtent(voxelData: NSData, boundingBox: MDLAxisAlignedBoundingBox, voxelExtent: number): this;

	intersectWithVoxels(voxels: MDLVoxelArray): void;

	meshUsingAllocator(allocator: MDLMeshBufferAllocator | null): MDLMesh | null;

	setVoxelAtIndex(index: interop.Reference<number>): void;

	setVoxelsForMeshDivisionsPatchRadius(mesh: MDLMesh, divisions: number, patchRadius: number): void;

	spatialLocationOfIndex(index: interop.Reference<number>): interop.Reference<number>;

	unionWithVoxels(voxels: MDLVoxelArray): void;

	voxelBoundingBoxAtIndex(index: interop.Reference<number>): MDLAxisAlignedBoundingBox;

	voxelExistsAtIndexAllowAnyXAllowAnyYAllowAnyZAllowAnyShell(index: interop.Reference<number>, allowAnyX: boolean, allowAnyY: boolean, allowAnyZ: boolean, allowAnyShell: boolean): boolean;

	voxelIndices(): NSData | null;

	voxelsWithinExtent(extent: MDLVoxelIndexExtent): NSData | null;
}

export namespace MDLVoxelArray {
	/** The initializer token objects MDLVoxelArray answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { asset: MDLAsset; divisions: number; patchRadius: number; } | { data: NSData; boundingBox: MDLAxisAlignedBoundingBox; voxelExtent: number; };
}

export interface MDLVoxelIndexExtent {
	minimumExtent: interop.Reference<number>;
	maximumExtent: interop.Reference<number>;
}
export var MDLVoxelIndexExtent: interop.StructType<MDLVoxelIndexExtent>;

/**
 * @since 9.0
 */
export var kUTType3dObject: string;

/**
 * @since 9.0
 */
export var kUTTypeAlembic: string;

/**
 * @since 9.0
 */
export var kUTTypePolygon: string;

/**
 * @since 9.0
 */
export var kUTTypeStereolithography: string;

/**
 * @since 10.0
 */
export var kUTTypeUniversalSceneDescription: string;

/**
 * @since 14.0
 */
export var kUTTypeUniversalSceneDescriptionMobile: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ModelIO": typeof import("ns:native/ios/ModelIO");
	}
}

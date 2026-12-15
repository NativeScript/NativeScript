/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ModelIO.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!OpenGLES.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/GLKit" {
import type * as interop from "ns:interop";
import { CGRect } from "ns:native/ios/CoreFoundation";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSBundle, NSCoder, NSCoding, NSCopying, NSData, NSDictionary, NSError, NSURL } from "ns:native/ios/Foundation";
import { MDLAsset, MDLMesh, MDLMeshBuffer, MDLMeshBufferAllocator, MDLMeshBufferMap, MDLMeshBufferType, MDLMeshBufferZone, MDLVertexDescriptor, MDLVertexFormat } from "ns:native/ios/ModelIO";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { EAGLContext, EAGLSharegroup } from "ns:native/ios/OpenGLES";
import { UIImage, UITraitCollection, UIView, UIViewController } from "ns:native/ios/UIKit";
export * from "ns:native/ios/ModelIO";
export * from "ns:native/ios/UIKit";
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
 * @since 5.0
 * @deprecated 12.0
 */
export class GLKBaseEffect extends NSObject implements GLKNamedEffect {

	colorMaterialEnabled: number;

	readonly fog: GLKEffectPropertyFog;

	label: string | null;

	readonly light0: GLKEffectPropertyLight;

	readonly light1: GLKEffectPropertyLight;

	readonly light2: GLKEffectPropertyLight;

	lightModelTwoSided: number;

	lightingType: GLKLightingType;

	readonly material: GLKEffectPropertyMaterial;

	readonly texture2d0: GLKEffectPropertyTexture;

	readonly texture2d1: GLKEffectPropertyTexture;

	textureOrder: NSArray<GLKEffectPropertyTexture> | null;

	readonly transform: GLKEffectPropertyTransform;

	useConstantColor: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GLKBaseEffect.Initializers>);

	prepareToDraw(): void;
}

export namespace GLKBaseEffect {
	/** The initializer token objects GLKBaseEffect answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 * @deprecated 12.0
 */
export class GLKEffectProperty extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GLKEffectProperty.Initializers>);
}

export namespace GLKEffectProperty {
	/** The initializer token objects GLKEffectProperty answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 * @deprecated 12.0
 */
export class GLKEffectPropertyFog extends GLKEffectProperty {

	density: number;

	enabled: number;

	end: number;

	mode: number;

	start: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GLKEffectPropertyFog.Initializers>);
}

export namespace GLKEffectPropertyFog {
	/** The initializer token objects GLKEffectPropertyFog answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 * @deprecated 12.0
 */
export class GLKEffectPropertyLight extends GLKEffectProperty {

	constantAttenuation: number;

	enabled: number;

	linearAttenuation: number;

	quadraticAttenuation: number;

	spotCutoff: number;

	spotExponent: number;

	transform: GLKEffectPropertyTransform;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GLKEffectPropertyLight.Initializers>);
}

export namespace GLKEffectPropertyLight {
	/** The initializer token objects GLKEffectPropertyLight answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 * @deprecated 12.0
 */
export class GLKEffectPropertyMaterial extends GLKEffectProperty {

	shininess: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GLKEffectPropertyMaterial.Initializers>);
}

export namespace GLKEffectPropertyMaterial {
	/** The initializer token objects GLKEffectPropertyMaterial answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 * @deprecated 12.0
 */
export class GLKEffectPropertyTexture extends GLKEffectProperty {

	enabled: number;

	envMode: GLKTextureEnvMode;

	name: number;

	target: GLKTextureTarget;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GLKEffectPropertyTexture.Initializers>);
}

export namespace GLKEffectPropertyTexture {
	/** The initializer token objects GLKEffectPropertyTexture answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 * @deprecated 12.0
 */
export class GLKEffectPropertyTransform extends GLKEffectProperty {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GLKEffectPropertyTransform.Initializers>);
}

export namespace GLKEffectPropertyTransform {
	/** The initializer token objects GLKEffectPropertyTransform answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 */
export const enum GLKFogMode {

	Exp = 0,

	Exp2 = 1,

	Linear = 2
}

/**
 * @since 5.0
 */
export const enum GLKLightingType {

	PerVertex = 0,

	PerPixel = 1
}

export function GLKMatrixStackCreate(alloc: any | null): interop.Unmanaged<any | null>;

export function GLKMatrixStackGetTypeID(): number;

export function GLKMatrixStackMultiplyMatrixStack(stackLeft: any, stackRight: any): void;

export function GLKMatrixStackPop(stack: any): void;

export function GLKMatrixStackPush(stack: any): void;

export function GLKMatrixStackRotate(stack: any, radians: number, x: number, y: number, z: number): void;

export function GLKMatrixStackRotateX(stack: any, radians: number): void;

export function GLKMatrixStackRotateY(stack: any, radians: number): void;

export function GLKMatrixStackRotateZ(stack: any, radians: number): void;

export function GLKMatrixStackScale(stack: any, sx: number, sy: number, sz: number): void;

export function GLKMatrixStackSize(stack: any): number;

export function GLKMatrixStackTranslate(stack: any, tx: number, ty: number, tz: number): void;

/**
 * @since 9.0
 * @deprecated 12.0
 */
export class GLKMesh extends NSObject {

	static newMeshesFromAssetSourceMeshesError(asset: MDLAsset, sourceMeshes: interop.Pointer | interop.Reference<NSArray<MDLMesh> | null> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): NSArray<GLKMesh> | null;

	readonly name: string;

	readonly submeshes: NSArray<GLKSubmesh>;

	readonly vertexBuffers: NSArray<GLKMeshBuffer>;

	readonly vertexCount: number;

	readonly vertexDescriptor: MDLVertexDescriptor;

	constructor(o: { mesh: MDLMesh; });

	constructor(args: interop.Args<{}, GLKMesh.Initializers>);

	initWithMeshError(mesh: MDLMesh, error?: interop.Reference<NSError>): this;
}

export namespace GLKMesh {
	/** The initializer token objects GLKMesh answers to, for [interop.initializer.args]. */
	type Initializers = { mesh: MDLMesh; };
}

/**
 * @since 9.0
 * @deprecated 12.0
 */
export class GLKMeshBuffer extends NSObject implements MDLMeshBuffer {

	readonly allocator: GLKMeshBufferAllocator;

	readonly glBufferName: number;

	readonly offset: number;

	readonly length: number; // inherited from MDLMeshBuffer

	readonly type: MDLMeshBufferType; // inherited from MDLMeshBuffer

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GLKMeshBuffer.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	fillDataOffset(data: NSData, offset: number): void;

	map(): MDLMeshBufferMap;
}

export namespace GLKMeshBuffer {
	/** The initializer token objects GLKMeshBuffer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 * @deprecated 12.0
 */
export class GLKMeshBufferAllocator extends NSObject implements MDLMeshBufferAllocator {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GLKMeshBufferAllocator.Initializers>);

	newBufferFromZoneDataType(zone: MDLMeshBufferZone | null, data: NSData, type: MDLMeshBufferType): MDLMeshBuffer | null;

	newBufferFromZoneLengthType(zone: MDLMeshBufferZone | null, length: number, type: MDLMeshBufferType): MDLMeshBuffer | null;

	newBufferType(length: number, type: MDLMeshBufferType): MDLMeshBuffer;

	newBufferWithDataType(data: NSData, type: MDLMeshBufferType): MDLMeshBuffer;

	newZone(capacity: number): MDLMeshBufferZone;

	newZoneForBuffersWithSizeAndType(sizes: NSArray<number> | number[], types: NSArray<number> | number[]): MDLMeshBufferZone;
}

export namespace GLKMeshBufferAllocator {
	/** The initializer token objects GLKMeshBufferAllocator answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface GLKNamedEffect {

	prepareToDraw(): void;
}
export var GLKNamedEffect: {

	prototype: GLKNamedEffect;
};

/**
 * @since 5.0
 * @deprecated 12.0
 */
export class GLKReflectionMapEffect extends GLKBaseEffect implements GLKNamedEffect {

	readonly textureCubeMap: GLKEffectPropertyTexture;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GLKReflectionMapEffect.Initializers>);
}

export namespace GLKReflectionMapEffect {
	/** The initializer token objects GLKReflectionMapEffect answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 * @deprecated 12.0
 */
export class GLKSkyboxEffect extends NSObject implements GLKNamedEffect {

	label: string | null;

	readonly textureCubeMap: GLKEffectPropertyTexture;

	readonly transform: GLKEffectPropertyTransform;

	xSize: number;

	ySize: number;

	zSize: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GLKSkyboxEffect.Initializers>);

	draw(): void;

	prepareToDraw(): void;
}

export namespace GLKSkyboxEffect {
	/** The initializer token objects GLKSkyboxEffect answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 * @deprecated 12.0
 */
export class GLKSubmesh extends NSObject {

	readonly elementBuffer: GLKMeshBuffer;

	readonly elementCount: number;

	readonly mesh: GLKMesh | null;

	readonly mode: number;

	readonly name: string;

	readonly type: number;
}

export namespace GLKSubmesh {
	/** The initializer token objects GLKSubmesh answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 5.0
 */
export const enum GLKTextureEnvMode {

	Replace = 0,

	Modulate = 1,

	Decal = 2
}

/**
 * @since 5.0
 * @deprecated 12.0
 */
export class GLKTextureInfo extends NSObject implements NSCopying {

	readonly alphaState: GLKTextureInfoAlphaState;

	readonly arrayLength: number;

	readonly containsMipmaps: boolean;

	readonly depth: number;

	readonly height: number;

	readonly mimapLevelCount: number;

	readonly name: number;

	readonly target: number;

	readonly textureOrigin: GLKTextureInfoOrigin;

	readonly width: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, GLKTextureInfo.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace GLKTextureInfo {
	/** The initializer token objects GLKTextureInfo answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 */
export const enum GLKTextureInfoAlphaState {

	None = 0,

	NonPremultiplied = 1,

	Premultiplied = 2
}

/**
 * @since 5.0
 */
export const enum GLKTextureInfoOrigin {

	Unknown = 0,

	TopLeft = 1,

	BottomLeft = 2
}

/**
 * @since 5.0
 * @deprecated 12.0
 */
export class GLKTextureLoader extends NSObject {

	static cubeMapWithContentsOfFileOptionsError(path: string, options: NSDictionary<string, number> | null, error?: interop.Reference<NSError>): GLKTextureInfo | null;

	static cubeMapWithContentsOfFilesOptionsError(paths: NSArray<any> | any[], options: NSDictionary<string, number> | null, error?: interop.Reference<NSError>): GLKTextureInfo | null;

	static cubeMapWithContentsOfURLOptionsError(url: NSURL, options: NSDictionary<string, number> | null, error?: interop.Reference<NSError>): GLKTextureInfo | null;

	static textureWithCGImageOptionsError(cgImage: any, options: NSDictionary<string, number> | null, error?: interop.Reference<NSError>): GLKTextureInfo | null;

	static textureWithContentsOfDataOptionsError(data: NSData, options: NSDictionary<string, number> | null, error?: interop.Reference<NSError>): GLKTextureInfo | null;

	static textureWithContentsOfFileOptionsError(path: string, options: NSDictionary<string, number> | null, error?: interop.Reference<NSError>): GLKTextureInfo | null;

	static textureWithContentsOfURLOptionsError(url: NSURL, options: NSDictionary<string, number> | null, error?: interop.Reference<NSError>): GLKTextureInfo | null;

	static textureWithNameScaleFactorBundleOptionsError(name: string, scaleFactor: number, bundle: NSBundle | null, options: NSDictionary<string, number> | null, error?: interop.Reference<NSError>): GLKTextureInfo | null;

	constructor(); // inherited from NSObject

	constructor(o: { sharegroup: EAGLSharegroup; });

	constructor(args: interop.Args<{}, GLKTextureLoader.Initializers>);

	cubeMapWithContentsOfFileOptionsQueueCompletionHandler(path: string, options: NSDictionary<string, number> | null, queue: NSObject & OS_dispatch_queue | null, block: (p1: GLKTextureInfo | null, p2: NSError | null) => void): void;

	cubeMapWithContentsOfFilesOptionsQueueCompletionHandler(paths: NSArray<any> | any[], options: NSDictionary<string, number> | null, queue: NSObject & OS_dispatch_queue | null, block: (p1: GLKTextureInfo | null, p2: NSError | null) => void): void;

	cubeMapWithContentsOfURLOptionsQueueCompletionHandler(url: NSURL, options: NSDictionary<string, number> | null, queue: NSObject & OS_dispatch_queue | null, block: (p1: GLKTextureInfo | null, p2: NSError | null) => void): void;

	initWithSharegroup(sharegroup: EAGLSharegroup): this;

	textureWithCGImageOptionsQueueCompletionHandler(cgImage: any, options: NSDictionary<string, number> | null, queue: NSObject & OS_dispatch_queue | null, block: (p1: GLKTextureInfo | null, p2: NSError | null) => void): void;

	textureWithContentsOfDataOptionsQueueCompletionHandler(data: NSData, options: NSDictionary<string, number> | null, queue: NSObject & OS_dispatch_queue | null, block: (p1: GLKTextureInfo | null, p2: NSError | null) => void): void;

	textureWithContentsOfFileOptionsQueueCompletionHandler(path: string, options: NSDictionary<string, number> | null, queue: NSObject & OS_dispatch_queue | null, block: (p1: GLKTextureInfo | null, p2: NSError | null) => void): void;

	textureWithContentsOfURLOptionsQueueCompletionHandler(url: NSURL, options: NSDictionary<string, number> | null, queue: NSObject & OS_dispatch_queue | null, block: (p1: GLKTextureInfo | null, p2: NSError | null) => void): void;

	textureWithNameScaleFactorBundleOptionsQueueCompletionHandler(name: string, scaleFactor: number, bundle: NSBundle | null, options: NSDictionary<string, number> | null, queue: NSObject & OS_dispatch_queue | null, block: (p1: GLKTextureInfo | null, p2: NSError | null) => void): void;
}

export namespace GLKTextureLoader {
	/** The initializer token objects GLKTextureLoader answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { sharegroup: EAGLSharegroup; };
}

/**
 * @since 5.0
 */
export var GLKTextureLoaderApplyPremultiplication: string;

/**
 * @since 5.0
 */
export const enum GLKTextureLoaderError {

	FileOrURLNotFound = 0,

	InvalidNSData = 1,

	InvalidCGImage = 2,

	UnknownPathType = 3,

	UnknownFileType = 4,

	PVRAtlasUnsupported = 5,

	CubeMapInvalidNumFiles = 6,

	CompressedTextureUpload = 7,

	UncompressedTextureUpload = 8,

	UnsupportedCubeMapDimensions = 9,

	UnsupportedBitDepth = 10,

	UnsupportedPVRFormat = 11,

	DataPreprocessingFailure = 12,

	MipmapUnsupported = 13,

	UnsupportedOrientation = 14,

	ReorientationFailure = 15,

	AlphaPremultiplicationFailure = 16,

	InvalidEAGLContext = 17,

	IncompatibleFormatSRGB = 18,

	UnsupportedTextureTarget = 19
}

/**
 * @since 5.0
 * @deprecated 12.0
 */
export var GLKTextureLoaderErrorDomain: string;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export var GLKTextureLoaderErrorKey: string;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export var GLKTextureLoaderGLErrorKey: string;

/**
 * @since 5.0
 */
export var GLKTextureLoaderGenerateMipmaps: string;

export var GLKTextureLoaderGrayscaleAsAlpha: string;

/**
 * @since 5.0
 */
export var GLKTextureLoaderOriginBottomLeft: string;

/**
 * @since 7.0
 * @deprecated 12.0
 */
export var GLKTextureLoaderSRGB: string;

/**
 * @since 5.0
 */
export const enum GLKTextureTarget {

	Target2D = 3553,

	TargetCubeMap = 34067,

	TargetCt = 2
}

/**
 * @since 5.0
 */
export const enum GLKVertexAttrib {

	Position = 0,

	Normal = 1,

	Color = 2,

	TexCoord0 = 3,

	TexCoord1 = 4
}

export function GLKVertexAttributeParametersFromModelIO(vertexFormat: MDLVertexFormat): _GLKVertexAttributeParameters;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export class GLKView extends UIView implements NSCoding {

	static appearance(): GLKView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): GLKView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): GLKView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): GLKView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): GLKView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): GLKView; // inherited from UIAppearance

	context: EAGLContext;

	delegate: GLKViewDelegate | null;

	drawableColorFormat: GLKViewDrawableColorFormat;

	drawableDepthFormat: GLKViewDrawableDepthFormat;

	readonly drawableHeight: number;

	drawableMultisample: GLKViewDrawableMultisample;

	drawableStencilFormat: GLKViewDrawableStencilFormat;

	readonly drawableWidth: number;

	enableSetNeedsDisplay: boolean;

	readonly snapshot: UIImage;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(o: { frame: CGRect; context: EAGLContext; });

	constructor(args: interop.Args<{}, GLKView.Initializers>);

	bindDrawable(): void;

	deleteDrawable(): void;

	display(): void;

	initWithFrameContext(frame: CGRect, context: EAGLContext): this;
}

export namespace GLKView {
	/** The initializer token objects GLKView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; } | { frame: CGRect; context: EAGLContext; };
}

/**
 * @since 5.0
 * @deprecated 12.0
 */
export class GLKViewController extends UIViewController implements GLKViewDelegate, NSCoding {

	delegate: GLKViewControllerDelegate | null;

	readonly framesDisplayed: number;

	readonly framesPerSecond: number;

	pauseOnWillResignActive: boolean;

	paused: boolean;

	preferredFramesPerSecond: number;

	resumeOnDidBecomeActive: boolean;

	readonly timeSinceFirstResume: number;

	readonly timeSinceLastDraw: number;

	readonly timeSinceLastResume: number;

	readonly timeSinceLastUpdate: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, GLKViewController.Initializers>);

	glkViewDrawInRect(view: GLKView, rect: CGRect): void;
}

export namespace GLKViewController {
	/** The initializer token objects GLKViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

export interface GLKViewControllerDelegate extends NSObjectProtocol {

	glkViewControllerUpdate(controller: GLKViewController): void;

	glkViewControllerWillPause?(controller: GLKViewController, pause: boolean): void;
}
export var GLKViewControllerDelegate: {

	prototype: GLKViewControllerDelegate;
};

export interface GLKViewDelegate extends NSObjectProtocol {

	glkViewDrawInRect(view: GLKView, rect: CGRect): void;
}
export var GLKViewDelegate: {

	prototype: GLKViewDelegate;
};

/**
 * @since 5.0
 */
export const enum GLKViewDrawableColorFormat {

	RGBA8888 = 0,

	RGB565 = 1,

	SRGBA8888 = 2
}

/**
 * @since 5.0
 */
export const enum GLKViewDrawableDepthFormat {

	FormatNone = 0,

	Format16 = 1,

	Format24 = 2
}

/**
 * @since 5.0
 */
export const enum GLKViewDrawableMultisample {

	MultisampleNone = 0,

	Multisample4X = 1
}

/**
 * @since 5.0
 */
export const enum GLKViewDrawableStencilFormat {

	FormatNone = 0,

	Format8 = 1
}

export interface _GLKVertexAttributeParameters {
	type: number;
	size: number;
	normalized: number;
}
export var _GLKVertexAttributeParameters: interop.StructType<_GLKVertexAttributeParameters>;

/**
 * @since 9.0
 * @deprecated 12.0
 */
export var kGLKModelErrorDomain: string;

/**
 * @since 9.0
 * @deprecated 12.0
 */
export var kGLKModelErrorKey: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/GLKit": typeof import("ns:native/ios/GLKit");
	}
}

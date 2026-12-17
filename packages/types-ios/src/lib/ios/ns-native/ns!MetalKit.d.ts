/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!Metal.d.ts" />
/// <reference path="./ns!ModelIO.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!QuartzCore.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/MetalKit" {
import type * as interop from "ns:interop";
import { CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { NSArray, NSBundle, NSCoder, NSCoding, NSData, NSDictionary, NSError, NSURL } from "ns:native/ios/Foundation";
import { MTLBuffer, MTLClearColor, MTLDevice, MTLIndexType, MTLPixelFormat, MTLPrimitiveType, MTLRenderPassDescriptor, MTLResidencySet, MTLStorageMode, MTLTexture, MTLTextureUsage, MTLVertexDescriptor, MTLVertexFormat } from "ns:native/ios/Metal";
import { MDLAsset, MDLMesh, MDLMeshBuffer, MDLMeshBufferAllocator, MDLMeshBufferMap, MDLMeshBufferType, MDLMeshBufferZone, MDLNamed, MDLTexture, MDLVertexDescriptor, MDLVertexFormat } from "ns:native/ios/ModelIO";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { CALayerDelegate, CAMetalDrawable } from "ns:native/ios/QuartzCore";
import { UITraitCollection, UIView } from "ns:native/ios/UIKit";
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
 * @since 9.0
 */
export class MTKMesh extends NSObject {

	static newMeshesFromAssetDeviceSourceMeshesError(asset: MDLAsset, device: MTLDevice, sourceMeshes: interop.Pointer | interop.Reference<NSArray<MDLMesh> | null> | ArrayBufferLike | ArrayBufferView | null, error?: interop.Reference<NSError>): NSArray<MTKMesh> | null;

	name: string;

	readonly submeshes: NSArray<MTKSubmesh>;

	readonly vertexBuffers: NSArray<MTKMeshBuffer>;

	readonly vertexCount: number;

	readonly vertexDescriptor: MDLVertexDescriptor;

	constructor(o: { mesh: MDLMesh; device: MTLDevice; });

	constructor(args: interop.Args<{}, MTKMesh.Initializers>);

	initWithMeshDeviceError(mesh: MDLMesh, device: MTLDevice, error?: interop.Reference<NSError>): this;
}

export namespace MTKMesh {
	/** The initializer token objects MTKMesh answers to, for [interop.initializer.args]. */
	type Initializers = { mesh: MDLMesh; device: MTLDevice; };
}

/**
 * @since 9.0
 */
export class MTKMeshBuffer extends NSObject implements MDLMeshBuffer, MDLNamed {

	readonly allocator: MTKMeshBufferAllocator;

	readonly buffer: MTLBuffer;

	readonly offset: number;

	readonly length: number; // inherited from MDLMeshBuffer

	name: string; // inherited from MDLNamed

	readonly type: MDLMeshBufferType; // inherited from MDLMeshBuffer

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	fillDataOffset(data: NSData, offset: number): void;

	map(): MDLMeshBufferMap;
}

export namespace MTKMeshBuffer {
	/** The initializer token objects MTKMeshBuffer answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 9.0
 */
export class MTKMeshBufferAllocator extends NSObject implements MDLMeshBufferAllocator {

	readonly device: MTLDevice;

	constructor(o: { device: MTLDevice; });

	constructor(args: interop.Args<{}, MTKMeshBufferAllocator.Initializers>);

	initWithDevice(device: MTLDevice): this;

	newBufferFromZoneDataType(zone: MDLMeshBufferZone | null, data: NSData, type: MDLMeshBufferType): MDLMeshBuffer | null;

	newBufferFromZoneLengthType(zone: MDLMeshBufferZone | null, length: number, type: MDLMeshBufferType): MDLMeshBuffer | null;

	newBufferType(length: number, type: MDLMeshBufferType): MDLMeshBuffer;

	newBufferWithDataType(data: NSData, type: MDLMeshBufferType): MDLMeshBuffer;

	newZone(capacity: number): MDLMeshBufferZone;

	newZoneForBuffersWithSizeAndType(sizes: NSArray<number> | number[], types: NSArray<number> | number[]): MDLMeshBufferZone;
}

export namespace MTKMeshBufferAllocator {
	/** The initializer token objects MTKMeshBufferAllocator answers to, for [interop.initializer.args]. */
	type Initializers = { device: MTLDevice; };
}

/**
 * @since 9.0
 */
export function MTKMetalVertexDescriptorFromModelIO(modelIODescriptor: MDLVertexDescriptor): MTLVertexDescriptor | null;

/**
 * @since 10.0
 */
export function MTKMetalVertexDescriptorFromModelIOWithError(modelIODescriptor: MDLVertexDescriptor, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): MTLVertexDescriptor | null;

/**
 * @since 9.0
 */
export function MTKMetalVertexFormatFromModelIO(vertexFormat: MDLVertexFormat): MTLVertexFormat;

/**
 * @since 9.0
 */
export var MTKModelErrorDomain: string;

/**
 * @since 9.0
 */
export var MTKModelErrorKey: string;

/**
 * @since 9.0
 */
export function MTKModelIOVertexDescriptorFromMetal(metalDescriptor: MTLVertexDescriptor): MDLVertexDescriptor;

/**
 * @since 10.0
 */
export function MTKModelIOVertexDescriptorFromMetalWithError(metalDescriptor: MTLVertexDescriptor, error: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): MDLVertexDescriptor;

/**
 * @since 9.0
 */
export function MTKModelIOVertexFormatFromMetal(vertexFormat: MTLVertexFormat): MDLVertexFormat;

/**
 * @since 9.0
 */
export class MTKSubmesh extends NSObject {

	readonly indexBuffer: MTKMeshBuffer;

	readonly indexCount: number;

	readonly indexType: MTLIndexType;

	readonly mesh: MTKMesh | null;

	name: string;

	readonly primitiveType: MTLPrimitiveType;
}

export namespace MTKSubmesh {
	/** The initializer token objects MTKSubmesh answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 9.0
 */
export class MTKTextureLoader extends NSObject {

	readonly device: MTLDevice;

	constructor(o: { device: MTLDevice; });

	constructor(args: interop.Args<{}, MTKTextureLoader.Initializers>);

	initWithDevice(device: MTLDevice): this;

	newTextureWithCGImageOptionsCompletionHandler(cgImage: any, options: NSDictionary<string, any> | null, completionHandler: (p1: MTLTexture | null, p2: NSError | null) => void): void;

	newTextureWithCGImageOptionsError(cgImage: any, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): MTLTexture | null;

	newTextureWithContentsOfURLOptionsCompletionHandler(URL: NSURL, options: NSDictionary<string, any> | null, completionHandler: (p1: MTLTexture | null, p2: NSError | null) => void): void;

	newTextureWithContentsOfURLOptionsError(URL: NSURL, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): MTLTexture | null;

	newTextureWithDataOptionsCompletionHandler(data: NSData, options: NSDictionary<string, any> | null, completionHandler: (p1: MTLTexture | null, p2: NSError | null) => void): void;

	newTextureWithDataOptionsError(data: NSData, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): MTLTexture | null;

	/**
	 * @since 10.0
	 */
	newTextureWithMDLTextureOptionsCompletionHandler(texture: MDLTexture, options: NSDictionary<string, any> | null, completionHandler: (p1: MTLTexture | null, p2: NSError | null) => void): void;

	/**
	 * @since 10.0
	 */
	newTextureWithMDLTextureOptionsError(texture: MDLTexture, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): MTLTexture | null;

	/**
	 * @since 10.0
	 */
	newTextureWithNameScaleFactorBundleOptionsCompletionHandler(name: string, scaleFactor: number, bundle: NSBundle | null, options: NSDictionary<string, any> | null, completionHandler: (p1: MTLTexture | null, p2: NSError | null) => void): void;

	/**
	 * @since 10.0
	 */
	newTextureWithNameScaleFactorBundleOptionsError(name: string, scaleFactor: number, bundle: NSBundle | null, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): MTLTexture | null;

	/**
	 * @since 10.0
	 */
	newTexturesWithContentsOfURLsOptionsCompletionHandler(URLs: NSArray<NSURL> | NSURL[], options: NSDictionary<string, any> | null, completionHandler: (p1: NSArray<MTLTexture>, p2: NSError | null) => void): void;

	/**
	 * @since 10.0
	 */
	newTexturesWithContentsOfURLsOptionsError(URLs: NSArray<NSURL> | NSURL[], options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): NSArray<MTLTexture>;

	/**
	 * @since 10.0
	 */
	newTexturesWithNamesScaleFactorBundleOptionsCompletionHandler(names: NSArray<string> | string[], scaleFactor: number, bundle: NSBundle | null, options: NSDictionary<string, any> | null, completionHandler: (p1: NSArray<MTLTexture>, p2: NSError | null) => void): void;
}

export namespace MTKTextureLoader {
	/** The initializer token objects MTKTextureLoader answers to, for [interop.initializer.args]. */
	type Initializers = { device: MTLDevice; };
}

/**
 * @since 10.0
 */
export var MTKTextureLoaderCubeLayoutVertical: string;

/**
 * @since 9.0
 */
export var MTKTextureLoaderErrorDomain: string;

/**
 * @since 9.0
 */
export var MTKTextureLoaderErrorKey: string;

/**
 * @since 9.0
 */
export var MTKTextureLoaderOptionAllocateMipmaps: string;

/**
 * @since 10.0
 */
export var MTKTextureLoaderOptionCubeLayout: string;

/**
 * @since 10.0
 */
export var MTKTextureLoaderOptionGenerateMipmaps: string;

/**
 * @since 17.0
 */
export var MTKTextureLoaderOptionLoadAsArray: string;

/**
 * @since 10.0
 */
export var MTKTextureLoaderOptionOrigin: string;

/**
 * @since 9.0
 */
export var MTKTextureLoaderOptionSRGB: string;

/**
 * @since 9.0
 */
export var MTKTextureLoaderOptionTextureCPUCacheMode: string;

/**
 * @since 10.0
 */
export var MTKTextureLoaderOptionTextureStorageMode: string;

/**
 * @since 9.0
 */
export var MTKTextureLoaderOptionTextureUsage: string;

/**
 * @since 10.0
 */
export var MTKTextureLoaderOriginBottomLeft: string;

/**
 * @since 10.0
 */
export var MTKTextureLoaderOriginFlippedVertically: string;

/**
 * @since 10.0
 */
export var MTKTextureLoaderOriginTopLeft: string;

/**
 * @since 9.0
 */
export class MTKView extends UIView implements CALayerDelegate, NSCoding {

	static appearance(): MTKView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): MTKView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): MTKView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MTKView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): MTKView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): MTKView; // inherited from UIAppearance

	autoResizeDrawable: boolean;

	clearColor: MTLClearColor;

	clearDepth: number;

	clearStencil: number;

	colorPixelFormat: MTLPixelFormat;

	readonly currentDrawable: CAMetalDrawable | null;

	readonly currentRenderPassDescriptor: MTLRenderPassDescriptor | null;

	delegate: MTKViewDelegate | null;

	/**
	 * @since 13.0
	 */
	depthStencilAttachmentTextureUsage: MTLTextureUsage;

	depthStencilPixelFormat: MTLPixelFormat;

	/**
	 * @since 16.0
	 */
	depthStencilStorageMode: MTLStorageMode;

	readonly depthStencilTexture: MTLTexture | null;

	device: MTLDevice | null;

	drawableSize: CGSize;

	enableSetNeedsDisplay: boolean;

	framebufferOnly: boolean;

	/**
	 * @since 13.0
	 */
	multisampleColorAttachmentTextureUsage: MTLTextureUsage;

	readonly multisampleColorTexture: MTLTexture | null;

	paused: boolean;

	/**
	 * @since 13.0
	 */
	readonly preferredDevice: MTLDevice | null;

	readonly preferredDrawableSize: CGSize;

	preferredFramesPerSecond: number;

	presentsWithTransaction: boolean;

	/**
	 * @since 26.4
	 */
	readonly residencySet: MTLResidencySet;

	sampleCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(o: { frame: CGRect; device: MTLDevice | null; });

	constructor(args: interop.Args<{}, MTKView.Initializers>);

	draw(): void;

	initWithFrameDevice(frameRect: CGRect, device: MTLDevice | null): this;

	releaseDrawables(): void;
}

export namespace MTKView {
	/** The initializer token objects MTKView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; } | { frame: CGRect; device: MTLDevice | null; };
}

/**
 * @since 9.0
 */
export interface MTKViewDelegate extends NSObjectProtocol {

	drawInMTKView(view: MTKView): void;

	mtkViewDrawableSizeWillChange(view: MTKView, size: CGSize): void;
}
export var MTKViewDelegate: {

	prototype: MTKViewDelegate;
};
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/MetalKit": typeof import("ns:native/ios/MetalKit");
	}
}

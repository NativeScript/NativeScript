/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreGraphics.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!IOSurface.d.ts" />
/// <reference path="./ns!Metal.d.ts" />
/// <reference path="./ns!OpenGLES.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CoreVideo" {
import type * as interop from "ns:interop";
import { CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { NSArray, NSDictionary } from "ns:native/ios/Foundation";
import { IOSurface } from "ns:native/ios/IOSurface";
import { MTLBuffer, MTLDevice, MTLPixelFormat, MTLTexture } from "ns:native/ios/Metal";
import { EAGLContext } from "ns:native/ios/OpenGLES";
export * from "ns:native/ios/CoreGraphics";
export * from "ns:native/ios/Metal";
export * from "ns:native/ios/OpenGLES";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

export const enum CVAttachmentMode {

	kCVAttachmentMode_ShouldNotPropagate = 0,

	kCVAttachmentMode_ShouldPropagate = 1
}

/**
 * @since 15.0
 */
export function CVBufferCopyAttachment(buffer: any, key: string, attachmentMode: interop.Pointer | interop.Reference<CVAttachmentMode> | ArrayBufferLike | ArrayBufferView | null): any | null;

/**
 * @since 15.0
 */
export function CVBufferCopyAttachments(buffer: any, attachmentMode: CVAttachmentMode): NSDictionary<any, any> | null;

/**
 * @since 4.0
 * @deprecated 15.0
 */
export function CVBufferGetAttachment(buffer: any, key: string, attachmentMode: interop.Pointer | interop.Reference<CVAttachmentMode> | ArrayBufferLike | ArrayBufferView | null): interop.Unmanaged<any | null>;

/**
 * @since 4.0
 * @deprecated 15.0
 */
export function CVBufferGetAttachments(buffer: any, attachmentMode: CVAttachmentMode): NSDictionary<any, any> | null;

/**
 * @since 15.0
 */
export function CVBufferHasAttachment(buffer: any, key: string): boolean;

/**
 * @since 4.0
 */
export function CVBufferPropagateAttachments(sourceBuffer: any, destinationBuffer: any): void;

/**
 * @since 4.0
 */
export function CVBufferRelease(buffer: any | null): void;

/**
 * @since 4.0
 */
export function CVBufferRemoveAllAttachments(buffer: any): void;

/**
 * @since 4.0
 */
export function CVBufferRemoveAttachment(buffer: any, key: string): void;

/**
 * @since 4.0
 */
export function CVBufferRetain(buffer: any | null): interop.Unmanaged<any | null>;

/**
 * @since 4.0
 */
export function CVBufferSetAttachment(buffer: any, key: string, value: any, attachmentMode: CVAttachmentMode): void;

/**
 * @since 4.0
 */
export function CVBufferSetAttachments(buffer: any, theAttachments: NSDictionary<any, any>, attachmentMode: CVAttachmentMode): void;

/**
 * @since 11.0
 */
export function CVColorPrimariesGetIntegerCodePointForString(colorPrimariesString: string | null): number;

/**
 * @since 11.0
 */
export function CVColorPrimariesGetStringForIntegerCodePoint(colorPrimariesCodePoint: number): interop.Unmanaged<string | null>;

export interface CVFillExtendedPixelsCallBackData {
	version: number;
	fillCallBack: interop.FunctionReference<(p1: any, p2: interop.Pointer | interop.Reference<any> | null) => boolean> | null;
	refCon: interop.Pointer | interop.Reference<any> | null;
}
export var CVFillExtendedPixelsCallBackData: interop.StructType<CVFillExtendedPixelsCallBackData>;

/**
 * @since 4.0
 */
export function CVGetCurrentHostTime(): number;

/**
 * @since 4.0
 */
export function CVGetHostClockFrequency(): number;

/**
 * @since 4.0
 */
export function CVGetHostClockMinimumTimeDelta(): number;

/**
 * @since 10.0
 */
export function CVImageBufferCreateColorSpaceFromAttachments(attachments: NSDictionary<any, any>): interop.Unmanaged<any | null>;

/**
 * @since 4.0
 */
export function CVImageBufferGetCleanRect(imageBuffer: any): CGRect;

/**
 * @since 4.0
 */
export function CVImageBufferGetColorSpace(imageBuffer: any): interop.Unmanaged<any | null>;

/**
 * @since 4.0
 */
export function CVImageBufferGetDisplaySize(imageBuffer: any): CGSize;

/**
 * @since 4.0
 */
export function CVImageBufferGetEncodedSize(imageBuffer: any): CGSize;

/**
 * @since 4.0
 */
export function CVImageBufferIsFlipped(imageBuffer: any): boolean;

/**
 * @since 15.0
 */
export function CVIsCompressedPixelFormatAvailable(pixelFormatType: number): boolean;

/**
 * @since 18.0
 */
export function CVMetalBufferCacheCreate(allocator: any | null, cacheAttributes: NSDictionary<any, any> | null, metalDevice: MTLDevice, cacheOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 18.0
 */
export function CVMetalBufferCacheCreateBufferFromImage(allocator: any | null, bufferCache: any, imageBuffer: any, bufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 18.0
 */
export function CVMetalBufferCacheFlush(bufferCache: any, options: number): void;

/**
 * @since 18.0
 */
export function CVMetalBufferCacheGetTypeID(): number;

/**
 * @since 18.0
 */
export function CVMetalBufferGetBuffer(buffer: any): MTLBuffer | null;

/**
 * @since 18.0
 */
export function CVMetalBufferGetTypeID(): number;

/**
 * @since 8.0
 */
export function CVMetalTextureCacheCreate(allocator: any | null, cacheAttributes: NSDictionary<any, any> | null, metalDevice: MTLDevice, textureAttributes: NSDictionary<any, any> | null, cacheOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CVMetalTextureCacheCreateTextureFromImage(allocator: any | null, textureCache: any, sourceImage: any, textureAttributes: NSDictionary<any, any> | null, pixelFormat: MTLPixelFormat, width: number, height: number, planeIndex: number, textureOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function CVMetalTextureCacheFlush(textureCache: any, options: number): void;

/**
 * @since 8.0
 */
export function CVMetalTextureCacheGetTypeID(): number;

/**
 * @since 8.0
 */
export function CVMetalTextureGetCleanTexCoords(image: any, lowerLeft: interop.Reference<number>, lowerRight: interop.Reference<number>, upperRight: interop.Reference<number>, upperLeft: interop.Reference<number>): void;

/**
 * @since 8.0
 */
export function CVMetalTextureGetTexture(image: any): MTLTexture | null;

/**
 * @since 8.0
 */
export function CVMetalTextureGetTypeID(): number;

/**
 * @since 8.0
 */
export function CVMetalTextureIsFlipped(image: any): boolean;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function CVOpenGLESTextureCacheCreate(allocator: any | null, cacheAttributes: NSDictionary<any, any> | null, eaglContext: EAGLContext, textureAttributes: NSDictionary<any, any> | null, cacheOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function CVOpenGLESTextureCacheCreateTextureFromImage(allocator: any | null, textureCache: any, sourceImage: any, textureAttributes: NSDictionary<any, any> | null, target: number, internalFormat: number, width: number, height: number, format: number, type: number, planeIndex: number, textureOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function CVOpenGLESTextureCacheFlush(textureCache: any, options: number): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function CVOpenGLESTextureCacheGetTypeID(): number;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function CVOpenGLESTextureGetCleanTexCoords(image: any, lowerLeft: interop.Reference<number>, lowerRight: interop.Reference<number>, upperRight: interop.Reference<number>, upperLeft: interop.Reference<number>): void;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function CVOpenGLESTextureGetName(image: any): number;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function CVOpenGLESTextureGetTarget(image: any): number;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function CVOpenGLESTextureGetTypeID(): number;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export function CVOpenGLESTextureIsFlipped(image: any): boolean;

/**
 * @since 15.0
 */
export function CVPixelBufferCopyCreationAttributes(pixelBuffer: any): NSDictionary<any, any>;

/**
 * @since 4.0
 */
export function CVPixelBufferCreate(allocator: any | null, width: number, height: number, pixelFormatType: number, pixelBufferAttributes: NSDictionary<any, any> | null, pixelBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CVPixelBufferCreateResolvedAttributesDictionary(allocator: any | null, attributes: NSArray<any> | any[] | null, resolvedDictionaryOut: interop.Pointer | interop.Reference<NSDictionary<any, any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CVPixelBufferCreateWithBytes(allocator: any | null, width: number, height: number, pixelFormatType: number, baseAddress: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, bytesPerRow: number, releaseCallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null) => void> | null, releaseRefCon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pixelBufferAttributes: NSDictionary<any, any> | null, pixelBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CVPixelBufferCreateWithIOSurface(allocator: any | null, surface: IOSurface, pixelBufferAttributes: NSDictionary<any, any> | null, pixelBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CVPixelBufferCreateWithPlanarBytes(allocator: any | null, width: number, height: number, pixelFormatType: number, dataPtr: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, dataSize: number, numberOfPlanes: number, planeBaseAddress: interop.Reference<interop.Pointer | interop.Reference<any> | null>, planeWidth: interop.Reference<number>, planeHeight: interop.Reference<number>, planeBytesPerRow: interop.Reference<number>, releaseCallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: number, p5: interop.Reference<interop.Pointer | interop.Reference<any> | null> | null) => void> | null, releaseRefCon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, pixelBufferAttributes: NSDictionary<any, any> | null, pixelBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CVPixelBufferFillExtendedPixels(pixelBuffer: any): number;

/**
 * @since 4.0
 */
export function CVPixelBufferGetBaseAddress(pixelBuffer: any): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 4.0
 */
export function CVPixelBufferGetBaseAddressOfPlane(pixelBuffer: any, planeIndex: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 4.0
 */
export function CVPixelBufferGetBytesPerRow(pixelBuffer: any): number;

/**
 * @since 4.0
 */
export function CVPixelBufferGetBytesPerRowOfPlane(pixelBuffer: any, planeIndex: number): number;

/**
 * @since 4.0
 */
export function CVPixelBufferGetDataSize(pixelBuffer: any): number;

/**
 * @since 4.0
 */
export function CVPixelBufferGetExtendedPixels(pixelBuffer: any, extraColumnsOnLeft: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, extraColumnsOnRight: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, extraRowsOnTop: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null, extraRowsOnBottom: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): void;

/**
 * @since 4.0
 */
export function CVPixelBufferGetHeight(pixelBuffer: any): number;

/**
 * @since 4.0
 */
export function CVPixelBufferGetHeightOfPlane(pixelBuffer: any, planeIndex: number): number;

/**
 * @since 4.0
 */
export function CVPixelBufferGetIOSurface(pixelBuffer: any | null): interop.Unmanaged<IOSurface | null>;

/**
 * @since 4.0
 */
export function CVPixelBufferGetPixelFormatType(pixelBuffer: any): number;

/**
 * @since 4.0
 */
export function CVPixelBufferGetPlaneCount(pixelBuffer: any): number;

/**
 * @since 4.0
 */
export function CVPixelBufferGetTypeID(): number;

/**
 * @since 4.0
 */
export function CVPixelBufferGetWidth(pixelBuffer: any): number;

/**
 * @since 4.0
 */
export function CVPixelBufferGetWidthOfPlane(pixelBuffer: any, planeIndex: number): number;

/**
 * @since 4.0
 */
export function CVPixelBufferIsCompatibleWithAttributes(pixelBuffer: any, attributes: NSDictionary<any, any> | null): boolean;

/**
 * @since 4.0
 */
export function CVPixelBufferIsPlanar(pixelBuffer: any): boolean;

/**
 * @since 4.0
 */
export function CVPixelBufferLockBaseAddress(pixelBuffer: any, lockFlags: CVPixelBufferLockFlags): number;

export const enum CVPixelBufferLockFlags {

	kCVPixelBufferLock_ReadOnly = 1
}

/**
 * @since 4.0
 */
export function CVPixelBufferPoolCreate(allocator: any | null, poolAttributes: NSDictionary<any, any> | null, pixelBufferAttributes: NSDictionary<any, any> | null, poolOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CVPixelBufferPoolCreatePixelBuffer(allocator: any | null, pixelBufferPool: any, pixelBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 4.0
 */
export function CVPixelBufferPoolCreatePixelBufferWithAuxAttributes(allocator: any | null, pixelBufferPool: any, auxAttributes: NSDictionary<any, any> | null, pixelBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

export function CVPixelBufferPoolFlush(pool: any, options: CVPixelBufferPoolFlushFlags): void;

export const enum CVPixelBufferPoolFlushFlags {

	kCVPixelBufferPoolFlushExcessBuffers = 1
}

/**
 * @since 4.0
 */
export function CVPixelBufferPoolGetAttributes(pool: any): NSDictionary<any, any> | null;

/**
 * @since 4.0
 */
export function CVPixelBufferPoolGetPixelBufferAttributes(pool: any): NSDictionary<any, any> | null;

/**
 * @since 4.0
 */
export function CVPixelBufferPoolGetTypeID(): number;

/**
 * @since 4.0
 */
export function CVPixelBufferPoolRelease(pixelBufferPool: any | null): void;

/**
 * @since 4.0
 */
export function CVPixelBufferPoolRetain(pixelBufferPool: any | null): interop.Unmanaged<any | null>;

/**
 * @since 4.0
 */
export function CVPixelBufferRelease(texture: any | null): void;

/**
 * @since 4.0
 */
export function CVPixelBufferRetain(texture: any | null): interop.Unmanaged<any | null>;

/**
 * @since 4.0
 */
export function CVPixelBufferUnlockBaseAddress(pixelBuffer: any, unlockFlags: CVPixelBufferLockFlags): number;

/**
 * @since 4.0
 */
export function CVPixelFormatDescriptionArrayCreateWithAllPixelFormatTypes(allocator: any | null): NSArray<any> | null;

/**
 * @since 4.0
 */
export function CVPixelFormatDescriptionCreateWithPixelFormatType(allocator: any | null, pixelFormat: number): NSDictionary<any, any> | null;

/**
 * @since 4.0
 */
export function CVPixelFormatDescriptionRegisterDescriptionWithPixelFormatType(description: NSDictionary<any, any>, pixelFormat: number): void;

/**
 * @since 26.0
 */
export function CVPixelFormatTypeCopyFourCharCodeString(pixelFormat: number): string;

export interface CVPlanarComponentInfo {
	offset: number;
	rowBytes: number;
}
export var CVPlanarComponentInfo: interop.StructType<CVPlanarComponentInfo>;

export interface CVPlanarPixelBufferInfo {
	componentInfo: interop.Reference<CVPlanarComponentInfo>;
}
export var CVPlanarPixelBufferInfo: interop.StructType<CVPlanarPixelBufferInfo>;

export interface CVPlanarPixelBufferInfo_YCbCrBiPlanar {
	componentInfoY: CVPlanarComponentInfo;
	componentInfoCbCr: CVPlanarComponentInfo;
}
export var CVPlanarPixelBufferInfo_YCbCrBiPlanar: interop.StructType<CVPlanarPixelBufferInfo_YCbCrBiPlanar>;

export interface CVPlanarPixelBufferInfo_YCbCrPlanar {
	componentInfoY: CVPlanarComponentInfo;
	componentInfoCb: CVPlanarComponentInfo;
	componentInfoCr: CVPlanarComponentInfo;
}
export var CVPlanarPixelBufferInfo_YCbCrPlanar: interop.StructType<CVPlanarPixelBufferInfo_YCbCrPlanar>;

export interface CVSMPTETime {
	subframes: number;
	subframeDivisor: number;
	counter: number;
	type: number;
	flags: number;
	hours: number;
	minutes: number;
	seconds: number;
	frames: number;
}
export var CVSMPTETime: interop.StructType<CVSMPTETime>;

export const enum CVSMPTETimeFlags {

	kCVSMPTETimeValid = 1,

	kCVSMPTETimeRunning = 2
}

export const enum CVSMPTETimeType {

	kCVSMPTETimeType24 = 0,

	kCVSMPTETimeType25 = 1,

	kCVSMPTETimeType30Drop = 2,

	kCVSMPTETimeType30 = 3,

	kCVSMPTETimeType2997 = 4,

	kCVSMPTETimeType2997Drop = 5,

	kCVSMPTETimeType60 = 6,

	kCVSMPTETimeType5994 = 7
}

export interface CVTime {
	timeValue: number;
	timeScale: number;
	flags: number;
}
export var CVTime: interop.StructType<CVTime>;

export const enum CVTimeFlags {

	kCVTimeIsIndefinite = 1
}

export interface CVTimeStamp {
	version: number;
	videoTimeScale: number;
	videoTime: number;
	hostTime: number;
	rateScalar: number;
	videoRefreshPeriod: number;
	smpteTime: CVSMPTETime;
	flags: number;
	reserved: number;
}
export var CVTimeStamp: interop.StructType<CVTimeStamp>;

export const enum CVTimeStampFlags {

	kCVTimeStampVideoTimeValid = 1,

	kCVTimeStampHostTimeValid = 2,

	kCVTimeStampSMPTETimeValid = 4,

	kCVTimeStampVideoRefreshPeriodValid = 8,

	kCVTimeStampRateScalarValid = 16,

	kCVTimeStampTopField = 65536,

	kCVTimeStampBottomField = 131072,

	kCVTimeStampVideoHostTimeValid = 3,

	kCVTimeStampIsInterlaced = 196608
}

/**
 * @since 11.0
 */
export function CVTransferFunctionGetIntegerCodePointForString(transferFunctionString: string | null): number;

/**
 * @since 11.0
 */
export function CVTransferFunctionGetStringForIntegerCodePoint(transferFunctionCodePoint: number): interop.Unmanaged<string | null>;

/**
 * @since 11.0
 */
export function CVYCbCrMatrixGetIntegerCodePointForString(yCbCrMatrixString: string | null): number;

/**
 * @since 11.0
 */
export function CVYCbCrMatrixGetStringForIntegerCodePoint(yCbCrMatrixCodePoint: number): interop.Unmanaged<string | null>;

/**
 * @since 4.0
 */
export var kCVBufferMovieTimeKey: string;

/**
 * @since 4.0
 */
export var kCVBufferNonPropagatedAttachmentsKey: string;

/**
 * @since 4.0
 */
export var kCVBufferPropagatedAttachmentsKey: string;

/**
 * @since 4.0
 */
export var kCVBufferTimeScaleKey: string;

/**
 * @since 4.0
 */
export var kCVBufferTimeValueKey: string;

/**
 * @since 8.0
 */
export var kCVImageBufferAlphaChannelIsOpaque: string;

/**
 * @since 13.0
 */
export var kCVImageBufferAlphaChannelModeKey: string;

/**
 * @since 13.0
 */
export var kCVImageBufferAlphaChannelMode_PremultipliedAlpha: string;

/**
 * @since 13.0
 */
export var kCVImageBufferAlphaChannelMode_StraightAlpha: string;

/**
 * @since 15.0
 */
export var kCVImageBufferAmbientViewingEnvironmentKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferCGColorSpaceKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferChromaLocationBottomFieldKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferChromaLocationTopFieldKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferChromaLocation_Bottom: string;

/**
 * @since 4.0
 */
export var kCVImageBufferChromaLocation_BottomLeft: string;

/**
 * @since 4.0
 */
export var kCVImageBufferChromaLocation_Center: string;

/**
 * @since 4.0
 */
export var kCVImageBufferChromaLocation_DV420: string;

/**
 * @since 4.0
 */
export var kCVImageBufferChromaLocation_Left: string;

/**
 * @since 4.0
 */
export var kCVImageBufferChromaLocation_Top: string;

/**
 * @since 4.0
 */
export var kCVImageBufferChromaLocation_TopLeft: string;

/**
 * @since 4.0
 */
export var kCVImageBufferChromaSubsamplingKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferChromaSubsampling_411: string;

/**
 * @since 4.0
 */
export var kCVImageBufferChromaSubsampling_420: string;

/**
 * @since 4.0
 */
export var kCVImageBufferChromaSubsampling_422: string;

/**
 * @since 4.0
 */
export var kCVImageBufferCleanApertureHeightKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferCleanApertureHorizontalOffsetKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferCleanApertureKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferCleanApertureVerticalOffsetKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferCleanApertureWidthKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferColorPrimariesKey: string;

/**
 * @since 9.0
 */
export var kCVImageBufferColorPrimaries_DCI_P3: string;

/**
 * @since 4.0
 */
export var kCVImageBufferColorPrimaries_EBU_3213: string;

/**
 * @since 9.0
 */
export var kCVImageBufferColorPrimaries_ITU_R_2020: string;

/**
 * @since 4.0
 */
export var kCVImageBufferColorPrimaries_ITU_R_709_2: string;

/**
 * @since 6.0
 */
export var kCVImageBufferColorPrimaries_P22: string;

/**
 * @since 9.0
 */
export var kCVImageBufferColorPrimaries_P3_D65: string;

/**
 * @since 4.0
 */
export var kCVImageBufferColorPrimaries_SMPTE_C: string;

/**
 * @since 11.0
 */
export var kCVImageBufferContentLightLevelInfoKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferDisplayDimensionsKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferDisplayHeightKey: string;

/**
 * @since 26.0
 */
export var kCVImageBufferDisplayMaskRectangleKey: string;

/**
 * @since 26.0
 */
export var kCVImageBufferDisplayMaskRectangleStereoLeftKey: string;

/**
 * @since 26.0
 */
export var kCVImageBufferDisplayMaskRectangleStereoRightKey: string;

/**
 * @since 26.0
 */
export var kCVImageBufferDisplayMaskRectangle_LeftEdgePointsKey: string;

/**
 * @since 26.0
 */
export var kCVImageBufferDisplayMaskRectangle_RectangleHeightKey: string;

/**
 * @since 26.0
 */
export var kCVImageBufferDisplayMaskRectangle_RectangleLeftKey: string;

/**
 * @since 26.0
 */
export var kCVImageBufferDisplayMaskRectangle_RectangleTopKey: string;

/**
 * @since 26.0
 */
export var kCVImageBufferDisplayMaskRectangle_RectangleWidthKey: string;

/**
 * @since 26.0
 */
export var kCVImageBufferDisplayMaskRectangle_ReferenceRasterHeightKey: string;

/**
 * @since 26.0
 */
export var kCVImageBufferDisplayMaskRectangle_ReferenceRasterWidthKey: string;

/**
 * @since 26.0
 */
export var kCVImageBufferDisplayMaskRectangle_RightEdgePointsKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferDisplayWidthKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferFieldCountKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferFieldDetailKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferFieldDetailSpatialFirstLineEarly: string;

/**
 * @since 4.0
 */
export var kCVImageBufferFieldDetailSpatialFirstLineLate: string;

/**
 * @since 4.0
 */
export var kCVImageBufferFieldDetailTemporalBottomFirst: string;

/**
 * @since 4.0
 */
export var kCVImageBufferFieldDetailTemporalTopFirst: string;

/**
 * @since 4.0
 */
export var kCVImageBufferGammaLevelKey: string;

/**
 * @since 17.0
 */
export var kCVImageBufferHorizontalDisparityAdjustmentKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferICCProfileKey: string;

/**
 * @since 17.2
 */
export var kCVImageBufferLogTransferFunctionKey: string;

/**
 * @since 17.2
 */
export var kCVImageBufferLogTransferFunction_AppleLog: string;

/**
 * @since 26.0
 */
export var kCVImageBufferLogTransferFunction_AppleLog2: string;

/**
 * @since 11.0
 */
export var kCVImageBufferMasteringDisplayColorVolumeKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferPixelAspectRatioHorizontalSpacingKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferPixelAspectRatioKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferPixelAspectRatioVerticalSpacingKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferPreferredCleanApertureKey: string;

/**
 * @since 15.0
 */
export var kCVImageBufferRegionOfInterestKey: string;

/**
 * @since 18.0
 */
export var kCVImageBufferSceneIlluminationKey: string;

/**
 * @since 4.0
 */
export var kCVImageBufferTransferFunctionKey: string;

/**
 * @since 9.0
 */
export var kCVImageBufferTransferFunction_ITU_R_2020: string;

/**
 * @since 11.0
 */
export var kCVImageBufferTransferFunction_ITU_R_2100_HLG: string;

/**
 * @since 4.0
 */
export var kCVImageBufferTransferFunction_ITU_R_709_2: string;

/**
 * @since 12.0
 */
export var kCVImageBufferTransferFunction_Linear: string;

/**
 * @since 4.0
 */
export var kCVImageBufferTransferFunction_SMPTE_240M_1995: string;

/**
 * @since 11.0
 */
export var kCVImageBufferTransferFunction_SMPTE_ST_2084_PQ: string;

/**
 * @since 10.0
 */
export var kCVImageBufferTransferFunction_SMPTE_ST_428_1: string;

/**
 * @since 4.0
 */
export var kCVImageBufferTransferFunction_UseGamma: string;

/**
 * @since 11.0
 */
export var kCVImageBufferTransferFunction_sRGB: string;

/**
 * @since 4.0
 */
export var kCVImageBufferYCbCrMatrixKey: string;

/**
 * @since 9.0
 * @deprecated 14.0
 */
export var kCVImageBufferYCbCrMatrix_DCI_P3: string;

/**
 * @since 9.0
 */
export var kCVImageBufferYCbCrMatrix_ITU_R_2020: string;

/**
 * @since 4.0
 */
export var kCVImageBufferYCbCrMatrix_ITU_R_601_4: string;

/**
 * @since 4.0
 */
export var kCVImageBufferYCbCrMatrix_ITU_R_709_2: string;

/**
 * @since 9.0
 * @deprecated 14.0
 */
export var kCVImageBufferYCbCrMatrix_P3_D65: string;

/**
 * @since 4.0
 */
export var kCVImageBufferYCbCrMatrix_SMPTE_240M_1995: string;

export var kCVIndefiniteTime: CVTime;

/**
 * @since 18.0
 */
export var kCVMetalBufferCacheMaximumBufferAgeKey: string;

/**
 * @since 8.0
 */
export var kCVMetalTextureCacheMaximumTextureAgeKey: string;

/**
 * @since 13.0
 */
export var kCVMetalTextureStorageMode: string;

/**
 * @since 11.0
 */
export var kCVMetalTextureUsage: string;

/**
 * @since 5.0
 * @deprecated 12.0
 */
export var kCVOpenGLESTextureCacheMaximumTextureAgeKey: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferBytesPerRowAlignmentKey: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferCGBitmapContextCompatibilityKey: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferCGImageCompatibilityKey: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferExtendedPixelsBottomKey: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferExtendedPixelsLeftKey: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferExtendedPixelsRightKey: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferExtendedPixelsTopKey: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferHeightKey: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferIOSurfaceCoreAnimationCompatibilityKey: string;

/**
 * @since 5.0
 */
export var kCVPixelBufferIOSurfaceOpenGLESFBOCompatibilityKey: string;

/**
 * @since 5.0
 */
export var kCVPixelBufferIOSurfaceOpenGLESTextureCompatibilityKey: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferIOSurfacePropertiesKey: string;

/**
 * @since 15.0
 */
export var kCVPixelBufferIOSurfacePurgeableKey: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferMemoryAllocatorKey: string;

/**
 * @since 8.0
 */
export var kCVPixelBufferMetalCompatibilityKey: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferOpenGLCompatibilityKey: string;

/**
 * @since 6.0
 */
export var kCVPixelBufferOpenGLESCompatibilityKey: string;

/**
 * @since 9.0
 */
export var kCVPixelBufferOpenGLESTextureCacheCompatibilityKey: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferPixelFormatTypeKey: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferPlaneAlignmentKey: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferPoolAllocationThresholdKey: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferPoolFreeBufferNotification: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferPoolMaximumBufferAgeKey: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferPoolMinimumBufferCountKey: string;

/**
 * @since 14.0
 */
export var kCVPixelBufferProResRAWKey_BlackLevel: string;

/**
 * @since 14.0
 */
export var kCVPixelBufferProResRAWKey_ColorMatrix: string;

/**
 * @since 14.0
 */
export var kCVPixelBufferProResRAWKey_GainFactor: string;

/**
 * @since 15.0
 */
export var kCVPixelBufferProResRAWKey_MetadataExtension: string;

/**
 * @since 14.0
 */
export var kCVPixelBufferProResRAWKey_RecommendedCrop: string;

/**
 * @since 14.0
 */
export var kCVPixelBufferProResRAWKey_SenselSitingOffsets: string;

/**
 * @since 14.0
 */
export var kCVPixelBufferProResRAWKey_WhiteBalanceBlueFactor: string;

/**
 * @since 14.0
 */
export var kCVPixelBufferProResRAWKey_WhiteBalanceCCT: string;

/**
 * @since 14.0
 */
export var kCVPixelBufferProResRAWKey_WhiteBalanceRedFactor: string;

/**
 * @since 14.0
 */
export var kCVPixelBufferProResRAWKey_WhiteLevel: string;

/**
 * @since 14.0
 */
export var kCVPixelBufferVersatileBayerKey_BayerPattern: string;

/**
 * @since 4.0
 */
export var kCVPixelBufferWidthKey: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatBitsPerBlock: string;

/**
 * @since 18.0
 */
export var kCVPixelFormatBitsPerComponent: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatBlackBlock: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatBlockHeight: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatBlockHorizontalAlignment: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatBlockVerticalAlignment: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatBlockWidth: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatCGBitmapContextCompatibility: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatCGBitmapInfo: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatCGImageCompatibility: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatCodecType: string;

/**
 * @since 9.0
 */
export var kCVPixelFormatComponentRange: string;

/**
 * @since 9.0
 */
export var kCVPixelFormatComponentRange_FullRange: string;

/**
 * @since 9.0
 */
export var kCVPixelFormatComponentRange_VideoRange: string;

/**
 * @since 9.0
 */
export var kCVPixelFormatComponentRange_WideRange: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatConstant: string;

/**
 * @since 4.3
 */
export var kCVPixelFormatContainsAlpha: string;

/**
 * @since 12.0
 */
export var kCVPixelFormatContainsGrayscale: string;

/**
 * @since 8.0
 */
export var kCVPixelFormatContainsRGB: string;

/**
 * @since 16.0
 */
export var kCVPixelFormatContainsSenselArray: string;

/**
 * @since 8.0
 */
export var kCVPixelFormatContainsYCbCr: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatFillExtendedPixelsCallback: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatFourCC: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatHorizontalSubsampling: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatName: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatOpenGLCompatibility: string;

/**
 * @since 5.0
 */
export var kCVPixelFormatOpenGLESCompatibility: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatOpenGLFormat: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatOpenGLInternalFormat: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatOpenGLType: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatPlanes: string;

/**
 * @since 4.0
 */
export var kCVPixelFormatQDCompatibility: string;

export const kCVPixelFormatType_128RGBAFloat: number;

export const kCVPixelFormatType_14Bayer_BGGR: number;

export const kCVPixelFormatType_14Bayer_GBRG: number;

export const kCVPixelFormatType_14Bayer_GRBG: number;

export const kCVPixelFormatType_14Bayer_RGGB: number;

export const kCVPixelFormatType_16BE555: number;

export const kCVPixelFormatType_16BE565: number;

export const kCVPixelFormatType_16Gray: number;

export const kCVPixelFormatType_16LE555: number;

export const kCVPixelFormatType_16LE5551: number;

export const kCVPixelFormatType_16LE565: number;

export const kCVPixelFormatType_16VersatileBayer: number;

export const kCVPixelFormatType_1IndexedGray_WhiteIsZero: number;

export const kCVPixelFormatType_1Monochrome: number;

export const kCVPixelFormatType_24BGR: number;

export const kCVPixelFormatType_24RGB: number;

export const kCVPixelFormatType_2Indexed: number;

export const kCVPixelFormatType_2IndexedGray_WhiteIsZero: number;

export const kCVPixelFormatType_30RGB: number;

export const kCVPixelFormatType_30RGBLEPackedWideGamut: number;

export const kCVPixelFormatType_30RGBLE_8A_BiPlanar: number;

export const kCVPixelFormatType_30RGB_r210: number;

export const kCVPixelFormatType_32ABGR: number;

export const kCVPixelFormatType_32ARGB: number;

export const kCVPixelFormatType_32AlphaGray: number;

export const kCVPixelFormatType_32BGRA: number;

export const kCVPixelFormatType_32RGBA: number;

export const kCVPixelFormatType_40ARGBLEWideGamut: number;

export const kCVPixelFormatType_40ARGBLEWideGamutPremultiplied: number;

export const kCVPixelFormatType_420YpCbCr10BiPlanarFullRange: number;

export const kCVPixelFormatType_420YpCbCr10BiPlanarVideoRange: number;

export const kCVPixelFormatType_420YpCbCr8BiPlanarFullRange: number;

export const kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange: number;

export const kCVPixelFormatType_420YpCbCr8Planar: number;

export const kCVPixelFormatType_420YpCbCr8PlanarFullRange: number;

export const kCVPixelFormatType_420YpCbCr8VideoRange_8A_TriPlanar: number;

export const kCVPixelFormatType_422YpCbCr10: number;

export const kCVPixelFormatType_422YpCbCr10BiPlanarFullRange: number;

export const kCVPixelFormatType_422YpCbCr10BiPlanarVideoRange: number;

export const kCVPixelFormatType_422YpCbCr16: number;

export const kCVPixelFormatType_422YpCbCr16BiPlanarVideoRange: number;

export const kCVPixelFormatType_422YpCbCr8: number;

export const kCVPixelFormatType_422YpCbCr8BiPlanarFullRange: number;

export const kCVPixelFormatType_422YpCbCr8BiPlanarVideoRange: number;

export const kCVPixelFormatType_422YpCbCr8FullRange: number;

export const kCVPixelFormatType_422YpCbCr8_yuvs: number;

export const kCVPixelFormatType_422YpCbCr_4A_8BiPlanar: number;

export const kCVPixelFormatType_4444AYpCbCr16: number;

export const kCVPixelFormatType_4444AYpCbCr8: number;

export const kCVPixelFormatType_4444AYpCbCrFloat: number;

export const kCVPixelFormatType_4444YpCbCrA8: number;

export const kCVPixelFormatType_4444YpCbCrA8R: number;

export const kCVPixelFormatType_444YpCbCr10: number;

export const kCVPixelFormatType_444YpCbCr10BiPlanarFullRange: number;

export const kCVPixelFormatType_444YpCbCr10BiPlanarVideoRange: number;

export const kCVPixelFormatType_444YpCbCr16BiPlanarVideoRange: number;

export const kCVPixelFormatType_444YpCbCr16VideoRange_16A_TriPlanar: number;

export const kCVPixelFormatType_444YpCbCr8: number;

export const kCVPixelFormatType_444YpCbCr8BiPlanarFullRange: number;

export const kCVPixelFormatType_444YpCbCr8BiPlanarVideoRange: number;

export const kCVPixelFormatType_48RGB: number;

export const kCVPixelFormatType_4Indexed: number;

export const kCVPixelFormatType_4IndexedGray_WhiteIsZero: number;

export const kCVPixelFormatType_64ARGB: number;

export const kCVPixelFormatType_64RGBAHalf: number;

export const kCVPixelFormatType_64RGBALE: number;

export const kCVPixelFormatType_64RGBA_DownscaledProResRAW: number;

export const kCVPixelFormatType_8Indexed: number;

export const kCVPixelFormatType_8IndexedGray_WhiteIsZero: number;

export const kCVPixelFormatType_96VersatileBayerPacked12: number;

export const kCVPixelFormatType_ARGB2101010LEPacked: number;

export const kCVPixelFormatType_DepthFloat16: number;

export const kCVPixelFormatType_DepthFloat32: number;

export const kCVPixelFormatType_DisparityFloat16: number;

export const kCVPixelFormatType_DisparityFloat32: number;

export const kCVPixelFormatType_Lossless_30RGBLEPackedWideGamut: number;

export const kCVPixelFormatType_Lossless_30RGBLE_8A_BiPlanar: number;

export const kCVPixelFormatType_Lossless_32BGRA: number;

export const kCVPixelFormatType_Lossless_420YpCbCr10PackedBiPlanarFullRange: number;

export const kCVPixelFormatType_Lossless_420YpCbCr10PackedBiPlanarVideoRange: number;

export const kCVPixelFormatType_Lossless_420YpCbCr8BiPlanarFullRange: number;

export const kCVPixelFormatType_Lossless_420YpCbCr8BiPlanarVideoRange: number;

export const kCVPixelFormatType_Lossless_422YpCbCr10PackedBiPlanarVideoRange: number;

export const kCVPixelFormatType_Lossless_64RGBAHalf: number;

export const kCVPixelFormatType_Lossy_32BGRA: number;

export const kCVPixelFormatType_Lossy_420YpCbCr10PackedBiPlanarVideoRange: number;

export const kCVPixelFormatType_Lossy_420YpCbCr8BiPlanarFullRange: number;

export const kCVPixelFormatType_Lossy_420YpCbCr8BiPlanarVideoRange: number;

export const kCVPixelFormatType_Lossy_422YpCbCr10PackedBiPlanarVideoRange: number;

export const kCVPixelFormatType_OneComponent10: number;

export const kCVPixelFormatType_OneComponent12: number;

export const kCVPixelFormatType_OneComponent16: number;

export const kCVPixelFormatType_OneComponent16Half: number;

export const kCVPixelFormatType_OneComponent32Float: number;

export const kCVPixelFormatType_OneComponent8: number;

export const kCVPixelFormatType_TwoComponent16: number;

export const kCVPixelFormatType_TwoComponent16Half: number;

export const kCVPixelFormatType_TwoComponent32Float: number;

export const kCVPixelFormatType_TwoComponent8: number;

/**
 * @since 4.0
 */
export var kCVPixelFormatVerticalSubsampling: string;

export const kCVReturnAllocationFailed: number;

export const kCVReturnDisplayLinkAlreadyRunning: number;

export const kCVReturnDisplayLinkCallbacksNotSet: number;

export const kCVReturnDisplayLinkNotRunning: number;

export const kCVReturnError: number;

export const kCVReturnFirst: number;

export const kCVReturnInvalidArgument: number;

export const kCVReturnInvalidDisplay: number;

export const kCVReturnInvalidPixelBufferAttributes: number;

export const kCVReturnInvalidPixelFormat: number;

export const kCVReturnInvalidPoolAttributes: number;

export const kCVReturnInvalidSize: number;

export const kCVReturnLast: number;

export const kCVReturnPixelBufferNotMetalCompatible: number;

export const kCVReturnPixelBufferNotOpenGLCompatible: number;

export const kCVReturnPoolAllocationFailed: number;

export const kCVReturnRetry: number;

export const kCVReturnSuccess: number;

export const kCVReturnUnsupported: number;

export const kCVReturnWouldExceedAllocationThreshold: number;

export const kCVVersatileBayer_BayerPattern_BGGR: number;

export const kCVVersatileBayer_BayerPattern_GBRG: number;

export const kCVVersatileBayer_BayerPattern_GRBG: number;

export const kCVVersatileBayer_BayerPattern_RGGB: number;

export var kCVZeroTime: CVTime;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreVideo": typeof import("ns:native/ios/CoreVideo");
	}
}

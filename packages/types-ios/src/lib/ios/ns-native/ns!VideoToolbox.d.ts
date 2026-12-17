/// <reference path="./ns!CoreMedia.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!Metal.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/VideoToolbox" {
import type * as interop from "ns:interop";
import { CMTime, CMTimeRange } from "ns:native/ios/CoreMedia";
import { NSArray, NSDictionary, NSError, NSURL } from "ns:native/ios/Foundation";
import { MTLCommandBuffer } from "ns:native/ios/Metal";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/CoreMedia";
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
 * @since 8.0
 */
export function VTCompressionSessionBeginPass(session: any, beginPassFlags: VTCompressionSessionOptionFlags, reserved: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 8.0
 */
export function VTCompressionSessionCompleteFrames(session: any, completeUntilPresentationTimeStamp: CMTime): number;

/**
 * @since 8.0
 */
export function VTCompressionSessionCreate(allocator: any | null, width: number, height: number, codecType: number, encoderSpecification: NSDictionary<any, any> | null, sourceImageBufferAttributes: NSDictionary<any, any> | null, compressedDataAllocator: any | null, outputCallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: VTEncodeInfoFlags, p5: any | null) => void> | null, outputCallbackRefCon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, compressionSessionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function VTCompressionSessionEncodeFrame(session: any, imageBuffer: any, presentationTimeStamp: CMTime, duration: CMTime, frameProperties: NSDictionary<any, any> | null, sourceFrameRefcon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, infoFlagsOut: interop.Pointer | interop.Reference<VTEncodeInfoFlags> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 9.0
 */
export function VTCompressionSessionEncodeFrameWithOutputHandler(session: any, imageBuffer: any, presentationTimeStamp: CMTime, duration: CMTime, frameProperties: NSDictionary<any, any> | null, infoFlagsOut: interop.Pointer | interop.Reference<VTEncodeInfoFlags> | ArrayBufferLike | ArrayBufferView | null, outputHandler: (p1: number, p2: VTEncodeInfoFlags, p3: any | null) => void): number;

/**
 * @since 17.0
 */
export function VTCompressionSessionEncodeMultiImageFrame(session: any, taggedBufferGroup: any, presentationTimeStamp: CMTime, duration: CMTime, frameProperties: NSDictionary<any, any> | null, sourceFrameRefcon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, infoFlagsOut: interop.Pointer | interop.Reference<VTEncodeInfoFlags> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 17.0
 */
export function VTCompressionSessionEncodeMultiImageFrameWithOutputHandler(session: any, taggedBufferGroup: any, presentationTimeStamp: CMTime, duration: CMTime, frameProperties: NSDictionary<any, any> | null, infoFlagsOut: interop.Pointer | interop.Reference<VTEncodeInfoFlags> | ArrayBufferLike | ArrayBufferView | null, outputHandler: (p1: number, p2: VTEncodeInfoFlags, p3: any | null) => void): number;

/**
 * @since 8.0
 */
export function VTCompressionSessionEndPass(session: any, furtherPassesRequestedOut: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null | null, reserved: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 8.0
 */
export function VTCompressionSessionGetPixelBufferPool(session: any): any | null;

/**
 * @since 8.0
 */
export function VTCompressionSessionGetTimeRangesForNextPass(session: any, timeRangeCountOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, timeRangeArrayOut: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<CMTimeRange> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function VTCompressionSessionGetTypeID(): number;

/**
 * @since 8.0
 */
export function VTCompressionSessionInvalidate(session: any): void;

/**
 * @since 8.0
 */
export const enum VTCompressionSessionOptionFlags {

	kVTCompressionSessionBeginFinalPass = 1
}

/**
 * @since 8.0
 */
export function VTCompressionSessionPrepareToEncodeFrames(session: any): number;

/**
 * @since 11.0
 */
export function VTCopySupportedPropertyDictionaryForEncoder(width: number, height: number, codecType: number, encoderSpecification: NSDictionary<any, any> | null, encoderIDOut: interop.Pointer | interop.Reference<string | null> | ArrayBufferLike | ArrayBufferView | null, supportedPropertiesOut: interop.Pointer | interop.Reference<NSDictionary<any, any> | null> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 8.0
 */
export function VTCopyVideoEncoderList(options: NSDictionary<any, any> | null, listOfVideoEncodersOut: interop.Pointer | interop.Reference<NSArray<any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 9.0
 */
export function VTCreateCGImageFromCVPixelBuffer(pixelBuffer: any, options: NSDictionary<any, any> | null, imageOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

export const enum VTDecodeFrameFlags {

	kVTDecodeFrame_EnableAsynchronousDecompression = 1,

	kVTDecodeFrame_DoNotOutputFrame = 2,

	kVTDecodeFrame_1xRealTimePlayback = 4,

	kVTDecodeFrame_EnableTemporalProcessing = 8
}

export const enum VTDecodeInfoFlags {

	kVTDecodeInfo_Asynchronous = 1,

	kVTDecodeInfo_FrameDropped = 2,

	kVTDecodeInfo_ImageBufferModifiable = 4,

	kVTDecodeInfo_SkippedLeadingFrameDropped = 8,

	kVTDecodeInfo_FrameInterrupted = 16
}

/**
 * @since 8.0
 */
export interface VTDecompressionOutputCallbackRecord {
	decompressionOutputCallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: VTDecodeInfoFlags, p5: any | null, p6: CMTime, p7: CMTime) => void> | null;
	decompressionOutputRefCon: interop.Pointer | interop.Reference<any> | null;
}
export var VTDecompressionOutputCallbackRecord: interop.StructType<VTDecompressionOutputCallbackRecord>;

/**
 * @since 8.0
 */
export function VTDecompressionSessionCanAcceptFormatDescription(session: any, newFormatDesc: any): boolean;

/**
 * @since 8.0
 */
export function VTDecompressionSessionCopyBlackPixelBuffer(session: any, pixelBufferOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function VTDecompressionSessionCreate(allocator: any | null, videoFormatDescription: any, videoDecoderSpecification: NSDictionary<any, any> | null, destinationImageBufferAttributes: NSDictionary<any, any> | null, outputCallback: interop.Pointer | interop.Reference<VTDecompressionOutputCallbackRecord> | ArrayBufferLike | ArrayBufferView | null, decompressionSessionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function VTDecompressionSessionDecodeFrame(session: any, sampleBuffer: any, decodeFlags: VTDecodeFrameFlags, sourceFrameRefCon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, infoFlagsOut: interop.Pointer | interop.Reference<VTDecodeInfoFlags> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 17.0
 */
export function VTDecompressionSessionDecodeFrameWithMultiImageCapableOutputHandler(session: any, sampleBuffer: any, decodeFlags: VTDecodeFrameFlags, infoFlagsOut: interop.Pointer | interop.Reference<VTDecodeInfoFlags> | ArrayBufferLike | ArrayBufferView | null, multiImageCapableOutputHandler: (p1: number, p2: VTDecodeInfoFlags, p3: any | null, p4: any | null, p5: CMTime, p6: CMTime) => void): number;

/**
 * @since 18.0
 */
export function VTDecompressionSessionDecodeFrameWithOptions(session: any, sampleBuffer: any, decodeFlags: VTDecodeFrameFlags, frameOptions: NSDictionary<any, any> | null, sourceFrameRefCon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, infoFlagsOut: interop.Pointer | interop.Reference<VTDecodeInfoFlags> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 18.0
 */
export function VTDecompressionSessionDecodeFrameWithOptionsAndOutputHandler(session: any, sampleBuffer: any, decodeFlags: VTDecodeFrameFlags, frameOptions: NSDictionary<any, any> | null, infoFlagsOut: interop.Pointer | interop.Reference<VTDecodeInfoFlags> | ArrayBufferLike | ArrayBufferView | null, outputHandler: (p1: number, p2: VTDecodeInfoFlags, p3: any | null, p4: CMTime, p5: CMTime) => void): number;

/**
 * @since 9.0
 */
export function VTDecompressionSessionDecodeFrameWithOutputHandler(session: any, sampleBuffer: any, decodeFlags: VTDecodeFrameFlags, infoFlagsOut: interop.Pointer | interop.Reference<VTDecodeInfoFlags> | ArrayBufferLike | ArrayBufferView | null, outputHandler: (p1: number, p2: VTDecodeInfoFlags, p3: any | null, p4: CMTime, p5: CMTime) => void): number;

/**
 * @since 8.0
 */
export function VTDecompressionSessionFinishDelayedFrames(session: any): number;

/**
 * @since 8.0
 */
export function VTDecompressionSessionGetTypeID(): number;

/**
 * @since 8.0
 */
export function VTDecompressionSessionInvalidate(session: any): void;

/**
 * @since 17.0
 */
export function VTDecompressionSessionSetMultiImageCallback(decompressionSession: any, outputMultiImageCallback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: interop.Pointer | interop.Reference<any> | null, p3: number, p4: VTDecodeInfoFlags, p5: any | null, p6: CMTime, p7: CMTime) => void>, outputMultiImageRefcon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 8.0
 */
export function VTDecompressionSessionWaitForAsynchronousFrames(session: any): number;

export const enum VTEncodeInfoFlags {

	kVTEncodeInfo_Asynchronous = 1,

	kVTEncodeInfo_FrameDropped = 2
}

/**
 * @since 26.0
 */
export class VTFrameProcessor extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, VTFrameProcessor.Initializers>);

	endSession(): void;

	processWithCommandBufferParameters(commandBuffer: MTLCommandBuffer, parameters: VTFrameProcessorParameters): void;

	processWithParametersCompletionHandler(parameters: VTFrameProcessorParameters, completionHandler: (p1: VTFrameProcessorParameters, p2: NSError | null) => void): void;

	processWithParametersError(parameters: VTFrameProcessorParameters, error?: interop.Reference<NSError>): boolean;

	processWithParametersFrameOutputHandler(parameters: VTFrameProcessorParameters, frameOutputHandler: (p1: VTFrameProcessorParameters, p2: CMTime, p3: boolean, p4: NSError | null) => void): void;

	startSessionWithConfigurationError(configuration: VTFrameProcessorConfiguration, error?: interop.Reference<NSError>): boolean;
}

export namespace VTFrameProcessor {
	/** The initializer token objects VTFrameProcessor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export interface VTFrameProcessorConfiguration extends NSObjectProtocol {

	destinationPixelBufferAttributes: NSDictionary<string, any>;

	frameSupportedPixelFormats: NSArray<number>;

	nextFrameCount?: number;

	previousFrameCount?: number;

	sourcePixelBufferAttributes: NSDictionary<string, any>;
}
export var VTFrameProcessorConfiguration: {

	prototype: VTFrameProcessorConfiguration;
};

export const enum VTFrameProcessorError {

	UnknownError = -19730,

	UnsupportedResolution = -19731,

	SessionNotStarted = -19732,

	SessionAlreadyActive = -19733,

	FatalError = -19734,

	SessionLevelError = -19735,

	InitializationFailed = -19736,

	UnsupportedInput = -19737,

	MemoryAllocationFailure = -19738,

	RevisionNotSupported = -19739,

	ProcessingError = -19740,

	InvalidParameterError = -19741,

	InvalidFrameTiming = -19742,

	AssetDownloadFailed = -19743
}

/**
 * @since 26.0
 */
export var VTFrameProcessorErrorDomain: string;

/**
 * @since 26.0
 */
export class VTFrameProcessorFrame extends NSObject {

	readonly buffer: any;

	readonly presentationTimeStamp: CMTime;

	constructor(o: { buffer: any; presentationTimeStamp: CMTime; });

	constructor(args: interop.Args<{}, VTFrameProcessorFrame.Initializers>);

	initWithBufferPresentationTimeStamp(buffer: any, presentationTimeStamp: CMTime): this;
}

export namespace VTFrameProcessorFrame {
	/** The initializer token objects VTFrameProcessorFrame answers to, for [interop.initializer.args]. */
	type Initializers = { buffer: any; presentationTimeStamp: CMTime; };
}

/**
 * @since 26.0
 */
export class VTFrameProcessorOpticalFlow extends NSObject {

	readonly backwardFlow: any;

	readonly forwardFlow: any;

	constructor(o: { forwardFlow: any; backwardFlow: any; });

	constructor(args: interop.Args<{}, VTFrameProcessorOpticalFlow.Initializers>);

	initWithForwardFlowBackwardFlow(forwardFlow: any, backwardFlow: any): this;
}

export namespace VTFrameProcessorOpticalFlow {
	/** The initializer token objects VTFrameProcessorOpticalFlow answers to, for [interop.initializer.args]. */
	type Initializers = { forwardFlow: any; backwardFlow: any; };
}

/**
 * @since 26.0
 */
export interface VTFrameProcessorParameters extends NSObjectProtocol {

	destinationFrame?: VTFrameProcessorFrame;

	destinationFrames?: NSArray<VTFrameProcessorFrame>;

	sourceFrame: VTFrameProcessorFrame;
}
export var VTFrameProcessorParameters: {

	prototype: VTFrameProcessorParameters;
};

/**
 * @since 8.0
 */
export function VTFrameSiloAddSampleBuffer(silo: any, sampleBuffer: any): number;

/**
 * @since 8.0
 */
export function VTFrameSiloCallBlockForEachSampleBuffer(silo: any, timeRange: CMTimeRange, handler: (p1: any) => number): number;

/**
 * @since 8.0
 */
export function VTFrameSiloCallFunctionForEachSampleBuffer(silo: any, timeRange: CMTimeRange, refcon: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, callback: interop.FunctionReference<(p1: interop.Pointer | interop.Reference<any> | null, p2: any) => number>): number;

/**
 * @since 8.0
 */
export function VTFrameSiloCreate(allocator: any | null, fileURL: NSURL | null, timeRange: CMTimeRange, options: NSDictionary<any, any> | null, frameSiloOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function VTFrameSiloGetProgressOfCurrentPass(silo: any, progressOut: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function VTFrameSiloGetTypeID(): number;

/**
 * @since 8.0
 */
export function VTFrameSiloSetTimeRangesForNextPass(silo: any, timeRangeCount: number, timeRangeArray: interop.Pointer | interop.Reference<CMTimeRange> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 18.0
 */
export function VTHDRPerFrameMetadataGenerationSessionAttachMetadata(hdrPerFrameMetadataGenerationSession: any, pixelBuffer: any, sceneChange: boolean): number;

/**
 * @since 18.0
 */
export function VTHDRPerFrameMetadataGenerationSessionCreate(allocator: any | null, framesPerSecond: number, options: NSDictionary<any, any> | null, hdrPerFrameMetadataGenerationSessionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 18.0
 */
export function VTHDRPerFrameMetadataGenerationSessionGetTypeID(): number;

export interface VTInt32Point {
	x: number;
	y: number;
}
export var VTInt32Point: interop.StructType<VTInt32Point>;

export interface VTInt32Size {
	width: number;
	height: number;
}
export var VTInt32Size: interop.StructType<VTInt32Size>;

/**
 * @since 11.0
 */
export function VTIsHardwareDecodeSupported(codecType: number): boolean;

/**
 * @since 17.0
 */
export function VTIsStereoMVHEVCDecodeSupported(): boolean;

/**
 * @since 17.0
 */
export function VTIsStereoMVHEVCEncodeSupported(): boolean;

export const enum VTMotionEstimationFrameFlags {

	kVTMotionEstimationFrameFlags_CurrentBufferWillBeNextReferenceBuffer = 1
}

export const enum VTMotionEstimationInfoFlags {

	kVTMotionEstimationInfoFlags_Reserved0 = 1
}

/**
 * @since 26.0
 */
export function VTMotionEstimationSessionCompleteFrames(session: any): number;

/**
 * @since 26.0
 */
export function VTMotionEstimationSessionCopySourcePixelBufferAttributes(motionEstimationSession: any, attributesOut: interop.Pointer | interop.Reference<NSDictionary<any, any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 26.0
 */
export function VTMotionEstimationSessionCreate(allocator: any | null, motionVectorProcessorSelectionOptions: NSDictionary<any, any> | null, width: number, height: number, motionEstimationSessionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 26.0
 */
export function VTMotionEstimationSessionEstimateMotionVectors(session: any, referenceImage: any, currentImage: any, motionEstimationFrameFlags: VTMotionEstimationFrameFlags, additionalFrameOptions: NSDictionary<any, any> | null, outputHandler: (p1: number, p2: VTMotionEstimationInfoFlags, p3: NSDictionary<any, any> | null, p4: any | null) => void): number;

/**
 * @since 26.0
 */
export function VTMotionEstimationSessionGetTypeID(): number;

/**
 * @since 26.0
 */
export function VTMotionEstimationSessionInvalidate(session: any): void;

/**
 * @since 8.0
 */
export function VTMultiPassStorageClose(multiPassStorage: any): number;

/**
 * @since 8.0
 */
export function VTMultiPassStorageCreate(allocator: any | null, fileURL: NSURL | null, timeRange: CMTimeRange, options: NSDictionary<any, any> | null, multiPassStorageOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function VTMultiPassStorageGetTypeID(): number;

/**
 * @since 16.0
 */
export function VTPixelRotationSessionCreate(allocator: any | null, pixelRotationSessionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 16.0
 */
export function VTPixelRotationSessionGetTypeID(): number;

/**
 * @since 16.0
 */
export function VTPixelRotationSessionInvalidate(session: any): void;

/**
 * @since 16.0
 */
export function VTPixelRotationSessionRotateImage(session: any, sourceBuffer: any, destinationBuffer: any): number;

/**
 * @since 16.0
 */
export function VTPixelTransferSessionCreate(allocator: any | null, pixelTransferSessionOut: interop.Pointer | interop.Reference<any | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 16.0
 */
export function VTPixelTransferSessionGetTypeID(): number;

/**
 * @since 16.0
 */
export function VTPixelTransferSessionInvalidate(session: any): void;

/**
 * @since 16.0
 */
export function VTPixelTransferSessionTransferImage(session: any, sourceBuffer: any, destinationBuffer: any): number;

/**
 * @since 26.2
 */
export function VTRegisterSupplementalVideoDecoderIfAvailable(codecType: number): void;

/**
 * @since 8.0
 */
export function VTSessionCopyProperty(session: any, propertyKey: string, allocator: any | null, propertyValueOut: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 8.0
 */
export function VTSessionCopySerializableProperties(session: any, allocator: any | null, dictionaryOut: interop.Pointer | interop.Reference<NSDictionary<any, any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function VTSessionCopySupportedPropertyDictionary(session: any, supportedPropertyDictionaryOut: interop.Pointer | interop.Reference<NSDictionary<any, any> | null> | ArrayBufferLike | ArrayBufferView): number;

/**
 * @since 8.0
 */
export function VTSessionSetProperties(session: any, propertyDictionary: NSDictionary<any, any>): number;

/**
 * @since 8.0
 */
export function VTSessionSetProperty(session: any, propertyKey: string, propertyValue: any | null): number;

export const kVTAllocationFailedErr: number;

/**
 * @since 13.0
 */
export var kVTAlphaChannelMode_PremultipliedAlpha: string;

/**
 * @since 13.0
 */
export var kVTAlphaChannelMode_StraightAlpha: string;

/**
 * @since 26.0
 */
export var kVTCameraCalibrationExtrinsicOriginSource_StereoCameraSystemBaseline: string;

/**
 * @since 26.0
 */
export var kVTCameraCalibrationLensAlgorithmKind_ParametricLens: string;

/**
 * @since 26.0
 */
export var kVTCameraCalibrationLensDomain_Color: string;

/**
 * @since 26.0
 */
export var kVTCameraCalibrationLensRole_Left: string;

/**
 * @since 26.0
 */
export var kVTCameraCalibrationLensRole_Mono: string;

/**
 * @since 26.0
 */
export var kVTCameraCalibrationLensRole_Right: string;

export const kVTColorCorrectionImageRotationFailedErr: number;

export const kVTColorCorrectionPixelTransferFailedErr: number;

export const kVTColorSyncTransformConvertFailedErr: number;

/**
 * @since 26.0
 */
export var kVTCompressionPreset_Balanced: string;

/**
 * @since 27.0
 */
export var kVTCompressionPreset_ConsistentQuality: string;

/**
 * @since 26.0
 */
export var kVTCompressionPreset_HighQuality: string;

/**
 * @since 26.0
 */
export var kVTCompressionPreset_HighSpeed: string;

/**
 * @since 26.0
 */
export var kVTCompressionPreset_VideoConferencing: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyCameraCalibrationKey_ExtrinsicOrientationQuaternion: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyCameraCalibrationKey_ExtrinsicOriginSource: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyCameraCalibrationKey_IntrinsicMatrix: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyCameraCalibrationKey_IntrinsicMatrixProjectionOffset: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyCameraCalibrationKey_IntrinsicMatrixReferenceDimensions: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyCameraCalibrationKey_LensAlgorithmKind: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyCameraCalibrationKey_LensDistortions: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyCameraCalibrationKey_LensDomain: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyCameraCalibrationKey_LensFrameAdjustmentsPolynomialX: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyCameraCalibrationKey_LensFrameAdjustmentsPolynomialY: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyCameraCalibrationKey_LensIdentifier: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyCameraCalibrationKey_LensRole: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyCameraCalibrationKey_RadialAngleLimit: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_AllowFrameReordering: string;

/**
 * @since 12.0
 */
export var kVTCompressionPropertyKey_AllowOpenGOP: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_AllowTemporalCompression: string;

/**
 * @since 13.0
 */
export var kVTCompressionPropertyKey_AlphaChannelMode: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_AspectRatio16x9: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_AverageBitRate: string;

/**
 * @since 15.0
 */
export var kVTCompressionPropertyKey_BaseLayerBitRateFraction: string;

/**
 * @since 11.0
 */
export var kVTCompressionPropertyKey_BaseLayerFrameRate: string;

/**
 * @since 14.5
 */
export var kVTCompressionPropertyKey_BaseLayerFrameRateFraction: string;

/**
 * @since 17.4
 */
export var kVTCompressionPropertyKey_CalculateMeanSquaredError: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyKey_CameraCalibrationDataLensCollection: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_CleanAperture: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_ColorPrimaries: string;

/**
 * @since 16.0
 */
export var kVTCompressionPropertyKey_ConstantBitRate: string;

/**
 * @since 27.0
 */
export var kVTCompressionPropertyKey_ConstantQualityFactor: string;

/**
 * @since 11.0
 */
export var kVTCompressionPropertyKey_ContentLightLevelInfo: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_DataRateLimits: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_Depth: string;

/**
 * @since 15.0
 */
export var kVTCompressionPropertyKey_EnableLTR: string;

/**
 * @since 11.0
 */
export var kVTCompressionPropertyKey_EncoderID: string;

/**
 * @since 16.0
 */
export var kVTCompressionPropertyKey_EstimatedAverageBytesPerFrame: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_ExpectedDuration: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_ExpectedFrameRate: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_FieldCount: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_FieldDetail: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_GammaLevel: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_H264EntropyMode: string;

/**
 * @since 14.0
 */
export var kVTCompressionPropertyKey_HDRMetadataInsertionMode: string;

/**
 * @since 17.0
 */
export var kVTCompressionPropertyKey_HasLeftStereoEyeView: string;

/**
 * @since 17.0
 */
export var kVTCompressionPropertyKey_HasRightStereoEyeView: string;

/**
 * @since 17.0
 */
export var kVTCompressionPropertyKey_HeroEye: string;

/**
 * @since 17.0
 */
export var kVTCompressionPropertyKey_HorizontalDisparityAdjustment: string;

/**
 * @since 17.4
 */
export var kVTCompressionPropertyKey_HorizontalFieldOfView: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_ICCProfile: string;

/**
 * @since 27
 */
export var kVTCompressionPropertyKey_LogTransferFunction: string;

/**
 * @since 17.0
 */
export var kVTCompressionPropertyKey_MVHEVCLeftAndRightViewIDs: string;

/**
 * @since 17.0
 */
export var kVTCompressionPropertyKey_MVHEVCVideoLayerIDs: string;

/**
 * @since 17.0
 */
export var kVTCompressionPropertyKey_MVHEVCViewIDs: string;

/**
 * @since 11.0
 */
export var kVTCompressionPropertyKey_MasteringDisplayColorVolume: string;

/**
 * @since 15.0
 */
export var kVTCompressionPropertyKey_MaxAllowedFrameQP: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_MaxFrameDelayCount: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_MaxH264SliceBytes: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_MaxKeyFrameInterval: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_MaxKeyFrameIntervalDuration: string;

/**
 * @since 12.0
 */
export var kVTCompressionPropertyKey_MaximizePowerEfficiency: string;

/**
 * @since 18.0
 */
export var kVTCompressionPropertyKey_MaximumRealTimeFrameRate: string;

/**
 * @since 16.0
 */
export var kVTCompressionPropertyKey_MinAllowedFrameQP: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_MoreFramesAfterEnd: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_MoreFramesBeforeStart: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_MultiPassStorage: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_NumberOfPendingFrames: string;

/**
 * @since 15.4
 */
export var kVTCompressionPropertyKey_OutputBitDepth: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_PixelAspectRatio: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_PixelBufferPoolIsShared: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_PixelTransferProperties: string;

/**
 * @since 16.0
 */
export var kVTCompressionPropertyKey_PreserveAlphaChannel: string;

/**
 * @since 14.0
 */
export var kVTCompressionPropertyKey_PreserveDynamicHDRMetadata: string;

/**
 * @since 14.0
 */
export var kVTCompressionPropertyKey_PrioritizeEncodingSpeedOverQuality: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_ProfileLevel: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_ProgressiveScan: string;

/**
 * @since 18.0
 */
export var kVTCompressionPropertyKey_ProjectionKind: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_Quality: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_RealTime: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyKey_RecommendedParallelizedSubdivisionMinimumDuration: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyKey_RecommendedParallelizedSubdivisionMinimumFrameCount: string;

/**
 * @since 16.0
 */
export var kVTCompressionPropertyKey_ReferenceBufferCount: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_SourceFrameCount: string;

/**
 * @since 17.0
 */
export var kVTCompressionPropertyKey_StereoCameraBaseline: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyKey_SupportedPresetDictionaries: string;

/**
 * @since 15.0
 */
export var kVTCompressionPropertyKey_SupportsBaseFrameQP: string;

/**
 * @since 13.0
 */
export var kVTCompressionPropertyKey_TargetQualityForAlpha: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_TransferFunction: string;

/**
 * @since 13.0
 */
export var kVTCompressionPropertyKey_UsingGPURegistryID: string;

/**
 * @since 17.4
 */
export var kVTCompressionPropertyKey_UsingHardwareAcceleratedVideoEncoder: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyKey_VBVBufferDuration: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyKey_VBVInitialDelayPercentage: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyKey_VBVMaxBitRate: string;

/**
 * @since 26.0
 */
export var kVTCompressionPropertyKey_VariableBitRate: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_VideoEncoderPixelBufferAttributes: string;

/**
 * @since 18.0
 */
export var kVTCompressionPropertyKey_ViewPackingKind: string;

/**
 * @since 8.0
 */
export var kVTCompressionPropertyKey_YCbCrMatrix: string;

export const kVTCouldNotCreateColorCorrectionDataErr: number;

export const kVTCouldNotCreateInstanceErr: number;

export const kVTCouldNotFindExtensionErr: number;

export const kVTCouldNotFindTemporalFilterErr: number;

export const kVTCouldNotFindVideoDecoderErr: number;

export const kVTCouldNotFindVideoEncoderErr: number;

export const kVTCouldNotOutputTaggedBufferGroupErr: number;

/**
 * @since 26.0
 */
export var kVTDecodeFrameOptionKey_ContentAnalyzerCropRectangle: string;

/**
 * @since 26.0
 */
export var kVTDecodeFrameOptionKey_ContentAnalyzerRotation: string;

/**
 * @since 18.0
 */
export var kVTDecompressionPropertyKey_AllowBitstreamToChangeFrameDimensions: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_ContentHasInterframeDependencies: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_DeinterlaceMode: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_FieldMode: string;

/**
 * @since 17.0
 */
export var kVTDecompressionPropertyKey_GeneratePerFrameHDRDisplayMetadata: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_MaxOutputPresentationTimeStampOfFramesBeingDecoded: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_MaximizePowerEfficiency: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_MinOutputPresentationTimeStampOfFramesBeingDecoded: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_NumberOfFramesBeingDecoded: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_OnlyTheseFrames: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_OutputPoolRequestedMinimumBufferCount: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_PixelBufferPool: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_PixelBufferPoolIsShared: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_PixelFormatsWithReducedResolutionSupport: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_PixelTransferProperties: string;

/**
 * @since 14.0
 */
export var kVTDecompressionPropertyKey_PropagatePerFrameHDRDisplayMetadata: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_RealTime: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_ReducedCoefficientDecode: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_ReducedFrameDelivery: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_ReducedResolutionDecode: string;

/**
 * @since 17.0
 */
export var kVTDecompressionPropertyKey_RequestedMVHEVCVideoLayerIDs: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_SuggestedQualityOfServiceTiers: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_SupportedPixelFormatsOrderedByPerformance: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_SupportedPixelFormatsOrderedByQuality: string;

/**
 * @since 8.0
 */
export var kVTDecompressionPropertyKey_ThreadCount: string;

/**
 * @since 13.0
 */
export var kVTDecompressionPropertyKey_UsingGPURegistryID: string;

/**
 * @since 17.0
 */
export var kVTDecompressionPropertyKey_UsingHardwareAcceleratedVideoDecoder: string;

/**
 * @since 8.0
 */
export var kVTDecompressionProperty_DeinterlaceMode_Temporal: string;

/**
 * @since 8.0
 */
export var kVTDecompressionProperty_DeinterlaceMode_VerticalFilter: string;

/**
 * @since 8.0
 */
export var kVTDecompressionProperty_FieldMode_BothFields: string;

/**
 * @since 8.0
 */
export var kVTDecompressionProperty_FieldMode_BottomFieldOnly: string;

/**
 * @since 8.0
 */
export var kVTDecompressionProperty_FieldMode_DeinterlaceFields: string;

/**
 * @since 8.0
 */
export var kVTDecompressionProperty_FieldMode_SingleField: string;

/**
 * @since 8.0
 */
export var kVTDecompressionProperty_FieldMode_TopFieldOnly: string;

/**
 * @since 8.0
 */
export var kVTDecompressionProperty_OnlyTheseFrames_AllFrames: string;

/**
 * @since 8.0
 */
export var kVTDecompressionProperty_OnlyTheseFrames_IFrames: string;

/**
 * @since 8.0
 */
export var kVTDecompressionProperty_OnlyTheseFrames_KeyFrames: string;

/**
 * @since 8.0
 */
export var kVTDecompressionProperty_OnlyTheseFrames_NonDroppableFrames: string;

/**
 * @since 11.0
 */
export var kVTDecompressionProperty_TemporalLevelLimit: string;

/**
 * @since 8.0
 */
export var kVTDecompressionResolutionKey_Height: string;

/**
 * @since 8.0
 */
export var kVTDecompressionResolutionKey_Width: string;

/**
 * @since 9.0
 */
export var kVTDownsamplingMode_Average: string;

/**
 * @since 9.0
 */
export var kVTDownsamplingMode_Decimate: string;

/**
 * @since 15.0
 */
export var kVTEncodeFrameOptionKey_AcknowledgedLTRTokens: string;

/**
 * @since 15.0
 */
export var kVTEncodeFrameOptionKey_BaseFrameQP: string;

/**
 * @since 8.0
 */
export var kVTEncodeFrameOptionKey_ForceKeyFrame: string;

/**
 * @since 15.0
 */
export var kVTEncodeFrameOptionKey_ForceLTRRefresh: string;

export const kVTExtensionConflictErr: number;

export const kVTExtensionDisabledErr: number;

export const kVTFormatDescriptionChangeNotSupportedErr: number;

export const kVTFrameSiloInvalidTimeRangeErr: number;

export const kVTFrameSiloInvalidTimeStampErr: number;

/**
 * @since 8.0
 */
export var kVTH264EntropyMode_CABAC: string;

/**
 * @since 8.0
 */
export var kVTH264EntropyMode_CAVLC: string;

/**
 * @since 14.0
 */
export var kVTHDRMetadataInsertionMode_Auto: string;

/**
 * @since 14.0
 */
export var kVTHDRMetadataInsertionMode_None: string;

/**
 * @since 26.0
 */
export var kVTHDRMetadataInsertionMode_RequestSDRRangePreservation: string;

/**
 * @since 18.0
 */
export var kVTHDRPerFrameMetadataGenerationHDRFormatType_DolbyVision: string;

/**
 * @since 18.0
 */
export var kVTHDRPerFrameMetadataGenerationOptionsKey_HDRFormats: string;

/**
 * @since 26.0
 */
export var kVTHeroEye_Left: string;

/**
 * @since 26.0
 */
export var kVTHeroEye_Right: string;

export const kVTImageRotationNotSupportedErr: number;

export const kVTInsufficientSourceColorDataErr: number;

export const kVTInvalidSessionErr: number;

export const kVTLogTransferFunctionMismatchErr: number;

/**
 * @since 26.0
 */
export var kVTMotionEstimationSessionCreationOption_Label: string;

/**
 * @since 26.0
 */
export var kVTMotionEstimationSessionCreationOption_MotionVectorSize: string;

/**
 * @since 26.0
 */
export var kVTMotionEstimationSessionCreationOption_UseMultiPassSearch: string;

/**
 * @since 8.0
 */
export var kVTMultiPassStorageCreationOption_DoNotDelete: string;

export const kVTMultiPassStorageIdentifierMismatchErr: number;

export const kVTMultiPassStorageInvalidErr: number;

export const kVTParameterErr: number;

export const kVTPixelRotationNotSupportedErr: number;

/**
 * @since 16.0
 */
export var kVTPixelRotationPropertyKey_FlipHorizontalOrientation: string;

/**
 * @since 16.0
 */
export var kVTPixelRotationPropertyKey_FlipVerticalOrientation: string;

/**
 * @since 16.0
 */
export var kVTPixelRotationPropertyKey_Rotation: string;

export const kVTPixelTransferNotPermittedErr: number;

export const kVTPixelTransferNotSupportedErr: number;

/**
 * @since 9.0
 */
export var kVTPixelTransferPropertyKey_DestinationCleanAperture: string;

/**
 * @since 9.0
 */
export var kVTPixelTransferPropertyKey_DestinationColorPrimaries: string;

/**
 * @since 9.0
 */
export var kVTPixelTransferPropertyKey_DestinationICCProfile: string;

/**
 * @since 9.0
 */
export var kVTPixelTransferPropertyKey_DestinationPixelAspectRatio: string;

/**
 * @since 9.0
 */
export var kVTPixelTransferPropertyKey_DestinationTransferFunction: string;

/**
 * @since 9.0
 */
export var kVTPixelTransferPropertyKey_DestinationYCbCrMatrix: string;

/**
 * @since 9.0
 */
export var kVTPixelTransferPropertyKey_DownsamplingMode: string;

/**
 * @since 13.0
 */
export var kVTPixelTransferPropertyKey_RealTime: string;

/**
 * @since 9.0
 */
export var kVTPixelTransferPropertyKey_ScalingMode: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H263_Profile0_Level10: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H263_Profile0_Level45: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H263_Profile3_Level45: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Baseline_1_3: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Baseline_3_0: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Baseline_3_1: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Baseline_3_2: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Baseline_4_0: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Baseline_4_1: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Baseline_4_2: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Baseline_5_0: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Baseline_5_1: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Baseline_5_2: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Baseline_AutoLevel: string;

/**
 * @since 15.0
 */
export var kVTProfileLevel_H264_ConstrainedBaseline_AutoLevel: string;

/**
 * @since 15.0
 */
export var kVTProfileLevel_H264_ConstrainedHigh_AutoLevel: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Extended_5_0: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Extended_AutoLevel: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_High_3_0: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_High_3_1: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_High_3_2: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_High_4_0: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_High_4_1: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_High_4_2: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_High_5_0: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_High_5_1: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_High_5_2: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_High_AutoLevel: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Main_3_0: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Main_3_1: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Main_3_2: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Main_4_0: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Main_4_1: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Main_4_2: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Main_5_0: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Main_5_1: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Main_5_2: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_H264_Main_AutoLevel: string;

/**
 * @since 11.0
 */
export var kVTProfileLevel_HEVC_Main10_AutoLevel: string;

/**
 * @since 15.4
 */
export var kVTProfileLevel_HEVC_Main42210_AutoLevel: string;

/**
 * @since 11.0
 */
export var kVTProfileLevel_HEVC_Main_AutoLevel: string;

/**
 * @since 13.0
 */
export var kVTProfileLevel_HEVC_Monochrome10_AutoLevel: string;

/**
 * @since 11.0
 */
export var kVTProfileLevel_HEVC_Monochrome_AutoLevel: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_MP4V_AdvancedSimple_L0: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_MP4V_AdvancedSimple_L1: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_MP4V_AdvancedSimple_L2: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_MP4V_AdvancedSimple_L3: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_MP4V_AdvancedSimple_L4: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_MP4V_Main_L2: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_MP4V_Main_L3: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_MP4V_Main_L4: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_MP4V_Simple_L0: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_MP4V_Simple_L1: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_MP4V_Simple_L2: string;

/**
 * @since 8.0
 */
export var kVTProfileLevel_MP4V_Simple_L3: string;

/**
 * @since 27.0
 */
export var kVTProjectionKind_AppleImmersiveVideo: string;

/**
 * @since 26.0
 */
export var kVTProjectionKind_Equirectangular: string;

/**
 * @since 26.0
 */
export var kVTProjectionKind_HalfEquirectangular: string;

/**
 * @since 26.0
 */
export var kVTProjectionKind_ParametricImmersive: string;

/**
 * @since 26.0
 */
export var kVTProjectionKind_Rectilinear: string;

/**
 * @since 8.0
 */
export var kVTPropertyDocumentationKey: string;

export const kVTPropertyNotSupportedErr: number;

export const kVTPropertyReadOnlyErr: number;

/**
 * @since 8.0
 */
export var kVTPropertyReadWriteStatusKey: string;

/**
 * @since 8.0
 */
export var kVTPropertyReadWriteStatus_ReadOnly: string;

/**
 * @since 8.0
 */
export var kVTPropertyReadWriteStatus_ReadWrite: string;

/**
 * @since 8.0
 */
export var kVTPropertyShouldBeSerializedKey: string;

/**
 * @since 8.0
 */
export var kVTPropertySupportedValueListKey: string;

/**
 * @since 8.0
 */
export var kVTPropertySupportedValueMaximumKey: string;

/**
 * @since 8.0
 */
export var kVTPropertySupportedValueMinimumKey: string;

/**
 * @since 8.0
 */
export var kVTPropertyTypeKey: string;

/**
 * @since 8.0
 */
export var kVTPropertyType_Boolean: string;

/**
 * @since 8.0
 */
export var kVTPropertyType_Enumeration: string;

/**
 * @since 8.0
 */
export var kVTPropertyType_Number: string;

export const kVTQPModulationLevel_Default: number;

export const kVTQPModulationLevel_Disable: number;

/**
 * @since 16.0
 */
export var kVTRotation_0: string;

/**
 * @since 16.0
 */
export var kVTRotation_180: string;

/**
 * @since 16.0
 */
export var kVTRotation_CCW90: string;

/**
 * @since 16.0
 */
export var kVTRotation_CW90: string;

/**
 * @since 17.4
 */
export var kVTSampleAttachmentKey_QualityMetrics: string;

/**
 * @since 15.0
 */
export var kVTSampleAttachmentKey_RequireLTRAcknowledgementToken: string;

/**
 * @since 17.4
 */
export var kVTSampleAttachmentQualityMetricsKey_ChromaBlueMeanSquaredError: string;

/**
 * @since 17.4
 */
export var kVTSampleAttachmentQualityMetricsKey_ChromaRedMeanSquaredError: string;

/**
 * @since 17.4
 */
export var kVTSampleAttachmentQualityMetricsKey_LumaMeanSquaredError: string;

/**
 * @since 9.0
 */
export var kVTScalingMode_CropSourceToCleanAperture: string;

/**
 * @since 9.0
 */
export var kVTScalingMode_Letterbox: string;

/**
 * @since 9.0
 */
export var kVTScalingMode_Normal: string;

/**
 * @since 9.0
 */
export var kVTScalingMode_Trim: string;

export const kVTSessionMalfunctionErr: number;

export const kVTUnlimitedFrameDelayCount: number;

export const kVTVideoDecoderAuthorizationErr: number;

export const kVTVideoDecoderBadDataErr: number;

export const kVTVideoDecoderCallbackMessagingErr: number;

export const kVTVideoDecoderMalfunctionErr: number;

export const kVTVideoDecoderNeedsRosettaErr: number;

export const kVTVideoDecoderNotAvailableNowErr: number;

export const kVTVideoDecoderReferenceMissingErr: number;

export const kVTVideoDecoderRemovedErr: number;

/**
 * @since 17.0
 */
export var kVTVideoDecoderSpecification_EnableHardwareAcceleratedVideoDecoder: string;

/**
 * @since 11.3
 */
export var kVTVideoDecoderSpecification_PreferredDecoderGPURegistryID: string;

/**
 * @since 17.0
 */
export var kVTVideoDecoderSpecification_RequireHardwareAcceleratedVideoDecoder: string;

/**
 * @since 11.3
 */
export var kVTVideoDecoderSpecification_RequiredDecoderGPURegistryID: string;

export const kVTVideoDecoderUnknownErr: number;

export const kVTVideoDecoderUnsupportedDataFormatErr: number;

export const kVTVideoEncoderAuthorizationErr: number;

export const kVTVideoEncoderAutoWhiteBalanceNotLockedErr: number;

/**
 * @since 15.0
 */
export var kVTVideoEncoderListOption_IncludeStandardDefinitionDVEncoders: string;

/**
 * @since 8.0
 */
export var kVTVideoEncoderList_CodecName: string;

/**
 * @since 8.0
 */
export var kVTVideoEncoderList_CodecType: string;

/**
 * @since 8.0
 */
export var kVTVideoEncoderList_DisplayName: string;

/**
 * @since 8.0
 */
export var kVTVideoEncoderList_EncoderID: string;

/**
 * @since 8.0
 */
export var kVTVideoEncoderList_EncoderName: string;

/**
 * @since 13.0
 */
export var kVTVideoEncoderList_GPURegistryID: string;

/**
 * @since 13.0
 */
export var kVTVideoEncoderList_InstanceLimit: string;

/**
 * @since 13.0
 */
export var kVTVideoEncoderList_IsHardwareAccelerated: string;

/**
 * @since 13.0
 */
export var kVTVideoEncoderList_PerformanceRating: string;

/**
 * @since 13.0
 */
export var kVTVideoEncoderList_QualityRating: string;

/**
 * @since 13.0
 */
export var kVTVideoEncoderList_SupportedSelectionProperties: string;

/**
 * @since 14.0
 */
export var kVTVideoEncoderList_SupportsFrameReordering: string;

export const kVTVideoEncoderMVHEVCVideoLayerIDsMismatchErr: number;

export const kVTVideoEncoderMalfunctionErr: number;

export const kVTVideoEncoderNeedsRosettaErr: number;

export const kVTVideoEncoderNotAvailableNowErr: number;

/**
 * @since 17.4
 */
export var kVTVideoEncoderSpecification_EnableHardwareAcceleratedVideoEncoder: string;

/**
 * @since 14.5
 */
export var kVTVideoEncoderSpecification_EnableLowLatencyRateControl: string;

/**
 * @since 8.0
 */
export var kVTVideoEncoderSpecification_EncoderID: string;

/**
 * @since 13.0
 */
export var kVTVideoEncoderSpecification_PreferredEncoderGPURegistryID: string;

/**
 * @since 17.4
 */
export var kVTVideoEncoderSpecification_RequireHardwareAcceleratedVideoEncoder: string;

/**
 * @since 13.0
 */
export var kVTVideoEncoderSpecification_RequiredEncoderGPURegistryID: string;

/**
 * @since 26.0
 */
export var kVTViewPackingKind_OverUnder: string;

/**
 * @since 26.0
 */
export var kVTViewPackingKind_SideBySide: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/VideoToolbox": typeof import("ns:native/ios/VideoToolbox");
	}
}

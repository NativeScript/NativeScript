/// <reference path="./ns!CoreGraphics.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/ImageIO" {
import type * as interop from "ns:interop";
import { NSArray, NSData, NSDictionary, NSError, NSURL } from "ns:native/ios/Foundation";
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

/**
 * @since 13.0
 */
export function CGAnimateImageAtURLWithBlock(url: NSURL, options: NSDictionary<any, any> | null, block: (p1: number, p2: any, p3: interop.Pointer | interop.Reference<boolean> | null) => void): number;

/**
 * @since 13.0
 */
export function CGAnimateImageDataWithBlock(data: NSData, options: NSDictionary<any, any> | null, block: (p1: number, p2: any, p3: interop.Pointer | interop.Reference<boolean> | null) => void): number;

export const enum CGImageAnimationStatus {

	kCGImageAnimationStatus_ParameterError = -22140,

	kCGImageAnimationStatus_CorruptInputImage = -22141,

	kCGImageAnimationStatus_UnsupportedFormat = -22142,

	kCGImageAnimationStatus_IncompleteInputImage = -22143,

	kCGImageAnimationStatus_AllocationFailure = -22144
}

/**
 * @since 11.0
 */
export function CGImageDestinationAddAuxiliaryDataInfo(idst: any, auxiliaryImageDataType: string, auxiliaryDataInfoDictionary: NSDictionary<any, any>): void;

/**
 * @since 4.0
 */
export function CGImageDestinationAddImage(idst: any, image: any, properties: NSDictionary<any, any> | null): void;

/**
 * @since 7.0
 */
export function CGImageDestinationAddImageAndMetadata(idst: any, image: any, metadata: any | null, options: NSDictionary<any, any> | null): void;

/**
 * @since 4.0
 */
export function CGImageDestinationAddImageFromSource(idst: any, isrc: any, index: number, properties: NSDictionary<any, any> | null): void;

/**
 * @since 7.0
 */
export function CGImageDestinationCopyImageSource(idst: any, isrc: any, options: NSDictionary<any, any> | null, err: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 4.0
 */
export function CGImageDestinationCopyTypeIdentifiers(): NSArray<any>;

/**
 * @since 4.0
 */
export function CGImageDestinationCreateWithData(data: NSData, type: string, count: number, options: NSDictionary<any, any> | null): any | null;

/**
 * @since 4.0
 */
export function CGImageDestinationCreateWithDataConsumer(consumer: any, type: string, count: number, options: NSDictionary<any, any> | null): any | null;

/**
 * @since 4.0
 */
export function CGImageDestinationCreateWithURL(url: NSURL, type: string, count: number, options: NSDictionary<any, any> | null): any | null;

/**
 * @since 4.0
 */
export function CGImageDestinationFinalize(idst: any): boolean;

/**
 * @since 4.0
 */
export function CGImageDestinationGetTypeID(): number;

/**
 * @since 4.0
 */
export function CGImageDestinationSetProperties(idst: any, properties: NSDictionary<any, any> | null): void;

/**
 * @since 7.0
 */
export function CGImageMetadataCopyStringValueWithPath(metadata: any, parent: any | null, path: string): string | null;

/**
 * @since 7.0
 */
export function CGImageMetadataCopyTagMatchingImageProperty(metadata: any, dictionaryName: string, propertyName: string): any | null;

/**
 * @since 7.0
 */
export function CGImageMetadataCopyTagWithPath(metadata: any, parent: any | null, path: string): any | null;

/**
 * @since 7.0
 */
export function CGImageMetadataCopyTags(metadata: any): NSArray<any> | null;

/**
 * @since 7.0
 */
export function CGImageMetadataCreateFromXMPData(data: NSData): any | null;

/**
 * @since 7.0
 */
export function CGImageMetadataCreateMutable(): any;

/**
 * @since 7.0
 */
export function CGImageMetadataCreateMutableCopy(metadata: any): any | null;

/**
 * @since 7.0
 */
export function CGImageMetadataCreateXMPData(metadata: any, options: NSDictionary<any, any> | null): NSData | null;

/**
 * @since 7.0
 */
export function CGImageMetadataEnumerateTagsUsingBlock(metadata: any, rootPath: string | null, options: NSDictionary<any, any> | null, block: (p1: string, p2: any) => boolean): void;

export const enum CGImageMetadataErrors {

	kCGImageMetadataErrorUnknown = 0,

	kCGImageMetadataErrorUnsupportedFormat = 1,

	kCGImageMetadataErrorBadArgument = 2,

	kCGImageMetadataErrorConflictingArguments = 3,

	kCGImageMetadataErrorPrefixConflict = 4
}

export function CGImageMetadataGetTypeID(): number;

/**
 * @since 7.0
 */
export function CGImageMetadataRegisterNamespaceForPrefix(metadata: any, xmlns: string, prefix: string, err: interop.Pointer | interop.Reference<NSError | null> | ArrayBufferLike | ArrayBufferView | null): boolean;

/**
 * @since 7.0
 */
export function CGImageMetadataRemoveTagWithPath(metadata: any, parent: any | null, path: string): boolean;

/**
 * @since 7.0
 */
export function CGImageMetadataSetTagWithPath(metadata: any, parent: any | null, path: string, tag: any): boolean;

/**
 * @since 7.0
 */
export function CGImageMetadataSetValueMatchingImageProperty(metadata: any, dictionaryName: string, propertyName: string, value: any): boolean;

/**
 * @since 7.0
 */
export function CGImageMetadataSetValueWithPath(metadata: any, parent: any | null, path: string, value: any): boolean;

/**
 * @since 7.0
 */
export function CGImageMetadataTagCopyName(tag: any): string | null;

/**
 * @since 7.0
 */
export function CGImageMetadataTagCopyNamespace(tag: any): string | null;

/**
 * @since 7.0
 */
export function CGImageMetadataTagCopyPrefix(tag: any): string | null;

/**
 * @since 7.0
 */
export function CGImageMetadataTagCopyQualifiers(tag: any): NSArray<any> | null;

/**
 * @since 7.0
 */
export function CGImageMetadataTagCopyValue(tag: any): any | null;

/**
 * @since 7.0
 */
export function CGImageMetadataTagCreate(xmlns: string, prefix: string | null, name: string, type: CGImageMetadataType, value: any): any | null;

/**
 * @since 7.0
 */
export function CGImageMetadataTagGetType(tag: any): CGImageMetadataType;

/**
 * @since 7.0
 */
export function CGImageMetadataTagGetTypeID(): number;

export const enum CGImageMetadataType {

	kCGImageMetadataTypeInvalid = -1,

	kCGImageMetadataTypeDefault = 0,

	kCGImageMetadataTypeString = 1,

	kCGImageMetadataTypeArrayUnordered = 2,

	kCGImageMetadataTypeArrayOrdered = 3,

	kCGImageMetadataTypeAlternateArray = 4,

	kCGImageMetadataTypeAlternateText = 5,

	kCGImageMetadataTypeStructure = 6
}

export const enum CGImagePropertyOrientation {

	kCGImagePropertyOrientationUp = 1,

	kCGImagePropertyOrientationUpMirrored = 2,

	kCGImagePropertyOrientationDown = 3,

	kCGImagePropertyOrientationDownMirrored = 4,

	kCGImagePropertyOrientationLeftMirrored = 5,

	kCGImagePropertyOrientationRight = 6,

	kCGImagePropertyOrientationRightMirrored = 7,

	kCGImagePropertyOrientationLeft = 8
}

export const enum CGImagePropertyTGACompression {

	kCGImageTGACompressionNone = 0,

	kCGImageTGACompressionRLE = 1
}

/**
 * @since 11.0
 */
export function CGImageSourceCopyAuxiliaryDataInfoAtIndex(isrc: any, index: number, auxiliaryImageDataType: string): NSDictionary<any, any> | null;

/**
 * @since 7.0
 */
export function CGImageSourceCopyMetadataAtIndex(isrc: any, index: number, options: NSDictionary<any, any> | null): any | null;

/**
 * @since 4.0
 */
export function CGImageSourceCopyProperties(isrc: any, options: NSDictionary<any, any> | null): NSDictionary<any, any> | null;

/**
 * @since 4.0
 */
export function CGImageSourceCopyPropertiesAtIndex(isrc: any, index: number, options: NSDictionary<any, any> | null): NSDictionary<any, any> | null;

/**
 * @since 4.0
 */
export function CGImageSourceCopyTypeIdentifiers(): NSArray<any>;

/**
 * @since 4.0
 */
export function CGImageSourceCreateImageAtIndex(isrc: any, index: number, options: NSDictionary<any, any> | null): any | null;

/**
 * @since 4.0
 */
export function CGImageSourceCreateIncremental(options: NSDictionary<any, any> | null): any;

/**
 * @since 4.0
 */
export function CGImageSourceCreateThumbnailAtIndex(isrc: any, index: number, options: NSDictionary<any, any> | null): any | null;

/**
 * @since 4.0
 */
export function CGImageSourceCreateWithData(data: NSData, options: NSDictionary<any, any> | null): any | null;

/**
 * @since 4.0
 */
export function CGImageSourceCreateWithDataProvider(provider: any, options: NSDictionary<any, any> | null): any | null;

/**
 * @since 4.0
 */
export function CGImageSourceCreateWithURL(url: NSURL, options: NSDictionary<any, any> | null): any | null;

/**
 * @since 4.0
 */
export function CGImageSourceGetCount(isrc: any): number;

/**
 * @since 12.0
 */
export function CGImageSourceGetPrimaryImageIndex(isrc: any): number;

/**
 * @since 4.0
 */
export function CGImageSourceGetStatus(isrc: any): CGImageSourceStatus;

/**
 * @since 4.0
 */
export function CGImageSourceGetStatusAtIndex(isrc: any, index: number): CGImageSourceStatus;

/**
 * @since 4.0
 */
export function CGImageSourceGetType(isrc: any): string | null;

/**
 * @since 4.0
 */
export function CGImageSourceGetTypeID(): number;

/**
 * @since 7.0
 */
export function CGImageSourceRemoveCacheAtIndex(isrc: any, index: number): void;

/**
 * @since 17.2
 */
export function CGImageSourceSetAllowableTypes(allowableTypes: NSArray<any> | any[]): number;

export const enum CGImageSourceStatus {

	kCGImageStatusUnexpectedEOF = -5,

	kCGImageStatusInvalidData = -4,

	kCGImageStatusUnknownType = -3,

	kCGImageStatusReadingHeader = -2,

	kCGImageStatusIncomplete = -1,

	kCGImageStatusComplete = 0
}

/**
 * @since 4.0
 */
export function CGImageSourceUpdateData(isrc: any, data: NSData, final: boolean): void;

/**
 * @since 4.0
 */
export function CGImageSourceUpdateDataProvider(isrc: any, provider: any, final: boolean): void;

export var kCFErrorDomainCGImageMetadata: string;

/**
 * @since 19.0
 */
export var kCGComputeHDRStats: string;

/**
 * @since 13.0
 */
export var kCGImageAnimationDelayTime: string;

/**
 * @since 13.0
 */
export var kCGImageAnimationLoopCount: string;

/**
 * @since 13.0
 */
export var kCGImageAnimationStartIndex: string;

/**
 * @since 18.0
 */
export var kCGImageAuxiliaryDataInfoColorSpace: string;

/**
 * @since 11.0
 */
export var kCGImageAuxiliaryDataInfoData: string;

/**
 * @since 11.0
 */
export var kCGImageAuxiliaryDataInfoDataDescription: string;

/**
 * @since 11.0
 */
export var kCGImageAuxiliaryDataInfoMetadata: string;

/**
 * @since 11.0
 */
export var kCGImageAuxiliaryDataTypeDepth: string;

/**
 * @since 11.0
 */
export var kCGImageAuxiliaryDataTypeDisparity: string;

/**
 * @since 14.1
 */
export var kCGImageAuxiliaryDataTypeHDRGainMap: string;

/**
 * @since 18
 */
export var kCGImageAuxiliaryDataTypeISOGainMap: string;

/**
 * @since 12.0
 */
export var kCGImageAuxiliaryDataTypePortraitEffectsMatte: string;

/**
 * @since 14.1
 */
export var kCGImageAuxiliaryDataTypeSemanticSegmentationGlassesMatte: string;

/**
 * @since 13.0
 */
export var kCGImageAuxiliaryDataTypeSemanticSegmentationHairMatte: string;

/**
 * @since 13.0
 */
export var kCGImageAuxiliaryDataTypeSemanticSegmentationSkinMatte: string;

/**
 * @since 14.1
 */
export var kCGImageAuxiliaryDataTypeSemanticSegmentationSkyMatte: string;

/**
 * @since 13.0
 */
export var kCGImageAuxiliaryDataTypeSemanticSegmentationTeethMatte: string;

/**
 * @since 4.0
 */
export var kCGImageDestinationBackgroundColor: string;

/**
 * @since 7.0
 */
export var kCGImageDestinationDateTime: string;

/**
 * @since 8.0
 */
export var kCGImageDestinationEmbedThumbnail: string;

/**
 * @since 19.0
 */
export var kCGImageDestinationEncodeAlternateColorSpace: string;

/**
 * @since 19.0
 */
export var kCGImageDestinationEncodeBaseColorSpace: string;

/**
 * @since 18.0
 */
export var kCGImageDestinationEncodeBaseIsSDR: string;

/**
 * @since 19.0
 */
export var kCGImageDestinationEncodeBasePixelFormatRequest: string;

/**
 * @since 19.0
 */
export var kCGImageDestinationEncodeGainMapPixelFormatRequest: string;

/**
 * @since 19.0
 */
export var kCGImageDestinationEncodeGainMapSubsampleFactor: string;

/**
 * @since 19.0
 */
export var kCGImageDestinationEncodeGenerateGainMapWithBaseImage: string;

/**
 * @since 19.0
 */
export var kCGImageDestinationEncodeIsBaseImage: string;

/**
 * @since 18.0
 */
export var kCGImageDestinationEncodeRequest: string;

/**
 * @since 18.0
 */
export var kCGImageDestinationEncodeRequestOptions: string;

/**
 * @since 18.0
 */
export var kCGImageDestinationEncodeToISOGainmap: string;

/**
 * @since 18.0
 */
export var kCGImageDestinationEncodeToISOHDR: string;

/**
 * @since 18.0
 */
export var kCGImageDestinationEncodeToSDR: string;

/**
 * @since 18.0
 */
export var kCGImageDestinationEncodeTonemapMode: string;

/**
 * @since 8.0
 */
export var kCGImageDestinationImageMaxPixelSize: string;

/**
 * @since 4.0
 */
export var kCGImageDestinationLossyCompressionQuality: string;

/**
 * @since 7.0
 */
export var kCGImageDestinationMergeMetadata: string;

/**
 * @since 7.0
 */
export var kCGImageDestinationMetadata: string;

/**
 * @since 9.3
 */
export var kCGImageDestinationOptimizeColorForSharing: string;

/**
 * @since 7.0
 */
export var kCGImageDestinationOrientation: string;

/**
 * @since 14.1
 */
export var kCGImageDestinationPreserveGainMap: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataEnumerateRecursively: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataNamespaceDublinCore: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataNamespaceExif: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataNamespaceExifAux: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataNamespaceExifEX: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataNamespaceIPTCCore: string;

/**
 * @since 11.3
 */
export var kCGImageMetadataNamespaceIPTCExtension: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataNamespacePhotoshop: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataNamespaceTIFF: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataNamespaceXMPBasic: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataNamespaceXMPRights: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataPrefixDublinCore: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataPrefixExif: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataPrefixExifAux: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataPrefixExifEX: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataPrefixIPTCCore: string;

/**
 * @since 11.3
 */
export var kCGImageMetadataPrefixIPTCExtension: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataPrefixPhotoshop: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataPrefixTIFF: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataPrefixXMPBasic: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataPrefixXMPRights: string;

/**
 * @since 8.0
 */
export var kCGImageMetadataShouldExcludeGPS: string;

/**
 * @since 7.0
 */
export var kCGImageMetadataShouldExcludeXMP: string;

/**
 * @since 4.0
 */
export var kCGImageProperty8BIMDictionary: string;

/**
 * @since 4.0
 */
export var kCGImageProperty8BIMLayerNames: string;

/**
 * @since 8.0
 */
export var kCGImageProperty8BIMVersion: string;

/**
 * @since 13.0
 */
export var kCGImagePropertyAPNGCanvasPixelHeight: string;

/**
 * @since 13.0
 */
export var kCGImagePropertyAPNGCanvasPixelWidth: string;

/**
 * @since 8.0
 */
export var kCGImagePropertyAPNGDelayTime: string;

/**
 * @since 13.0
 */
export var kCGImagePropertyAPNGFrameInfoArray: string;

/**
 * @since 8.0
 */
export var kCGImagePropertyAPNGLoopCount: string;

/**
 * @since 8.0
 */
export var kCGImagePropertyAPNGUnclampedDelayTime: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyASTCBlockSize: string;

/**
 * @since 19.0
 */
export var kCGImagePropertyASTCBlockSize4x4: string;

/**
 * @since 19.0
 */
export var kCGImagePropertyASTCBlockSize8x8: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyASTCEncoder: string;

/**
 * @since 16.0
 */
export var kCGImagePropertyAVISDictionary: string;

/**
 * @since 11.0
 */
export var kCGImagePropertyAuxiliaryData: string;

/**
 * @since 11.0
 */
export var kCGImagePropertyAuxiliaryDataType: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyBCEncoder: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyBCFormat: string;

/**
 * @since 11.0
 */
export var kCGImagePropertyBytesPerRow: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFCameraSerialNumber: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFContinuousDrive: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFDescription: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFDictionary: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFFirmware: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFFlashExposureComp: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFFocusMode: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFImageFileName: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFImageName: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFImageSerialNumber: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFLensMaxMM: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFLensMinMM: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFLensModel: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFMeasuredEV: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFMeteringMode: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFOwnerName: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFRecordID: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFReleaseMethod: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFReleaseTiming: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFSelfTimingTime: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFShootingMode: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyCIFFWhiteBalanceIndex: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyColorModel: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyColorModelCMYK: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyColorModelGray: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyColorModelLab: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyColorModelRGB: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGActiveArea: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGAnalogBalance: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGAntiAliasStrength: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGAsShotICCProfile: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGAsShotNeutral: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGAsShotPreProfileMatrix: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGAsShotProfileName: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGAsShotWhiteXY: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyDNGBackwardVersion: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGBaselineExposure: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGBaselineExposureOffset: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGBaselineNoise: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGBaselineSharpness: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGBayerGreenSplit: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGBestQualityScale: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGBlackLevel: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGBlackLevelDeltaH: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGBlackLevelDeltaV: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGBlackLevelRepeatDim: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGCFALayout: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGCFAPlaneColor: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGCalibrationIlluminant1: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGCalibrationIlluminant2: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGCameraCalibration1: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGCameraCalibration2: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGCameraCalibrationSignature: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyDNGCameraSerialNumber: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGChromaBlurRadius: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGColorMatrix1: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGColorMatrix2: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGColorimetricReference: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGCurrentICCProfile: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGCurrentPreProfileMatrix: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGDefaultBlackRender: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGDefaultCropOrigin: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGDefaultCropSize: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGDefaultScale: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGDefaultUserCrop: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyDNGDictionary: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGExtraCameraProfiles: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGFixVignetteRadial: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGForwardMatrix1: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGForwardMatrix2: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyDNGLensInfo: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGLinearResponseLimit: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGLinearizationTable: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyDNGLocalizedCameraModel: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGMakerNoteSafety: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGMaskedAreas: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGNewRawImageDigest: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGNoiseProfile: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGNoiseReductionApplied: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGOpcodeList1: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGOpcodeList2: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGOpcodeList3: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGOriginalBestQualityFinalSize: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGOriginalDefaultCropSize: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGOriginalDefaultFinalSize: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGOriginalRawFileData: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGOriginalRawFileDigest: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGOriginalRawFileName: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGPreviewApplicationName: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGPreviewApplicationVersion: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGPreviewColorSpace: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGPreviewDateTime: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGPreviewSettingsDigest: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGPreviewSettingsName: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGPrivateData: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGProfileCalibrationSignature: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGProfileCopyright: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGProfileEmbedPolicy: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGProfileHueSatMapData1: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGProfileHueSatMapData2: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGProfileHueSatMapDims: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGProfileHueSatMapEncoding: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGProfileLookTableData: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGProfileLookTableDims: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGProfileLookTableEncoding: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGProfileName: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGProfileToneCurve: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGRawDataUniqueID: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGRawImageDigest: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGRawToPreviewGain: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGReductionMatrix1: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGReductionMatrix2: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGRowInterleaveFactor: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGShadowScale: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyDNGSubTileBlockSize: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyDNGUniqueCameraModel: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyDNGVersion: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGWarpFisheye: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGWarpRectilinear: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyDNGWhiteLevel: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyDPIHeight: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyDPIWidth: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyDepth: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyEncoder: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifApertureValue: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifAuxDictionary: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifAuxFirmware: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifAuxFlashCompensation: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifAuxImageNumber: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifAuxLensID: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifAuxLensInfo: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifAuxLensModel: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifAuxLensSerialNumber: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifAuxOwnerName: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifAuxSerialNumber: string;

/**
 * @since 5.0
 */
export var kCGImagePropertyExifBodySerialNumber: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifBrightnessValue: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifCFAPattern: string;

/**
 * @since 5.0
 */
export var kCGImagePropertyExifCameraOwnerName: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifColorSpace: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifComponentsConfiguration: string;

/**
 * @since 13.1
 */
export var kCGImagePropertyExifCompositeImage: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifCompressedBitsPerPixel: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifContrast: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifCustomRendered: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifDateTimeDigitized: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifDateTimeOriginal: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifDeviceSettingDescription: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifDictionary: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifDigitalZoomRatio: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifExposureBiasValue: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifExposureIndex: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifExposureMode: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifExposureProgram: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifExposureTime: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifFNumber: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifFileSource: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifFlash: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifFlashEnergy: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifFlashPixVersion: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifFocalLenIn35mmFilm: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifFocalLength: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifFocalPlaneResolutionUnit: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifFocalPlaneXResolution: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifFocalPlaneYResolution: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifGainControl: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifGamma: string;

/**
 * @since 7.0
 */
export var kCGImagePropertyExifISOSpeed: string;

/**
 * @since 7.0
 */
export var kCGImagePropertyExifISOSpeedLatitudeyyy: string;

/**
 * @since 7.0
 */
export var kCGImagePropertyExifISOSpeedLatitudezzz: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifISOSpeedRatings: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifImageUniqueID: string;

/**
 * @since 5.0
 */
export var kCGImagePropertyExifLensMake: string;

/**
 * @since 5.0
 */
export var kCGImagePropertyExifLensModel: string;

/**
 * @since 5.0
 */
export var kCGImagePropertyExifLensSerialNumber: string;

/**
 * @since 5.0
 */
export var kCGImagePropertyExifLensSpecification: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifLightSource: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifMakerNote: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifMaxApertureValue: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifMeteringMode: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifOECF: string;

/**
 * @since 13.0
 */
export var kCGImagePropertyExifOffsetTime: string;

/**
 * @since 13.0
 */
export var kCGImagePropertyExifOffsetTimeDigitized: string;

/**
 * @since 13.0
 */
export var kCGImagePropertyExifOffsetTimeOriginal: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifPixelXDimension: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifPixelYDimension: string;

/**
 * @since 7.0
 */
export var kCGImagePropertyExifRecommendedExposureIndex: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifRelatedSoundFile: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifSaturation: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifSceneCaptureType: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifSceneType: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifSensingMethod: string;

/**
 * @since 7.0
 */
export var kCGImagePropertyExifSensitivityType: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifSharpness: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifShutterSpeedValue: string;

/**
 * @since 13.1
 */
export var kCGImagePropertyExifSourceExposureTimesOfCompositeImage: string;

/**
 * @since 13.1
 */
export var kCGImagePropertyExifSourceImageNumberOfCompositeImage: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifSpatialFrequencyResponse: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifSpectralSensitivity: string;

/**
 * @since 7.0
 */
export var kCGImagePropertyExifStandardOutputSensitivity: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifSubjectArea: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifSubjectDistRange: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifSubjectDistance: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifSubjectLocation: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifSubsecTime: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifSubsecTimeDigitized: string;

/**
 * @since 4.0
 * @deprecated 10.0
 */
export var kCGImagePropertyExifSubsecTimeOrginal: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyExifSubsecTimeOriginal: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifUserComment: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifVersion: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyExifWhiteBalance: string;

/**
 * @since 11.0
 */
export var kCGImagePropertyFileContentsDictionary: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyFileSize: string;

/**
 * @since 13.0
 */
export var kCGImagePropertyGIFCanvasPixelHeight: string;

/**
 * @since 13.0
 */
export var kCGImagePropertyGIFCanvasPixelWidth: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGIFDelayTime: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGIFDictionary: string;

/**
 * @since 13.0
 */
export var kCGImagePropertyGIFFrameInfoArray: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGIFHasGlobalColorMap: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGIFImageColorMap: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGIFLoopCount: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGIFUnclampedDelayTime: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSAltitude: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSAltitudeRef: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSAreaInformation: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSDOP: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSDateStamp: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSDestBearing: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSDestBearingRef: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSDestDistance: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSDestDistanceRef: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSDestLatitude: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSDestLatitudeRef: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSDestLongitude: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSDestLongitudeRef: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSDictionary: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSDifferental: string;

/**
 * @since 8.0
 */
export var kCGImagePropertyGPSHPositioningError: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSImgDirection: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSImgDirectionRef: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSLatitude: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSLatitudeRef: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSLongitude: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSLongitudeRef: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSMapDatum: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSMeasureMode: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSProcessingMethod: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSSatellites: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSSpeed: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSSpeedRef: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSStatus: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSTimeStamp: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSTrack: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSTrackRef: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyGPSVersion: string;

/**
 * @since 16.0
 */
export var kCGImagePropertyGroupImageBaseline: string;

/**
 * @since 16.0
 */
export var kCGImagePropertyGroupImageDisparityAdjustment: string;

/**
 * @since 15.0
 */
export var kCGImagePropertyGroupImageIndexLeft: string;

/**
 * @since 18.0
 */
export var kCGImagePropertyGroupImageIndexMonoscopic: string;

/**
 * @since 15.0
 */
export var kCGImagePropertyGroupImageIndexRight: string;

/**
 * @since 15.0
 */
export var kCGImagePropertyGroupImageIsAlternateImage: string;

/**
 * @since 15.0
 */
export var kCGImagePropertyGroupImageIsLeftImage: string;

/**
 * @since 18.0
 */
export var kCGImagePropertyGroupImageIsMonoscopicImage: string;

/**
 * @since 15.0
 */
export var kCGImagePropertyGroupImageIsRightImage: string;

/**
 * @since 18.0
 */
export var kCGImagePropertyGroupImageStereoAggressors: string;

/**
 * @since 15.0
 */
export var kCGImagePropertyGroupImagesAlternate: string;

/**
 * @since 15.0
 */
export var kCGImagePropertyGroupIndex: string;

/**
 * @since 18.0
 */
export var kCGImagePropertyGroupMonoscopicImageLocation: string;

/**
 * @since 15.0
 */
export var kCGImagePropertyGroupType: string;

/**
 * @since 15.0
 */
export var kCGImagePropertyGroupTypeAlternate: string;

/**
 * @since 15.0
 */
export var kCGImagePropertyGroupTypeStereoPair: string;

/**
 * @since 15.0
 */
export var kCGImagePropertyGroups: string;

/**
 * @since 13.0
 */
export var kCGImagePropertyHEICSCanvasPixelHeight: string;

/**
 * @since 13.0
 */
export var kCGImagePropertyHEICSCanvasPixelWidth: string;

/**
 * @since 13.0
 */
export var kCGImagePropertyHEICSDelayTime: string;

/**
 * @since 13.0
 */
export var kCGImagePropertyHEICSDictionary: string;

/**
 * @since 13.0
 */
export var kCGImagePropertyHEICSFrameInfoArray: string;

/**
 * @since 13.0
 */
export var kCGImagePropertyHEICSLoopCount: string;

/**
 * @since 13.0
 */
export var kCGImagePropertyHEICSUnclampedDelayTime: string;

/**
 * @since 16.0
 */
export var kCGImagePropertyHEIFDictionary: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyHasAlpha: string;

/**
 * @since 11.0
 */
export var kCGImagePropertyHeight: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCActionAdvised: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCByline: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCBylineTitle: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCCaptionAbstract: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCCategory: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCCity: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCContact: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCContactInfoAddress: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCContactInfoCity: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCContactInfoCountry: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCContactInfoEmails: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCContactInfoPhones: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCContactInfoPostalCode: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCContactInfoStateProvince: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCContactInfoWebURLs: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCContentLocationCode: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCContentLocationName: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCCopyrightNotice: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCCountryPrimaryLocationCode: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCCountryPrimaryLocationName: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCCreatorContactInfo: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCCredit: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCDateCreated: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCDictionary: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCDigitalCreationDate: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCDigitalCreationTime: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCEditStatus: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCEditorialUpdate: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCExpirationDate: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCExpirationTime: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtAboutCvTerm: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtAboutCvTermCvId: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtAboutCvTermId: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtAboutCvTermName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtAboutCvTermRefinedAbout: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtAddlModelInfo: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkCircaDateCreated: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkContentDescription: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkContributionDescription: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkCopyrightNotice: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkCopyrightOwnerID: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkCopyrightOwnerName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkCreator: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkCreatorID: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkDateCreated: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkLicensorID: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkLicensorName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkOrObject: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkPhysicalDescription: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkSource: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkSourceInvURL: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkSourceInventoryNo: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkStylePeriod: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtArtworkTitle: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtAudioBitrate: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtAudioBitrateMode: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtAudioChannelCount: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtCircaDateCreated: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtContainerFormat: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtContainerFormatIdentifier: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtContainerFormatName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtContributor: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtContributorIdentifier: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtContributorName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtContributorRole: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtControlledVocabularyTerm: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtCopyrightYear: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtCreator: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtCreatorIdentifier: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtCreatorName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtCreatorRole: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtDataOnScreen: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtDataOnScreenRegion: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtDataOnScreenRegionD: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtDataOnScreenRegionH: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtDataOnScreenRegionText: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtDataOnScreenRegionUnit: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtDataOnScreenRegionW: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtDataOnScreenRegionX: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtDataOnScreenRegionY: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtDigitalImageGUID: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtDigitalSourceFileType: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtDigitalSourceType: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtDopesheet: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtDopesheetLink: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtDopesheetLinkLink: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtDopesheetLinkLinkQualifier: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtEmbdEncRightsExpr: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtEmbeddedEncodedRightsExpr: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtEmbeddedEncodedRightsExprLangID: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtEmbeddedEncodedRightsExprType: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtEpisode: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtEpisodeIdentifier: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtEpisodeName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtEpisodeNumber: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtEvent: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtExternalMetadataLink: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtFeedIdentifier: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtGenre: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtGenreCvId: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtGenreCvTermId: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtGenreCvTermName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtGenreCvTermRefinedAbout: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtHeadline: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtIPTCLastEdited: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLinkedEncRightsExpr: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLinkedEncodedRightsExpr: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLinkedEncodedRightsExprLangID: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLinkedEncodedRightsExprType: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLocationCity: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLocationCountryCode: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLocationCountryName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLocationCreated: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLocationGPSAltitude: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLocationGPSLatitude: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLocationGPSLongitude: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLocationIdentifier: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLocationLocationId: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLocationLocationName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLocationProvinceState: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLocationShown: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLocationSublocation: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtLocationWorldRegion: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtMaxAvailHeight: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtMaxAvailWidth: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtModelAge: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtOrganisationInImageCode: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtOrganisationInImageName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtPersonHeard: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtPersonHeardIdentifier: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtPersonHeardName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtPersonInImage: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtPersonInImageCharacteristic: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtPersonInImageCvTermCvId: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtPersonInImageCvTermId: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtPersonInImageCvTermName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtPersonInImageCvTermRefinedAbout: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtPersonInImageDescription: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtPersonInImageId: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtPersonInImageName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtPersonInImageWDetails: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtProductInImage: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtProductInImageDescription: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtProductInImageGTIN: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtProductInImageName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtPublicationEvent: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtPublicationEventDate: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtPublicationEventIdentifier: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtPublicationEventName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRating: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingRatingRegion: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingRegionCity: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingRegionCountryCode: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingRegionCountryName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingRegionGPSAltitude: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingRegionGPSLatitude: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingRegionGPSLongitude: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingRegionIdentifier: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingRegionLocationId: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingRegionLocationName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingRegionProvinceState: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingRegionSublocation: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingRegionWorldRegion: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingScaleMaxValue: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingScaleMinValue: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingSourceLink: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingValue: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRatingValueLogoLink: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRegistryEntryRole: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRegistryID: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRegistryItemID: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtRegistryOrganisationID: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtReleaseReady: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtSeason: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtSeasonIdentifier: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtSeasonName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtSeasonNumber: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtSeries: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtSeriesIdentifier: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtSeriesName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtShownEvent: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtShownEventIdentifier: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtShownEventName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtStorylineIdentifier: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtStreamReady: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtStylePeriod: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtSupplyChainSource: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtSupplyChainSourceIdentifier: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtSupplyChainSourceName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtTemporalCoverage: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtTemporalCoverageFrom: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtTemporalCoverageTo: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtTranscript: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtTranscriptLink: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtTranscriptLinkLink: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtTranscriptLinkLinkQualifier: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtVideoBitrate: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtVideoBitrateMode: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtVideoDisplayAspectRatio: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtVideoEncodingProfile: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtVideoShotType: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtVideoShotTypeIdentifier: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtVideoShotTypeName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtVideoStreamsCount: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtVisualColor: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtWorkflowTag: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtWorkflowTagCvId: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtWorkflowTagCvTermId: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtWorkflowTagCvTermName: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyIPTCExtWorkflowTagCvTermRefinedAbout: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCFixtureIdentifier: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCHeadline: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCImageOrientation: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCImageType: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCKeywords: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCLanguageIdentifier: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCObjectAttributeReference: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCObjectCycle: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCObjectName: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCObjectTypeReference: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCOriginalTransmissionReference: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCOriginatingProgram: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCProgramVersion: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCProvinceState: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCReferenceDate: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCReferenceNumber: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCReferenceService: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCReleaseDate: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCReleaseTime: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCRightsUsageTerms: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCScene: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCSource: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCSpecialInstructions: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCStarRating: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCSubLocation: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCSubjectReference: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCSupplementalCategory: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCTimeCreated: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCUrgency: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIPTCWriterEditor: string;

/**
 * @since 11.0
 */
export var kCGImagePropertyImageCount: string;

/**
 * @since 15.0
 */
export var kCGImagePropertyImageIndex: string;

/**
 * @since 11.0
 */
export var kCGImagePropertyImages: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIsFloat: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyIsIndexed: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyJFIFDensityUnit: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyJFIFDictionary: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyJFIFIsProgressive: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyJFIFVersion: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyJFIFXDensity: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyJFIFYDensity: string;

/**
 * @since 7.0
 */
export var kCGImagePropertyMakerAppleDictionary: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerCanonAspectRatioInfo: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerCanonCameraSerialNumber: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerCanonContinuousDrive: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerCanonDictionary: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerCanonFirmware: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerCanonFlashExposureComp: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerCanonImageSerialNumber: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerCanonLensModel: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerCanonOwnerName: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerFujiDictionary: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerMinoltaDictionary: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonCameraSerialNumber: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonColorMode: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonDictionary: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonDigitalZoom: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonFlashExposureComp: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonFlashSetting: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonFocusDistance: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonFocusMode: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonISOSelection: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonISOSetting: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonImageAdjustment: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonLensAdapter: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonLensInfo: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonLensType: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonQuality: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonSharpenMode: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonShootingMode: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonShutterCount: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerNikonWhiteBalanceMode: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerOlympusDictionary: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyMakerPentaxDictionary: string;

/**
 * @since 11.0
 */
export var kCGImagePropertyNamedColorSpace: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyOpenEXRAspectRatio: string;

/**
 * @since 16.1
 */
export var kCGImagePropertyOpenEXRCompression: string;

/**
 * @since 11.3
 */
export var kCGImagePropertyOpenEXRDictionary: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyOrientation: string;

/**
 * @since 5.0
 */
export var kCGImagePropertyPNGAuthor: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyPNGChromaticities: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyPNGComment: string;

/**
 * @since 9.0
 */
export var kCGImagePropertyPNGCompressionFilter: string;

/**
 * @since 5.0
 */
export var kCGImagePropertyPNGCopyright: string;

/**
 * @since 5.0
 */
export var kCGImagePropertyPNGCreationTime: string;

/**
 * @since 5.0
 */
export var kCGImagePropertyPNGDescription: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyPNGDictionary: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyPNGDisclaimer: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyPNGGamma: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyPNGInterlaceType: string;

/**
 * @since 5.0
 */
export var kCGImagePropertyPNGModificationTime: string;

/**
 * @since 15.0
 */
export var kCGImagePropertyPNGPixelsAspectRatio: string;

/**
 * @since 5.0
 */
export var kCGImagePropertyPNGSoftware: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyPNGSource: string;

/**
 * @since 5.0
 */
export var kCGImagePropertyPNGTitle: string;

/**
 * @since 11.0
 */
export var kCGImagePropertyPNGTransparency: string;

/**
 * @since 12.0
 */
export var kCGImagePropertyPNGWarning: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyPNGXPixelsPerMeter: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyPNGYPixelsPerMeter: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyPNGsRGBIntent: string;

/**
 * @since 10.0
 */
export var kCGImagePropertyPVREncoder: string;

/**
 * @since 11.0
 */
export var kCGImagePropertyPixelFormat: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyPixelHeight: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyPixelWidth: string;

/**
 * @since 11.0
 */
export var kCGImagePropertyPrimaryImage: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyProfileName: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyRawDictionary: string;

/**
 * @since 14.0
 */
export var kCGImagePropertyTGACompression: string;

/**
 * @since 14.0
 */
export var kCGImagePropertyTGADictionary: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFArtist: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFCompression: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFCopyright: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFDateTime: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFDictionary: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFDocumentName: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFHostComputer: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFImageDescription: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFMake: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFModel: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFOrientation: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFPhotometricInterpretation: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFPrimaryChromaticities: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFResolutionUnit: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFSoftware: string;

/**
 * @since 9.0
 */
export var kCGImagePropertyTIFFTileLength: string;

/**
 * @since 9.0
 */
export var kCGImagePropertyTIFFTileWidth: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFTransferFunction: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFWhitePoint: string;

/**
 * @since 17.4
 */
export var kCGImagePropertyTIFFXPosition: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFXResolution: string;

/**
 * @since 17.4
 */
export var kCGImagePropertyTIFFYPosition: string;

/**
 * @since 4.0
 */
export var kCGImagePropertyTIFFYResolution: string;

/**
 * @since 11.0
 */
export var kCGImagePropertyThumbnailImages: string;

/**
 * @since 14.0
 */
export var kCGImagePropertyWebPCanvasPixelHeight: string;

/**
 * @since 14.0
 */
export var kCGImagePropertyWebPCanvasPixelWidth: string;

/**
 * @since 14.0
 */
export var kCGImagePropertyWebPDelayTime: string;

/**
 * @since 14.0
 */
export var kCGImagePropertyWebPDictionary: string;

/**
 * @since 14.0
 */
export var kCGImagePropertyWebPFrameInfoArray: string;

/**
 * @since 14.0
 */
export var kCGImagePropertyWebPLoopCount: string;

/**
 * @since 14.0
 */
export var kCGImagePropertyWebPUnclampedDelayTime: string;

/**
 * @since 11.0
 */
export var kCGImagePropertyWidth: string;

/**
 * @since 19.0
 */
export var kCGImageProviderPreferredTileHeight: string;

/**
 * @since 19.0
 */
export var kCGImageProviderPreferredTileWidth: string;

/**
 * @since 27.0
 */
export var kCGImageSourceAllowableTypes: string;

/**
 * @since 4.0
 */
export var kCGImageSourceCreateThumbnailFromImageAlways: string;

/**
 * @since 4.0
 */
export var kCGImageSourceCreateThumbnailFromImageIfAbsent: string;

/**
 * @since 4.0
 */
export var kCGImageSourceCreateThumbnailWithTransform: string;

/**
 * @since 17.0
 */
export var kCGImageSourceDecodeRequest: string;

/**
 * @since 17.0
 */
export var kCGImageSourceDecodeRequestOptions: string;

/**
 * @since 17.0
 */
export var kCGImageSourceDecodeToHDR: string;

/**
 * @since 17.0
 */
export var kCGImageSourceDecodeToSDR: string;

/**
 * @since 18.0
 */
export var kCGImageSourceGenerateImageSpecificLumaScaling: string;

/**
 * @since 27.0
 */
export var kCGImageSourcePrioritizeQuality: string;

/**
 * @since 4.0
 */
export var kCGImageSourceShouldAllowFloat: string;

/**
 * @since 4.0
 */
export var kCGImageSourceShouldCache: string;

/**
 * @since 7.0
 */
export var kCGImageSourceShouldCacheImmediately: string;

/**
 * @since 9.0
 */
export var kCGImageSourceSubsampleFactor: string;

/**
 * @since 4.0
 */
export var kCGImageSourceThumbnailMaxPixelSize: string;

/**
 * @since 4.0
 */
export var kCGImageSourceTypeIdentifierHint: string;

/**
 * @since 16.0
 */
export var kIIOCameraExtrinsics_CoordinateSystemID: string;

/**
 * @since 16.0
 */
export var kIIOCameraExtrinsics_Position: string;

/**
 * @since 16.0
 */
export var kIIOCameraExtrinsics_Rotation: string;

/**
 * @since 16.0
 */
export var kIIOCameraModelType_GenericPinhole: string;

/**
 * @since 16.0
 */
export var kIIOCameraModelType_SimplifiedPinhole: string;

/**
 * @since 16.0
 */
export var kIIOCameraModel_Intrinsics: string;

/**
 * @since 16.0
 */
export var kIIOCameraModel_ModelType: string;

/**
 * @since 16.0
 */
export var kIIOMetadata_CameraExtrinsicsKey: string;

/**
 * @since 16.0
 */
export var kIIOMetadata_CameraModelKey: string;

/**
 * @since 18.0
 */
export var kIIOMonoscopicImageLocation_Center: string;

/**
 * @since 18.0
 */
export var kIIOMonoscopicImageLocation_Left: string;

/**
 * @since 18.0
 */
export var kIIOMonoscopicImageLocation_Right: string;

/**
 * @since 18.0
 */
export var kIIOMonoscopicImageLocation_Unspecified: string;

/**
 * @since 18.0
 */
export var kIIOStereoAggressors_Severity: string;

/**
 * @since 18.0
 */
export var kIIOStereoAggressors_SubTypeURI: string;

/**
 * @since 18.0
 */
export var kIIOStereoAggressors_Type: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ImageIO": typeof import("ns:native/ios/ImageIO");
	}
}

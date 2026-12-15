/// <reference path="./ns!AVFoundation.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreImage.d.ts" />
/// <reference path="./ns!CoreML.d.ts" />
/// <reference path="./ns!CoreMedia.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ImageIO.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!simd.d.ts" />
declare module "ns:native/ios/Vision" {
import type * as interop from "ns:interop";
import { AVDepthData } from "ns:native/ios/AVFoundation";
import { CGAffineTransform, CGPoint, CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { CIBarcodeDescriptor, CIImage } from "ns:native/ios/CoreImage";
import { MLComputeDeviceProtocol, MLFeatureProvider, MLFeatureValue, MLModel, MLMultiArray } from "ns:native/ios/CoreML";
import { CMTime, CMTimeRange } from "ns:native/ios/CoreMedia";
import { NSArray, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSIndexPath, NSIndexSet, NSRange, NSSecureCoding, NSURL, NSUUID } from "ns:native/ios/Foundation";
import { CGImagePropertyOrientation } from "ns:native/ios/ImageIO";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { simd_float3x3, simd_float4x4 } from "ns:native/ios/simd";
export * from "ns:native/ios/CoreML";
export * from "ns:native/ios/CoreMedia";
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
 * @since 17.0
 */
export class VNAnimalBodyPoseObservation extends VNRecognizedPointsObservation {

	readonly availableJointGroupNames: NSArray<string>;

	readonly availableJointNames: NSArray<string>;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNAnimalBodyPoseObservation.Initializers>);

	recognizedPointForJointNameError(jointName: string, error?: interop.Reference<NSError>): VNRecognizedPoint | null;

	recognizedPointsForJointsGroupNameError(jointsGroupName: string, error?: interop.Reference<NSError>): NSDictionary<string, VNRecognizedPoint> | null;
}

export namespace VNAnimalBodyPoseObservation {
	/** The initializer token objects VNAnimalBodyPoseObservation answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameLeftBackElbow: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameLeftBackKnee: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameLeftBackPaw: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameLeftEarBottom: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameLeftEarMiddle: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameLeftEarTop: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameLeftEye: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameLeftFrontElbow: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameLeftFrontKnee: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameLeftFrontPaw: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameNeck: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameNose: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameRightBackElbow: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameRightBackKnee: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameRightBackPaw: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameRightEarBottom: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameRightEarMiddle: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameRightEarTop: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameRightEye: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameRightFrontElbow: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameRightFrontKnee: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameRightFrontPaw: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameTailBottom: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameTailMiddle: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointNameTailTop: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointsGroupNameAll: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointsGroupNameForelegs: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointsGroupNameHead: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointsGroupNameHindlegs: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointsGroupNameTail: string;

/**
 * @since 17.0
 */
export var VNAnimalBodyPoseObservationJointsGroupNameTrunk: string;

/**
 * @since 13.0
 */
export var VNAnimalIdentifierCat: string;

/**
 * @since 13.0
 */
export var VNAnimalIdentifierDog: string;

export const enum VNBarcodeCompositeType {

	None = 0,

	Linked = 1,

	GS1TypeA = 2,

	GS1TypeB = 3,

	GS1TypeC = 4
}

/**
 * @since 11.0
 */
export class VNBarcodeObservation extends VNRectangleObservation {

	static observationWithBoundingBox(boundingBox: CGRect): VNBarcodeObservation; // inherited from VNDetectedObjectObservation

	/**
	 * @since 12.0
	 */
	static observationWithRequestRevisionBoundingBox(requestRevision: number, boundingBox: CGRect): VNBarcodeObservation; // inherited from VNDetectedObjectObservation

	/**
	 * @since 13.0
	 * @deprecated 17.0
	 */
	static rectangleObservationWithRequestRevisionTopLeftBottomLeftBottomRightTopRight(requestRevision: number, topLeft: CGPoint, bottomLeft: CGPoint, bottomRight: CGPoint, topRight: CGPoint): VNBarcodeObservation; // inherited from VNRectangleObservation

	/**
	 * @since 17.0
	 */
	static rectangleObservationWithRequestRevisionTopLeftTopRightBottomRightBottomLeft(requestRevision: number, topLeft: CGPoint, topRight: CGPoint, bottomRight: CGPoint, bottomLeft: CGPoint): VNBarcodeObservation; // inherited from VNRectangleObservation

	readonly barcodeDescriptor: CIBarcodeDescriptor | null;

	/**
	 * @since 17.0
	 */
	readonly isColorInverted: boolean;

	/**
	 * @since 17.0
	 */
	readonly isGS1DataCarrier: boolean;

	/**
	 * @since 17.0
	 */
	readonly payloadData: NSData | null;

	readonly payloadStringValue: string | null;

	/**
	 * @since 17.0
	 */
	readonly supplementalCompositeType: VNBarcodeCompositeType;

	/**
	 * @since 17.0
	 */
	readonly supplementalPayloadData: NSData | null;

	/**
	 * @since 17.0
	 */
	readonly supplementalPayloadString: string | null;

	readonly symbology: string;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNBarcodeObservation.Initializers>);
}

export namespace VNBarcodeObservation {
	/** The initializer token objects VNBarcodeObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export var VNBarcodeSymbologyAztec: string;

/**
 * @since 15.0
 */
export var VNBarcodeSymbologyCodabar: string;

/**
 * @since 11.0
 */
export var VNBarcodeSymbologyCode128: string;

/**
 * @since 11.0
 */
export var VNBarcodeSymbologyCode39: string;

/**
 * @since 11.0
 */
export var VNBarcodeSymbologyCode39Checksum: string;

/**
 * @since 11.0
 */
export var VNBarcodeSymbologyCode39FullASCII: string;

/**
 * @since 11.0
 */
export var VNBarcodeSymbologyCode39FullASCIIChecksum: string;

/**
 * @since 11.0
 */
export var VNBarcodeSymbologyCode93: string;

/**
 * @since 11.0
 */
export var VNBarcodeSymbologyCode93i: string;

/**
 * @since 11.0
 */
export var VNBarcodeSymbologyDataMatrix: string;

/**
 * @since 11.0
 */
export var VNBarcodeSymbologyEAN13: string;

/**
 * @since 11.0
 */
export var VNBarcodeSymbologyEAN8: string;

/**
 * @since 15.0
 */
export var VNBarcodeSymbologyGS1DataBar: string;

/**
 * @since 15.0
 */
export var VNBarcodeSymbologyGS1DataBarExpanded: string;

/**
 * @since 15.0
 */
export var VNBarcodeSymbologyGS1DataBarLimited: string;

/**
 * @since 11.0
 */
export var VNBarcodeSymbologyI2of5: string;

/**
 * @since 11.0
 */
export var VNBarcodeSymbologyI2of5Checksum: string;

/**
 * @since 11.0
 */
export var VNBarcodeSymbologyITF14: string;

/**
 * @since 17.0
 */
export var VNBarcodeSymbologyMSIPlessey: string;

/**
 * @since 15.0
 */
export var VNBarcodeSymbologyMicroPDF417: string;

/**
 * @since 15.0
 */
export var VNBarcodeSymbologyMicroQR: string;

/**
 * @since 11.0
 */
export var VNBarcodeSymbologyPDF417: string;

/**
 * @since 11.0
 */
export var VNBarcodeSymbologyQR: string;

/**
 * @since 11.0
 */
export var VNBarcodeSymbologyUPCE: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyLeftAnkle: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyLeftEar: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyLeftElbow: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyLeftEye: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyLeftHip: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyLeftKnee: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyLeftShoulder: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyLeftWrist: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyNeck: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyNose: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyRightAnkle: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyRightEar: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyRightElbow: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyRightEye: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyRightHip: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyRightKnee: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyRightShoulder: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyRightWrist: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkKeyRoot: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkRegionKeyFace: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkRegionKeyLeftArm: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkRegionKeyLeftLeg: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkRegionKeyRightArm: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkRegionKeyRightLeg: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNBodyLandmarkRegionKeyTorso: string;

/**
 * @since 18.0
 */
export class VNCalculateImageAestheticsScoresRequest extends VNImageBasedRequest {

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNCalculateImageAestheticsScoresRequest.Initializers>);
}

export namespace VNCalculateImageAestheticsScoresRequest {
	/** The initializer token objects VNCalculateImageAestheticsScoresRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 18.0
 */
export var VNCalculateImageAestheticsScoresRequestRevision1: number;

export const enum VNChirality {

	Unknown = 0,

	Left = -1,

	Right = 1
}

/**
 * @since 14.0
 */
export class VNCircle extends NSObject implements NSCopying, NSSecureCoding {

	readonly center: VNPoint;

	readonly diameter: number;

	readonly radius: number;

	static readonly zeroCircle: VNCircle;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { center: VNPoint; diameter: number; });

	constructor(o: { center: VNPoint; radius: number; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNCircle.Initializers>);

	containsPoint(point: VNPoint): boolean;

	containsPointInCircumferentialRingOfWidth(point: VNPoint, ringWidth: number): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCenterDiameter(center: VNPoint, diameter: number): this;

	initWithCenterRadius(center: VNPoint, radius: number): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace VNCircle {
	/** The initializer token objects VNCircle answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { center: VNPoint; diameter: number; } | { center: VNPoint; radius: number; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class VNClassificationObservation extends VNObservation {

	readonly hasPrecisionRecallCurve: boolean;

	readonly identifier: string;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNClassificationObservation.Initializers>);

	hasMinimumPrecisionForRecall(minimumPrecision: number, recall: number): boolean;

	hasMinimumRecallForPrecision(minimumRecall: number, precision: number): boolean;
}

export namespace VNClassificationObservation {
	/** The initializer token objects VNClassificationObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class VNClassifyImageRequest extends VNImageBasedRequest {

	/**
	 * @since 13.0
	 * @deprecated 15.0
	 */
	static knownClassificationsForRevisionError(requestRevision: number, error?: interop.Reference<NSError>): NSArray<VNClassificationObservation> | null;

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNClassifyImageRequest.Initializers>);

	/**
	 * @since 15.0
	 */
	supportedIdentifiersAndReturnError(error?: interop.Reference<NSError>): NSArray<string> | null;
}

export namespace VNClassifyImageRequest {
	/** The initializer token objects VNClassifyImageRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 13.0
 */
export var VNClassifyImageRequestRevision1: number;

/**
 * @since 17.0
 */
export var VNClassifyImageRequestRevision2: number;

/**
 * @since 17.0
 */
export var VNComputeStageMain: string;

/**
 * @since 17.0
 */
export var VNComputeStagePostProcessing: string;

/**
 * @since 14.0
 */
export class VNContour extends NSObject implements NSCopying, VNRequestRevisionProviding {

	readonly aspectRatio: number;

	readonly childContourCount: number;

	readonly childContours: NSArray<VNContour>;

	readonly indexPath: NSIndexPath;

	readonly normalizedPath: any;

	readonly normalizedPoints: interop.Pointer | interop.Reference<interop.Reference<number>> | null;

	readonly pointCount: number;

	readonly requestRevision: number; // inherited from VNRequestRevisionProviding

	childContourAtIndexError(childContourIndex: number, error?: interop.Reference<NSError>): VNContour | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	polygonApproximationWithEpsilonError(epsilon: number, error?: interop.Reference<NSError>): VNContour | null;
}

export namespace VNContour {
	/** The initializer token objects VNContour answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export class VNContoursObservation extends VNObservation {

	readonly contourCount: number;

	readonly normalizedPath: any;

	readonly topLevelContourCount: number;

	readonly topLevelContours: NSArray<VNContour>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNContoursObservation.Initializers>);

	contourAtIndexError(contourIndex: number, error?: interop.Reference<NSError>): VNContour | null;

	contourAtIndexPathError(indexPath: NSIndexPath, error?: interop.Reference<NSError>): VNContour | null;
}

export namespace VNContoursObservation {
	/** The initializer token objects VNContoursObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class VNCoreMLFeatureValueObservation extends VNObservation {

	/**
	 * @since 13.0
	 */
	readonly featureName: string;

	readonly featureValue: MLFeatureValue;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNCoreMLFeatureValueObservation.Initializers>);
}

export namespace VNCoreMLFeatureValueObservation {
	/** The initializer token objects VNCoreMLFeatureValueObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class VNCoreMLModel extends NSObject {

	static modelForMLModelError(model: MLModel, error?: interop.Reference<NSError>): VNCoreMLModel;

	/**
	 * @since 13.0
	 */
	featureProvider: MLFeatureProvider | null;

	/**
	 * @since 13.0
	 */
	inputImageFeatureName: string;
}

export namespace VNCoreMLModel {
	/** The initializer token objects VNCoreMLModel answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 11.0
 */
export class VNCoreMLRequest extends VNImageBasedRequest {

	imageCropAndScaleOption: VNImageCropAndScaleOption;

	readonly model: VNCoreMLModel;

	constructor(o: { model: VNCoreMLModel; });

	constructor(o: { model: VNCoreMLModel; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	constructor(args: interop.Args<{}, VNCoreMLRequest.Initializers>);

	initWithModel(model: VNCoreMLModel): this;

	initWithModelCompletionHandler(model: VNCoreMLModel, completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;
}

export namespace VNCoreMLRequest {
	/** The initializer token objects VNCoreMLRequest answers to, for [interop.initializer.args]. */
	type Initializers = { model: VNCoreMLModel; } | { model: VNCoreMLModel; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 12.0
 */
export var VNCoreMLRequestRevision1: number;

/**
 * @since 17.0
 */
export class VNDetectAnimalBodyPoseRequest extends VNImageBasedRequest {

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNDetectAnimalBodyPoseRequest.Initializers>);

	supportedJointNamesAndReturnError(error?: interop.Reference<NSError>): NSArray<string> | null;

	supportedJointsGroupNamesAndReturnError(error?: interop.Reference<NSError>): NSArray<string> | null;
}

export namespace VNDetectAnimalBodyPoseRequest {
	/** The initializer token objects VNDetectAnimalBodyPoseRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 17.0
 */
export var VNDetectAnimalBodyPoseRequestRevision1: number;

/**
 * @since 11.0
 */
export class VNDetectBarcodesRequest extends VNImageBasedRequest {

	/**
	 * @since 17.0
	 */
	coalesceCompositeSymbologies: boolean;

	symbologies: NSArray<string>;

	/**
	 * @since 11.0
	 * @deprecated 15.0
	 */
	static readonly supportedSymbologies: NSArray<string>;

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNDetectBarcodesRequest.Initializers>);

	/**
	 * @since 15.0
	 */
	supportedSymbologiesAndReturnError(error?: interop.Reference<NSError>): NSArray<string> | null;
}

export namespace VNDetectBarcodesRequest {
	/** The initializer token objects VNDetectBarcodesRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 12.0
 * @deprecated 17.0
 */
export var VNDetectBarcodesRequestRevision1: number;

/**
 * @since 15.0
 * @deprecated 18.0
 */
export var VNDetectBarcodesRequestRevision2: number;

/**
 * @since 16.0
 */
export var VNDetectBarcodesRequestRevision3: number;

/**
 * @since 17.0
 */
export var VNDetectBarcodesRequestRevision4: number;

/**
 * @since 14.0
 */
export var VNDetectContourRequestRevision1: number;

/**
 * @since 14.0
 */
export class VNDetectContoursRequest extends VNImageBasedRequest {

	contrastAdjustment: number;

	/**
	 * @since 15.0
	 */
	contrastPivot: number | null;

	/**
	 * @since 14.0
	 * @deprecated 14.0
	 */
	detectDarkOnLight: boolean;

	detectsDarkOnLight: boolean;

	maximumImageDimension: number;

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNDetectContoursRequest.Initializers>);
}

export namespace VNDetectContoursRequest {
	/** The initializer token objects VNDetectContoursRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 15.0
 */
export class VNDetectDocumentSegmentationRequest extends VNImageBasedRequest {

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNDetectDocumentSegmentationRequest.Initializers>);
}

export namespace VNDetectDocumentSegmentationRequest {
	/** The initializer token objects VNDetectDocumentSegmentationRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 15.0
 */
export var VNDetectDocumentSegmentationRequestRevision1: number;

/**
 * @since 13.0
 */
export class VNDetectFaceCaptureQualityRequest extends VNImageBasedRequest implements VNFaceObservationAccepting {

	inputFaceObservations: NSArray<VNFaceObservation> | null; // inherited from VNFaceObservationAccepting

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNDetectFaceCaptureQualityRequest.Initializers>);
}

export namespace VNDetectFaceCaptureQualityRequest {
	/** The initializer token objects VNDetectFaceCaptureQualityRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 13.0
 */
export var VNDetectFaceCaptureQualityRequestRevision1: number;

/**
 * @since 14.0
 */
export var VNDetectFaceCaptureQualityRequestRevision2: number;

/**
 * @since 17.0
 */
export var VNDetectFaceCaptureQualityRequestRevision3: number;

/**
 * @since 11.0
 */
export class VNDetectFaceLandmarksRequest extends VNImageBasedRequest implements VNFaceObservationAccepting {

	static revisionSupportsConstellation(requestRevision: number, constellation: VNRequestFaceLandmarksConstellation): boolean;

	/**
	 * @since 13.0
	 */
	constellation: VNRequestFaceLandmarksConstellation;

	inputFaceObservations: NSArray<VNFaceObservation> | null; // inherited from VNFaceObservationAccepting

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNDetectFaceLandmarksRequest.Initializers>);
}

export namespace VNDetectFaceLandmarksRequest {
	/** The initializer token objects VNDetectFaceLandmarksRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 12.0
 * @deprecated 16.0
 */
export var VNDetectFaceLandmarksRequestRevision1: number;

/**
 * @since 12.0
 */
export var VNDetectFaceLandmarksRequestRevision2: number;

/**
 * @since 13.0
 */
export var VNDetectFaceLandmarksRequestRevision3: number;

/**
 * @since 11.0
 */
export class VNDetectFaceRectanglesRequest extends VNImageBasedRequest {

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNDetectFaceRectanglesRequest.Initializers>);
}

export namespace VNDetectFaceRectanglesRequest {
	/** The initializer token objects VNDetectFaceRectanglesRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 12.0
 * @deprecated 16.0
 */
export var VNDetectFaceRectanglesRequestRevision1: number;

/**
 * @since 12.0
 */
export var VNDetectFaceRectanglesRequestRevision2: number;

/**
 * @since 15.0
 */
export var VNDetectFaceRectanglesRequestRevision3: number;

/**
 * @since 11.0
 */
export class VNDetectHorizonRequest extends VNImageBasedRequest {

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNDetectHorizonRequest.Initializers>);
}

export namespace VNDetectHorizonRequest {
	/** The initializer token objects VNDetectHorizonRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 12.0
 */
export var VNDetectHorizonRequestRevision1: number;

/**
 * @since 17.0
 */
export class VNDetectHumanBodyPose3DRequest extends VNStatefulRequest {

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(o: { frameAnalysisSpacing: CMTime; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNStatefulRequest

	constructor(args: interop.Args<{}, VNDetectHumanBodyPose3DRequest.Initializers>);

	supportedJointNamesAndReturnError(error?: interop.Reference<NSError>): NSArray<string> | null;

	supportedJointsGroupNamesAndReturnError(error?: interop.Reference<NSError>): NSArray<string> | null;
}

export namespace VNDetectHumanBodyPose3DRequest {
	/** The initializer token objects VNDetectHumanBodyPose3DRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { frameAnalysisSpacing: CMTime; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 17.0
 */
export var VNDetectHumanBodyPose3DRequestRevision1: number;

/**
 * @since 14.0
 */
export class VNDetectHumanBodyPoseRequest extends VNImageBasedRequest {

	/**
	 * @since 14.0
	 * @deprecated 17.0
	 */
	static supportedJointNamesForRevisionError(revision: number, error?: interop.Reference<NSError>): NSArray<string> | null;

	/**
	 * @since 14.0
	 * @deprecated 17.0
	 */
	static supportedJointsGroupNamesForRevisionError(revision: number, error?: interop.Reference<NSError>): NSArray<string> | null;

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNDetectHumanBodyPoseRequest.Initializers>);

	/**
	 * @since 17.0
	 */
	supportedJointNamesAndReturnError(error?: interop.Reference<NSError>): NSArray<string> | null;

	/**
	 * @since 17.0
	 */
	supportedJointsGroupNamesAndReturnError(error?: interop.Reference<NSError>): NSArray<string> | null;
}

export namespace VNDetectHumanBodyPoseRequest {
	/** The initializer token objects VNDetectHumanBodyPoseRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 14.0
 */
export var VNDetectHumanBodyPoseRequestRevision1: number;

/**
 * @since 14.0
 */
export class VNDetectHumanHandPoseRequest extends VNImageBasedRequest {

	/**
	 * @since 14.0
	 * @deprecated 17.0
	 */
	static supportedJointNamesForRevisionError(revision: number, error?: interop.Reference<NSError>): NSArray<string> | null;

	/**
	 * @since 14.0
	 * @deprecated 17.0
	 */
	static supportedJointsGroupNamesForRevisionError(revision: number, error?: interop.Reference<NSError>): NSArray<string> | null;

	maximumHandCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNDetectHumanHandPoseRequest.Initializers>);

	/**
	 * @since 17.0
	 */
	supportedJointNamesAndReturnError(error?: interop.Reference<NSError>): NSArray<string> | null;

	/**
	 * @since 17.0
	 */
	supportedJointsGroupNamesAndReturnError(error?: interop.Reference<NSError>): NSArray<string> | null;
}

export namespace VNDetectHumanHandPoseRequest {
	/** The initializer token objects VNDetectHumanHandPoseRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 14.0
 */
export var VNDetectHumanHandPoseRequestRevision1: number;

/**
 * @since 13.0
 */
export class VNDetectHumanRectanglesRequest extends VNImageBasedRequest {

	/**
	 * @since 15.0
	 */
	upperBodyOnly: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNDetectHumanRectanglesRequest.Initializers>);
}

export namespace VNDetectHumanRectanglesRequest {
	/** The initializer token objects VNDetectHumanRectanglesRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 13.0
 */
export var VNDetectHumanRectanglesRequestRevision1: number;

/**
 * @since 15.0
 */
export var VNDetectHumanRectanglesRequestRevision2: number;

/**
 * @since 11.0
 */
export class VNDetectRectanglesRequest extends VNImageBasedRequest {

	maximumAspectRatio: number;

	maximumObservations: number;

	minimumAspectRatio: number;

	minimumConfidence: number;

	minimumSize: number;

	quadratureTolerance: number;

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNDetectRectanglesRequest.Initializers>);
}

export namespace VNDetectRectanglesRequest {
	/** The initializer token objects VNDetectRectanglesRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 12.0
 */
export var VNDetectRectanglesRequestRevision1: number;

/**
 * @since 11.0
 */
export class VNDetectTextRectanglesRequest extends VNImageBasedRequest {

	reportCharacterBoxes: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNDetectTextRectanglesRequest.Initializers>);
}

export namespace VNDetectTextRectanglesRequest {
	/** The initializer token objects VNDetectTextRectanglesRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 12.0
 */
export var VNDetectTextRectanglesRequestRevision1: number;

/**
 * @since 14.0
 */
export class VNDetectTrajectoriesRequest extends VNStatefulRequest {

	/**
	 * @since 14.0
	 * @deprecated 14.0
	 */
	maximumObjectSize: number;

	/**
	 * @since 14.0
	 * @deprecated 14.0
	 */
	minimumObjectSize: number;

	objectMaximumNormalizedRadius: number;

	objectMinimumNormalizedRadius: number;

	/**
	 * @since 15.0
	 */
	targetFrameTime: CMTime;

	readonly trajectoryLength: number;

	constructor(o: { frameAnalysisSpacing: CMTime; trajectoryLength: number; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	constructor(args: interop.Args<{}, VNDetectTrajectoriesRequest.Initializers>);

	initWithFrameAnalysisSpacingTrajectoryLengthCompletionHandler(frameAnalysisSpacing: CMTime, trajectoryLength: number, completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;
}

export namespace VNDetectTrajectoriesRequest {
	/** The initializer token objects VNDetectTrajectoriesRequest answers to, for [interop.initializer.args]. */
	type Initializers = { frameAnalysisSpacing: CMTime; trajectoryLength: number; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 14.0
 */
export var VNDetectTrajectoriesRequestRevision1: number;

/**
 * @since 11.0
 */
export class VNDetectedObjectObservation extends VNObservation {

	static observationWithBoundingBox(boundingBox: CGRect): VNDetectedObjectObservation;

	/**
	 * @since 12.0
	 */
	static observationWithRequestRevisionBoundingBox(requestRevision: number, boundingBox: CGRect): VNDetectedObjectObservation;

	readonly boundingBox: CGRect;

	/**
	 * @since 15.0
	 */
	readonly globalSegmentationMask: VNPixelBufferObservation | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNDetectedObjectObservation.Initializers>);
}

export namespace VNDetectedObjectObservation {
	/** The initializer token objects VNDetectedObjectObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export class VNDetectedPoint extends VNPoint {

	readonly confidence: number;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNDetectedPoint.Initializers>);
}

export namespace VNDetectedPoint {
	/** The initializer token objects VNDetectedPoint answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

export const enum VNElementType {

	Unknown = 0,

	Float = 1,

	Double = 2
}

/**
 * @since 13.0
 */
export function VNElementTypeSize(elementType: VNElementType): number;

export const enum VNErrorCode {

	TuriCoreErrorCode = -1,

	OK = 0,

	RequestCancelled = 1,

	InvalidFormat = 2,

	OperationFailed = 3,

	OutOfBoundsError = 4,

	InvalidOption = 5,

	IOError = 6,

	MissingOption = 7,

	NotImplemented = 8,

	InternalError = 9,

	OutOfMemory = 10,

	UnknownError = 11,

	InvalidOperation = 12,

	InvalidImage = 13,

	InvalidArgument = 14,

	InvalidModel = 15,

	UnsupportedRevision = 16,

	DataUnavailable = 17,

	TimeStampNotFound = 18,

	UnsupportedRequest = 19,

	Timeout = 20,

	UnsupportedComputeStage = 21,

	UnsupportedComputeDevice = 22,

	ResourceUnavailable = 23,

	ResourceCorrupted = 24
}

/**
 * @since 11.0
 */
export var VNErrorDomain: string;

/**
 * @since 11.0
 */
export class VNFaceLandmarkRegion extends NSObject implements NSCopying, NSSecureCoding, VNRequestRevisionProviding {

	readonly pointCount: number;

	readonly requestRevision: number; // inherited from VNRequestRevisionProviding

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNFaceLandmarkRegion.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace VNFaceLandmarkRegion {
	/** The initializer token objects VNFaceLandmarkRegion answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class VNFaceLandmarkRegion2D extends VNFaceLandmarkRegion {

	readonly normalizedPoints: interop.Pointer | interop.Reference<CGPoint> | null;

	/**
	 * @since 16.0
	 */
	readonly pointsClassification: VNPointsClassification;

	/**
	 * @since 13.0
	 */
	readonly precisionEstimatesPerPoint: NSArray<number> | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNFaceLandmarkRegion2D.Initializers>);

	pointsInImageOfSize(imageSize: CGSize): interop.Pointer | interop.Reference<CGPoint> | null;
}

export namespace VNFaceLandmarkRegion2D {
	/** The initializer token objects VNFaceLandmarkRegion2D answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class VNFaceLandmarks extends NSObject implements NSCopying, NSSecureCoding, VNRequestRevisionProviding {

	readonly confidence: number;

	readonly requestRevision: number; // inherited from VNRequestRevisionProviding

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNFaceLandmarks.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace VNFaceLandmarks {
	/** The initializer token objects VNFaceLandmarks answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class VNFaceLandmarks2D extends VNFaceLandmarks {

	readonly allPoints: VNFaceLandmarkRegion2D | null;

	readonly faceContour: VNFaceLandmarkRegion2D | null;

	readonly innerLips: VNFaceLandmarkRegion2D | null;

	readonly leftEye: VNFaceLandmarkRegion2D | null;

	readonly leftEyebrow: VNFaceLandmarkRegion2D | null;

	readonly leftPupil: VNFaceLandmarkRegion2D | null;

	readonly medianLine: VNFaceLandmarkRegion2D | null;

	readonly nose: VNFaceLandmarkRegion2D | null;

	readonly noseCrest: VNFaceLandmarkRegion2D | null;

	readonly outerLips: VNFaceLandmarkRegion2D | null;

	readonly rightEye: VNFaceLandmarkRegion2D | null;

	readonly rightEyebrow: VNFaceLandmarkRegion2D | null;

	readonly rightPupil: VNFaceLandmarkRegion2D | null;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNFaceLandmarks2D.Initializers>);
}

export namespace VNFaceLandmarks2D {
	/** The initializer token objects VNFaceLandmarks2D answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class VNFaceObservation extends VNDetectedObjectObservation {

	/**
	 * @since 12.0
	 * @deprecated 15.0
	 */
	static faceObservationWithRequestRevisionBoundingBoxRollYaw(requestRevision: number, boundingBox: CGRect, roll: number | null, yaw: number | null): VNFaceObservation;

	/**
	 * @since 15.0
	 */
	static faceObservationWithRequestRevisionBoundingBoxRollYawPitch(requestRevision: number, boundingBox: CGRect, roll: number | null, yaw: number | null, pitch: number | null): VNFaceObservation;

	static observationWithBoundingBox(boundingBox: CGRect): VNFaceObservation; // inherited from VNDetectedObjectObservation

	/**
	 * @since 12.0
	 */
	static observationWithRequestRevisionBoundingBox(requestRevision: number, boundingBox: CGRect): VNFaceObservation; // inherited from VNDetectedObjectObservation

	/**
	 * @since 13.0
	 */
	readonly faceCaptureQuality: number | null;

	readonly landmarks: VNFaceLandmarks2D | null;

	/**
	 * @since 15.0
	 */
	readonly pitch: number | null;

	/**
	 * @since 12.0
	 */
	readonly roll: number | null;

	/**
	 * @since 12.0
	 */
	readonly yaw: number | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNFaceObservation.Initializers>);
}

export namespace VNFaceObservation {
	/** The initializer token objects VNFaceObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export interface VNFaceObservationAccepting extends NSObjectProtocol {

	inputFaceObservations: NSArray<VNFaceObservation> | null;
}
export var VNFaceObservationAccepting: {

	prototype: VNFaceObservationAccepting;
};

/**
 * @since 13.0
 */
export class VNFeaturePrintObservation extends VNObservation {

	readonly data: NSData;

	readonly elementCount: number;

	readonly elementType: VNElementType;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNFeaturePrintObservation.Initializers>);

	computeDistanceToFeaturePrintObservationError(outDistance: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, featurePrint: VNFeaturePrintObservation, error?: interop.Reference<NSError>): boolean;
}

export namespace VNFeaturePrintObservation {
	/** The initializer token objects VNFeaturePrintObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class VNGenerateAttentionBasedSaliencyImageRequest extends VNImageBasedRequest {

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNGenerateAttentionBasedSaliencyImageRequest.Initializers>);
}

export namespace VNGenerateAttentionBasedSaliencyImageRequest {
	/** The initializer token objects VNGenerateAttentionBasedSaliencyImageRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 13.0
 */
export var VNGenerateAttentionBasedSaliencyImageRequestRevision1: number;

/**
 * @since 17.0
 */
export var VNGenerateAttentionBasedSaliencyImageRequestRevision2: number;

/**
 * @since 17.0
 */
export class VNGenerateForegroundInstanceMaskRequest extends VNImageBasedRequest {

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNGenerateForegroundInstanceMaskRequest.Initializers>);
}

export namespace VNGenerateForegroundInstanceMaskRequest {
	/** The initializer token objects VNGenerateForegroundInstanceMaskRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 17.0
 */
export var VNGenerateForegroundInstanceMaskRequestRevision1: number;

/**
 * @since 13.0
 */
export class VNGenerateImageFeaturePrintRequest extends VNImageBasedRequest {

	imageCropAndScaleOption: VNImageCropAndScaleOption;

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNGenerateImageFeaturePrintRequest.Initializers>);
}

export namespace VNGenerateImageFeaturePrintRequest {
	/** The initializer token objects VNGenerateImageFeaturePrintRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 13.0
 */
export var VNGenerateImageFeaturePrintRequestRevision1: number;

/**
 * @since 17.0
 */
export var VNGenerateImageFeaturePrintRequestRevision2: number;

/**
 * @since 13.0
 */
export class VNGenerateObjectnessBasedSaliencyImageRequest extends VNImageBasedRequest {

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNGenerateObjectnessBasedSaliencyImageRequest.Initializers>);
}

export namespace VNGenerateObjectnessBasedSaliencyImageRequest {
	/** The initializer token objects VNGenerateObjectnessBasedSaliencyImageRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 13.0
 */
export var VNGenerateObjectnessBasedSaliencyImageRequestRevision1: number;

/**
 * @since 17.0
 */
export var VNGenerateObjectnessBasedSaliencyImageRequestRevision2: number;

/**
 * @since 14.0
 */
export class VNGenerateOpticalFlowRequest extends VNTargetedImageRequest {

	computationAccuracy: VNGenerateOpticalFlowRequestComputationAccuracy;

	/**
	 * @since 16.0
	 */
	keepNetworkOutput: boolean;

	outputPixelFormat: number;

	constructor(o: { targetedCGImage: any; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCGImage: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCIImage: CIImage; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCIImage: CIImage; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageData: NSData; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageData: NSData; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageURL: NSURL; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageURL: NSURL; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(args: interop.Args<{}, VNGenerateOpticalFlowRequest.Initializers>);
}

export namespace VNGenerateOpticalFlowRequest {
	/** The initializer token objects VNGenerateOpticalFlowRequest answers to, for [interop.initializer.args]. */
	type Initializers = { targetedCGImage: any; options: NSDictionary<string, any>; } | { targetedCGImage: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCIImage: CIImage; options: NSDictionary<string, any>; } | { targetedCIImage: CIImage; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; } | { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; } | { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageData: NSData; options: NSDictionary<string, any>; } | { targetedImageData: NSData; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageURL: NSURL; options: NSDictionary<string, any>; } | { targetedImageURL: NSURL; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

export const enum VNGenerateOpticalFlowRequestComputationAccuracy {

	Low = 0,

	Medium = 1,

	High = 2,

	VeryHigh = 3
}

/**
 * @since 14.0
 */
export var VNGenerateOpticalFlowRequestRevision1: number;

/**
 * @since 16.0
 */
export var VNGenerateOpticalFlowRequestRevision2: number;

/**
 * @since 17.0
 */
export class VNGeneratePersonInstanceMaskRequest extends VNImageBasedRequest {

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNGeneratePersonInstanceMaskRequest.Initializers>);
}

export namespace VNGeneratePersonInstanceMaskRequest {
	/** The initializer token objects VNGeneratePersonInstanceMaskRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 17.0
 */
export var VNGeneratePersonInstanceMaskRequestRevision1: number;

/**
 * @since 15.0
 */
export class VNGeneratePersonSegmentationRequest extends VNStatefulRequest {

	outputPixelFormat: number;

	qualityLevel: VNGeneratePersonSegmentationRequestQualityLevel;

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNGeneratePersonSegmentationRequest.Initializers>);

	/**
	 * @since 18.0
	 */
	supportedOutputPixelFormatsAndReturnError(error?: interop.Reference<NSError>): NSArray<number> | null;
}

export namespace VNGeneratePersonSegmentationRequest {
	/** The initializer token objects VNGeneratePersonSegmentationRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

export const enum VNGeneratePersonSegmentationRequestQualityLevel {

	Accurate = 0,

	Balanced = 1,

	Fast = 2
}

/**
 * @since 15.0
 */
export var VNGeneratePersonSegmentationRequestRevision1: number;

/**
 * @since 14.0
 */
export class VNGeometryUtils extends NSObject {

	static boundingCircleForContourError(contour: VNContour, error?: interop.Reference<NSError>): VNCircle | null;

	static boundingCircleForPointsError(points: NSArray<VNPoint> | VNPoint[], error?: interop.Reference<NSError>): VNCircle | null;

	static boundingCircleForSIMDPointsPointCountError(points: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView, pointCount: number, error?: interop.Reference<NSError>): VNCircle | null;

	static calculateAreaForContourOrientedAreaError(area: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, contour: VNContour, orientedArea: boolean, error?: interop.Reference<NSError>): boolean;

	static calculatePerimeterForContourError(perimeter: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, contour: VNContour, error?: interop.Reference<NSError>): boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, VNGeometryUtils.Initializers>);
}

export namespace VNGeometryUtils {
	/** The initializer token objects VNGeometryUtils answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class VNHomographicImageRegistrationRequest extends VNImageRegistrationRequest {

	constructor(o: { targetedCGImage: any; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCGImage: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCIImage: CIImage; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCIImage: CIImage; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageData: NSData; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageData: NSData; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageURL: NSURL; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageURL: NSURL; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(args: interop.Args<{}, VNHomographicImageRegistrationRequest.Initializers>);
}

export namespace VNHomographicImageRegistrationRequest {
	/** The initializer token objects VNHomographicImageRegistrationRequest answers to, for [interop.initializer.args]. */
	type Initializers = { targetedCGImage: any; options: NSDictionary<string, any>; } | { targetedCGImage: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCIImage: CIImage; options: NSDictionary<string, any>; } | { targetedCIImage: CIImage; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; } | { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; } | { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageData: NSData; options: NSDictionary<string, any>; } | { targetedImageData: NSData; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageURL: NSURL; options: NSDictionary<string, any>; } | { targetedImageURL: NSURL; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 12.0
 */
export var VNHomographicImageRegistrationRequestRevision1: number;

/**
 * @since 11.0
 */
export class VNHorizonObservation extends VNObservation {

	readonly angle: number;

	readonly transform: CGAffineTransform;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNHorizonObservation.Initializers>);

	/**
	 * @since 16.0
	 */
	transformForImageWidthHeight(width: number, height: number): CGAffineTransform;
}

export namespace VNHorizonObservation {
	/** The initializer token objects VNHorizonObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class VNHumanBodyPose3DObservation extends VNRecognizedPoints3DObservation {

	readonly availableJointNames: NSArray<string>;

	readonly availableJointsGroupNames: NSArray<string>;

	readonly bodyHeight: number;

	readonly cameraOriginMatrix: simd_float4x4;

	readonly heightEstimation: VNHumanBodyPose3DObservationHeightEstimation;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNHumanBodyPose3DObservation.Initializers>);

	getCameraRelativePositionForJointNameError(modelPositionOut: interop.Pointer | interop.Reference<simd_float4x4> | ArrayBufferLike | ArrayBufferView, jointName: string, error?: interop.Reference<NSError>): boolean;

	parentJointNameForJointName(jointName: string): string | null;

	pointInImageForJointNameError(jointName: string, error?: interop.Reference<NSError>): VNPoint | null;

	recognizedPointForJointNameError(jointName: string, error?: interop.Reference<NSError>): VNHumanBodyRecognizedPoint3D | null;

	recognizedPointsForJointsGroupNameError(jointsGroupName: string, error?: interop.Reference<NSError>): NSDictionary<string, VNHumanBodyRecognizedPoint3D> | null;
}

export namespace VNHumanBodyPose3DObservation {
	/** The initializer token objects VNHumanBodyPose3DObservation answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

export const enum VNHumanBodyPose3DObservationHeightEstimation {

	Reference = 0,

	Measured = 1
}

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointNameCenterHead: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointNameCenterShoulder: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointNameLeftAnkle: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointNameLeftElbow: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointNameLeftHip: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointNameLeftKnee: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointNameLeftShoulder: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointNameLeftWrist: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointNameRightAnkle: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointNameRightElbow: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointNameRightHip: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointNameRightKnee: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointNameRightShoulder: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointNameRightWrist: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointNameRoot: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointNameSpine: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointNameTopHead: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointsGroupNameAll: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointsGroupNameHead: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointsGroupNameLeftArm: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointsGroupNameLeftLeg: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointsGroupNameRightArm: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointsGroupNameRightLeg: string;

/**
 * @since 17.0
 */
export var VNHumanBodyPose3DObservationJointsGroupNameTorso: string;

/**
 * @since 14.0
 */
export class VNHumanBodyPoseObservation extends VNRecognizedPointsObservation {

	readonly availableJointNames: NSArray<string>;

	readonly availableJointsGroupNames: NSArray<string>;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNHumanBodyPoseObservation.Initializers>);

	recognizedPointForJointNameError(jointName: string, error?: interop.Reference<NSError>): VNRecognizedPoint | null;

	recognizedPointsForJointsGroupNameError(jointsGroupName: string, error?: interop.Reference<NSError>): NSDictionary<string, VNRecognizedPoint> | null;
}

export namespace VNHumanBodyPoseObservation {
	/** The initializer token objects VNHumanBodyPoseObservation answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameLeftAnkle: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameLeftEar: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameLeftElbow: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameLeftEye: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameLeftHip: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameLeftKnee: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameLeftShoulder: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameLeftWrist: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameNeck: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameNose: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameRightAnkle: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameRightEar: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameRightElbow: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameRightEye: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameRightHip: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameRightKnee: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameRightShoulder: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameRightWrist: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointNameRoot: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointsGroupNameAll: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointsGroupNameFace: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointsGroupNameLeftArm: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointsGroupNameLeftLeg: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointsGroupNameRightArm: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointsGroupNameRightLeg: string;

/**
 * @since 14.0
 */
export var VNHumanBodyPoseObservationJointsGroupNameTorso: string;

/**
 * @since 17.0
 */
export class VNHumanBodyRecognizedPoint3D extends VNRecognizedPoint3D {

	readonly localPosition: simd_float4x4;

	readonly parentJoint: string;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { position: simd_float4x4; }); // inherited from VNPoint3D

	constructor(args: interop.Args<{}, VNHumanBodyRecognizedPoint3D.Initializers>);
}

export namespace VNHumanBodyRecognizedPoint3D {
	/** The initializer token objects VNHumanBodyRecognizedPoint3D answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { position: simd_float4x4; };
}

/**
 * @since 14.0
 */
export class VNHumanHandPoseObservation extends VNRecognizedPointsObservation {

	readonly availableJointNames: NSArray<string>;

	readonly availableJointsGroupNames: NSArray<string>;

	/**
	 * @since 15.0
	 */
	readonly chirality: VNChirality;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNHumanHandPoseObservation.Initializers>);

	recognizedPointForJointNameError(jointName: string, error?: interop.Reference<NSError>): VNRecognizedPoint | null;

	recognizedPointsForJointsGroupNameError(jointsGroupName: string, error?: interop.Reference<NSError>): NSDictionary<string, VNRecognizedPoint> | null;
}

export namespace VNHumanHandPoseObservation {
	/** The initializer token objects VNHumanHandPoseObservation answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameIndexDIP: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameIndexMCP: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameIndexPIP: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameIndexTip: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameLittleDIP: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameLittleMCP: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameLittlePIP: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameLittleTip: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameMiddleDIP: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameMiddleMCP: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameMiddlePIP: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameMiddleTip: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameRingDIP: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameRingMCP: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameRingPIP: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameRingTip: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameThumbCMC: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameThumbIP: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameThumbMP: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameThumbTip: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointNameWrist: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointsGroupNameAll: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointsGroupNameIndexFinger: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointsGroupNameLittleFinger: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointsGroupNameMiddleFinger: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointsGroupNameRingFinger: string;

/**
 * @since 14.0
 */
export var VNHumanHandPoseObservationJointsGroupNameThumb: string;

/**
 * @since 15.0
 */
export class VNHumanObservation extends VNDetectedObjectObservation {

	static observationWithBoundingBox(boundingBox: CGRect): VNHumanObservation; // inherited from VNDetectedObjectObservation

	/**
	 * @since 12.0
	 */
	static observationWithRequestRevisionBoundingBox(requestRevision: number, boundingBox: CGRect): VNHumanObservation; // inherited from VNDetectedObjectObservation

	/**
	 * @since 15.0
	 */
	readonly upperBodyOnly: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNHumanObservation.Initializers>);
}

export namespace VNHumanObservation {
	/** The initializer token objects VNHumanObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export class VNImageAestheticsScoresObservation extends VNObservation {

	readonly isUtility: boolean;

	readonly overallScore: number;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNImageAestheticsScoresObservation.Initializers>);
}

export namespace VNImageAestheticsScoresObservation {
	/** The initializer token objects VNImageAestheticsScoresObservation answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class VNImageAlignmentObservation extends VNObservation {

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNImageAlignmentObservation.Initializers>);
}

export namespace VNImageAlignmentObservation {
	/** The initializer token objects VNImageAlignmentObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class VNImageBasedRequest extends VNRequest {

	regionOfInterest: CGRect;

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNImageBasedRequest.Initializers>);
}

export namespace VNImageBasedRequest {
	/** The initializer token objects VNImageBasedRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

export const enum VNImageCropAndScaleOption {

	CenterCrop = 0,

	ScaleFit = 1,

	ScaleFill = 2,

	ScaleFitRotate90CCW = 257,

	ScaleFillRotate90CCW = 258
}

/**
 * @since 11.0
 */
export class VNImageHomographicAlignmentObservation extends VNImageAlignmentObservation {

	readonly warpTransform: simd_float3x3;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNImageHomographicAlignmentObservation.Initializers>);
}

export namespace VNImageHomographicAlignmentObservation {
	/** The initializer token objects VNImageHomographicAlignmentObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export var VNImageOptionCIContext: string;

/**
 * @since 11.0
 */
export var VNImageOptionCameraIntrinsics: string;

/**
 * @since 11.0
 */
export var VNImageOptionProperties: string;

/**
 * @since 11.0
 */
export function VNImagePointForFaceLandmarkPoint(faceLandmarkPoint: interop.Reference<number>, faceBoundingBox: CGRect, imageWidth: number, imageHeight: number): CGPoint;

/**
 * @since 11.0
 */
export function VNImagePointForNormalizedPoint(normalizedPoint: CGPoint, imageWidth: number, imageHeight: number): CGPoint;

/**
 * @since 15.0
 */
export function VNImagePointForNormalizedPointUsingRegionOfInterest(normalizedPoint: CGPoint, imageWidth: number, imageHeight: number, roi: CGRect): CGPoint;

/**
 * @since 11.0
 */
export function VNImageRectForNormalizedRect(normalizedRect: CGRect, imageWidth: number, imageHeight: number): CGRect;

/**
 * @since 15.0
 */
export function VNImageRectForNormalizedRectUsingRegionOfInterest(normalizedRect: CGRect, imageWidth: number, imageHeight: number, roi: CGRect): CGRect;

/**
 * @since 11.0
 */
export class VNImageRegistrationRequest extends VNTargetedImageRequest {

	constructor(o: { targetedCGImage: any; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCGImage: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCIImage: CIImage; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCIImage: CIImage; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageData: NSData; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageData: NSData; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageURL: NSURL; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageURL: NSURL; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(args: interop.Args<{}, VNImageRegistrationRequest.Initializers>);
}

export namespace VNImageRegistrationRequest {
	/** The initializer token objects VNImageRegistrationRequest answers to, for [interop.initializer.args]. */
	type Initializers = { targetedCGImage: any; options: NSDictionary<string, any>; } | { targetedCGImage: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCIImage: CIImage; options: NSDictionary<string, any>; } | { targetedCIImage: CIImage; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; } | { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; } | { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageData: NSData; options: NSDictionary<string, any>; } | { targetedImageData: NSData; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageURL: NSURL; options: NSDictionary<string, any>; } | { targetedImageURL: NSURL; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 11.0
 */
export class VNImageRequestHandler extends NSObject {

	constructor(o: { CGImage: any; options: NSDictionary<string, any>; });

	constructor(o: { CGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; });

	constructor(o: { CIImage: CIImage; options: NSDictionary<string, any>; });

	constructor(o: { CIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; });

	/**
	 * @since 17.0
	 */
	constructor(o: { CMSampleBuffer: any; depthData: AVDepthData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; });

	/**
	 * @since 14.0
	 */
	constructor(o: { CMSampleBuffer: any; options: NSDictionary<string, any>; });

	/**
	 * @since 14.0
	 */
	constructor(o: { CMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; });

	/**
	 * @since 17.0
	 */
	constructor(o: { CVPixelBuffer: any; depthData: AVDepthData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; });

	constructor(o: { CVPixelBuffer: any; options: NSDictionary<string, any>; });

	constructor(o: { CVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; });

	constructor(o: { data: NSData; options: NSDictionary<string, any>; });

	constructor(o: { data: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; });

	constructor(o: { URL: NSURL; options: NSDictionary<string, any>; });

	constructor(o: { URL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; });

	constructor(args: interop.Args<{}, VNImageRequestHandler.Initializers>);

	initWithCGImageOptions(image: any, options: NSDictionary<string, any>): this;

	initWithCGImageOrientationOptions(image: any, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>): this;

	initWithCIImageOptions(image: CIImage, options: NSDictionary<string, any>): this;

	initWithCIImageOrientationOptions(image: CIImage, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>): this;

	/**
	 * @since 17.0
	 */
	initWithCMSampleBufferDepthDataOrientationOptions(sampleBuffer: any, depthData: AVDepthData, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>): this;

	/**
	 * @since 14.0
	 */
	initWithCMSampleBufferOptions(sampleBuffer: any, options: NSDictionary<string, any>): this;

	/**
	 * @since 14.0
	 */
	initWithCMSampleBufferOrientationOptions(sampleBuffer: any, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>): this;

	/**
	 * @since 17.0
	 */
	initWithCVPixelBufferDepthDataOrientationOptions(pixelBuffer: any, depthData: AVDepthData, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>): this;

	initWithCVPixelBufferOptions(pixelBuffer: any, options: NSDictionary<string, any>): this;

	initWithCVPixelBufferOrientationOptions(pixelBuffer: any, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>): this;

	initWithDataOptions(imageData: NSData, options: NSDictionary<string, any>): this;

	initWithDataOrientationOptions(imageData: NSData, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>): this;

	initWithURLOptions(imageURL: NSURL, options: NSDictionary<string, any>): this;

	initWithURLOrientationOptions(imageURL: NSURL, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>): this;

	performRequestsError(requests: NSArray<VNRequest> | VNRequest[], error?: interop.Reference<NSError>): boolean;
}

export namespace VNImageRequestHandler {
	/** The initializer token objects VNImageRequestHandler answers to, for [interop.initializer.args]. */
	type Initializers = { CGImage: any; options: NSDictionary<string, any>; } | { CGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { CIImage: CIImage; options: NSDictionary<string, any>; } | { CIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { CMSampleBuffer: any; depthData: AVDepthData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { CMSampleBuffer: any; options: NSDictionary<string, any>; } | { CMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { CVPixelBuffer: any; depthData: AVDepthData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { CVPixelBuffer: any; options: NSDictionary<string, any>; } | { CVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { data: NSData; options: NSDictionary<string, any>; } | { data: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { URL: NSURL; options: NSDictionary<string, any>; } | { URL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; };
}

/**
 * @since 11.0
 */
export class VNImageTranslationAlignmentObservation extends VNImageAlignmentObservation {

	readonly alignmentTransform: CGAffineTransform;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNImageTranslationAlignmentObservation.Initializers>);
}

export namespace VNImageTranslationAlignmentObservation {
	/** The initializer token objects VNImageTranslationAlignmentObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class VNInstanceMaskObservation extends VNObservation {

	readonly allInstances: NSIndexSet;

	readonly instanceMask: any;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNInstanceMaskObservation.Initializers>);

	generateMaskForInstancesError(instances: NSIndexSet, error?: interop.Reference<NSError>): any | null;

	generateMaskedImageOfInstancesFromRequestHandlerCroppedToInstancesExtentError(instances: NSIndexSet, requestHandler: VNImageRequestHandler, cropResult: boolean, error?: interop.Reference<NSError>): any | null;

	generateScaledMaskForImageForInstancesFromRequestHandlerError(instances: NSIndexSet, requestHandler: VNImageRequestHandler, error?: interop.Reference<NSError>): any | null;
}

export namespace VNInstanceMaskObservation {
	/** The initializer token objects VNInstanceMaskObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export function VNNormalizedFaceBoundingBoxPointForLandmarkPoint(faceLandmarkPoint: interop.Reference<number>, faceBoundingBox: CGRect, imageWidth: number, imageHeight: number): CGPoint;

/**
 * @since 11.0
 */
export var VNNormalizedIdentityRect: CGRect;

/**
 * @since 14.0
 */
export function VNNormalizedPointForImagePoint(imagePoint: CGPoint, imageWidth: number, imageHeight: number): CGPoint;

/**
 * @since 15.0
 */
export function VNNormalizedPointForImagePointUsingRegionOfInterest(imagePoint: CGPoint, imageWidth: number, imageHeight: number, roi: CGRect): CGPoint;

/**
 * @since 11.0
 */
export function VNNormalizedRectForImageRect(imageRect: CGRect, imageWidth: number, imageHeight: number): CGRect;

/**
 * @since 15.0
 */
export function VNNormalizedRectForImageRectUsingRegionOfInterest(imageRect: CGRect, imageWidth: number, imageHeight: number, roi: CGRect): CGRect;

/**
 * @since 11.0
 */
export function VNNormalizedRectIsIdentityRect(normalizedRect: CGRect): boolean;

/**
 * @since 11.0
 */
export class VNObservation extends NSObject implements NSCopying, NSSecureCoding, VNRequestRevisionProviding {

	readonly confidence: number;

	/**
	 * @since 14.0
	 */
	readonly timeRange: CMTimeRange;

	readonly uuid: NSUUID;

	readonly requestRevision: number; // inherited from VNRequestRevisionProviding

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNObservation.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace VNObservation {
	/** The initializer token objects VNObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class VNPixelBufferObservation extends VNObservation {

	/**
	 * @since 13.0
	 */
	readonly featureName: string | null;

	readonly pixelBuffer: any;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNPixelBufferObservation.Initializers>);
}

export namespace VNPixelBufferObservation {
	/** The initializer token objects VNPixelBufferObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export class VNPoint extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 14.0
	 * @deprecated 14.0
	 */
	static distanceBetweenPointPoint(point1: VNPoint, point2: VNPoint): number;

	static pointByApplyingVectorToPoint(vector: VNVector, point: VNPoint): VNPoint;

	readonly location: CGPoint;

	readonly x: number;

	readonly y: number;

	static readonly zeroPoint: VNPoint;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { location: CGPoint; });

	constructor(o: { x: number; y: number; });

	constructor(args: interop.Args<{}, VNPoint.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	distanceToPoint(point: VNPoint): number;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithLocation(location: CGPoint): this;

	initWithXY(x: number, y: number): this;
}

export namespace VNPoint {
	/** The initializer token objects VNPoint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { location: CGPoint; } | { x: number; y: number; };
}

/**
 * @since 17.0
 */
export class VNPoint3D extends NSObject implements NSCopying, NSSecureCoding {

	readonly position: simd_float4x4;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { position: simd_float4x4; });

	constructor(args: interop.Args<{}, VNPoint3D.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithPosition(position: simd_float4x4): this;
}

export namespace VNPoint3D {
	/** The initializer token objects VNPoint3D answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { position: simd_float4x4; };
}

export const enum VNPointsClassification {

	Disconnected = 0,

	OpenPath = 1,

	ClosedPath = 2
}

/**
 * @since 13.0
 */
export class VNRecognizeAnimalsRequest extends VNImageBasedRequest {

	/**
	 * @since 13.0
	 * @deprecated 15.0
	 */
	static knownAnimalIdentifiersForRevisionError(requestRevision: number, error?: interop.Reference<NSError>): NSArray<string> | null;

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNRecognizeAnimalsRequest.Initializers>);

	/**
	 * @since 15.0
	 */
	supportedIdentifiersAndReturnError(error?: interop.Reference<NSError>): NSArray<string> | null;
}

export namespace VNRecognizeAnimalsRequest {
	/** The initializer token objects VNRecognizeAnimalsRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 13.0
 */
export var VNRecognizeAnimalsRequestRevision1: number;

/**
 * @since 15.0
 */
export var VNRecognizeAnimalsRequestRevision2: number;

/**
 * @since 13.0
 */
export class VNRecognizeTextRequest extends VNImageBasedRequest implements VNRequestProgressProviding {

	/**
	 * @since 13.0
	 * @deprecated 15.0
	 */
	static supportedRecognitionLanguagesForTextRecognitionLevelRevisionError(recognitionLevel: VNRequestTextRecognitionLevel, requestRevision: number, error?: interop.Reference<NSError>): NSArray<string> | null;

	/**
	 * @since 16.0
	 */
	automaticallyDetectsLanguage: boolean;

	customWords: NSArray<string>;

	minimumTextHeight: number;

	recognitionLanguages: NSArray<string>;

	recognitionLevel: VNRequestTextRecognitionLevel;

	usesLanguageCorrection: boolean;

	readonly indeterminate: boolean; // inherited from VNRequestProgressProviding

	progressHandler: (p1: VNRequest, p2: number, p3: NSError | null) => void; // inherited from VNRequestProgressProviding

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(args: interop.Args<{}, VNRecognizeTextRequest.Initializers>);

	/**
	 * @since 15.0
	 */
	supportedRecognitionLanguagesAndReturnError(error?: interop.Reference<NSError>): NSArray<string> | null;
}

export namespace VNRecognizeTextRequest {
	/** The initializer token objects VNRecognizeTextRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 13.0
 * @deprecated 18.0
 */
export var VNRecognizeTextRequestRevision1: number;

/**
 * @since 14.0
 * @deprecated 18.0
 */
export var VNRecognizeTextRequestRevision2: number;

/**
 * @since 16.0
 */
export var VNRecognizeTextRequestRevision3: number;

/**
 * @since 12.0
 */
export class VNRecognizedObjectObservation extends VNDetectedObjectObservation {

	static observationWithBoundingBox(boundingBox: CGRect): VNRecognizedObjectObservation; // inherited from VNDetectedObjectObservation

	/**
	 * @since 12.0
	 */
	static observationWithRequestRevisionBoundingBox(requestRevision: number, boundingBox: CGRect): VNRecognizedObjectObservation; // inherited from VNDetectedObjectObservation

	readonly labels: NSArray<VNClassificationObservation>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNRecognizedObjectObservation.Initializers>);
}

export namespace VNRecognizedObjectObservation {
	/** The initializer token objects VNRecognizedObjectObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export class VNRecognizedPoint extends VNDetectedPoint {

	readonly identifier: string;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNRecognizedPoint.Initializers>);
}

export namespace VNRecognizedPoint {
	/** The initializer token objects VNRecognizedPoint answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class VNRecognizedPoint3D extends VNPoint3D {

	readonly identifier: string;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { position: simd_float4x4; }); // inherited from VNPoint3D

	constructor(args: interop.Args<{}, VNRecognizedPoint3D.Initializers>);
}

export namespace VNRecognizedPoint3D {
	/** The initializer token objects VNRecognizedPoint3D answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { position: simd_float4x4; };
}

/**
 * @since 14.0
 */
export var VNRecognizedPoint3DGroupKeyAll: string;

/**
 * @since 14.0
 */
export var VNRecognizedPointGroupKeyAll: string;

/**
 * @since 14.0
 */
export class VNRecognizedPoints3DObservation extends VNObservation {

	readonly availableGroupKeys: NSArray<string>;

	readonly availableKeys: NSArray<string>;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNRecognizedPoints3DObservation.Initializers>);

	recognizedPointForKeyError(pointKey: string, error?: interop.Reference<NSError>): VNRecognizedPoint3D | null;

	recognizedPointsForGroupKeyError(groupKey: string, error?: interop.Reference<NSError>): NSDictionary<string, VNRecognizedPoint3D> | null;
}

export namespace VNRecognizedPoints3DObservation {
	/** The initializer token objects VNRecognizedPoints3DObservation answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export class VNRecognizedPointsObservation extends VNObservation {

	readonly availableGroupKeys: NSArray<string>;

	readonly availableKeys: NSArray<string>;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNRecognizedPointsObservation.Initializers>);

	keypointsMultiArrayAndReturnError(error?: interop.Reference<NSError>): MLMultiArray | null;

	recognizedPointForKeyError(pointKey: string, error?: interop.Reference<NSError>): VNRecognizedPoint | null;

	recognizedPointsForGroupKeyError(groupKey: string, error?: interop.Reference<NSError>): NSDictionary<string, VNRecognizedPoint> | null;
}

export namespace VNRecognizedPointsObservation {
	/** The initializer token objects VNRecognizedPointsObservation answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class VNRecognizedText extends NSObject implements NSCopying, NSSecureCoding, VNRequestRevisionProviding {

	readonly confidence: number;

	readonly string: string;

	readonly requestRevision: number; // inherited from VNRequestRevisionProviding

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNRecognizedText.Initializers>);

	boundingBoxForRangeError(range: NSRange, error?: interop.Reference<NSError>): VNRectangleObservation | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace VNRecognizedText {
	/** The initializer token objects VNRecognizedText answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class VNRecognizedTextObservation extends VNRectangleObservation {

	static observationWithBoundingBox(boundingBox: CGRect): VNRecognizedTextObservation; // inherited from VNDetectedObjectObservation

	/**
	 * @since 12.0
	 */
	static observationWithRequestRevisionBoundingBox(requestRevision: number, boundingBox: CGRect): VNRecognizedTextObservation; // inherited from VNDetectedObjectObservation

	/**
	 * @since 13.0
	 * @deprecated 17.0
	 */
	static rectangleObservationWithRequestRevisionTopLeftBottomLeftBottomRightTopRight(requestRevision: number, topLeft: CGPoint, bottomLeft: CGPoint, bottomRight: CGPoint, topRight: CGPoint): VNRecognizedTextObservation; // inherited from VNRectangleObservation

	/**
	 * @since 17.0
	 */
	static rectangleObservationWithRequestRevisionTopLeftTopRightBottomRightBottomLeft(requestRevision: number, topLeft: CGPoint, topRight: CGPoint, bottomRight: CGPoint, bottomLeft: CGPoint): VNRecognizedTextObservation; // inherited from VNRectangleObservation

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNRecognizedTextObservation.Initializers>);

	topCandidates(maxCandidateCount: number): NSArray<VNRecognizedText>;
}

export namespace VNRecognizedTextObservation {
	/** The initializer token objects VNRecognizedTextObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class VNRectangleObservation extends VNDetectedObjectObservation {

	static observationWithBoundingBox(boundingBox: CGRect): VNRectangleObservation; // inherited from VNDetectedObjectObservation

	/**
	 * @since 12.0
	 */
	static observationWithRequestRevisionBoundingBox(requestRevision: number, boundingBox: CGRect): VNRectangleObservation; // inherited from VNDetectedObjectObservation

	/**
	 * @since 13.0
	 * @deprecated 17.0
	 */
	static rectangleObservationWithRequestRevisionTopLeftBottomLeftBottomRightTopRight(requestRevision: number, topLeft: CGPoint, bottomLeft: CGPoint, bottomRight: CGPoint, topRight: CGPoint): VNRectangleObservation;

	/**
	 * @since 17.0
	 */
	static rectangleObservationWithRequestRevisionTopLeftTopRightBottomRightBottomLeft(requestRevision: number, topLeft: CGPoint, topRight: CGPoint, bottomRight: CGPoint, bottomLeft: CGPoint): VNRectangleObservation;

	readonly bottomLeft: CGPoint;

	readonly bottomRight: CGPoint;

	readonly topLeft: CGPoint;

	readonly topRight: CGPoint;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNRectangleObservation.Initializers>);
}

export namespace VNRectangleObservation {
	/** The initializer token objects VNRectangleObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class VNRequest extends NSObject implements NSCopying {

	readonly completionHandler: (p1: VNRequest, p2: NSError | null) => void | null;

	preferBackgroundProcessing: boolean;

	readonly results: NSArray<VNObservation> | null;

	/**
	 * @since 12.0
	 */
	revision: number;

	/**
	 * @since 11.0
	 * @deprecated 17.0
	 */
	usesCPUOnly: boolean;

	/**
	 * @since 12.0
	 */
	static readonly currentRevision: number;

	/**
	 * @since 12.0
	 */
	static readonly defaultRevision: number;

	/**
	 * @since 12.0
	 */
	static readonly supportedRevisions: NSIndexSet;

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	constructor(args: interop.Args<{}, VNRequest.Initializers>);

	/**
	 * @since 13.0
	 */
	cancel(): void;

	computeDeviceForComputeStage(computeStage: string): MLComputeDeviceProtocol | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithCompletionHandler(completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;

	setComputeDeviceForComputeStage(computeDevice: MLComputeDeviceProtocol | null, computeStage: string): void;

	supportedComputeStageDevicesAndReturnError(error?: interop.Reference<NSError>): NSDictionary<string, NSArray<MLComputeDeviceProtocol>> | null;
}

export namespace VNRequest {
	/** The initializer token objects VNRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

export const enum VNRequestFaceLandmarksConstellation {

	ConstellationNotDefined = 0,

	Constellation65Points = 1,

	Constellation76Points = 2
}

/**
 * @since 13.0
 */
export interface VNRequestProgressProviding extends NSObjectProtocol {

	indeterminate: boolean;

	progressHandler: (p1: VNRequest, p2: number, p3: NSError | null) => void;
}
export var VNRequestProgressProviding: {

	prototype: VNRequestProgressProviding;
};

/**
 * @since 12.0
 */
export interface VNRequestRevisionProviding {

	requestRevision: number;
}
export var VNRequestRevisionProviding: {

	prototype: VNRequestRevisionProviding;
};

/**
 * @since 12.0
 */
export var VNRequestRevisionUnspecified: number;

export const enum VNRequestTextRecognitionLevel {

	Accurate = 0,

	Fast = 1
}

export const enum VNRequestTrackingLevel {

	Accurate = 0,

	Fast = 1
}

/**
 * @since 13.0
 */
export class VNSaliencyImageObservation extends VNPixelBufferObservation {

	readonly salientObjects: NSArray<VNRectangleObservation> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNSaliencyImageObservation.Initializers>);
}

export namespace VNSaliencyImageObservation {
	/** The initializer token objects VNSaliencyImageObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class VNSequenceRequestHandler extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, VNSequenceRequestHandler.Initializers>);

	performRequestsOnCGImageError(requests: NSArray<VNRequest> | VNRequest[], image: any, error?: interop.Reference<NSError>): boolean;

	performRequestsOnCGImageOrientationError(requests: NSArray<VNRequest> | VNRequest[], image: any, orientation: CGImagePropertyOrientation, error?: interop.Reference<NSError>): boolean;

	performRequestsOnCIImageError(requests: NSArray<VNRequest> | VNRequest[], image: CIImage, error?: interop.Reference<NSError>): boolean;

	performRequestsOnCIImageOrientationError(requests: NSArray<VNRequest> | VNRequest[], image: CIImage, orientation: CGImagePropertyOrientation, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 14.0
	 */
	performRequestsOnCMSampleBufferError(requests: NSArray<VNRequest> | VNRequest[], sampleBuffer: any, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 14.0
	 */
	performRequestsOnCMSampleBufferOrientationError(requests: NSArray<VNRequest> | VNRequest[], sampleBuffer: any, orientation: CGImagePropertyOrientation, error?: interop.Reference<NSError>): boolean;

	performRequestsOnCVPixelBufferError(requests: NSArray<VNRequest> | VNRequest[], pixelBuffer: any, error?: interop.Reference<NSError>): boolean;

	performRequestsOnCVPixelBufferOrientationError(requests: NSArray<VNRequest> | VNRequest[], pixelBuffer: any, orientation: CGImagePropertyOrientation, error?: interop.Reference<NSError>): boolean;

	performRequestsOnImageDataError(requests: NSArray<VNRequest> | VNRequest[], imageData: NSData, error?: interop.Reference<NSError>): boolean;

	performRequestsOnImageDataOrientationError(requests: NSArray<VNRequest> | VNRequest[], imageData: NSData, orientation: CGImagePropertyOrientation, error?: interop.Reference<NSError>): boolean;

	performRequestsOnImageURLError(requests: NSArray<VNRequest> | VNRequest[], imageURL: NSURL, error?: interop.Reference<NSError>): boolean;

	performRequestsOnImageURLOrientationError(requests: NSArray<VNRequest> | VNRequest[], imageURL: NSURL, orientation: CGImagePropertyOrientation, error?: interop.Reference<NSError>): boolean;
}

export namespace VNSequenceRequestHandler {
	/** The initializer token objects VNSequenceRequestHandler answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class VNStatefulRequest extends VNImageBasedRequest {

	readonly frameAnalysisSpacing: CMTime;

	readonly minimumLatencyFrameCount: number;

	constructor(o: { frameAnalysisSpacing: CMTime; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	constructor(args: interop.Args<{}, VNStatefulRequest.Initializers>);

	initWithFrameAnalysisSpacingCompletionHandler(frameAnalysisSpacing: CMTime, completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;
}

export namespace VNStatefulRequest {
	/** The initializer token objects VNStatefulRequest answers to, for [interop.initializer.args]. */
	type Initializers = { frameAnalysisSpacing: CMTime; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 11.0
 */
export class VNTargetedImageRequest extends VNImageBasedRequest {

	constructor(o: { targetedCGImage: any; options: NSDictionary<string, any>; });

	constructor(o: { targetedCGImage: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	constructor(o: { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; });

	constructor(o: { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	constructor(o: { targetedCIImage: CIImage; options: NSDictionary<string, any>; });

	constructor(o: { targetedCIImage: CIImage; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	constructor(o: { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; });

	constructor(o: { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; });

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; });

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	constructor(o: { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; });

	constructor(o: { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	constructor(o: { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; });

	constructor(o: { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	constructor(o: { targetedImageData: NSData; options: NSDictionary<string, any>; });

	constructor(o: { targetedImageData: NSData; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	constructor(o: { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; });

	constructor(o: { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	constructor(o: { targetedImageURL: NSURL; options: NSDictionary<string, any>; });

	constructor(o: { targetedImageURL: NSURL; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	constructor(o: { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; });

	constructor(o: { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	constructor(args: interop.Args<{}, VNTargetedImageRequest.Initializers>);

	initWithTargetedCGImageOptions(cgImage: any, options: NSDictionary<string, any>): this;

	initWithTargetedCGImageOptionsCompletionHandler(cgImage: any, options: NSDictionary<string, any>, completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;

	initWithTargetedCGImageOrientationOptions(cgImage: any, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>): this;

	initWithTargetedCGImageOrientationOptionsCompletionHandler(cgImage: any, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>, completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;

	initWithTargetedCIImageOptions(ciImage: CIImage, options: NSDictionary<string, any>): this;

	initWithTargetedCIImageOptionsCompletionHandler(ciImage: CIImage, options: NSDictionary<string, any>, completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;

	initWithTargetedCIImageOrientationOptions(ciImage: CIImage, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>): this;

	initWithTargetedCIImageOrientationOptionsCompletionHandler(ciImage: CIImage, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>, completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;

	/**
	 * @since 14.0
	 */
	initWithTargetedCMSampleBufferOptions(sampleBuffer: any, options: NSDictionary<string, any>): this;

	/**
	 * @since 14.0
	 */
	initWithTargetedCMSampleBufferOptionsCompletionHandler(sampleBuffer: any, options: NSDictionary<string, any>, completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;

	/**
	 * @since 14.0
	 */
	initWithTargetedCMSampleBufferOrientationOptions(sampleBuffer: any, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>): this;

	/**
	 * @since 14.0
	 */
	initWithTargetedCMSampleBufferOrientationOptionsCompletionHandler(sampleBuffer: any, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>, completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;

	initWithTargetedCVPixelBufferOptions(pixelBuffer: any, options: NSDictionary<string, any>): this;

	initWithTargetedCVPixelBufferOptionsCompletionHandler(pixelBuffer: any, options: NSDictionary<string, any>, completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;

	initWithTargetedCVPixelBufferOrientationOptions(pixelBuffer: any, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>): this;

	initWithTargetedCVPixelBufferOrientationOptionsCompletionHandler(pixelBuffer: any, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>, completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;

	initWithTargetedImageDataOptions(imageData: NSData, options: NSDictionary<string, any>): this;

	initWithTargetedImageDataOptionsCompletionHandler(imageData: NSData, options: NSDictionary<string, any>, completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;

	initWithTargetedImageDataOrientationOptions(imageData: NSData, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>): this;

	initWithTargetedImageDataOrientationOptionsCompletionHandler(imageData: NSData, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>, completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;

	initWithTargetedImageURLOptions(imageURL: NSURL, options: NSDictionary<string, any>): this;

	initWithTargetedImageURLOptionsCompletionHandler(imageURL: NSURL, options: NSDictionary<string, any>, completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;

	initWithTargetedImageURLOrientationOptions(imageURL: NSURL, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>): this;

	initWithTargetedImageURLOrientationOptionsCompletionHandler(imageURL: NSURL, orientation: CGImagePropertyOrientation, options: NSDictionary<string, any>, completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;
}

export namespace VNTargetedImageRequest {
	/** The initializer token objects VNTargetedImageRequest answers to, for [interop.initializer.args]. */
	type Initializers = { targetedCGImage: any; options: NSDictionary<string, any>; } | { targetedCGImage: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCIImage: CIImage; options: NSDictionary<string, any>; } | { targetedCIImage: CIImage; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; } | { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; } | { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageData: NSData; options: NSDictionary<string, any>; } | { targetedImageData: NSData; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageURL: NSURL; options: NSDictionary<string, any>; } | { targetedImageURL: NSURL; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 11.0
 */
export class VNTextObservation extends VNRectangleObservation {

	static observationWithBoundingBox(boundingBox: CGRect): VNTextObservation; // inherited from VNDetectedObjectObservation

	/**
	 * @since 12.0
	 */
	static observationWithRequestRevisionBoundingBox(requestRevision: number, boundingBox: CGRect): VNTextObservation; // inherited from VNDetectedObjectObservation

	/**
	 * @since 13.0
	 * @deprecated 17.0
	 */
	static rectangleObservationWithRequestRevisionTopLeftBottomLeftBottomRightTopRight(requestRevision: number, topLeft: CGPoint, bottomLeft: CGPoint, bottomRight: CGPoint, topRight: CGPoint): VNTextObservation; // inherited from VNRectangleObservation

	/**
	 * @since 17.0
	 */
	static rectangleObservationWithRequestRevisionTopLeftTopRightBottomRightBottomLeft(requestRevision: number, topLeft: CGPoint, topRight: CGPoint, bottomRight: CGPoint, bottomLeft: CGPoint): VNTextObservation; // inherited from VNRectangleObservation

	readonly characterBoxes: NSArray<VNRectangleObservation> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNTextObservation.Initializers>);
}

export namespace VNTextObservation {
	/** The initializer token objects VNTextObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 17.0
 */
export class VNTrackHomographicImageRegistrationRequest extends VNStatefulRequest {

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(o: { frameAnalysisSpacing: CMTime; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNStatefulRequest

	constructor(args: interop.Args<{}, VNTrackHomographicImageRegistrationRequest.Initializers>);
}

export namespace VNTrackHomographicImageRegistrationRequest {
	/** The initializer token objects VNTrackHomographicImageRegistrationRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { frameAnalysisSpacing: CMTime; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 17.0
 */
export var VNTrackHomographicImageRegistrationRequestRevision1: number;

/**
 * @since 11.0
 */
export class VNTrackObjectRequest extends VNTrackingRequest {

	constructor(o: { detectedObjectObservation: VNDetectedObjectObservation; });

	constructor(o: { detectedObjectObservation: VNDetectedObjectObservation; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	constructor(args: interop.Args<{}, VNTrackObjectRequest.Initializers>);

	initWithDetectedObjectObservation(observation: VNDetectedObjectObservation): this;

	initWithDetectedObjectObservationCompletionHandler(observation: VNDetectedObjectObservation, completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;
}

export namespace VNTrackObjectRequest {
	/** The initializer token objects VNTrackObjectRequest answers to, for [interop.initializer.args]. */
	type Initializers = { detectedObjectObservation: VNDetectedObjectObservation; } | { detectedObjectObservation: VNDetectedObjectObservation; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 12.0
 */
export var VNTrackObjectRequestRevision1: number;

/**
 * @since 13.0
 */
export var VNTrackObjectRequestRevision2: number;

/**
 * @since 17.0
 */
export class VNTrackOpticalFlowRequest extends VNStatefulRequest {

	computationAccuracy: VNTrackOpticalFlowRequestComputationAccuracy;

	keepNetworkOutput: boolean;

	outputPixelFormat: number;

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(o: { frameAnalysisSpacing: CMTime; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNStatefulRequest

	constructor(args: interop.Args<{}, VNTrackOpticalFlowRequest.Initializers>);
}

export namespace VNTrackOpticalFlowRequest {
	/** The initializer token objects VNTrackOpticalFlowRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { frameAnalysisSpacing: CMTime; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

export const enum VNTrackOpticalFlowRequestComputationAccuracy {

	Low = 0,

	Medium = 1,

	High = 2,

	VeryHigh = 3
}

/**
 * @since 17.0
 */
export var VNTrackOpticalFlowRequestRevision1: number;

/**
 * @since 11.0
 */
export class VNTrackRectangleRequest extends VNTrackingRequest {

	constructor(o: { rectangleObservation: VNRectangleObservation; });

	constructor(o: { rectangleObservation: VNRectangleObservation; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; });

	constructor(args: interop.Args<{}, VNTrackRectangleRequest.Initializers>);

	initWithRectangleObservation(observation: VNRectangleObservation): this;

	initWithRectangleObservationCompletionHandler(observation: VNRectangleObservation, completionHandler: (p1: VNRequest, p2: NSError | null) => void | null): this;
}

export namespace VNTrackRectangleRequest {
	/** The initializer token objects VNTrackRectangleRequest answers to, for [interop.initializer.args]. */
	type Initializers = { rectangleObservation: VNRectangleObservation; } | { rectangleObservation: VNRectangleObservation; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 12.0
 */
export var VNTrackRectangleRequestRevision1: number;

/**
 * @since 17.0
 */
export class VNTrackTranslationalImageRegistrationRequest extends VNStatefulRequest {

	constructor(); // inherited from NSObject

	constructor(o: { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNRequest

	constructor(o: { frameAnalysisSpacing: CMTime; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNStatefulRequest

	constructor(args: interop.Args<{}, VNTrackTranslationalImageRegistrationRequest.Initializers>);
}

export namespace VNTrackTranslationalImageRegistrationRequest {
	/** The initializer token objects VNTrackTranslationalImageRegistrationRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { frameAnalysisSpacing: CMTime; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 17.0
 */
export var VNTrackTranslationalImageRegistrationRequestRevision1: number;

/**
 * @since 11.0
 */
export class VNTrackingRequest extends VNImageBasedRequest {

	inputObservation: VNDetectedObjectObservation;

	lastFrame: boolean;

	trackingLevel: VNRequestTrackingLevel;

	/**
	 * @since 17.0
	 */
	supportedNumberOfTrackersAndReturnError(error?: interop.Reference<NSError>): number;
}

export namespace VNTrackingRequest {
	/** The initializer token objects VNTrackingRequest answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export class VNTrajectoryObservation extends VNObservation {

	readonly detectedPoints: NSArray<VNPoint>;

	readonly equationCoefficients: interop.Reference<number>;

	/**
	 * @since 15.0
	 */
	readonly movingAverageRadius: number;

	readonly projectedPoints: NSArray<VNPoint>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, VNTrajectoryObservation.Initializers>);
}

export namespace VNTrajectoryObservation {
	/** The initializer token objects VNTrajectoryObservation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class VNTranslationalImageRegistrationRequest extends VNImageRegistrationRequest {

	constructor(o: { targetedCGImage: any; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCGImage: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCIImage: CIImage; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCIImage: CIImage; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	/**
	 * @since 14.0
	 */
	constructor(o: { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageData: NSData; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageData: NSData; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageURL: NSURL; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageURL: NSURL; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; }); // inherited from VNTargetedImageRequest

	constructor(o: { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; }); // inherited from VNTargetedImageRequest

	constructor(args: interop.Args<{}, VNTranslationalImageRegistrationRequest.Initializers>);
}

export namespace VNTranslationalImageRegistrationRequest {
	/** The initializer token objects VNTranslationalImageRegistrationRequest answers to, for [interop.initializer.args]. */
	type Initializers = { targetedCGImage: any; options: NSDictionary<string, any>; } | { targetedCGImage: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCGImage: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCIImage: CIImage; options: NSDictionary<string, any>; } | { targetedCIImage: CIImage; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCIImage: CIImage; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; } | { targetedCMSampleBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCMSampleBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; } | { targetedCVPixelBuffer: any; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedCVPixelBuffer: any; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageData: NSData; options: NSDictionary<string, any>; } | { targetedImageData: NSData; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedImageData: NSData; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageURL: NSURL; options: NSDictionary<string, any>; } | { targetedImageURL: NSURL; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; } | { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; } | { targetedImageURL: NSURL; orientation: CGImagePropertyOrientation; options: NSDictionary<string, any>; completionHandler: (p1: VNRequest, p2: NSError | null) => void | null; };
}

/**
 * @since 12.0
 */
export var VNTranslationalImageRegistrationRequestRevision1: number;

/**
 * @since 14.0
 */
export class VNVector extends NSObject implements NSCopying, NSSecureCoding {

	static dotProductOfVectorVector(v1: VNVector, v2: VNVector): number;

	static unitVectorForVector(vector: VNVector): VNVector;

	static vectorByAddingVectorToVector(v1: VNVector, v2: VNVector): VNVector;

	static vectorByMultiplyingVectorByScalar(vector: VNVector, scalar: number): VNVector;

	static vectorBySubtractingVectorFromVector(v1: VNVector, v2: VNVector): VNVector;

	readonly length: number;

	readonly r: number;

	readonly squaredLength: number;

	readonly theta: number;

	readonly x: number;

	readonly y: number;

	static readonly zeroVector: VNVector;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { r: number; theta: number; });

	constructor(o: { vectorHead: VNPoint; tail: VNPoint; });

	constructor(o: { XComponent: number; yComponent: number; });

	constructor(args: interop.Args<{}, VNVector.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithRTheta(r: number, theta: number): this;

	initWithVectorHeadTail(head: VNPoint, tail: VNPoint): this;

	initWithXComponentYComponent(x: number, y: number): this;
}

export namespace VNVector {
	/** The initializer token objects VNVector answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { r: number; theta: number; } | { vectorHead: VNPoint; tail: VNPoint; } | { XComponent: number; yComponent: number; };
}

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNVideoProcessingOptionFrameCadence: string;

/**
 * @since 14.0
 * @deprecated 14.0
 */
export var VNVideoProcessingOptionTimeInterval: string;

/**
 * @since 14.0
 */
export class VNVideoProcessor extends NSObject {

	constructor(o: { URL: NSURL; });

	constructor(args: interop.Args<{}, VNVideoProcessor.Initializers>);

	addRequestProcessingOptionsError(request: VNRequest, processingOptions: VNVideoProcessorRequestProcessingOptions, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 14.0
	 * @deprecated 14.0
	 */
	addRequestWithProcessingOptionsError(request: VNRequest, processingOptions: NSDictionary<string, any>, error?: interop.Reference<NSError>): boolean;

	analyzeTimeRangeError(timeRange: CMTimeRange, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 14.0
	 * @deprecated 14.0
	 */
	analyzeWithTimeRangeError(timeRange: CMTimeRange, error?: interop.Reference<NSError>): boolean;

	cancel(): void;

	initWithURL(videoURL: NSURL): this;

	removeRequestError(request: VNRequest, error?: interop.Reference<NSError>): boolean;
}

export namespace VNVideoProcessor {
	/** The initializer token objects VNVideoProcessor answers to, for [interop.initializer.args]. */
	type Initializers = { URL: NSURL; };
}

/**
 * @since 14.0
 */
export class VNVideoProcessorCadence extends NSObject implements NSCopying {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, VNVideoProcessorCadence.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace VNVideoProcessorCadence {
	/** The initializer token objects VNVideoProcessorCadence answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class VNVideoProcessorFrameRateCadence extends VNVideoProcessorCadence {

	readonly frameRate: number;

	constructor(o: { frameRate: number; });

	constructor(args: interop.Args<{}, VNVideoProcessorFrameRateCadence.Initializers>);

	initWithFrameRate(frameRate: number): this;
}

export namespace VNVideoProcessorFrameRateCadence {
	/** The initializer token objects VNVideoProcessorFrameRateCadence answers to, for [interop.initializer.args]. */
	type Initializers = { frameRate: number; };
}

/**
 * @since 14.0
 */
export class VNVideoProcessorRequestProcessingOptions extends NSObject implements NSCopying {

	cadence: VNVideoProcessorCadence | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, VNVideoProcessorRequestProcessingOptions.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace VNVideoProcessorRequestProcessingOptions {
	/** The initializer token objects VNVideoProcessorRequestProcessingOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class VNVideoProcessorTimeIntervalCadence extends VNVideoProcessorCadence {

	readonly timeInterval: number;

	constructor(o: { timeInterval: number; });

	constructor(args: interop.Args<{}, VNVideoProcessorTimeIntervalCadence.Initializers>);

	initWithTimeInterval(timeInterval: number): this;
}

export namespace VNVideoProcessorTimeIntervalCadence {
	/** The initializer token objects VNVideoProcessorTimeIntervalCadence answers to, for [interop.initializer.args]. */
	type Initializers = { timeInterval: number; };
}

/**
 * @since 11.0
 */
export var VNVisionVersionNumber: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/Vision": typeof import("ns:native/ios/Vision");
	}
}

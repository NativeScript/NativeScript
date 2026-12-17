/// <reference path="./ns!AVFoundation.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ImageIO.d.ts" />
/// <reference path="./ns!Metal.d.ts" />
/// <reference path="./ns!ModelIO.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!QuartzCore.d.ts" />
/// <reference path="./ns!SceneKit.d.ts" />
/// <reference path="./ns!SpriteKit.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!Vision.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!_LocationEssentials.d.ts" />
/// <reference path="./ns!simd.d.ts" />
declare module "ns:native/ios/ARKit" {
import type * as interop from "ns:interop";
import { AVCaptureColorSpace, AVCaptureDevice, AVCaptureDevicePosition, AVCapturePhotoSettings, AVDepthData, AVMetadataObject } from "ns:native/ios/AVFoundation";
import { CGAffineTransform, CGPoint, CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSBundle, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSSecureCoding, NSSet, NSURL, NSUUID } from "ns:native/ios/Foundation";
import { CGImagePropertyOrientation } from "ns:native/ios/ImageIO";
import { MTLBuffer, MTLCommandBuffer, MTLDevice, MTLTexture, MTLVertexFormat } from "ns:native/ios/Metal";
import { MDLMesh } from "ns:native/ios/ModelIO";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { CALayer } from "ns:native/ios/QuartzCore";
import { SCNDebugOptions, SCNGeometry, SCNGeometryElement, SCNGeometrySource, SCNNode, SCNSceneRenderer, SCNSceneRendererDelegate, SCNView } from "ns:native/ios/SceneKit";
import { SKNode, SKView, SKViewDelegate } from "ns:native/ios/SpriteKit";
import { UIImage, UIInterfaceOrientation, UITraitCollection, UIView } from "ns:native/ios/UIKit";
import { CLLocationCoordinate2D } from "ns:native/ios/_LocationEssentials";
import { simd_float3x3, simd_float4x4 } from "ns:native/ios/simd";
export * from "ns:native/ios/AVFoundation";
export * from "ns:native/ios/SceneKit";
export * from "ns:native/ios/SpriteKit";
export * from "ns:native/ios/Vision";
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

export const enum ARAltitudeSource {

	Unknown = 0,

	Coarse = 1,

	Precise = 2,

	UserDefined = 3
}

/**
 * @since 11.0
 */
export class ARAnchor extends NSObject implements ARAnchorCopying, NSSecureCoding {

	readonly identifier: NSUUID;

	/**
	 * @since 12.0
	 */
	readonly name: string | null;

	/**
	 * @since 13.0
	 */
	readonly sessionIdentifier: NSUUID | null;

	readonly transform: simd_float4x4;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { anchor: ARAnchor; }); // inherited from ARAnchorCopying

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 12.0
	 */
	constructor(o: { name: string; transform: simd_float4x4; });

	constructor(o: { transform: simd_float4x4; });

	constructor(args: interop.Args<{}, ARAnchor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithAnchor(anchor: ARAnchor): this;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 12.0
	 */
	initWithNameTransform(name: string, transform: simd_float4x4): this;

	initWithTransform(transform: simd_float4x4): this;
}

export namespace ARAnchor {
	/** The initializer token objects ARAnchor answers to, for [interop.initializer.args]. */
	type Initializers = { anchor: ARAnchor; } | { coder: NSCoder; } | { name: string; transform: simd_float4x4; } | { transform: simd_float4x4; };
}

/**
 * @since 12.0
 */
export interface ARAnchorCopying extends NSCopying {

	initWithAnchor?(anchor: ARAnchor): ARAnchorCopying;
}
export var ARAnchorCopying: {

	prototype: ARAnchorCopying;
};

/**
 * @since 14.3
 */
export class ARAppClipCodeAnchor extends ARAnchor implements ARTrackable {

	readonly radius: number;

	readonly url: NSURL | null;

	readonly urlDecodingState: ARAppClipCodeURLDecodingState;

	readonly isTracked: boolean; // inherited from ARTrackable

	constructor(o: { anchor: ARAnchor; }); // inherited from ARAnchorCopying

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARAppClipCodeAnchor.Initializers>);
}

export namespace ARAppClipCodeAnchor {
	/** The initializer token objects ARAppClipCodeAnchor answers to, for [interop.initializer.args]. */
	type Initializers = { anchor: ARAnchor; } | { coder: NSCoder; };
}

export const enum ARAppClipCodeURLDecodingState {

	Decoding = 0,

	Failed = 1,

	Decoded = 2
}

/**
 * @since 11.0
 */
export var ARBlendShapeLocationBrowDownLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationBrowDownRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationBrowInnerUp: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationBrowOuterUpLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationBrowOuterUpRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationCheekPuff: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationCheekSquintLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationCheekSquintRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationEyeBlinkLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationEyeBlinkRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationEyeLookDownLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationEyeLookDownRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationEyeLookInLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationEyeLookInRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationEyeLookOutLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationEyeLookOutRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationEyeLookUpLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationEyeLookUpRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationEyeSquintLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationEyeSquintRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationEyeWideLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationEyeWideRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationJawForward: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationJawLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationJawOpen: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationJawRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthClose: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthDimpleLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthDimpleRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthFrownLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthFrownRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthFunnel: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthLowerDownLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthLowerDownRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthPressLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthPressRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthPucker: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthRollLower: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthRollUpper: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthShrugLower: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthShrugUpper: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthSmileLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthSmileRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthStretchLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthStretchRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthUpperUpLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationMouthUpperUpRight: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationNoseSneerLeft: string;

/**
 * @since 11.0
 */
export var ARBlendShapeLocationNoseSneerRight: string;

/**
 * @since 12.0
 */
export var ARBlendShapeLocationTongueOut: string;

/**
 * @since 13.0
 */
export class ARBody2D extends NSObject {

	readonly skeleton: ARSkeleton2D;
}

export namespace ARBody2D {
	/** The initializer token objects ARBody2D answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class ARBodyAnchor extends ARAnchor implements ARTrackable {

	readonly estimatedScaleFactor: number;

	readonly skeleton: ARSkeleton3D;

	readonly isTracked: boolean; // inherited from ARTrackable

	constructor(o: { anchor: ARAnchor; }); // inherited from ARAnchorCopying

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARBodyAnchor.Initializers>);
}

export namespace ARBodyAnchor {
	/** The initializer token objects ARBodyAnchor answers to, for [interop.initializer.args]. */
	type Initializers = { anchor: ARAnchor; } | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class ARBodyTrackingConfiguration extends ARConfiguration {

	/**
	 * @since 14.3
	 */
	appClipCodeTrackingEnabled: boolean;

	autoFocusEnabled: boolean;

	automaticImageScaleEstimationEnabled: boolean;

	automaticSkeletonScaleEstimationEnabled: boolean;

	detectionImages: NSSet<ARReferenceImage>;

	environmentTexturing: AREnvironmentTexturing;

	initialWorldMap: ARWorldMap | null;

	maximumNumberOfTrackedImages: number;

	planeDetection: ARPlaneDetection;

	wantsHDREnvironmentTextures: boolean;

	/**
	 * @since 14.3
	 */
	static readonly supportsAppClipCodeTracking: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ARBodyTrackingConfiguration.Initializers>);
}

export namespace ARBodyTrackingConfiguration {
	/** The initializer token objects ARBodyTrackingConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class ARCamera extends NSObject implements NSCopying {

	readonly eulerAngles: interop.Reference<number>;

	/**
	 * @since 13.0
	 */
	readonly exposureDuration: number;

	/**
	 * @since 13.0
	 */
	readonly exposureOffset: number;

	readonly imageResolution: CGSize;

	readonly intrinsics: simd_float3x3;

	readonly projectionMatrix: simd_float4x4;

	readonly trackingState: ARTrackingState;

	readonly trackingStateReason: ARTrackingStateReason;

	readonly transform: simd_float4x4;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	projectPointOrientationViewportSize(point: interop.Reference<number>, orientation: UIInterfaceOrientation, viewportSize: CGSize): CGPoint;

	/**
	 * @since 27.0
	 */
	projectPointViewRotationAngleViewportSize(point: interop.Reference<number>, viewRotationAngle: number, viewportSize: CGSize): CGPoint;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	projectionMatrixForOrientationViewportSizeZNearZFar(orientation: UIInterfaceOrientation, viewportSize: CGSize, zNear: number, zFar: number): simd_float4x4;

	/**
	 * @since 27.0
	 */
	projectionMatrixForViewRotationAngleViewportSizeZNearZFar(viewRotationAngle: number, viewportSize: CGSize, zNear: number, zFar: number): simd_float4x4;

	/**
	 * @since 12.0
	 * @deprecated 27.0
	 */
	unprojectPointOntoPlaneWithTransformOrientationViewportSize(point: CGPoint, planeTransform: simd_float4x4, orientation: UIInterfaceOrientation, viewportSize: CGSize): interop.Reference<number>;

	/**
	 * @since 27.0
	 */
	unprojectPointOntoPlaneWithTransformViewRotationAngleViewportSize(point: CGPoint, planeTransform: simd_float4x4, viewRotationAngle: number, viewportSize: CGSize): interop.Reference<number>;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	viewMatrixForOrientation(orientation: UIInterfaceOrientation): simd_float4x4;

	/**
	 * @since 27.0
	 */
	viewMatrixForViewRotationAngle(viewRotationAngle: number): simd_float4x4;
}

export namespace ARCamera {
	/** The initializer token objects ARCamera answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum ARCoachingGoal {

	Tracking = 0,

	HorizontalPlane = 1,

	VerticalPlane = 2,

	AnyPlane = 3,

	GeoTracking = 4
}

/**
 * @since 13.0
 */
export class ARCoachingOverlayView extends UIView {

	static appearance(): ARCoachingOverlayView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): ARCoachingOverlayView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): ARCoachingOverlayView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): ARCoachingOverlayView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): ARCoachingOverlayView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): ARCoachingOverlayView; // inherited from UIAppearance

	activatesAutomatically: boolean;

	delegate: ARCoachingOverlayViewDelegate | null;

	goal: ARCoachingGoal;

	readonly isActive: boolean;

	session: ARSession | null;

	sessionProvider: NSObject & ARSessionProviding | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, ARCoachingOverlayView.Initializers>);

	setActiveAnimated(active: boolean, animated: boolean): void;
}

export namespace ARCoachingOverlayView {
	/** The initializer token objects ARCoachingOverlayView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 13.0
 */
export interface ARCoachingOverlayViewDelegate extends NSObjectProtocol {

	coachingOverlayViewDidDeactivate?(coachingOverlayView: ARCoachingOverlayView): void;

	coachingOverlayViewDidRequestSessionReset?(coachingOverlayView: ARCoachingOverlayView): void;

	coachingOverlayViewWillActivate?(coachingOverlayView: ARCoachingOverlayView): void;
}
export var ARCoachingOverlayViewDelegate: {

	prototype: ARCoachingOverlayViewDelegate;
};

/**
 * @since 13.0
 */
export class ARCollaborationData extends NSObject implements NSSecureCoding {

	readonly priority: ARCollaborationDataPriority;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARCollaborationData.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ARCollaborationData {
	/** The initializer token objects ARCollaborationData answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

export const enum ARCollaborationDataPriority {

	Critical = 0,

	Optional = 1
}

/**
 * @since 14.0
 */
export const enum ARConfidenceLevel {

	Low = 0,

	Medium = 1,

	High = 2
}

/**
 * @since 11.0
 */
export class ARConfiguration extends NSObject implements NSCopying {

	/**
	 * @since 13.0
	 */
	static supportsFrameSemantics(frameSemantics: ARFrameSemantics): boolean;

	/**
	 * @since 13.0
	 */
	frameSemantics: ARFrameSemantics;

	lightEstimationEnabled: boolean;

	providesAudioData: boolean;

	/**
	 * @since 11.3
	 */
	videoFormat: ARVideoFormat;

	/**
	 * @since 16.0
	 */
	videoHDRAllowed: boolean;

	worldAlignment: ARWorldAlignment;

	/**
	 * @since 16.0
	 */
	static readonly configurableCaptureDeviceForPrimaryCamera: AVCaptureDevice | null;

	static readonly isSupported: boolean;

	/**
	 * @since 16.0
	 */
	static readonly recommendedVideoFormatFor4KResolution: ARVideoFormat | null;

	/**
	 * @since 16.0
	 */
	static readonly recommendedVideoFormatForHighResolutionFrameCapturing: ARVideoFormat | null;

	/**
	 * @since 11.3
	 */
	static readonly supportedVideoFormats: NSArray<ARVideoFormat>;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace ARConfiguration {
	/** The initializer token objects ARConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export class ARDepthData extends NSObject {

	readonly confidenceMap: any | null;

	readonly depthMap: any;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ARDepthData.Initializers>);
}

export namespace ARDepthData {
	/** The initializer token objects ARDepthData answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class ARDirectionalLightEstimate extends ARLightEstimate {

	readonly primaryLightDirection: interop.Reference<number>;

	readonly primaryLightIntensity: number;

	readonly sphericalHarmonicsCoefficients: NSData;
}

export namespace ARDirectionalLightEstimate {
	/** The initializer token objects ARDirectionalLightEstimate answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 12.0
 */
export class AREnvironmentProbeAnchor extends ARAnchor {

	readonly environmentTexture: MTLTexture | null;

	readonly extent: interop.Reference<number>;

	constructor(o: { anchor: ARAnchor; }); // inherited from ARAnchorCopying

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 12.0
	 */
	constructor(o: { name: string; transform: simd_float4x4; }); // inherited from ARAnchor

	constructor(o: { name: string; transform: simd_float4x4; extent: interop.Reference<number>; });

	constructor(o: { transform: simd_float4x4; }); // inherited from ARAnchor

	constructor(o: { transform: simd_float4x4; extent: interop.Reference<number>; });

	constructor(args: interop.Args<{}, AREnvironmentProbeAnchor.Initializers>);

	initWithNameTransformExtent(name: string, transform: simd_float4x4, extent: interop.Reference<number>): this;

	initWithTransformExtent(transform: simd_float4x4, extent: interop.Reference<number>): this;
}

export namespace AREnvironmentProbeAnchor {
	/** The initializer token objects AREnvironmentProbeAnchor answers to, for [interop.initializer.args]. */
	type Initializers = { anchor: ARAnchor; } | { coder: NSCoder; } | { name: string; transform: simd_float4x4; } | { name: string; transform: simd_float4x4; extent: interop.Reference<number>; } | { transform: simd_float4x4; } | { transform: simd_float4x4; extent: interop.Reference<number>; };
}

export const enum AREnvironmentTexturing {

	None = 0,

	Manual = 1,

	Automatic = 2
}

export const enum ARErrorCode {

	UnsupportedConfiguration = 100,

	SensorUnavailable = 101,

	SensorFailed = 102,

	CameraUnauthorized = 103,

	MicrophoneUnauthorized = 104,

	LocationUnauthorized = 105,

	HighResolutionFrameCaptureInProgress = 106,

	HighResolutionFrameCaptureFailed = 107,

	WorldTrackingFailed = 200,

	GeoTrackingNotAvailableAtLocation = 201,

	GeoTrackingFailed = 202,

	InvalidReferenceImage = 300,

	InvalidReferenceObject = 301,

	InvalidWorldMap = 302,

	InvalidConfiguration = 303,

	InvalidCollaborationData = 304,

	InsufficientFeatures = 400,

	ObjectMergeFailed = 401,

	FileIOFailed = 500,

	RequestFailed = 501
}

/**
 * @since 11.0
 */
export var ARErrorDomain: string;

/**
 * @since 11.0
 */
export class ARFaceAnchor extends ARAnchor implements ARTrackable {

	readonly blendShapes: NSDictionary<string, number>;

	readonly geometry: ARFaceGeometry;

	/**
	 * @since 12.0
	 */
	readonly leftEyeTransform: simd_float4x4;

	/**
	 * @since 12.0
	 */
	readonly lookAtPoint: interop.Reference<number>;

	/**
	 * @since 12.0
	 */
	readonly rightEyeTransform: simd_float4x4;

	readonly isTracked: boolean; // inherited from ARTrackable

	constructor(o: { anchor: ARAnchor; }); // inherited from ARAnchorCopying

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARFaceAnchor.Initializers>);
}

export namespace ARFaceAnchor {
	/** The initializer token objects ARFaceAnchor answers to, for [interop.initializer.args]. */
	type Initializers = { anchor: ARAnchor; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class ARFaceGeometry extends NSObject implements NSCopying, NSSecureCoding {

	readonly textureCoordinateCount: number;

	readonly textureCoordinates: interop.Pointer | interop.Reference<interop.Reference<number>> | null;

	readonly triangleCount: number;

	readonly triangleIndices: interop.Pointer | interop.Reference<number> | null;

	readonly vertexCount: number;

	readonly vertices: interop.Pointer | interop.Reference<interop.Reference<number>> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { blendShapes: NSDictionary<string, number>; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARFaceGeometry.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithBlendShapes(blendShapes: NSDictionary<string, number>): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace ARFaceGeometry {
	/** The initializer token objects ARFaceGeometry answers to, for [interop.initializer.args]. */
	type Initializers = { blendShapes: NSDictionary<string, number>; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class ARFaceTrackingConfiguration extends ARConfiguration {

	/**
	 * @since 27.0
	 */
	environmentTexturingEnabled: boolean;

	/**
	 * @since 13.0
	 */
	maximumNumberOfTrackedFaces: number;

	/**
	 * @since 13.0
	 */
	worldTrackingEnabled: boolean;

	/**
	 * @since 13.0
	 */
	static readonly supportedNumberOfTrackedFaces: number;

	/**
	 * @since 13.0
	 */
	static readonly supportsWorldTracking: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ARFaceTrackingConfiguration.Initializers>);
}

export namespace ARFaceTrackingConfiguration {
	/** The initializer token objects ARFaceTrackingConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class ARFrame extends NSObject implements NSCopying {

	readonly anchors: NSArray<ARAnchor>;

	readonly camera: ARCamera;

	/**
	 * @since 13.0
	 */
	readonly cameraGrainIntensity: number;

	/**
	 * @since 13.0
	 */
	readonly cameraGrainTexture: MTLTexture | null;

	readonly capturedDepthData: AVDepthData | null;

	readonly capturedDepthDataTimestamp: number;

	readonly capturedImage: any;

	/**
	 * @since 13.0
	 */
	readonly detectedBody: ARBody2D | null;

	/**
	 * @since 13.0
	 */
	readonly estimatedDepthData: any | null;

	/**
	 * @since 16.0
	 */
	readonly exifData: NSDictionary<string, any>;

	/**
	 * @since 14.0
	 */
	readonly geoTrackingStatus: ARGeoTrackingStatus | null;

	readonly lightEstimate: ARLightEstimate | null;

	/**
	 * @since 27.0
	 */
	readonly metadataObjects: NSArray<AVMetadataObject>;

	readonly rawFeaturePoints: ARPointCloud | null;

	/**
	 * @since 14.0
	 */
	readonly sceneDepth: ARDepthData | null;

	/**
	 * @since 13.0
	 */
	readonly segmentationBuffer: any | null;

	/**
	 * @since 14.0
	 */
	readonly smoothedSceneDepth: ARDepthData | null;

	readonly timestamp: number;

	/**
	 * @since 12.0
	 */
	readonly worldMappingStatus: ARWorldMappingStatus;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 11.0
	 * @deprecated 27.0
	 */
	displayTransformForOrientationViewportSize(orientation: UIInterfaceOrientation, viewportSize: CGSize): CGAffineTransform;

	/**
	 * @since 27.0
	 */
	displayTransformForViewRotationAngleViewportSize(viewRotationAngle: number, viewportSize: CGSize): CGAffineTransform;

	/**
	 * @since 11.0
	 * @deprecated 14.0
	 */
	hitTestTypes(point: CGPoint, types: ARHitTestResultType): NSArray<ARHitTestResult>;

	/**
	 * @since 13.0
	 */
	raycastQueryFromPointAllowingTargetAlignment(point: CGPoint, target: ARRaycastTarget, alignment: ARRaycastTargetAlignment): ARRaycastQuery;
}

export namespace ARFrame {
	/** The initializer token objects ARFrame answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum ARFrameSemantics {

	None = 0,

	PersonSegmentation = 1,

	PersonSegmentationWithDepth = 3,

	BodyDetection = 4,

	SceneDepth = 8,

	SmoothedSceneDepth = 16
}

/**
 * @since 14.0
 */
export class ARGeoAnchor extends ARAnchor implements ARTrackable {

	readonly altitude: number;

	readonly altitudeSource: ARAltitudeSource;

	readonly coordinate: CLLocationCoordinate2D;

	readonly isTracked: boolean; // inherited from ARTrackable

	constructor(o: { anchor: ARAnchor; }); // inherited from ARAnchorCopying

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { coordinate: CLLocationCoordinate2D; });

	constructor(o: { coordinate: CLLocationCoordinate2D; altitude: number; });

	constructor(o: { name: string; coordinate: CLLocationCoordinate2D; });

	constructor(o: { name: string; coordinate: CLLocationCoordinate2D; altitude: number; });

	constructor(args: interop.Args<{}, ARGeoAnchor.Initializers>);

	initWithCoordinate(coordinate: CLLocationCoordinate2D): this;

	initWithCoordinateAltitude(coordinate: CLLocationCoordinate2D, altitude: number): this;

	initWithNameCoordinate(name: string, coordinate: CLLocationCoordinate2D): this;

	initWithNameCoordinateAltitude(name: string, coordinate: CLLocationCoordinate2D, altitude: number): this;
}

export namespace ARGeoAnchor {
	/** The initializer token objects ARGeoAnchor answers to, for [interop.initializer.args]. */
	type Initializers = { anchor: ARAnchor; } | { coder: NSCoder; } | { coordinate: CLLocationCoordinate2D; } | { coordinate: CLLocationCoordinate2D; altitude: number; } | { name: string; coordinate: CLLocationCoordinate2D; } | { name: string; coordinate: CLLocationCoordinate2D; altitude: number; };
}

export const enum ARGeoTrackingAccuracy {

	Undetermined = 0,

	Low = 1,

	Medium = 2,

	High = 3
}

/**
 * @since 14.0
 */
export class ARGeoTrackingConfiguration extends ARConfiguration {

	static checkAvailabilityAtCoordinateCompletionHandler(coordinate: CLLocationCoordinate2D, completionHandler: (p1: boolean, p2: NSError | null) => void): void;

	static checkAvailabilityWithCompletionHandler(completionHandler: (p1: boolean, p2: NSError | null) => void): void;

	/**
	 * @since 14.3
	 */
	appClipCodeTrackingEnabled: boolean;

	automaticImageScaleEstimationEnabled: boolean;

	detectionImages: NSSet<ARReferenceImage>;

	detectionObjects: NSSet<ARReferenceObject>;

	environmentTexturing: AREnvironmentTexturing;

	maximumNumberOfTrackedImages: number;

	planeDetection: ARPlaneDetection;

	/**
	 * @since 27.0
	 */
	trackingObjects: NSSet<ARReferenceObject>;

	wantsHDREnvironmentTextures: boolean;

	/**
	 * @since 14.3
	 */
	static readonly supportsAppClipCodeTracking: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ARGeoTrackingConfiguration.Initializers>);
}

export namespace ARGeoTrackingConfiguration {
	/** The initializer token objects ARGeoTrackingConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum ARGeoTrackingState {

	NotAvailable = 0,

	Initializing = 1,

	Localizing = 2,

	Localized = 3
}

export const enum ARGeoTrackingStateReason {

	None = 0,

	NotAvailableAtLocation = 1,

	NeedLocationPermissions = 2,

	WorldTrackingUnstable = 3,

	WaitingForLocation = 4,

	WaitingForAvailabilityCheck = 5,

	GeoDataNotLoaded = 6,

	DevicePointedTooLow = 7,

	VisualLocalizationFailed = 8
}

/**
 * @since 14.0
 */
export class ARGeoTrackingStatus extends NSObject implements NSCopying, NSSecureCoding {

	readonly accuracy: ARGeoTrackingAccuracy;

	readonly state: ARGeoTrackingState;

	readonly stateReason: ARGeoTrackingStateReason;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARGeoTrackingStatus.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ARGeoTrackingStatus {
	/** The initializer token objects ARGeoTrackingStatus answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 13.4
 */
export class ARGeometryElement extends NSObject implements NSSecureCoding {

	readonly buffer: MTLBuffer;

	readonly bytesPerIndex: number;

	readonly count: number;

	readonly indexCountPerPrimitive: number;

	readonly primitiveType: ARGeometryPrimitiveType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARGeometryElement.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ARGeometryElement {
	/** The initializer token objects ARGeometryElement answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

export const enum ARGeometryPrimitiveType {

	Line = 0,

	Triangle = 1
}

/**
 * @since 13.4
 */
export class ARGeometrySource extends NSObject implements NSSecureCoding {

	readonly buffer: MTLBuffer;

	readonly componentsPerVector: number;

	readonly count: number;

	readonly format: MTLVertexFormat;

	readonly offset: number;

	readonly stride: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARGeometrySource.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ARGeometrySource {
	/** The initializer token objects ARGeometrySource answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.0
 * @deprecated 14.0
 */
export class ARHitTestResult extends NSObject {

	readonly anchor: ARAnchor | null;

	readonly distance: number;

	readonly localTransform: simd_float4x4;

	readonly type: ARHitTestResultType;

	readonly worldTransform: simd_float4x4;
}

export namespace ARHitTestResult {
	/** The initializer token objects ARHitTestResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum ARHitTestResultType {

	FeaturePoint = 1,

	EstimatedHorizontalPlane = 2,

	EstimatedVerticalPlane = 4,

	ExistingPlane = 8,

	ExistingPlaneUsingExtent = 16,

	ExistingPlaneUsingGeometry = 32
}

/**
 * @since 11.3
 */
export class ARImageAnchor extends ARAnchor implements ARTrackable {

	/**
	 * @since 13.0
	 */
	readonly estimatedScaleFactor: number;

	readonly referenceImage: ARReferenceImage;

	readonly isTracked: boolean; // inherited from ARTrackable

	constructor(o: { anchor: ARAnchor; }); // inherited from ARAnchorCopying

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARImageAnchor.Initializers>);
}

export namespace ARImageAnchor {
	/** The initializer token objects ARImageAnchor answers to, for [interop.initializer.args]. */
	type Initializers = { anchor: ARAnchor; } | { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export class ARImageTrackingConfiguration extends ARConfiguration {

	autoFocusEnabled: boolean;

	maximumNumberOfTrackedImages: number;

	trackingImages: NSSet<ARReferenceImage>;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ARImageTrackingConfiguration.Initializers>);
}

export namespace ARImageTrackingConfiguration {
	/** The initializer token objects ARImageTrackingConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class ARLightEstimate extends NSObject {

	readonly ambientColorTemperature: number;

	readonly ambientIntensity: number;
}

export namespace ARLightEstimate {
	/** The initializer token objects ARLightEstimate answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class ARMatteGenerator extends NSObject {

	constructor(o: { device: MTLDevice; matteResolution: ARMatteResolution; });

	constructor(args: interop.Args<{}, ARMatteGenerator.Initializers>);

	generateDilatedDepthFromFrameCommandBuffer(frame: ARFrame, commandBuffer: MTLCommandBuffer): MTLTexture;

	generateMatteFromFrameCommandBuffer(frame: ARFrame, commandBuffer: MTLCommandBuffer): MTLTexture;

	initWithDeviceMatteResolution(device: MTLDevice, matteResolution: ARMatteResolution): this;
}

export namespace ARMatteGenerator {
	/** The initializer token objects ARMatteGenerator answers to, for [interop.initializer.args]. */
	type Initializers = { device: MTLDevice; matteResolution: ARMatteResolution; };
}

export const enum ARMatteResolution {

	Full = 0,

	Half = 1
}

/**
 * @since 13.4
 */
export class ARMeshAnchor extends ARAnchor {

	readonly geometry: ARMeshGeometry;

	constructor(o: { anchor: ARAnchor; }); // inherited from ARAnchorCopying

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARMeshAnchor.Initializers>);
}

export namespace ARMeshAnchor {
	/** The initializer token objects ARMeshAnchor answers to, for [interop.initializer.args]. */
	type Initializers = { anchor: ARAnchor; } | { coder: NSCoder; };
}

export const enum ARMeshClassification {

	None = 0,

	Wall = 1,

	Floor = 2,

	Ceiling = 3,

	Table = 4,

	Seat = 5,

	Window = 6,

	Door = 7
}

/**
 * @since 13.4
 */
export class ARMeshGeometry extends NSObject implements NSSecureCoding {

	readonly classification: ARGeometrySource | null;

	readonly faces: ARGeometryElement;

	readonly normals: ARGeometrySource;

	readonly vertices: ARGeometrySource;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARMeshGeometry.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ARMeshGeometry {
	/** The initializer token objects ARMeshGeometry answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export class ARObjectAnchor extends ARAnchor implements ARTrackable {

	readonly referenceObject: ARReferenceObject;

	readonly isTracked: boolean; // inherited from ARTrackable

	constructor(o: { anchor: ARAnchor; }); // inherited from ARAnchorCopying

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARObjectAnchor.Initializers>);
}

export namespace ARObjectAnchor {
	/** The initializer token objects ARObjectAnchor answers to, for [interop.initializer.args]. */
	type Initializers = { anchor: ARAnchor; } | { coder: NSCoder; };
}

export class ARObjectScanningConfiguration extends ARConfiguration {

	autoFocusEnabled: boolean;

	planeDetection: ARPlaneDetection;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ARObjectScanningConfiguration.Initializers>);
}

export namespace ARObjectScanningConfiguration {
	/** The initializer token objects ARObjectScanningConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class AROrientationTrackingConfiguration extends ARConfiguration {

	/**
	 * @since 11.3
	 */
	autoFocusEnabled: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AROrientationTrackingConfiguration.Initializers>);
}

export namespace AROrientationTrackingConfiguration {
	/** The initializer token objects AROrientationTrackingConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class ARParticipantAnchor extends ARAnchor {

	constructor(o: { anchor: ARAnchor; }); // inherited from ARAnchorCopying

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARParticipantAnchor.Initializers>);
}

export namespace ARParticipantAnchor {
	/** The initializer token objects ARParticipantAnchor answers to, for [interop.initializer.args]. */
	type Initializers = { anchor: ARAnchor; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class ARPlaneAnchor extends ARAnchor {

	readonly alignment: ARPlaneAnchorAlignment;

	readonly center: interop.Reference<number>;

	/**
	 * @since 12.0
	 */
	readonly classification: ARPlaneClassification;

	/**
	 * @since 12.0
	 */
	readonly classificationStatus: ARPlaneClassificationStatus;

	/**
	 * @since 11.0
	 * @deprecated 16.0
	 */
	readonly extent: interop.Reference<number>;

	/**
	 * @since 11.3
	 */
	readonly geometry: ARPlaneGeometry;

	/**
	 * @since 16.0
	 */
	readonly planeExtent: ARPlaneExtent;

	/**
	 * @since 12.0
	 */
	static readonly classificationSupported: boolean;

	constructor(o: { anchor: ARAnchor; }); // inherited from ARAnchorCopying

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARPlaneAnchor.Initializers>);
}

export namespace ARPlaneAnchor {
	/** The initializer token objects ARPlaneAnchor answers to, for [interop.initializer.args]. */
	type Initializers = { anchor: ARAnchor; } | { coder: NSCoder; };
}

export const enum ARPlaneAnchorAlignment {

	Horizontal = 0,

	Vertical = 1
}

export const enum ARPlaneClassification {

	None = 0,

	Wall = 1,

	Floor = 2,

	Ceiling = 3,

	Table = 4,

	Seat = 5,

	Window = 6,

	Door = 7
}

export const enum ARPlaneClassificationStatus {

	NotAvailable = 0,

	Undetermined = 1,

	Unknown = 2,

	Known = 3
}

export const enum ARPlaneDetection {

	None = 0,

	Horizontal = 1,

	Vertical = 2
}

/**
 * @since 16.0
 */
export class ARPlaneExtent extends NSObject implements NSSecureCoding {

	readonly height: number;

	readonly rotationOnYAxis: number;

	readonly width: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARPlaneExtent.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ARPlaneExtent {
	/** The initializer token objects ARPlaneExtent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.3
 */
export class ARPlaneGeometry extends NSObject implements NSSecureCoding {

	readonly boundaryVertexCount: number;

	readonly boundaryVertices: interop.Pointer | interop.Reference<interop.Reference<number>> | null;

	readonly textureCoordinateCount: number;

	readonly textureCoordinates: interop.Pointer | interop.Reference<interop.Reference<number>> | null;

	readonly triangleCount: number;

	readonly triangleIndices: interop.Pointer | interop.Reference<number> | null;

	readonly vertexCount: number;

	readonly vertices: interop.Pointer | interop.Reference<interop.Reference<number>> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARPlaneGeometry.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ARPlaneGeometry {
	/** The initializer token objects ARPlaneGeometry answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class ARPointCloud extends NSObject implements NSSecureCoding {

	readonly count: number;

	readonly identifiers: interop.Pointer | interop.Reference<number> | null;

	readonly points: interop.Pointer | interop.Reference<interop.Reference<number>> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARPointCloud.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ARPointCloud {
	/** The initializer token objects ARPointCloud answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class ARPositionalTrackingConfiguration extends ARConfiguration {

	initialWorldMap: ARWorldMap | null;

	planeDetection: ARPlaneDetection;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ARPositionalTrackingConfiguration.Initializers>);
}

export namespace ARPositionalTrackingConfiguration {
	/** The initializer token objects ARPositionalTrackingConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export class ARRaycastQuery extends NSObject {

	readonly direction: interop.Reference<number>;

	readonly origin: interop.Reference<number>;

	readonly target: ARRaycastTarget;

	readonly targetAlignment: ARRaycastTargetAlignment;

	constructor(o: { origin: interop.Reference<number>; direction: interop.Reference<number>; allowingTarget: ARRaycastTarget; alignment: ARRaycastTargetAlignment; });

	constructor(args: interop.Args<{}, ARRaycastQuery.Initializers>);

	initWithOriginDirectionAllowingTargetAlignment(origin: interop.Reference<number>, direction: interop.Reference<number>, target: ARRaycastTarget, alignment: ARRaycastTargetAlignment): this;
}

export namespace ARRaycastQuery {
	/** The initializer token objects ARRaycastQuery answers to, for [interop.initializer.args]. */
	type Initializers = { origin: interop.Reference<number>; direction: interop.Reference<number>; allowingTarget: ARRaycastTarget; alignment: ARRaycastTargetAlignment; };
}

/**
 * @since 13.0
 */
export class ARRaycastResult extends NSObject {

	readonly anchor: ARAnchor | null;

	readonly target: ARRaycastTarget;

	readonly targetAlignment: ARRaycastTargetAlignment;

	readonly worldTransform: simd_float4x4;
}

export namespace ARRaycastResult {
	/** The initializer token objects ARRaycastResult answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum ARRaycastTarget {

	ExistingPlaneGeometry = 0,

	ExistingPlaneInfinite = 1,

	EstimatedPlane = 2
}

export const enum ARRaycastTargetAlignment {

	Horizontal = 0,

	Vertical = 1,

	Any = 2
}

/**
 * @since 11.3
 */
export class ARReferenceImage extends NSObject {

	static referenceImagesInGroupNamedBundle(name: string, bundle: NSBundle | null): NSSet<ARReferenceImage> | null;

	name: string | null;

	readonly physicalSize: CGSize;

	/**
	 * @since 13.0
	 */
	readonly resourceGroupName: string | null;

	constructor(o: { CGImage: any; orientation: CGImagePropertyOrientation; physicalWidth: number; });

	constructor(o: { pixelBuffer: any; orientation: CGImagePropertyOrientation; physicalWidth: number; });

	constructor(args: interop.Args<{}, ARReferenceImage.Initializers>);

	initWithCGImageOrientationPhysicalWidth(image: any, orientation: CGImagePropertyOrientation, physicalWidth: number): this;

	initWithPixelBufferOrientationPhysicalWidth(pixelBuffer: any, orientation: CGImagePropertyOrientation, physicalWidth: number): this;

	/**
	 * @since 13.0
	 */
	validateWithCompletionHandler(completionHandler: (p1: NSError | null) => void): void;
}

export namespace ARReferenceImage {
	/** The initializer token objects ARReferenceImage answers to, for [interop.initializer.args]. */
	type Initializers = { CGImage: any; orientation: CGImagePropertyOrientation; physicalWidth: number; } | { pixelBuffer: any; orientation: CGImagePropertyOrientation; physicalWidth: number; };
}

/**
 * @since 12.0
 */
export class ARReferenceObject extends NSObject implements NSSecureCoding {

	/**
	 * @since 12.0
	 * @deprecated 27.0
	 */
	static referenceObjectsInGroupNamedBundle(name: string, bundle: NSBundle | null): NSSet<ARReferenceObject> | null;

	readonly center: interop.Reference<number>;

	readonly extent: interop.Reference<number>;

	name: string | null;

	/**
	 * @since 12.0
	 * @deprecated 27.0
	 */
	readonly rawFeaturePoints: ARPointCloud;

	/**
	 * @since 13.0
	 * @deprecated 27.0
	 */
	readonly resourceGroupName: string | null;

	readonly scale: interop.Reference<number>;

	/**
	 * @since 27.0
	 */
	readonly usdzFile: NSURL | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { archiveURL: NSURL; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARReferenceObject.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 12.0
	 * @deprecated 27.0
	 */
	exportObjectToURLPreviewImageError(url: NSURL, previewImage: UIImage | null, error?: interop.Reference<NSError>): boolean;

	initWithArchiveURLError(url: NSURL, error?: interop.Reference<NSError>): this;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 12.0
	 * @deprecated 27.0
	 */
	referenceObjectByApplyingTransform(transform: simd_float4x4): ARReferenceObject;

	/**
	 * @since 12.0
	 * @deprecated 27.0
	 */
	referenceObjectByMergingObjectError(object: ARReferenceObject, error?: interop.Reference<NSError>): ARReferenceObject | null;
}

export namespace ARReferenceObject {
	/** The initializer token objects ARReferenceObject answers to, for [interop.initializer.args]. */
	type Initializers = { archiveURL: NSURL; } | { coder: NSCoder; };
}

/**
 * @since 12.0
 */
export var ARReferenceObjectArchiveExtension: string;

/**
 * @since 11.0
 */
export var ARSCNDebugOptionShowFeaturePoints: SCNDebugOptions;

/**
 * @since 11.0
 */
export var ARSCNDebugOptionShowWorldOrigin: SCNDebugOptions;

/**
 * @since 11.0
 */
export class ARSCNFaceGeometry extends SCNGeometry {

	static faceGeometryWithDevice(device: MTLDevice): ARSCNFaceGeometry;

	static faceGeometryWithDeviceFillMesh(device: MTLDevice, fillMesh: boolean): ARSCNFaceGeometry;

	static geometry(): ARSCNFaceGeometry; // inherited from SCNGeometry

	/**
	 * @since 9.0
	 */
	static geometryWithMDLMesh(mdlMesh: MDLMesh): ARSCNFaceGeometry; // inherited from SCNGeometry

	static geometryWithSourcesElements(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null): ARSCNFaceGeometry; // inherited from SCNGeometry

	/**
	 * @since 16.0
	 */
	static geometryWithSourcesElementsSourceChannels(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null, sourceChannels: NSArray<number> | number[] | null): ARSCNFaceGeometry; // inherited from SCNGeometry

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARSCNFaceGeometry.Initializers>);

	updateFromFaceGeometry(faceGeometry: ARFaceGeometry): void;
}

export namespace ARSCNFaceGeometry {
	/** The initializer token objects ARSCNFaceGeometry answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 11.3
 */
export class ARSCNPlaneGeometry extends SCNGeometry {

	static geometry(): ARSCNPlaneGeometry; // inherited from SCNGeometry

	/**
	 * @since 9.0
	 */
	static geometryWithMDLMesh(mdlMesh: MDLMesh): ARSCNPlaneGeometry; // inherited from SCNGeometry

	static geometryWithSourcesElements(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null): ARSCNPlaneGeometry; // inherited from SCNGeometry

	/**
	 * @since 16.0
	 */
	static geometryWithSourcesElementsSourceChannels(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null, sourceChannels: NSArray<number> | number[] | null): ARSCNPlaneGeometry; // inherited from SCNGeometry

	static planeGeometryWithDevice(device: MTLDevice): ARSCNPlaneGeometry;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARSCNPlaneGeometry.Initializers>);

	updateFromPlaneGeometry(planeGeometry: ARPlaneGeometry): void;
}

export namespace ARSCNPlaneGeometry {
	/** The initializer token objects ARSCNPlaneGeometry answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class ARSCNView extends SCNView implements ARSessionProviding {

	static appearance(): ARSCNView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): ARSCNView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): ARSCNView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): ARSCNView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): ARSCNView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): ARSCNView; // inherited from UIAppearance

	automaticallyUpdatesLighting: boolean;

	delegate: ARSCNViewDelegate | null;

	/**
	 * @since 13.0
	 */
	rendersCameraGrain: boolean;

	/**
	 * @since 13.0
	 */
	rendersMotionBlur: boolean;

	session: ARSession;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(o: { frame: CGRect; options: NSDictionary<string, any> | null; }); // inherited from SCNView

	constructor(args: interop.Args<{}, ARSCNView.Initializers>);

	anchorForNode(node: SCNNode): ARAnchor | null;

	/**
	 * @since 11.0
	 * @deprecated 14.0
	 */
	hitTestTypes(point: CGPoint, types: ARHitTestResultType): NSArray<ARHitTestResult>;

	nodeForAnchor(anchor: ARAnchor): SCNNode | null;

	/**
	 * @since 13.0
	 */
	raycastQueryFromPointAllowingTargetAlignment(point: CGPoint, target: ARRaycastTarget, alignment: ARRaycastTargetAlignment): ARRaycastQuery | null;

	/**
	 * @since 12.0
	 */
	unprojectPointOntoPlaneWithTransform(point: CGPoint, planeTransform: simd_float4x4): interop.Reference<number>;
}

export namespace ARSCNView {
	/** The initializer token objects ARSCNView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; } | { frame: CGRect; options: NSDictionary<string, any> | null; };
}

/**
 * @since 11.0
 */
export interface ARSCNViewDelegate extends ARSessionObserver, SCNSceneRendererDelegate {

	rendererDidAddNodeForAnchor?(renderer: SCNSceneRenderer, node: SCNNode, anchor: ARAnchor): void;

	rendererDidRemoveNodeForAnchor?(renderer: SCNSceneRenderer, node: SCNNode, anchor: ARAnchor): void;

	rendererDidUpdateNodeForAnchor?(renderer: SCNSceneRenderer, node: SCNNode, anchor: ARAnchor): void;

	rendererNodeForAnchor?(renderer: SCNSceneRenderer, anchor: ARAnchor): SCNNode | null;

	rendererWillUpdateNodeForAnchor?(renderer: SCNSceneRenderer, node: SCNNode, anchor: ARAnchor): void;
}
export var ARSCNViewDelegate: {

	prototype: ARSCNViewDelegate;
};

/**
 * @since 11.0
 */
export class ARSKView extends SKView implements ARSessionProviding {

	static appearance(): ARSKView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): ARSKView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): ARSKView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): ARSKView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): ARSKView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): ARSKView; // inherited from UIAppearance

	delegate: NSObject & ARSKViewDelegate | null;

	session: ARSession;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, ARSKView.Initializers>);

	anchorForNode(node: SKNode): ARAnchor | null;

	/**
	 * @since 11.0
	 * @deprecated 14.0
	 */
	hitTestTypes(point: CGPoint, types: ARHitTestResultType): NSArray<ARHitTestResult>;

	nodeForAnchor(anchor: ARAnchor): SKNode | null;
}

export namespace ARSKView {
	/** The initializer token objects ARSKView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 11.0
 */
export interface ARSKViewDelegate extends ARSessionObserver, SKViewDelegate {

	viewDidAddNodeForAnchor?(view: ARSKView, node: SKNode, anchor: ARAnchor): void;

	viewDidRemoveNodeForAnchor?(view: ARSKView, node: SKNode, anchor: ARAnchor): void;

	viewDidUpdateNodeForAnchor?(view: ARSKView, node: SKNode, anchor: ARAnchor): void;

	viewNodeForAnchor?(view: ARSKView, anchor: ARAnchor): SKNode | null;

	viewWillUpdateNodeForAnchor?(view: ARSKView, node: SKNode, anchor: ARAnchor): void;
}
export var ARSKViewDelegate: {

	prototype: ARSKViewDelegate;
};

export const enum ARSceneReconstruction {

	None = 0,

	Mesh = 1,

	MeshWithClassification = 3
}

export const enum ARSegmentationClass {

	None = 0,

	Person = 255
}

/**
 * @since 11.0
 */
export class ARSession extends NSObject {

	readonly configuration: ARConfiguration | null;

	readonly currentFrame: ARFrame | null;

	delegate: ARSessionDelegate | null;

	delegateQueue: NSObject & OS_dispatch_queue | null;

	/**
	 * @since 13.0
	 */
	readonly identifier: NSUUID;

	/**
	 * @since 27.0
	 */
	viewLayer: CALayer | null;

	/**
	 * @since 27.0
	 */
	readonly viewRotationAngle: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ARSession.Initializers>);

	addAnchor(anchor: ARAnchor): void;

	/**
	 * @since 26.0
	 */
	captureHighResolutionFrameUsingPhotoSettingsCompletion(photoSettings: AVCapturePhotoSettings | null, completion: (p1: ARFrame | null, p2: NSError | null) => void): void;

	/**
	 * @since 16.0
	 */
	captureHighResolutionFrameWithCompletion(completion: (p1: ARFrame | null, p2: NSError | null) => void): void;

	/**
	 * @since 12.0
	 * @deprecated 27.0
	 */
	createReferenceObjectWithTransformCenterExtentCompletionHandler(transform: simd_float4x4, center: interop.Reference<number>, extent: interop.Reference<number>, completionHandler: (p1: ARReferenceObject | null, p2: NSError | null) => void): void;

	/**
	 * @since 12.0
	 */
	getCurrentWorldMapWithCompletionHandler(completionHandler: (p1: ARWorldMap | null, p2: NSError | null) => void): void;

	/**
	 * @since 14.0
	 */
	getGeoLocationForPointCompletionHandler(position: interop.Reference<number>, completionHandler: (p1: CLLocationCoordinate2D, p2: number, p3: NSError | null) => void): void;

	pause(): void;

	/**
	 * @since 13.0
	 */
	raycast(query: ARRaycastQuery): NSArray<ARRaycastResult>;

	removeAnchor(anchor: ARAnchor): void;

	runWithConfiguration(configuration: ARConfiguration): void;

	runWithConfigurationOptions(configuration: ARConfiguration, options: ARSessionRunOptions): void;

	/**
	 * @since 11.3
	 */
	setWorldOrigin(relativeTransform: simd_float4x4): void;

	/**
	 * @since 13.0
	 */
	trackedRaycastUpdateHandler(query: ARRaycastQuery, updateHandler: (p1: NSArray<ARRaycastResult>) => void): ARTrackedRaycast | null;

	/**
	 * @since 13.0
	 */
	updateWithCollaborationData(collaborationData: ARCollaborationData): void;
}

export namespace ARSession {
	/** The initializer token objects ARSession answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export interface ARSessionDelegate extends ARSessionObserver {

	sessionDidAddAnchors?(session: ARSession, anchors: NSArray<ARAnchor> | ARAnchor[]): void;

	sessionDidRemoveAnchors?(session: ARSession, anchors: NSArray<ARAnchor> | ARAnchor[]): void;

	sessionDidUpdateAnchors?(session: ARSession, anchors: NSArray<ARAnchor> | ARAnchor[]): void;

	sessionDidUpdateFrame?(session: ARSession, frame: ARFrame): void;
}
export var ARSessionDelegate: {

	prototype: ARSessionDelegate;
};

/**
 * @since 11.0
 */
export interface ARSessionObserver extends NSObjectProtocol {

	sessionCameraDidChangeTrackingState?(session: ARSession, camera: ARCamera): void;

	/**
	 * @since 14.0
	 */
	sessionDidChangeGeoTrackingStatus?(session: ARSession, geoTrackingStatus: ARGeoTrackingStatus): void;

	/**
	 * @since 27.0
	 */
	sessionDidChangeViewRotationAngle?(session: ARSession, viewRotationAngle: number): void;

	sessionDidFailWithError?(session: ARSession, error: NSError): void;

	sessionDidOutputAudioSampleBuffer?(session: ARSession, audioSampleBuffer: any): void;

	/**
	 * @since 13.0
	 */
	sessionDidOutputCollaborationData?(session: ARSession, data: ARCollaborationData): void;

	sessionInterruptionEnded?(session: ARSession): void;

	/**
	 * @since 11.3
	 */
	sessionShouldAttemptRelocalization?(session: ARSession): boolean;

	sessionWasInterrupted?(session: ARSession): void;
}
export var ARSessionObserver: {

	prototype: ARSessionObserver;
};

export interface ARSessionProviding extends NSObjectProtocol {

	session: ARSession;
}
export var ARSessionProviding: {

	prototype: ARSessionProviding;
};

export const enum ARSessionRunOptions {

	ResetTracking = 1,

	RemoveExistingAnchors = 2,

	StopTrackedRaycasts = 4,

	ResetSceneReconstruction = 8
}

/**
 * @since 13.0
 */
export class ARSkeleton extends NSObject {

	readonly definition: ARSkeletonDefinition;

	readonly jointCount: number;

	isJointTracked(jointIndex: number): boolean;
}

export namespace ARSkeleton {
	/** The initializer token objects ARSkeleton answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class ARSkeleton2D extends ARSkeleton {

	readonly jointLandmarks: interop.Pointer | interop.Reference<interop.Reference<number>> | null;

	landmarkForJointNamed(jointName: string): interop.Reference<number>;
}

export namespace ARSkeleton2D {
	/** The initializer token objects ARSkeleton2D answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class ARSkeleton3D extends ARSkeleton {

	readonly jointLocalTransforms: interop.Pointer | interop.Reference<simd_float4x4> | null;

	readonly jointModelTransforms: interop.Pointer | interop.Reference<simd_float4x4> | null;

	localTransformForJointName(jointName: string): simd_float4x4;

	modelTransformForJointName(jointName: string): simd_float4x4;
}

export namespace ARSkeleton3D {
	/** The initializer token objects ARSkeleton3D answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class ARSkeletonDefinition extends NSObject {

	readonly jointCount: number;

	readonly jointNames: NSArray<string>;

	readonly neutralBodySkeleton3D: ARSkeleton3D | null;

	readonly parentIndices: NSArray<number>;

	static readonly defaultBody2DSkeletonDefinition: ARSkeletonDefinition;

	static readonly defaultBody3DSkeletonDefinition: ARSkeletonDefinition;

	indexForJointName(jointName: string): number;
}

export namespace ARSkeletonDefinition {
	/** The initializer token objects ARSkeletonDefinition answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 14.0
 */
export function ARSkeletonJointNameForRecognizedPointKey(recognizedPointKey: string): string | null;

/**
 * @since 13.0
 */
export var ARSkeletonJointNameHead: string;

/**
 * @since 13.0
 */
export var ARSkeletonJointNameLeftFoot: string;

/**
 * @since 13.0
 */
export var ARSkeletonJointNameLeftHand: string;

/**
 * @since 13.0
 */
export var ARSkeletonJointNameLeftShoulder: string;

/**
 * @since 13.0
 */
export var ARSkeletonJointNameRightFoot: string;

/**
 * @since 13.0
 */
export var ARSkeletonJointNameRightHand: string;

/**
 * @since 13.0
 */
export var ARSkeletonJointNameRightShoulder: string;

/**
 * @since 13.0
 */
export var ARSkeletonJointNameRoot: string;

/**
 * @since 11.0
 */
export interface ARTrackable extends NSObjectProtocol {

	isTracked: boolean;
}
export var ARTrackable: {

	prototype: ARTrackable;
};

/**
 * @since 13.0
 */
export class ARTrackedRaycast extends NSObject {

	stopTracking(): void;
}

export namespace ARTrackedRaycast {
	/** The initializer token objects ARTrackedRaycast answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum ARTrackingState {

	NotAvailable = 0,

	Limited = 1,

	Normal = 2
}

export const enum ARTrackingStateReason {

	None = 0,

	Initializing = 1,

	ExcessiveMotion = 2,

	InsufficientFeatures = 3,

	Relocalizing = 4
}

/**
 * @since 11.3
 */
export class ARVideoFormat extends NSObject implements NSCopying {

	/**
	 * @since 13.0
	 */
	readonly captureDevicePosition: AVCaptureDevicePosition;

	/**
	 * @since 14.5
	 */
	readonly captureDeviceType: string;

	/**
	 * @since 26.0
	 */
	readonly defaultColorSpace: AVCaptureColorSpace;

	/**
	 * @since 26.0
	 */
	readonly defaultPhotoSettings: AVCapturePhotoSettings;

	readonly framesPerSecond: number;

	readonly imageResolution: CGSize;

	/**
	 * @since 16.0
	 */
	readonly isRecommendedForHighResolutionFrameCapturing: boolean;

	/**
	 * @since 16.0
	 */
	readonly videoHDRSupported: boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace ARVideoFormat {
	/** The initializer token objects ARVideoFormat answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum ARWorldAlignment {

	Gravity = 0,

	GravityAndHeading = 1,

	Camera = 2
}

/**
 * @since 12.0
 */
export class ARWorldMap extends NSObject implements NSCopying, NSSecureCoding {

	anchors: NSArray<ARAnchor>;

	readonly center: interop.Reference<number>;

	readonly extent: interop.Reference<number>;

	readonly rawFeaturePoints: ARPointCloud;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, ARWorldMap.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace ARWorldMap {
	/** The initializer token objects ARWorldMap answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

export const enum ARWorldMappingStatus {

	NotAvailable = 0,

	Limited = 1,

	Extending = 2,

	Mapped = 3
}

/**
 * @since 11.0
 */
export class ARWorldTrackingConfiguration extends ARConfiguration {

	/**
	 * @since 13.4
	 */
	static supportsSceneReconstruction(sceneReconstruction: ARSceneReconstruction): boolean;

	/**
	 * @since 14.3
	 */
	appClipCodeTrackingEnabled: boolean;

	/**
	 * @since 11.3
	 */
	autoFocusEnabled: boolean;

	/**
	 * @since 13.0
	 */
	automaticImageScaleEstimationEnabled: boolean;

	/**
	 * @since 13.0
	 */
	collaborationEnabled: boolean;

	/**
	 * @since 11.3
	 */
	detectionImages: NSSet<ARReferenceImage>;

	/**
	 * @since 12.0
	 */
	detectionObjects: NSSet<ARReferenceObject>;

	/**
	 * @since 12.0
	 */
	environmentTexturing: AREnvironmentTexturing;

	/**
	 * @since 12.0
	 */
	initialWorldMap: ARWorldMap | null;

	/**
	 * @since 12.0
	 */
	maximumNumberOfTrackedImages: number;

	planeDetection: ARPlaneDetection;

	/**
	 * @since 13.4
	 */
	sceneReconstruction: ARSceneReconstruction;

	/**
	 * @since 27.0
	 */
	trackingObjects: NSSet<ARReferenceObject>;

	/**
	 * @since 13.0
	 */
	userFaceTrackingEnabled: boolean;

	/**
	 * @since 13.0
	 */
	wantsHDREnvironmentTextures: boolean;

	/**
	 * @since 14.3
	 */
	static readonly supportsAppClipCodeTracking: boolean;

	/**
	 * @since 13.0
	 */
	static readonly supportsUserFaceTracking: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, ARWorldTrackingConfiguration.Initializers>);
}

export namespace ARWorldTrackingConfiguration {
	/** The initializer token objects ARWorldTrackingConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/ARKit": typeof import("ns:native/ios/ARKit");
	}
}

/// <reference path="./ns!AVFAudio.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreImage.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!GLKit.d.ts" />
/// <reference path="./ns!JavaScriptCore.d.ts" />
/// <reference path="./ns!Metal.d.ts" />
/// <reference path="./ns!ModelIO.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!OpenGLES.d.ts" />
/// <reference path="./ns!QuartzCore.d.ts" />
/// <reference path="./ns!SpriteKit.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!simd.d.ts" />
declare module "ns:native/ios/SceneKit" {
import type * as interop from "ns:interop";
import { AVAudioEngine, AVAudioEnvironmentNode, AVAudioNode } from "ns:native/ios/AVFAudio";
import { CGPoint, CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { CIFilter } from "ns:native/ios/CoreImage";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSRange, NSSecureCoding, NSURL, NSValue } from "ns:native/ios/Foundation";
import { JSContext } from "ns:native/ios/JavaScriptCore";
import { MTLBuffer, MTLCommandBuffer, MTLCommandQueue, MTLDevice, MTLLibrary, MTLPixelFormat, MTLRenderCommandEncoder, MTLRenderPassDescriptor, MTLTessellationPartitionMode, MTLVertexFormat } from "ns:native/ios/Metal";
import { MDLAsset, MDLCamera, MDLLight, MDLMaterial, MDLMesh, MDLObject, MDLSubmesh } from "ns:native/ios/ModelIO";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { EAGLContext } from "ns:native/ios/OpenGLES";
import { CAAnimation, CAMediaTimingFunction } from "ns:native/ios/QuartzCore";
import { SKScene, SKTransition } from "ns:native/ios/SpriteKit";
import { UIBezierPath, UIColor, UIFocusAnimationCoordinator, UIFocusEffect, UIFocusEnvironment, UIFocusItem, UIFocusItemContainer, UIFocusItemDeferralMode, UIFocusMovementHint, UIFocusUpdateContext, UIFont, UIImage, UITraitCollection, UIView } from "ns:native/ios/UIKit";
import { simd_float4x4, simd_quatf } from "ns:native/ios/simd";
export * from "ns:native/ios/GLKit";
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
export class SCNAccelerationConstraint extends SCNConstraint {

	static accelerationConstraint(): SCNAccelerationConstraint;

	damping: number;

	decelerationDistance: number;

	maximumLinearAcceleration: number;

	maximumLinearVelocity: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNAccelerationConstraint.Initializers>);
}

export namespace SCNAccelerationConstraint {
	/** The initializer token objects SCNAccelerationConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNAction extends NSObject implements NSCopying, NSSecureCoding {

	static customActionWithDurationActionBlock(seconds: number, block: (p1: SCNNode, p2: number) => void): SCNAction;

	static fadeInWithDuration(sec: number): SCNAction;

	static fadeOpacityByDuration(factor: number, sec: number): SCNAction;

	static fadeOpacityToDuration(opacity: number, sec: number): SCNAction;

	static fadeOutWithDuration(sec: number): SCNAction;

	static group(actions: NSArray<SCNAction> | SCNAction[]): SCNAction;

	/**
	 * @since 9.0
	 */
	static hide(): SCNAction;

	static javaScriptActionWithScriptDuration(script: string, seconds: number): SCNAction;

	static moveByDuration(delta: SCNVector3, duration: number): SCNAction;

	static moveByXYZDuration(deltaX: number, deltaY: number, deltaZ: number, duration: number): SCNAction;

	static moveToDuration(location: SCNVector3, duration: number): SCNAction;

	/**
	 * @since 9.0
	 */
	static playAudioSourceWaitForCompletion(source: SCNAudioSource, wait: boolean): SCNAction;

	static removeFromParentNode(): SCNAction;

	static repeatActionCount(action: SCNAction, count: number): SCNAction;

	static repeatActionForever(action: SCNAction): SCNAction;

	static rotateByAngleAroundAxisDuration(angle: number, axis: SCNVector3, duration: number): SCNAction;

	static rotateByXYZDuration(xAngle: number, yAngle: number, zAngle: number, duration: number): SCNAction;

	static rotateToAxisAngleDuration(axisAngle: SCNVector4, duration: number): SCNAction;

	static rotateToXYZDuration(xAngle: number, yAngle: number, zAngle: number, duration: number): SCNAction;

	static rotateToXYZDurationShortestUnitArc(xAngle: number, yAngle: number, zAngle: number, duration: number, shortestUnitArc: boolean): SCNAction;

	static runBlock(block: (p1: SCNNode) => void): SCNAction;

	static runBlockQueue(block: (p1: SCNNode) => void, queue: NSObject & OS_dispatch_queue): SCNAction;

	static scaleByDuration(scale: number, sec: number): SCNAction;

	static scaleToDuration(scale: number, sec: number): SCNAction;

	static sequence(actions: NSArray<SCNAction> | SCNAction[]): SCNAction;

	/**
	 * @since 9.0
	 */
	static unhide(): SCNAction;

	static waitForDuration(sec: number): SCNAction;

	static waitForDurationWithRange(sec: number, durationRange: number): SCNAction;

	duration: number;

	speed: number;

	timingFunction: (p1: number) => number | null;

	timingMode: SCNActionTimingMode;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNAction.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	reversedAction(): SCNAction;
}

export namespace SCNAction {
	/** The initializer token objects SCNAction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export const enum SCNActionTimingMode {

	Linear = 0,

	EaseIn = 1,

	EaseOut = 2,

	EaseInEaseOut = 3
}

export interface SCNActionable extends NSObjectProtocol {

	actionKeys: NSArray<string>;

	hasActions: boolean;

	actionForKey(key: string): SCNAction | null;

	removeActionForKey(key: string): void;

	removeAllActions(): void;

	runAction(action: SCNAction): void;

	runActionCompletionHandler(action: SCNAction, block: () => void | null): void;

	runActionForKey(action: SCNAction, key: string | null): void;

	runActionForKeyCompletionHandler(action: SCNAction, key: string | null, block: () => void | null): void;
}
export var SCNActionable: {

	prototype: SCNActionable;
};

export interface SCNAnimatable extends NSObjectProtocol {

	animationKeys: NSArray<string>;

	addAnimationForKey(animation: SCNAnimationProtocol, key: string | null): void;

	/**
	 * @since 11.0
	 */
	addAnimationPlayerForKey(player: SCNAnimationPlayer, key: string | null): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	animationForKey(key: string): CAAnimation | null;

	/**
	 * @since 11.0
	 */
	animationPlayerForKey(key: string): SCNAnimationPlayer | null;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	isAnimationForKeyPaused(key: string): boolean;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	pauseAnimationForKey(key: string): void;

	removeAllAnimations(): void;

	/**
	 * @since 15.0
	 */
	removeAllAnimationsWithBlendOutDuration(duration: number): void;

	removeAnimationForKey(key: string): void;

	/**
	 * @since 11.0
	 */
	removeAnimationForKeyBlendOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	removeAnimationForKeyFadeOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	resumeAnimationForKey(key: string): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	setSpeedForAnimationKey(speed: number, key: string): void;
}
export var SCNAnimatable: {

	prototype: SCNAnimatable;
};

/**
 * @since 11.0
 */
export class SCNAnimation extends NSObject implements NSCopying, NSSecureCoding, SCNAnimationProtocol {

	static animationNamed(animationName: string): SCNAnimation;

	static animationWithCAAnimation(caAnimation: CAAnimation): SCNAnimation;

	static animationWithContentsOfURL(animationUrl: NSURL): SCNAnimation;

	additive: boolean;

	animationDidStart: (p1: SCNAnimation, p2: SCNAnimatable) => void | null;

	animationDidStop: (p1: SCNAnimation, p2: SCNAnimatable, p3: boolean) => void | null;

	animationEvents: NSArray<SCNAnimationEvent> | null;

	appliedOnCompletion: boolean;

	autoreverses: boolean;

	blendInDuration: number;

	blendOutDuration: number;

	cumulative: boolean;

	duration: number;

	fillsBackward: boolean;

	fillsForward: boolean;

	keyPath: string | null;

	removedOnCompletion: boolean;

	repeatCount: number;

	startDelay: number;

	timeOffset: number;

	timingFunction: SCNTimingFunction;

	usesSceneTimeBase: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNAnimation.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SCNAnimation {
	/** The initializer token objects SCNAnimation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNAnimationEvent extends NSObject {

	static animationEventWithKeyTimeBlock(time: number, eventBlock: (p1: SCNAnimationProtocol, p2: any, p3: boolean) => void): SCNAnimationEvent;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SCNAnimationEvent.Initializers>);
}

export namespace SCNAnimationEvent {
	/** The initializer token objects SCNAnimationEvent answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class SCNAnimationPlayer extends NSObject implements NSCopying, NSSecureCoding, SCNAnimatable {

	static animationPlayerWithAnimation(animation: SCNAnimation): SCNAnimationPlayer;

	readonly animation: SCNAnimation;

	blendFactor: number;

	paused: boolean;

	speed: number;

	readonly animationKeys: NSArray<string>; // inherited from SCNAnimatable

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNAnimationPlayer.Initializers>);

	addAnimationForKey(animation: SCNAnimationProtocol, key: string | null): void;

	/**
	 * @since 11.0
	 */
	addAnimationPlayerForKey(player: SCNAnimationPlayer, key: string | null): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	animationForKey(key: string): CAAnimation | null;

	/**
	 * @since 11.0
	 */
	animationPlayerForKey(key: string): SCNAnimationPlayer | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	isAnimationForKeyPaused(key: string): boolean;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	pauseAnimationForKey(key: string): void;

	play(): void;

	removeAllAnimations(): void;

	/**
	 * @since 15.0
	 */
	removeAllAnimationsWithBlendOutDuration(duration: number): void;

	removeAnimationForKey(key: string): void;

	/**
	 * @since 11.0
	 */
	removeAnimationForKeyBlendOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	removeAnimationForKeyFadeOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	resumeAnimationForKey(key: string): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	setSpeedForAnimationKey(speed: number, key: string): void;

	stop(): void;

	stopWithBlendOutDuration(duration: number): void;
}

export namespace SCNAnimationPlayer {
	/** The initializer token objects SCNAnimationPlayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface SCNAnimationProtocol extends NSObjectProtocol {
}
export var SCNAnimationProtocol: {

	prototype: SCNAnimationProtocol;
};

export const enum SCNAntialiasingMode {

	None = 0,

	Multisampling2X = 1,

	Multisampling4X = 2
}

/**
 * @since 9.0
 */
export class SCNAudioPlayer extends NSObject {

	static audioPlayerWithAVAudioNode(audioNode: AVAudioNode): SCNAudioPlayer;

	static audioPlayerWithSource(source: SCNAudioSource): SCNAudioPlayer;

	readonly audioNode: AVAudioNode | null;

	readonly audioSource: SCNAudioSource | null;

	didFinishPlayback: () => void | null;

	willStartPlayback: () => void | null;

	constructor(o: { AVAudioNode: AVAudioNode; });

	constructor(o: { source: SCNAudioSource; });

	constructor(args: interop.Args<{}, SCNAudioPlayer.Initializers>);

	initWithAVAudioNode(audioNode: AVAudioNode): this;

	initWithSource(source: SCNAudioSource): this;
}

export namespace SCNAudioPlayer {
	/** The initializer token objects SCNAudioPlayer answers to, for [interop.initializer.args]. */
	type Initializers = { AVAudioNode: AVAudioNode; } | { source: SCNAudioSource; };
}

/**
 * @since 9.0
 */
export class SCNAudioSource extends NSObject implements NSCopying, NSSecureCoding {

	static audioSourceNamed(fileName: string): SCNAudioSource;

	loops: boolean;

	positional: boolean;

	rate: number;

	reverbBlend: number;

	shouldStream: boolean;

	volume: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { fileNamed: string; });

	constructor(o: { URL: NSURL; });

	constructor(args: interop.Args<{}, SCNAudioSource.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithFileNamed(name: string): this;

	initWithURL(url: NSURL): this;

	load(): void;
}

export namespace SCNAudioSource {
	/** The initializer token objects SCNAudioSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { fileNamed: string; } | { URL: NSURL; };
}

/**
 * @since 11.0
 */
export class SCNAvoidOccluderConstraint extends SCNConstraint {

	static avoidOccluderConstraintWithTarget(target: SCNNode | null): SCNAvoidOccluderConstraint;

	bias: number;

	delegate: SCNAvoidOccluderConstraintDelegate;

	occluderCategoryBitMask: number;

	target: SCNNode | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNAvoidOccluderConstraint.Initializers>);
}

export namespace SCNAvoidOccluderConstraint {
	/** The initializer token objects SCNAvoidOccluderConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export interface SCNAvoidOccluderConstraintDelegate extends NSObjectProtocol {

	avoidOccluderConstraintDidAvoidOccluderForNode?(constraint: SCNAvoidOccluderConstraint, occluder: SCNNode, node: SCNNode): void;

	avoidOccluderConstraintShouldAvoidOccluderForNode?(constraint: SCNAvoidOccluderConstraint, occluder: SCNNode, node: SCNNode): boolean;
}
export var SCNAvoidOccluderConstraintDelegate: {

	prototype: SCNAvoidOccluderConstraintDelegate;
};

export const enum SCNBillboardAxis {

	X = 1,

	Y = 2,

	Z = 4,

	All = 7
}

/**
 * @since 9.0
 */
export class SCNBillboardConstraint extends SCNConstraint {

	static billboardConstraint(): SCNBillboardConstraint;

	freeAxes: SCNBillboardAxis;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNBillboardConstraint.Initializers>);
}

export namespace SCNBillboardConstraint {
	/** The initializer token objects SCNBillboardConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export const enum SCNBlendMode {

	Alpha = 0,

	Add = 1,

	Subtract = 2,

	Multiply = 3,

	Screen = 4,

	Replace = 5,

	Max = 6
}

export interface SCNBoundingVolume extends NSObjectProtocol {

	getBoundingBoxMinMax(min: interop.Pointer | interop.Reference<SCNVector3> | ArrayBufferLike | ArrayBufferView | null, max: interop.Pointer | interop.Reference<SCNVector3> | ArrayBufferLike | ArrayBufferView | null): boolean;

	getBoundingSphereCenterRadius(center: interop.Pointer | interop.Reference<SCNVector3> | ArrayBufferLike | ArrayBufferView | null, radius: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

	setBoundingBoxMinMax(min: interop.Pointer | interop.Reference<SCNVector3> | ArrayBufferLike | ArrayBufferView | null, max: interop.Pointer | interop.Reference<SCNVector3> | ArrayBufferLike | ArrayBufferView | null): void;
}
export var SCNBoundingVolume: {

	prototype: SCNBoundingVolume;
};

export class SCNBox extends SCNGeometry {

	static boxWithWidthHeightLengthChamferRadius(width: number, height: number, length: number, chamferRadius: number): SCNBox;

	static geometry(): SCNBox; // inherited from SCNGeometry

	/**
	 * @since 9.0
	 */
	static geometryWithMDLMesh(mdlMesh: MDLMesh): SCNBox; // inherited from SCNGeometry

	static geometryWithSourcesElements(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null): SCNBox; // inherited from SCNGeometry

	/**
	 * @since 16.0
	 */
	static geometryWithSourcesElementsSourceChannels(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null, sourceChannels: NSArray<number> | number[] | null): SCNBox; // inherited from SCNGeometry

	chamferRadius: number;

	chamferSegmentCount: number;

	height: number;

	heightSegmentCount: number;

	length: number;

	lengthSegmentCount: number;

	width: number;

	widthSegmentCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNBox.Initializers>);
}

export namespace SCNBox {
	/** The initializer token objects SCNBox answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export const enum SCNBufferFrequency {

	PerFrame = 0,

	PerNode = 1,

	PerShadable = 2
}

export interface SCNBufferStream extends NSObjectProtocol {

	writeBytesLength(bytes: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, length: number): void;
}
export var SCNBufferStream: {

	prototype: SCNBufferStream;
};

export class SCNCamera extends NSObject implements NSCopying, NSSecureCoding, SCNAnimatable, SCNTechniqueSupport {

	static camera(): SCNCamera;

	/**
	 * @since 9.0
	 */
	static cameraWithMDLCamera(mdlCamera: MDLCamera): SCNCamera;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	aperture: number;

	/**
	 * @since 11.0
	 */
	apertureBladeCount: number;

	automaticallyAdjustsZRange: boolean;

	/**
	 * @since 10.0
	 */
	averageGray: number;

	/**
	 * @since 10.0
	 */
	bloomBlurRadius: number;

	/**
	 * @since 10.0
	 */
	bloomIntensity: number;

	/**
	 * @since 13.0
	 */
	bloomIterationCount: number;

	/**
	 * @since 13.0
	 */
	bloomIterationSpread: number;

	/**
	 * @since 10.0
	 */
	bloomThreshold: number;

	categoryBitMask: number;

	/**
	 * @since 10.0
	 */
	colorFringeIntensity: number;

	/**
	 * @since 10.0
	 */
	colorFringeStrength: number;

	/**
	 * @since 10.0
	 */
	readonly colorGrading: SCNMaterialProperty;

	/**
	 * @since 10.0
	 */
	contrast: number;

	/**
	 * @since 10.0
	 */
	exposureAdaptationBrighteningSpeedFactor: number;

	/**
	 * @since 10.0
	 */
	exposureAdaptationDarkeningSpeedFactor: number;

	/**
	 * @since 10.0
	 */
	exposureOffset: number;

	/**
	 * @since 11.0
	 */
	fStop: number;

	/**
	 * @since 11.0
	 */
	fieldOfView: number;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	focalBlurRadius: number;

	/**
	 * @since 11.0
	 */
	focalBlurSampleCount: number;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	focalDistance: number;

	/**
	 * @since 11.0
	 */
	focalLength: number;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	focalSize: number;

	/**
	 * @since 11.0
	 */
	focusDistance: number;

	/**
	 * @since 13.0
	 */
	grainIntensity: number;

	/**
	 * @since 13.0
	 */
	grainIsColored: boolean;

	/**
	 * @since 13.0
	 */
	grainScale: number;

	/**
	 * @since 10.0
	 */
	maximumExposure: number;

	/**
	 * @since 10.0
	 */
	minimumExposure: number;

	/**
	 * @since 10.0
	 */
	motionBlurIntensity: number;

	name: string | null;

	orthographicScale: number;

	/**
	 * @since 11.0
	 */
	projectionDirection: SCNCameraProjectionDirection;

	projectionTransform: SCNMatrix4;

	/**
	 * @since 10.0
	 */
	saturation: number;

	/**
	 * @since 11.0
	 */
	screenSpaceAmbientOcclusionBias: number;

	/**
	 * @since 11.0
	 */
	screenSpaceAmbientOcclusionDepthThreshold: number;

	/**
	 * @since 11.0
	 */
	screenSpaceAmbientOcclusionIntensity: number;

	/**
	 * @since 11.0
	 */
	screenSpaceAmbientOcclusionNormalThreshold: number;

	/**
	 * @since 11.0
	 */
	screenSpaceAmbientOcclusionRadius: number;

	/**
	 * @since 11.0
	 */
	sensorHeight: number;

	usesOrthographicProjection: boolean;

	/**
	 * @since 10.0
	 */
	vignettingIntensity: number;

	/**
	 * @since 10.0
	 */
	vignettingPower: number;

	/**
	 * @since 11.0
	 */
	wantsDepthOfField: boolean;

	/**
	 * @since 10.0
	 */
	wantsExposureAdaptation: boolean;

	/**
	 * @since 10.0
	 */
	wantsHDR: boolean;

	/**
	 * @since 13.0
	 */
	whiteBalanceTemperature: number;

	/**
	 * @since 13.0
	 */
	whiteBalanceTint: number;

	/**
	 * @since 10.0
	 */
	whitePoint: number;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	xFov: number;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	yFov: number;

	zFar: number;

	zNear: number;

	readonly animationKeys: NSArray<string>; // inherited from SCNAnimatable

	technique: SCNTechnique | null; // inherited from SCNTechniqueSupport

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNCamera.Initializers>);

	addAnimationForKey(animation: SCNAnimationProtocol, key: string | null): void;

	/**
	 * @since 11.0
	 */
	addAnimationPlayerForKey(player: SCNAnimationPlayer, key: string | null): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	animationForKey(key: string): CAAnimation | null;

	/**
	 * @since 11.0
	 */
	animationPlayerForKey(key: string): SCNAnimationPlayer | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	isAnimationForKeyPaused(key: string): boolean;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	pauseAnimationForKey(key: string): void;

	/**
	 * @since 13.0
	 */
	projectionTransformWithViewportSize(viewportSize: CGSize): SCNMatrix4;

	removeAllAnimations(): void;

	/**
	 * @since 15.0
	 */
	removeAllAnimationsWithBlendOutDuration(duration: number): void;

	removeAnimationForKey(key: string): void;

	/**
	 * @since 11.0
	 */
	removeAnimationForKeyBlendOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	removeAnimationForKeyFadeOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	resumeAnimationForKey(key: string): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	setSpeedForAnimationKey(speed: number, key: string): void;
}

export namespace SCNCamera {
	/** The initializer token objects SCNCamera answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export interface SCNCameraControlConfiguration extends NSObjectProtocol {

	allowsTranslation: boolean;

	autoSwitchToFreeCamera: boolean;

	flyModeVelocity: number;

	panSensitivity: number;

	rotationSensitivity: number;

	truckSensitivity: number;
}
export var SCNCameraControlConfiguration: {

	prototype: SCNCameraControlConfiguration;
};

/**
 * @since 11.0
 */
export class SCNCameraController extends NSObject {

	automaticTarget: boolean;

	delegate: SCNCameraControllerDelegate | null;

	inertiaEnabled: boolean;

	inertiaFriction: number;

	readonly inertiaRunning: boolean;

	interactionMode: SCNInteractionMode;

	maximumHorizontalAngle: number;

	maximumVerticalAngle: number;

	minimumHorizontalAngle: number;

	minimumVerticalAngle: number;

	pointOfView: SCNNode | null;

	target: SCNVector3;

	worldUp: SCNVector3;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SCNCameraController.Initializers>);

	beginInteractionWithViewport(location: CGPoint, viewport: CGSize): void;

	clearRoll(): void;

	continueInteractionWithViewportSensitivity(location: CGPoint, viewport: CGSize, sensitivity: number): void;

	dollyByOnScreenPointViewport(delta: number, point: CGPoint, viewport: CGSize): void;

	dollyToTarget(delta: number): void;

	endInteractionWithViewportVelocity(location: CGPoint, viewport: CGSize, velocity: CGPoint): void;

	frameNodes(nodes: NSArray<SCNNode> | SCNNode[]): void;

	rollAroundTarget(delta: number): void;

	rollByAroundScreenPointViewport(delta: number, point: CGPoint, viewport: CGSize): void;

	rotateByXY(deltaX: number, deltaY: number): void;

	stopInertia(): void;

	translateInCameraSpaceByXYZ(deltaX: number, deltaY: number, deltaZ: number): void;
}

export namespace SCNCameraController {
	/** The initializer token objects SCNCameraController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export interface SCNCameraControllerDelegate extends NSObjectProtocol {

	cameraInertiaDidEndForController?(cameraController: SCNCameraController): void;

	cameraInertiaWillStartForController?(cameraController: SCNCameraController): void;
}
export var SCNCameraControllerDelegate: {

	prototype: SCNCameraControllerDelegate;
};

/**
 * @since 11.0
 */
export const enum SCNCameraProjectionDirection {

	Vertical = 0,

	Horizontal = 1
}

export class SCNCapsule extends SCNGeometry {

	static capsuleWithCapRadiusHeight(capRadius: number, height: number): SCNCapsule;

	static geometry(): SCNCapsule; // inherited from SCNGeometry

	/**
	 * @since 9.0
	 */
	static geometryWithMDLMesh(mdlMesh: MDLMesh): SCNCapsule; // inherited from SCNGeometry

	static geometryWithSourcesElements(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null): SCNCapsule; // inherited from SCNGeometry

	/**
	 * @since 16.0
	 */
	static geometryWithSourcesElementsSourceChannels(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null, sourceChannels: NSArray<number> | number[] | null): SCNCapsule; // inherited from SCNGeometry

	capRadius: number;

	capSegmentCount: number;

	height: number;

	heightSegmentCount: number;

	radialSegmentCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNCapsule.Initializers>);
}

export namespace SCNCapsule {
	/** The initializer token objects SCNCapsule answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum SCNChamferMode {

	Both = 0,

	Front = 1,

	Back = 2
}

/**
 * @since 11.0
 */
export const enum SCNColorMask {

	None = 0,

	Red = 8,

	Green = 4,

	Blue = 2,

	Alpha = 1,

	All = 15
}

export class SCNCone extends SCNGeometry {

	static coneWithTopRadiusBottomRadiusHeight(topRadius: number, bottomRadius: number, height: number): SCNCone;

	static geometry(): SCNCone; // inherited from SCNGeometry

	/**
	 * @since 9.0
	 */
	static geometryWithMDLMesh(mdlMesh: MDLMesh): SCNCone; // inherited from SCNGeometry

	static geometryWithSourcesElements(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null): SCNCone; // inherited from SCNGeometry

	/**
	 * @since 16.0
	 */
	static geometryWithSourcesElementsSourceChannels(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null, sourceChannels: NSArray<number> | number[] | null): SCNCone; // inherited from SCNGeometry

	bottomRadius: number;

	height: number;

	heightSegmentCount: number;

	radialSegmentCount: number;

	topRadius: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNCone.Initializers>);
}

export namespace SCNCone {
	/** The initializer token objects SCNCone answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export var SCNConsistencyElementIDErrorKey: string;

export var SCNConsistencyElementTypeErrorKey: string;

export const SCNConsistencyInvalidArgumentError: number;

export const SCNConsistencyInvalidCountError: number;

export const SCNConsistencyInvalidURIError: number;

export var SCNConsistencyLineNumberErrorKey: string;

export const SCNConsistencyMissingAttributeError: number;

export const SCNConsistencyMissingElementError: number;

export const SCNConsistencyXMLSchemaValidationError: number;

export class SCNConstraint extends NSObject implements NSCopying, NSSecureCoding, SCNAnimatable {

	enabled: boolean;

	/**
	 * @since 11.0
	 */
	incremental: boolean;

	influenceFactor: number;

	readonly animationKeys: NSArray<string>; // inherited from SCNAnimatable

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNConstraint.Initializers>);

	addAnimationForKey(animation: SCNAnimationProtocol, key: string | null): void;

	/**
	 * @since 11.0
	 */
	addAnimationPlayerForKey(player: SCNAnimationPlayer, key: string | null): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	animationForKey(key: string): CAAnimation | null;

	/**
	 * @since 11.0
	 */
	animationPlayerForKey(key: string): SCNAnimationPlayer | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	isAnimationForKeyPaused(key: string): boolean;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	pauseAnimationForKey(key: string): void;

	removeAllAnimations(): void;

	/**
	 * @since 15.0
	 */
	removeAllAnimationsWithBlendOutDuration(duration: number): void;

	removeAnimationForKey(key: string): void;

	/**
	 * @since 11.0
	 */
	removeAnimationForKeyBlendOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	removeAnimationForKeyFadeOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	resumeAnimationForKey(key: string): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	setSpeedForAnimationKey(speed: number, key: string): void;
}

export namespace SCNConstraint {
	/** The initializer token objects SCNConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum SCNCullMode {

	Back = 0,

	Front = 1
}

export class SCNCylinder extends SCNGeometry {

	static cylinderWithRadiusHeight(radius: number, height: number): SCNCylinder;

	static geometry(): SCNCylinder; // inherited from SCNGeometry

	/**
	 * @since 9.0
	 */
	static geometryWithMDLMesh(mdlMesh: MDLMesh): SCNCylinder; // inherited from SCNGeometry

	static geometryWithSourcesElements(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null): SCNCylinder; // inherited from SCNGeometry

	/**
	 * @since 16.0
	 */
	static geometryWithSourcesElementsSourceChannels(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null, sourceChannels: NSArray<number> | number[] | null): SCNCylinder; // inherited from SCNGeometry

	height: number;

	heightSegmentCount: number;

	radialSegmentCount: number;

	radius: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNCylinder.Initializers>);
}

export namespace SCNCylinder {
	/** The initializer token objects SCNCylinder answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export const enum SCNDebugOptions {

	None = 0,

	ShowPhysicsShapes = 1,

	ShowBoundingBoxes = 2,

	ShowLightInfluences = 4,

	ShowLightExtents = 8,

	ShowPhysicsFields = 16,

	ShowWireframe = 32,

	RenderAsWireframe = 64,

	ShowSkeletons = 128,

	ShowCreases = 256,

	ShowConstraints = 512,

	ShowCameras = 1024
}

export var SCNDetailedErrorsKey: string;

/**
 * @since 11.0
 */
export class SCNDistanceConstraint extends SCNConstraint {

	static distanceConstraintWithTarget(target: SCNNode | null): SCNDistanceConstraint;

	maximumDistance: number;

	minimumDistance: number;

	target: SCNNode | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNDistanceConstraint.Initializers>);
}

export namespace SCNDistanceConstraint {
	/** The initializer token objects SCNDistanceConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export var SCNErrorDomain: string;

export function SCNExportJavaScriptModule(context: JSContext): void;

/**
 * @since 11.0
 */
export const enum SCNFillMode {

	Fill = 0,

	Lines = 1
}

export const enum SCNFilterMode {

	None = 0,

	Nearest = 1,

	Linear = 2
}

export class SCNFloor extends SCNGeometry {

	static floor(): SCNFloor;

	static geometry(): SCNFloor; // inherited from SCNGeometry

	/**
	 * @since 9.0
	 */
	static geometryWithMDLMesh(mdlMesh: MDLMesh): SCNFloor; // inherited from SCNGeometry

	static geometryWithSourcesElements(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null): SCNFloor; // inherited from SCNGeometry

	/**
	 * @since 16.0
	 */
	static geometryWithSourcesElementsSourceChannels(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null, sourceChannels: NSArray<number> | number[] | null): SCNFloor; // inherited from SCNGeometry

	/**
	 * @since 10.0
	 */
	length: number;

	/**
	 * @since 10.0
	 */
	reflectionCategoryBitMask: number;

	reflectionFalloffEnd: number;

	reflectionFalloffStart: number;

	reflectionResolutionScaleFactor: number;

	reflectivity: number;

	/**
	 * @since 10.0
	 */
	width: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNFloor.Initializers>);
}

export namespace SCNFloor {
	/** The initializer token objects SCNFloor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNGeometry extends NSObject implements NSCopying, NSSecureCoding, SCNAnimatable, SCNBoundingVolume, SCNShadable {

	static geometry(): SCNGeometry;

	/**
	 * @since 9.0
	 */
	static geometryWithMDLMesh(mdlMesh: MDLMesh): SCNGeometry;

	static geometryWithSourcesElements(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null): SCNGeometry;

	/**
	 * @since 16.0
	 */
	static geometryWithSourcesElementsSourceChannels(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null, sourceChannels: NSArray<number> | number[] | null): SCNGeometry;

	edgeCreasesElement: SCNGeometryElement | null;

	edgeCreasesSource: SCNGeometrySource | null;

	firstMaterial: SCNMaterial | null;

	readonly geometryElementCount: number;

	readonly geometryElements: NSArray<SCNGeometryElement>;

	/**
	 * @since 16.0
	 */
	readonly geometrySourceChannels: NSArray<number> | null;

	readonly geometrySources: NSArray<SCNGeometrySource>;

	levelsOfDetail: NSArray<SCNLevelOfDetail> | null;

	materials: NSArray<SCNMaterial>;

	name: string | null;

	subdivisionLevel: number;

	/**
	 * @since 11.0
	 */
	tessellator: SCNGeometryTessellator | null;

	/**
	 * @since 11.0
	 */
	wantsAdaptiveSubdivision: boolean;

	readonly animationKeys: NSArray<string>; // inherited from SCNAnimatable

	/**
	 * @since 15.0
	 */
	minimumLanguageVersion: number | null; // inherited from SCNShadable

	program: SCNProgram | null; // inherited from SCNShadable

	shaderModifiers: NSDictionary<string, string> | null; // inherited from SCNShadable

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNGeometry.Initializers>);

	addAnimationForKey(animation: SCNAnimationProtocol, key: string | null): void;

	/**
	 * @since 11.0
	 */
	addAnimationPlayerForKey(player: SCNAnimationPlayer, key: string | null): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	animationForKey(key: string): CAAnimation | null;

	/**
	 * @since 11.0
	 */
	animationPlayerForKey(key: string): SCNAnimationPlayer | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	geometryElementAtIndex(elementIndex: number): SCNGeometryElement;

	geometrySourcesForSemantic(semantic: string): NSArray<SCNGeometrySource>;

	getBoundingBoxMinMax(min: interop.Pointer | interop.Reference<SCNVector3> | ArrayBufferLike | ArrayBufferView | null, max: interop.Pointer | interop.Reference<SCNVector3> | ArrayBufferLike | ArrayBufferView | null): boolean;

	getBoundingSphereCenterRadius(center: interop.Pointer | interop.Reference<SCNVector3> | ArrayBufferLike | ArrayBufferView | null, radius: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

	handleBindingOfSymbolUsingBlock(symbol: string, block: (p1: number, p2: number, p3: SCNNode | null, p4: SCNRenderer) => void | null): void;

	handleUnbindingOfSymbolUsingBlock(symbol: string, block: (p1: number, p2: number, p3: SCNNode | null, p4: SCNRenderer) => void | null): void;

	initWithCoder(coder: NSCoder): this;

	insertMaterialAtIndex(material: SCNMaterial, index: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	isAnimationForKeyPaused(key: string): boolean;

	materialWithName(name: string): SCNMaterial | null;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	pauseAnimationForKey(key: string): void;

	removeAllAnimations(): void;

	/**
	 * @since 15.0
	 */
	removeAllAnimationsWithBlendOutDuration(duration: number): void;

	removeAnimationForKey(key: string): void;

	/**
	 * @since 11.0
	 */
	removeAnimationForKeyBlendOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	removeAnimationForKeyFadeOutDuration(key: string, duration: number): void;

	removeMaterialAtIndex(index: number): void;

	replaceMaterialAtIndexWithMaterial(index: number, material: SCNMaterial): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	resumeAnimationForKey(key: string): void;

	setBoundingBoxMinMax(min: interop.Pointer | interop.Reference<SCNVector3> | ArrayBufferLike | ArrayBufferView | null, max: interop.Pointer | interop.Reference<SCNVector3> | ArrayBufferLike | ArrayBufferView | null): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	setSpeedForAnimationKey(speed: number, key: string): void;
}

export namespace SCNGeometry {
	/** The initializer token objects SCNGeometry answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNGeometryElement extends NSObject implements NSSecureCoding {

	/**
	 * @since 14.0
	 */
	static geometryElementWithBufferPrimitiveTypePrimitiveCountBytesPerIndex(buffer: MTLBuffer, primitiveType: SCNGeometryPrimitiveType, primitiveCount: number, bytesPerIndex: number): SCNGeometryElement;

	/**
	 * @since 16.0
	 */
	static geometryElementWithBufferPrimitiveTypePrimitiveCountIndicesChannelCountInterleavedIndicesChannelsBytesPerIndex(buffer: MTLBuffer, primitiveType: SCNGeometryPrimitiveType, primitiveCount: number, indicesChannelCount: number, interleavedIndicesChannels: boolean, bytesPerIndex: number): SCNGeometryElement;

	static geometryElementWithDataPrimitiveTypePrimitiveCountBytesPerIndex(data: NSData | null, primitiveType: SCNGeometryPrimitiveType, primitiveCount: number, bytesPerIndex: number): SCNGeometryElement;

	/**
	 * @since 16.0
	 */
	static geometryElementWithDataPrimitiveTypePrimitiveCountIndicesChannelCountInterleavedIndicesChannelsBytesPerIndex(data: NSData | null, primitiveType: SCNGeometryPrimitiveType, primitiveCount: number, indicesChannelCount: number, interleavedIndicesChannels: boolean, bytesPerIndex: number): SCNGeometryElement;

	/**
	 * @since 9.0
	 */
	static geometryElementWithMDLSubmesh(mdlSubMesh: MDLSubmesh): SCNGeometryElement;

	readonly bytesPerIndex: number;

	readonly data: NSData;

	/**
	 * @since 16.0
	 */
	readonly indicesChannelCount: number;

	/**
	 * @since 16.0
	 */
	readonly interleavedIndicesChannels: boolean;

	/**
	 * @since 11.0
	 */
	maximumPointScreenSpaceRadius: number;

	/**
	 * @since 11.0
	 */
	minimumPointScreenSpaceRadius: number;

	/**
	 * @since 11.0
	 */
	pointSize: number;

	readonly primitiveCount: number;

	/**
	 * @since 11.0
	 */
	primitiveRange: NSRange;

	readonly primitiveType: SCNGeometryPrimitiveType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNGeometryElement.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SCNGeometryElement {
	/** The initializer token objects SCNGeometryElement answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum SCNGeometryPrimitiveType {

	Triangles = 0,

	TriangleStrip = 1,

	Line = 2,

	Point = 3,

	Polygon = 4
}

export class SCNGeometrySource extends NSObject implements NSSecureCoding {

	/**
	 * @since 9.0
	 */
	static geometrySourceWithBufferVertexFormatSemanticVertexCountDataOffsetDataStride(buffer: MTLBuffer, vertexFormat: MTLVertexFormat, semantic: string, vertexCount: number, offset: number, stride: number): SCNGeometrySource;

	static geometrySourceWithDataSemanticVectorCountFloatComponentsComponentsPerVectorBytesPerComponentDataOffsetDataStride(data: NSData, semantic: string, vectorCount: number, floatComponents: boolean, componentsPerVector: number, bytesPerComponent: number, offset: number, stride: number): SCNGeometrySource;

	static geometrySourceWithNormalsCount(normals: interop.Pointer | interop.Reference<SCNVector3> | ArrayBufferLike | ArrayBufferView, count: number): SCNGeometrySource;

	static geometrySourceWithTextureCoordinatesCount(texcoord: interop.Pointer | interop.Reference<CGPoint> | ArrayBufferLike | ArrayBufferView, count: number): SCNGeometrySource;

	static geometrySourceWithVerticesCount(vertices: interop.Pointer | interop.Reference<SCNVector3> | ArrayBufferLike | ArrayBufferView, count: number): SCNGeometrySource;

	readonly bytesPerComponent: number;

	readonly componentsPerVector: number;

	readonly data: NSData;

	readonly dataOffset: number;

	readonly dataStride: number;

	readonly floatComponents: boolean;

	readonly semantic: string;

	readonly vectorCount: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNGeometrySource.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SCNGeometrySource {
	/** The initializer token objects SCNGeometrySource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export var SCNGeometrySourceSemanticBoneIndices: string;

export var SCNGeometrySourceSemanticBoneWeights: string;

export var SCNGeometrySourceSemanticColor: string;

export var SCNGeometrySourceSemanticEdgeCrease: string;

export var SCNGeometrySourceSemanticNormal: string;

/**
 * @since 10.0
 */
export var SCNGeometrySourceSemanticTangent: string;

export var SCNGeometrySourceSemanticTexcoord: string;

export var SCNGeometrySourceSemanticVertex: string;

export var SCNGeometrySourceSemanticVertexCrease: string;

/**
 * @since 11.0
 */
export class SCNGeometryTessellator extends NSObject implements NSCopying, NSSecureCoding {

	adaptive: boolean;

	edgeTessellationFactor: number;

	insideTessellationFactor: number;

	maximumEdgeLength: number;

	screenSpace: boolean;

	smoothingMode: SCNTessellationSmoothingMode;

	tessellationFactorScale: number;

	tessellationPartitionMode: MTLTessellationPartitionMode;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNGeometryTessellator.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SCNGeometryTessellator {
	/** The initializer token objects SCNGeometryTessellator answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export var SCNHitTestBackFaceCullingKey: string;

export var SCNHitTestBoundingBoxOnlyKey: string;

export var SCNHitTestClipToZRangeKey: string;

export var SCNHitTestFirstFoundOnlyKey: string;

export var SCNHitTestIgnoreChildNodesKey: string;

export var SCNHitTestIgnoreHiddenNodesKey: string;

/**
 * @since 10.0
 */
export var SCNHitTestOptionCategoryBitMask: string;

/**
 * @since 13.0
 */
export var SCNHitTestOptionIgnoreLightArea: string;

/**
 * @since 11.0
 */
export var SCNHitTestOptionSearchMode: string;

export class SCNHitTestResult extends NSObject {

	/**
	 * @since 10.0
	 */
	readonly boneNode: SCNNode | null;

	readonly faceIndex: number;

	readonly geometryIndex: number;

	readonly localCoordinates: SCNVector3;

	readonly localNormal: SCNVector3;

	readonly modelTransform: SCNMatrix4;

	readonly node: SCNNode;

	/**
	 * @since 13.0
	 */
	readonly simdLocalCoordinates: interop.Reference<number>;

	/**
	 * @since 13.0
	 */
	readonly simdLocalNormal: interop.Reference<number>;

	/**
	 * @since 13.0
	 */
	readonly simdModelTransform: simd_float4x4;

	/**
	 * @since 13.0
	 */
	readonly simdWorldCoordinates: interop.Reference<number>;

	/**
	 * @since 13.0
	 */
	readonly simdWorldNormal: interop.Reference<number>;

	readonly worldCoordinates: SCNVector3;

	readonly worldNormal: SCNVector3;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SCNHitTestResult.Initializers>);

	textureCoordinatesWithMappingChannel(channel: number): CGPoint;
}

export namespace SCNHitTestResult {
	/** The initializer token objects SCNHitTestResult answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export var SCNHitTestRootNodeKey: string;

/**
 * @since 11.0
 */
export const enum SCNHitTestSearchMode {

	Closest = 0,

	All = 1,

	Any = 2
}

export var SCNHitTestSortResultsKey: string;

export class SCNIKConstraint extends SCNConstraint {

	static inverseKinematicsConstraintWithChainRootNode(chainRootNode: SCNNode): SCNIKConstraint;

	readonly chainRootNode: SCNNode;

	targetPosition: SCNVector3;

	constructor(); // inherited from NSObject

	/**
	 * @since 9.0
	 */
	constructor(o: { chainRootNode: SCNNode; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNIKConstraint.Initializers>);

	/**
	 * @since 9.0
	 */
	initWithChainRootNode(chainRootNode: SCNNode): this;

	maxAllowedRotationAngleForJoint(node: SCNNode): number;

	setMaxAllowedRotationAngleForJoint(angle: number, node: SCNNode): void;
}

export namespace SCNIKConstraint {
	/** The initializer token objects SCNIKConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { chainRootNode: SCNNode; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export const enum SCNInteractionMode {

	Fly = 0,

	OrbitTurntable = 1,

	OrbitAngleMapping = 2,

	OrbitCenteredArcball = 3,

	OrbitArcball = 4,

	Pan = 5,

	Truck = 6
}

export class SCNLevelOfDetail extends NSObject implements NSCopying, NSSecureCoding {

	static levelOfDetailWithGeometryScreenSpaceRadius(geometry: SCNGeometry | null, radius: number): SCNLevelOfDetail;

	static levelOfDetailWithGeometryWorldSpaceDistance(geometry: SCNGeometry | null, distance: number): SCNLevelOfDetail;

	readonly geometry: SCNGeometry | null;

	readonly screenSpaceRadius: number;

	readonly worldSpaceDistance: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNLevelOfDetail.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SCNLevelOfDetail {
	/** The initializer token objects SCNLevelOfDetail answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNLight extends NSObject implements NSCopying, NSSecureCoding, SCNAnimatable, SCNTechniqueSupport {

	static light(): SCNLight;

	/**
	 * @since 9.0
	 */
	static lightWithMDLLight(mdlLight: MDLLight): SCNLight;

	/**
	 * @since 10.0
	 */
	IESProfileURL: NSURL | null;

	/**
	 * @since 13.0
	 */
	areaExtents: interop.Reference<number>;

	/**
	 * @since 13.0
	 */
	areaPolygonVertices: NSArray<NSValue> | null;

	/**
	 * @since 13.0
	 */
	areaType: SCNLightAreaType;

	attenuationEndDistance: number;

	attenuationFalloffExponent: number;

	attenuationStartDistance: number;

	/**
	 * @since 11.0
	 */
	automaticallyAdjustsShadowProjection: boolean;

	castsShadow: boolean;

	categoryBitMask: number;

	color: any;

	/**
	 * @since 13.0
	 */
	doubleSided: boolean;

	/**
	 * @since 13.0
	 */
	drawsArea: boolean;

	/**
	 * @since 11.0
	 */
	forcesBackFaceCasters: boolean;

	readonly gobo: SCNMaterialProperty | null;

	/**
	 * @since 10.0
	 */
	intensity: number;

	/**
	 * @since 11.0
	 */
	maximumShadowDistance: number;

	name: string | null;

	orthographicScale: number;

	/**
	 * @since 13.0
	 */
	parallaxCenterOffset: interop.Reference<number>;

	/**
	 * @since 13.0
	 */
	parallaxCorrectionEnabled: boolean;

	/**
	 * @since 13.0
	 */
	parallaxExtentsFactor: interop.Reference<number>;

	/**
	 * @since 12.0
	 */
	readonly probeEnvironment: SCNMaterialProperty | null;

	/**
	 * @since 13.0
	 */
	probeExtents: interop.Reference<number>;

	/**
	 * @since 13.0
	 */
	probeOffset: interop.Reference<number>;

	/**
	 * @since 13.0
	 */
	probeType: SCNLightProbeType;

	/**
	 * @since 13.0
	 */
	probeUpdateType: SCNLightProbeUpdateType;

	/**
	 * @since 11.0
	 */
	sampleDistributedShadowMaps: boolean;

	shadowBias: number;

	/**
	 * @since 11.0
	 */
	shadowCascadeCount: number;

	/**
	 * @since 11.0
	 */
	shadowCascadeSplittingFactor: number;

	shadowColor: any;

	shadowMapSize: CGSize;

	shadowMode: SCNShadowMode;

	shadowRadius: number;

	shadowSampleCount: number;

	/**
	 * @since 11.0
	 */
	readonly sphericalHarmonicsCoefficients: NSData;

	spotInnerAngle: number;

	spotOuterAngle: number;

	/**
	 * @since 10.0
	 */
	temperature: number;

	type: string;

	zFar: number;

	zNear: number;

	readonly animationKeys: NSArray<string>; // inherited from SCNAnimatable

	technique: SCNTechnique | null; // inherited from SCNTechniqueSupport

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNLight.Initializers>);

	addAnimationForKey(animation: SCNAnimationProtocol, key: string | null): void;

	/**
	 * @since 11.0
	 */
	addAnimationPlayerForKey(player: SCNAnimationPlayer, key: string | null): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	animationForKey(key: string): CAAnimation | null;

	/**
	 * @since 11.0
	 */
	animationPlayerForKey(key: string): SCNAnimationPlayer | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	isAnimationForKeyPaused(key: string): boolean;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	pauseAnimationForKey(key: string): void;

	removeAllAnimations(): void;

	/**
	 * @since 15.0
	 */
	removeAllAnimationsWithBlendOutDuration(duration: number): void;

	removeAnimationForKey(key: string): void;

	/**
	 * @since 11.0
	 */
	removeAnimationForKeyBlendOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	removeAnimationForKeyFadeOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	resumeAnimationForKey(key: string): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	setSpeedForAnimationKey(speed: number, key: string): void;
}

export namespace SCNLight {
	/** The initializer token objects SCNLight answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export const enum SCNLightAreaType {

	Rectangle = 1,

	Polygon = 4
}

/**
 * @since 13.0
 */
export const enum SCNLightProbeType {

	Irradiance = 0,

	Radiance = 1
}

/**
 * @since 13.0
 */
export const enum SCNLightProbeUpdateType {

	Never = 0,

	Realtime = 1
}

export var SCNLightTypeAmbient: string;

/**
 * @since 13.0
 */
export var SCNLightTypeArea: string;

export var SCNLightTypeDirectional: string;

/**
 * @since 10.0
 */
export var SCNLightTypeIES: string;

export var SCNLightTypeOmni: string;

/**
 * @since 10.0
 */
export var SCNLightTypeProbe: string;

export var SCNLightTypeSpot: string;

export var SCNLightingModelBlinn: string;

export var SCNLightingModelConstant: string;

export var SCNLightingModelLambert: string;

export var SCNLightingModelPhong: string;

/**
 * @since 10.0
 */
export var SCNLightingModelPhysicallyBased: string;

/**
 * @since 13.0
 */
export var SCNLightingModelShadowOnly: string;

export class SCNLookAtConstraint extends SCNConstraint {

	static lookAtConstraintWithTarget(target: SCNNode | null): SCNLookAtConstraint;

	gimbalLockEnabled: boolean;

	/**
	 * @since 11.0
	 */
	localFront: SCNVector3;

	target: SCNNode | null;

	/**
	 * @since 11.0
	 */
	targetOffset: SCNVector3;

	/**
	 * @since 11.0
	 */
	worldUp: SCNVector3;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNLookAtConstraint.Initializers>);

	/**
	 * @since 10.0
	 */
	setTarget(target: SCNNode | null): void;
}

export namespace SCNLookAtConstraint {
	/** The initializer token objects SCNLookAtConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNMaterial extends NSObject implements NSCopying, NSSecureCoding, SCNAnimatable, SCNShadable {

	static material(): SCNMaterial;

	/**
	 * @since 9.0
	 */
	static materialWithMDLMaterial(mdlMaterial: MDLMaterial): SCNMaterial;

	readonly ambient: SCNMaterialProperty;

	/**
	 * @since 9.0
	 */
	readonly ambientOcclusion: SCNMaterialProperty;

	/**
	 * @since 9.0
	 */
	blendMode: SCNBlendMode;

	/**
	 * @since 13.0
	 */
	readonly clearCoat: SCNMaterialProperty;

	/**
	 * @since 13.0
	 */
	readonly clearCoatNormal: SCNMaterialProperty;

	/**
	 * @since 13.0
	 */
	readonly clearCoatRoughness: SCNMaterialProperty;

	/**
	 * @since 11.0
	 */
	colorBufferWriteMask: SCNColorMask;

	cullMode: SCNCullMode;

	readonly diffuse: SCNMaterialProperty;

	/**
	 * @since 11.0
	 */
	readonly displacement: SCNMaterialProperty;

	doubleSided: boolean;

	readonly emission: SCNMaterialProperty;

	/**
	 * @since 11.0
	 */
	fillMode: SCNFillMode;

	fresnelExponent: number;

	lightingModelName: string;

	litPerPixel: boolean;

	locksAmbientWithDiffuse: boolean;

	/**
	 * @since 10.0
	 */
	readonly metalness: SCNMaterialProperty;

	readonly multiply: SCNMaterialProperty;

	name: string | null;

	readonly normal: SCNMaterialProperty;

	readsFromDepthBuffer: boolean;

	readonly reflective: SCNMaterialProperty;

	/**
	 * @since 10.0
	 */
	readonly roughness: SCNMaterialProperty;

	/**
	 * @since 9.0
	 */
	readonly selfIllumination: SCNMaterialProperty;

	shininess: number;

	readonly specular: SCNMaterialProperty;

	transparency: number;

	transparencyMode: SCNTransparencyMode;

	readonly transparent: SCNMaterialProperty;

	writesToDepthBuffer: boolean;

	readonly animationKeys: NSArray<string>; // inherited from SCNAnimatable

	/**
	 * @since 15.0
	 */
	minimumLanguageVersion: number | null; // inherited from SCNShadable

	program: SCNProgram | null; // inherited from SCNShadable

	shaderModifiers: NSDictionary<string, string> | null; // inherited from SCNShadable

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNMaterial.Initializers>);

	addAnimationForKey(animation: SCNAnimationProtocol, key: string | null): void;

	/**
	 * @since 11.0
	 */
	addAnimationPlayerForKey(player: SCNAnimationPlayer, key: string | null): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	animationForKey(key: string): CAAnimation | null;

	/**
	 * @since 11.0
	 */
	animationPlayerForKey(key: string): SCNAnimationPlayer | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	handleBindingOfSymbolUsingBlock(symbol: string, block: (p1: number, p2: number, p3: SCNNode | null, p4: SCNRenderer) => void | null): void;

	handleUnbindingOfSymbolUsingBlock(symbol: string, block: (p1: number, p2: number, p3: SCNNode | null, p4: SCNRenderer) => void | null): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	isAnimationForKeyPaused(key: string): boolean;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	pauseAnimationForKey(key: string): void;

	removeAllAnimations(): void;

	/**
	 * @since 15.0
	 */
	removeAllAnimationsWithBlendOutDuration(duration: number): void;

	removeAnimationForKey(key: string): void;

	/**
	 * @since 11.0
	 */
	removeAnimationForKeyBlendOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	removeAnimationForKeyFadeOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	resumeAnimationForKey(key: string): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	setSpeedForAnimationKey(speed: number, key: string): void;
}

export namespace SCNMaterial {
	/** The initializer token objects SCNMaterial answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNMaterialProperty extends NSObject implements NSSecureCoding, SCNAnimatable {

	static materialPropertyWithContents(contents: any): SCNMaterialProperty;

	/**
	 * @since 17.0
	 */
	static precomputedLightingEnvironmentContentsWithDataError(data: NSData, error?: interop.Reference<NSError>): any | null;

	/**
	 * @since 17.0
	 */
	static precomputedLightingEnvironmentContentsWithURLError(url: NSURL, error?: interop.Reference<NSError>): any | null;

	/**
	 * @since 17.0
	 */
	static precomputedLightingEnvironmentDataForContentsDeviceError(contents: any, device: MTLDevice | null, error?: interop.Reference<NSError>): NSData | null;

	/**
	 * @since 8.0
	 * @deprecated 10.0
	 */
	borderColor: any | null;

	contents: any | null;

	contentsTransform: SCNMatrix4;

	intensity: number;

	magnificationFilter: SCNFilterMode;

	mappingChannel: number;

	maxAnisotropy: number;

	minificationFilter: SCNFilterMode;

	mipFilter: SCNFilterMode;

	/**
	 * @since 11.0
	 */
	textureComponents: SCNColorMask;

	wrapS: SCNWrapMode;

	wrapT: SCNWrapMode;

	readonly animationKeys: NSArray<string>; // inherited from SCNAnimatable

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNMaterialProperty.Initializers>);

	addAnimationForKey(animation: SCNAnimationProtocol, key: string | null): void;

	/**
	 * @since 11.0
	 */
	addAnimationPlayerForKey(player: SCNAnimationPlayer, key: string | null): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	animationForKey(key: string): CAAnimation | null;

	/**
	 * @since 11.0
	 */
	animationPlayerForKey(key: string): SCNAnimationPlayer | null;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	isAnimationForKeyPaused(key: string): boolean;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	pauseAnimationForKey(key: string): void;

	removeAllAnimations(): void;

	/**
	 * @since 15.0
	 */
	removeAllAnimationsWithBlendOutDuration(duration: number): void;

	removeAnimationForKey(key: string): void;

	/**
	 * @since 11.0
	 */
	removeAnimationForKeyBlendOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	removeAnimationForKeyFadeOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	resumeAnimationForKey(key: string): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	setSpeedForAnimationKey(speed: number, key: string): void;
}

export namespace SCNMaterialProperty {
	/** The initializer token objects SCNMaterialProperty answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface SCNMatrix4 {
	m11: number;
	m12: number;
	m13: number;
	m14: number;
	m21: number;
	m22: number;
	m23: number;
	m24: number;
	m31: number;
	m32: number;
	m33: number;
	m34: number;
	m41: number;
	m42: number;
	m43: number;
	m44: number;
}
export var SCNMatrix4: interop.StructType<SCNMatrix4>;

export function SCNMatrix4EqualToMatrix4(a: SCNMatrix4, b: SCNMatrix4): boolean;

export var SCNMatrix4Identity: SCNMatrix4;

export function SCNMatrix4Invert(m: SCNMatrix4): SCNMatrix4;

export function SCNMatrix4IsIdentity(m: SCNMatrix4): boolean;

export function SCNMatrix4MakeRotation(angle: number, x: number, y: number, z: number): SCNMatrix4;

export function SCNMatrix4Mult(a: SCNMatrix4, b: SCNMatrix4): SCNMatrix4;

export function SCNMatrix4Rotate(m: SCNMatrix4, angle: number, x: number, y: number, z: number): SCNMatrix4;

export function SCNMatrix4Scale(m: SCNMatrix4, sx: number, sy: number, sz: number): SCNMatrix4;

export var SCNModelTransform: string;

export var SCNModelViewProjectionTransform: string;

export var SCNModelViewTransform: string;

export class SCNMorpher extends NSObject implements NSSecureCoding, SCNAnimatable {

	calculationMode: SCNMorpherCalculationMode;

	targets: NSArray<SCNGeometry>;

	/**
	 * @since 11.0
	 */
	unifiesNormals: boolean;

	/**
	 * @since 11.0
	 */
	weights: NSArray<number>;

	readonly animationKeys: NSArray<string>; // inherited from SCNAnimatable

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNMorpher.Initializers>);

	addAnimationForKey(animation: SCNAnimationProtocol, key: string | null): void;

	/**
	 * @since 11.0
	 */
	addAnimationPlayerForKey(player: SCNAnimationPlayer, key: string | null): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	animationForKey(key: string): CAAnimation | null;

	/**
	 * @since 11.0
	 */
	animationPlayerForKey(key: string): SCNAnimationPlayer | null;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	isAnimationForKeyPaused(key: string): boolean;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	pauseAnimationForKey(key: string): void;

	removeAllAnimations(): void;

	/**
	 * @since 15.0
	 */
	removeAllAnimationsWithBlendOutDuration(duration: number): void;

	removeAnimationForKey(key: string): void;

	/**
	 * @since 11.0
	 */
	removeAnimationForKeyBlendOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	removeAnimationForKeyFadeOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	resumeAnimationForKey(key: string): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	setSpeedForAnimationKey(speed: number, key: string): void;

	setWeightForTargetAtIndex(weight: number, targetIndex: number): void;

	/**
	 * @since 11.0
	 */
	setWeightForTargetNamed(weight: number, targetName: string): void;

	weightForTargetAtIndex(targetIndex: number): number;

	/**
	 * @since 11.0
	 */
	weightForTargetNamed(targetName: string): number;
}

export namespace SCNMorpher {
	/** The initializer token objects SCNMorpher answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum SCNMorpherCalculationMode {

	Normalized = 0,

	Additive = 1
}

/**
 * @since 10.0
 */
export const enum SCNMovabilityHint {

	Fixed = 0,

	Movable = 1
}

export class SCNNode extends NSObject implements NSCopying, NSSecureCoding, SCNActionable, SCNAnimatable, SCNBoundingVolume, UIFocusItem {

	static node(): SCNNode;

	static nodeWithGeometry(geometry: SCNGeometry | null): SCNNode;

	/**
	 * @since 9.0
	 */
	static nodeWithMDLObject(mdlObject: MDLObject): SCNNode;

	/**
	 * @since 9.0
	 */
	readonly audioPlayers: NSArray<SCNAudioPlayer>;

	camera: SCNCamera | null;

	castsShadow: boolean;

	categoryBitMask: number;

	readonly childNodes: NSArray<SCNNode>;

	constraints: NSArray<SCNConstraint> | null;

	eulerAngles: SCNVector3;

	filters: NSArray<CIFilter> | null;

	/**
	 * @since 11.0
	 */
	focusBehavior: SCNNodeFocusBehavior;

	geometry: SCNGeometry | null;

	hidden: boolean;

	light: SCNLight | null;

	morpher: SCNMorpher | null;

	/**
	 * @since 10.0
	 */
	movabilityHint: SCNMovabilityHint;

	name: string | null;

	opacity: number;

	orientation: SCNVector4;

	readonly parentNode: SCNNode | null;

	readonly particleSystems: NSArray<SCNParticleSystem> | null;

	paused: boolean;

	physicsBody: SCNPhysicsBody | null;

	physicsField: SCNPhysicsField | null;

	pivot: SCNMatrix4;

	position: SCNVector3;

	readonly presentationNode: SCNNode;

	rendererDelegate: SCNNodeRendererDelegate | null;

	renderingOrder: number;

	rotation: SCNVector4;

	scale: SCNVector3;

	/**
	 * @since 11.0
	 */
	simdEulerAngles: interop.Reference<number>;

	/**
	 * @since 11.0
	 */
	simdOrientation: simd_quatf;

	/**
	 * @since 11.0
	 */
	simdPivot: simd_float4x4;

	/**
	 * @since 11.0
	 */
	simdPosition: interop.Reference<number>;

	/**
	 * @since 11.0
	 */
	simdRotation: interop.Reference<number>;

	/**
	 * @since 11.0
	 */
	simdScale: interop.Reference<number>;

	/**
	 * @since 11.0
	 */
	simdTransform: simd_float4x4;

	/**
	 * @since 11.0
	 */
	readonly simdWorldFront: interop.Reference<number>;

	/**
	 * @since 11.0
	 */
	simdWorldOrientation: simd_quatf;

	/**
	 * @since 11.0
	 */
	simdWorldPosition: interop.Reference<number>;

	/**
	 * @since 11.0
	 */
	readonly simdWorldRight: interop.Reference<number>;

	/**
	 * @since 11.0
	 */
	simdWorldTransform: simd_float4x4;

	/**
	 * @since 11.0
	 */
	readonly simdWorldUp: interop.Reference<number>;

	skinner: SCNSkinner | null;

	transform: SCNMatrix4;

	/**
	 * @since 11.0
	 */
	readonly worldFront: SCNVector3;

	/**
	 * @since 11.0
	 */
	worldOrientation: SCNVector4;

	/**
	 * @since 11.0
	 */
	worldPosition: SCNVector3;

	/**
	 * @since 11.0
	 */
	readonly worldRight: SCNVector3;

	readonly worldTransform: SCNMatrix4;

	/**
	 * @since 11.0
	 */
	readonly worldUp: SCNVector3;

	/**
	 * @since 11.0
	 */
	static readonly localFront: SCNVector3;

	/**
	 * @since 11.0
	 */
	static readonly localRight: SCNVector3;

	/**
	 * @since 11.0
	 */
	static readonly localUp: SCNVector3;

	/**
	 * @since 11.0
	 */
	static readonly simdLocalFront: interop.Reference<number>;

	/**
	 * @since 11.0
	 */
	static readonly simdLocalRight: interop.Reference<number>;

	/**
	 * @since 11.0
	 */
	static readonly simdLocalUp: interop.Reference<number>;

	readonly actionKeys: NSArray<string>; // inherited from SCNActionable

	readonly animationKeys: NSArray<string>; // inherited from SCNAnimatable

	readonly canBecomeFocused: boolean; // inherited from UIFocusItem

	/**
	 * @since 15.0
	 */
	readonly focusEffect: UIFocusEffect | null; // inherited from UIFocusItem

	/**
	 * @since 14.0
	 */
	readonly focusGroupIdentifier: string | null; // inherited from UIFocusEnvironment

	/**
	 * @since 15.0
	 */
	readonly focusGroupPriority: number; // inherited from UIFocusItem

	/**
	 * @since 12.0
	 */
	readonly focusItemContainer: UIFocusItemContainer | null; // inherited from UIFocusEnvironment

	readonly focusItemDeferralMode: UIFocusItemDeferralMode; // inherited from UIFocusItem

	/**
	 * @since 12.0
	 */
	readonly frame: CGRect; // inherited from UIFocusItem

	readonly hasActions: boolean; // inherited from SCNActionable

	/**
	 * @since 15.0
	 */
	readonly isTransparentFocusItem: boolean; // inherited from UIFocusItem

	/**
	 * @since 12.0
	 */
	readonly parentFocusEnvironment: UIFocusEnvironment | null; // inherited from UIFocusEnvironment

	readonly preferredFocusEnvironments: NSArray<UIFocusEnvironment>; // inherited from UIFocusEnvironment

	/**
	 * @since 9.0
	 * @deprecated 10.0
	 */
	readonly preferredFocusedView: UIView | null; // inherited from UIFocusEnvironment

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNNode.Initializers>);

	actionForKey(key: string): SCNAction | null;

	addAnimationForKey(animation: SCNAnimationProtocol, key: string | null): void;

	/**
	 * @since 11.0
	 */
	addAnimationPlayerForKey(player: SCNAnimationPlayer, key: string | null): void;

	/**
	 * @since 9.0
	 */
	addAudioPlayer(player: SCNAudioPlayer): void;

	addChildNode(child: SCNNode): void;

	addParticleSystem(system: SCNParticleSystem): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	animationForKey(key: string): CAAnimation | null;

	/**
	 * @since 11.0
	 */
	animationPlayerForKey(key: string): SCNAnimationPlayer | null;

	childNodeWithNameRecursively(name: string, recursively: boolean): SCNNode | null;

	childNodesPassingTest(predicate: (p1: SCNNode, p2: interop.Pointer | interop.Reference<boolean> | null) => boolean): NSArray<SCNNode>;

	clone(): this;

	convertPositionFromNode(position: SCNVector3, node: SCNNode | null): SCNVector3;

	convertPositionToNode(position: SCNVector3, node: SCNNode | null): SCNVector3;

	convertTransformFromNode(transform: SCNMatrix4, node: SCNNode | null): SCNMatrix4;

	convertTransformToNode(transform: SCNMatrix4, node: SCNNode | null): SCNMatrix4;

	/**
	 * @since 11.0
	 */
	convertVectorFromNode(vector: SCNVector3, node: SCNNode | null): SCNVector3;

	/**
	 * @since 11.0
	 */
	convertVectorToNode(vector: SCNVector3, node: SCNNode | null): SCNVector3;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 12.0
	 */
	didHintFocusMovement(hint: UIFocusMovementHint): void;

	didUpdateFocusInContextWithAnimationCoordinator(context: UIFocusUpdateContext, coordinator: UIFocusAnimationCoordinator): void;

	encodeWithCoder(coder: NSCoder): void;

	enumerateChildNodesUsingBlock(block: (p1: SCNNode, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 10.0
	 */
	enumerateHierarchyUsingBlock(block: (p1: SCNNode, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	flattenedClone(): this;

	getBoundingBoxMinMax(min: interop.Pointer | interop.Reference<SCNVector3> | ArrayBufferLike | ArrayBufferView | null, max: interop.Pointer | interop.Reference<SCNVector3> | ArrayBufferLike | ArrayBufferView | null): boolean;

	getBoundingSphereCenterRadius(center: interop.Pointer | interop.Reference<SCNVector3> | ArrayBufferLike | ArrayBufferView | null, radius: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): boolean;

	hitTestWithSegmentFromPointToPointOptions(pointA: SCNVector3, pointB: SCNVector3, options: NSDictionary<string, any> | null): NSArray<SCNHitTestResult>;

	initWithCoder(coder: NSCoder): this;

	insertChildNodeAtIndex(child: SCNNode, index: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	isAnimationForKeyPaused(key: string): boolean;

	/**
	 * @since 11.0
	 */
	localRotateBy(rotation: SCNVector4): void;

	/**
	 * @since 11.0
	 */
	localTranslateBy(translation: SCNVector3): void;

	/**
	 * @since 11.0
	 */
	lookAt(worldTarget: SCNVector3): void;

	/**
	 * @since 11.0
	 */
	lookAtUpLocalFront(worldTarget: SCNVector3, worldUp: SCNVector3, localFront: SCNVector3): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	pauseAnimationForKey(key: string): void;

	removeActionForKey(key: string): void;

	removeAllActions(): void;

	removeAllAnimations(): void;

	/**
	 * @since 15.0
	 */
	removeAllAnimationsWithBlendOutDuration(duration: number): void;

	/**
	 * @since 9.0
	 */
	removeAllAudioPlayers(): void;

	removeAllParticleSystems(): void;

	removeAnimationForKey(key: string): void;

	/**
	 * @since 11.0
	 */
	removeAnimationForKeyBlendOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	removeAnimationForKeyFadeOutDuration(key: string, duration: number): void;

	/**
	 * @since 9.0
	 */
	removeAudioPlayer(player: SCNAudioPlayer): void;

	removeFromParentNode(): void;

	removeParticleSystem(system: SCNParticleSystem): void;

	replaceChildNodeWith(oldChild: SCNNode, newChild: SCNNode): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	resumeAnimationForKey(key: string): void;

	/**
	 * @since 11.0
	 */
	rotateByAroundTarget(worldRotation: SCNVector4, worldTarget: SCNVector3): void;

	runAction(action: SCNAction): void;

	runActionCompletionHandler(action: SCNAction, block: () => void | null): void;

	runActionForKey(action: SCNAction, key: string | null): void;

	runActionForKeyCompletionHandler(action: SCNAction, key: string | null, block: () => void | null): void;

	setBoundingBoxMinMax(min: interop.Pointer | interop.Reference<SCNVector3> | ArrayBufferLike | ArrayBufferView | null, max: interop.Pointer | interop.Reference<SCNVector3> | ArrayBufferLike | ArrayBufferView | null): void;

	setNeedsFocusUpdate(): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	setSpeedForAnimationKey(speed: number, key: string): void;

	/**
	 * @since 11.0
	 */
	setWorldTransform(worldTransform: SCNMatrix4): void;

	shouldUpdateFocusInContext(context: UIFocusUpdateContext): boolean;

	/**
	 * @since 11.0
	 */
	simdConvertPositionFromNode(position: interop.Reference<number>, node: SCNNode | null): interop.Reference<number>;

	/**
	 * @since 11.0
	 */
	simdConvertPositionToNode(position: interop.Reference<number>, node: SCNNode | null): interop.Reference<number>;

	/**
	 * @since 11.0
	 */
	simdConvertTransformFromNode(transform: simd_float4x4, node: SCNNode | null): simd_float4x4;

	/**
	 * @since 11.0
	 */
	simdConvertTransformToNode(transform: simd_float4x4, node: SCNNode | null): simd_float4x4;

	/**
	 * @since 11.0
	 */
	simdConvertVectorFromNode(vector: interop.Reference<number>, node: SCNNode | null): interop.Reference<number>;

	/**
	 * @since 11.0
	 */
	simdConvertVectorToNode(vector: interop.Reference<number>, node: SCNNode | null): interop.Reference<number>;

	/**
	 * @since 11.0
	 */
	simdLocalRotateBy(rotation: simd_quatf): void;

	/**
	 * @since 11.0
	 */
	simdLocalTranslateBy(translation: interop.Reference<number>): void;

	/**
	 * @since 11.0
	 */
	simdLookAt(worldTarget: interop.Reference<number>): void;

	/**
	 * @since 11.0
	 */
	simdLookAtUpLocalFront(worldTarget: interop.Reference<number>, worldUp: interop.Reference<number>, localFront: interop.Reference<number>): void;

	/**
	 * @since 11.0
	 */
	simdRotateByAroundTarget(worldRotation: simd_quatf, worldTarget: interop.Reference<number>): void;

	updateFocusIfNeeded(): void;
}

export namespace SCNNode {
	/** The initializer token objects SCNNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export const enum SCNNodeFocusBehavior {

	None = 0,

	Occluding = 1,

	Focusable = 2
}

export interface SCNNodeRendererDelegate extends NSObjectProtocol {

	renderNodeRendererArguments?(node: SCNNode, renderer: SCNRenderer, _arguments: NSDictionary<string, any>): void;
}
export var SCNNodeRendererDelegate: {

	prototype: SCNNodeRendererDelegate;
};

export var SCNNormalTransform: string;

export const enum SCNParticleBirthDirection {

	Constant = 0,

	SurfaceNormal = 1,

	Random = 2
}

export const enum SCNParticleBirthLocation {

	Surface = 0,

	Volume = 1,

	Vertex = 2
}

export const enum SCNParticleBlendMode {

	Additive = 0,

	Subtract = 1,

	Multiply = 2,

	Screen = 3,

	Alpha = 4,

	Replace = 5
}

export const enum SCNParticleEvent {

	Birth = 0,

	Death = 1,

	Collision = 2
}

export const enum SCNParticleImageSequenceAnimationMode {

	Repeat = 0,

	Clamp = 1,

	AutoReverse = 2
}

export const enum SCNParticleInputMode {

	OverLife = 0,

	OverDistance = 1,

	OverOtherProperty = 2
}

export const enum SCNParticleModifierStage {

	PreDynamics = 0,

	PostDynamics = 1,

	PreCollision = 2,

	PostCollision = 3
}

export const enum SCNParticleOrientationMode {

	BillboardScreenAligned = 0,

	BillboardViewAligned = 1,

	Free = 2,

	BillboardYAligned = 3
}

export var SCNParticlePropertyAngle: string;

export var SCNParticlePropertyAngularVelocity: string;

export var SCNParticlePropertyBounce: string;

export var SCNParticlePropertyCharge: string;

export var SCNParticlePropertyColor: string;

export var SCNParticlePropertyContactNormal: string;

export var SCNParticlePropertyContactPoint: string;

export class SCNParticlePropertyController extends NSObject implements NSCopying, NSSecureCoding {

	static controllerWithAnimation(animation: CAAnimation): SCNParticlePropertyController;

	animation: CAAnimation;

	inputBias: number;

	inputMode: SCNParticleInputMode;

	inputOrigin: SCNNode | null;

	inputProperty: string | null;

	inputScale: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNParticlePropertyController.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SCNParticlePropertyController {
	/** The initializer token objects SCNParticlePropertyController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export var SCNParticlePropertyFrame: string;

export var SCNParticlePropertyFrameRate: string;

export var SCNParticlePropertyFriction: string;

export var SCNParticlePropertyLife: string;

export var SCNParticlePropertyOpacity: string;

export var SCNParticlePropertyPosition: string;

export var SCNParticlePropertyRotationAxis: string;

export var SCNParticlePropertySize: string;

export var SCNParticlePropertyVelocity: string;

export const enum SCNParticleSortingMode {

	None = 0,

	ProjectedDepth = 1,

	Distance = 2,

	OldestFirst = 3,

	YoungestFirst = 4
}

export class SCNParticleSystem extends NSObject implements NSCopying, NSSecureCoding, SCNAnimatable {

	static particleSystem(): SCNParticleSystem;

	static particleSystemNamedInDirectory(name: string, directory: string | null): SCNParticleSystem;

	acceleration: SCNVector3;

	affectedByGravity: boolean;

	affectedByPhysicsFields: boolean;

	birthDirection: SCNParticleBirthDirection;

	birthLocation: SCNParticleBirthLocation;

	birthRate: number;

	birthRateVariation: number;

	blackPassEnabled: boolean;

	blendMode: SCNParticleBlendMode;

	colliderNodes: NSArray<SCNNode> | null;

	dampingFactor: number;

	emissionDuration: number;

	emissionDurationVariation: number;

	emitterShape: SCNGeometry | null;

	emittingDirection: SCNVector3;

	fresnelExponent: number;

	idleDuration: number;

	idleDurationVariation: number;

	imageSequenceAnimationMode: SCNParticleImageSequenceAnimationMode;

	imageSequenceColumnCount: number;

	imageSequenceFrameRate: number;

	imageSequenceFrameRateVariation: number;

	imageSequenceInitialFrame: number;

	imageSequenceInitialFrameVariation: number;

	imageSequenceRowCount: number;

	lightingEnabled: boolean;

	local: boolean;

	loops: boolean;

	/**
	 * @since 11.0
	 */
	orientationDirection: SCNVector3;

	orientationMode: SCNParticleOrientationMode;

	particleAngle: number;

	particleAngleVariation: number;

	particleAngularVelocity: number;

	particleAngularVelocityVariation: number;

	particleBounce: number;

	particleBounceVariation: number;

	particleCharge: number;

	particleChargeVariation: number;

	particleColor: UIColor;

	particleColorVariation: SCNVector4;

	particleDiesOnCollision: boolean;

	particleFriction: number;

	particleFrictionVariation: number;

	particleImage: any | null;

	/**
	 * @since 11.0
	 */
	particleIntensity: number;

	/**
	 * @since 11.0
	 */
	particleIntensityVariation: number;

	particleLifeSpan: number;

	particleLifeSpanVariation: number;

	particleMass: number;

	particleMassVariation: number;

	particleSize: number;

	particleSizeVariation: number;

	particleVelocity: number;

	particleVelocityVariation: number;

	propertyControllers: NSDictionary<string, SCNParticlePropertyController> | null;

	sortingMode: SCNParticleSortingMode;

	speedFactor: number;

	spreadingAngle: number;

	stretchFactor: number;

	systemSpawnedOnCollision: SCNParticleSystem | null;

	systemSpawnedOnDying: SCNParticleSystem | null;

	systemSpawnedOnLiving: SCNParticleSystem | null;

	warmupDuration: number;

	/**
	 * @since 15.0
	 */
	writesToDepthBuffer: boolean;

	readonly animationKeys: NSArray<string>; // inherited from SCNAnimatable

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNParticleSystem.Initializers>);

	addAnimationForKey(animation: SCNAnimationProtocol, key: string | null): void;

	/**
	 * @since 11.0
	 */
	addAnimationPlayerForKey(player: SCNAnimationPlayer, key: string | null): void;

	addModifierForPropertiesAtStageWithBlock(properties: NSArray<string> | string[], stage: SCNParticleModifierStage, block: (p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null, p2: interop.Pointer | interop.Reference<number> | null, p3: number, p4: number, p5: number) => void): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	animationForKey(key: string): CAAnimation | null;

	/**
	 * @since 11.0
	 */
	animationPlayerForKey(key: string): SCNAnimationPlayer | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	handleEventForPropertiesWithBlock(event: SCNParticleEvent, properties: NSArray<string> | string[], block: (p1: interop.Pointer | interop.Reference<interop.Pointer | interop.Reference<any> | null> | null, p2: interop.Pointer | interop.Reference<number> | null, p3: interop.Pointer | interop.Reference<number> | null, p4: number) => void): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	isAnimationForKeyPaused(key: string): boolean;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	pauseAnimationForKey(key: string): void;

	removeAllAnimations(): void;

	/**
	 * @since 15.0
	 */
	removeAllAnimationsWithBlendOutDuration(duration: number): void;

	removeAllModifiers(): void;

	removeAnimationForKey(key: string): void;

	/**
	 * @since 11.0
	 */
	removeAnimationForKeyBlendOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	removeAnimationForKeyFadeOutDuration(key: string, duration: number): void;

	removeModifiersOfStage(stage: SCNParticleModifierStage): void;

	reset(): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	resumeAnimationForKey(key: string): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	setSpeedForAnimationKey(speed: number, key: string): void;
}

export namespace SCNParticleSystem {
	/** The initializer token objects SCNParticleSystem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNPhysicsBallSocketJoint extends SCNPhysicsBehavior {

	static jointWithBodyAAnchorABodyBAnchorB(bodyA: SCNPhysicsBody, anchorA: SCNVector3, bodyB: SCNPhysicsBody, anchorB: SCNVector3): SCNPhysicsBallSocketJoint;

	static jointWithBodyAnchor(body: SCNPhysicsBody, anchor: SCNVector3): SCNPhysicsBallSocketJoint;

	anchorA: SCNVector3;

	anchorB: SCNVector3;

	readonly bodyA: SCNPhysicsBody;

	readonly bodyB: SCNPhysicsBody | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNPhysicsBallSocketJoint.Initializers>);
}

export namespace SCNPhysicsBallSocketJoint {
	/** The initializer token objects SCNPhysicsBallSocketJoint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNPhysicsBehavior extends NSObject implements NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNPhysicsBehavior.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SCNPhysicsBehavior {
	/** The initializer token objects SCNPhysicsBehavior answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNPhysicsBody extends NSObject implements NSCopying, NSSecureCoding {

	static bodyWithTypeShape(type: SCNPhysicsBodyType, shape: SCNPhysicsShape | null): SCNPhysicsBody;

	static dynamicBody(): SCNPhysicsBody;

	static kinematicBody(): SCNPhysicsBody;

	static staticBody(): SCNPhysicsBody;

	/**
	 * @since 9.0
	 */
	affectedByGravity: boolean;

	allowsResting: boolean;

	angularDamping: number;

	/**
	 * @since 12.0
	 */
	angularRestingThreshold: number;

	angularVelocity: SCNVector4;

	angularVelocityFactor: SCNVector3;

	categoryBitMask: number;

	/**
	 * @since 12.0
	 */
	centerOfMassOffset: SCNVector3;

	charge: number;

	collisionBitMask: number;

	/**
	 * @since 9.0
	 */
	contactTestBitMask: number;

	/**
	 * @since 12.0
	 */
	continuousCollisionDetectionThreshold: number;

	damping: number;

	friction: number;

	readonly isResting: boolean;

	/**
	 * @since 12.0
	 */
	linearRestingThreshold: number;

	mass: number;

	/**
	 * @since 9.0
	 */
	momentOfInertia: SCNVector3;

	physicsShape: SCNPhysicsShape | null;

	restitution: number;

	rollingFriction: number;

	type: SCNPhysicsBodyType;

	/**
	 * @since 9.0
	 */
	usesDefaultMomentOfInertia: boolean;

	velocity: SCNVector3;

	velocityFactor: SCNVector3;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNPhysicsBody.Initializers>);

	applyForceAtPositionImpulse(direction: SCNVector3, position: SCNVector3, impulse: boolean): void;

	applyForceImpulse(direction: SCNVector3, impulse: boolean): void;

	applyTorqueImpulse(torque: SCNVector4, impulse: boolean): void;

	clearAllForces(): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	resetTransform(): void;

	/**
	 * @since 12.0
	 */
	setResting(resting: boolean): void;
}

export namespace SCNPhysicsBody {
	/** The initializer token objects SCNPhysicsBody answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum SCNPhysicsBodyType {

	Static = 0,

	Dynamic = 1,

	Kinematic = 2
}

export const enum SCNPhysicsCollisionCategory {

	Default = 1,

	Static = 2,

	All = -1
}

/**
 * @since 11.0
 */
export class SCNPhysicsConeTwistJoint extends SCNPhysicsBehavior {

	static jointWithBodyAFrameABodyBFrameB(bodyA: SCNPhysicsBody, frameA: SCNMatrix4, bodyB: SCNPhysicsBody, frameB: SCNMatrix4): SCNPhysicsConeTwistJoint;

	static jointWithBodyFrame(body: SCNPhysicsBody, frame: SCNMatrix4): SCNPhysicsConeTwistJoint;

	readonly bodyA: SCNPhysicsBody;

	readonly bodyB: SCNPhysicsBody | null;

	frameA: SCNMatrix4;

	frameB: SCNMatrix4;

	maximumAngularLimit1: number;

	maximumAngularLimit2: number;

	maximumTwistAngle: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNPhysicsConeTwistJoint.Initializers>);
}

export namespace SCNPhysicsConeTwistJoint {
	/** The initializer token objects SCNPhysicsConeTwistJoint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNPhysicsContact extends NSObject {

	readonly collisionImpulse: number;

	readonly contactNormal: SCNVector3;

	readonly contactPoint: SCNVector3;

	readonly nodeA: SCNNode;

	readonly nodeB: SCNNode;

	readonly penetrationDistance: number;

	/**
	 * @since 11.0
	 */
	readonly sweepTestFraction: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SCNPhysicsContact.Initializers>);
}

export namespace SCNPhysicsContact {
	/** The initializer token objects SCNPhysicsContact answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface SCNPhysicsContactDelegate extends NSObjectProtocol {

	physicsWorldDidBeginContact?(world: SCNPhysicsWorld, contact: SCNPhysicsContact): void;

	physicsWorldDidEndContact?(world: SCNPhysicsWorld, contact: SCNPhysicsContact): void;

	physicsWorldDidUpdateContact?(world: SCNPhysicsWorld, contact: SCNPhysicsContact): void;
}
export var SCNPhysicsContactDelegate: {

	prototype: SCNPhysicsContactDelegate;
};

export class SCNPhysicsField extends NSObject implements NSCopying, NSSecureCoding {

	static customFieldWithEvaluationBlock(block: (p1: SCNVector3, p2: SCNVector3, p3: number, p4: number, p5: number) => SCNVector3): SCNPhysicsField;

	static dragField(): SCNPhysicsField;

	static electricField(): SCNPhysicsField;

	static linearGravityField(): SCNPhysicsField;

	static magneticField(): SCNPhysicsField;

	static noiseFieldWithSmoothnessAnimationSpeed(smoothness: number, speed: number): SCNPhysicsField;

	static radialGravityField(): SCNPhysicsField;

	static springField(): SCNPhysicsField;

	static turbulenceFieldWithSmoothnessAnimationSpeed(smoothness: number, speed: number): SCNPhysicsField;

	static vortexField(): SCNPhysicsField;

	active: boolean;

	categoryBitMask: number;

	direction: SCNVector3;

	exclusive: boolean;

	falloffExponent: number;

	halfExtent: SCNVector3;

	minimumDistance: number;

	offset: SCNVector3;

	scope: SCNPhysicsFieldScope;

	strength: number;

	usesEllipsoidalExtent: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNPhysicsField.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SCNPhysicsField {
	/** The initializer token objects SCNPhysicsField answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum SCNPhysicsFieldScope {

	InsideExtent = 0,

	OutsideExtent = 1
}

export class SCNPhysicsHingeJoint extends SCNPhysicsBehavior {

	static jointWithBodyAAxisAAnchorABodyBAxisBAnchorB(bodyA: SCNPhysicsBody, axisA: SCNVector3, anchorA: SCNVector3, bodyB: SCNPhysicsBody, axisB: SCNVector3, anchorB: SCNVector3): SCNPhysicsHingeJoint;

	static jointWithBodyAxisAnchor(body: SCNPhysicsBody, axis: SCNVector3, anchor: SCNVector3): SCNPhysicsHingeJoint;

	anchorA: SCNVector3;

	anchorB: SCNVector3;

	axisA: SCNVector3;

	axisB: SCNVector3;

	readonly bodyA: SCNPhysicsBody;

	readonly bodyB: SCNPhysicsBody | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNPhysicsHingeJoint.Initializers>);
}

export namespace SCNPhysicsHingeJoint {
	/** The initializer token objects SCNPhysicsHingeJoint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNPhysicsShape extends NSObject implements NSCopying, NSSecureCoding {

	static shapeWithGeometryOptions(geometry: SCNGeometry, options: NSDictionary<string, any> | null): SCNPhysicsShape;

	static shapeWithNodeOptions(node: SCNNode, options: NSDictionary<string, any> | null): SCNPhysicsShape;

	static shapeWithShapesTransforms(shapes: NSArray<SCNPhysicsShape> | SCNPhysicsShape[], transforms: NSArray<NSValue> | NSValue[] | null): SCNPhysicsShape;

	/**
	 * @since 9.0
	 */
	readonly options: NSDictionary<string, any> | null;

	/**
	 * @since 9.0
	 */
	readonly sourceObject: any;

	/**
	 * @since 9.0
	 */
	readonly transforms: NSArray<NSValue> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNPhysicsShape.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SCNPhysicsShape {
	/** The initializer token objects SCNPhysicsShape answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export var SCNPhysicsShapeKeepAsCompoundKey: string;

/**
 * @since 10.0
 */
export var SCNPhysicsShapeOptionCollisionMargin: string;

export var SCNPhysicsShapeScaleKey: string;

export var SCNPhysicsShapeTypeBoundingBox: string;

export var SCNPhysicsShapeTypeConcavePolyhedron: string;

export var SCNPhysicsShapeTypeConvexHull: string;

export var SCNPhysicsShapeTypeKey: string;

export class SCNPhysicsSliderJoint extends SCNPhysicsBehavior {

	static jointWithBodyAAxisAAnchorABodyBAxisBAnchorB(bodyA: SCNPhysicsBody, axisA: SCNVector3, anchorA: SCNVector3, bodyB: SCNPhysicsBody, axisB: SCNVector3, anchorB: SCNVector3): SCNPhysicsSliderJoint;

	static jointWithBodyAxisAnchor(body: SCNPhysicsBody, axis: SCNVector3, anchor: SCNVector3): SCNPhysicsSliderJoint;

	anchorA: SCNVector3;

	anchorB: SCNVector3;

	axisA: SCNVector3;

	axisB: SCNVector3;

	readonly bodyA: SCNPhysicsBody;

	readonly bodyB: SCNPhysicsBody | null;

	maximumAngularLimit: number;

	maximumLinearLimit: number;

	minimumAngularLimit: number;

	minimumLinearLimit: number;

	motorMaximumForce: number;

	motorMaximumTorque: number;

	motorTargetAngularVelocity: number;

	motorTargetLinearVelocity: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNPhysicsSliderJoint.Initializers>);
}

export namespace SCNPhysicsSliderJoint {
	/** The initializer token objects SCNPhysicsSliderJoint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export var SCNPhysicsTestBackfaceCullingKey: string;

export var SCNPhysicsTestCollisionBitMaskKey: string;

export var SCNPhysicsTestSearchModeAll: string;

export var SCNPhysicsTestSearchModeAny: string;

export var SCNPhysicsTestSearchModeClosest: string;

export var SCNPhysicsTestSearchModeKey: string;

export class SCNPhysicsVehicle extends SCNPhysicsBehavior {

	static vehicleWithChassisBodyWheels(chassisBody: SCNPhysicsBody, wheels: NSArray<SCNPhysicsVehicleWheel> | SCNPhysicsVehicleWheel[]): SCNPhysicsVehicle;

	readonly chassisBody: SCNPhysicsBody;

	readonly speedInKilometersPerHour: number;

	readonly wheels: NSArray<SCNPhysicsVehicleWheel>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNPhysicsVehicle.Initializers>);

	applyBrakingForceForWheelAtIndex(value: number, index: number): void;

	applyEngineForceForWheelAtIndex(value: number, index: number): void;

	setSteeringAngleForWheelAtIndex(value: number, index: number): void;
}

export namespace SCNPhysicsVehicle {
	/** The initializer token objects SCNPhysicsVehicle answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNPhysicsVehicleWheel extends NSObject implements NSCopying, NSSecureCoding {

	static wheelWithNode(node: SCNNode): SCNPhysicsVehicleWheel;

	axle: SCNVector3;

	connectionPosition: SCNVector3;

	frictionSlip: number;

	maximumSuspensionForce: number;

	maximumSuspensionTravel: number;

	readonly node: SCNNode;

	radius: number;

	steeringAxis: SCNVector3;

	suspensionCompression: number;

	suspensionDamping: number;

	suspensionRestLength: number;

	suspensionStiffness: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNPhysicsVehicleWheel.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SCNPhysicsVehicleWheel {
	/** The initializer token objects SCNPhysicsVehicleWheel answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNPhysicsWorld extends NSObject implements NSSecureCoding {

	readonly allBehaviors: NSArray<SCNPhysicsBehavior>;

	contactDelegate: SCNPhysicsContactDelegate | null;

	gravity: SCNVector3;

	speed: number;

	timeStep: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNPhysicsWorld.Initializers>);

	addBehavior(behavior: SCNPhysicsBehavior): void;

	contactTestBetweenBodyAndBodyOptions(bodyA: SCNPhysicsBody, bodyB: SCNPhysicsBody, options: NSDictionary<string, any> | null): NSArray<SCNPhysicsContact>;

	contactTestWithBodyOptions(body: SCNPhysicsBody, options: NSDictionary<string, any> | null): NSArray<SCNPhysicsContact>;

	convexSweepTestWithShapeFromTransformToTransformOptions(shape: SCNPhysicsShape, from: SCNMatrix4, to: SCNMatrix4, options: NSDictionary<string, any> | null): NSArray<SCNPhysicsContact>;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	rayTestWithSegmentFromPointToPointOptions(origin: SCNVector3, dest: SCNVector3, options: NSDictionary<string, any> | null): NSArray<SCNHitTestResult>;

	removeAllBehaviors(): void;

	removeBehavior(behavior: SCNPhysicsBehavior): void;

	updateCollisionPairs(): void;
}

export namespace SCNPhysicsWorld {
	/** The initializer token objects SCNPhysicsWorld answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNPlane extends SCNGeometry {

	static geometry(): SCNPlane; // inherited from SCNGeometry

	/**
	 * @since 9.0
	 */
	static geometryWithMDLMesh(mdlMesh: MDLMesh): SCNPlane; // inherited from SCNGeometry

	static geometryWithSourcesElements(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null): SCNPlane; // inherited from SCNGeometry

	/**
	 * @since 16.0
	 */
	static geometryWithSourcesElementsSourceChannels(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null, sourceChannels: NSArray<number> | number[] | null): SCNPlane; // inherited from SCNGeometry

	static planeWithWidthHeight(width: number, height: number): SCNPlane;

	cornerRadius: number;

	cornerSegmentCount: number;

	height: number;

	heightSegmentCount: number;

	width: number;

	widthSegmentCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNPlane.Initializers>);
}

export namespace SCNPlane {
	/** The initializer token objects SCNPlane answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export var SCNPreferLowPowerDeviceKey: string;

/**
 * @since 9.0
 */
export var SCNPreferredDeviceKey: string;

/**
 * @since 9.0
 */
export var SCNPreferredRenderingAPIKey: string;

export class SCNProgram extends NSObject implements NSCopying, NSSecureCoding {

	static program(): SCNProgram;

	delegate: SCNProgramDelegate | null;

	/**
	 * @since 9.0
	 */
	fragmentFunctionName: string | null;

	fragmentShader: string | null;

	/**
	 * @since 9.0
	 */
	library: MTLLibrary | null;

	opaque: boolean;

	/**
	 * @since 9.0
	 */
	vertexFunctionName: string | null;

	vertexShader: string | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNProgram.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 9.0
	 */
	handleBindingOfBufferNamedFrequencyUsingBlock(name: string, frequency: SCNBufferFrequency, block: (p1: SCNBufferStream, p2: SCNNode, p3: SCNShadable, p4: SCNRenderer) => void): void;

	initWithCoder(coder: NSCoder): this;

	semanticForSymbol(symbol: string): string | null;

	setSemanticForSymbolOptions(semantic: string | null, symbol: string, options: NSDictionary<string, any> | null): void;
}

export namespace SCNProgram {
	/** The initializer token objects SCNProgram answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const SCNProgramCompilationError: number;

export interface SCNProgramDelegate extends NSObjectProtocol {

	programHandleError?(program: SCNProgram, error: NSError): void;
}
export var SCNProgramDelegate: {

	prototype: SCNProgramDelegate;
};

export var SCNProgramMappingChannelKey: string;

export var SCNProjectionTransform: string;

export class SCNPyramid extends SCNGeometry {

	static geometry(): SCNPyramid; // inherited from SCNGeometry

	/**
	 * @since 9.0
	 */
	static geometryWithMDLMesh(mdlMesh: MDLMesh): SCNPyramid; // inherited from SCNGeometry

	static geometryWithSourcesElements(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null): SCNPyramid; // inherited from SCNGeometry

	/**
	 * @since 16.0
	 */
	static geometryWithSourcesElementsSourceChannels(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null, sourceChannels: NSArray<number> | number[] | null): SCNPyramid; // inherited from SCNGeometry

	static pyramidWithWidthHeightLength(width: number, height: number, length: number): SCNPyramid;

	height: number;

	heightSegmentCount: number;

	length: number;

	lengthSegmentCount: number;

	width: number;

	widthSegmentCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNPyramid.Initializers>);
}

export namespace SCNPyramid {
	/** The initializer token objects SCNPyramid answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export const enum SCNReferenceLoadingPolicy {

	Immediate = 0,

	OnDemand = 1
}

/**
 * @since 9.0
 */
export class SCNReferenceNode extends SCNNode {

	static node(): SCNReferenceNode; // inherited from SCNNode

	/**
	 * @since 9.0
	 */
	static nodeWithMDLObject(mdlObject: MDLObject): SCNReferenceNode; // inherited from SCNNode

	static referenceNodeWithURL(referenceURL: NSURL): SCNReferenceNode;

	readonly loaded: boolean;

	loadingPolicy: SCNReferenceLoadingPolicy;

	referenceURL: NSURL;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { URL: NSURL; });

	constructor(args: interop.Args<{}, SCNReferenceNode.Initializers>);

	initWithURL(referenceURL: NSURL): this;

	load(): void;

	unload(): void;
}

export namespace SCNReferenceNode {
	/** The initializer token objects SCNReferenceNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { URL: NSURL; };
}

export class SCNRenderer extends NSObject implements SCNSceneRenderer, SCNTechniqueSupport {

	static rendererWithContextOptions(context: EAGLContext | null, options: NSDictionary<any, any> | null): SCNRenderer;

	/**
	 * @since 9.0
	 */
	static rendererWithDeviceOptions(device: MTLDevice | null, options: NSDictionary<any, any> | null): SCNRenderer;

	readonly nextFrameTime: number;

	/**
	 * @since 9.0
	 */
	readonly audioEngine: AVAudioEngine; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly audioEnvironmentNode: AVAudioEnvironmentNode; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	audioListener: SCNNode | null; // inherited from SCNSceneRenderer

	autoenablesDefaultLighting: boolean; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly colorPixelFormat: MTLPixelFormat; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly commandQueue: MTLCommandQueue | null; // inherited from SCNSceneRenderer

	readonly context: interop.Pointer | interop.Reference<any> | null; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly currentRenderCommandEncoder: MTLRenderCommandEncoder | null; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly currentRenderPassDescriptor: MTLRenderPassDescriptor; // inherited from SCNSceneRenderer

	/**
	 * @since 13.0
	 */
	readonly currentViewport: CGRect; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	debugOptions: SCNDebugOptions; // inherited from SCNSceneRenderer

	delegate: SCNSceneRendererDelegate | null; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly depthPixelFormat: MTLPixelFormat; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly device: MTLDevice | null; // inherited from SCNSceneRenderer

	jitteringEnabled: boolean; // inherited from SCNSceneRenderer

	loops: boolean; // inherited from SCNSceneRenderer

	overlaySKScene: SKScene | null; // inherited from SCNSceneRenderer

	playing: boolean; // inherited from SCNSceneRenderer

	pointOfView: SCNNode | null; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly renderingAPI: SCNRenderingAPI; // inherited from SCNSceneRenderer

	scene: SCNScene | null; // inherited from SCNSceneRenderer

	sceneTime: number; // inherited from SCNSceneRenderer

	showsStatistics: boolean; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly stencilPixelFormat: MTLPixelFormat; // inherited from SCNSceneRenderer

	technique: SCNTechnique | null; // inherited from SCNTechniqueSupport

	/**
	 * @since 13.0
	 */
	temporalAntialiasingEnabled: boolean; // inherited from SCNSceneRenderer

	/**
	 * @since 13.0
	 */
	usesReverseZ: boolean; // inherited from SCNSceneRenderer

	/**
	 * @since 17.0
	 */
	readonly workingColorSpace: any; // inherited from SCNSceneRenderer

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SCNRenderer.Initializers>);

	hitTestOptions(point: CGPoint, options: NSDictionary<string, any> | null): NSArray<SCNHitTestResult>;

	isNodeInsideFrustumWithPointOfView(node: SCNNode, pointOfView: SCNNode): boolean;

	/**
	 * @since 9.0
	 */
	nodesInsideFrustumWithPointOfView(pointOfView: SCNNode): NSArray<SCNNode>;

	prepareObjectShouldAbortBlock(object: any, block: () => boolean | null): boolean;

	prepareObjectsWithCompletionHandler(objects: NSArray<any> | any[], completionHandler: (p1: boolean) => void | null): void;

	/**
	 * @since 9.0
	 */
	presentSceneWithTransitionIncomingPointOfViewCompletionHandler(scene: SCNScene, transition: SKTransition, pointOfView: SCNNode | null, completionHandler: () => void | null): void;

	projectPoint(point: SCNVector3): SCNVector3;

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	render(): void;

	renderAtTime(time: number): void;

	/**
	 * @since 9.0
	 */
	renderAtTimeViewportCommandBufferPassDescriptor(time: number, viewport: CGRect, commandBuffer: MTLCommandBuffer, renderPassDescriptor: MTLRenderPassDescriptor): void;

	/**
	 * @since 11.0
	 */
	renderWithViewportCommandBufferPassDescriptor(viewport: CGRect, commandBuffer: MTLCommandBuffer, renderPassDescriptor: MTLRenderPassDescriptor): void;

	/**
	 * @since 10.0
	 */
	snapshotAtTimeWithSizeAntialiasingMode(time: number, size: CGSize, antialiasingMode: SCNAntialiasingMode): UIImage;

	unprojectPoint(point: SCNVector3): SCNVector3;

	/**
	 * @since 11.0
	 */
	updateAtTime(time: number): void;

	/**
	 * @since 10.0
	 */
	updateProbesAtTime(lightProbes: NSArray<SCNNode> | SCNNode[], time: number): void;
}

export namespace SCNRenderer {
	/** The initializer token objects SCNRenderer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 9.0
 */
export const enum SCNRenderingAPI {

	Metal = 0,

	OpenGLES2 = 1
}

/**
 * @since 11.0
 */
export class SCNReplicatorConstraint extends SCNConstraint {

	static replicatorConstraintWithTarget(target: SCNNode | null): SCNReplicatorConstraint;

	orientationOffset: SCNVector4;

	positionOffset: SCNVector3;

	replicatesOrientation: boolean;

	replicatesPosition: boolean;

	replicatesScale: boolean;

	scaleOffset: SCNVector3;

	target: SCNNode | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNReplicatorConstraint.Initializers>);
}

export namespace SCNReplicatorConstraint {
	/** The initializer token objects SCNReplicatorConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNScene extends NSObject implements NSSecureCoding {

	static scene(): SCNScene;

	static sceneNamed(name: string): SCNScene;

	static sceneNamedInDirectoryOptions(name: string, directory: string | null, options: NSDictionary<string, any> | null): SCNScene;

	/**
	 * @since 9.0
	 */
	static sceneWithMDLAsset(mdlAsset: MDLAsset): SCNScene;

	static sceneWithURLOptionsError(url: NSURL, options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): SCNScene;

	readonly background: SCNMaterialProperty;

	fogColor: any;

	fogDensityExponent: number;

	fogEndDistance: number;

	fogStartDistance: number;

	/**
	 * @since 10.0
	 */
	readonly lightingEnvironment: SCNMaterialProperty;

	readonly particleSystems: NSArray<SCNParticleSystem> | null;

	paused: boolean;

	readonly physicsWorld: SCNPhysicsWorld;

	readonly rootNode: SCNNode;

	/**
	 * @since 13.0
	 */
	screenSpaceReflectionMaximumDistance: number;

	/**
	 * @since 13.0
	 */
	screenSpaceReflectionSampleCount: number;

	/**
	 * @since 13.0
	 */
	screenSpaceReflectionStride: number;

	/**
	 * @since 13.0
	 */
	wantsScreenSpaceReflection: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNScene.Initializers>);

	addParticleSystemWithTransform(system: SCNParticleSystem, transform: SCNMatrix4): void;

	attributeForKey(key: string): any | null;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	removeAllParticleSystems(): void;

	removeParticleSystem(system: SCNParticleSystem): void;

	setAttributeForKey(attribute: any | null, key: string): void;

	/**
	 * @since 10.0
	 */
	writeToURLOptionsDelegateProgressHandler(url: NSURL, options: NSDictionary<string, any> | null, delegate: SCNSceneExportDelegate | null, progressHandler: (p1: number, p2: NSError | null, p3: interop.Pointer | interop.Reference<boolean> | null) => void | null): boolean;
}

export namespace SCNScene {
	/** The initializer token objects SCNScene answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export var SCNSceneEndTimeAttributeKey: string;

/**
 * @since 10.0
 */
export interface SCNSceneExportDelegate extends NSObjectProtocol {

	/**
	 * @since 10.0
	 */
	writeImageWithSceneDocumentURLOriginalImageURL?(image: UIImage, documentURL: NSURL, originalImageURL: NSURL | null): NSURL | null;
}
export var SCNSceneExportDelegate: {

	prototype: SCNSceneExportDelegate;
};

export var SCNSceneExportDestinationURL: string;

export var SCNSceneFrameRateAttributeKey: string;

export interface SCNSceneRenderer extends NSObjectProtocol {

	/**
	 * @since 9.0
	 */
	audioEngine: AVAudioEngine;

	/**
	 * @since 9.0
	 */
	audioEnvironmentNode: AVAudioEnvironmentNode;

	/**
	 * @since 9.0
	 */
	audioListener: SCNNode | null;

	autoenablesDefaultLighting: boolean;

	/**
	 * @since 9.0
	 */
	colorPixelFormat: MTLPixelFormat;

	/**
	 * @since 9.0
	 */
	commandQueue: MTLCommandQueue | null;

	context: interop.Pointer | interop.Reference<any> | null;

	/**
	 * @since 9.0
	 */
	currentRenderCommandEncoder: MTLRenderCommandEncoder | null;

	/**
	 * @since 9.0
	 */
	currentRenderPassDescriptor: MTLRenderPassDescriptor;

	/**
	 * @since 13.0
	 */
	currentViewport: CGRect;

	/**
	 * @since 9.0
	 */
	debugOptions: SCNDebugOptions;

	delegate: SCNSceneRendererDelegate | null;

	/**
	 * @since 9.0
	 */
	depthPixelFormat: MTLPixelFormat;

	/**
	 * @since 9.0
	 */
	device: MTLDevice | null;

	jitteringEnabled: boolean;

	loops: boolean;

	overlaySKScene: SKScene | null;

	playing: boolean;

	pointOfView: SCNNode | null;

	/**
	 * @since 9.0
	 */
	renderingAPI: SCNRenderingAPI;

	scene: SCNScene | null;

	sceneTime: number;

	showsStatistics: boolean;

	/**
	 * @since 9.0
	 */
	stencilPixelFormat: MTLPixelFormat;

	/**
	 * @since 13.0
	 */
	temporalAntialiasingEnabled: boolean;

	/**
	 * @since 13.0
	 */
	usesReverseZ: boolean;

	/**
	 * @since 17.0
	 */
	workingColorSpace: any;

	hitTestOptions(point: CGPoint, options: NSDictionary<string, any> | null): NSArray<SCNHitTestResult>;

	isNodeInsideFrustumWithPointOfView(node: SCNNode, pointOfView: SCNNode): boolean;

	/**
	 * @since 9.0
	 */
	nodesInsideFrustumWithPointOfView(pointOfView: SCNNode): NSArray<SCNNode>;

	prepareObjectShouldAbortBlock(object: any, block: () => boolean | null): boolean;

	prepareObjectsWithCompletionHandler(objects: NSArray<any> | any[], completionHandler: (p1: boolean) => void | null): void;

	/**
	 * @since 9.0
	 */
	presentSceneWithTransitionIncomingPointOfViewCompletionHandler(scene: SCNScene, transition: SKTransition, pointOfView: SCNNode | null, completionHandler: () => void | null): void;

	projectPoint(point: SCNVector3): SCNVector3;

	unprojectPoint(point: SCNVector3): SCNVector3;
}
export var SCNSceneRenderer: {

	prototype: SCNSceneRenderer;
};

export interface SCNSceneRendererDelegate extends NSObjectProtocol {

	rendererDidApplyAnimationsAtTime?(renderer: SCNSceneRenderer, time: number): void;

	/**
	 * @since 11.0
	 */
	rendererDidApplyConstraintsAtTime?(renderer: SCNSceneRenderer, time: number): void;

	rendererDidRenderSceneAtTime?(renderer: SCNSceneRenderer, scene: SCNScene, time: number): void;

	rendererDidSimulatePhysicsAtTime?(renderer: SCNSceneRenderer, time: number): void;

	rendererUpdateAtTime?(renderer: SCNSceneRenderer, time: number): void;

	rendererWillRenderSceneAtTime?(renderer: SCNSceneRenderer, scene: SCNScene, time: number): void;
}
export var SCNSceneRendererDelegate: {

	prototype: SCNSceneRendererDelegate;
};

export class SCNSceneSource extends NSObject {

	static sceneSourceWithDataOptions(data: NSData, options: NSDictionary<string, any> | null): SCNSceneSource;

	static sceneSourceWithURLOptions(url: NSURL, options: NSDictionary<string, any> | null): SCNSceneSource;

	readonly data: NSData | null;

	readonly url: NSURL | null;

	constructor(); // inherited from NSObject

	constructor(o: { data: NSData; options: NSDictionary<string, any> | null; });

	constructor(o: { URL: NSURL; options: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, SCNSceneSource.Initializers>);

	entriesPassingTest(predicate: (p1: any, p2: string, p3: interop.Pointer | interop.Reference<boolean> | null) => boolean): NSArray<any>;

	entryWithIdentifierWithClass(uid: string, entryClass: typeof NSObject): any | null;

	identifiersOfEntriesWithClass(entryClass: typeof NSObject): NSArray<string>;

	initWithDataOptions(data: NSData, options: NSDictionary<string, any> | null): this;

	initWithURLOptions(url: NSURL, options: NSDictionary<string, any> | null): this;

	propertyForKey(key: string): any | null;

	sceneWithOptionsError(options: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): SCNScene | null;

	sceneWithOptionsStatusHandler(options: NSDictionary<string, any> | null, statusHandler: (p1: number, p2: SCNSceneSourceStatus, p3: NSError | null, p4: interop.Pointer | interop.Reference<boolean> | null) => void | null): SCNScene | null;
}

export namespace SCNSceneSource {
	/** The initializer token objects SCNSceneSource answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { data: NSData; options: NSDictionary<string, any> | null; } | { URL: NSURL; options: NSDictionary<string, any> | null; };
}

export var SCNSceneSourceAnimationImportPolicyDoNotPlay: string;

export var SCNSceneSourceAnimationImportPolicyKey: string;

export var SCNSceneSourceAnimationImportPolicyPlay: string;

export var SCNSceneSourceAnimationImportPolicyPlayRepeatedly: string;

export var SCNSceneSourceAnimationImportPolicyPlayUsingSceneTimeBase: string;

export var SCNSceneSourceAssetAuthorKey: string;

export var SCNSceneSourceAssetAuthoringToolKey: string;

export var SCNSceneSourceAssetContributorsKey: string;

export var SCNSceneSourceAssetCreatedDateKey: string;

export var SCNSceneSourceAssetDirectoryURLsKey: string;

export var SCNSceneSourceAssetModifiedDateKey: string;

export var SCNSceneSourceAssetUnitKey: string;

export var SCNSceneSourceAssetUnitMeterKey: string;

export var SCNSceneSourceAssetUnitNameKey: string;

export var SCNSceneSourceAssetUpAxisKey: string;

export var SCNSceneSourceCheckConsistencyKey: string;

/**
 * @since 11.0
 */
export var SCNSceneSourceConvertToYUpKey: string;

/**
 * @since 11.0
 */
export var SCNSceneSourceConvertUnitsToMetersKey: string;

export var SCNSceneSourceCreateNormalsIfAbsentKey: string;

export var SCNSceneSourceFlattenSceneKey: string;

/**
 * @since 10.0
 */
export var SCNSceneSourceLoadingOptionPreserveOriginalTopology: string;

export var SCNSceneSourceOverrideAssetURLsKey: string;

export const enum SCNSceneSourceStatus {

	Error = -1,

	Parsing = 4,

	Validating = 8,

	Processing = 12,

	Complete = 16
}

export var SCNSceneSourceStrictConformanceKey: string;

/**
 * @since 8.0
 * @deprecated 11.0
 */
export var SCNSceneSourceUseSafeModeKey: string;

export var SCNSceneStartTimeAttributeKey: string;

export var SCNSceneUpAxisAttributeKey: string;

export interface SCNShadable extends NSObjectProtocol {

	/**
	 * @since 15.0
	 */
	minimumLanguageVersion?: number | null;

	program?: SCNProgram | null;

	shaderModifiers?: NSDictionary<string, string> | null;

	handleBindingOfSymbolUsingBlock?(symbol: string, block: (p1: number, p2: number, p3: SCNNode | null, p4: SCNRenderer) => void | null): void;

	handleUnbindingOfSymbolUsingBlock?(symbol: string, block: (p1: number, p2: number, p3: SCNNode | null, p4: SCNRenderer) => void | null): void;
}
export var SCNShadable: {

	prototype: SCNShadable;
};

export var SCNShaderModifierEntryPointFragment: string;

export var SCNShaderModifierEntryPointGeometry: string;

export var SCNShaderModifierEntryPointLightingModel: string;

export var SCNShaderModifierEntryPointSurface: string;

export const enum SCNShadowMode {

	Forward = 0,

	Deferred = 1,

	Modulated = 2
}

export class SCNShape extends SCNGeometry {

	static geometry(): SCNShape; // inherited from SCNGeometry

	/**
	 * @since 9.0
	 */
	static geometryWithMDLMesh(mdlMesh: MDLMesh): SCNShape; // inherited from SCNGeometry

	static geometryWithSourcesElements(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null): SCNShape; // inherited from SCNGeometry

	/**
	 * @since 16.0
	 */
	static geometryWithSourcesElementsSourceChannels(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null, sourceChannels: NSArray<number> | number[] | null): SCNShape; // inherited from SCNGeometry

	static shapeWithPathExtrusionDepth(path: UIBezierPath | null, extrusionDepth: number): SCNShape;

	chamferMode: SCNChamferMode;

	chamferProfile: UIBezierPath | null;

	chamferRadius: number;

	extrusionDepth: number;

	path: UIBezierPath | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNShape.Initializers>);
}

export namespace SCNShape {
	/** The initializer token objects SCNShape answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNSkinner extends NSObject implements NSSecureCoding {

	static skinnerWithBaseGeometryBonesBoneInverseBindTransformsBoneWeightsBoneIndices(baseGeometry: SCNGeometry | null, bones: NSArray<SCNNode> | SCNNode[], boneInverseBindTransforms: NSArray<NSValue> | NSValue[] | null, boneWeights: SCNGeometrySource, boneIndices: SCNGeometrySource): SCNSkinner;

	baseGeometry: SCNGeometry | null;

	baseGeometryBindTransform: SCNMatrix4;

	readonly boneIndices: SCNGeometrySource;

	readonly boneInverseBindTransforms: NSArray<NSValue> | null;

	readonly boneWeights: SCNGeometrySource;

	readonly bones: NSArray<SCNNode>;

	skeleton: SCNNode | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNSkinner.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SCNSkinner {
	/** The initializer token objects SCNSkinner answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class SCNSliderConstraint extends SCNConstraint {

	static sliderConstraint(): SCNSliderConstraint;

	collisionCategoryBitMask: number;

	offset: SCNVector3;

	radius: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNSliderConstraint.Initializers>);
}

export namespace SCNSliderConstraint {
	/** The initializer token objects SCNSliderConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNSphere extends SCNGeometry {

	static geometry(): SCNSphere; // inherited from SCNGeometry

	/**
	 * @since 9.0
	 */
	static geometryWithMDLMesh(mdlMesh: MDLMesh): SCNSphere; // inherited from SCNGeometry

	static geometryWithSourcesElements(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null): SCNSphere; // inherited from SCNGeometry

	/**
	 * @since 16.0
	 */
	static geometryWithSourcesElementsSourceChannels(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null, sourceChannels: NSArray<number> | number[] | null): SCNSphere; // inherited from SCNGeometry

	static sphereWithRadius(radius: number): SCNSphere;

	geodesic: boolean;

	radius: number;

	segmentCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNSphere.Initializers>);
}

export namespace SCNSphere {
	/** The initializer token objects SCNSphere answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNTechnique extends NSObject implements NSCopying, NSSecureCoding, SCNAnimatable {

	static techniqueBySequencingTechniques(techniques: NSArray<SCNTechnique> | SCNTechnique[]): SCNTechnique | null;

	static techniqueWithDictionary(dictionary: NSDictionary<string, any>): SCNTechnique | null;

	readonly dictionaryRepresentation: NSDictionary<string, any>;

	/**
	 * @since 12.0
	 */
	library: MTLLibrary | null;

	readonly animationKeys: NSArray<string>; // inherited from SCNAnimatable

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNTechnique.Initializers>);

	addAnimationForKey(animation: SCNAnimationProtocol, key: string | null): void;

	/**
	 * @since 11.0
	 */
	addAnimationPlayerForKey(player: SCNAnimationPlayer, key: string | null): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	animationForKey(key: string): CAAnimation | null;

	/**
	 * @since 11.0
	 */
	animationPlayerForKey(key: string): SCNAnimationPlayer | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	handleBindingOfSymbolUsingBlock(symbol: string, block: (p1: number, p2: number, p3: SCNNode | null, p4: SCNRenderer) => void | null): void;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	isAnimationForKeyPaused(key: string): boolean;

	/**
	 * @since 9.0
	 */
	objectForKeyedSubscript(key: any): any | null;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	pauseAnimationForKey(key: string): void;

	removeAllAnimations(): void;

	/**
	 * @since 15.0
	 */
	removeAllAnimationsWithBlendOutDuration(duration: number): void;

	removeAnimationForKey(key: string): void;

	/**
	 * @since 11.0
	 */
	removeAnimationForKeyBlendOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	removeAnimationForKeyFadeOutDuration(key: string, duration: number): void;

	/**
	 * @since 8.0
	 * @deprecated 11.0
	 */
	resumeAnimationForKey(key: string): void;

	/**
	 * @since 9.0
	 */
	setObjectForKeyedSubscript(obj: any | null, key: any): void;

	/**
	 * @since 10.0
	 * @deprecated 11.0
	 */
	setSpeedForAnimationKey(speed: number, key: string): void;
}

export namespace SCNTechnique {
	/** The initializer token objects SCNTechnique answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface SCNTechniqueSupport extends NSObjectProtocol {

	technique: SCNTechnique | null;
}
export var SCNTechniqueSupport: {

	prototype: SCNTechniqueSupport;
};

/**
 * @since 11.0
 */
export const enum SCNTessellationSmoothingMode {

	None = 0,

	PNTriangles = 1,

	Phong = 2
}

export class SCNText extends SCNGeometry {

	static geometry(): SCNText; // inherited from SCNGeometry

	/**
	 * @since 9.0
	 */
	static geometryWithMDLMesh(mdlMesh: MDLMesh): SCNText; // inherited from SCNGeometry

	static geometryWithSourcesElements(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null): SCNText; // inherited from SCNGeometry

	/**
	 * @since 16.0
	 */
	static geometryWithSourcesElementsSourceChannels(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null, sourceChannels: NSArray<number> | number[] | null): SCNText; // inherited from SCNGeometry

	static textWithStringExtrusionDepth(string: any | null, extrusionDepth: number): SCNText;

	alignmentMode: string;

	chamferProfile: UIBezierPath | null;

	chamferRadius: number;

	containerFrame: CGRect;

	extrusionDepth: number;

	flatness: number;

	font: UIFont;

	string: any | null;

	truncationMode: string;

	wrapped: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNText.Initializers>);
}

export namespace SCNText {
	/** The initializer token objects SCNText answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export class SCNTimingFunction extends NSObject implements NSSecureCoding {

	static functionWithCAMediaTimingFunction(caTimingFunction: CAMediaTimingFunction): SCNTimingFunction;

	static functionWithTimingMode(timingMode: SCNActionTimingMode): SCNTimingFunction;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNTimingFunction.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SCNTimingFunction {
	/** The initializer token objects SCNTimingFunction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNTorus extends SCNGeometry {

	static geometry(): SCNTorus; // inherited from SCNGeometry

	/**
	 * @since 9.0
	 */
	static geometryWithMDLMesh(mdlMesh: MDLMesh): SCNTorus; // inherited from SCNGeometry

	static geometryWithSourcesElements(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null): SCNTorus; // inherited from SCNGeometry

	/**
	 * @since 16.0
	 */
	static geometryWithSourcesElementsSourceChannels(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null, sourceChannels: NSArray<number> | number[] | null): SCNTorus; // inherited from SCNGeometry

	static torusWithRingRadiusPipeRadius(ringRadius: number, pipeRadius: number): SCNTorus;

	pipeRadius: number;

	pipeSegmentCount: number;

	ringRadius: number;

	ringSegmentCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNTorus.Initializers>);
}

export namespace SCNTorus {
	/** The initializer token objects SCNTorus answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SCNTransaction extends NSObject {

	static begin(): void;

	static commit(): void;

	static flush(): void;

	static lock(): void;

	static setValueForKey(value: any | null, key: string): void;

	static unlock(): void;

	static valueForKey(key: string): any | null;

	static animationDuration: number;

	static animationTimingFunction: CAMediaTimingFunction | null;

	static completionBlock: () => void | null;

	static disableActions: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SCNTransaction.Initializers>);
}

export namespace SCNTransaction {
	/** The initializer token objects SCNTransaction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export class SCNTransformConstraint extends SCNConstraint {

	/**
	 * @since 11.0
	 */
	static orientationConstraintInWorldSpaceWithBlock(world: boolean, block: (p1: SCNNode, p2: SCNVector4) => SCNVector4): SCNTransformConstraint;

	/**
	 * @since 11.0
	 */
	static positionConstraintInWorldSpaceWithBlock(world: boolean, block: (p1: SCNNode, p2: SCNVector3) => SCNVector3): SCNTransformConstraint;

	static transformConstraintInWorldSpaceWithBlock(world: boolean, block: (p1: SCNNode, p2: SCNMatrix4) => SCNMatrix4): SCNTransformConstraint;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNTransformConstraint.Initializers>);
}

export namespace SCNTransformConstraint {
	/** The initializer token objects SCNTransformConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum SCNTransparencyMode {

	AOne = 0,

	RGBZero = 1,

	SingleLayer = 2,

	DualLayer = 3,

	Default = 0
}

export class SCNTube extends SCNGeometry {

	static geometry(): SCNTube; // inherited from SCNGeometry

	/**
	 * @since 9.0
	 */
	static geometryWithMDLMesh(mdlMesh: MDLMesh): SCNTube; // inherited from SCNGeometry

	static geometryWithSourcesElements(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null): SCNTube; // inherited from SCNGeometry

	/**
	 * @since 16.0
	 */
	static geometryWithSourcesElementsSourceChannels(sources: NSArray<SCNGeometrySource> | SCNGeometrySource[], elements: NSArray<SCNGeometryElement> | SCNGeometryElement[] | null, sourceChannels: NSArray<number> | number[] | null): SCNTube; // inherited from SCNGeometry

	static tubeWithInnerRadiusOuterRadiusHeight(innerRadius: number, outerRadius: number, height: number): SCNTube;

	height: number;

	heightSegmentCount: number;

	innerRadius: number;

	outerRadius: number;

	radialSegmentCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SCNTube.Initializers>);
}

export namespace SCNTube {
	/** The initializer token objects SCNTube answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface SCNVector3 {
	x: number;
	y: number;
	z: number;
}
export var SCNVector3: interop.StructType<SCNVector3>;

export function SCNVector3EqualToVector3(a: SCNVector3, b: SCNVector3): boolean;

export var SCNVector3Zero: SCNVector3;

export interface SCNVector4 {
	x: number;
	y: number;
	z: number;
	w: number;
}
export var SCNVector4: interop.StructType<SCNVector4>;

export function SCNVector4EqualToVector4(a: SCNVector4, b: SCNVector4): boolean;

export var SCNVector4Zero: SCNVector4;

export class SCNView extends UIView implements SCNSceneRenderer, SCNTechniqueSupport {

	static appearance(): SCNView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): SCNView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): SCNView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): SCNView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): SCNView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): SCNView; // inherited from UIAppearance

	allowsCameraControl: boolean;

	antialiasingMode: SCNAntialiasingMode;

	/**
	 * @since 11.0
	 */
	readonly cameraControlConfiguration: SCNCameraControlConfiguration;

	/**
	 * @since 11.0
	 */
	readonly defaultCameraController: SCNCameraController;

	/**
	 * @since 8.0
	 * @deprecated 12.0
	 */
	eaglContext: EAGLContext | null;

	preferredFramesPerSecond: number;

	rendersContinuously: boolean;

	/**
	 * @since 9.0
	 */
	readonly audioEngine: AVAudioEngine; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly audioEnvironmentNode: AVAudioEnvironmentNode; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	audioListener: SCNNode | null; // inherited from SCNSceneRenderer

	autoenablesDefaultLighting: boolean; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly colorPixelFormat: MTLPixelFormat; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly commandQueue: MTLCommandQueue | null; // inherited from SCNSceneRenderer

	readonly context: interop.Pointer | interop.Reference<any> | null; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly currentRenderCommandEncoder: MTLRenderCommandEncoder | null; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly currentRenderPassDescriptor: MTLRenderPassDescriptor; // inherited from SCNSceneRenderer

	/**
	 * @since 13.0
	 */
	readonly currentViewport: CGRect; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	debugOptions: SCNDebugOptions; // inherited from SCNSceneRenderer

	delegate: SCNSceneRendererDelegate | null; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly depthPixelFormat: MTLPixelFormat; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly device: MTLDevice | null; // inherited from SCNSceneRenderer

	jitteringEnabled: boolean; // inherited from SCNSceneRenderer

	loops: boolean; // inherited from SCNSceneRenderer

	overlaySKScene: SKScene | null; // inherited from SCNSceneRenderer

	playing: boolean; // inherited from SCNSceneRenderer

	pointOfView: SCNNode | null; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly renderingAPI: SCNRenderingAPI; // inherited from SCNSceneRenderer

	scene: SCNScene | null; // inherited from SCNSceneRenderer

	sceneTime: number; // inherited from SCNSceneRenderer

	showsStatistics: boolean; // inherited from SCNSceneRenderer

	/**
	 * @since 9.0
	 */
	readonly stencilPixelFormat: MTLPixelFormat; // inherited from SCNSceneRenderer

	technique: SCNTechnique | null; // inherited from SCNTechniqueSupport

	/**
	 * @since 13.0
	 */
	temporalAntialiasingEnabled: boolean; // inherited from SCNSceneRenderer

	/**
	 * @since 13.0
	 */
	usesReverseZ: boolean; // inherited from SCNSceneRenderer

	/**
	 * @since 17.0
	 */
	readonly workingColorSpace: any; // inherited from SCNSceneRenderer

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(o: { frame: CGRect; options: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, SCNView.Initializers>);

	hitTestOptions(point: CGPoint, options: NSDictionary<string, any> | null): NSArray<SCNHitTestResult>;

	initWithFrameOptions(frame: CGRect, options: NSDictionary<string, any> | null): this;

	isNodeInsideFrustumWithPointOfView(node: SCNNode, pointOfView: SCNNode): boolean;

	/**
	 * @since 9.0
	 */
	nodesInsideFrustumWithPointOfView(pointOfView: SCNNode): NSArray<SCNNode>;

	pause(sender: any | null): void;

	play(sender: any | null): void;

	prepareObjectShouldAbortBlock(object: any, block: () => boolean | null): boolean;

	prepareObjectsWithCompletionHandler(objects: NSArray<any> | any[], completionHandler: (p1: boolean) => void | null): void;

	/**
	 * @since 9.0
	 */
	presentSceneWithTransitionIncomingPointOfViewCompletionHandler(scene: SCNScene, transition: SKTransition, pointOfView: SCNNode | null, completionHandler: () => void | null): void;

	projectPoint(point: SCNVector3): SCNVector3;

	snapshot(): UIImage;

	stop(sender: any | null): void;

	unprojectPoint(point: SCNVector3): SCNVector3;
}

export namespace SCNView {
	/** The initializer token objects SCNView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; } | { frame: CGRect; options: NSDictionary<string, any> | null; };
}

export var SCNViewTransform: string;

export const enum SCNWrapMode {

	Clamp = 1,

	Repeat = 2,

	ClampToBorder = 3,

	Mirror = 4
}
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { SCNMatrix4, SCNVector3, SCNVector4 } from "ns:native/ios/SceneKit";

export interface NSValue {

	readonly SCNMatrix4Value: SCNMatrix4;

	readonly SCNVector3Value: SCNVector3;

	readonly SCNVector4Value: SCNVector4;
}

export namespace NSValue {

	function valueWithSCNMatrix4(v: SCNMatrix4): NSValue;

	function valueWithSCNVector3(v: SCNVector3): NSValue;

	function valueWithSCNVector4(v: SCNVector4): NSValue;
}
}

declare module "ns:native/ios/ModelIO" {
import type * as interop from "ns:interop";
import { SCNCamera, SCNGeometry, SCNGeometryElement, SCNLight, SCNMaterial, SCNNode, SCNScene } from "ns:native/ios/SceneKit";

export namespace MDLAreaLight {

	/**
	 * @since 9.0
	 */
	function lightWithSCNLight(scnLight: SCNLight): MDLAreaLight; // inherited from MDLLight

	/**
	 * @since 9.0
	 */
	function objectWithSCNNode(scnNode: SCNNode): MDLAreaLight; // inherited from MDLObject

	/**
	 * @since 10.0
	 */
	function objectWithSCNNodeBufferAllocator(scnNode: SCNNode, bufferAllocator: MDLMeshBufferAllocator | null): MDLAreaLight; // inherited from MDLObject
}

export namespace MDLAsset {

	/**
	 * @since 9.0
	 */
	function assetWithSCNScene(scnScene: SCNScene): MDLAsset;

	/**
	 * @since 10.0
	 */
	function assetWithSCNSceneBufferAllocator(scnScene: SCNScene, bufferAllocator: MDLMeshBufferAllocator | null): MDLAsset;
}

export namespace MDLCamera {

	/**
	 * @since 9.0
	 */
	function cameraWithSCNCamera(scnCamera: SCNCamera): MDLCamera;

	/**
	 * @since 9.0
	 */
	function objectWithSCNNode(scnNode: SCNNode): MDLCamera; // inherited from MDLObject

	/**
	 * @since 10.0
	 */
	function objectWithSCNNodeBufferAllocator(scnNode: SCNNode, bufferAllocator: MDLMeshBufferAllocator | null): MDLCamera; // inherited from MDLObject
}

export namespace MDLLight {

	/**
	 * @since 9.0
	 */
	function lightWithSCNLight(scnLight: SCNLight): MDLLight;

	/**
	 * @since 9.0
	 */
	function objectWithSCNNode(scnNode: SCNNode): MDLLight; // inherited from MDLObject

	/**
	 * @since 10.0
	 */
	function objectWithSCNNodeBufferAllocator(scnNode: SCNNode, bufferAllocator: MDLMeshBufferAllocator | null): MDLLight; // inherited from MDLObject
}

export namespace MDLLightProbe {

	/**
	 * @since 9.0
	 */
	function lightWithSCNLight(scnLight: SCNLight): MDLLightProbe; // inherited from MDLLight

	/**
	 * @since 9.0
	 */
	function objectWithSCNNode(scnNode: SCNNode): MDLLightProbe; // inherited from MDLObject

	/**
	 * @since 10.0
	 */
	function objectWithSCNNodeBufferAllocator(scnNode: SCNNode, bufferAllocator: MDLMeshBufferAllocator | null): MDLLightProbe; // inherited from MDLObject
}

export namespace MDLMaterial {

	/**
	 * @since 9.0
	 */
	function materialWithSCNMaterial(scnMaterial: SCNMaterial): MDLMaterial;
}

export namespace MDLMesh {

	/**
	 * @since 9.0
	 */
	function meshWithSCNGeometry(scnGeometry: SCNGeometry): MDLMesh;

	/**
	 * @since 10.0
	 */
	function meshWithSCNGeometryBufferAllocator(scnGeometry: SCNGeometry, bufferAllocator: MDLMeshBufferAllocator | null): MDLMesh;

	/**
	 * @since 9.0
	 */
	function objectWithSCNNode(scnNode: SCNNode): MDLMesh; // inherited from MDLObject

	/**
	 * @since 10.0
	 */
	function objectWithSCNNodeBufferAllocator(scnNode: SCNNode, bufferAllocator: MDLMeshBufferAllocator | null): MDLMesh; // inherited from MDLObject
}

export namespace MDLObject {

	/**
	 * @since 9.0
	 */
	function objectWithSCNNode(scnNode: SCNNode): MDLObject;

	/**
	 * @since 10.0
	 */
	function objectWithSCNNodeBufferAllocator(scnNode: SCNNode, bufferAllocator: MDLMeshBufferAllocator | null): MDLObject;
}

export namespace MDLPackedJointAnimation {

	/**
	 * @since 9.0
	 */
	function objectWithSCNNode(scnNode: SCNNode): MDLPackedJointAnimation; // inherited from MDLObject

	/**
	 * @since 10.0
	 */
	function objectWithSCNNodeBufferAllocator(scnNode: SCNNode, bufferAllocator: MDLMeshBufferAllocator | null): MDLPackedJointAnimation; // inherited from MDLObject
}

export namespace MDLPhotometricLight {

	/**
	 * @since 9.0
	 */
	function lightWithSCNLight(scnLight: SCNLight): MDLPhotometricLight; // inherited from MDLLight

	/**
	 * @since 9.0
	 */
	function objectWithSCNNode(scnNode: SCNNode): MDLPhotometricLight; // inherited from MDLObject

	/**
	 * @since 10.0
	 */
	function objectWithSCNNodeBufferAllocator(scnNode: SCNNode, bufferAllocator: MDLMeshBufferAllocator | null): MDLPhotometricLight; // inherited from MDLObject
}

export namespace MDLPhysicallyPlausibleLight {

	/**
	 * @since 9.0
	 */
	function lightWithSCNLight(scnLight: SCNLight): MDLPhysicallyPlausibleLight; // inherited from MDLLight

	/**
	 * @since 9.0
	 */
	function objectWithSCNNode(scnNode: SCNNode): MDLPhysicallyPlausibleLight; // inherited from MDLObject

	/**
	 * @since 10.0
	 */
	function objectWithSCNNodeBufferAllocator(scnNode: SCNNode, bufferAllocator: MDLMeshBufferAllocator | null): MDLPhysicallyPlausibleLight; // inherited from MDLObject
}

export namespace MDLSkeleton {

	/**
	 * @since 9.0
	 */
	function objectWithSCNNode(scnNode: SCNNode): MDLSkeleton; // inherited from MDLObject

	/**
	 * @since 10.0
	 */
	function objectWithSCNNodeBufferAllocator(scnNode: SCNNode, bufferAllocator: MDLMeshBufferAllocator | null): MDLSkeleton; // inherited from MDLObject
}

export namespace MDLStereoscopicCamera {

	/**
	 * @since 9.0
	 */
	function cameraWithSCNCamera(scnCamera: SCNCamera): MDLStereoscopicCamera; // inherited from MDLCamera

	/**
	 * @since 9.0
	 */
	function objectWithSCNNode(scnNode: SCNNode): MDLStereoscopicCamera; // inherited from MDLObject

	/**
	 * @since 10.0
	 */
	function objectWithSCNNodeBufferAllocator(scnNode: SCNNode, bufferAllocator: MDLMeshBufferAllocator | null): MDLStereoscopicCamera; // inherited from MDLObject
}

export namespace MDLSubmesh {

	/**
	 * @since 9.0
	 */
	function submeshWithSCNGeometryElement(scnGeometryElement: SCNGeometryElement): MDLSubmesh;

	/**
	 * @since 10.0
	 */
	function submeshWithSCNGeometryElementBufferAllocator(scnGeometryElement: SCNGeometryElement, bufferAllocator: MDLMeshBufferAllocator | null): MDLSubmesh;
}

export namespace MDLVoxelArray {

	/**
	 * @since 9.0
	 */
	function objectWithSCNNode(scnNode: SCNNode): MDLVoxelArray; // inherited from MDLObject

	/**
	 * @since 10.0
	 */
	function objectWithSCNNodeBufferAllocator(scnNode: SCNNode, bufferAllocator: MDLMeshBufferAllocator | null): MDLVoxelArray; // inherited from MDLObject
}
}

declare module "ns:native/ios/QuartzCore" {
import type * as interop from "ns:interop";
import { NSArray } from "ns:native/ios/Foundation";
import { SCNAnimation, SCNAnimationEvent } from "ns:native/ios/SceneKit";

export interface CAAnimation {

	animationEvents: NSArray<SCNAnimationEvent> | null;

	fadeInDuration: number;

	fadeOutDuration: number;

	usesSceneTimeBase: boolean;
}

export namespace CAAnimation {

	/**
	 * @since 11.0
	 */
	function animationWithSCNAnimation(animation: SCNAnimation): CAAnimation;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/SceneKit": typeof import("ns:native/ios/SceneKit");
	}
}

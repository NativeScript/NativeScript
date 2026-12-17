/// <reference path="./ns!AVFAudio.d.ts" />
/// <reference path="./ns!AVFoundation.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreGraphics.d.ts" />
/// <reference path="./ns!CoreImage.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Dispatch.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!GLKit.d.ts" />
/// <reference path="./ns!Metal.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!SceneKit.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!UIUtilities.d.ts" />
/// <reference path="./ns!_Builtin_intrinsics.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
/// <reference path="./ns!simd.d.ts" />
declare module "ns:native/ios/SpriteKit" {
import type * as interop from "ns:interop";
import { AVAudioEngine, AVAudioNode } from "ns:native/ios/AVFAudio";
import { AVPlayer } from "ns:native/ios/AVFoundation";
import { CGPoint, CGRect, CGSize, CGVector } from "ns:native/ios/CoreFoundation";
import { CGLineCap, CGLineJoin } from "ns:native/ios/CoreGraphics";
import { CIFilter } from "ns:native/ios/CoreImage";
import { OS_dispatch_queue } from "ns:native/ios/Dispatch";
import { NSArray, NSAttributedString, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSMutableDictionary, NSSecureCoding, NSSet, NSURL } from "ns:native/ios/Foundation";
import { MTLCommandBuffer, MTLCommandQueue, MTLDevice, MTLRenderCommandEncoder, MTLRenderPassDescriptor } from "ns:native/ios/Metal";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { SCNHitTestResult, SCNNode, SCNScene } from "ns:native/ios/SceneKit";
import { NSLineBreakMode, UIColor, UIFocusAnimationCoordinator, UIFocusEffect, UIFocusEnvironment, UIFocusItem, UIFocusItemContainer, UIFocusItemDeferralMode, UIFocusMovementHint, UIFocusUpdateContext, UIImage, UIResponder, UITraitCollection, UIView } from "ns:native/ios/UIKit";
import { UICoordinateSpace } from "ns:native/ios/UIUtilities";
import { simd_float2x2, simd_float3x3, simd_float4x4, simd_quatf } from "ns:native/ios/simd";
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
 * @since 8.0
 */
export class SK3DNode extends SKNode {

	static node(): SK3DNode; // inherited from SKNode

	static nodeWithFileNamed(filename: string): SK3DNode; // inherited from SKNode

	/**
	 * @since 12.0
	 */
	static nodeWithFileNamedSecurelyWithClassesAndError(filename: string, classes: NSSet<typeof NSObject>, error?: interop.Reference<NSError>): SK3DNode; // inherited from SKNode

	static nodeWithViewportSize(viewportSize: CGSize): SK3DNode;

	autoenablesDefaultLighting: boolean;

	loops: boolean;

	playing: boolean;

	pointOfView: SCNNode | null;

	sceneTime: number;

	scnScene: SCNScene | null;

	viewportSize: CGSize;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { viewportSize: CGSize; });

	constructor(args: interop.Args<{}, SK3DNode.Initializers>);

	hitTestOptions(point: CGPoint, options: NSDictionary<string, any> | null): NSArray<SCNHitTestResult>;

	initWithViewportSize(viewportSize: CGSize): this;

	projectPoint(point: interop.Reference<number>): interop.Reference<number>;

	unprojectPoint(point: interop.Reference<number>): interop.Reference<number>;
}

export namespace SK3DNode {
	/** The initializer token objects SK3DNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { viewportSize: CGSize; };
}

export class SKAction extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 9.0
	 */
	static actionNamed(name: string): SKAction | null;

	/**
	 * @since 9.0
	 */
	static actionNamedDuration(name: string, duration: number): SKAction | null;

	/**
	 * @since 9.0
	 */
	static actionNamedFromURL(name: string, url: NSURL): SKAction | null;

	/**
	 * @since 9.0
	 */
	static actionNamedFromURLDuration(name: string, url: NSURL, duration: number): SKAction | null;

	/**
	 * @since 9.0
	 */
	static animateWithNormalTexturesTimePerFrame(textures: NSArray<SKTexture> | SKTexture[], sec: number): SKAction;

	/**
	 * @since 9.0
	 */
	static animateWithNormalTexturesTimePerFrameResizeRestore(textures: NSArray<SKTexture> | SKTexture[], sec: number, resize: boolean, restore: boolean): SKAction;

	static animateWithTexturesTimePerFrame(textures: NSArray<SKTexture> | SKTexture[], sec: number): SKAction;

	static animateWithTexturesTimePerFrameResizeRestore(textures: NSArray<SKTexture> | SKTexture[], sec: number, resize: boolean, restore: boolean): SKAction;

	/**
	 * @since 10.0
	 */
	static animateWithWarpsTimes(warps: NSArray<SKWarpGeometry> | SKWarpGeometry[], times: NSArray<number> | number[]): SKAction | null;

	/**
	 * @since 10.0
	 */
	static animateWithWarpsTimesRestore(warps: NSArray<SKWarpGeometry> | SKWarpGeometry[], times: NSArray<number> | number[], restore: boolean): SKAction | null;

	/**
	 * @since 9.0
	 */
	static applyAngularImpulseDuration(impulse: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static applyForceAtPointDuration(force: CGVector, point: CGPoint, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static applyForceDuration(force: CGVector, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static applyImpulseAtPointDuration(impulse: CGVector, point: CGPoint, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static applyImpulseDuration(impulse: CGVector, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static applyTorqueDuration(torque: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static changeChargeByDuration(v: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static changeChargeToDuration(v: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static changeMassByDuration(v: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static changeMassToDuration(v: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static changeObstructionByDuration(v: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static changeObstructionToDuration(v: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static changeOcclusionByDuration(v: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static changeOcclusionToDuration(v: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static changePlaybackRateByDuration(v: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static changePlaybackRateToDuration(v: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static changeReverbByDuration(v: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static changeReverbToDuration(v: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static changeVolumeByDuration(v: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static changeVolumeToDuration(v: number, duration: number): SKAction;

	static colorizeWithColorBlendFactorDuration(colorBlendFactor: number, sec: number): SKAction;

	static colorizeWithColorColorBlendFactorDuration(color: UIColor, colorBlendFactor: number, duration: number): SKAction;

	static customActionWithDurationActionBlock(duration: number, block: (p1: SKNode, p2: number) => void): SKAction;

	static fadeAlphaByDuration(factor: number, duration: number): SKAction;

	static fadeAlphaToDuration(alpha: number, duration: number): SKAction;

	static fadeInWithDuration(duration: number): SKAction;

	static fadeOutWithDuration(duration: number): SKAction;

	/**
	 * @since 8.0
	 */
	static falloffByDuration(falloff: number, duration: number): SKAction;

	/**
	 * @since 8.0
	 */
	static falloffToDuration(falloff: number, duration: number): SKAction;

	static followPathAsOffsetOrientToPathDuration(path: any, offset: boolean, orient: boolean, duration: number): SKAction;

	static followPathAsOffsetOrientToPathSpeed(path: any, offset: boolean, orient: boolean, speed: number): SKAction;

	static followPathDuration(path: any, duration: number): SKAction;

	static followPathSpeed(path: any, speed: number): SKAction;

	static group(actions: NSArray<SKAction> | SKAction[]): SKAction;

	/**
	 * @since 8.0
	 */
	static hide(): SKAction;

	static moveByDuration(delta: CGVector, duration: number): SKAction;

	static moveByXYDuration(deltaX: number, deltaY: number, duration: number): SKAction;

	static moveToDuration(location: CGPoint, duration: number): SKAction;

	static moveToXDuration(x: number, duration: number): SKAction;

	static moveToYDuration(y: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static pause(): SKAction;

	static performSelectorOnTarget(selector: string, target: any): SKAction;

	/**
	 * @since 9.0
	 */
	static play(): SKAction;

	static playSoundFileNamedWaitForCompletion(soundFile: string, wait: boolean): SKAction;

	/**
	 * @since 8.0
	 */
	static reachToNodeRootNodeDuration(node: SKNode, root: SKNode, sec: number): SKAction;

	/**
	 * @since 8.0
	 */
	static reachToNodeRootNodeVelocity(node: SKNode, root: SKNode, velocity: number): SKAction;

	/**
	 * @since 8.0
	 */
	static reachToRootNodeDuration(position: CGPoint, root: SKNode, duration: number): SKAction;

	/**
	 * @since 8.0
	 */
	static reachToRootNodeVelocity(position: CGPoint, root: SKNode, velocity: number): SKAction;

	static removeFromParent(): SKAction;

	static repeatActionCount(action: SKAction, count: number): SKAction;

	static repeatActionForever(action: SKAction): SKAction;

	static resizeByWidthHeightDuration(width: number, height: number, duration: number): SKAction;

	static resizeToHeightDuration(height: number, duration: number): SKAction;

	static resizeToWidthDuration(width: number, duration: number): SKAction;

	static resizeToWidthHeightDuration(width: number, height: number, duration: number): SKAction;

	static rotateByAngleDuration(radians: number, duration: number): SKAction;

	static rotateToAngleDuration(radians: number, duration: number): SKAction;

	static rotateToAngleDurationShortestUnitArc(radians: number, duration: number, shortestUnitArc: boolean): SKAction;

	static runActionOnChildWithName(action: SKAction, name: string): SKAction;

	static runBlock(block: () => void): SKAction;

	static runBlockQueue(block: () => void, queue: NSObject & OS_dispatch_queue): SKAction;

	static scaleByDuration(scale: number, duration: number): SKAction;

	static scaleToDuration(scale: number, duration: number): SKAction;

	/**
	 * @since 10.0
	 */
	static scaleToSizeDuration(size: CGSize, duration: number): SKAction;

	static scaleXByYDuration(xScale: number, yScale: number, duration: number): SKAction;

	static scaleXToDuration(scale: number, duration: number): SKAction;

	static scaleXToYDuration(xScale: number, yScale: number, duration: number): SKAction;

	static scaleYToDuration(scale: number, duration: number): SKAction;

	static sequence(actions: NSArray<SKAction> | SKAction[]): SKAction;

	/**
	 * @since 9.0
	 */
	static setNormalTexture(texture: SKTexture): SKAction;

	/**
	 * @since 9.0
	 */
	static setNormalTextureResize(texture: SKTexture, resize: boolean): SKAction;

	/**
	 * @since 7.1
	 */
	static setTexture(texture: SKTexture): SKAction;

	/**
	 * @since 7.1
	 */
	static setTextureResize(texture: SKTexture, resize: boolean): SKAction;

	static speedByDuration(speed: number, duration: number): SKAction;

	static speedToDuration(speed: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static stereoPanByDuration(v: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static stereoPanToDuration(v: number, duration: number): SKAction;

	/**
	 * @since 9.0
	 */
	static stop(): SKAction;

	/**
	 * @since 8.0
	 */
	static strengthByDuration(strength: number, duration: number): SKAction;

	/**
	 * @since 8.0
	 */
	static strengthToDuration(strength: number, duration: number): SKAction;

	/**
	 * @since 8.0
	 */
	static unhide(): SKAction;

	static waitForDuration(duration: number): SKAction;

	static waitForDurationWithRange(duration: number, durationRange: number): SKAction;

	/**
	 * @since 10.0
	 */
	static warpToDuration(warp: SKWarpGeometry, duration: number): SKAction | null;

	duration: number;

	speed: number;

	/**
	 * @since 8.0
	 */
	timingFunction: (p1: number) => number;

	timingMode: SKActionTimingMode;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKAction.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	reversedAction(): SKAction;
}

export namespace SKAction {
	/** The initializer token objects SKAction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 7.0
 */
export const enum SKActionTimingMode {

	Linear = 0,

	EaseIn = 1,

	EaseOut = 2,

	EaseInEaseOut = 3
}

/**
 * @since 9.0
 */
export class SKAttribute extends NSObject implements NSSecureCoding {

	static attributeWithNameType(name: string, type: SKAttributeType): SKAttribute;

	readonly name: string;

	readonly type: SKAttributeType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { name: string; type: SKAttributeType; });

	constructor(args: interop.Args<{}, SKAttribute.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithNameType(name: string, type: SKAttributeType): this;
}

export namespace SKAttribute {
	/** The initializer token objects SKAttribute answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { name: string; type: SKAttributeType; };
}

/**
 * @since 9.0
 */
export const enum SKAttributeType {

	None = 0,

	Float = 1,

	VectorFloat2 = 2,

	VectorFloat3 = 3,

	VectorFloat4 = 4,

	HalfFloat = 5,

	VectorHalfFloat2 = 6,

	VectorHalfFloat3 = 7,

	VectorHalfFloat4 = 8
}

/**
 * @since 9.0
 */
export class SKAttributeValue extends NSObject implements NSSecureCoding {

	static valueWithFloat(value: number): SKAttributeValue;

	static valueWithVectorFloat2(value: interop.Reference<number>): SKAttributeValue;

	static valueWithVectorFloat3(value: interop.Reference<number>): SKAttributeValue;

	static valueWithVectorFloat4(value: interop.Reference<number>): SKAttributeValue;

	floatValue: number;

	vectorFloat2Value: interop.Reference<number>;

	vectorFloat3Value: interop.Reference<number>;

	vectorFloat4Value: interop.Reference<number>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKAttributeValue.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SKAttributeValue {
	/** The initializer token objects SKAttributeValue answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 9.0
 */
export class SKAudioNode extends SKNode implements NSSecureCoding {

	static node(): SKAudioNode; // inherited from SKNode

	static nodeWithFileNamed(filename: string): SKAudioNode; // inherited from SKNode

	/**
	 * @since 12.0
	 */
	static nodeWithFileNamedSecurelyWithClassesAndError(filename: string, classes: NSSet<typeof NSObject>, error?: interop.Reference<NSError>): SKAudioNode; // inherited from SKNode

	autoplayLooped: boolean;

	avAudioNode: AVAudioNode | null;

	positional: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { AVAudioNode: AVAudioNode | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { fileNamed: string; });

	constructor(o: { URL: NSURL; });

	constructor(args: interop.Args<{}, SKAudioNode.Initializers>);

	initWithAVAudioNode(node: AVAudioNode | null): this;

	initWithFileNamed(name: string): this;

	initWithURL(url: NSURL): this;
}

export namespace SKAudioNode {
	/** The initializer token objects SKAudioNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { AVAudioNode: AVAudioNode | null; } | { coder: NSCoder; } | { fileNamed: string; } | { URL: NSURL; };
}

/**
 * @since 7.0
 */
export const enum SKBlendMode {

	Alpha = 0,

	Add = 1,

	Subtract = 2,

	Multiply = 3,

	MultiplyX2 = 4,

	Screen = 5,

	Replace = 6,

	MultiplyAlpha = 7
}

/**
 * @since 9.0
 */
export class SKCameraNode extends SKNode {

	static node(): SKCameraNode; // inherited from SKNode

	static nodeWithFileNamed(filename: string): SKCameraNode; // inherited from SKNode

	/**
	 * @since 12.0
	 */
	static nodeWithFileNamedSecurelyWithClassesAndError(filename: string, classes: NSSet<typeof NSObject>, error?: interop.Reference<NSError>): SKCameraNode; // inherited from SKNode

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKCameraNode.Initializers>);

	containedNodeSet(): NSSet<SKNode>;

	containsNode(node: SKNode): boolean;
}

export namespace SKCameraNode {
	/** The initializer token objects SKCameraNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class SKConstraint extends NSObject implements NSCopying, NSSecureCoding {

	static distanceToNode(range: SKRange, node: SKNode): SKConstraint;

	static distanceToPoint(range: SKRange, point: CGPoint): SKConstraint;

	static distanceToPointInNode(range: SKRange, point: CGPoint, node: SKNode): SKConstraint;

	static orientToNodeOffset(node: SKNode, radians: SKRange): SKConstraint;

	static orientToPointInNodeOffset(point: CGPoint, node: SKNode, radians: SKRange): SKConstraint;

	static orientToPointOffset(point: CGPoint, radians: SKRange): SKConstraint;

	static positionX(range: SKRange): SKConstraint;

	static positionXY(xRange: SKRange, yRange: SKRange): SKConstraint;

	static positionY(range: SKRange): SKConstraint;

	static zRotation(zRange: SKRange): SKConstraint;

	enabled: boolean;

	referenceNode: SKNode | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKConstraint.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SKConstraint {
	/** The initializer token objects SKConstraint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SKCropNode extends SKNode {

	static node(): SKCropNode; // inherited from SKNode

	static nodeWithFileNamed(filename: string): SKCropNode; // inherited from SKNode

	/**
	 * @since 12.0
	 */
	static nodeWithFileNamedSecurelyWithClassesAndError(filename: string, classes: NSSet<typeof NSObject>, error?: interop.Reference<NSError>): SKCropNode; // inherited from SKNode

	maskNode: SKNode | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKCropNode.Initializers>);
}

export namespace SKCropNode {
	/** The initializer token objects SKCropNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SKEffectNode extends SKNode implements SKWarpable {

	static node(): SKEffectNode; // inherited from SKNode

	static nodeWithFileNamed(filename: string): SKEffectNode; // inherited from SKNode

	/**
	 * @since 12.0
	 */
	static nodeWithFileNamedSecurelyWithClassesAndError(filename: string, classes: NSSet<typeof NSObject>, error?: interop.Reference<NSError>): SKEffectNode; // inherited from SKNode

	blendMode: SKBlendMode;

	filter: CIFilter | null;

	shader: SKShader | null;

	shouldCenterFilter: boolean;

	shouldEnableEffects: boolean;

	shouldRasterize: boolean;

	subdivisionLevels: number; // inherited from SKWarpable

	warpGeometry: SKWarpGeometry | null; // inherited from SKWarpable

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKEffectNode.Initializers>);
}

export namespace SKEffectNode {
	/** The initializer token objects SKEffectNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SKEmitterNode extends SKNode {

	static node(): SKEmitterNode; // inherited from SKNode

	static nodeWithFileNamed(filename: string): SKEmitterNode; // inherited from SKNode

	/**
	 * @since 12.0
	 */
	static nodeWithFileNamedSecurelyWithClassesAndError(filename: string, classes: NSSet<typeof NSObject>, error?: interop.Reference<NSError>): SKEmitterNode; // inherited from SKNode

	emissionAngle: number;

	emissionAngleRange: number;

	fieldBitMask: number;

	numParticlesToEmit: number;

	particleAction: SKAction | null;

	particleAlpha: number;

	particleAlphaRange: number;

	particleAlphaSequence: SKKeyframeSequence | null;

	particleAlphaSpeed: number;

	particleBirthRate: number;

	particleBlendMode: SKBlendMode;

	particleColor: UIColor;

	particleColorAlphaRange: number;

	particleColorAlphaSpeed: number;

	particleColorBlendFactor: number;

	particleColorBlendFactorRange: number;

	particleColorBlendFactorSequence: SKKeyframeSequence | null;

	particleColorBlendFactorSpeed: number;

	particleColorBlueRange: number;

	particleColorBlueSpeed: number;

	particleColorGreenRange: number;

	particleColorGreenSpeed: number;

	particleColorRedRange: number;

	particleColorRedSpeed: number;

	particleColorSequence: SKKeyframeSequence | null;

	particleLifetime: number;

	particleLifetimeRange: number;

	particlePosition: CGPoint;

	particlePositionRange: CGVector;

	/**
	 * @since 9.0
	 */
	particleRenderOrder: SKParticleRenderOrder;

	particleRotation: number;

	particleRotationRange: number;

	particleRotationSpeed: number;

	particleScale: number;

	particleScaleRange: number;

	particleScaleSequence: SKKeyframeSequence | null;

	particleScaleSpeed: number;

	particleSize: CGSize;

	particleSpeed: number;

	particleSpeedRange: number;

	particleTexture: SKTexture | null;

	particleZPosition: number;

	/**
	 * @since 7.0
	 * @deprecated 8.0
	 */
	particleZPositionRange: number;

	/**
	 * @since 7.0
	 * @deprecated 8.0
	 */
	particleZPositionSpeed: number;

	shader: SKShader | null;

	targetNode: SKNode | null;

	xAcceleration: number;

	yAcceleration: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKEmitterNode.Initializers>);

	advanceSimulationTime(sec: number): void;

	resetSimulation(): void;
}

export namespace SKEmitterNode {
	/** The initializer token objects SKEmitterNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class SKFieldNode extends SKNode {

	static customFieldWithEvaluationBlock(block: (p1: interop.Reference<number>, p2: interop.Reference<number>, p3: number, p4: number, p5: number) => interop.Reference<number>): SKFieldNode;

	static dragField(): SKFieldNode;

	static electricField(): SKFieldNode;

	static linearGravityFieldWithVector(direction: interop.Reference<number>): SKFieldNode;

	static magneticField(): SKFieldNode;

	static node(): SKFieldNode; // inherited from SKNode

	static nodeWithFileNamed(filename: string): SKFieldNode; // inherited from SKNode

	/**
	 * @since 12.0
	 */
	static nodeWithFileNamedSecurelyWithClassesAndError(filename: string, classes: NSSet<typeof NSObject>, error?: interop.Reference<NSError>): SKFieldNode; // inherited from SKNode

	static noiseFieldWithSmoothnessAnimationSpeed(smoothness: number, speed: number): SKFieldNode;

	static radialGravityField(): SKFieldNode;

	static springField(): SKFieldNode;

	static turbulenceFieldWithSmoothnessAnimationSpeed(smoothness: number, speed: number): SKFieldNode;

	static velocityFieldWithTexture(velocityTexture: SKTexture): SKFieldNode;

	static velocityFieldWithVector(direction: interop.Reference<number>): SKFieldNode;

	static vortexField(): SKFieldNode;

	animationSpeed: number;

	categoryBitMask: number;

	direction: interop.Reference<number>;

	enabled: boolean;

	exclusive: boolean;

	falloff: number;

	minimumRadius: number;

	region: SKRegion | null;

	smoothness: number;

	strength: number;

	texture: SKTexture | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKFieldNode.Initializers>);
}

export namespace SKFieldNode {
	/** The initializer token objects SKFieldNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export const enum SKInterpolationMode {

	Linear = 1,

	Spline = 2,

	Step = 3
}

export class SKKeyframeSequence extends NSObject implements NSCopying, NSSecureCoding {

	interpolationMode: SKInterpolationMode;

	repeatMode: SKRepeatMode;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { capacity: number; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { keyframeValues: NSArray<any> | any[]; times: NSArray<number> | number[]; });

	constructor(args: interop.Args<{}, SKKeyframeSequence.Initializers>);

	addKeyframeValueTime(value: any, time: number): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	count(): number;

	encodeWithCoder(coder: NSCoder): void;

	getKeyframeTimeForIndex(index: number): number;

	getKeyframeValueForIndex(index: number): any;

	initWithCapacity(numItems: number): this;

	initWithCoder(coder: NSCoder): this;

	initWithKeyframeValuesTimes(values: NSArray<any> | any[], times: NSArray<number> | number[]): this;

	removeKeyframeAtIndex(index: number): void;

	removeLastKeyframe(): void;

	sampleAtTime(time: number): any | null;

	setKeyframeTimeForIndex(time: number, index: number): void;

	setKeyframeValueForIndex(value: any, index: number): void;

	setKeyframeValueTimeForIndex(value: any, time: number, index: number): void;
}

export namespace SKKeyframeSequence {
	/** The initializer token objects SKKeyframeSequence answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { capacity: number; } | { coder: NSCoder; } | { keyframeValues: NSArray<any> | any[]; times: NSArray<number> | number[]; };
}

/**
 * @since 7.0
 */
export const enum SKLabelHorizontalAlignmentMode {

	Center = 0,

	Left = 1,

	Right = 2
}

export class SKLabelNode extends SKNode {

	/**
	 * @since 11.0
	 */
	static labelNodeWithAttributedText(attributedText: NSAttributedString | null): SKLabelNode;

	static labelNodeWithFontNamed(fontName: string | null): SKLabelNode;

	static labelNodeWithText(text: string | null): SKLabelNode;

	static node(): SKLabelNode; // inherited from SKNode

	static nodeWithFileNamed(filename: string): SKLabelNode; // inherited from SKNode

	/**
	 * @since 12.0
	 */
	static nodeWithFileNamedSecurelyWithClassesAndError(filename: string, classes: NSSet<typeof NSObject>, error?: interop.Reference<NSError>): SKLabelNode; // inherited from SKNode

	/**
	 * @since 11.0
	 */
	attributedText: NSAttributedString | null;

	blendMode: SKBlendMode;

	color: UIColor | null;

	colorBlendFactor: number;

	fontColor: UIColor | null;

	fontName: string | null;

	fontSize: number;

	horizontalAlignmentMode: SKLabelHorizontalAlignmentMode;

	/**
	 * @since 11.0
	 */
	lineBreakMode: NSLineBreakMode;

	/**
	 * @since 11.0
	 */
	numberOfLines: number;

	/**
	 * @since 11.0
	 */
	preferredMaxLayoutWidth: number;

	text: string | null;

	verticalAlignmentMode: SKLabelVerticalAlignmentMode;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { fontNamed: string | null; });

	constructor(args: interop.Args<{}, SKLabelNode.Initializers>);

	initWithFontNamed(fontName: string | null): this;
}

export namespace SKLabelNode {
	/** The initializer token objects SKLabelNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { fontNamed: string | null; };
}

/**
 * @since 7.0
 */
export const enum SKLabelVerticalAlignmentMode {

	Baseline = 0,

	Center = 1,

	Top = 2,

	Bottom = 3
}

/**
 * @since 8.0
 */
export class SKLightNode extends SKNode {

	static node(): SKLightNode; // inherited from SKNode

	static nodeWithFileNamed(filename: string): SKLightNode; // inherited from SKNode

	/**
	 * @since 12.0
	 */
	static nodeWithFileNamedSecurelyWithClassesAndError(filename: string, classes: NSSet<typeof NSObject>, error?: interop.Reference<NSError>): SKLightNode; // inherited from SKNode

	ambientColor: UIColor;

	categoryBitMask: number;

	enabled: boolean;

	falloff: number;

	lightColor: UIColor;

	shadowColor: UIColor;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKLightNode.Initializers>);
}

export namespace SKLightNode {
	/** The initializer token objects SKLightNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class SKMutableTexture extends SKTexture {

	static mutableTextureWithSize(size: CGSize): SKMutableTexture;

	/**
	 * @since 8.0
	 */
	static textureNoiseWithSmoothnessSizeGrayscale(smoothness: number, size: CGSize, grayscale: boolean): SKMutableTexture; // inherited from SKTexture

	/**
	 * @since 8.0
	 */
	static textureVectorNoiseWithSmoothnessSize(smoothness: number, size: CGSize): SKMutableTexture; // inherited from SKTexture

	static textureWithCGImage(image: any): SKMutableTexture; // inherited from SKTexture

	static textureWithDataSize(pixelData: NSData, size: CGSize): SKMutableTexture; // inherited from SKTexture

	static textureWithDataSizeFlipped(pixelData: NSData, size: CGSize, flipped: boolean): SKMutableTexture; // inherited from SKTexture

	static textureWithDataSizeRowLengthAlignment(pixelData: NSData, size: CGSize, rowLength: number, alignment: number): SKMutableTexture; // inherited from SKTexture

	static textureWithImage(image: UIImage): SKMutableTexture; // inherited from SKTexture

	static textureWithImageNamed(name: string): SKMutableTexture; // inherited from SKTexture

	static textureWithRectInTexture(rect: CGRect, texture: SKTexture): SKMutableTexture; // inherited from SKTexture

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { size: CGSize; });

	constructor(o: { size: CGSize; pixelFormat: number; });

	constructor(args: interop.Args<{}, SKMutableTexture.Initializers>);

	initWithSize(size: CGSize): this;

	initWithSizePixelFormat(size: CGSize, format: number): this;

	modifyPixelDataWithBlock(block: (p1: interop.Pointer | interop.Reference<any> | null, p2: number) => void): void;
}

export namespace SKMutableTexture {
	/** The initializer token objects SKMutableTexture answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { size: CGSize; } | { size: CGSize; pixelFormat: number; };
}

export class SKNode extends UIResponder implements NSCopying, NSSecureCoding, UICoordinateSpace, UIFocusItem, UIFocusItemContainer {

	static node(): SKNode;

	static nodeWithFileNamed(filename: string): SKNode;

	/**
	 * @since 12.0
	 */
	static nodeWithFileNamedSecurelyWithClassesAndError(filename: string, classes: NSSet<typeof NSObject>, error?: interop.Reference<NSError>): SKNode;

	alpha: number;

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	attributeValues: NSDictionary<string, SKAttributeValue>;

	readonly children: NSArray<SKNode>;

	constraints: NSArray<SKConstraint> | null;

	/**
	 * @since 11.0
	 */
	focusBehavior: SKNodeFocusBehavior;

	hidden: boolean;

	name: string | null;

	readonly parent: SKNode | null;

	paused: boolean;

	physicsBody: SKPhysicsBody | null;

	position: CGPoint;

	reachConstraints: SKReachConstraints | null;

	readonly scene: SKScene | null;

	speed: number;

	userData: NSMutableDictionary<any, any> | null;

	userInteractionEnabled: boolean;

	xScale: number;

	yScale: number;

	zPosition: number;

	zRotation: number;

	/**
	 * @since 8.0
	 */
	readonly bounds: CGRect; // inherited from UICoordinateSpace

	readonly canBecomeFocused: boolean; // inherited from UIFocusItem

	readonly coordinateSpace: UICoordinateSpace; // inherited from UIFocusItemContainer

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

	constructor(args: interop.Args<{}, SKNode.Initializers>);

	actionForKey(key: string): SKAction | null;

	addChild(node: SKNode): void;

	calculateAccumulatedFrame(): CGRect;

	childNodeWithName(name: string): SKNode | null;

	containsPoint(p: CGPoint): boolean;

	/**
	 * @since 8.0
	 */
	convertPointFromCoordinateSpace(point: CGPoint, coordinateSpace: UICoordinateSpace): CGPoint;

	convertPointFromNode(point: CGPoint, node: SKNode): CGPoint;

	/**
	 * @since 8.0
	 */
	convertPointToCoordinateSpace(point: CGPoint, coordinateSpace: UICoordinateSpace): CGPoint;

	convertPointToNode(point: CGPoint, node: SKNode): CGPoint;

	/**
	 * @since 8.0
	 */
	convertRectFromCoordinateSpace(rect: CGRect, coordinateSpace: UICoordinateSpace): CGRect;

	/**
	 * @since 8.0
	 */
	convertRectToCoordinateSpace(rect: CGRect, coordinateSpace: UICoordinateSpace): CGRect;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 12.0
	 */
	didHintFocusMovement(hint: UIFocusMovementHint): void;

	didUpdateFocusInContextWithAnimationCoordinator(context: UIFocusUpdateContext, coordinator: UIFocusAnimationCoordinator): void;

	encodeWithCoder(coder: NSCoder): void;

	enumerateChildNodesWithNameUsingBlock(name: string, block: (p1: SKNode, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	focusItemsInRect(rect: CGRect): NSArray<UIFocusItem>;

	hasActions(): boolean;

	inParentHierarchy(parent: SKNode): boolean;

	initWithCoder(coder: NSCoder): this;

	insertChildAtIndex(node: SKNode, index: number): void;

	intersectsNode(node: SKNode): boolean;

	isEqualToNode(node: SKNode): boolean;

	/**
	 * @since 9.0
	 */
	moveToParent(parent: SKNode): void;

	nodeAtPoint(p: CGPoint): SKNode;

	nodesAtPoint(p: CGPoint): NSArray<SKNode>;

	/**
	 * @since 8.0
	 */
	objectForKeyedSubscript(name: string): NSArray<SKNode>;

	removeActionForKey(key: string): void;

	removeAllActions(): void;

	removeAllChildren(): void;

	removeChildrenInArray(nodes: NSArray<SKNode> | SKNode[]): void;

	removeFromParent(): void;

	runAction(action: SKAction): void;

	runActionCompletion(action: SKAction, block: () => void): void;

	runActionWithKey(action: SKAction, key: string): void;

	setNeedsFocusUpdate(): void;

	setScale(scale: number): void;

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	setValueForAttributeNamed(value: SKAttributeValue, key: string): void;

	shouldUpdateFocusInContext(context: UIFocusUpdateContext): boolean;

	updateFocusIfNeeded(): void;

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	valueForAttributeNamed(key: string): SKAttributeValue | null;
}

export namespace SKNode {
	/** The initializer token objects SKNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export const enum SKNodeFocusBehavior {

	None = 0,

	Occluding = 1,

	Focusable = 2
}

/**
 * @since 9.0
 */
export const enum SKParticleRenderOrder {

	OldestLast = 0,

	OldestFirst = 1,

	DontCare = 2
}

export class SKPhysicsBody extends NSObject implements NSCopying, NSSecureCoding {

	static bodyWithBodies(bodies: NSArray<SKPhysicsBody> | SKPhysicsBody[]): SKPhysicsBody;

	static bodyWithCircleOfRadius(r: number): SKPhysicsBody;

	static bodyWithCircleOfRadiusCenter(r: number, center: CGPoint): SKPhysicsBody;

	static bodyWithEdgeChainFromPath(path: any): SKPhysicsBody;

	static bodyWithEdgeFromPointToPoint(p1: CGPoint, p2: CGPoint): SKPhysicsBody;

	static bodyWithEdgeLoopFromPath(path: any): SKPhysicsBody;

	static bodyWithEdgeLoopFromRect(rect: CGRect): SKPhysicsBody;

	static bodyWithPolygonFromPath(path: any): SKPhysicsBody;

	static bodyWithRectangleOfSize(s: CGSize): SKPhysicsBody;

	static bodyWithRectangleOfSizeCenter(s: CGSize, center: CGPoint): SKPhysicsBody;

	/**
	 * @since 8.0
	 */
	static bodyWithTextureAlphaThresholdSize(texture: SKTexture, alphaThreshold: number, size: CGSize): SKPhysicsBody;

	/**
	 * @since 8.0
	 */
	static bodyWithTextureSize(texture: SKTexture, size: CGSize): SKPhysicsBody;

	affectedByGravity: boolean;

	allowsRotation: boolean;

	angularDamping: number;

	angularVelocity: number;

	readonly area: number;

	categoryBitMask: number;

	/**
	 * @since 8.0
	 */
	charge: number;

	collisionBitMask: number;

	contactTestBitMask: number;

	density: number;

	dynamic: boolean;

	/**
	 * @since 8.0
	 */
	fieldBitMask: number;

	friction: number;

	readonly joints: NSArray<SKPhysicsJoint>;

	linearDamping: number;

	mass: number;

	readonly node: SKNode | null;

	/**
	 * @since 8.0
	 */
	pinned: boolean;

	resting: boolean;

	restitution: number;

	usesPreciseCollisionDetection: boolean;

	velocity: CGVector;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKPhysicsBody.Initializers>);

	allContactedBodies(): NSArray<SKPhysicsBody>;

	applyAngularImpulse(impulse: number): void;

	applyForce(force: CGVector): void;

	applyForceAtPoint(force: CGVector, point: CGPoint): void;

	applyImpulse(impulse: CGVector): void;

	applyImpulseAtPoint(impulse: CGVector, point: CGPoint): void;

	applyTorque(torque: number): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SKPhysicsBody {
	/** The initializer token objects SKPhysicsBody answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SKPhysicsContact extends NSObject {

	readonly bodyA: SKPhysicsBody;

	readonly bodyB: SKPhysicsBody;

	readonly collisionImpulse: number;

	readonly contactNormal: CGVector;

	readonly contactPoint: CGPoint;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKPhysicsContact.Initializers>);
}

export namespace SKPhysicsContact {
	/** The initializer token objects SKPhysicsContact answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface SKPhysicsContactDelegate extends NSObjectProtocol {

	didBeginContact?(contact: SKPhysicsContact): void;

	didEndContact?(contact: SKPhysicsContact): void;
}
export var SKPhysicsContactDelegate: {

	prototype: SKPhysicsContactDelegate;
};

export class SKPhysicsJoint extends NSObject implements NSSecureCoding {

	bodyA: SKPhysicsBody;

	bodyB: SKPhysicsBody;

	readonly reactionForce: CGVector;

	readonly reactionTorque: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKPhysicsJoint.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SKPhysicsJoint {
	/** The initializer token objects SKPhysicsJoint answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SKPhysicsJointFixed extends SKPhysicsJoint {

	static jointWithBodyABodyBAnchor(bodyA: SKPhysicsBody, bodyB: SKPhysicsBody, anchor: CGPoint): SKPhysicsJointFixed;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKPhysicsJointFixed.Initializers>);
}

export namespace SKPhysicsJointFixed {
	/** The initializer token objects SKPhysicsJointFixed answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SKPhysicsJointLimit extends SKPhysicsJoint {

	static jointWithBodyABodyBAnchorAAnchorB(bodyA: SKPhysicsBody, bodyB: SKPhysicsBody, anchorA: CGPoint, anchorB: CGPoint): SKPhysicsJointLimit;

	maxLength: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKPhysicsJointLimit.Initializers>);
}

export namespace SKPhysicsJointLimit {
	/** The initializer token objects SKPhysicsJointLimit answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SKPhysicsJointPin extends SKPhysicsJoint {

	static jointWithBodyABodyBAnchor(bodyA: SKPhysicsBody, bodyB: SKPhysicsBody, anchor: CGPoint): SKPhysicsJointPin;

	frictionTorque: number;

	lowerAngleLimit: number;

	rotationSpeed: number;

	shouldEnableLimits: boolean;

	upperAngleLimit: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKPhysicsJointPin.Initializers>);
}

export namespace SKPhysicsJointPin {
	/** The initializer token objects SKPhysicsJointPin answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SKPhysicsJointSliding extends SKPhysicsJoint {

	static jointWithBodyABodyBAnchorAxis(bodyA: SKPhysicsBody, bodyB: SKPhysicsBody, anchor: CGPoint, axis: CGVector): SKPhysicsJointSliding;

	lowerDistanceLimit: number;

	shouldEnableLimits: boolean;

	upperDistanceLimit: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKPhysicsJointSliding.Initializers>);
}

export namespace SKPhysicsJointSliding {
	/** The initializer token objects SKPhysicsJointSliding answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SKPhysicsJointSpring extends SKPhysicsJoint {

	static jointWithBodyABodyBAnchorAAnchorB(bodyA: SKPhysicsBody, bodyB: SKPhysicsBody, anchorA: CGPoint, anchorB: CGPoint): SKPhysicsJointSpring;

	damping: number;

	frequency: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKPhysicsJointSpring.Initializers>);
}

export namespace SKPhysicsJointSpring {
	/** The initializer token objects SKPhysicsJointSpring answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SKPhysicsWorld extends NSObject implements NSSecureCoding {

	contactDelegate: SKPhysicsContactDelegate | null;

	gravity: CGVector;

	speed: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKPhysicsWorld.Initializers>);

	addJoint(joint: SKPhysicsJoint): void;

	bodyAlongRayStartEnd(start: CGPoint, end: CGPoint): SKPhysicsBody | null;

	bodyAtPoint(point: CGPoint): SKPhysicsBody | null;

	bodyInRect(rect: CGRect): SKPhysicsBody | null;

	encodeWithCoder(coder: NSCoder): void;

	enumerateBodiesAlongRayStartEndUsingBlock(start: CGPoint, end: CGPoint, block: (p1: SKPhysicsBody, p2: CGPoint, p3: CGVector, p4: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	enumerateBodiesAtPointUsingBlock(point: CGPoint, block: (p1: SKPhysicsBody, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	enumerateBodiesInRectUsingBlock(rect: CGRect, block: (p1: SKPhysicsBody, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	initWithCoder(coder: NSCoder): this;

	removeAllJoints(): void;

	removeJoint(joint: SKPhysicsJoint): void;

	/**
	 * @since 8.0
	 */
	sampleFieldsAt(position: interop.Reference<number>): interop.Reference<number>;
}

export namespace SKPhysicsWorld {
	/** The initializer token objects SKPhysicsWorld answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export class SKRange extends NSObject implements NSCopying, NSSecureCoding {

	static rangeWithConstantValue(value: number): SKRange;

	static rangeWithLowerLimit(lower: number): SKRange;

	static rangeWithLowerLimitUpperLimit(lower: number, upper: number): SKRange;

	static rangeWithNoLimits(): SKRange;

	static rangeWithUpperLimit(upper: number): SKRange;

	static rangeWithValueVariance(value: number, variance: number): SKRange;

	lowerLimit: number;

	upperLimit: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { lowerLimit: number; upperLimit: number; });

	constructor(args: interop.Args<{}, SKRange.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithLowerLimitUpperLimit(lower: number, upper: number): this;
}

export namespace SKRange {
	/** The initializer token objects SKRange answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { lowerLimit: number; upperLimit: number; };
}

/**
 * @since 8.0
 */
export class SKReachConstraints extends NSObject implements NSSecureCoding {

	lowerAngleLimit: number;

	upperAngleLimit: number;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { lowerAngleLimit: number; upperAngleLimit: number; });

	constructor(args: interop.Args<{}, SKReachConstraints.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithLowerAngleLimitUpperAngleLimit(lowerAngleLimit: number, upperAngleLimit: number): this;
}

export namespace SKReachConstraints {
	/** The initializer token objects SKReachConstraints answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { lowerAngleLimit: number; upperAngleLimit: number; };
}

/**
 * @since 9.0
 */
export class SKReferenceNode extends SKNode {

	static node(): SKReferenceNode; // inherited from SKNode

	static nodeWithFileNamed(filename: string): SKReferenceNode; // inherited from SKNode

	/**
	 * @since 12.0
	 */
	static nodeWithFileNamedSecurelyWithClassesAndError(filename: string, classes: NSSet<typeof NSObject>, error?: interop.Reference<NSError>): SKReferenceNode; // inherited from SKNode

	static referenceNodeWithFileNamed(fileName: string): SKReferenceNode;

	static referenceNodeWithURL(referenceURL: NSURL): SKReferenceNode;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { fileNamed: string | null; });

	constructor(o: { URL: NSURL | null; });

	constructor(args: interop.Args<{}, SKReferenceNode.Initializers>);

	didLoadReferenceNode(node: SKNode | null): void;

	initWithFileNamed(fileName: string | null): this;

	initWithURL(url: NSURL | null): this;

	resolveReferenceNode(): void;
}

export namespace SKReferenceNode {
	/** The initializer token objects SKReferenceNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { fileNamed: string | null; } | { URL: NSURL | null; };
}

/**
 * @since 8.0
 */
export class SKRegion extends NSObject implements NSCopying, NSSecureCoding {

	static infiniteRegion(): SKRegion;

	readonly path: any | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { path: any; });

	constructor(o: { radius: number; });

	constructor(o: { size: CGSize; });

	constructor(args: interop.Args<{}, SKRegion.Initializers>);

	containsPoint(point: CGPoint): boolean;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithPath(path: any): this;

	initWithRadius(radius: number): this;

	initWithSize(size: CGSize): this;

	inverseRegion(): this;

	regionByDifferenceFromRegion(region: SKRegion): this;

	regionByIntersectionWithRegion(region: SKRegion): this;

	regionByUnionWithRegion(region: SKRegion): this;
}

export namespace SKRegion {
	/** The initializer token objects SKRegion answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { path: any; } | { radius: number; } | { size: CGSize; };
}

/**
 * @since 11.0
 */
export class SKRenderer extends NSObject {

	static rendererWithDevice(device: MTLDevice): SKRenderer;

	ignoresSiblingOrder: boolean;

	scene: SKScene | null;

	shouldCullNonVisibleNodes: boolean;

	showsDrawCount: boolean;

	showsFields: boolean;

	showsNodeCount: boolean;

	showsPhysics: boolean;

	showsQuadCount: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKRenderer.Initializers>);

	renderWithViewportCommandBufferRenderPassDescriptor(viewport: CGRect, commandBuffer: MTLCommandBuffer, renderPassDescriptor: MTLRenderPassDescriptor): void;

	renderWithViewportRenderCommandEncoderRenderPassDescriptorCommandQueue(viewport: CGRect, renderCommandEncoder: MTLRenderCommandEncoder, renderPassDescriptor: MTLRenderPassDescriptor, commandQueue: MTLCommandQueue): void;

	updateAtTime(currentTime: number): void;
}

export namespace SKRenderer {
	/** The initializer token objects SKRenderer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum SKRepeatMode {

	Clamp = 1,

	Loop = 2
}

export class SKScene extends SKEffectNode {

	static node(): SKScene; // inherited from SKNode

	static nodeWithFileNamed(filename: string): SKScene; // inherited from SKNode

	/**
	 * @since 12.0
	 */
	static nodeWithFileNamedSecurelyWithClassesAndError(filename: string, classes: NSSet<typeof NSObject>, error?: interop.Reference<NSError>): SKScene; // inherited from SKNode

	static sceneWithSize(size: CGSize): SKScene;

	anchorPoint: CGPoint;

	/**
	 * @since 9.0
	 */
	readonly audioEngine: AVAudioEngine;

	backgroundColor: UIColor;

	/**
	 * @since 9.0
	 */
	camera: SKCameraNode | null;

	/**
	 * @since 8.0
	 */
	delegate: SKSceneDelegate | null;

	/**
	 * @since 9.0
	 */
	listener: SKNode | null;

	readonly physicsWorld: SKPhysicsWorld;

	scaleMode: SKSceneScaleMode;

	size: CGSize;

	readonly view: SKView | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { size: CGSize; });

	constructor(args: interop.Args<{}, SKScene.Initializers>);

	convertPointFromView(point: CGPoint): CGPoint;

	convertPointToView(point: CGPoint): CGPoint;

	/**
	 * @since 8.0
	 */
	didApplyConstraints(): void;

	didChangeSize(oldSize: CGSize): void;

	didEvaluateActions(): void;

	/**
	 * @since 8.0
	 */
	didFinishUpdate(): void;

	didMoveToView(view: SKView): void;

	didSimulatePhysics(): void;

	initWithSize(size: CGSize): this;

	/**
	 * @since 10.0
	 */
	sceneDidLoad(): void;

	update(currentTime: number): void;

	willMoveFromView(view: SKView): void;
}

export namespace SKScene {
	/** The initializer token objects SKScene answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { size: CGSize; };
}

/**
 * @since 8.0
 */
export interface SKSceneDelegate extends NSObjectProtocol {

	didApplyConstraintsForScene?(scene: SKScene): void;

	didEvaluateActionsForScene?(scene: SKScene): void;

	didFinishUpdateForScene?(scene: SKScene): void;

	didSimulatePhysicsForScene?(scene: SKScene): void;

	updateForScene?(currentTime: number, scene: SKScene): void;
}
export var SKSceneDelegate: {

	prototype: SKSceneDelegate;
};

/**
 * @since 7.0
 */
export const enum SKSceneScaleMode {

	Fill = 0,

	AspectFill = 1,

	AspectFit = 2,

	ResizeFill = 3
}

/**
 * @since 8.0
 */
export class SKShader extends NSObject implements NSCopying, NSSecureCoding {

	static shader(): SKShader;

	static shaderWithFileNamed(name: string): SKShader;

	static shaderWithSource(source: string): SKShader;

	static shaderWithSourceUniforms(source: string, uniforms: NSArray<SKUniform> | SKUniform[]): SKShader;

	/**
	 * @since 9.0
	 */
	attributes: NSArray<SKAttribute>;

	source: string | null;

	uniforms: NSArray<SKUniform>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { source: string; });

	constructor(o: { source: string; uniforms: NSArray<SKUniform> | SKUniform[]; });

	constructor(args: interop.Args<{}, SKShader.Initializers>);

	addUniform(uniform: SKUniform): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithSource(source: string): this;

	initWithSourceUniforms(source: string, uniforms: NSArray<SKUniform> | SKUniform[]): this;

	removeUniformNamed(name: string): void;

	uniformNamed(name: string): SKUniform | null;
}

export namespace SKShader {
	/** The initializer token objects SKShader answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { source: string; } | { source: string; uniforms: NSArray<SKUniform> | SKUniform[]; };
}

export class SKShapeNode extends SKNode {

	static node(): SKShapeNode; // inherited from SKNode

	static nodeWithFileNamed(filename: string): SKShapeNode; // inherited from SKNode

	/**
	 * @since 12.0
	 */
	static nodeWithFileNamedSecurelyWithClassesAndError(filename: string, classes: NSSet<typeof NSObject>, error?: interop.Reference<NSError>): SKShapeNode; // inherited from SKNode

	/**
	 * @since 8.0
	 */
	static shapeNodeWithCircleOfRadius(radius: number): SKShapeNode;

	/**
	 * @since 8.0
	 */
	static shapeNodeWithEllipseInRect(rect: CGRect): SKShapeNode;

	/**
	 * @since 8.0
	 */
	static shapeNodeWithEllipseOfSize(size: CGSize): SKShapeNode;

	/**
	 * @since 8.0
	 */
	static shapeNodeWithPath(path: any): SKShapeNode;

	/**
	 * @since 8.0
	 */
	static shapeNodeWithPathCentered(path: any, centered: boolean): SKShapeNode;

	/**
	 * @since 8.0
	 */
	static shapeNodeWithPointsCount(points: interop.Pointer | interop.Reference<CGPoint> | ArrayBufferLike | ArrayBufferView, numPoints: number): SKShapeNode;

	/**
	 * @since 8.0
	 */
	static shapeNodeWithRect(rect: CGRect): SKShapeNode;

	/**
	 * @since 8.0
	 */
	static shapeNodeWithRectCornerRadius(rect: CGRect, cornerRadius: number): SKShapeNode;

	/**
	 * @since 8.0
	 */
	static shapeNodeWithRectOfSize(size: CGSize): SKShapeNode;

	/**
	 * @since 8.0
	 */
	static shapeNodeWithRectOfSizeCornerRadius(size: CGSize, cornerRadius: number): SKShapeNode;

	/**
	 * @since 8.0
	 */
	static shapeNodeWithSplinePointsCount(points: interop.Pointer | interop.Reference<CGPoint> | ArrayBufferLike | ArrayBufferView, numPoints: number): SKShapeNode;

	antialiased: boolean;

	blendMode: SKBlendMode;

	fillColor: UIColor;

	/**
	 * @since 8.0
	 */
	fillShader: SKShader | null;

	/**
	 * @since 8.0
	 */
	fillTexture: SKTexture | null;

	glowWidth: number;

	lineCap: CGLineCap;

	lineJoin: CGLineJoin;

	readonly lineLength: number;

	lineWidth: number;

	miterLimit: number;

	path: any | null;

	strokeColor: UIColor;

	/**
	 * @since 8.0
	 */
	strokeShader: SKShader | null;

	/**
	 * @since 8.0
	 */
	strokeTexture: SKTexture | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKShapeNode.Initializers>);
}

export namespace SKShapeNode {
	/** The initializer token objects SKShapeNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SKSpriteNode extends SKNode implements SKWarpable {

	static node(): SKSpriteNode; // inherited from SKNode

	static nodeWithFileNamed(filename: string): SKSpriteNode; // inherited from SKNode

	/**
	 * @since 12.0
	 */
	static nodeWithFileNamedSecurelyWithClassesAndError(filename: string, classes: NSSet<typeof NSObject>, error?: interop.Reference<NSError>): SKSpriteNode; // inherited from SKNode

	static spriteNodeWithColorSize(color: UIColor, size: CGSize): SKSpriteNode;

	static spriteNodeWithImageNamed(name: string): SKSpriteNode;

	static spriteNodeWithImageNamedNormalMapped(name: string, generateNormalMap: boolean): SKSpriteNode;

	static spriteNodeWithTexture(texture: SKTexture | null): SKSpriteNode;

	static spriteNodeWithTextureNormalMap(texture: SKTexture | null, normalMap: SKTexture | null): SKSpriteNode;

	static spriteNodeWithTextureSize(texture: SKTexture | null, size: CGSize): SKSpriteNode;

	anchorPoint: CGPoint;

	blendMode: SKBlendMode;

	centerRect: CGRect;

	color: UIColor;

	colorBlendFactor: number;

	/**
	 * @since 8.0
	 */
	lightingBitMask: number;

	/**
	 * @since 8.0
	 */
	normalTexture: SKTexture | null;

	/**
	 * @since 8.0
	 */
	shader: SKShader | null;

	/**
	 * @since 8.0
	 */
	shadowCastBitMask: number;

	/**
	 * @since 8.0
	 */
	shadowedBitMask: number;

	size: CGSize;

	texture: SKTexture | null;

	subdivisionLevels: number; // inherited from SKWarpable

	warpGeometry: SKWarpGeometry | null; // inherited from SKWarpable

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { color: UIColor; size: CGSize; });

	constructor(o: { imageNamed: string; });

	constructor(o: { texture: SKTexture | null; });

	constructor(o: { texture: SKTexture | null; color: UIColor; size: CGSize; });

	constructor(args: interop.Args<{}, SKSpriteNode.Initializers>);

	initWithColorSize(color: UIColor, size: CGSize): this;

	initWithImageNamed(name: string): this;

	initWithTexture(texture: SKTexture | null): this;

	initWithTextureColorSize(texture: SKTexture | null, color: UIColor, size: CGSize): this;

	/**
	 * @since 10.0
	 */
	scaleToSize(size: CGSize): void;
}

export namespace SKSpriteNode {
	/** The initializer token objects SKSpriteNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { color: UIColor; size: CGSize; } | { imageNamed: string; } | { texture: SKTexture | null; } | { texture: SKTexture | null; color: UIColor; size: CGSize; };
}

export class SKTexture extends NSObject implements NSCopying, NSSecureCoding {

	static preloadTexturesWithCompletionHandler(textures: NSArray<SKTexture> | SKTexture[], completionHandler: () => void): void;

	/**
	 * @since 8.0
	 */
	static textureNoiseWithSmoothnessSizeGrayscale(smoothness: number, size: CGSize, grayscale: boolean): SKTexture;

	/**
	 * @since 8.0
	 */
	static textureVectorNoiseWithSmoothnessSize(smoothness: number, size: CGSize): SKTexture;

	static textureWithCGImage(image: any): SKTexture;

	static textureWithDataSize(pixelData: NSData, size: CGSize): SKTexture;

	static textureWithDataSizeFlipped(pixelData: NSData, size: CGSize, flipped: boolean): SKTexture;

	static textureWithDataSizeRowLengthAlignment(pixelData: NSData, size: CGSize, rowLength: number, alignment: number): SKTexture;

	static textureWithImage(image: UIImage): SKTexture;

	static textureWithImageNamed(name: string): SKTexture;

	static textureWithRectInTexture(rect: CGRect, texture: SKTexture): SKTexture;

	filteringMode: SKTextureFilteringMode;

	usesMipmaps: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKTexture.Initializers>);

	/**
	 * @since 9.0
	 */
	CGImage(): any;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	preloadWithCompletionHandler(completionHandler: () => void): void;

	size(): CGSize;

	textureByApplyingCIFilter(filter: CIFilter): this;

	/**
	 * @since 8.0
	 */
	textureByGeneratingNormalMap(): this;

	/**
	 * @since 8.0
	 */
	textureByGeneratingNormalMapWithSmoothnessContrast(smoothness: number, contrast: number): this;

	textureRect(): CGRect;
}

export namespace SKTexture {
	/** The initializer token objects SKTexture answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SKTextureAtlas extends NSObject implements NSSecureCoding {

	static atlasNamed(name: string): SKTextureAtlas;

	/**
	 * @since 8.0
	 */
	static atlasWithDictionary(properties: NSDictionary<string, any>): SKTextureAtlas;

	/**
	 * @since 9.0
	 */
	static preloadTextureAtlasesNamedWithCompletionHandler(atlasNames: NSArray<string> | string[], completionHandler: (p1: NSError | null, p2: NSArray<SKTextureAtlas>) => void): void;

	static preloadTextureAtlasesWithCompletionHandler(textureAtlases: NSArray<SKTextureAtlas> | SKTextureAtlas[], completionHandler: () => void): void;

	readonly textureNames: NSArray<string>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKTextureAtlas.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	preloadWithCompletionHandler(completionHandler: () => void): void;

	textureNamed(name: string): SKTexture;
}

export namespace SKTextureAtlas {
	/** The initializer token objects SKTextureAtlas answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 7.0
 */
export const enum SKTextureFilteringMode {

	Nearest = 0,

	Linear = 1
}

/**
 * @since 10.0
 */
export const enum SKTileAdjacencyMask {

	AdjacencyUp = 1,

	AdjacencyUpperRight = 2,

	AdjacencyRight = 4,

	AdjacencyLowerRight = 8,

	AdjacencyDown = 16,

	AdjacencyLowerLeft = 32,

	AdjacencyLeft = 64,

	AdjacencyUpperLeft = 128,

	AdjacencyAll = 255,

	HexFlatAdjacencyUp = 1,

	HexFlatAdjacencyUpperRight = 2,

	HexFlatAdjacencyLowerRight = 4,

	HexFlatAdjacencyDown = 8,

	HexFlatAdjacencyLowerLeft = 16,

	HexFlatAdjacencyUpperLeft = 32,

	HexFlatAdjacencyAll = 63,

	HexPointyAdjacencyUpperLeft = 1,

	HexPointyAdjacencyUpperRight = 2,

	HexPointyAdjacencyRight = 4,

	HexPointyAdjacencyLowerRight = 8,

	HexPointyAdjacencyLowerLeft = 16,

	HexPointyAdjacencyLeft = 32,

	HexPointyAdjacencyAdd = 63,

	AdjacencyUpEdge = 124,

	AdjacencyUpperRightEdge = 112,

	AdjacencyRightEdge = 241,

	AdjacencyLowerRightEdge = 193,

	AdjacencyDownEdge = 199,

	AdjacencyLowerLeftEdge = 7,

	AdjacencyLeftEdge = 31,

	AdjacencyUpperLeftEdge = 28,

	AdjacencyUpperRightCorner = 223,

	AdjacencyLowerRightCorner = 127,

	AdjacencyLowerLeftCorner = 253,

	AdjacencyUpperLeftCorner = 247
}

/**
 * @since 10.0
 */
export class SKTileDefinition extends NSObject implements NSCopying, NSSecureCoding {

	static tileDefinitionWithTexture(texture: SKTexture): SKTileDefinition;

	static tileDefinitionWithTextureNormalTextureSize(texture: SKTexture, normalTexture: SKTexture, size: CGSize): SKTileDefinition;

	static tileDefinitionWithTextureSize(texture: SKTexture, size: CGSize): SKTileDefinition;

	static tileDefinitionWithTexturesNormalTexturesSizeTimePerFrame(textures: NSArray<SKTexture> | SKTexture[], normalTextures: NSArray<SKTexture> | SKTexture[], size: CGSize, timePerFrame: number): SKTileDefinition;

	static tileDefinitionWithTexturesSizeTimePerFrame(textures: NSArray<SKTexture> | SKTexture[], size: CGSize, timePerFrame: number): SKTileDefinition;

	flipHorizontally: boolean;

	flipVertically: boolean;

	name: string | null;

	normalTextures: NSArray<SKTexture>;

	placementWeight: number;

	rotation: SKTileDefinitionRotation;

	size: CGSize;

	textures: NSArray<SKTexture>;

	timePerFrame: number;

	userData: NSMutableDictionary<any, any> | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { texture: SKTexture; });

	constructor(o: { texture: SKTexture; normalTexture: SKTexture; size: CGSize; });

	constructor(o: { texture: SKTexture; size: CGSize; });

	constructor(o: { textures: NSArray<SKTexture> | SKTexture[]; normalTextures: NSArray<SKTexture> | SKTexture[]; size: CGSize; timePerFrame: number; });

	constructor(o: { textures: NSArray<SKTexture> | SKTexture[]; size: CGSize; timePerFrame: number; });

	constructor(args: interop.Args<{}, SKTileDefinition.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTexture(texture: SKTexture): this;

	initWithTextureNormalTextureSize(texture: SKTexture, normalTexture: SKTexture, size: CGSize): this;

	initWithTextureSize(texture: SKTexture, size: CGSize): this;

	initWithTexturesNormalTexturesSizeTimePerFrame(textures: NSArray<SKTexture> | SKTexture[], normalTextures: NSArray<SKTexture> | SKTexture[], size: CGSize, timePerFrame: number): this;

	initWithTexturesSizeTimePerFrame(textures: NSArray<SKTexture> | SKTexture[], size: CGSize, timePerFrame: number): this;
}

export namespace SKTileDefinition {
	/** The initializer token objects SKTileDefinition answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { texture: SKTexture; } | { texture: SKTexture; normalTexture: SKTexture; size: CGSize; } | { texture: SKTexture; size: CGSize; } | { textures: NSArray<SKTexture> | SKTexture[]; normalTextures: NSArray<SKTexture> | SKTexture[]; size: CGSize; timePerFrame: number; } | { textures: NSArray<SKTexture> | SKTexture[]; size: CGSize; timePerFrame: number; };
}

/**
 * @since 10.0
 */
export const enum SKTileDefinitionRotation {

	Rotation0 = 0,

	Rotation90 = 1,

	Rotation180 = 2,

	Rotation270 = 3
}

/**
 * @since 10.0
 */
export class SKTileGroup extends NSObject implements NSCopying, NSSecureCoding {

	static emptyTileGroup(): SKTileGroup;

	static tileGroupWithRules(rules: NSArray<SKTileGroupRule> | SKTileGroupRule[]): SKTileGroup;

	static tileGroupWithTileDefinition(tileDefinition: SKTileDefinition): SKTileGroup;

	name: string | null;

	rules: NSArray<SKTileGroupRule>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { rules: NSArray<SKTileGroupRule> | SKTileGroupRule[]; });

	constructor(o: { tileDefinition: SKTileDefinition; });

	constructor(args: interop.Args<{}, SKTileGroup.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithRules(rules: NSArray<SKTileGroupRule> | SKTileGroupRule[]): this;

	initWithTileDefinition(tileDefinition: SKTileDefinition): this;
}

export namespace SKTileGroup {
	/** The initializer token objects SKTileGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { rules: NSArray<SKTileGroupRule> | SKTileGroupRule[]; } | { tileDefinition: SKTileDefinition; };
}

/**
 * @since 10.0
 */
export class SKTileGroupRule extends NSObject implements NSCopying, NSSecureCoding {

	static tileGroupRuleWithAdjacencyTileDefinitions(adjacency: SKTileAdjacencyMask, tileDefinitions: NSArray<SKTileDefinition> | SKTileDefinition[]): SKTileGroupRule;

	adjacency: SKTileAdjacencyMask;

	name: string | null;

	tileDefinitions: NSArray<SKTileDefinition>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { adjacency: SKTileAdjacencyMask; tileDefinitions: NSArray<SKTileDefinition> | SKTileDefinition[]; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKTileGroupRule.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithAdjacencyTileDefinitions(adjacency: SKTileAdjacencyMask, tileDefinitions: NSArray<SKTileDefinition> | SKTileDefinition[]): this;

	initWithCoder(coder: NSCoder): this;
}

export namespace SKTileGroupRule {
	/** The initializer token objects SKTileGroupRule answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { adjacency: SKTileAdjacencyMask; tileDefinitions: NSArray<SKTileDefinition> | SKTileDefinition[]; } | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class SKTileMapNode extends SKNode implements NSCopying, NSSecureCoding {

	static node(): SKTileMapNode; // inherited from SKNode

	static nodeWithFileNamed(filename: string): SKTileMapNode; // inherited from SKNode

	/**
	 * @since 12.0
	 */
	static nodeWithFileNamedSecurelyWithClassesAndError(filename: string, classes: NSSet<typeof NSObject>, error?: interop.Reference<NSError>): SKTileMapNode; // inherited from SKNode

	static tileMapNodeWithTileSetColumnsRowsTileSize(tileSet: SKTileSet, columns: number, rows: number, tileSize: CGSize): SKTileMapNode;

	static tileMapNodeWithTileSetColumnsRowsTileSizeFillWithTileGroup(tileSet: SKTileSet, columns: number, rows: number, tileSize: CGSize, tileGroup: SKTileGroup): SKTileMapNode;

	static tileMapNodeWithTileSetColumnsRowsTileSizeTileGroupLayout(tileSet: SKTileSet, columns: number, rows: number, tileSize: CGSize, tileGroupLayout: NSArray<SKTileGroup> | SKTileGroup[]): SKTileMapNode;

	anchorPoint: CGPoint;

	blendMode: SKBlendMode;

	color: UIColor;

	colorBlendFactor: number;

	enableAutomapping: boolean;

	lightingBitMask: number;

	readonly mapSize: CGSize;

	numberOfColumns: number;

	numberOfRows: number;

	shader: SKShader | null;

	tileSet: SKTileSet;

	tileSize: CGSize;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { tileSet: SKTileSet; columns: number; rows: number; tileSize: CGSize; });

	constructor(o: { tileSet: SKTileSet; columns: number; rows: number; tileSize: CGSize; fillWithTileGroup: SKTileGroup; });

	constructor(o: { tileSet: SKTileSet; columns: number; rows: number; tileSize: CGSize; tileGroupLayout: NSArray<SKTileGroup> | SKTileGroup[]; });

	constructor(args: interop.Args<{}, SKTileMapNode.Initializers>);

	centerOfTileAtColumnRow(column: number, row: number): CGPoint;

	fillWithTileGroup(tileGroup: SKTileGroup | null): void;

	initWithTileSetColumnsRowsTileSize(tileSet: SKTileSet, columns: number, rows: number, tileSize: CGSize): this;

	initWithTileSetColumnsRowsTileSizeFillWithTileGroup(tileSet: SKTileSet, columns: number, rows: number, tileSize: CGSize, tileGroup: SKTileGroup): this;

	initWithTileSetColumnsRowsTileSizeTileGroupLayout(tileSet: SKTileSet, columns: number, rows: number, tileSize: CGSize, tileGroupLayout: NSArray<SKTileGroup> | SKTileGroup[]): this;

	setTileGroupAndTileDefinitionForColumnRow(tileGroup: SKTileGroup, tileDefinition: SKTileDefinition, column: number, row: number): void;

	setTileGroupForColumnRow(tileGroup: SKTileGroup | null, column: number, row: number): void;

	tileColumnIndexFromPosition(position: CGPoint): number;

	tileDefinitionAtColumnRow(column: number, row: number): SKTileDefinition | null;

	tileGroupAtColumnRow(column: number, row: number): SKTileGroup | null;

	tileRowIndexFromPosition(position: CGPoint): number;
}

export namespace SKTileMapNode {
	/** The initializer token objects SKTileMapNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { tileSet: SKTileSet; columns: number; rows: number; tileSize: CGSize; } | { tileSet: SKTileSet; columns: number; rows: number; tileSize: CGSize; fillWithTileGroup: SKTileGroup; } | { tileSet: SKTileSet; columns: number; rows: number; tileSize: CGSize; tileGroupLayout: NSArray<SKTileGroup> | SKTileGroup[]; };
}

/**
 * @since 10.0
 */
export class SKTileSet extends NSObject implements NSCopying, NSSecureCoding {

	static tileSetFromURL(url: NSURL): SKTileSet;

	static tileSetNamed(name: string): SKTileSet;

	static tileSetWithTileGroups(tileGroups: NSArray<SKTileGroup> | SKTileGroup[]): SKTileSet;

	static tileSetWithTileGroupsTileSetType(tileGroups: NSArray<SKTileGroup> | SKTileGroup[], tileSetType: SKTileSetType): SKTileSet;

	defaultTileGroup: SKTileGroup | null;

	defaultTileSize: CGSize;

	name: string | null;

	tileGroups: NSArray<SKTileGroup>;

	type: SKTileSetType;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { tileGroups: NSArray<SKTileGroup> | SKTileGroup[]; });

	constructor(o: { tileGroups: NSArray<SKTileGroup> | SKTileGroup[]; tileSetType: SKTileSetType; });

	constructor(args: interop.Args<{}, SKTileSet.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithTileGroups(tileGroups: NSArray<SKTileGroup> | SKTileGroup[]): this;

	initWithTileGroupsTileSetType(tileGroups: NSArray<SKTileGroup> | SKTileGroup[], tileSetType: SKTileSetType): this;
}

export namespace SKTileSet {
	/** The initializer token objects SKTileSet answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { tileGroups: NSArray<SKTileGroup> | SKTileGroup[]; } | { tileGroups: NSArray<SKTileGroup> | SKTileGroup[]; tileSetType: SKTileSetType; };
}

/**
 * @since 10.0
 */
export const enum SKTileSetType {

	Grid = 0,

	Isometric = 1,

	HexagonalFlat = 2,

	HexagonalPointy = 3
}

/**
 * @since 11.0
 */
export class SKTransformNode extends SKNode {

	static node(): SKTransformNode; // inherited from SKNode

	static nodeWithFileNamed(filename: string): SKTransformNode; // inherited from SKNode

	/**
	 * @since 12.0
	 */
	static nodeWithFileNamedSecurelyWithClassesAndError(filename: string, classes: NSSet<typeof NSObject>, error?: interop.Reference<NSError>): SKTransformNode; // inherited from SKNode

	xRotation: number;

	yRotation: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKTransformNode.Initializers>);

	eulerAngles(): interop.Reference<number>;

	quaternion(): simd_quatf;

	rotationMatrix(): simd_float3x3;

	setEulerAngles(euler: interop.Reference<number>): void;

	setQuaternion(quaternion: simd_quatf): void;

	setRotationMatrix(rotationMatrix: simd_float3x3): void;
}

export namespace SKTransformNode {
	/** The initializer token objects SKTransformNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export class SKTransition extends NSObject implements NSCopying {

	static crossFadeWithDuration(sec: number): SKTransition;

	static doorsCloseHorizontalWithDuration(sec: number): SKTransition;

	static doorsCloseVerticalWithDuration(sec: number): SKTransition;

	static doorsOpenHorizontalWithDuration(sec: number): SKTransition;

	static doorsOpenVerticalWithDuration(sec: number): SKTransition;

	static doorwayWithDuration(sec: number): SKTransition;

	static fadeWithColorDuration(color: UIColor, sec: number): SKTransition;

	static fadeWithDuration(sec: number): SKTransition;

	static flipHorizontalWithDuration(sec: number): SKTransition;

	static flipVerticalWithDuration(sec: number): SKTransition;

	static moveInWithDirectionDuration(direction: SKTransitionDirection, sec: number): SKTransition;

	static pushWithDirectionDuration(direction: SKTransitionDirection, sec: number): SKTransition;

	static revealWithDirectionDuration(direction: SKTransitionDirection, sec: number): SKTransition;

	static transitionWithCIFilterDuration(filter: CIFilter, sec: number): SKTransition;

	pausesIncomingScene: boolean;

	pausesOutgoingScene: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SKTransition.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace SKTransition {
	/** The initializer token objects SKTransition answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 7.0
 */
export const enum SKTransitionDirection {

	Up = 0,

	Down = 1,

	Right = 2,

	Left = 3
}

/**
 * @since 8.0
 */
export class SKUniform extends NSObject implements NSCopying, NSSecureCoding {

	static uniformWithName(name: string): SKUniform;

	static uniformWithNameFloat(name: string, value: number): SKUniform;

	/**
	 * @since 10.0
	 */
	static uniformWithNameMatrixFloat2x2(name: string, value: simd_float2x2): SKUniform;

	/**
	 * @since 10.0
	 */
	static uniformWithNameMatrixFloat3x3(name: string, value: simd_float3x3): SKUniform;

	/**
	 * @since 10.0
	 */
	static uniformWithNameMatrixFloat4x4(name: string, value: simd_float4x4): SKUniform;

	static uniformWithNameTexture(name: string, texture: SKTexture | null): SKUniform;

	/**
	 * @since 10.0
	 */
	static uniformWithNameVectorFloat2(name: string, value: interop.Reference<number>): SKUniform;

	/**
	 * @since 10.0
	 */
	static uniformWithNameVectorFloat3(name: string, value: interop.Reference<number>): SKUniform;

	/**
	 * @since 10.0
	 */
	static uniformWithNameVectorFloat4(name: string, value: interop.Reference<number>): SKUniform;

	floatValue: number;

	/**
	 * @since 10.0
	 */
	matrixFloat2x2Value: simd_float2x2;

	/**
	 * @since 10.0
	 */
	matrixFloat3x3Value: simd_float3x3;

	/**
	 * @since 10.0
	 */
	matrixFloat4x4Value: simd_float4x4;

	readonly name: string;

	textureValue: SKTexture | null;

	readonly uniformType: SKUniformType;

	/**
	 * @since 10.0
	 */
	vectorFloat2Value: interop.Reference<number>;

	/**
	 * @since 10.0
	 */
	vectorFloat3Value: interop.Reference<number>;

	/**
	 * @since 10.0
	 */
	vectorFloat4Value: interop.Reference<number>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { name: string; });

	constructor(o: { name: string; float: number; });

	/**
	 * @since 10.0
	 */
	constructor(o: { name: string; matrixFloat2x2: simd_float2x2; });

	/**
	 * @since 10.0
	 */
	constructor(o: { name: string; matrixFloat3x3: simd_float3x3; });

	/**
	 * @since 10.0
	 */
	constructor(o: { name: string; matrixFloat4x4: simd_float4x4; });

	constructor(o: { name: string; texture: SKTexture | null; });

	/**
	 * @since 10.0
	 */
	constructor(o: { name: string; vectorFloat2: interop.Reference<number>; });

	/**
	 * @since 10.0
	 */
	constructor(o: { name: string; vectorFloat3: interop.Reference<number>; });

	/**
	 * @since 10.0
	 */
	constructor(o: { name: string; vectorFloat4: interop.Reference<number>; });

	constructor(args: interop.Args<{}, SKUniform.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithName(name: string): this;

	initWithNameFloat(name: string, value: number): this;

	/**
	 * @since 10.0
	 */
	initWithNameMatrixFloat2x2(name: string, value: simd_float2x2): this;

	/**
	 * @since 10.0
	 */
	initWithNameMatrixFloat3x3(name: string, value: simd_float3x3): this;

	/**
	 * @since 10.0
	 */
	initWithNameMatrixFloat4x4(name: string, value: simd_float4x4): this;

	initWithNameTexture(name: string, texture: SKTexture | null): this;

	/**
	 * @since 10.0
	 */
	initWithNameVectorFloat2(name: string, value: interop.Reference<number>): this;

	/**
	 * @since 10.0
	 */
	initWithNameVectorFloat3(name: string, value: interop.Reference<number>): this;

	/**
	 * @since 10.0
	 */
	initWithNameVectorFloat4(name: string, value: interop.Reference<number>): this;
}

export namespace SKUniform {
	/** The initializer token objects SKUniform answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { name: string; } | { name: string; float: number; } | { name: string; matrixFloat2x2: simd_float2x2; } | { name: string; matrixFloat3x3: simd_float3x3; } | { name: string; matrixFloat4x4: simd_float4x4; } | { name: string; texture: SKTexture | null; } | { name: string; vectorFloat2: interop.Reference<number>; } | { name: string; vectorFloat3: interop.Reference<number>; } | { name: string; vectorFloat4: interop.Reference<number>; };
}

/**
 * @since 8.0
 */
export const enum SKUniformType {

	None = 0,

	Float = 1,

	FloatVector2 = 2,

	FloatVector3 = 3,

	FloatVector4 = 4,

	FloatMatrix2 = 5,

	FloatMatrix3 = 6,

	FloatMatrix4 = 7,

	Texture = 8
}

export class SKVideoNode extends SKNode {

	static node(): SKVideoNode; // inherited from SKNode

	static nodeWithFileNamed(filename: string): SKVideoNode; // inherited from SKNode

	/**
	 * @since 12.0
	 */
	static nodeWithFileNamedSecurelyWithClassesAndError(filename: string, classes: NSSet<typeof NSObject>, error?: interop.Reference<NSError>): SKVideoNode; // inherited from SKNode

	static videoNodeWithAVPlayer(player: AVPlayer): SKVideoNode;

	/**
	 * @since 9.0
	 */
	static videoNodeWithFileNamed(videoFile: string): SKVideoNode;

	/**
	 * @since 9.0
	 */
	static videoNodeWithURL(videoURL: NSURL): SKVideoNode;

	/**
	 * @since 7.0
	 * @deprecated 9.0
	 */
	static videoNodeWithVideoFileNamed(videoFile: string): SKVideoNode;

	/**
	 * @since 7.0
	 * @deprecated 9.0
	 */
	static videoNodeWithVideoURL(videoURL: NSURL): SKVideoNode;

	anchorPoint: CGPoint;

	size: CGSize;

	constructor(); // inherited from NSObject

	constructor(o: { AVPlayer: AVPlayer; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 8.0
	 */
	constructor(o: { fileNamed: string; });

	/**
	 * @since 8.0
	 */
	constructor(o: { URL: NSURL; });

	/**
	 * @since 7.0
	 * @deprecated 8.0
	 */
	constructor(o: { videoFileNamed: string; });

	/**
	 * @since 7.0
	 * @deprecated 8.0
	 */
	constructor(o: { videoURL: NSURL; });

	constructor(args: interop.Args<{}, SKVideoNode.Initializers>);

	initWithAVPlayer(player: AVPlayer): this;

	/**
	 * @since 8.0
	 */
	initWithFileNamed(videoFile: string): this;

	/**
	 * @since 8.0
	 */
	initWithURL(url: NSURL): this;

	/**
	 * @since 7.0
	 * @deprecated 8.0
	 */
	initWithVideoFileNamed(videoFile: string): this;

	/**
	 * @since 7.0
	 * @deprecated 8.0
	 */
	initWithVideoURL(url: NSURL): this;

	pause(): void;

	play(): void;
}

export namespace SKVideoNode {
	/** The initializer token objects SKVideoNode answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { AVPlayer: AVPlayer; } | { coder: NSCoder; } | { fileNamed: string; } | { URL: NSURL; } | { videoFileNamed: string; } | { videoURL: NSURL; };
}

export class SKView extends UIView {

	static appearance(): SKView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): SKView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): SKView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): SKView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): SKView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): SKView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	allowsTransparency: boolean;

	asynchronous: boolean;

	/**
	 * @since 10.0
	 */
	delegate: NSObject & SKViewDelegate | null;

	disableDepthStencilBuffer: boolean;

	/**
	 * @since 7.0
	 * @deprecated 10.0
	 */
	frameInterval: number;

	ignoresSiblingOrder: boolean;

	paused: boolean;

	/**
	 * @since 10.0
	 * @deprecated 10.0
	 */
	preferredFrameRate: number;

	/**
	 * @since 10.0
	 */
	preferredFramesPerSecond: number;

	readonly scene: SKScene | null;

	/**
	 * @since 8.0
	 */
	shouldCullNonVisibleNodes: boolean;

	showsDrawCount: boolean;

	showsFPS: boolean;

	/**
	 * @since 8.0
	 */
	showsFields: boolean;

	showsNodeCount: boolean;

	/**
	 * @since 8.0
	 */
	showsPhysics: boolean;

	/**
	 * @since 8.0
	 */
	showsQuadCount: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, SKView.Initializers>);

	convertPointFromScene(point: CGPoint, scene: SKScene): CGPoint;

	convertPointToScene(point: CGPoint, scene: SKScene): CGPoint;

	presentScene(scene: SKScene | null): void;

	presentSceneTransition(scene: SKScene, transition: SKTransition): void;

	textureFromNode(node: SKNode): SKTexture | null;

	textureFromNodeCrop(node: SKNode, crop: CGRect): SKTexture | null;
}

export namespace SKView {
	/** The initializer token objects SKView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 10.0
 */
export interface SKViewDelegate extends NSObjectProtocol {

	viewShouldRenderAtTime?(view: SKView, time: number): boolean;
}
export var SKViewDelegate: {

	prototype: SKViewDelegate;
};

/**
 * @since 10.0
 */
export class SKWarpGeometry extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, SKWarpGeometry.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace SKWarpGeometry {
	/** The initializer token objects SKWarpGeometry answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export class SKWarpGeometryGrid extends SKWarpGeometry implements NSSecureCoding {

	static grid(): SKWarpGeometryGrid;

	static gridWithColumnsRows(cols: number, rows: number): SKWarpGeometryGrid;

	static gridWithColumnsRowsSourcePositionsDestPositions(cols: number, rows: number, sourcePositions: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView | null, destPositions: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView | null): SKWarpGeometryGrid;

	readonly numberOfColumns: number;

	readonly numberOfRows: number;

	readonly vertexCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { columns: number; rows: number; sourcePositions: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView | null; destPositions: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView | null; });

	constructor(args: interop.Args<{}, SKWarpGeometryGrid.Initializers>);

	destPositionAtIndex(index: number): interop.Reference<number>;

	gridByReplacingDestPositions(destPositions: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView): this;

	gridByReplacingSourcePositions(sourcePositions: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView): this;

	initWithColumnsRowsSourcePositionsDestPositions(cols: number, rows: number, sourcePositions: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView | null, destPositions: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView | null): this;

	sourcePositionAtIndex(index: number): interop.Reference<number>;
}

export namespace SKWarpGeometryGrid {
	/** The initializer token objects SKWarpGeometryGrid answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { columns: number; rows: number; sourcePositions: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView | null; destPositions: interop.Pointer | interop.Reference<interop.Reference<number>> | ArrayBufferLike | ArrayBufferView | null; };
}

/**
 * @since 10.0
 */
export interface SKWarpable extends NSObjectProtocol {

	subdivisionLevels: number;

	warpGeometry: SKWarpGeometry | null;
}
export var SKWarpable: {

	prototype: SKWarpable;
};
}

declare module "ns:native/ios/UIKit" {
import type * as interop from "ns:interop";
import { CGPoint } from "ns:native/ios/CoreFoundation";
import { SKNode } from "ns:native/ios/SpriteKit";

export interface UITouch {

	locationInNode(node: SKNode): CGPoint;

	previousLocationInNode(node: SKNode): CGPoint;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/SpriteKit": typeof import("ns:native/ios/SpriteKit");
	}
}

/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreVideo.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!Metal.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!OpenGLES.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/QuartzCore" {
import type * as interop from "ns:interop";
import { CGAffineTransform, CGPoint, CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { CVTimeStamp } from "ns:native/ios/CoreVideo";
import { NSArray, NSCoder, NSCopying, NSData, NSDictionary, NSRunLoop, NSSecureCoding } from "ns:native/ios/Foundation";
import { MTLDevice, MTLDrawable, MTLPixelFormat, MTLResidencySet, MTLTexture } from "ns:native/ios/Metal";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { EAGLDrawable } from "ns:native/ios/OpenGLES";
export * from "ns:native/ios/CoreVideo";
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
 * @since 2.0
 */
export interface CAAction {

	runActionForKeyObjectArguments(event: string, anObject: any, dict: NSDictionary<any, any> | null): void;
}
export var CAAction: {

	prototype: CAAction;
};

/**
 * @since 2.0
 */
export class CAAnimation extends NSObject implements CAAction, CAMediaTiming, NSCopying, NSSecureCoding {

	static animation(): CAAnimation;

	static defaultValueForKey(key: string): any | null;

	delegate: CAAnimationDelegate | null;

	/**
	 * @since 15.0
	 */
	preferredFrameRateRange: CAFrameRateRange;

	removedOnCompletion: boolean;

	timingFunction: CAMediaTimingFunction | null;

	autoreverses: boolean; // inherited from CAMediaTiming

	beginTime: number; // inherited from CAMediaTiming

	duration: number; // inherited from CAMediaTiming

	fillMode: string; // inherited from CAMediaTiming

	repeatCount: number; // inherited from CAMediaTiming

	repeatDuration: number; // inherited from CAMediaTiming

	speed: number; // inherited from CAMediaTiming

	timeOffset: number; // inherited from CAMediaTiming

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CAAnimation.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	runActionForKeyObjectArguments(event: string, anObject: any, dict: NSDictionary<any, any> | null): void;

	shouldArchiveValueForKey(key: string): boolean;
}

export namespace CAAnimation {
	/** The initializer token objects CAAnimation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 10.0
 */
export interface CAAnimationDelegate extends NSObjectProtocol {

	animationDidStart?(anim: CAAnimation): void;

	animationDidStopFinished?(anim: CAAnimation, flag: boolean): void;
}
export var CAAnimationDelegate: {

	prototype: CAAnimationDelegate;
};

/**
 * @since 2.0
 */
export class CAAnimationGroup extends CAAnimation {

	static animation(): CAAnimationGroup; // inherited from CAAnimation

	animations: NSArray<CAAnimation> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CAAnimationGroup.Initializers>);
}

export namespace CAAnimationGroup {
	/** The initializer token objects CAAnimationGroup answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 2.0
 */
export class CABasicAnimation extends CAPropertyAnimation {

	static animation(): CABasicAnimation; // inherited from CAAnimation

	static animationWithKeyPath(path: string | null): CABasicAnimation; // inherited from CAPropertyAnimation

	byValue: any | null;

	fromValue: any | null;

	toValue: any | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CABasicAnimation.Initializers>);
}

export namespace CABasicAnimation {
	/** The initializer token objects CABasicAnimation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export const enum CACornerMask {

	kCALayerMinXMinYCorner = 1,

	kCALayerMaxXMinYCorner = 2,

	kCALayerMinXMaxYCorner = 4,

	kCALayerMaxXMaxYCorner = 8
}

/**
 * @since 2.0
 */
export function CACurrentMediaTime(): number;

/**
 * @since 3.1
 */
export class CADisplayLink extends NSObject {

	static displayLinkWithTargetSelector(target: any, sel: string): CADisplayLink;

	readonly duration: number;

	/**
	 * @since 3.1
	 * @deprecated 10.0
	 */
	frameInterval: number;

	paused: boolean;

	/**
	 * @since 15.0
	 */
	preferredFrameRateRange: CAFrameRateRange;

	/**
	 * @since 10.0
	 * @deprecated 100000
	 */
	preferredFramesPerSecond: number;

	/**
	 * @since 10.0
	 */
	readonly targetTimestamp: number;

	readonly timestamp: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CADisplayLink.Initializers>);

	addToRunLoopForMode(runloop: NSRunLoop, mode: string): void;

	invalidate(): void;

	removeFromRunLoopForMode(runloop: NSRunLoop, mode: string): void;
}

export namespace CADisplayLink {
	/** The initializer token objects CADisplayLink answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export var CADynamicRangeAutomatic: string;

/**
 * @since 26.0
 */
export var CADynamicRangeConstrainedHigh: string;

/**
 * @since 26.0
 */
export var CADynamicRangeHigh: string;

/**
 * @since 26.0
 */
export var CADynamicRangeStandard: string;

/**
 * @since 2.0
 * @deprecated 12.0
 */
export class CAEAGLLayer extends CALayer implements EAGLDrawable {

	static layer(): CAEAGLLayer; // inherited from CALayer

	/**
	 * @since 9.0
	 */
	presentsWithTransaction: boolean;

	drawableProperties: NSDictionary<string, any> | null; // inherited from EAGLDrawable

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { layer: any; }); // inherited from CALayer

	constructor(args: interop.Args<{}, CAEAGLLayer.Initializers>);
}

export namespace CAEAGLLayer {
	/** The initializer token objects CAEAGLLayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { layer: any; };
}

/**
 * @since 16.0
 */
export class CAEDRMetadata extends NSObject implements NSCopying, NSSecureCoding {

	static HDR10MetadataWithDisplayInfoContentInfoOpticalOutputScale(displayData: NSData | null, contentData: NSData | null, scale: number): CAEDRMetadata;

	static HDR10MetadataWithMinLuminanceMaxLuminanceOpticalOutputScale(minNits: number, maxNits: number, scale: number): CAEDRMetadata;

	/**
	 * @since 17.0
	 */
	static HLGMetadataWithAmbientViewingEnvironment(data: NSData): CAEDRMetadata;

	static readonly HLGMetadata: CAEDRMetadata;

	/**
	 * @since 16.0
	 */
	static readonly available: boolean;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CAEDRMetadata.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CAEDRMetadata {
	/** The initializer token objects CAEDRMetadata answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 8.0
 */
export const enum CAEdgeAntialiasingMask {

	kCALayerLeftEdge = 1,

	kCALayerRightEdge = 2,

	kCALayerBottomEdge = 4,

	kCALayerTopEdge = 8
}

/**
 * @since 5.0
 */
export class CAEmitterCell extends NSObject implements CAMediaTiming, NSSecureCoding {

	static defaultValueForKey(key: string): any | null;

	static emitterCell(): CAEmitterCell;

	alphaRange: number;

	alphaSpeed: number;

	birthRate: number;

	blueRange: number;

	blueSpeed: number;

	color: any | null;

	contents: any | null;

	contentsRect: CGRect;

	contentsScale: number;

	emissionLatitude: number;

	emissionLongitude: number;

	emissionRange: number;

	emitterCells: NSArray<CAEmitterCell> | null;

	enabled: boolean;

	greenRange: number;

	greenSpeed: number;

	lifetime: number;

	lifetimeRange: number;

	magnificationFilter: string;

	minificationFilter: string;

	minificationFilterBias: number;

	name: string | null;

	redRange: number;

	redSpeed: number;

	scale: number;

	scaleRange: number;

	scaleSpeed: number;

	spin: number;

	spinRange: number;

	style: NSDictionary<any, any> | null;

	velocity: number;

	velocityRange: number;

	xAcceleration: number;

	yAcceleration: number;

	zAcceleration: number;

	autoreverses: boolean; // inherited from CAMediaTiming

	beginTime: number; // inherited from CAMediaTiming

	duration: number; // inherited from CAMediaTiming

	fillMode: string; // inherited from CAMediaTiming

	repeatCount: number; // inherited from CAMediaTiming

	repeatDuration: number; // inherited from CAMediaTiming

	speed: number; // inherited from CAMediaTiming

	timeOffset: number; // inherited from CAMediaTiming

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CAEmitterCell.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	shouldArchiveValueForKey(key: string): boolean;
}

export namespace CAEmitterCell {
	/** The initializer token objects CAEmitterCell answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 5.0
 */
export class CAEmitterLayer extends CALayer {

	static layer(): CAEmitterLayer; // inherited from CALayer

	birthRate: number;

	emitterCells: NSArray<CAEmitterCell> | null;

	emitterDepth: number;

	emitterMode: string;

	emitterPosition: CGPoint;

	emitterShape: string;

	emitterSize: CGSize;

	emitterZPosition: number;

	lifetime: number;

	preservesDepth: boolean;

	renderMode: string;

	scale: number;

	seed: number;

	spin: number;

	velocity: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { layer: any; }); // inherited from CALayer

	constructor(args: interop.Args<{}, CAEmitterLayer.Initializers>);
}

export namespace CAEmitterLayer {
	/** The initializer token objects CAEmitterLayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { layer: any; };
}

/**
 * @since 15.0
 */
export interface CAFrameRateRange {
	minimum: number;
	maximum: number;
	preferred: number;
}
export var CAFrameRateRange: interop.StructType<CAFrameRateRange>;

/**
 * @since 15.0
 */
export var CAFrameRateRangeDefault: CAFrameRateRange;

/**
 * @since 15.0
 */
export function CAFrameRateRangeIsEqualToRange(range: CAFrameRateRange, other: CAFrameRateRange): boolean;

/**
 * @since 15.0
 */
export function CAFrameRateRangeMake(minimum: number, maximum: number, preferred: number): CAFrameRateRange;

/**
 * @since 3.0
 */
export class CAGradientLayer extends CALayer {

	static layer(): CAGradientLayer; // inherited from CALayer

	colors: NSArray<any> | null;

	endPoint: CGPoint;

	locations: NSArray<number> | null;

	startPoint: CGPoint;

	type: string;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { layer: any; }); // inherited from CALayer

	constructor(args: interop.Args<{}, CAGradientLayer.Initializers>);
}

export namespace CAGradientLayer {
	/** The initializer token objects CAGradientLayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { layer: any; };
}

/**
 * @since 2.0
 */
export class CAKeyframeAnimation extends CAPropertyAnimation {

	static animation(): CAKeyframeAnimation; // inherited from CAAnimation

	static animationWithKeyPath(path: string | null): CAKeyframeAnimation; // inherited from CAPropertyAnimation

	biasValues: NSArray<number> | null;

	calculationMode: string;

	continuityValues: NSArray<number> | null;

	keyTimes: NSArray<number> | null;

	path: any | null;

	rotationMode: string | null;

	tensionValues: NSArray<number> | null;

	timingFunctions: NSArray<CAMediaTimingFunction> | null;

	values: NSArray<any> | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CAKeyframeAnimation.Initializers>);
}

export namespace CAKeyframeAnimation {
	/** The initializer token objects CAKeyframeAnimation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 2.0
 */
export class CALayer extends NSObject implements CAMediaTiming, NSSecureCoding {

	/**
	 * @since 13.0
	 */
	static cornerCurveExpansionFactor(curve: string): number;

	static defaultActionForKey(event: string): CAAction | null;

	static defaultValueForKey(key: string): any | null;

	static layer(): CALayer;

	static layerWithRemoteClientId(client_id: number): CALayer;

	static needsDisplayForKey(key: string): boolean;

	actions: NSDictionary<string, CAAction> | null;

	/**
	 * @since 2.0
	 */
	allowsEdgeAntialiasing: boolean;

	/**
	 * @since 2.0
	 */
	allowsGroupOpacity: boolean;

	anchorPoint: CGPoint;

	anchorPointZ: number;

	backgroundColor: any | null;

	backgroundFilters: NSArray<any> | null;

	borderColor: any | null;

	borderWidth: number;

	bounds: CGRect;

	compositingFilter: any | null;

	contents: any | null;

	contentsCenter: CGRect;

	/**
	 * @since 10.0
	 */
	contentsFormat: string;

	contentsGravity: string;

	/**
	 * @since 26.0
	 */
	contentsHeadroom: number;

	contentsRect: CGRect;

	/**
	 * @since 4.0
	 */
	contentsScale: number;

	/**
	 * @since 13.0
	 */
	cornerCurve: string;

	cornerRadius: number;

	delegate: CALayerDelegate | null;

	doubleSided: boolean;

	/**
	 * @since 6.0
	 */
	drawsAsynchronously: boolean;

	edgeAntialiasingMask: CAEdgeAntialiasingMask;

	filters: NSArray<any> | null;

	frame: CGRect;

	geometryFlipped: boolean;

	hidden: boolean;

	magnificationFilter: string;

	mask: CALayer | null;

	/**
	 * @since 11.0
	 */
	maskedCorners: CACornerMask;

	masksToBounds: boolean;

	minificationFilter: string;

	minificationFilterBias: number;

	name: string | null;

	needsDisplayOnBoundsChange: boolean;

	opacity: number;

	opaque: boolean;

	position: CGPoint;

	/**
	 * @since 26.0
	 */
	preferredDynamicRange: string;

	rasterizationScale: number;

	shadowColor: any | null;

	shadowOffset: CGSize;

	shadowOpacity: number;

	shadowPath: any | null;

	shadowRadius: number;

	shouldRasterize: boolean;

	style: NSDictionary<any, any> | null;

	sublayerTransform: CATransform3D;

	sublayers: NSArray<CALayer> | null;

	readonly superlayer: CALayer | null;

	/**
	 * @since 18.0
	 */
	toneMapMode: string;

	transform: CATransform3D;

	readonly visibleRect: CGRect;

	/**
	 * @since 17.0
	 * @deprecated 26.0
	 */
	wantsExtendedDynamicRangeContent: boolean;

	zPosition: number;

	autoreverses: boolean; // inherited from CAMediaTiming

	beginTime: number; // inherited from CAMediaTiming

	duration: number; // inherited from CAMediaTiming

	fillMode: string; // inherited from CAMediaTiming

	repeatCount: number; // inherited from CAMediaTiming

	repeatDuration: number; // inherited from CAMediaTiming

	speed: number; // inherited from CAMediaTiming

	timeOffset: number; // inherited from CAMediaTiming

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { layer: any; });

	constructor(args: interop.Args<{}, CALayer.Initializers>);

	actionForKey(event: string): CAAction | null;

	addAnimationForKey(anim: CAAnimation, key: string | null): void;

	addSublayer(layer: CALayer): void;

	affineTransform(): CGAffineTransform;

	animationForKey(key: string): CAAnimation | null;

	animationKeys(): NSArray<string> | null;

	containsPoint(p: CGPoint): boolean;

	contentsAreFlipped(): boolean;

	convertPointFromLayer(p: CGPoint, l: CALayer | null): CGPoint;

	convertPointToLayer(p: CGPoint, l: CALayer | null): CGPoint;

	convertRectFromLayer(r: CGRect, l: CALayer | null): CGRect;

	convertRectToLayer(r: CGRect, l: CALayer | null): CGRect;

	convertTimeFromLayer(t: number, l: CALayer | null): number;

	convertTimeToLayer(t: number, l: CALayer | null): number;

	display(): void;

	displayIfNeeded(): void;

	drawInContext(ctx: any): void;

	encodeWithCoder(coder: NSCoder): void;

	hitTest(p: CGPoint): CALayer | null;

	initWithCoder(coder: NSCoder): this;

	initWithLayer(layer: any): this;

	insertSublayerAbove(layer: CALayer, sibling: CALayer | null): void;

	insertSublayerAtIndex(layer: CALayer, idx: number): void;

	insertSublayerBelow(layer: CALayer, sibling: CALayer | null): void;

	layoutIfNeeded(): void;

	layoutSublayers(): void;

	modelLayer(): this;

	needsDisplay(): boolean;

	needsLayout(): boolean;

	preferredFrameSize(): CGSize;

	presentationLayer(): this;

	removeAllAnimations(): void;

	removeAnimationForKey(key: string): void;

	removeFromSuperlayer(): void;

	renderInContext(ctx: any): void;

	replaceSublayerWith(oldLayer: CALayer, newLayer: CALayer): void;

	scrollPoint(p: CGPoint): void;

	scrollRectToVisible(r: CGRect): void;

	setAffineTransform(m: CGAffineTransform): void;

	setNeedsDisplay(): void;

	setNeedsDisplayInRect(r: CGRect): void;

	setNeedsLayout(): void;

	shouldArchiveValueForKey(key: string): boolean;
}

export namespace CALayer {
	/** The initializer token objects CALayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { layer: any; };
}

/**
 * @since 10.0
 */
export interface CALayerDelegate extends NSObjectProtocol {

	actionForLayerForKey?(layer: CALayer, event: string): CAAction | null;

	displayLayer?(layer: CALayer): void;

	drawLayerInContext?(layer: CALayer, ctx: any): void;

	/**
	 * @since 10.0
	 */
	layerWillDraw?(layer: CALayer): void;

	layoutSublayersOfLayer?(layer: CALayer): void;
}
export var CALayerDelegate: {

	prototype: CALayerDelegate;
};

/**
 * @since 2.0
 */
export interface CAMediaTiming {

	autoreverses: boolean;

	beginTime: number;

	duration: number;

	fillMode: string;

	repeatCount: number;

	repeatDuration: number;

	speed: number;

	timeOffset: number;
}
export var CAMediaTiming: {

	prototype: CAMediaTiming;
};

/**
 * @since 2.0
 */
export class CAMediaTimingFunction extends NSObject implements NSSecureCoding {

	static functionWithControlPoints(c1x: number, c1y: number, c2x: number, c2y: number): CAMediaTimingFunction;

	static functionWithName(name: string): CAMediaTimingFunction;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { controlPoints: number; });

	constructor(args: interop.Args<{}, CAMediaTimingFunction.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	getControlPointAtIndexValues(idx: number, ptr: interop.Reference<number>): void;

	initWithCoder(coder: NSCoder): this;

	initWithControlPoints(c1x: number, c1y: number, c2x: number, c2y: number): this;
}

export namespace CAMediaTimingFunction {
	/** The initializer token objects CAMediaTimingFunction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { controlPoints: number; };
}

/**
 * @since 17.0
 */
export class CAMetalDisplayLink extends NSObject {

	delegate: CAMetalDisplayLinkDelegate | null;

	paused: boolean;

	preferredFrameLatency: number;

	preferredFrameRateRange: CAFrameRateRange;

	constructor(); // inherited from NSObject

	constructor(o: { metalLayer: CAMetalLayer; });

	constructor(args: interop.Args<{}, CAMetalDisplayLink.Initializers>);

	addToRunLoopForMode(runloop: NSRunLoop, mode: string): void;

	initWithMetalLayer(layer: CAMetalLayer): this;

	invalidate(): void;

	removeFromRunLoopForMode(runloop: NSRunLoop, mode: string): void;
}

export namespace CAMetalDisplayLink {
	/** The initializer token objects CAMetalDisplayLink answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { metalLayer: CAMetalLayer; };
}

/**
 * @since 17.0
 */
export interface CAMetalDisplayLinkDelegate {

	metalDisplayLinkNeedsUpdate(link: CAMetalDisplayLink, update: CAMetalDisplayLinkUpdate): void;
}
export var CAMetalDisplayLinkDelegate: {

	prototype: CAMetalDisplayLinkDelegate;
};

/**
 * @since 17.0
 */
export class CAMetalDisplayLinkUpdate extends NSObject {

	readonly drawable: CAMetalDrawable;

	readonly targetPresentationTimestamp: number;

	readonly targetTimestamp: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CAMetalDisplayLinkUpdate.Initializers>);
}

export namespace CAMetalDisplayLinkUpdate {
	/** The initializer token objects CAMetalDisplayLinkUpdate answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface CAMetalDrawable extends MTLDrawable {

	layer: CAMetalLayer;

	texture: MTLTexture;
}
export var CAMetalDrawable: {

	prototype: CAMetalDrawable;
};

/**
 * @since 13.0
 */
export class CAMetalLayer extends CALayer {

	static layer(): CAMetalLayer; // inherited from CALayer

	/**
	 * @since 16.0
	 */
	EDRMetadata: CAEDRMetadata | null;

	/**
	 * @since 11.0
	 */
	allowsNextDrawableTimeout: boolean;

	colorspace: any | null;

	/**
	 * @since 16.0
	 */
	developerHUDProperties: NSDictionary<any, any> | null;

	device: MTLDevice | null;

	drawableSize: CGSize;

	framebufferOnly: boolean;

	/**
	 * @since 11.2
	 */
	maximumDrawableCount: number;

	pixelFormat: MTLPixelFormat;

	/**
	 * @since 13.0
	 */
	readonly preferredDevice: MTLDevice | null;

	presentsWithTransaction: boolean;

	/**
	 * @since 26.0
	 */
	readonly residencySet: MTLResidencySet;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { layer: any; }); // inherited from CALayer

	constructor(args: interop.Args<{}, CAMetalLayer.Initializers>);

	nextDrawable(): CAMetalDrawable | null;
}

export namespace CAMetalLayer {
	/** The initializer token objects CAMetalLayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { layer: any; };
}

/**
 * @since 2.0
 */
export class CAPropertyAnimation extends CAAnimation {

	static animation(): CAPropertyAnimation; // inherited from CAAnimation

	static animationWithKeyPath(path: string | null): CAPropertyAnimation;

	additive: boolean;

	cumulative: boolean;

	keyPath: string | null;

	valueFunction: CAValueFunction | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CAPropertyAnimation.Initializers>);
}

export namespace CAPropertyAnimation {
	/** The initializer token objects CAPropertyAnimation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 2.0
 */
export class CARenderer extends NSObject {

	/**
	 * @since 11.0
	 */
	static rendererWithMTLTextureOptions(tex: MTLTexture, dict: NSDictionary<any, any> | null): CARenderer;

	bounds: CGRect;

	layer: CALayer | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CARenderer.Initializers>);

	addUpdateRect(r: CGRect): void;

	beginFrameAtTimeTimeStamp(t: number, ts: interop.Pointer | interop.Reference<CVTimeStamp> | ArrayBufferLike | ArrayBufferView | null): void;

	endFrame(): void;

	nextFrameTime(): number;

	render(): void;

	setDestination(tex: MTLTexture): void;

	updateBounds(): CGRect;
}

export namespace CARenderer {
	/** The initializer token objects CARenderer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 3.0
 */
export class CAReplicatorLayer extends CALayer {

	static layer(): CAReplicatorLayer; // inherited from CALayer

	instanceAlphaOffset: number;

	instanceBlueOffset: number;

	instanceColor: any | null;

	instanceCount: number;

	instanceDelay: number;

	instanceGreenOffset: number;

	instanceRedOffset: number;

	instanceTransform: CATransform3D;

	preservesDepth: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { layer: any; }); // inherited from CALayer

	constructor(args: interop.Args<{}, CAReplicatorLayer.Initializers>);
}

export namespace CAReplicatorLayer {
	/** The initializer token objects CAReplicatorLayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { layer: any; };
}

/**
 * @since 2.0
 */
export class CAScrollLayer extends CALayer {

	static layer(): CAScrollLayer; // inherited from CALayer

	scrollMode: string;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { layer: any; }); // inherited from CALayer

	constructor(args: interop.Args<{}, CAScrollLayer.Initializers>);

	scrollToPoint(p: CGPoint): void;

	scrollToRect(r: CGRect): void;
}

export namespace CAScrollLayer {
	/** The initializer token objects CAScrollLayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { layer: any; };
}

/**
 * @since 3.0
 */
export class CAShapeLayer extends CALayer {

	static layer(): CAShapeLayer; // inherited from CALayer

	fillColor: any | null;

	fillRule: string;

	lineCap: string;

	lineDashPattern: NSArray<number> | null;

	lineDashPhase: number;

	lineJoin: string;

	lineWidth: number;

	miterLimit: number;

	path: any | null;

	strokeColor: any | null;

	strokeEnd: number;

	strokeStart: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { layer: any; }); // inherited from CALayer

	constructor(args: interop.Args<{}, CAShapeLayer.Initializers>);
}

export namespace CAShapeLayer {
	/** The initializer token objects CAShapeLayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { layer: any; };
}

/**
 * @since 9.0
 */
export class CASpringAnimation extends CABasicAnimation {

	static animation(): CASpringAnimation; // inherited from CAAnimation

	static animationWithKeyPath(path: string | null): CASpringAnimation; // inherited from CAPropertyAnimation

	/**
	 * @since 17.0
	 */
	allowsOverdamping: boolean;

	/**
	 * @since 17.0
	 */
	readonly bounce: number;

	damping: number;

	initialVelocity: number;

	mass: number;

	/**
	 * @since 17.0
	 */
	readonly perceptualDuration: number;

	readonly settlingDuration: number;

	stiffness: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 17.0
	 */
	constructor(o: { perceptualDuration: number; bounce: number; });

	constructor(args: interop.Args<{}, CASpringAnimation.Initializers>);

	/**
	 * @since 17.0
	 */
	initWithPerceptualDurationBounce(perceptualDuration: number, bounce: number): this;
}

export namespace CASpringAnimation {
	/** The initializer token objects CASpringAnimation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { perceptualDuration: number; bounce: number; };
}

/**
 * @since 2.0
 */
export class CATextLayer extends CALayer {

	static layer(): CATextLayer; // inherited from CALayer

	alignmentMode: string;

	allowsFontSubpixelQuantization: boolean;

	font: any | null;

	fontSize: number;

	foregroundColor: any | null;

	string: any | null;

	truncationMode: string;

	wrapped: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { layer: any; }); // inherited from CALayer

	constructor(args: interop.Args<{}, CATextLayer.Initializers>);
}

export namespace CATextLayer {
	/** The initializer token objects CATextLayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { layer: any; };
}

/**
 * @since 2.0
 */
export class CATiledLayer extends CALayer {

	static fadeDuration(): number;

	static layer(): CATiledLayer; // inherited from CALayer

	levelsOfDetail: number;

	levelsOfDetailBias: number;

	tileSize: CGSize;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { layer: any; }); // inherited from CALayer

	constructor(args: interop.Args<{}, CATiledLayer.Initializers>);
}

export namespace CATiledLayer {
	/** The initializer token objects CATiledLayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { layer: any; };
}

/**
 * @since 18.0
 */
export var CAToneMapModeAutomatic: string;

/**
 * @since 18.0
 */
export var CAToneMapModeIfSupported: string;

/**
 * @since 18.0
 */
export var CAToneMapModeNever: string;

/**
 * @since 2.0
 */
export class CATransaction extends NSObject {

	static animationDuration(): number;

	static animationTimingFunction(): CAMediaTimingFunction | null;

	static begin(): void;

	static commit(): void;

	static completionBlock(): () => void | null;

	static disableActions(): boolean;

	static flush(): void;

	static lock(): void;

	static setAnimationDuration(dur: number): void;

	static setAnimationTimingFunction(_function: CAMediaTimingFunction | null): void;

	static setCompletionBlock(block: () => void | null): void;

	static setDisableActions(flag: boolean): void;

	static setValueForKey(anObject: any | null, key: string): void;

	static unlock(): void;

	static valueForKey(key: string): any | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CATransaction.Initializers>);
}

export namespace CATransaction {
	/** The initializer token objects CATransaction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 2.0
 */
export interface CATransform3D {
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
export var CATransform3D: interop.StructType<CATransform3D>;

/**
 * @since 2.0
 */
export function CATransform3DConcat(a: CATransform3D, b: CATransform3D): CATransform3D;

/**
 * @since 2.0
 */
export function CATransform3DEqualToTransform(a: CATransform3D, b: CATransform3D): boolean;

/**
 * @since 2.0
 */
export function CATransform3DGetAffineTransform(t: CATransform3D): CGAffineTransform;

/**
 * @since 2.0
 */
export var CATransform3DIdentity: CATransform3D;

/**
 * @since 2.0
 */
export function CATransform3DInvert(t: CATransform3D): CATransform3D;

/**
 * @since 2.0
 */
export function CATransform3DIsAffine(t: CATransform3D): boolean;

/**
 * @since 2.0
 */
export function CATransform3DIsIdentity(t: CATransform3D): boolean;

/**
 * @since 2.0
 */
export function CATransform3DMakeAffineTransform(m: CGAffineTransform): CATransform3D;

/**
 * @since 2.0
 */
export function CATransform3DMakeRotation(angle: number, x: number, y: number, z: number): CATransform3D;

/**
 * @since 2.0
 */
export function CATransform3DMakeScale(sx: number, sy: number, sz: number): CATransform3D;

/**
 * @since 2.0
 */
export function CATransform3DMakeTranslation(tx: number, ty: number, tz: number): CATransform3D;

/**
 * @since 2.0
 */
export function CATransform3DRotate(t: CATransform3D, angle: number, x: number, y: number, z: number): CATransform3D;

/**
 * @since 2.0
 */
export function CATransform3DScale(t: CATransform3D, sx: number, sy: number, sz: number): CATransform3D;

/**
 * @since 2.0
 */
export function CATransform3DTranslate(t: CATransform3D, tx: number, ty: number, tz: number): CATransform3D;

/**
 * @since 3.0
 */
export class CATransformLayer extends CALayer {

	static layer(): CATransformLayer; // inherited from CALayer

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { layer: any; }); // inherited from CALayer

	constructor(args: interop.Args<{}, CATransformLayer.Initializers>);
}

export namespace CATransformLayer {
	/** The initializer token objects CATransformLayer answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { layer: any; };
}

/**
 * @since 2.0
 */
export class CATransition extends CAAnimation {

	static animation(): CATransition; // inherited from CAAnimation

	endProgress: number;

	startProgress: number;

	subtype: string | null;

	type: string;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CATransition.Initializers>);
}

export namespace CATransition {
	/** The initializer token objects CATransition answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 3.0
 */
export class CAValueFunction extends NSObject implements NSSecureCoding {

	static functionWithName(name: string): CAValueFunction;

	readonly name: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CAValueFunction.Initializers>);

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CAValueFunction {
	/** The initializer token objects CAValueFunction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 3.2
 */
export var kCAAlignmentCenter: string;

/**
 * @since 3.2
 */
export var kCAAlignmentJustified: string;

/**
 * @since 3.2
 */
export var kCAAlignmentLeft: string;

/**
 * @since 3.2
 */
export var kCAAlignmentNatural: string;

/**
 * @since 3.2
 */
export var kCAAlignmentRight: string;

/**
 * @since 4.0
 */
export var kCAAnimationCubic: string;

/**
 * @since 4.0
 */
export var kCAAnimationCubicPaced: string;

/**
 * @since 2.0
 */
export var kCAAnimationDiscrete: string;

/**
 * @since 2.0
 */
export var kCAAnimationLinear: string;

/**
 * @since 2.0
 */
export var kCAAnimationPaced: string;

/**
 * @since 2.0
 */
export var kCAAnimationRotateAuto: string;

/**
 * @since 2.0
 */
export var kCAAnimationRotateAutoReverse: string;

/**
 * @since 12.0
 */
export var kCAContentsFormatAutomatic: string;

/**
 * @since 10.0
 */
export var kCAContentsFormatGray8Uint: string;

/**
 * @since 10.0
 */
export var kCAContentsFormatRGBA16Float: string;

/**
 * @since 10.0
 */
export var kCAContentsFormatRGBA8Uint: string;

/**
 * @since 13.0
 */
export var kCACornerCurveCircular: string;

/**
 * @since 13.0
 */
export var kCACornerCurveContinuous: string;

/**
 * @since 5.0
 */
export var kCAEmitterLayerAdditive: string;

/**
 * @since 5.0
 */
export var kCAEmitterLayerBackToFront: string;

/**
 * @since 5.0
 */
export var kCAEmitterLayerCircle: string;

/**
 * @since 5.0
 */
export var kCAEmitterLayerCuboid: string;

/**
 * @since 5.0
 */
export var kCAEmitterLayerLine: string;

/**
 * @since 5.0
 */
export var kCAEmitterLayerOldestFirst: string;

/**
 * @since 5.0
 */
export var kCAEmitterLayerOldestLast: string;

/**
 * @since 5.0
 */
export var kCAEmitterLayerOutline: string;

/**
 * @since 5.0
 */
export var kCAEmitterLayerPoint: string;

/**
 * @since 5.0
 */
export var kCAEmitterLayerPoints: string;

/**
 * @since 5.0
 */
export var kCAEmitterLayerRectangle: string;

/**
 * @since 5.0
 */
export var kCAEmitterLayerSphere: string;

/**
 * @since 5.0
 */
export var kCAEmitterLayerSurface: string;

/**
 * @since 5.0
 */
export var kCAEmitterLayerUnordered: string;

/**
 * @since 5.0
 */
export var kCAEmitterLayerVolume: string;

/**
 * @since 2.0
 */
export var kCAFillModeBackwards: string;

/**
 * @since 2.0
 */
export var kCAFillModeBoth: string;

/**
 * @since 2.0
 */
export var kCAFillModeForwards: string;

/**
 * @since 2.0
 */
export var kCAFillModeRemoved: string;

/**
 * @since 3.0
 */
export var kCAFillRuleEvenOdd: string;

/**
 * @since 3.0
 */
export var kCAFillRuleNonZero: string;

/**
 * @since 2.0
 */
export var kCAFilterLinear: string;

/**
 * @since 2.0
 */
export var kCAFilterNearest: string;

/**
 * @since 3.0
 */
export var kCAFilterTrilinear: string;

/**
 * @since 3.0
 */
export var kCAGradientLayerAxial: string;

/**
 * @since 12.0
 */
export var kCAGradientLayerConic: string;

/**
 * @since 3.2
 */
export var kCAGradientLayerRadial: string;

/**
 * @since 2.0
 */
export var kCAGravityBottom: string;

/**
 * @since 2.0
 */
export var kCAGravityBottomLeft: string;

/**
 * @since 2.0
 */
export var kCAGravityBottomRight: string;

/**
 * @since 2.0
 */
export var kCAGravityCenter: string;

/**
 * @since 2.0
 */
export var kCAGravityLeft: string;

/**
 * @since 2.0
 */
export var kCAGravityResize: string;

/**
 * @since 2.0
 */
export var kCAGravityResizeAspect: string;

/**
 * @since 2.0
 */
export var kCAGravityResizeAspectFill: string;

/**
 * @since 2.0
 */
export var kCAGravityRight: string;

/**
 * @since 2.0
 */
export var kCAGravityTop: string;

/**
 * @since 2.0
 */
export var kCAGravityTopLeft: string;

/**
 * @since 2.0
 */
export var kCAGravityTopRight: string;

/**
 * @since 3.0
 */
export var kCALineCapButt: string;

/**
 * @since 3.0
 */
export var kCALineCapRound: string;

/**
 * @since 3.0
 */
export var kCALineCapSquare: string;

/**
 * @since 3.0
 */
export var kCALineJoinBevel: string;

/**
 * @since 3.0
 */
export var kCALineJoinMiter: string;

/**
 * @since 3.0
 */
export var kCALineJoinRound: string;

/**
 * @since 3.0
 */
export var kCAMediaTimingFunctionDefault: string;

/**
 * @since 2.0
 */
export var kCAMediaTimingFunctionEaseIn: string;

/**
 * @since 2.0
 */
export var kCAMediaTimingFunctionEaseInEaseOut: string;

/**
 * @since 2.0
 */
export var kCAMediaTimingFunctionEaseOut: string;

/**
 * @since 2.0
 */
export var kCAMediaTimingFunctionLinear: string;

/**
 * @since 2.0
 */
export var kCAOnOrderIn: string;

/**
 * @since 2.0
 */
export var kCAOnOrderOut: string;

/**
 * @since 2.0
 */
export var kCARendererColorSpace: string;

/**
 * @since 12.0
 */
export var kCARendererMetalCommandQueue: string;

/**
 * @since 2.0
 */
export var kCAScrollBoth: string;

/**
 * @since 2.0
 */
export var kCAScrollHorizontally: string;

/**
 * @since 2.0
 */
export var kCAScrollNone: string;

/**
 * @since 2.0
 */
export var kCAScrollVertically: string;

/**
 * @since 2.0
 */
export var kCATransactionAnimationDuration: string;

/**
 * @since 3.0
 */
export var kCATransactionAnimationTimingFunction: string;

/**
 * @since 4.0
 */
export var kCATransactionCompletionBlock: string;

/**
 * @since 2.0
 */
export var kCATransactionDisableActions: string;

/**
 * @since 2.0
 */
export var kCATransition: string;

/**
 * @since 2.0
 */
export var kCATransitionFade: string;

/**
 * @since 2.0
 */
export var kCATransitionFromBottom: string;

/**
 * @since 2.0
 */
export var kCATransitionFromLeft: string;

/**
 * @since 2.0
 */
export var kCATransitionFromRight: string;

/**
 * @since 2.0
 */
export var kCATransitionFromTop: string;

/**
 * @since 2.0
 */
export var kCATransitionMoveIn: string;

/**
 * @since 2.0
 */
export var kCATransitionPush: string;

/**
 * @since 2.0
 */
export var kCATransitionReveal: string;

/**
 * @since 3.2
 */
export var kCATruncationEnd: string;

/**
 * @since 3.2
 */
export var kCATruncationMiddle: string;

/**
 * @since 3.2
 */
export var kCATruncationNone: string;

/**
 * @since 3.2
 */
export var kCATruncationStart: string;

/**
 * @since 3.0
 */
export var kCAValueFunctionRotateX: string;

/**
 * @since 3.0
 */
export var kCAValueFunctionRotateY: string;

/**
 * @since 3.0
 */
export var kCAValueFunctionRotateZ: string;

/**
 * @since 3.0
 */
export var kCAValueFunctionScale: string;

/**
 * @since 3.0
 */
export var kCAValueFunctionScaleX: string;

/**
 * @since 3.0
 */
export var kCAValueFunctionScaleY: string;

/**
 * @since 3.0
 */
export var kCAValueFunctionScaleZ: string;

/**
 * @since 3.0
 */
export var kCAValueFunctionTranslate: string;

/**
 * @since 3.0
 */
export var kCAValueFunctionTranslateX: string;

/**
 * @since 3.0
 */
export var kCAValueFunctionTranslateY: string;

/**
 * @since 3.0
 */
export var kCAValueFunctionTranslateZ: string;
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { CATransform3D } from "ns:native/ios/QuartzCore";

export interface NSNull {

	runActionForKeyObjectArguments(event: string, anObject: any, dict: NSDictionary<any, any> | null): void;
}

export interface NSValue {

	readonly CATransform3DValue: CATransform3D;
}

export namespace NSValue {

	function valueWithCATransform3D(t: CATransform3D): NSValue;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/QuartzCore": typeof import("ns:native/ios/QuartzCore");
	}
}

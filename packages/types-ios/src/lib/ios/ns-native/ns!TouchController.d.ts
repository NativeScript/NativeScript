/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!GameController.d.ts" />
/// <reference path="./ns!Metal.d.ts" />
/// <reference path="./ns!MetalKit.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/TouchController" {
import type * as interop from "ns:interop";
import { CGPoint, CGSize } from "ns:native/ios/CoreFoundation";
import { NSArray } from "ns:native/ios/Foundation";
import { GCController } from "ns:native/ios/GameController";
import { MTLDevice, MTLPixelFormat, MTLRenderCommandEncoder, MTLTexture } from "ns:native/ios/Metal";
import { MTKView } from "ns:native/ios/MetalKit";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIImage } from "ns:native/ios/UIKit";
export * from "ns:native/ios/GameController";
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
 * @since 26.0
 */
export class TCButton extends NSObject implements TCControl, TCControlLayout {

	contents: TCControlContents | null;

	anchor: TCControlLayoutAnchor; // inherited from TCControlLayout

	anchorCoordinateSystem: TCControlLayoutAnchorCoordinateSystem; // inherited from TCControlLayout

	readonly colliderShape: TCColliderShape; // inherited from TCControl

	enabled: boolean; // inherited from TCControl

	highlightDuration: number; // inherited from TCControl

	readonly label: TCControlLabel; // inherited from TCControl

	offset: CGPoint; // inherited from TCControlLayout

	readonly position: CGPoint; // inherited from TCControlLayout

	readonly pressed: boolean; // inherited from TCControl

	size: CGSize; // inherited from TCControlLayout

	zIndex: number; // inherited from TCControlLayout

	handleTouchBeganAtPoint(point: CGPoint): void;

	handleTouchEndedAtPoint(point: CGPoint): void;

	handleTouchMovedAtPoint(point: CGPoint): void;
}

export namespace TCButton {
	/** The initializer token objects TCButton answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export class TCButtonDescriptor extends NSObject {

	anchor: TCControlLayoutAnchor;

	anchorCoordinateSystem: TCControlLayoutAnchorCoordinateSystem;

	colliderShape: TCColliderShape;

	contents: TCControlContents | null;

	highlightDuration: number;

	label: TCControlLabel;

	offset: CGPoint;

	size: CGSize;

	zIndex: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TCButtonDescriptor.Initializers>);
}

export namespace TCButtonDescriptor {
	/** The initializer token objects TCButtonDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export const enum TCColliderShape {

	Circle = 0,

	Rect = 1,

	LeftSide = 2,

	RightSide = 3
}

/**
 * @since 26.0
 */
export interface TCControl extends NSObjectProtocol, TCControlLayout {

	colliderShape: TCColliderShape;

	enabled: boolean;

	highlightDuration?: number;

	label: TCControlLabel;

	pressed: boolean;

	handleTouchBeganAtPoint(point: CGPoint): void;

	handleTouchEndedAtPoint(point: CGPoint): void;

	handleTouchMovedAtPoint(point: CGPoint): void;
}
export var TCControl: {

	prototype: TCControl;
};

/**
 * @since 26.0
 */
export class TCControlContents extends NSObject {

	static buttonContentsForSystemImageNamedSizeShapeController(imageName: string, size: CGSize, shape: TCControlContentsButtonShape, controller: TCTouchController): TCControlContents;

	static contentsWithImages(images: NSArray<TCControlImage> | TCControlImage[]): TCControlContents;

	static directionPadContentsForLabelSizeStyleDirectionController(label: TCControlLabel, size: CGSize, style: TCControlContentsDpadElementStyle, direction: TCControlContentsDpadDirection, controller: TCTouchController): TCControlContents;

	static switchedOnContentsForSystemImageNamedSizeShapeController(imageName: string, size: CGSize, shape: TCControlContentsButtonShape, controller: TCTouchController): TCControlContents;

	static throttleBackgroundContentsOfSizeController(size: CGSize, controller: TCTouchController): TCControlContents;

	static throttleIndicatorContentsOfSizeController(size: CGSize, controller: TCTouchController): TCControlContents;

	static thumbstickBackgroundContentsOfSizeController(size: CGSize, controller: TCTouchController): TCControlContents;

	static thumbstickStickContentsOfSizeController(size: CGSize, controller: TCTouchController): TCControlContents;

	readonly images: NSArray<TCControlImage>;
}

export namespace TCControlContents {
	/** The initializer token objects TCControlContents answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export const enum TCControlContentsButtonShape {

	Circle = 0,

	Rect = 1
}

/**
 * @since 26.0
 */
export const enum TCControlContentsDpadDirection {

	Up = 0,

	Down = 1,

	Left = 2,

	Right = 3
}

/**
 * @since 26.0
 */
export const enum TCControlContentsDpadElementStyle {

	Circle = 0,

	Pentagon = 1
}

/**
 * @since 26.0
 */
export class TCControlImage extends NSObject {

	highlightTexture: MTLTexture | null;

	offset: CGPoint;

	size: CGSize;

	texture: MTLTexture;

	tintColor: any;

	constructor(o: { CGImage: any; size: CGSize; device: MTLDevice; });

	constructor(o: { texture: MTLTexture; size: CGSize; });

	constructor(o: { texture: MTLTexture; size: CGSize; highlightTexture: MTLTexture | null; offset: CGPoint; tintColor: any; });

	constructor(o: { UIImage: UIImage; size: CGSize; device: MTLDevice; });

	constructor(args: interop.Args<{}, TCControlImage.Initializers>);

	initWithCGImageSizeDevice(cgImage: any, size: CGSize, device: MTLDevice): this;

	initWithTextureSize(texture: MTLTexture, size: CGSize): this;

	initWithTextureSizeHighlightTextureOffsetTintColor(texture: MTLTexture, size: CGSize, highlightTexture: MTLTexture | null, offset: CGPoint, tintColor: any): this;

	initWithUIImageSizeDevice(uiImage: UIImage, size: CGSize, device: MTLDevice): this;
}

export namespace TCControlImage {
	/** The initializer token objects TCControlImage answers to, for [interop.initializer.args]. */
	type Initializers = { CGImage: any; size: CGSize; device: MTLDevice; } | { texture: MTLTexture; size: CGSize; } | { texture: MTLTexture; size: CGSize; highlightTexture: MTLTexture | null; offset: CGPoint; tintColor: any; } | { UIImage: UIImage; size: CGSize; device: MTLDevice; };
}

/**
 * @since 26.0
 */
export class TCControlLabel extends NSObject {

	readonly name: string;

	readonly role: TCControlLabelRole;

	static readonly buttonA: TCControlLabel;

	static readonly buttonB: TCControlLabel;

	static readonly buttonLeftShoulder: TCControlLabel;

	static readonly buttonLeftTrigger: TCControlLabel;

	static readonly buttonMenu: TCControlLabel;

	static readonly buttonOptions: TCControlLabel;

	static readonly buttonRightShoulder: TCControlLabel;

	static readonly buttonRightTrigger: TCControlLabel;

	static readonly buttonX: TCControlLabel;

	static readonly buttonY: TCControlLabel;

	static readonly directionPad: TCControlLabel;

	static readonly leftThumbstick: TCControlLabel;

	static readonly leftThumbstickButton: TCControlLabel;

	static readonly rightThumbstick: TCControlLabel;

	static readonly rightThumbstickButton: TCControlLabel;

	constructor(o: { name: string; role: TCControlLabelRole; });

	constructor(args: interop.Args<{}, TCControlLabel.Initializers>);

	initWithNameRole(name: string, role: TCControlLabelRole): this;
}

export namespace TCControlLabel {
	/** The initializer token objects TCControlLabel answers to, for [interop.initializer.args]. */
	type Initializers = { name: string; role: TCControlLabelRole; };
}

/**
 * @since 26.0
 */
export const enum TCControlLabelRole {

	Button = 0,

	DirectionPad = 1
}

/**
 * @since 26.0
 */
export interface TCControlLayout extends NSObjectProtocol {

	anchor: TCControlLayoutAnchor;

	anchorCoordinateSystem: TCControlLayoutAnchorCoordinateSystem;

	offset: CGPoint;

	position: CGPoint;

	size: CGSize;

	zIndex: number;
}
export var TCControlLayout: {

	prototype: TCControlLayout;
};

/**
 * @since 26.0
 */
export const enum TCControlLayoutAnchor {

	TopLeft = 0,

	TopCenter = 1,

	TopRight = 2,

	CenterLeft = 3,

	Center = 4,

	CenterRight = 5,

	BottomLeft = 6,

	BottomCenter = 7,

	BottomRight = 8
}

/**
 * @since 26.0
 */
export const enum TCControlLayoutAnchorCoordinateSystem {

	Relative = 0,

	Absolute = 1
}

/**
 * @since 26.0
 */
export class TCDirectionPad extends NSObject implements TCControl, TCControlLayout {

	compositeLabel: TCControlLabel | null;

	digital: boolean;

	downContents: TCControlContents | null;

	downLabel: TCControlLabel | null;

	leftContents: TCControlContents | null;

	leftLabel: TCControlLabel | null;

	mutuallyExclusiveInput: boolean;

	radial: boolean;

	rightContents: TCControlContents | null;

	rightLabel: TCControlLabel | null;

	upContents: TCControlContents | null;

	upLabel: TCControlLabel | null;

	anchor: TCControlLayoutAnchor; // inherited from TCControlLayout

	anchorCoordinateSystem: TCControlLayoutAnchorCoordinateSystem; // inherited from TCControlLayout

	readonly colliderShape: TCColliderShape; // inherited from TCControl

	enabled: boolean; // inherited from TCControl

	highlightDuration: number; // inherited from TCControl

	readonly label: TCControlLabel; // inherited from TCControl

	offset: CGPoint; // inherited from TCControlLayout

	readonly position: CGPoint; // inherited from TCControlLayout

	readonly pressed: boolean; // inherited from TCControl

	size: CGSize; // inherited from TCControlLayout

	zIndex: number; // inherited from TCControlLayout

	handleTouchBeganAtPoint(point: CGPoint): void;

	handleTouchEndedAtPoint(point: CGPoint): void;

	handleTouchMovedAtPoint(point: CGPoint): void;
}

export namespace TCDirectionPad {
	/** The initializer token objects TCDirectionPad answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export class TCDirectionPadDescriptor extends NSObject {

	anchor: TCControlLayoutAnchor;

	anchorCoordinateSystem: TCControlLayoutAnchorCoordinateSystem;

	colliderShape: TCColliderShape;

	compositeLabel: TCControlLabel | null;

	digital: boolean;

	downContents: TCControlContents | null;

	downLabel: TCControlLabel | null;

	highlightDuration: number;

	leftContents: TCControlContents | null;

	leftLabel: TCControlLabel | null;

	mutuallyExclusiveInput: boolean;

	offset: CGPoint;

	radial: boolean;

	rightContents: TCControlContents | null;

	rightLabel: TCControlLabel | null;

	size: CGSize;

	upContents: TCControlContents | null;

	upLabel: TCControlLabel | null;

	zIndex: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TCDirectionPadDescriptor.Initializers>);
}

export namespace TCDirectionPadDescriptor {
	/** The initializer token objects TCDirectionPadDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export var TCGameControllerProductCategoryTouchController: string;

/**
 * @since 26.0
 */
export class TCSwitch extends NSObject implements TCControl, TCControlLayout {

	contents: TCControlContents | null;

	readonly switchedOn: boolean;

	switchedOnContents: TCControlContents | null;

	anchor: TCControlLayoutAnchor; // inherited from TCControlLayout

	anchorCoordinateSystem: TCControlLayoutAnchorCoordinateSystem; // inherited from TCControlLayout

	readonly colliderShape: TCColliderShape; // inherited from TCControl

	enabled: boolean; // inherited from TCControl

	highlightDuration: number; // inherited from TCControl

	readonly label: TCControlLabel; // inherited from TCControl

	offset: CGPoint; // inherited from TCControlLayout

	readonly position: CGPoint; // inherited from TCControlLayout

	readonly pressed: boolean; // inherited from TCControl

	size: CGSize; // inherited from TCControlLayout

	zIndex: number; // inherited from TCControlLayout

	handleTouchBeganAtPoint(point: CGPoint): void;

	handleTouchEndedAtPoint(point: CGPoint): void;

	handleTouchMovedAtPoint(point: CGPoint): void;
}

export namespace TCSwitch {
	/** The initializer token objects TCSwitch answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export class TCSwitchDescriptor extends NSObject {

	anchor: TCControlLayoutAnchor;

	anchorCoordinateSystem: TCControlLayoutAnchorCoordinateSystem;

	colliderShape: TCColliderShape;

	contents: TCControlContents | null;

	highlightDuration: number;

	label: TCControlLabel;

	offset: CGPoint;

	size: CGSize;

	switchedOnContents: TCControlContents | null;

	zIndex: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TCSwitchDescriptor.Initializers>);
}

export namespace TCSwitchDescriptor {
	/** The initializer token objects TCSwitchDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export class TCThrottle extends NSObject implements TCControl, TCControlLayout {

	backgroundContents: TCControlContents | null;

	baseValue: number;

	indicatorContents: TCControlContents | null;

	indicatorSize: CGSize;

	readonly orientation: TCThrottleOrientation;

	snapsToBaseValue: boolean;

	throttleSize: CGSize;

	anchor: TCControlLayoutAnchor; // inherited from TCControlLayout

	anchorCoordinateSystem: TCControlLayoutAnchorCoordinateSystem; // inherited from TCControlLayout

	readonly colliderShape: TCColliderShape; // inherited from TCControl

	enabled: boolean; // inherited from TCControl

	highlightDuration: number; // inherited from TCControl

	readonly label: TCControlLabel; // inherited from TCControl

	offset: CGPoint; // inherited from TCControlLayout

	readonly position: CGPoint; // inherited from TCControlLayout

	readonly pressed: boolean; // inherited from TCControl

	size: CGSize; // inherited from TCControlLayout

	zIndex: number; // inherited from TCControlLayout

	handleTouchBeganAtPoint(point: CGPoint): void;

	handleTouchEndedAtPoint(point: CGPoint): void;

	handleTouchMovedAtPoint(point: CGPoint): void;
}

export namespace TCThrottle {
	/** The initializer token objects TCThrottle answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export class TCThrottleDescriptor extends NSObject {

	anchor: TCControlLayoutAnchor;

	anchorCoordinateSystem: TCControlLayoutAnchorCoordinateSystem;

	backgroundContents: TCControlContents | null;

	baseValue: number;

	colliderShape: TCColliderShape;

	highlightDuration: number;

	indicatorContents: TCControlContents | null;

	indicatorSize: CGSize;

	label: TCControlLabel;

	offset: CGPoint;

	orientation: TCThrottleOrientation;

	size: CGSize;

	snapsToBaseValue: boolean;

	throttleSize: CGSize;

	zIndex: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TCThrottleDescriptor.Initializers>);
}

export namespace TCThrottleDescriptor {
	/** The initializer token objects TCThrottleDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export const enum TCThrottleOrientation {

	Vertical = 0,

	Horizontal = 1
}

/**
 * @since 26.0
 */
export class TCThumbstick extends NSObject implements TCControl, TCControlLayout {

	backgroundContents: TCControlContents | null;

	hidesWhenNotPressed: boolean;

	stickContents: TCControlContents | null;

	stickSize: CGSize;

	anchor: TCControlLayoutAnchor; // inherited from TCControlLayout

	anchorCoordinateSystem: TCControlLayoutAnchorCoordinateSystem; // inherited from TCControlLayout

	readonly colliderShape: TCColliderShape; // inherited from TCControl

	enabled: boolean; // inherited from TCControl

	highlightDuration: number; // inherited from TCControl

	readonly label: TCControlLabel; // inherited from TCControl

	offset: CGPoint; // inherited from TCControlLayout

	readonly position: CGPoint; // inherited from TCControlLayout

	readonly pressed: boolean; // inherited from TCControl

	size: CGSize; // inherited from TCControlLayout

	zIndex: number; // inherited from TCControlLayout

	handleTouchBeganAtPoint(point: CGPoint): void;

	handleTouchEndedAtPoint(point: CGPoint): void;

	handleTouchMovedAtPoint(point: CGPoint): void;
}

export namespace TCThumbstick {
	/** The initializer token objects TCThumbstick answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export class TCThumbstickDescriptor extends NSObject {

	anchor: TCControlLayoutAnchor;

	anchorCoordinateSystem: TCControlLayoutAnchorCoordinateSystem;

	backgroundContents: TCControlContents | null;

	colliderShape: TCColliderShape;

	hidesWhenNotPressed: boolean;

	highlightDuration: number;

	label: TCControlLabel;

	offset: CGPoint;

	size: CGSize;

	stickContents: TCControlContents | null;

	stickSize: CGSize;

	zIndex: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TCThumbstickDescriptor.Initializers>);
}

export namespace TCThumbstickDescriptor {
	/** The initializer token objects TCThumbstickDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export class TCTouchController extends NSObject {

	readonly buttons: NSArray<TCButton>;

	readonly connected: boolean;

	readonly controller: GCController;

	readonly controls: NSArray<TCControl>;

	readonly device: MTLDevice;

	readonly directionPads: NSArray<TCDirectionPad>;

	drawableSize: CGSize;

	size: CGSize;

	readonly switches: NSArray<TCSwitch>;

	readonly throttles: NSArray<TCThrottle>;

	readonly thumbsticks: NSArray<TCThumbstick>;

	readonly touchpads: NSArray<TCTouchpad>;

	static readonly supported: boolean;

	constructor(); // inherited from NSObject

	constructor(o: { descriptor: TCTouchControllerDescriptor; });

	constructor(args: interop.Args<{}, TCTouchController.Initializers>);

	addButtonWithDescriptor(descriptor: TCButtonDescriptor): TCButton;

	addDirectionPadWithDescriptor(descriptor: TCDirectionPadDescriptor): TCDirectionPad;

	addSwitchWithDescriptor(descriptor: TCSwitchDescriptor): TCSwitch;

	addThrottleWithDescriptor(descriptor: TCThrottleDescriptor): TCThrottle;

	addThumbstickWithDescriptor(descriptor: TCThumbstickDescriptor): TCThumbstick;

	addTouchpadWithDescriptor(descriptor: TCTouchpadDescriptor): TCTouchpad;

	automaticallyLayoutControlsForLabels(labels: NSArray<TCControlLabel> | TCControlLabel[]): void;

	connect(): void;

	controlAtPoint(point: CGPoint): TCControl | null;

	disconnect(): void;

	handleTouchBeganAtPointIndex(point: CGPoint, index: number): boolean;

	handleTouchEndedAtPointIndex(point: CGPoint, index: number): boolean;

	handleTouchMovedAtPointIndex(point: CGPoint, index: number): boolean;

	initWithDescriptor(descriptor: TCTouchControllerDescriptor): this;

	removeAllControls(): void;

	removeControl(control: TCControl): void;

	renderUsingRenderCommandEncoder(encoder: MTLRenderCommandEncoder): void;
}

export namespace TCTouchController {
	/** The initializer token objects TCTouchController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { descriptor: TCTouchControllerDescriptor; };
}

/**
 * @since 26.0
 */
export class TCTouchControllerDescriptor extends NSObject {

	colorPixelFormat: MTLPixelFormat;

	depthAttachmentPixelFormat: MTLPixelFormat;

	device: MTLDevice;

	drawableSize: CGSize;

	sampleCount: number;

	size: CGSize;

	stencilAttachmentPixelFormat: MTLPixelFormat;

	constructor(); // inherited from NSObject

	constructor(o: { MTKView: MTKView; });

	constructor(args: interop.Args<{}, TCTouchControllerDescriptor.Initializers>);

	initWithMTKView(mtkView: MTKView): this;
}

export namespace TCTouchControllerDescriptor {
	/** The initializer token objects TCTouchControllerDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { MTKView: MTKView; };
}

/**
 * @since 26.0
 */
export class TCTouchpad extends NSObject implements TCControl, TCControlLayout {

	contents: TCControlContents | null;

	reportsRelativeValues: boolean;

	anchor: TCControlLayoutAnchor; // inherited from TCControlLayout

	anchorCoordinateSystem: TCControlLayoutAnchorCoordinateSystem; // inherited from TCControlLayout

	readonly colliderShape: TCColliderShape; // inherited from TCControl

	enabled: boolean; // inherited from TCControl

	highlightDuration: number; // inherited from TCControl

	readonly label: TCControlLabel; // inherited from TCControl

	offset: CGPoint; // inherited from TCControlLayout

	readonly position: CGPoint; // inherited from TCControlLayout

	readonly pressed: boolean; // inherited from TCControl

	size: CGSize; // inherited from TCControlLayout

	zIndex: number; // inherited from TCControlLayout

	handleTouchBeganAtPoint(point: CGPoint): void;

	handleTouchEndedAtPoint(point: CGPoint): void;

	handleTouchMovedAtPoint(point: CGPoint): void;
}

export namespace TCTouchpad {
	/** The initializer token objects TCTouchpad answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 26.0
 */
export class TCTouchpadDescriptor extends NSObject {

	anchor: TCControlLayoutAnchor;

	anchorCoordinateSystem: TCControlLayoutAnchorCoordinateSystem;

	colliderShape: TCColliderShape;

	contents: TCControlContents | null;

	highlightDuration: number;

	label: TCControlLabel;

	offset: CGPoint;

	reportsRelativeValues: boolean;

	size: CGSize;

	zIndex: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, TCTouchpadDescriptor.Initializers>);
}

export namespace TCTouchpadDescriptor {
	/** The initializer token objects TCTouchpadDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/TouchController": typeof import("ns:native/ios/TouchController");
	}
}

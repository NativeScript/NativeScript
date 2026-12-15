/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/PencilKit" {
import type * as interop from "ns:interop";
import { CGAffineTransform, CGPoint, CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { NSArray, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSSecureCoding, NSSet, NSUUID } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { UIBarButtonItem, UIBezierPath, UIColor, UIGestureRecognizer, UIImage, UIResponder, UIScrollView, UIScrollViewDelegate, UITraitCollection, UIUserInterfaceStyle, UIView, UIViewController, UIWindow } from "ns:native/ios/UIKit";
export * from "ns:native/ios/UIKit";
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
export var PKAppleDrawingTypeIdentifier: string;

/**
 * @since 13.0
 */
export class PKCanvasView extends UIScrollView implements PKToolPickerObserver {

	static appearance(): PKCanvasView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): PKCanvasView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): PKCanvasView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): PKCanvasView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): PKCanvasView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): PKCanvasView; // inherited from UIAppearance

	/**
	 * @since 13.0
	 * @deprecated 14.0
	 */
	allowsFingerDrawing: boolean;

	delegate: PKCanvasViewDelegate | null;

	drawing: PKDrawing;

	/**
	 * @since 18.0
	 */
	drawingEnabled: boolean;

	readonly drawingGestureRecognizer: UIGestureRecognizer;

	/**
	 * @since 14.0
	 */
	drawingPolicy: PKCanvasViewDrawingPolicy;

	/**
	 * @since 17.0
	 */
	maximumSupportedContentVersion: PKContentVersion;

	rulerActive: boolean;

	/**
	 * @since 27.0
	 */
	selectedStrokeIDs: NSSet<NSUUID>;

	tool: PKTool;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, PKCanvasView.Initializers>);

	toolPickerFramesObscuredDidChange(toolPicker: PKToolPicker): void;

	toolPickerIsRulerActiveDidChange(toolPicker: PKToolPicker): void;

	/**
	 * @since 13.0
	 * @deprecated 18.0
	 */
	toolPickerSelectedToolDidChange(toolPicker: PKToolPicker): void;

	/**
	 * @since 18.0
	 */
	toolPickerSelectedToolItemDidChange(toolPicker: PKToolPicker): void;

	toolPickerVisibilityDidChange(toolPicker: PKToolPicker): void;
}

export namespace PKCanvasView {
	/** The initializer token objects PKCanvasView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 13.0
 */
export interface PKCanvasViewDelegate extends NSObjectProtocol, UIScrollViewDelegate {

	canvasViewDidBeginUsingTool?(canvasView: PKCanvasView): void;

	canvasViewDidEndUsingTool?(canvasView: PKCanvasView): void;

	canvasViewDidFinishRendering?(canvasView: PKCanvasView): void;

	canvasViewDrawingDidChange?(canvasView: PKCanvasView): void;

	canvasViewSelectionDidChange?(canvasView: PKCanvasView): void;
}
export var PKCanvasViewDelegate: {

	prototype: PKCanvasViewDelegate;
};

export const enum PKCanvasViewDrawingPolicy {

	Default = 0,

	AnyInput = 1,

	PencilOnly = 2
}

export const enum PKContentVersion {

	Version1 = 1,

	Version2 = 2,

	Version3 = 3,

	Version4 = 4,

	Version5 = 5,

	VersionLatest = 5
}

/**
 * @since 27.0
 */
export class PKConvertedBezierPoint extends NSObject {

	readonly bezierSegmentIndex: number;

	readonly index: number;

	readonly location: CGPoint;

	readonly pointCount: number;
}

export namespace PKConvertedBezierPoint {
	/** The initializer token objects PKConvertedBezierPoint answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class PKDrawing extends NSObject implements NSCopying, NSSecureCoding {

	readonly bounds: CGRect;

	/**
	 * @since 17.0
	 */
	readonly requiredContentVersion: PKContentVersion;

	/**
	 * @since 14.0
	 */
	readonly strokes: NSArray<PKStroke>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { data: NSData; });

	/**
	 * @since 14.0
	 */
	constructor(o: { strokes: NSArray<PKStroke> | PKStroke[]; });

	constructor(args: interop.Args<{}, PKDrawing.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	dataRepresentation(): NSData;

	drawingByAppendingDrawing(drawing: PKDrawing): PKDrawing;

	/**
	 * @since 14.0
	 */
	drawingByAppendingStrokes(strokes: NSArray<PKStroke> | PKStroke[]): PKDrawing;

	drawingByApplyingTransform(transform: CGAffineTransform): PKDrawing;

	/**
	 * @since 27.0
	 */
	drawingByErasingStrokePathMaskTransform(eraserPath: PKStrokePath, mask: UIBezierPath | null, transform: CGAffineTransform): PKDrawing;

	encodeWithCoder(coder: NSCoder): void;

	imageFromRectScale(rect: CGRect, scale: number): UIImage;

	initWithCoder(coder: NSCoder): this;

	initWithDataError(data: NSData, error?: interop.Reference<NSError>): this;

	/**
	 * @since 14.0
	 */
	initWithStrokes(strokes: NSArray<PKStroke> | PKStroke[]): this;
}

export namespace PKDrawing {
	/** The initializer token objects PKDrawing answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { data: NSData; } | { strokes: NSArray<PKStroke> | PKStroke[]; };
}

/**
 * @since 13.0
 */
export class PKEraserTool extends PKTool {

	/**
	 * @since 16.4
	 */
	static defaultWidthForEraserType(eraserType: PKEraserType): number;

	/**
	 * @since 16.4
	 */
	static maximumWidthForEraserType(eraserType: PKEraserType): number;

	/**
	 * @since 16.4
	 */
	static minimumWidthForEraserType(eraserType: PKEraserType): number;

	readonly eraserType: PKEraserType;

	/**
	 * @since 16.4
	 */
	readonly width: number;

	constructor(o: { eraserType: PKEraserType; });

	/**
	 * @since 16.4
	 */
	constructor(o: { eraserType: PKEraserType; width: number; });

	constructor(args: interop.Args<{}, PKEraserTool.Initializers>);

	initWithEraserType(eraserType: PKEraserType): this;

	/**
	 * @since 16.4
	 */
	initWithEraserTypeWidth(eraserType: PKEraserType, width: number): this;
}

export namespace PKEraserTool {
	/** The initializer token objects PKEraserTool answers to, for [interop.initializer.args]. */
	type Initializers = { eraserType: PKEraserType; } | { eraserType: PKEraserType; width: number; };
}

export const enum PKEraserType {

	Vector = 0,

	Bitmap = 1,

	FixedWidthBitmap = 2
}

/**
 * @since 14.0
 */
export class PKFloatRange extends NSObject implements NSCopying {

	readonly lowerBound: number;

	readonly upperBound: number;

	constructor(); // inherited from NSObject

	constructor(o: { lowerBound: number; upperBound: number; });

	constructor(args: interop.Args<{}, PKFloatRange.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithLowerBoundUpperBound(lowerBound: number, upperBound: number): this;
}

export namespace PKFloatRange {
	/** The initializer token objects PKFloatRange answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { lowerBound: number; upperBound: number; };
}

/**
 * @since 14.0
 */
export class PKInk extends NSObject implements NSCopying {

	readonly color: UIColor;

	readonly inkType: string;

	/**
	 * @since 17.0
	 */
	readonly requiredContentVersion: PKContentVersion;

	constructor(); // inherited from NSObject

	constructor(o: { inkType: string; color: UIColor; });

	constructor(args: interop.Args<{}, PKInk.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithInkTypeColor(type: string, color: UIColor): this;
}

export namespace PKInk {
	/** The initializer token objects PKInk answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { inkType: string; color: UIColor; };
}

/**
 * @since 17.0
 */
export var PKInkTypeCrayon: string;

/**
 * @since 17.0
 */
export var PKInkTypeFountainPen: string;

/**
 * @since 13.0
 */
export var PKInkTypeMarker: string;

/**
 * @since 17.0
 */
export var PKInkTypeMonoline: string;

/**
 * @since 13.0
 */
export var PKInkTypePen: string;

/**
 * @since 13.0
 */
export var PKInkTypePencil: string;

/**
 * @since 26.0
 */
export var PKInkTypeReed: string;

/**
 * @since 17.0
 */
export var PKInkTypeWatercolor: string;

/**
 * @since 13.0
 */
export class PKInkingTool extends PKTool {

	static convertColorFromUserInterfaceStyleTo(color: UIColor, fromUserInterfaceStyle: UIUserInterfaceStyle, toUserInterfaceStyle: UIUserInterfaceStyle): UIColor;

	static defaultWidthForInkType(inkType: string): number;

	static maximumWidthForInkType(inkType: string): number;

	static minimumWidthForInkType(inkType: string): number;

	/**
	 * @since 26.0
	 */
	readonly azimuth: number;

	readonly color: UIColor;

	/**
	 * @since 14.0
	 */
	readonly ink: PKInk;

	readonly inkType: string;

	/**
	 * @since 17.0
	 */
	readonly requiredContentVersion: PKContentVersion;

	readonly width: number;

	constructor(o: { inkType: string; color: UIColor; });

	constructor(o: { inkType: string; color: UIColor; width: number; });

	/**
	 * @since 26.0
	 */
	constructor(o: { inkType: string; color: UIColor; width: number; azimuth: number; });

	/**
	 * @since 14.0
	 */
	constructor(o: { ink: PKInk; width: number; });

	constructor(args: interop.Args<{}, PKInkingTool.Initializers>);

	initWithInkTypeColor(type: string, color: UIColor): this;

	initWithInkTypeColorWidth(type: string, color: UIColor, width: number): this;

	/**
	 * @since 26.0
	 */
	initWithInkTypeColorWidthAzimuth(type: string, color: UIColor, width: number, angle: number): this;

	/**
	 * @since 14.0
	 */
	initWithInkWidth(ink: PKInk, width: number): this;
}

export namespace PKInkingTool {
	/** The initializer token objects PKInkingTool answers to, for [interop.initializer.args]. */
	type Initializers = { inkType: string; color: UIColor; } | { inkType: string; color: UIColor; width: number; } | { inkType: string; color: UIColor; width: number; azimuth: number; } | { ink: PKInk; width: number; };
}

/**
 * @since 13.0
 */
export class PKLassoTool extends PKTool {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKLassoTool.Initializers>);
}

export namespace PKLassoTool {
	/** The initializer token objects PKLassoTool answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 26.0
 */
export class PKResponderState extends NSObject {

	activeToolPicker: PKToolPicker | null;

	toolPickerVisibility: PKToolPickerVisibility;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKResponderState.Initializers>);
}

export namespace PKResponderState {
	/** The initializer token objects PKResponderState answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 14.0
 */
export class PKStroke extends NSObject implements NSCopying {

	readonly ink: PKInk;

	readonly mask: UIBezierPath | null;

	readonly maskedPathRanges: NSArray<PKFloatRange>;

	readonly path: PKStrokePath;

	/**
	 * @since 16.0
	 */
	readonly randomSeed: number;

	readonly renderBounds: CGRect;

	/**
	 * @since 27.0
	 */
	readonly renderGroupID: NSUUID | null;

	/**
	 * @since 27.0
	 */
	readonly renderState: PKStrokeRenderState | null;

	/**
	 * @since 17.0
	 */
	readonly requiredContentVersion: PKContentVersion;

	/**
	 * @since 27.0
	 */
	readonly strokeID: NSUUID;

	readonly transform: CGAffineTransform;

	constructor(); // inherited from NSObject

	constructor(o: { ink: PKInk; strokePath: PKStrokePath; transform: CGAffineTransform; mask: UIBezierPath | null; });

	/**
	 * @since 16.0
	 */
	constructor(o: { ink: PKInk; strokePath: PKStrokePath; transform: CGAffineTransform; mask: UIBezierPath | null; randomSeed: number; });

	/**
	 * @since 27.0
	 */
	constructor(o: { ink: PKInk; strokePath: PKStrokePath; transform: CGAffineTransform; mask: UIBezierPath | null; randomSeed: number; strokeID: NSUUID; renderGroupID: NSUUID | null; renderState: PKStrokeRenderState | null; });

	constructor(args: interop.Args<{}, PKStroke.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithInkStrokePathTransformMask(ink: PKInk, strokePath: PKStrokePath, transform: CGAffineTransform, mask: UIBezierPath | null): this;

	/**
	 * @since 16.0
	 */
	initWithInkStrokePathTransformMaskRandomSeed(ink: PKInk, strokePath: PKStrokePath, transform: CGAffineTransform, mask: UIBezierPath | null, randomSeed: number): this;

	/**
	 * @since 27.0
	 */
	initWithInkStrokePathTransformMaskRandomSeedStrokeIDRenderGroupIDRenderState(ink: PKInk, strokePath: PKStrokePath, transform: CGAffineTransform, mask: UIBezierPath | null, randomSeed: number, strokeID: NSUUID, renderGroupID: NSUUID | null, renderState: PKStrokeRenderState | null): this;

	/**
	 * @since 27.0
	 */
	substrokeWithRange(range: PKFloatRange): PKStroke;
}

export namespace PKStroke {
	/** The initializer token objects PKStroke answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { ink: PKInk; strokePath: PKStrokePath; transform: CGAffineTransform; mask: UIBezierPath | null; } | { ink: PKInk; strokePath: PKStrokePath; transform: CGAffineTransform; mask: UIBezierPath | null; randomSeed: number; } | { ink: PKInk; strokePath: PKStrokePath; transform: CGAffineTransform; mask: UIBezierPath | null; randomSeed: number; strokeID: NSUUID; renderGroupID: NSUUID | null; renderState: PKStrokeRenderState | null; };
}

/**
 * @since 14.0
 */
export class PKStrokePath extends NSObject implements NSCopying {

	/**
	 * @since 27.0
	 */
	readonly bezierRepresentation: any;

	readonly count: number;

	readonly creationDate: Date;

	/**
	 * @since 27.0
	 */
	readonly strokePathID: NSUUID;
	[index: number]: PKStrokePoint;

	constructor(); // inherited from NSObject

	/**
	 * @since 27.0
	 */
	constructor(o: { bezierPath: any; creationDate: Date; pointProvider: (p1: PKConvertedBezierPoint) => PKStrokePoint; });

	constructor(o: { controlPoints: NSArray<PKStrokePoint> | PKStrokePoint[]; creationDate: Date; });

	/**
	 * @since 27.0
	 */
	constructor(o: { controlPoints: NSArray<PKStrokePoint> | PKStrokePoint[]; creationDate: Date; strokePathID: NSUUID; });

	constructor(args: interop.Args<{}, PKStrokePath.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	enumerateInterpolatedPointsInRangeStrideByDistanceUsingBlock(range: PKFloatRange, distanceStep: number, block: (p1: PKStrokePoint, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	enumerateInterpolatedPointsInRangeStrideByParametricStepUsingBlock(range: PKFloatRange, parametricStep: number, block: (p1: PKStrokePoint, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	enumerateInterpolatedPointsInRangeStrideByTimeUsingBlock(range: PKFloatRange, timeStep: number, block: (p1: PKStrokePoint, p2: interop.Pointer | interop.Reference<boolean> | null) => void): void;

	/**
	 * @since 27.0
	 */
	initWithBezierPathCreationDatePointProvider(bezierPath: any, creationDate: Date, pointProvider: (p1: PKConvertedBezierPoint) => PKStrokePoint): this;

	initWithControlPointsCreationDate(controlPoints: NSArray<PKStrokePoint> | PKStrokePoint[], creationDate: Date): this;

	/**
	 * @since 27.0
	 */
	initWithControlPointsCreationDateStrokePathID(controlPoints: NSArray<PKStrokePoint> | PKStrokePoint[], creationDate: Date, strokePathID: NSUUID): this;

	interpolatedLocationAt(parametricValue: number): CGPoint;

	interpolatedPointAt(parametricValue: number): PKStrokePoint;

	objectAtIndexedSubscript(i: number): PKStrokePoint;

	parametricValueOffsetByDistance(parametricValue: number, distanceStep: number): number;

	parametricValueOffsetByTime(parametricValue: number, timeStep: number): number;

	pointAtIndex(i: number): PKStrokePoint;

	/**
	 * @since 27.0
	 */
	subpathWithRange(range: PKFloatRange): PKStrokePath;
}

export namespace PKStrokePath {
	/** The initializer token objects PKStrokePath answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bezierPath: any; creationDate: Date; pointProvider: (p1: PKConvertedBezierPoint) => PKStrokePoint; } | { controlPoints: NSArray<PKStrokePoint> | PKStrokePoint[]; creationDate: Date; } | { controlPoints: NSArray<PKStrokePoint> | PKStrokePoint[]; creationDate: Date; strokePathID: NSUUID; };
}

/**
 * @since 14.0
 */
export class PKStrokePoint extends NSObject implements NSCopying {

	readonly altitude: number;

	readonly azimuth: number;

	readonly force: number;

	/**
	 * @since 27.0
	 */
	readonly lateralJitter: number;

	readonly location: CGPoint;

	readonly opacity: number;

	/**
	 * @since 17.0
	 */
	readonly secondaryScale: number;

	readonly size: CGSize;

	/**
	 * @since 26.0
	 */
	readonly threshold: number;

	readonly timeOffset: number;

	constructor(o: { location: CGPoint; timeOffset: number; size: CGSize; opacity: number; force: number; azimuth: number; altitude: number; });

	/**
	 * @since 17.0
	 */
	constructor(o: { location: CGPoint; timeOffset: number; size: CGSize; opacity: number; force: number; azimuth: number; altitude: number; secondaryScale: number; });

	/**
	 * @since 26.0
	 */
	constructor(o: { location: CGPoint; timeOffset: number; size: CGSize; opacity: number; force: number; azimuth: number; altitude: number; secondaryScale: number; threshold: number; });

	/**
	 * @since 27.0
	 */
	constructor(o: { location: CGPoint; timeOffset: number; size: CGSize; opacity: number; force: number; azimuth: number; altitude: number; secondaryScale: number; threshold: number; lateralJitter: number; });

	constructor(args: interop.Args<{}, PKStrokePoint.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithLocationTimeOffsetSizeOpacityForceAzimuthAltitude(location: CGPoint, timeOffset: number, size: CGSize, opacity: number, force: number, azimuth: number, altitude: number): this;

	/**
	 * @since 17.0
	 */
	initWithLocationTimeOffsetSizeOpacityForceAzimuthAltitudeSecondaryScale(location: CGPoint, timeOffset: number, size: CGSize, opacity: number, force: number, azimuth: number, altitude: number, secondaryScale: number): this;

	/**
	 * @since 26.0
	 */
	initWithLocationTimeOffsetSizeOpacityForceAzimuthAltitudeSecondaryScaleThreshold(location: CGPoint, timeOffset: number, size: CGSize, opacity: number, force: number, azimuth: number, altitude: number, secondaryScale: number, threshold: number): this;

	/**
	 * @since 27.0
	 */
	initWithLocationTimeOffsetSizeOpacityForceAzimuthAltitudeSecondaryScaleThresholdLateralJitter(location: CGPoint, timeOffset: number, size: CGSize, opacity: number, force: number, azimuth: number, altitude: number, secondaryScale: number, threshold: number, lateralJitter: number): this;
}

export namespace PKStrokePoint {
	/** The initializer token objects PKStrokePoint answers to, for [interop.initializer.args]. */
	type Initializers = { location: CGPoint; timeOffset: number; size: CGSize; opacity: number; force: number; azimuth: number; altitude: number; } | { location: CGPoint; timeOffset: number; size: CGSize; opacity: number; force: number; azimuth: number; altitude: number; secondaryScale: number; } | { location: CGPoint; timeOffset: number; size: CGSize; opacity: number; force: number; azimuth: number; altitude: number; secondaryScale: number; threshold: number; } | { location: CGPoint; timeOffset: number; size: CGSize; opacity: number; force: number; azimuth: number; altitude: number; secondaryScale: number; threshold: number; lateralJitter: number; };
}

/**
 * @since 27.0
 */
export class PKStrokeRenderState extends NSObject implements NSCopying, NSSecureCoding {

	grainOffset: CGPoint;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, PKStrokeRenderState.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace PKStrokeRenderState {
	/** The initializer token objects PKStrokeRenderState answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 13.0
 */
export class PKTool extends NSObject implements NSCopying {

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace PKTool {
	/** The initializer token objects PKTool answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 13.0
 */
export class PKToolPicker extends NSObject {

	/**
	 * @since 13.0
	 * @deprecated 14.0
	 */
	static sharedToolPickerForWindow(window: UIWindow): PKToolPicker | null;

	/**
	 * @since 18.0
	 */
	accessoryItem: UIBarButtonItem | null;

	/**
	 * @since 26.0
	 */
	colorMaximumLinearExposure: number;

	colorUserInterfaceStyle: UIUserInterfaceStyle;

	/**
	 * @since 18.0
	 */
	delegate: PKToolPickerDelegate | null;

	readonly isVisible: boolean;

	/**
	 * @since 17.0
	 */
	maximumSupportedContentVersion: PKContentVersion;

	overrideUserInterfaceStyle: UIUserInterfaceStyle;

	rulerActive: boolean;

	/**
	 * @since 13.0
	 * @deprecated 18.0
	 */
	selectedTool: PKTool;

	/**
	 * @since 18.0
	 */
	selectedToolItem: PKToolPickerItem;

	/**
	 * @since 18.0
	 */
	selectedToolItemIdentifier: string;

	/**
	 * @since 14.0
	 */
	showsDrawingPolicyControls: boolean;

	/**
	 * @since 14.0
	 */
	stateAutosaveName: string | null;

	/**
	 * @since 18.0
	 */
	readonly toolItems: NSArray<PKToolPickerItem>;

	/**
	 * @since 26.0
	 */
	static readonly defaultToolItems: NSArray<PKToolPickerItem>;

	constructor(); // inherited from NSObject

	/**
	 * @since 18.0
	 */
	constructor(o: { toolItems: NSArray<PKToolPickerItem> | PKToolPickerItem[]; });

	constructor(args: interop.Args<{}, PKToolPicker.Initializers>);

	addObserver(observer: PKToolPickerObserver): void;

	frameObscuredInView(view: UIView): CGRect;

	/**
	 * @since 18.0
	 */
	initWithToolItems(items: NSArray<PKToolPickerItem> | PKToolPickerItem[]): this;

	removeObserver(observer: PKToolPickerObserver): void;

	setVisibleForFirstResponder(visible: boolean, responder: UIResponder): void;
}

export namespace PKToolPicker {
	/** The initializer token objects PKToolPicker answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { toolItems: NSArray<PKToolPickerItem> | PKToolPickerItem[]; };
}

/**
 * @since 18.0
 */
export class PKToolPickerCustomItem extends PKToolPickerItem {

	allowsColorSelection: boolean;

	color: UIColor;

	readonly configuration: PKToolPickerCustomItemConfiguration;

	width: number;

	constructor(o: { configuration: PKToolPickerCustomItemConfiguration; });

	constructor(args: interop.Args<{}, PKToolPickerCustomItem.Initializers>);

	initWithConfiguration(configuration: PKToolPickerCustomItemConfiguration): this;

	reloadImage(): void;
}

export namespace PKToolPickerCustomItem {
	/** The initializer token objects PKToolPickerCustomItem answers to, for [interop.initializer.args]. */
	type Initializers = { configuration: PKToolPickerCustomItemConfiguration; };
}

/**
 * @since 18.0
 */
export class PKToolPickerCustomItemConfiguration extends NSObject implements NSCopying {

	allowsColorSelection: boolean;

	defaultColor: UIColor;

	defaultWidth: number;

	identifier: string;

	imageProvider: (p1: PKToolPickerCustomItem) => UIImage | null;

	name: string;

	toolAttributeControls: PKToolPickerCustomItemControlOptions;

	viewControllerProvider: (p1: PKToolPickerCustomItem) => UIViewController | null;

	widthVariants: NSDictionary<number, UIImage>;

	constructor(o: { identifier: string; name: string; });

	constructor(args: interop.Args<{}, PKToolPickerCustomItemConfiguration.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithIdentifierName(identifier: string, name: string): this;
}

export namespace PKToolPickerCustomItemConfiguration {
	/** The initializer token objects PKToolPickerCustomItemConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { identifier: string; name: string; };
}

export const enum PKToolPickerCustomItemControlOptions {

	None = 0,

	Width = 1,

	Opacity = 2
}

/**
 * @since 18.0
 */
export interface PKToolPickerDelegate extends NSObjectProtocol {
}
export var PKToolPickerDelegate: {

	prototype: PKToolPickerDelegate;
};

/**
 * @since 18.0
 */
export class PKToolPickerEraserItem extends PKToolPickerItem {

	readonly eraserTool: PKEraserTool;

	constructor(o: { eraserType: PKEraserType; });

	constructor(o: { eraserType: PKEraserType; width: number; });

	constructor(args: interop.Args<{}, PKToolPickerEraserItem.Initializers>);

	initWithEraserType(eraserType: PKEraserType): this;

	initWithEraserTypeWidth(eraserType: PKEraserType, width: number): this;
}

export namespace PKToolPickerEraserItem {
	/** The initializer token objects PKToolPickerEraserItem answers to, for [interop.initializer.args]. */
	type Initializers = { eraserType: PKEraserType; } | { eraserType: PKEraserType; width: number; };
}

/**
 * @since 18.0
 */
export class PKToolPickerInkingItem extends PKToolPickerItem {

	allowsColorSelection: boolean;

	readonly inkingTool: PKInkingTool;

	constructor(o: { inkType: string; });

	constructor(o: { inkType: string; color: UIColor; });

	constructor(o: { inkType: string; color: UIColor; width: number; });

	/**
	 * @since 26.0
	 */
	constructor(o: { inkType: string; color: UIColor; width: number; azimuth: number; identifier: string | null; });

	constructor(o: { inkType: string; color: UIColor; width: number; identifier: string | null; });

	constructor(o: { inkType: string; width: number; });

	constructor(args: interop.Args<{}, PKToolPickerInkingItem.Initializers>);

	initWithInkType(inkType: string): this;

	initWithInkTypeColor(inkType: string, color: UIColor): this;

	initWithInkTypeColorWidth(inkType: string, color: UIColor, width: number): this;

	/**
	 * @since 26.0
	 */
	initWithInkTypeColorWidthAzimuthIdentifier(inkType: string, color: UIColor, width: number, azimuth: number, identifier: string | null): this;

	initWithInkTypeColorWidthIdentifier(inkType: string, color: UIColor, width: number, identifier: string | null): this;

	initWithInkTypeWidth(inkType: string, width: number): this;
}

export namespace PKToolPickerInkingItem {
	/** The initializer token objects PKToolPickerInkingItem answers to, for [interop.initializer.args]. */
	type Initializers = { inkType: string; } | { inkType: string; color: UIColor; } | { inkType: string; color: UIColor; width: number; } | { inkType: string; color: UIColor; width: number; azimuth: number; identifier: string | null; } | { inkType: string; color: UIColor; width: number; identifier: string | null; } | { inkType: string; width: number; };
}

/**
 * @since 18.0
 */
export class PKToolPickerItem extends NSObject implements NSCopying {

	readonly identifier: string;

	/**
	 * @since 26.0
	 */
	readonly tool: PKTool | null;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace PKToolPickerItem {
	/** The initializer token objects PKToolPickerItem answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 18.0
 */
export class PKToolPickerLassoItem extends PKToolPickerItem {

	readonly lassoTool: PKLassoTool;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKToolPickerLassoItem.Initializers>);
}

export namespace PKToolPickerLassoItem {
	/** The initializer token objects PKToolPickerLassoItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 13.0
 */
export interface PKToolPickerObserver extends NSObjectProtocol {

	toolPickerFramesObscuredDidChange?(toolPicker: PKToolPicker): void;

	toolPickerIsRulerActiveDidChange?(toolPicker: PKToolPicker): void;

	/**
	 * @since 13.0
	 * @deprecated 18.0
	 */
	toolPickerSelectedToolDidChange?(toolPicker: PKToolPicker): void;

	/**
	 * @since 18.0
	 */
	toolPickerSelectedToolItemDidChange?(toolPicker: PKToolPicker): void;

	toolPickerVisibilityDidChange?(toolPicker: PKToolPicker): void;
}
export var PKToolPickerObserver: {

	prototype: PKToolPickerObserver;
};

/**
 * @since 18.0
 */
export class PKToolPickerRulerItem extends PKToolPickerItem {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKToolPickerRulerItem.Initializers>);
}

export namespace PKToolPickerRulerItem {
	/** The initializer token objects PKToolPickerRulerItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.0
 */
export class PKToolPickerScribbleItem extends PKToolPickerItem {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PKToolPickerScribbleItem.Initializers>);
}

export namespace PKToolPickerScribbleItem {
	/** The initializer token objects PKToolPickerScribbleItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum PKToolPickerVisibility {

	Inherited = 0,

	Inactive = 1,

	Hidden = 2,

	Visible = 3
}
}

declare module "ns:native/ios/UIKit" {
import type * as interop from "ns:interop";
import { PKResponderState } from "ns:native/ios/PencilKit";

export interface UIResponder {

	readonly pencilKitResponderState: PKResponderState;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/PencilKit": typeof import("ns:native/ios/PencilKit");
	}
}

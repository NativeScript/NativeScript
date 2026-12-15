/// <reference path="./ns!AVFoundation.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreML.d.ts" />
/// <reference path="./ns!CoreVideo.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!IOSurface.d.ts" />
/// <reference path="./ns!ImageIO.d.ts" />
/// <reference path="./ns!Metal.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!OpenGLES.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/CoreImage" {
import type * as interop from "ns:interop";
import { AVDepthData, AVPortraitEffectsMatte, AVSemanticSegmentationMatte } from "ns:native/ios/AVFoundation";
import { CGAffineTransform, CGPoint, CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { MLModel } from "ns:native/ios/CoreML";
import { NSArray, NSAttributedString, NSCoder, NSCopying, NSData, NSDictionary, NSError, NSProgress, NSSecureCoding, NSURL } from "ns:native/ios/Foundation";
import { IOSurface } from "ns:native/ios/IOSurface";
import { CGImagePropertyOrientation } from "ns:native/ios/ImageIO";
import { MTLCommandBuffer, MTLCommandQueue, MTLDevice, MTLPixelFormat, MTLTexture } from "ns:native/ios/Metal";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { EAGLContext } from "ns:native/ios/OpenGLES";
import { UIColor, UIImage } from "ns:native/ios/UIKit";
export * from "ns:native/ios/CoreVideo";
export * from "ns:native/ios/ImageIO";
export { getopt } from "ns:native/ios/Darwin";
export { mknod } from "ns:native/ios/Darwin";
export { optarg } from "ns:native/ios/Darwin";
export { opterr } from "ns:native/ios/Darwin";
export { optind } from "ns:native/ios/Darwin";
export { optopt } from "ns:native/ios/Darwin";
export { optreset } from "ns:native/ios/Darwin";
export { swab } from "ns:native/ios/_DarwinFoundation2";
export { timezone } from "ns:native/ios/Darwin";

export interface CIAccordionFoldTransition extends CITransitionFilter {

	bottomHeight: number;

	foldShadowAmount: number;

	numberOfFolds: number;
}
export var CIAccordionFoldTransition: {

	prototype: CIAccordionFoldTransition;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIAffineClamp extends CIFilterProtocol {

	inputImage: CIImage | null;

	transform: CGAffineTransform;
}
export var CIAffineClamp: {

	prototype: CIAffineClamp;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIAffineTile extends CIFilterProtocol {

	inputImage: CIImage | null;

	transform: CGAffineTransform;
}
export var CIAffineTile: {

	prototype: CIAffineTile;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIAreaAverage extends CIAreaReductionFilter {
}
export var CIAreaAverage: {

	prototype: CIAreaAverage;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIAreaAverageMaximumRed extends CIAreaReductionFilter {
}
export var CIAreaAverageMaximumRed: {

	prototype: CIAreaAverageMaximumRed;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIAreaBoundsRed extends CIAreaReductionFilter {
}
export var CIAreaBoundsRed: {

	prototype: CIAreaBoundsRed;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIAreaHistogram extends CIAreaReductionFilter {

	count: number;

	scale: number;
}
export var CIAreaHistogram: {

	prototype: CIAreaHistogram;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIAreaLogarithmicHistogram extends CIAreaReductionFilter {

	count: number;

	maximumStop: number;

	minimumStop: number;

	scale: number;
}
export var CIAreaLogarithmicHistogram: {

	prototype: CIAreaLogarithmicHistogram;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIAreaMaximum extends CIAreaReductionFilter {
}
export var CIAreaMaximum: {

	prototype: CIAreaMaximum;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIAreaMaximumAlpha extends CIAreaReductionFilter {
}
export var CIAreaMaximumAlpha: {

	prototype: CIAreaMaximumAlpha;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIAreaMinMax extends CIAreaReductionFilter {
}
export var CIAreaMinMax: {

	prototype: CIAreaMinMax;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIAreaMinMaxRed extends CIAreaReductionFilter {
}
export var CIAreaMinMaxRed: {

	prototype: CIAreaMinMaxRed;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIAreaMinimum extends CIAreaReductionFilter {
}
export var CIAreaMinimum: {

	prototype: CIAreaMinimum;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIAreaMinimumAlpha extends CIAreaReductionFilter {
}
export var CIAreaMinimumAlpha: {

	prototype: CIAreaMinimumAlpha;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIAreaReductionFilter extends CIFilterProtocol {

	extent: CGRect;

	inputImage: CIImage | null;
}
export var CIAreaReductionFilter: {

	prototype: CIAreaReductionFilter;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIAttributedTextImageGenerator extends CIFilterProtocol {

	/**
	 * @since 16.0
	 */
	padding: number;

	scaleFactor: number;

	text: NSAttributedString;
}
export var CIAttributedTextImageGenerator: {

	prototype: CIAttributedTextImageGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 11.0
 */
export class CIAztecCodeDescriptor extends CIBarcodeDescriptor {

	static descriptorWithPayloadIsCompactLayerCountDataCodewordCount(errorCorrectedPayload: NSData, isCompact: boolean, layerCount: number, dataCodewordCount: number): CIAztecCodeDescriptor;

	readonly dataCodewordCount: number;

	readonly errorCorrectedPayload: NSData;

	readonly isCompact: boolean;

	readonly layerCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { payload: NSData; isCompact: boolean; layerCount: number; dataCodewordCount: number; });

	constructor(args: interop.Args<{}, CIAztecCodeDescriptor.Initializers>);

	initWithPayloadIsCompactLayerCountDataCodewordCount(errorCorrectedPayload: NSData, isCompact: boolean, layerCount: number, dataCodewordCount: number): this;
}

export namespace CIAztecCodeDescriptor {
	/** The initializer token objects CIAztecCodeDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { payload: NSData; isCompact: boolean; layerCount: number; dataCodewordCount: number; };
}

export interface CIAztecCodeGenerator extends CIFilterProtocol {

	compactStyle: number;

	correctionLevel: number;

	layers: number;

	message: NSData;
}
export var CIAztecCodeGenerator: {

	prototype: CIAztecCodeGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 11.0
 */
export class CIBarcodeDescriptor extends NSObject implements NSCopying, NSSecureCoding {

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CIBarcodeDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CIBarcodeDescriptor {
	/** The initializer token objects CIBarcodeDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface CIBarcodeGenerator extends CIFilterProtocol {

	barcodeDescriptor: CIBarcodeDescriptor;
}
export var CIBarcodeGenerator: {

	prototype: CIBarcodeGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIBarsSwipeTransition extends CITransitionFilter {

	angle: number;

	barOffset: number;

	width: number;
}
export var CIBarsSwipeTransition: {

	prototype: CIBarsSwipeTransition;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIBicubicScaleTransform extends CIFilterProtocol {

	aspectRatio: number;

	inputImage: CIImage | null;

	parameterB: number;

	parameterC: number;

	scale: number;
}
export var CIBicubicScaleTransform: {

	prototype: CIBicubicScaleTransform;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 11.0
 */
export class CIBlendKernel extends CIColorKernel {

	/**
	 * @since 11.0
	 */
	static kernelWithFunctionNameFromMetalLibraryDataError(name: string, data: NSData, error?: interop.Reference<NSError>): CIBlendKernel; // inherited from CIKernel

	/**
	 * @since 11.0
	 */
	static kernelWithFunctionNameFromMetalLibraryDataOutputPixelFormatError(name: string, data: NSData, format: number, error?: interop.Reference<NSError>): CIBlendKernel; // inherited from CIKernel

	/**
	 * @since 8.0
	 * @deprecated 12.0
	 */
	static kernelWithString(string: string): CIBlendKernel; // inherited from CIKernel

	static readonly clear: CIBlendKernel;

	static readonly color: CIBlendKernel;

	static readonly colorBurn: CIBlendKernel;

	static readonly colorDodge: CIBlendKernel;

	static readonly componentAdd: CIBlendKernel;

	static readonly componentMax: CIBlendKernel;

	static readonly componentMin: CIBlendKernel;

	static readonly componentMultiply: CIBlendKernel;

	static readonly darken: CIBlendKernel;

	static readonly darkerColor: CIBlendKernel;

	static readonly destination: CIBlendKernel;

	static readonly destinationAtop: CIBlendKernel;

	static readonly destinationIn: CIBlendKernel;

	static readonly destinationOut: CIBlendKernel;

	static readonly destinationOver: CIBlendKernel;

	static readonly difference: CIBlendKernel;

	static readonly divide: CIBlendKernel;

	static readonly exclusion: CIBlendKernel;

	static readonly exclusiveOr: CIBlendKernel;

	static readonly hardLight: CIBlendKernel;

	static readonly hardMix: CIBlendKernel;

	static readonly hue: CIBlendKernel;

	static readonly lighten: CIBlendKernel;

	static readonly lighterColor: CIBlendKernel;

	static readonly linearBurn: CIBlendKernel;

	static readonly linearDodge: CIBlendKernel;

	static readonly linearLight: CIBlendKernel;

	static readonly luminosity: CIBlendKernel;

	static readonly multiply: CIBlendKernel;

	static readonly overlay: CIBlendKernel;

	static readonly pinLight: CIBlendKernel;

	static readonly saturation: CIBlendKernel;

	static readonly screen: CIBlendKernel;

	static readonly softLight: CIBlendKernel;

	static readonly source: CIBlendKernel;

	static readonly sourceAtop: CIBlendKernel;

	static readonly sourceIn: CIBlendKernel;

	static readonly sourceOut: CIBlendKernel;

	static readonly sourceOver: CIBlendKernel;

	static readonly subtract: CIBlendKernel;

	static readonly vividLight: CIBlendKernel;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CIBlendKernel.Initializers>);

	applyWithForegroundBackground(foreground: CIImage, background: CIImage): CIImage | null;

	/**
	 * @since 13.0
	 */
	applyWithForegroundBackgroundColorSpace(foreground: CIImage, background: CIImage, colorSpace: any): CIImage | null;
}

export namespace CIBlendKernel {
	/** The initializer token objects CIBlendKernel answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface CIBlendWithMask extends CIFilterProtocol {

	backgroundImage: CIImage | null;

	inputImage: CIImage | null;

	maskImage: CIImage | null;
}
export var CIBlendWithMask: {

	prototype: CIBlendWithMask;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIBloom extends CIFilterProtocol {

	inputImage: CIImage | null;

	intensity: number;

	radius: number;
}
export var CIBloom: {

	prototype: CIBloom;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIBlurredRectangleGenerator extends CIFilterProtocol {

	color: CIColor;

	extent: CGRect;

	sigma: number;
}
export var CIBlurredRectangleGenerator: {

	prototype: CIBlurredRectangleGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIBlurredRoundedRectangleGenerator extends CIFilterProtocol {

	color: CIColor;

	extent: CGRect;

	radius: number;

	sigma: number;

	smoothness: number;
}
export var CIBlurredRoundedRectangleGenerator: {

	prototype: CIBlurredRoundedRectangleGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIBokehBlur extends CIFilterProtocol {

	inputImage: CIImage | null;

	radius: number;

	ringAmount: number;

	ringSize: number;

	softness: number;
}
export var CIBokehBlur: {

	prototype: CIBokehBlur;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIBoxBlur extends CIFilterProtocol {

	inputImage: CIImage | null;

	radius: number;
}
export var CIBoxBlur: {

	prototype: CIBoxBlur;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIBumpDistortion extends CIFilterProtocol {

	center: CGPoint;

	inputImage: CIImage | null;

	radius: number;

	scale: number;
}
export var CIBumpDistortion: {

	prototype: CIBumpDistortion;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIBumpDistortionLinear extends CIFilterProtocol {

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	radius: number;

	scale: number;
}
export var CIBumpDistortionLinear: {

	prototype: CIBumpDistortionLinear;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CICMYKHalftone extends CIFilterProtocol {

	angle: number;

	center: CGPoint;

	grayComponentReplacement: number;

	inputImage: CIImage | null;

	sharpness: number;

	underColorRemoval: number;

	width: number;
}
export var CICMYKHalftone: {

	prototype: CICMYKHalftone;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CICannyEdgeDetector extends CIFilterProtocol {

	gaussianSigma: number;

	hysteresisPasses: number;

	inputImage: CIImage | null;

	perceptual: boolean;

	thresholdHigh: number;

	thresholdLow: number;
}
export var CICannyEdgeDetector: {

	prototype: CICannyEdgeDetector;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CICheckerboardGenerator extends CIFilterProtocol {

	center: CGPoint;

	color0: CIColor;

	color1: CIColor;

	sharpness: number;

	width: number;
}
export var CICheckerboardGenerator: {

	prototype: CICheckerboardGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CICircleSplashDistortion extends CIFilterProtocol {

	center: CGPoint;

	inputImage: CIImage | null;

	radius: number;
}
export var CICircleSplashDistortion: {

	prototype: CICircleSplashDistortion;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CICircularScreen extends CIFilterProtocol {

	center: CGPoint;

	inputImage: CIImage | null;

	sharpness: number;

	width: number;
}
export var CICircularScreen: {

	prototype: CICircularScreen;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CICircularWrap extends CIFilterProtocol {

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	radius: number;
}
export var CICircularWrap: {

	prototype: CICircularWrap;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CICode128BarcodeGenerator extends CIFilterProtocol {

	barcodeHeight: number;

	message: NSData;

	quietSpace: number;
}
export var CICode128BarcodeGenerator: {

	prototype: CICode128BarcodeGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 5.0
 */
export class CIColor extends NSObject implements NSCopying, NSSecureCoding {

	static colorWithCGColor(color: any): CIColor;

	static colorWithRedGreenBlue(red: number, green: number, blue: number): CIColor;

	static colorWithRedGreenBlueAlpha(red: number, green: number, blue: number, alpha: number): CIColor;

	/**
	 * @since 10.0
	 */
	static colorWithRedGreenBlueAlphaColorSpace(red: number, green: number, blue: number, alpha: number, colorSpace: any): CIColor;

	/**
	 * @since 10.0
	 */
	static colorWithRedGreenBlueColorSpace(red: number, green: number, blue: number, colorSpace: any): CIColor;

	static colorWithString(representation: string): CIColor;

	readonly alpha: number;

	readonly blue: number;

	readonly colorSpace: any;

	readonly components: interop.Pointer | interop.Reference<number> | null;

	readonly green: number;

	readonly numberOfComponents: number;

	readonly red: number;

	readonly stringRepresentation: string;

	/**
	 * @since 10.0
	 */
	static readonly blackColor: CIColor;

	/**
	 * @since 10.0
	 */
	static readonly blueColor: CIColor;

	/**
	 * @since 10.0
	 */
	static readonly clearColor: CIColor;

	/**
	 * @since 10.0
	 */
	static readonly cyanColor: CIColor;

	/**
	 * @since 10.0
	 */
	static readonly grayColor: CIColor;

	/**
	 * @since 10.0
	 */
	static readonly greenColor: CIColor;

	/**
	 * @since 10.0
	 */
	static readonly magentaColor: CIColor;

	/**
	 * @since 10.0
	 */
	static readonly redColor: CIColor;

	/**
	 * @since 10.0
	 */
	static readonly whiteColor: CIColor;

	/**
	 * @since 10.0
	 */
	static readonly yellowColor: CIColor;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { CGColor: any; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	/**
	 * @since 5.0
	 */
	constructor(o: { color: UIColor; });

	/**
	 * @since 9.0
	 */
	constructor(o: { red: number; green: number; blue: number; });

	constructor(o: { red: number; green: number; blue: number; alpha: number; });

	/**
	 * @since 10.0
	 */
	constructor(o: { red: number; green: number; blue: number; alpha: number; colorSpace: any; });

	/**
	 * @since 10.0
	 */
	constructor(o: { red: number; green: number; blue: number; colorSpace: any; });

	constructor(args: interop.Args<{}, CIColor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCGColor(color: any): this;

	initWithCoder(coder: NSCoder): this;

	/**
	 * @since 9.0
	 */
	initWithRedGreenBlue(red: number, green: number, blue: number): this;

	initWithRedGreenBlueAlpha(red: number, green: number, blue: number, alpha: number): this;

	/**
	 * @since 10.0
	 */
	initWithRedGreenBlueAlphaColorSpace(red: number, green: number, blue: number, alpha: number, colorSpace: any): this;

	/**
	 * @since 10.0
	 */
	initWithRedGreenBlueColorSpace(red: number, green: number, blue: number, colorSpace: any): this;
}

export namespace CIColor {
	/** The initializer token objects CIColor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { CGColor: any; } | { coder: NSCoder; } | { color: UIColor; } | { red: number; green: number; blue: number; } | { red: number; green: number; blue: number; alpha: number; } | { red: number; green: number; blue: number; alpha: number; colorSpace: any; } | { red: number; green: number; blue: number; colorSpace: any; };
}

export interface CIColorAbsoluteDifference extends CIFilterProtocol {

	inputImage: CIImage | null;

	inputImage2: CIImage | null;
}
export var CIColorAbsoluteDifference: {

	prototype: CIColorAbsoluteDifference;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIColorClamp extends CIFilterProtocol {

	inputImage: CIImage | null;

	maxComponents: CIVector;

	minComponents: CIVector;
}
export var CIColorClamp: {

	prototype: CIColorClamp;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIColorControls extends CIFilterProtocol {

	brightness: number;

	contrast: number;

	inputImage: CIImage | null;

	saturation: number;
}
export var CIColorControls: {

	prototype: CIColorControls;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIColorCrossPolynomial extends CIFilterProtocol {

	blueCoefficients: CIVector;

	greenCoefficients: CIVector;

	inputImage: CIImage | null;

	redCoefficients: CIVector;
}
export var CIColorCrossPolynomial: {

	prototype: CIColorCrossPolynomial;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIColorCube extends CIFilterProtocol {

	cubeData: NSData;

	cubeDimension: number;

	/**
	 * @since 16.0
	 */
	extrapolate: boolean;

	inputImage: CIImage | null;
}
export var CIColorCube: {

	prototype: CIColorCube;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIColorCubeWithColorSpace extends CIFilterProtocol {

	colorSpace: any | null;

	cubeData: NSData;

	cubeDimension: number;

	/**
	 * @since 16.0
	 */
	extrapolate: boolean;

	inputImage: CIImage | null;
}
export var CIColorCubeWithColorSpace: {

	prototype: CIColorCubeWithColorSpace;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIColorCubesMixedWithMask extends CIFilterProtocol {

	colorSpace: any | null;

	cube0Data: NSData;

	cube1Data: NSData;

	cubeDimension: number;

	/**
	 * @since 16.0
	 */
	extrapolate: boolean;

	inputImage: CIImage | null;

	maskImage: CIImage | null;
}
export var CIColorCubesMixedWithMask: {

	prototype: CIColorCubesMixedWithMask;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIColorCurves extends CIFilterProtocol {

	colorSpace: any | null;

	curvesData: NSData;

	curvesDomain: CIVector;

	inputImage: CIImage | null;
}
export var CIColorCurves: {

	prototype: CIColorCurves;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIColorInvert extends CIFilterProtocol {

	inputImage: CIImage | null;
}
export var CIColorInvert: {

	prototype: CIColorInvert;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 8.0
 */
export class CIColorKernel extends CIKernel {

	/**
	 * @since 11.0
	 */
	static kernelWithFunctionNameFromMetalLibraryDataError(name: string, data: NSData, error?: interop.Reference<NSError>): CIColorKernel; // inherited from CIKernel

	/**
	 * @since 11.0
	 */
	static kernelWithFunctionNameFromMetalLibraryDataOutputPixelFormatError(name: string, data: NSData, format: number, error?: interop.Reference<NSError>): CIColorKernel; // inherited from CIKernel

	/**
	 * @since 8.0
	 * @deprecated 12.0
	 */
	static kernelWithString(string: string): CIColorKernel; // inherited from CIKernel

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CIColorKernel.Initializers>);

	applyWithExtentArguments(extent: CGRect, args: NSArray<any> | any[] | null): CIImage | null;
}

export namespace CIColorKernel {
	/** The initializer token objects CIColorKernel answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface CIColorMap extends CIFilterProtocol {

	gradientImage: CIImage | null;

	inputImage: CIImage | null;
}
export var CIColorMap: {

	prototype: CIColorMap;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIColorMatrix extends CIFilterProtocol {

	AVector: CIVector;

	BVector: CIVector;

	GVector: CIVector;

	RVector: CIVector;

	biasVector: CIVector;

	inputImage: CIImage | null;
}
export var CIColorMatrix: {

	prototype: CIColorMatrix;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIColorMonochrome extends CIFilterProtocol {

	color: CIColor;

	inputImage: CIImage | null;

	intensity: number;
}
export var CIColorMonochrome: {

	prototype: CIColorMonochrome;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIColorPolynomial extends CIFilterProtocol {

	alphaCoefficients: CIVector;

	blueCoefficients: CIVector;

	greenCoefficients: CIVector;

	inputImage: CIImage | null;

	redCoefficients: CIVector;
}
export var CIColorPolynomial: {

	prototype: CIColorPolynomial;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIColorPosterize extends CIFilterProtocol {

	inputImage: CIImage | null;

	levels: number;
}
export var CIColorPosterize: {

	prototype: CIColorPosterize;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIColorThreshold extends CIFilterProtocol {

	inputImage: CIImage | null;

	threshold: number;
}
export var CIColorThreshold: {

	prototype: CIColorThreshold;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIColorThresholdOtsu extends CIFilterProtocol {

	inputImage: CIImage | null;
}
export var CIColorThresholdOtsu: {

	prototype: CIColorThresholdOtsu;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIColumnAverage extends CIAreaReductionFilter {
}
export var CIColumnAverage: {

	prototype: CIColumnAverage;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIComicEffect extends CIFilterProtocol {

	inputImage: CIImage | null;
}
export var CIComicEffect: {

	prototype: CIComicEffect;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CICompositeOperation extends CIFilterProtocol {

	backgroundImage: CIImage | null;

	inputImage: CIImage | null;
}
export var CICompositeOperation: {

	prototype: CICompositeOperation;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 5.0
 */
export class CIContext extends NSObject {

	/**
	 * @since 5.0
	 */
	static context(): CIContext;

	/**
	 * @since 9.0
	 */
	static contextWithCGContextOptions(cgctx: any, options: NSDictionary<string, any> | null): CIContext;

	/**
	 * @since 5.0
	 * @deprecated 12.0
	 */
	static contextWithEAGLContext(eaglContext: EAGLContext): CIContext;

	/**
	 * @since 5.0
	 * @deprecated 12.0
	 */
	static contextWithEAGLContextOptions(eaglContext: EAGLContext, options: NSDictionary<string, any> | null): CIContext;

	/**
	 * @since 13.0
	 */
	static contextWithMTLCommandQueue(commandQueue: MTLCommandQueue): CIContext;

	/**
	 * @since 13.0
	 */
	static contextWithMTLCommandQueueOptions(commandQueue: MTLCommandQueue, options: NSDictionary<string, any> | null): CIContext;

	/**
	 * @since 9.0
	 */
	static contextWithMTLDevice(device: MTLDevice): CIContext;

	/**
	 * @since 9.0
	 */
	static contextWithMTLDeviceOptions(device: MTLDevice, options: NSDictionary<string, any> | null): CIContext;

	/**
	 * @since 5.0
	 */
	static contextWithOptions(options: NSDictionary<string, any> | null): CIContext;

	/**
	 * @since 9.0
	 */
	readonly workingColorSpace: any | null;

	/**
	 * @since 9.0
	 */
	readonly workingFormat: number;

	constructor(); // inherited from NSObject

	/**
	 * @since 5.0
	 */
	constructor(o: { options: NSDictionary<string, any> | null; });

	constructor(args: interop.Args<{}, CIContext.Initializers>);

	/**
	 * @since 15.0
	 */
	HEIF10RepresentationOfImageColorSpaceOptionsError(image: CIImage, colorSpace: any, options: NSDictionary<string, any>, error?: interop.Reference<NSError>): NSData | null;

	/**
	 * @since 11.0
	 */
	HEIFRepresentationOfImageFormatColorSpaceOptions(image: CIImage, format: number, colorSpace: any, options: NSDictionary<string, any>): NSData | null;

	/**
	 * @since 10.0
	 */
	JPEGRepresentationOfImageColorSpaceOptions(image: CIImage, colorSpace: any, options: NSDictionary<string, any>): NSData | null;

	/**
	 * @since 17.0
	 */
	OpenEXRRepresentationOfImageOptionsError(image: CIImage, options: NSDictionary<string, any>, error?: interop.Reference<NSError>): NSData | null;

	/**
	 * @since 11.0
	 */
	PNGRepresentationOfImageFormatColorSpaceOptions(image: CIImage, format: number, colorSpace: any, options: NSDictionary<string, any>): NSData | null;

	/**
	 * @since 10.0
	 */
	TIFFRepresentationOfImageFormatColorSpaceOptions(image: CIImage, format: number, colorSpace: any, options: NSDictionary<string, any>): NSData | null;

	/**
	 * @since 26.0
	 */
	calculateHDRStatsForCGImage(cgimage: any): any;

	/**
	 * @since 26.0
	 */
	calculateHDRStatsForCVPixelBuffer(buffer: any): void;

	/**
	 * @since 26.0
	 */
	calculateHDRStatsForIOSurface(surface: IOSurface): void;

	/**
	 * @since 26.0
	 */
	calculateHDRStatsForImage(image: CIImage): CIImage | null;

	/**
	 * @since 10.0
	 */
	clearCaches(): void;

	createCGImageFromRect(image: CIImage, fromRect: CGRect): any | null;

	createCGImageFromRectFormatColorSpace(image: CIImage, fromRect: CGRect, format: number, colorSpace: any | null): any | null;

	/**
	 * @since 10.0
	 */
	createCGImageFromRectFormatColorSpaceDeferred(image: CIImage, fromRect: CGRect, format: number, colorSpace: any | null, deferred: boolean): any | null;

	/**
	 * @since 26.0
	 */
	createCGImageFromRectFormatColorSpaceDeferredCalculateHDRStats(image: CIImage, fromRect: CGRect, format: number, colorSpace: any | null, deferred: boolean, calculateHDRStats: boolean): any | null;

	/**
	 * @since 12.0
	 */
	depthBlurEffectFilterForImageDataOptions(data: NSData, options: NSDictionary<any, any> | null): CIFilter | null;

	/**
	 * @since 14.1
	 */
	depthBlurEffectFilterForImageDisparityImagePortraitEffectsMatteHairSemanticSegmentationGlassesMatteGainMapOrientationOptions(image: CIImage, disparityImage: CIImage, portraitEffectsMatte: CIImage | null, hairSemanticSegmentation: CIImage | null, glassesMatte: CIImage | null, gainMap: CIImage | null, orientation: CGImagePropertyOrientation, options: NSDictionary<any, any> | null): CIFilter | null;

	/**
	 * @since 13.0
	 */
	depthBlurEffectFilterForImageDisparityImagePortraitEffectsMatteHairSemanticSegmentationOrientationOptions(image: CIImage, disparityImage: CIImage, portraitEffectsMatte: CIImage | null, hairSemanticSegmentation: CIImage | null, orientation: CGImagePropertyOrientation, options: NSDictionary<any, any> | null): CIFilter | null;

	/**
	 * @since 12.0
	 */
	depthBlurEffectFilterForImageDisparityImagePortraitEffectsMatteOrientationOptions(image: CIImage, disparityImage: CIImage, portraitEffectsMatte: CIImage | null, orientation: CGImagePropertyOrientation, options: NSDictionary<any, any> | null): CIFilter | null;

	/**
	 * @since 12.0
	 */
	depthBlurEffectFilterForImageURLOptions(url: NSURL, options: NSDictionary<any, any> | null): CIFilter | null;

	/**
	 * @since 5.0
	 * @deprecated 6.0
	 */
	drawImageAtPointFromRect(image: CIImage, atPoint: CGPoint, fromRect: CGRect): void;

	drawImageInRectFromRect(image: CIImage, inRect: CGRect, fromRect: CGRect): void;

	/**
	 * @since 27.0
	 */
	estimateRenderFromRectToDestinationAtPointError(image: CIImage, fromRect: CGRect, destination: CIRenderDestination, atPoint: CGPoint, error?: interop.Reference<NSError>): CIRenderTask | null;

	/**
	 * @since 5.0
	 */
	initWithOptions(options: NSDictionary<string, any> | null): this;

	/**
	 * @since 5.0
	 */
	inputImageMaximumSize(): CGSize;

	/**
	 * @since 5.0
	 */
	outputImageMaximumSize(): CGSize;

	/**
	 * @since 11.0
	 */
	prepareRenderFromRectToDestinationAtPointError(image: CIImage, fromRect: CGRect, destination: CIRenderDestination, atPoint: CGPoint, error?: interop.Reference<NSError>): boolean;

	renderToBitmapRowBytesBoundsFormatColorSpace(image: CIImage, data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, rowBytes: number, bounds: CGRect, format: number, colorSpace: any | null): void;

	/**
	 * @since 5.0
	 */
	renderToCVPixelBuffer(image: CIImage, buffer: any): void;

	/**
	 * @since 5.0
	 */
	renderToCVPixelBufferBoundsColorSpace(image: CIImage, buffer: any, bounds: CGRect, colorSpace: any | null): void;

	/**
	 * @since 5.0
	 */
	renderToIOSurfaceBoundsColorSpace(image: CIImage, surface: IOSurface, bounds: CGRect, colorSpace: any | null): void;

	/**
	 * @since 9.0
	 */
	renderToMTLTextureCommandBufferBoundsColorSpace(image: CIImage, texture: MTLTexture, commandBuffer: MTLCommandBuffer | null, bounds: CGRect, colorSpace: any): void;

	/**
	 * @since 11.0
	 */
	startTaskToClearError(destination: CIRenderDestination, error?: interop.Reference<NSError>): CIRenderTask | null;

	/**
	 * @since 11.0
	 */
	startTaskToRenderFromRectToDestinationAtPointError(image: CIImage, fromRect: CGRect, destination: CIRenderDestination, atPoint: CGPoint, error?: interop.Reference<NSError>): CIRenderTask | null;

	/**
	 * @since 11.0
	 */
	startTaskToRenderToDestinationError(image: CIImage, destination: CIRenderDestination, error?: interop.Reference<NSError>): CIRenderTask | null;

	/**
	 * @since 15.0
	 */
	writeHEIF10RepresentationOfImageToURLColorSpaceOptionsError(image: CIImage, url: NSURL, colorSpace: any, options: NSDictionary<string, any>, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 11.0
	 */
	writeHEIFRepresentationOfImageToURLFormatColorSpaceOptionsError(image: CIImage, url: NSURL, format: number, colorSpace: any, options: NSDictionary<string, any>, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 10.0
	 */
	writeJPEGRepresentationOfImageToURLColorSpaceOptionsError(image: CIImage, url: NSURL, colorSpace: any, options: NSDictionary<string, any>, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 17.0
	 */
	writeOpenEXRRepresentationOfImageToURLOptionsError(image: CIImage, url: NSURL, options: NSDictionary<string, any>, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 11.0
	 */
	writePNGRepresentationOfImageToURLFormatColorSpaceOptionsError(image: CIImage, url: NSURL, format: number, colorSpace: any, options: NSDictionary<string, any>, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 10.0
	 */
	writeTIFFRepresentationOfImageToURLFormatColorSpaceOptionsError(image: CIImage, url: NSURL, format: number, colorSpace: any, options: NSDictionary<string, any>, error?: interop.Reference<NSError>): boolean;
}

export namespace CIContext {
	/** The initializer token objects CIContext answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { options: NSDictionary<string, any> | null; };
}

export interface CIConvertLab extends CIFilterProtocol {

	inputImage: CIImage | null;

	normalize: boolean;
}
export var CIConvertLab: {

	prototype: CIConvertLab;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIConvolution extends CIFilterProtocol {

	bias: number;

	inputImage: CIImage | null;

	weights: CIVector;
}
export var CIConvolution: {

	prototype: CIConvolution;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CICopyMachineTransition extends CITransitionFilter {

	angle: number;

	color: CIColor;

	extent: CGRect;

	opacity: number;

	width: number;
}
export var CICopyMachineTransition: {

	prototype: CICopyMachineTransition;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CICoreMLModel extends CIFilterProtocol {

	headIndex: number;

	inputImage: CIImage | null;

	model: MLModel;

	softmaxNormalization: boolean;
}
export var CICoreMLModel: {

	prototype: CICoreMLModel;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CICrystallize extends CIFilterProtocol {

	center: CGPoint;

	inputImage: CIImage | null;

	radius: number;
}
export var CICrystallize: {

	prototype: CICrystallize;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 11.0
 */
export class CIDataMatrixCodeDescriptor extends CIBarcodeDescriptor {

	static descriptorWithPayloadRowCountColumnCountEccVersion(errorCorrectedPayload: NSData, rowCount: number, columnCount: number, eccVersion: CIDataMatrixCodeECCVersion): CIDataMatrixCodeDescriptor;

	readonly columnCount: number;

	readonly eccVersion: CIDataMatrixCodeECCVersion;

	readonly errorCorrectedPayload: NSData;

	readonly rowCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { payload: NSData; rowCount: number; columnCount: number; eccVersion: CIDataMatrixCodeECCVersion; });

	constructor(args: interop.Args<{}, CIDataMatrixCodeDescriptor.Initializers>);

	initWithPayloadRowCountColumnCountEccVersion(errorCorrectedPayload: NSData, rowCount: number, columnCount: number, eccVersion: CIDataMatrixCodeECCVersion): this;
}

export namespace CIDataMatrixCodeDescriptor {
	/** The initializer token objects CIDataMatrixCodeDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { payload: NSData; rowCount: number; columnCount: number; eccVersion: CIDataMatrixCodeECCVersion; };
}

export const enum CIDataMatrixCodeECCVersion {

	Version000 = 0,

	Version050 = 50,

	Version080 = 80,

	Version100 = 100,

	Version140 = 140,

	Version200 = 200
}

export interface CIDepthOfField extends CIFilterProtocol {

	inputImage: CIImage | null;

	point0: CGPoint;

	point1: CGPoint;

	radius: number;

	saturation: number;

	unsharpMaskIntensity: number;

	unsharpMaskRadius: number;
}
export var CIDepthOfField: {

	prototype: CIDepthOfField;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIDepthToDisparity extends CIFilterProtocol {

	inputImage: CIImage | null;
}
export var CIDepthToDisparity: {

	prototype: CIDepthToDisparity;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 5.0
 */
export class CIDetector extends NSObject {

	/**
	 * @since 5.0
	 */
	static detectorOfTypeContextOptions(type: string, context: CIContext | null, options: NSDictionary<string, any> | null): CIDetector | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CIDetector.Initializers>);

	/**
	 * @since 5.0
	 */
	featuresInImage(image: CIImage): NSArray<CIFeature>;

	/**
	 * @since 5.0
	 */
	featuresInImageOptions(image: CIImage, options: NSDictionary<string, any> | null): NSArray<CIFeature>;
}

export namespace CIDetector {
	/** The initializer token objects CIDetector answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 5.0
 */
export var CIDetectorAccuracy: string;

/**
 * @since 5.0
 */
export var CIDetectorAccuracyHigh: string;

/**
 * @since 5.0
 */
export var CIDetectorAccuracyLow: string;

/**
 * @since 8.0
 */
export var CIDetectorAspectRatio: string;

/**
 * @since 7.0
 */
export var CIDetectorEyeBlink: string;

/**
 * @since 8.0
 */
export var CIDetectorFocalLength: string;

/**
 * @since 5.0
 */
export var CIDetectorImageOrientation: string;

/**
 * @since 10.0
 */
export var CIDetectorMaxFeatureCount: string;

/**
 * @since 6.0
 */
export var CIDetectorMinFeatureSize: string;

/**
 * @since 9.0
 */
export var CIDetectorNumberOfAngles: string;

/**
 * @since 9.0
 */
export var CIDetectorReturnSubFeatures: string;

/**
 * @since 7.0
 */
export var CIDetectorSmile: string;

/**
 * @since 6.0
 */
export var CIDetectorTracking: string;

/**
 * @since 5.0
 */
export var CIDetectorTypeFace: string;

/**
 * @since 8.0
 */
export var CIDetectorTypeQRCode: string;

/**
 * @since 8.0
 */
export var CIDetectorTypeRectangle: string;

/**
 * @since 9.0
 */
export var CIDetectorTypeText: string;

export interface CIDiscBlur extends CIFilterProtocol {

	inputImage: CIImage | null;

	radius: number;
}
export var CIDiscBlur: {

	prototype: CIDiscBlur;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIDisintegrateWithMaskTransition extends CITransitionFilter {

	maskImage: CIImage | null;

	shadowDensity: number;

	shadowOffset: CGPoint;

	shadowRadius: number;
}
export var CIDisintegrateWithMaskTransition: {

	prototype: CIDisintegrateWithMaskTransition;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIDisparityToDepth extends CIFilterProtocol {

	inputImage: CIImage | null;
}
export var CIDisparityToDepth: {

	prototype: CIDisparityToDepth;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIDisplacementDistortion extends CIFilterProtocol {

	displacementImage: CIImage | null;

	inputImage: CIImage | null;

	scale: number;
}
export var CIDisplacementDistortion: {

	prototype: CIDisplacementDistortion;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIDissolveTransition extends CITransitionFilter {
}
export var CIDissolveTransition: {

	prototype: CIDissolveTransition;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIDistanceGradientFromRedMask extends CIFilterProtocol {

	inputImage: CIImage | null;

	maximumDistance: number;
}
export var CIDistanceGradientFromRedMask: {

	prototype: CIDistanceGradientFromRedMask;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIDither extends CIFilterProtocol {

	inputImage: CIImage | null;

	intensity: number;
}
export var CIDither: {

	prototype: CIDither;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIDocumentEnhancer extends CIFilterProtocol {

	amount: number;

	inputImage: CIImage | null;
}
export var CIDocumentEnhancer: {

	prototype: CIDocumentEnhancer;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIDotScreen extends CIFilterProtocol {

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	sharpness: number;

	width: number;
}
export var CIDotScreen: {

	prototype: CIDotScreen;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIDroste extends CIFilterProtocol {

	inputImage: CIImage | null;

	insetPoint0: CGPoint;

	insetPoint1: CGPoint;

	periodicity: number;

	rotation: number;

	strands: number;

	zoom: number;
}
export var CIDroste: {

	prototype: CIDroste;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIEdgePreserveUpsample extends CIFilterProtocol {

	inputImage: CIImage | null;

	lumaSigma: number;

	smallImage: CIImage | null;

	spatialSigma: number;
}
export var CIEdgePreserveUpsample: {

	prototype: CIEdgePreserveUpsample;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIEdgeWork extends CIFilterProtocol {

	inputImage: CIImage | null;

	radius: number;
}
export var CIEdgeWork: {

	prototype: CIEdgeWork;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIEdges extends CIFilterProtocol {

	inputImage: CIImage | null;

	intensity: number;
}
export var CIEdges: {

	prototype: CIEdges;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIEightfoldReflectedTile extends CIFilterProtocol {

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	width: number;
}
export var CIEightfoldReflectedTile: {

	prototype: CIEightfoldReflectedTile;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIExposureAdjust extends CIFilterProtocol {

	EV: number;

	inputImage: CIImage | null;
}
export var CIExposureAdjust: {

	prototype: CIExposureAdjust;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 5.0
 */
export class CIFaceFeature extends CIFeature {

	readonly faceAngle: number;

	readonly hasFaceAngle: boolean;

	readonly hasLeftEyePosition: boolean;

	readonly hasMouthPosition: boolean;

	readonly hasRightEyePosition: boolean;

	readonly hasSmile: boolean;

	readonly hasTrackingFrameCount: boolean;

	readonly hasTrackingID: boolean;

	readonly leftEyeClosed: boolean;

	readonly leftEyePosition: CGPoint;

	readonly mouthPosition: CGPoint;

	readonly rightEyeClosed: boolean;

	readonly rightEyePosition: CGPoint;

	readonly trackingFrameCount: number;

	readonly trackingID: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CIFaceFeature.Initializers>);
}

export namespace CIFaceFeature {
	/** The initializer token objects CIFaceFeature answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface CIFalseColor extends CIFilterProtocol {

	color0: CIColor;

	color1: CIColor;

	inputImage: CIImage | null;
}
export var CIFalseColor: {

	prototype: CIFalseColor;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 5.0
 */
export class CIFeature extends NSObject {

	readonly bounds: CGRect;

	readonly type: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CIFeature.Initializers>);
}

export namespace CIFeature {
	/** The initializer token objects CIFeature answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export var CIFeatureTypeFace: string;

export var CIFeatureTypeQRCode: string;

export var CIFeatureTypeRectangle: string;

export var CIFeatureTypeText: string;

/**
 * @since 5.0
 */
export class CIFilter extends NSObject implements NSCopying, NSSecureCoding {

	static CMYKHalftone(): CIFilter & CICMYKHalftone;

	/**
	 * @since 14.0
	 */
	static KMeansFilter(): CIFilter & CIKMeans;

	static LabDeltaE(): CIFilter & CILabDeltaE;

	static PDF417BarcodeGenerator(): CIFilter & CIPDF417BarcodeGenerator;

	static QRCodeGenerator(): CIFilter & CIQRCodeGenerator;

	static accordionFoldTransitionFilter(): CIFilter & CIAccordionFoldTransition;

	static additionCompositingFilter(): CIFilter & CICompositeOperation;

	static affineClampFilter(): CIFilter & CIAffineClamp;

	static affineTileFilter(): CIFilter & CIAffineTile;

	/**
	 * @since 18.0
	 */
	static areaAlphaWeightedHistogramFilter(): CIFilter & CIAreaHistogram;

	/**
	 * @since 14.0
	 */
	static areaAverageFilter(): CIFilter & CIAreaAverage;

	/**
	 * @since 26.0
	 */
	static areaAverageMaximumRedFilter(): CIFilter & CIAreaAverageMaximumRed;

	/**
	 * @since 18.0
	 */
	static areaBoundsRedFilter(): CIFilter & CIAreaBoundsRed;

	/**
	 * @since 14.0
	 */
	static areaHistogramFilter(): CIFilter & CIAreaHistogram;

	/**
	 * @since 16.0
	 */
	static areaLogarithmicHistogramFilter(): CIFilter & CIAreaLogarithmicHistogram;

	/**
	 * @since 14.0
	 */
	static areaMaximumAlphaFilter(): CIFilter & CIAreaMaximumAlpha;

	/**
	 * @since 14.0
	 */
	static areaMaximumFilter(): CIFilter & CIAreaMaximum;

	/**
	 * @since 14.0
	 */
	static areaMinMaxFilter(): CIFilter & CIAreaMinMax;

	/**
	 * @since 14.0
	 */
	static areaMinMaxRedFilter(): CIFilter & CIAreaMinMaxRed;

	/**
	 * @since 14.0
	 */
	static areaMinimumAlphaFilter(): CIFilter & CIAreaMinimumAlpha;

	/**
	 * @since 14.0
	 */
	static areaMinimumFilter(): CIFilter & CIAreaMinimum;

	static attributedTextImageGeneratorFilter(): CIFilter & CIAttributedTextImageGenerator;

	static aztecCodeGeneratorFilter(): CIFilter & CIAztecCodeGenerator;

	static barcodeGeneratorFilter(): CIFilter & CIBarcodeGenerator;

	static barsSwipeTransitionFilter(): CIFilter & CIBarsSwipeTransition;

	static bicubicScaleTransformFilter(): CIFilter & CIBicubicScaleTransform;

	static blendWithAlphaMaskFilter(): CIFilter & CIBlendWithMask;

	static blendWithBlueMaskFilter(): CIFilter & CIBlendWithMask;

	static blendWithMaskFilter(): CIFilter & CIBlendWithMask;

	static blendWithRedMaskFilter(): CIFilter & CIBlendWithMask;

	static bloomFilter(): CIFilter & CIBloom;

	/**
	 * @since 17.0
	 */
	static blurredRectangleGeneratorFilter(): CIFilter & CIBlurredRectangleGenerator;

	/**
	 * @since 26.0
	 */
	static blurredRoundedRectangleGeneratorFilter(): CIFilter & CIBlurredRoundedRectangleGenerator;

	static bokehBlurFilter(): CIFilter & CIBokehBlur;

	static boxBlurFilter(): CIFilter & CIBoxBlur;

	/**
	 * @since 14.0
	 */
	static bumpDistortionFilter(): CIFilter & CIBumpDistortion;

	/**
	 * @since 14.0
	 */
	static bumpDistortionLinearFilter(): CIFilter & CIBumpDistortionLinear;

	/**
	 * @since 17.0
	 */
	static cannyEdgeDetectorFilter(): CIFilter & CICannyEdgeDetector;

	static checkerboardGeneratorFilter(): CIFilter & CICheckerboardGenerator;

	/**
	 * @since 14.0
	 */
	static circleSplashDistortionFilter(): CIFilter & CICircleSplashDistortion;

	static circularScreenFilter(): CIFilter & CICircularScreen;

	/**
	 * @since 14.0
	 */
	static circularWrapFilter(): CIFilter & CICircularWrap;

	static code128BarcodeGeneratorFilter(): CIFilter & CICode128BarcodeGenerator;

	/**
	 * @since 14.0
	 */
	static colorAbsoluteDifferenceFilter(): CIFilter & CIColorAbsoluteDifference;

	static colorBlendModeFilter(): CIFilter & CICompositeOperation;

	static colorBurnBlendModeFilter(): CIFilter & CICompositeOperation;

	static colorClampFilter(): CIFilter & CIColorClamp;

	static colorControlsFilter(): CIFilter & CIColorControls;

	static colorCrossPolynomialFilter(): CIFilter & CIColorCrossPolynomial;

	static colorCubeFilter(): CIFilter & CIColorCube;

	static colorCubeWithColorSpaceFilter(): CIFilter & CIColorCubeWithColorSpace;

	static colorCubesMixedWithMaskFilter(): CIFilter & CIColorCubesMixedWithMask;

	static colorCurvesFilter(): CIFilter & CIColorCurves;

	static colorDodgeBlendModeFilter(): CIFilter & CICompositeOperation;

	static colorInvertFilter(): CIFilter & CIColorInvert;

	static colorMapFilter(): CIFilter & CIColorMap;

	static colorMatrixFilter(): CIFilter & CIColorMatrix;

	static colorMonochromeFilter(): CIFilter & CIColorMonochrome;

	static colorPolynomialFilter(): CIFilter & CIColorPolynomial;

	static colorPosterizeFilter(): CIFilter & CIColorPosterize;

	/**
	 * @since 14.0
	 */
	static colorThresholdFilter(): CIFilter & CIColorThreshold;

	/**
	 * @since 14.0
	 */
	static colorThresholdOtsuFilter(): CIFilter & CIColorThresholdOtsu;

	/**
	 * @since 14.0
	 */
	static columnAverageFilter(): CIFilter & CIColumnAverage;

	static comicEffectFilter(): CIFilter & CIComicEffect;

	/**
	 * @since 16.0
	 */
	static convertLabToRGBFilter(): CIFilter & CIConvertLab;

	/**
	 * @since 16.0
	 */
	static convertRGBtoLabFilter(): CIFilter & CIConvertLab;

	static convolution3X3Filter(): CIFilter & CIConvolution;

	static convolution5X5Filter(): CIFilter & CIConvolution;

	static convolution7X7Filter(): CIFilter & CIConvolution;

	static convolution9HorizontalFilter(): CIFilter & CIConvolution;

	static convolution9VerticalFilter(): CIFilter & CIConvolution;

	/**
	 * @since 15.0
	 */
	static convolutionRGB3X3Filter(): CIFilter & CIConvolution;

	/**
	 * @since 15.0
	 */
	static convolutionRGB5X5Filter(): CIFilter & CIConvolution;

	/**
	 * @since 15.0
	 */
	static convolutionRGB7X7Filter(): CIFilter & CIConvolution;

	/**
	 * @since 15.0
	 */
	static convolutionRGB9HorizontalFilter(): CIFilter & CIConvolution;

	/**
	 * @since 15.0
	 */
	static convolutionRGB9VerticalFilter(): CIFilter & CIConvolution;

	static copyMachineTransitionFilter(): CIFilter & CICopyMachineTransition;

	static coreMLModelFilter(): CIFilter & CICoreMLModel;

	static crystallizeFilter(): CIFilter & CICrystallize;

	static darkenBlendModeFilter(): CIFilter & CICompositeOperation;

	static depthOfFieldFilter(): CIFilter & CIDepthOfField;

	static depthToDisparityFilter(): CIFilter & CIDepthToDisparity;

	static differenceBlendModeFilter(): CIFilter & CICompositeOperation;

	static discBlurFilter(): CIFilter & CIDiscBlur;

	static disintegrateWithMaskTransitionFilter(): CIFilter & CIDisintegrateWithMaskTransition;

	static disparityToDepthFilter(): CIFilter & CIDisparityToDepth;

	/**
	 * @since 14.0
	 */
	static displacementDistortionFilter(): CIFilter & CIDisplacementDistortion;

	static dissolveTransitionFilter(): CIFilter & CIDissolveTransition;

	/**
	 * @since 26.0
	 */
	static distanceGradientFromRedMaskFilter(): CIFilter & CIDistanceGradientFromRedMask;

	static ditherFilter(): CIFilter & CIDither;

	static divideBlendModeFilter(): CIFilter & CICompositeOperation;

	static documentEnhancerFilter(): CIFilter & CIDocumentEnhancer;

	static dotScreenFilter(): CIFilter & CIDotScreen;

	/**
	 * @since 14.0
	 */
	static drosteFilter(): CIFilter & CIDroste;

	static edgePreserveUpsampleFilter(): CIFilter & CIEdgePreserveUpsample;

	static edgeWorkFilter(): CIFilter & CIEdgeWork;

	static edgesFilter(): CIFilter & CIEdges;

	static eightfoldReflectedTileFilter(): CIFilter & CIEightfoldReflectedTile;

	static exclusionBlendModeFilter(): CIFilter & CICompositeOperation;

	static exposureAdjustFilter(): CIFilter & CIExposureAdjust;

	static falseColorFilter(): CIFilter & CIFalseColor;

	/**
	 * @since 6.0
	 * @deprecated 17.0
	 */
	static filterArrayFromSerializedXMPInputImageExtentError(xmpData: NSData, extent: CGRect, error?: interop.Reference<NSError>): NSArray<CIFilter>;

	static filterNamesInCategories(categories: NSArray<string> | string[] | null): NSArray<string>;

	static filterNamesInCategory(category: string | null): NSArray<string>;

	/**
	 * @since 10.0
	 * @deprecated 100000
	 */
	static filterWithCVPixelBufferPropertiesOptions(pixelBuffer: any, properties: NSDictionary<any, any>, options: NSDictionary<string, any>): CIFilter;

	/**
	 * @since 10.0
	 * @deprecated 100000
	 */
	static filterWithImageDataOptions(data: NSData, options: NSDictionary<string, any>): CIFilter;

	/**
	 * @since 10.0
	 * @deprecated 100000
	 */
	static filterWithImageURLOptions(url: NSURL, options: NSDictionary<string, any>): CIFilter;

	static filterWithName(name: string): CIFilter | null;

	static filterWithNameKeysAndValues(name: string, key0: any): CIFilter | null;

	/**
	 * @since 8.0
	 */
	static filterWithNameWithInputParameters(name: string, params: NSDictionary<string, any> | null): CIFilter | null;

	static flashTransitionFilter(): CIFilter & CIFlashTransition;

	static fourfoldReflectedTileFilter(): CIFilter & CIFourfoldReflectedTile;

	static fourfoldRotatedTileFilter(): CIFilter & CIFourfoldRotatedTile;

	static fourfoldTranslatedTileFilter(): CIFilter & CIFourfoldTranslatedTile;

	static gaborGradientsFilter(): CIFilter & CIGaborGradients;

	static gammaAdjustFilter(): CIFilter & CIGammaAdjust;

	static gaussianBlurFilter(): CIFilter & CIGaussianBlur;

	static gaussianGradientFilter(): CIFilter & CIGaussianGradient;

	/**
	 * @since 14.0
	 */
	static glassDistortionFilter(): CIFilter & CIGlassDistortion;

	/**
	 * @since 14.0
	 */
	static glassLozengeFilter(): CIFilter & CIGlassLozenge;

	static glideReflectedTileFilter(): CIFilter & CIGlideReflectedTile;

	static gloomFilter(): CIFilter & CIGloom;

	static hardLightBlendModeFilter(): CIFilter & CICompositeOperation;

	static hatchedScreenFilter(): CIFilter & CIHatchedScreen;

	static heightFieldFromMaskFilter(): CIFilter & CIHeightFieldFromMask;

	static hexagonalPixellateFilter(): CIFilter & CIHexagonalPixellate;

	static highlightShadowAdjustFilter(): CIFilter & CIHighlightShadowAdjust;

	/**
	 * @since 14.0
	 */
	static histogramDisplayFilter(): CIFilter & CIHistogramDisplay;

	/**
	 * @since 14.0
	 */
	static holeDistortionFilter(): CIFilter & CIHoleDistortion;

	static hueAdjustFilter(): CIFilter & CIHueAdjust;

	static hueBlendModeFilter(): CIFilter & CICompositeOperation;

	static hueSaturationValueGradientFilter(): CIFilter & CIHueSaturationValueGradient;

	static kaleidoscopeFilter(): CIFilter & CIKaleidoscope;

	static keystoneCorrectionCombinedFilter(): CIFilter & CIKeystoneCorrectionCombined;

	static keystoneCorrectionHorizontalFilter(): CIFilter & CIKeystoneCorrectionHorizontal;

	static keystoneCorrectionVerticalFilter(): CIFilter & CIKeystoneCorrectionVertical;

	static lanczosScaleTransformFilter(): CIFilter & CILanczosScaleTransform;

	static lenticularHaloGeneratorFilter(): CIFilter & CILenticularHaloGenerator;

	/**
	 * @since 14.0
	 */
	static lightTunnelFilter(): CIFilter & CILightTunnel;

	static lightenBlendModeFilter(): CIFilter & CICompositeOperation;

	static lineOverlayFilter(): CIFilter & CILineOverlay;

	static lineScreenFilter(): CIFilter & CILineScreen;

	static linearBurnBlendModeFilter(): CIFilter & CICompositeOperation;

	static linearDodgeBlendModeFilter(): CIFilter & CICompositeOperation;

	static linearGradientFilter(): CIFilter & CILinearGradient;

	/**
	 * @since 15.0
	 */
	static linearLightBlendModeFilter(): CIFilter & CICompositeOperation;

	static linearToSRGBToneCurveFilter(): CIFilter & CILinearToSRGBToneCurve;

	/**
	 * @since 9.0
	 */
	static localizedDescriptionForFilterName(filterName: string): string | null;

	/**
	 * @since 9.0
	 */
	static localizedNameForCategory(category: string): string;

	/**
	 * @since 9.0
	 */
	static localizedNameForFilterName(filterName: string): string | null;

	/**
	 * @since 9.0
	 */
	static localizedReferenceDocumentationForFilterName(filterName: string): NSURL | null;

	static luminosityBlendModeFilter(): CIFilter & CICompositeOperation;

	static maskToAlphaFilter(): CIFilter & CIMaskToAlpha;

	static maskedVariableBlurFilter(): CIFilter & CIMaskedVariableBlur;

	static maximumComponentFilter(): CIFilter & CIMaximumComponent;

	static maximumCompositingFilter(): CIFilter & CICompositeOperation;

	/**
	 * @since 18.0
	 */
	static maximumScaleTransformFilter(): CIFilter & CIMaximumScaleTransform;

	static medianFilter(): CIFilter & CIMedian;

	static meshGeneratorFilter(): CIFilter & CIMeshGenerator;

	static minimumComponentFilter(): CIFilter & CIMinimumComponent;

	static minimumCompositingFilter(): CIFilter & CICompositeOperation;

	static mixFilter(): CIFilter & CIMix;

	static modTransitionFilter(): CIFilter & CIModTransition;

	static morphologyGradientFilter(): CIFilter & CIMorphologyGradient;

	static morphologyMaximumFilter(): CIFilter & CIMorphologyMaximum;

	static morphologyMinimumFilter(): CIFilter & CIMorphologyMinimum;

	static morphologyRectangleMaximumFilter(): CIFilter & CIMorphologyRectangleMaximum;

	static morphologyRectangleMinimumFilter(): CIFilter & CIMorphologyRectangleMinimum;

	static motionBlurFilter(): CIFilter & CIMotionBlur;

	static multiplyBlendModeFilter(): CIFilter & CICompositeOperation;

	static multiplyCompositingFilter(): CIFilter & CICompositeOperation;

	/**
	 * @since 14.0
	 */
	static ninePartStretchedFilter(): CIFilter & CINinePartStretched;

	/**
	 * @since 14.0
	 */
	static ninePartTiledFilter(): CIFilter & CINinePartTiled;

	static noiseReductionFilter(): CIFilter & CINoiseReduction;

	static opTileFilter(): CIFilter & CIOpTile;

	static overlayBlendModeFilter(): CIFilter & CICompositeOperation;

	static pageCurlTransitionFilter(): CIFilter & CIPageCurlTransition;

	static pageCurlWithShadowTransitionFilter(): CIFilter & CIPageCurlWithShadowTransition;

	static paletteCentroidFilter(): CIFilter & CIPaletteCentroid;

	static palettizeFilter(): CIFilter & CIPalettize;

	static parallelogramTileFilter(): CIFilter & CIParallelogramTile;

	/**
	 * @since 15.0
	 */
	static personSegmentationFilter(): CIFilter & CIPersonSegmentation;

	static perspectiveCorrectionFilter(): CIFilter & CIPerspectiveCorrection;

	static perspectiveRotateFilter(): CIFilter & CIPerspectiveRotate;

	static perspectiveTileFilter(): CIFilter & CIPerspectiveTile;

	static perspectiveTransformFilter(): CIFilter & CIPerspectiveTransform;

	static perspectiveTransformWithExtentFilter(): CIFilter & CIPerspectiveTransformWithExtent;

	static photoEffectChromeFilter(): CIFilter & CIPhotoEffect;

	static photoEffectFadeFilter(): CIFilter & CIPhotoEffect;

	static photoEffectInstantFilter(): CIFilter & CIPhotoEffect;

	static photoEffectMonoFilter(): CIFilter & CIPhotoEffect;

	static photoEffectNoirFilter(): CIFilter & CIPhotoEffect;

	static photoEffectProcessFilter(): CIFilter & CIPhotoEffect;

	static photoEffectTonalFilter(): CIFilter & CIPhotoEffect;

	static photoEffectTransferFilter(): CIFilter & CIPhotoEffect;

	static pinLightBlendModeFilter(): CIFilter & CICompositeOperation;

	/**
	 * @since 14.0
	 */
	static pinchDistortionFilter(): CIFilter & CIPinchDistortion;

	static pixellateFilter(): CIFilter & CIPixellate;

	static pointillizeFilter(): CIFilter & CIPointillize;

	static radialGradientFilter(): CIFilter & CIRadialGradient;

	static randomGeneratorFilter(): CIFilter & CIRandomGenerator;

	/**
	 * @since 9.0
	 */
	static registerFilterNameConstructorClassAttributes(name: string, anObject: CIFilterConstructor, attributes: NSDictionary<string, any>): void;

	static rippleTransitionFilter(): CIFilter & CIRippleTransition;

	/**
	 * @since 26.0
	 */
	static roundedQRCodeGeneratorFilter(): CIFilter & CIRoundedQRCodeGenerator;

	static roundedRectangleGeneratorFilter(): CIFilter & CIRoundedRectangleGenerator;

	/**
	 * @since 17.0
	 */
	static roundedRectangleStrokeGeneratorFilter(): CIFilter & CIRoundedRectangleStrokeGenerator;

	/**
	 * @since 14.0
	 */
	static rowAverageFilter(): CIFilter & CIRowAverage;

	static sRGBToneCurveToLinearFilter(): CIFilter & CISRGBToneCurveToLinear;

	static saliencyMapFilter(): CIFilter & CISaliencyMap;

	static saturationBlendModeFilter(): CIFilter & CICompositeOperation;

	static screenBlendModeFilter(): CIFilter & CICompositeOperation;

	static sepiaToneFilter(): CIFilter & CISepiaTone;

	/**
	 * @since 6.0
	 * @deprecated 17.0
	 */
	static serializedXMPFromFiltersInputImageExtent(filters: NSArray<CIFilter> | CIFilter[], extent: CGRect): NSData | null;

	static shadedMaterialFilter(): CIFilter & CIShadedMaterial;

	static sharpenLuminanceFilter(): CIFilter & CISharpenLuminance;

	/**
	 * @since 26.0
	 */
	static signedDistanceGradientFromRedMaskFilter(): CIFilter & CISignedDistanceGradientFromRedMask;

	static sixfoldReflectedTileFilter(): CIFilter & CISixfoldReflectedTile;

	static sixfoldRotatedTileFilter(): CIFilter & CISixfoldRotatedTile;

	static smoothLinearGradientFilter(): CIFilter & CISmoothLinearGradient;

	/**
	 * @since 17.0
	 */
	static sobelGradientsFilter(): CIFilter & CISobelGradients;

	static softLightBlendModeFilter(): CIFilter & CICompositeOperation;

	static sourceAtopCompositingFilter(): CIFilter & CICompositeOperation;

	static sourceInCompositingFilter(): CIFilter & CICompositeOperation;

	static sourceOutCompositingFilter(): CIFilter & CICompositeOperation;

	static sourceOverCompositingFilter(): CIFilter & CICompositeOperation;

	static spotColorFilter(): CIFilter & CISpotColor;

	static spotLightFilter(): CIFilter & CISpotLight;

	static starShineGeneratorFilter(): CIFilter & CIStarShineGenerator;

	static straightenFilter(): CIFilter & CIStraighten;

	/**
	 * @since 14.0
	 */
	static stretchCropFilter(): CIFilter & CIStretchCrop;

	static stripesGeneratorFilter(): CIFilter & CIStripesGenerator;

	static subtractBlendModeFilter(): CIFilter & CICompositeOperation;

	static sunbeamsGeneratorFilter(): CIFilter & CISunbeamsGenerator;

	/**
	 * @since 13.0
	 * @deprecated 100000
	 */
	static supportedRawCameraModels(): NSArray<string>;

	static swipeTransitionFilter(): CIFilter & CISwipeTransition;

	/**
	 * @since 26.0
	 */
	static systemToneMapFilter(): CIFilter & CISystemToneMap;

	static temperatureAndTintFilter(): CIFilter & CITemperatureAndTint;

	static textImageGeneratorFilter(): CIFilter & CITextImageGenerator;

	static thermalFilter(): CIFilter & CIThermal;

	static toneCurveFilter(): CIFilter & CIToneCurve;

	/**
	 * @since 18.0
	 */
	static toneMapHeadroomFilter(): CIFilter & CIToneMapHeadroom;

	/**
	 * @since 14.0
	 */
	static torusLensDistortionFilter(): CIFilter & CITorusLensDistortion;

	static triangleKaleidoscopeFilter(): CIFilter & CITriangleKaleidoscope;

	static triangleTileFilter(): CIFilter & CITriangleTile;

	static twelvefoldReflectedTileFilter(): CIFilter & CITwelvefoldReflectedTile;

	/**
	 * @since 14.0
	 */
	static twirlDistortionFilter(): CIFilter & CITwirlDistortion;

	static unsharpMaskFilter(): CIFilter & CIUnsharpMask;

	static vibranceFilter(): CIFilter & CIVibrance;

	static vignetteEffectFilter(): CIFilter & CIVignetteEffect;

	static vignetteFilter(): CIFilter & CIVignette;

	/**
	 * @since 15.0
	 */
	static vividLightBlendModeFilter(): CIFilter & CICompositeOperation;

	/**
	 * @since 14.0
	 */
	static vortexDistortionFilter(): CIFilter & CIVortexDistortion;

	static whitePointAdjustFilter(): CIFilter & CIWhitePointAdjust;

	static xRayFilter(): CIFilter & CIXRay;

	static zoomBlurFilter(): CIFilter & CIZoomBlur;

	readonly attributes: NSDictionary<string, any>;

	readonly inputKeys: NSArray<string>;

	name: string;

	/**
	 * @since 5.0
	 */
	readonly outputImage: CIImage | null;

	readonly outputKeys: NSArray<string>;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CIFilter.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	setDefaults(): void;

	/**
	 * @since 10.0
	 */
	setName(aString: string): void;
}

export namespace CIFilter {
	/** The initializer token objects CIFilter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface CIFilterConstructor {

	filterWithName(name: string): CIFilter | null;
}
export var CIFilterConstructor: {

	prototype: CIFilterConstructor;
};

export interface CIFilterProtocol {

	outputImage: CIImage | null;
}
export var CIFilterProtocol: {

	prototype: CIFilterProtocol;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 9.0
 */
export class CIFilterShape extends NSObject implements NSCopying {

	static shapeWithRect(r: CGRect): CIFilterShape;

	readonly extent: CGRect;

	constructor(); // inherited from NSObject

	constructor(o: { rect: CGRect; });

	constructor(args: interop.Args<{}, CIFilterShape.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithRect(r: CGRect): this;

	insetByXY(dx: number, dy: number): CIFilterShape;

	intersectWith(s2: CIFilterShape): CIFilterShape;

	intersectWithRect(r: CGRect): CIFilterShape;

	transformByInterior(m: CGAffineTransform, flag: boolean): CIFilterShape;

	unionWith(s2: CIFilterShape): CIFilterShape;

	unionWithRect(r: CGRect): CIFilterShape;
}

export namespace CIFilterShape {
	/** The initializer token objects CIFilterShape answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { rect: CGRect; };
}

export interface CIFlashTransition extends CITransitionFilter {

	center: CGPoint;

	color: CIColor;

	extent: CGRect;

	fadeThreshold: number;

	maxStriationRadius: number;

	striationContrast: number;

	striationStrength: number;
}
export var CIFlashTransition: {

	prototype: CIFlashTransition;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIFourCoordinateGeometryFilter extends CIFilterProtocol {

	bottomLeft: CGPoint;

	bottomRight: CGPoint;

	inputImage: CIImage | null;

	topLeft: CGPoint;

	topRight: CGPoint;
}
export var CIFourCoordinateGeometryFilter: {

	prototype: CIFourCoordinateGeometryFilter;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIFourfoldReflectedTile extends CIFilterProtocol {

	acuteAngle: number;

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	width: number;
}
export var CIFourfoldReflectedTile: {

	prototype: CIFourfoldReflectedTile;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIFourfoldRotatedTile extends CIFilterProtocol {

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	width: number;
}
export var CIFourfoldRotatedTile: {

	prototype: CIFourfoldRotatedTile;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIFourfoldTranslatedTile extends CIFilterProtocol {

	acuteAngle: number;

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	width: number;
}
export var CIFourfoldTranslatedTile: {

	prototype: CIFourfoldTranslatedTile;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIGaborGradients extends CIFilterProtocol {

	inputImage: CIImage | null;
}
export var CIGaborGradients: {

	prototype: CIGaborGradients;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIGammaAdjust extends CIFilterProtocol {

	inputImage: CIImage | null;

	power: number;
}
export var CIGammaAdjust: {

	prototype: CIGammaAdjust;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIGaussianBlur extends CIFilterProtocol {

	inputImage: CIImage | null;

	radius: number;
}
export var CIGaussianBlur: {

	prototype: CIGaussianBlur;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIGaussianGradient extends CIFilterProtocol {

	center: CGPoint;

	color0: CIColor;

	color1: CIColor;

	radius: number;
}
export var CIGaussianGradient: {

	prototype: CIGaussianGradient;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIGlassDistortion extends CIFilterProtocol {

	center: CGPoint;

	inputImage: CIImage | null;

	scale: number;

	textureImage: CIImage | null;
}
export var CIGlassDistortion: {

	prototype: CIGlassDistortion;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIGlassLozenge extends CIFilterProtocol {

	inputImage: CIImage | null;

	point0: CGPoint;

	point1: CGPoint;

	radius: number;

	refraction: number;
}
export var CIGlassLozenge: {

	prototype: CIGlassLozenge;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIGlideReflectedTile extends CIFilterProtocol {

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	width: number;
}
export var CIGlideReflectedTile: {

	prototype: CIGlideReflectedTile;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIGloom extends CIFilterProtocol {

	inputImage: CIImage | null;

	intensity: number;

	radius: number;
}
export var CIGloom: {

	prototype: CIGloom;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIHatchedScreen extends CIFilterProtocol {

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	sharpness: number;

	width: number;
}
export var CIHatchedScreen: {

	prototype: CIHatchedScreen;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIHeightFieldFromMask extends CIFilterProtocol {

	inputImage: CIImage | null;

	radius: number;
}
export var CIHeightFieldFromMask: {

	prototype: CIHeightFieldFromMask;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIHexagonalPixellate extends CIFilterProtocol {

	center: CGPoint;

	inputImage: CIImage | null;

	scale: number;
}
export var CIHexagonalPixellate: {

	prototype: CIHexagonalPixellate;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIHighlightShadowAdjust extends CIFilterProtocol {

	highlightAmount: number;

	inputImage: CIImage | null;

	radius: number;

	shadowAmount: number;
}
export var CIHighlightShadowAdjust: {

	prototype: CIHighlightShadowAdjust;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIHistogramDisplay extends CIFilterProtocol {

	height: number;

	highLimit: number;

	inputImage: CIImage | null;

	lowLimit: number;
}
export var CIHistogramDisplay: {

	prototype: CIHistogramDisplay;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIHoleDistortion extends CIFilterProtocol {

	center: CGPoint;

	inputImage: CIImage | null;

	radius: number;
}
export var CIHoleDistortion: {

	prototype: CIHoleDistortion;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIHueAdjust extends CIFilterProtocol {

	angle: number;

	inputImage: CIImage | null;
}
export var CIHueAdjust: {

	prototype: CIHueAdjust;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIHueSaturationValueGradient extends CIFilterProtocol {

	colorSpace: any | null;

	dither: number;

	radius: number;

	softness: number;

	value: number;
}
export var CIHueSaturationValueGradient: {

	prototype: CIHueSaturationValueGradient;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 5.0
 */
export class CIImage extends NSObject implements NSCopying, NSSecureCoding {

	static emptyImage(): CIImage;

	static imageWithBitmapDataBytesPerRowSizeFormatColorSpace(data: NSData, bytesPerRow: number, size: CGSize, format: number, colorSpace: any | null): CIImage;

	static imageWithCGImage(image: any): CIImage;

	static imageWithCGImageOptions(image: any, options: NSDictionary<string, any> | null): CIImage;

	/**
	 * @since 13.0
	 */
	static imageWithCGImageSourceIndexOptions(source: any, index: number, dict: NSDictionary<string, any> | null): CIImage;

	/**
	 * @since 9.0
	 */
	static imageWithCVImageBuffer(imageBuffer: any): CIImage;

	/**
	 * @since 9.0
	 */
	static imageWithCVImageBufferOptions(imageBuffer: any, options: NSDictionary<string, any> | null): CIImage;

	/**
	 * @since 5.0
	 */
	static imageWithCVPixelBuffer(pixelBuffer: any): CIImage;

	/**
	 * @since 5.0
	 */
	static imageWithCVPixelBufferOptions(pixelBuffer: any, options: NSDictionary<string, any> | null): CIImage;

	static imageWithColor(color: CIColor): CIImage;

	static imageWithContentsOfURL(url: NSURL): CIImage | null;

	static imageWithContentsOfURLOptions(url: NSURL, options: NSDictionary<string, any> | null): CIImage | null;

	static imageWithData(data: NSData): CIImage | null;

	static imageWithDataOptions(data: NSData, options: NSDictionary<string, any> | null): CIImage | null;

	/**
	 * @since 11.0
	 */
	static imageWithDepthData(data: AVDepthData): CIImage;

	/**
	 * @since 11.0
	 */
	static imageWithDepthDataOptions(data: AVDepthData, options: NSDictionary<string, any> | null): CIImage;

	/**
	 * @since 5.0
	 */
	static imageWithIOSurface(surface: IOSurface): CIImage;

	/**
	 * @since 5.0
	 */
	static imageWithIOSurfaceOptions(surface: IOSurface, options: NSDictionary<string, any> | null): CIImage;

	/**
	 * @since 9.0
	 */
	static imageWithImageProviderSizeFormatColorSpaceOptions(provider: any, width: number, height: number, format: number, colorSpace: any | null, options: NSDictionary<string, any> | null): CIImage;

	/**
	 * @since 9.0
	 */
	static imageWithMTLTextureOptions(texture: MTLTexture, options: NSDictionary<string, any> | null): CIImage | null;

	/**
	 * @since 12.0
	 */
	static imageWithPortaitEffectsMatte(matte: AVPortraitEffectsMatte): CIImage;

	/**
	 * @since 12.0
	 */
	static imageWithPortaitEffectsMatteOptions(matte: AVPortraitEffectsMatte, options: NSDictionary<string, any> | null): CIImage;

	/**
	 * @since 13.0
	 */
	static imageWithSemanticSegmentationMatte(matte: AVSemanticSegmentationMatte): CIImage;

	/**
	 * @since 13.0
	 */
	static imageWithSemanticSegmentationMatteOptions(matte: AVSemanticSegmentationMatte, options: NSDictionary<string, any> | null): CIImage;

	/**
	 * @since 6.0
	 * @deprecated 12.0
	 */
	static imageWithTextureSizeFlippedColorSpace(name: number, size: CGSize, flipped: boolean, colorSpace: any | null): CIImage;

	/**
	 * @since 10.0
	 */
	readonly CGImage: any | null;

	/**
	 * @since 9.0
	 */
	readonly colorSpace: any | null;

	/**
	 * @since 26.0
	 */
	readonly contentAverageLightLevel: number;

	/**
	 * @since 18.0
	 */
	readonly contentHeadroom: number;

	/**
	 * @since 11.0
	 */
	readonly depthData: AVDepthData | null;

	readonly extent: CGRect;

	/**
	 * @since 18.0
	 */
	readonly metalTexture: MTLTexture | null;

	readonly opaque: boolean;

	/**
	 * @since 10.0
	 */
	readonly pixelBuffer: any | null;

	/**
	 * @since 12.0
	 */
	readonly portraitEffectsMatte: AVPortraitEffectsMatte | null;

	/**
	 * @since 5.0
	 */
	readonly properties: NSDictionary<string, any>;

	/**
	 * @since 13.0
	 */
	readonly semanticSegmentationMatte: AVSemanticSegmentationMatte | null;

	/**
	 * @since 9.0
	 */
	readonly url: NSURL | null;

	/**
	 * @since 13.0
	 */
	static readonly blackImage: CIImage;

	/**
	 * @since 13.0
	 */
	static readonly blueImage: CIImage;

	/**
	 * @since 13.0
	 */
	static readonly clearImage: CIImage;

	/**
	 * @since 13.0
	 */
	static readonly cyanImage: CIImage;

	/**
	 * @since 13.0
	 */
	static readonly grayImage: CIImage;

	/**
	 * @since 13.0
	 */
	static readonly greenImage: CIImage;

	/**
	 * @since 13.0
	 */
	static readonly magentaImage: CIImage;

	/**
	 * @since 13.0
	 */
	static readonly redImage: CIImage;

	/**
	 * @since 13.0
	 */
	static readonly whiteImage: CIImage;

	/**
	 * @since 13.0
	 */
	static readonly yellowImage: CIImage;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { bitmapData: NSData; bytesPerRow: number; size: CGSize; format: number; colorSpace: any | null; });

	constructor(o: { CGImage: any; });

	constructor(o: { CGImage: any; options: NSDictionary<string, any> | null; });

	/**
	 * @since 13.0
	 */
	constructor(o: { CGImageSource: any; index: number; options: NSDictionary<string, any> | null; });

	/**
	 * @since 9.0
	 */
	constructor(o: { CVImageBuffer: any; });

	/**
	 * @since 9.0
	 */
	constructor(o: { CVImageBuffer: any; options: NSDictionary<string, any> | null; });

	/**
	 * @since 5.0
	 */
	constructor(o: { CVPixelBuffer: any; });

	/**
	 * @since 5.0
	 */
	constructor(o: { CVPixelBuffer: any; options: NSDictionary<string, any> | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { color: CIColor; });

	constructor(o: { contentsOfURL: NSURL; });

	constructor(o: { contentsOfURL: NSURL; options: NSDictionary<string, any> | null; });

	constructor(o: { data: NSData; });

	constructor(o: { data: NSData; options: NSDictionary<string, any> | null; });

	/**
	 * @since 11.0
	 */
	constructor(o: { depthData: AVDepthData; });

	/**
	 * @since 11.0
	 */
	constructor(o: { depthData: AVDepthData; options: NSDictionary<string, any> | null; });

	/**
	 * @since 5.0
	 */
	constructor(o: { IOSurface: IOSurface; });

	/**
	 * @since 5.0
	 */
	constructor(o: { IOSurface: IOSurface; options: NSDictionary<string, any> | null; });

	/**
	 * @since 5.0
	 */
	constructor(o: { image: UIImage; });

	/**
	 * @since 5.0
	 */
	constructor(o: { image: UIImage; options: NSDictionary<string, any> | null; });

	/**
	 * @since 9.0
	 */
	constructor(o: { imageProvider: any; size: number; format: number; colorSpace: number; options: any | null; });

	/**
	 * @since 9.0
	 */
	constructor(o: { MTLTexture: MTLTexture; options: NSDictionary<string, any> | null; });

	/**
	 * @since 11.0
	 */
	constructor(o: { portaitEffectsMatte: AVPortraitEffectsMatte; });

	/**
	 * @since 12.0
	 */
	constructor(o: { portaitEffectsMatte: AVPortraitEffectsMatte; options: NSDictionary<string, any> | null; });

	/**
	 * @since 13.0
	 */
	constructor(o: { semanticSegmentationMatte: AVSemanticSegmentationMatte; });

	/**
	 * @since 13.0
	 */
	constructor(o: { semanticSegmentationMatte: AVSemanticSegmentationMatte; options: NSDictionary<string, any> | null; });

	/**
	 * @since 6.0
	 * @deprecated 12.0
	 */
	constructor(o: { texture: number; size: CGSize; flipped: boolean; colorSpace: any | null; });

	constructor(args: interop.Args<{}, CIImage.Initializers>);

	/**
	 * @since 5.0
	 */
	autoAdjustmentFilters(): NSArray<CIFilter>;

	/**
	 * @since 5.0
	 */
	autoAdjustmentFiltersWithOptions(options: NSDictionary<string, any> | null): NSArray<CIFilter>;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 11.0
	 */
	imageByApplyingCGOrientation(orientation: CGImagePropertyOrientation): CIImage;

	/**
	 * @since 11.0
	 */
	imageByApplyingFilter(filterName: string): CIImage;

	/**
	 * @since 8.0
	 */
	imageByApplyingFilterWithInputParameters(filterName: string, params: NSDictionary<string, any> | null): CIImage;

	/**
	 * @since 18.0
	 */
	imageByApplyingGainMap(gainmap: CIImage): CIImage;

	/**
	 * @since 18.0
	 */
	imageByApplyingGainMapHeadroom(gainmap: CIImage, headroom: number): CIImage;

	/**
	 * @since 10.0
	 */
	imageByApplyingGaussianBlurWithSigma(sigma: number): CIImage;

	/**
	 * @since 8.0
	 */
	imageByApplyingOrientation(orientation: number): CIImage;

	imageByApplyingTransform(matrix: CGAffineTransform): CIImage;

	/**
	 * @since 10.0
	 */
	imageByApplyingTransformHighQualityDownsample(matrix: CGAffineTransform, highQualityDownsample: boolean): CIImage;

	/**
	 * @since 8.0
	 */
	imageByClampingToExtent(): CIImage;

	/**
	 * @since 10.0
	 */
	imageByClampingToRect(rect: CGRect): CIImage;

	/**
	 * @since 10.0
	 */
	imageByColorMatchingColorSpaceToWorkingSpace(colorSpace: any): CIImage | null;

	/**
	 * @since 10.0
	 */
	imageByColorMatchingWorkingSpaceToColorSpace(colorSpace: any): CIImage | null;

	/**
	 * @since 8.0
	 */
	imageByCompositingOverImage(dest: CIImage): CIImage;

	/**
	 * @since 16.0
	 */
	imageByConvertingLabToWorkingSpace(): CIImage;

	/**
	 * @since 16.0
	 */
	imageByConvertingWorkingSpaceToLab(): CIImage;

	imageByCroppingToRect(rect: CGRect): CIImage;

	/**
	 * @since 12.0
	 */
	imageByInsertingIntermediate(cache: boolean): CIImage;

	/**
	 * @since 26.0
	 */
	imageByInsertingTiledIntermediate(): CIImage;

	/**
	 * @since 10.0
	 */
	imageByPremultiplyingAlpha(): CIImage;

	/**
	 * @since 11.0
	 */
	imageBySamplingLinear(): CIImage;

	/**
	 * @since 11.0
	 */
	imageBySamplingNearest(): CIImage;

	/**
	 * @since 10.0
	 */
	imageBySettingAlphaOneInExtent(extent: CGRect): CIImage;

	/**
	 * @since 26.0
	 */
	imageBySettingContentAverageLightLevel(average: number): CIImage;

	/**
	 * @since 26.0
	 */
	imageBySettingContentHeadroom(headroom: number): CIImage;

	/**
	 * @since 10.0
	 */
	imageBySettingProperties(properties: NSDictionary<any, any>): CIImage;

	/**
	 * @since 10.0
	 */
	imageByUnpremultiplyingAlpha(): CIImage;

	/**
	 * @since 11.0
	 */
	imageTransformForCGOrientation(orientation: CGImagePropertyOrientation): CGAffineTransform;

	/**
	 * @since 8.0
	 */
	imageTransformForOrientation(orientation: number): CGAffineTransform;

	initWithBitmapDataBytesPerRowSizeFormatColorSpace(data: NSData, bytesPerRow: number, size: CGSize, format: number, colorSpace: any | null): this;

	initWithCGImage(image: any): this;

	initWithCGImageOptions(image: any, options: NSDictionary<string, any> | null): this;

	/**
	 * @since 13.0
	 */
	initWithCGImageSourceIndexOptions(source: any, index: number, dict: NSDictionary<string, any> | null): this;

	/**
	 * @since 9.0
	 */
	initWithCVImageBuffer(imageBuffer: any): this;

	/**
	 * @since 9.0
	 */
	initWithCVImageBufferOptions(imageBuffer: any, options: NSDictionary<string, any> | null): this;

	/**
	 * @since 5.0
	 */
	initWithCVPixelBuffer(pixelBuffer: any): this;

	/**
	 * @since 5.0
	 */
	initWithCVPixelBufferOptions(pixelBuffer: any, options: NSDictionary<string, any> | null): this;

	initWithCoder(coder: NSCoder): this;

	initWithColor(color: CIColor): this;

	initWithContentsOfURL(url: NSURL): this;

	initWithContentsOfURLOptions(url: NSURL, options: NSDictionary<string, any> | null): this;

	initWithData(data: NSData): this;

	initWithDataOptions(data: NSData, options: NSDictionary<string, any> | null): this;

	/**
	 * @since 11.0
	 */
	initWithDepthData(data: AVDepthData): this;

	/**
	 * @since 11.0
	 */
	initWithDepthDataOptions(data: AVDepthData, options: NSDictionary<string, any> | null): this;

	/**
	 * @since 5.0
	 */
	initWithIOSurface(surface: IOSurface): this;

	/**
	 * @since 5.0
	 */
	initWithIOSurfaceOptions(surface: IOSurface, options: NSDictionary<string, any> | null): this;

	/**
	 * @since 9.0
	 */
	initWithImageProviderSizeFormatColorSpaceOptions(provider: any, width: number, height: number, format: number, colorSpace: any | null, options: NSDictionary<string, any> | null): this;

	/**
	 * @since 9.0
	 */
	initWithMTLTextureOptions(texture: MTLTexture, options: NSDictionary<string, any> | null): this;

	/**
	 * @since 11.0
	 */
	initWithPortaitEffectsMatte(matte: AVPortraitEffectsMatte): this;

	/**
	 * @since 12.0
	 */
	initWithPortaitEffectsMatteOptions(matte: AVPortraitEffectsMatte, options: NSDictionary<string, any> | null): this;

	/**
	 * @since 13.0
	 */
	initWithSemanticSegmentationMatte(matte: AVSemanticSegmentationMatte): this;

	/**
	 * @since 13.0
	 */
	initWithSemanticSegmentationMatteOptions(matte: AVSemanticSegmentationMatte, options: NSDictionary<string, any> | null): this;

	/**
	 * @since 6.0
	 * @deprecated 12.0
	 */
	initWithTextureSizeFlippedColorSpace(name: number, size: CGSize, flipped: boolean, colorSpace: any | null): this;

	/**
	 * @since 6.0
	 */
	regionOfInterestForImageInRect(image: CIImage, rect: CGRect): CGRect;
}

export namespace CIImage {
	/** The initializer token objects CIImage answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bitmapData: NSData; bytesPerRow: number; size: CGSize; format: number; colorSpace: any | null; } | { CGImage: any; } | { CGImage: any; options: NSDictionary<string, any> | null; } | { CGImageSource: any; index: number; options: NSDictionary<string, any> | null; } | { CVImageBuffer: any; } | { CVImageBuffer: any; options: NSDictionary<string, any> | null; } | { CVPixelBuffer: any; } | { CVPixelBuffer: any; options: NSDictionary<string, any> | null; } | { coder: NSCoder; } | { color: CIColor; } | { contentsOfURL: NSURL; } | { contentsOfURL: NSURL; options: NSDictionary<string, any> | null; } | { data: NSData; } | { data: NSData; options: NSDictionary<string, any> | null; } | { depthData: AVDepthData; } | { depthData: AVDepthData; options: NSDictionary<string, any> | null; } | { IOSurface: IOSurface; } | { IOSurface: IOSurface; options: NSDictionary<string, any> | null; } | { image: UIImage; } | { image: UIImage; options: NSDictionary<string, any> | null; } | { imageProvider: any; size: number; format: number; colorSpace: number; options: any | null; } | { MTLTexture: MTLTexture; options: NSDictionary<string, any> | null; } | { portaitEffectsMatte: AVPortraitEffectsMatte; } | { portaitEffectsMatte: AVPortraitEffectsMatte; options: NSDictionary<string, any> | null; } | { semanticSegmentationMatte: AVSemanticSegmentationMatte; } | { semanticSegmentationMatte: AVSemanticSegmentationMatte; options: NSDictionary<string, any> | null; } | { texture: number; size: CGSize; flipped: boolean; colorSpace: any | null; };
}

/**
 * @since 9.0
 */
export class CIImageAccumulator extends NSObject {

	static imageAccumulatorWithExtentFormat(extent: CGRect, format: number): CIImageAccumulator;

	/**
	 * @since 9.0
	 */
	static imageAccumulatorWithExtentFormatColorSpace(extent: CGRect, format: number, colorSpace: any): CIImageAccumulator;

	readonly extent: CGRect;

	readonly format: number;

	constructor(); // inherited from NSObject

	constructor(o: { extent: CGRect; format: number; });

	/**
	 * @since 9.0
	 */
	constructor(o: { extent: CGRect; format: number; colorSpace: any; });

	constructor(args: interop.Args<{}, CIImageAccumulator.Initializers>);

	clear(): void;

	image(): CIImage;

	initWithExtentFormat(extent: CGRect, format: number): this;

	/**
	 * @since 9.0
	 */
	initWithExtentFormatColorSpace(extent: CGRect, format: number, colorSpace: any): this;

	setImage(image: CIImage): void;

	setImageDirtyRect(image: CIImage, dirtyRect: CGRect): void;
}

export namespace CIImageAccumulator {
	/** The initializer token objects CIImageAccumulator answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { extent: CGRect; format: number; } | { extent: CGRect; format: number; colorSpace: any; };
}

/**
 * @since 10.0
 */
export interface CIImageProcessorInput {

	baseAddress: interop.Pointer | interop.Reference<any> | null;

	bytesPerRow: number;

	/**
	 * @since 16.0
	 */
	digest: number;

	format: number;

	metalTexture: MTLTexture | null;

	pixelBuffer: any | null;

	region: CGRect;

	/**
	 * @since 17.0
	 */
	roiTileCount: number;

	/**
	 * @since 17.0
	 */
	roiTileIndex: number;

	surface: IOSurface;
}
export var CIImageProcessorInput: {

	prototype: CIImageProcessorInput;
};

/**
 * @since 10.0
 */
export class CIImageProcessorKernel extends NSObject {

	static applyWithExtentInputsArgumentsError(extent: CGRect, inputs: NSArray<CIImage> | CIImage[] | null, _arguments: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): CIImage | null;

	/**
	 * @since 26.0
	 */
	static applyWithExtentsInputsArgumentsError(extents: NSArray<CIVector> | CIVector[], inputs: NSArray<CIImage> | CIImage[] | null, _arguments: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): NSArray<CIImage> | null;

	/**
	 * @since 27.0
	 */
	static applyWithTiledExtentInputsArgumentsError(tileExtents: NSArray<CIVector> | CIVector[], inputs: NSArray<CIImage> | CIImage[] | null, args: NSDictionary<string, any> | null, error?: interop.Reference<NSError>): CIImage | null;

	static formatForInputAtIndex(inputIndex: number): number;

	/**
	 * @since 26.0
	 */
	static outputFormatAtIndexArguments(outputIndex: number, _arguments: NSDictionary<string, any> | null): number;

	static processWithInputsArgumentsOutputError(inputs: NSArray<CIImageProcessorInput> | CIImageProcessorInput[] | null, _arguments: NSDictionary<string, any> | null, output: CIImageProcessorOutput, error?: interop.Reference<NSError>): boolean;

	/**
	 * @since 26.0
	 */
	static processWithInputsArgumentsOutputsError(inputs: NSArray<CIImageProcessorInput> | CIImageProcessorInput[] | null, _arguments: NSDictionary<string, any> | null, outputs: NSArray<CIImageProcessorOutput> | CIImageProcessorOutput[], error?: interop.Reference<NSError>): boolean;

	static roiForInputArgumentsOutputRect(inputIndex: number, _arguments: NSDictionary<string, any> | null, outputRect: CGRect): CGRect;

	/**
	 * @since 17.0
	 */
	static roiTileArrayForInputArgumentsOutputRect(inputIndex: number, _arguments: NSDictionary<string, any> | null, outputRect: CGRect): NSArray<CIVector>;

	static readonly outputFormat: number;

	/**
	 * @since 11.0
	 */
	static readonly outputIsOpaque: boolean;

	static readonly synchronizeInputs: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CIImageProcessorKernel.Initializers>);
}

export namespace CIImageProcessorKernel {
	/** The initializer token objects CIImageProcessorKernel answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 10.0
 */
export interface CIImageProcessorOutput {

	baseAddress: interop.Pointer | interop.Reference<any> | null;

	bytesPerRow: number;

	/**
	 * @since 16.0
	 */
	digest: number;

	format: number;

	metalCommandBuffer: MTLCommandBuffer | null;

	metalTexture: MTLTexture | null;

	pixelBuffer: any | null;

	region: CGRect;

	surface: IOSurface;

	/**
	 * @since 27.0
	 */
	temporaryPixelBufferWithIdentifierFormatWidthHeightAttributes(identifier: string, format: number, width: number, height: number, attributes: NSDictionary<any, any> | null): any | null;

	/**
	 * @since 27.0
	 */
	temporarySurfaceWithIdentifierFormatWidthHeight(identifier: string, format: number, width: number, height: number): IOSurface | null;
}
export var CIImageProcessorOutput: {

	prototype: CIImageProcessorOutput;
};

export interface CIKMeans extends CIAreaReductionFilter {

	count: number;

	inputMeans: CIImage | null;

	passes: number;

	perceptual: boolean;
}
export var CIKMeans: {

	prototype: CIKMeans;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIKaleidoscope extends CIFilterProtocol {

	angle: number;

	center: CGPoint;

	count: number;

	inputImage: CIImage | null;
}
export var CIKaleidoscope: {

	prototype: CIKaleidoscope;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 8.0
 */
export class CIKernel extends NSObject {

	/**
	 * @since 14.0
	 */
	static kernelNamesFromMetalLibraryData(data: NSData): NSArray<string>;

	/**
	 * @since 11.0
	 */
	static kernelWithFunctionNameFromMetalLibraryDataError(name: string, data: NSData, error?: interop.Reference<NSError>): CIKernel;

	/**
	 * @since 11.0
	 */
	static kernelWithFunctionNameFromMetalLibraryDataOutputPixelFormatError(name: string, data: NSData, format: number, error?: interop.Reference<NSError>): CIKernel;

	/**
	 * @since 8.0
	 * @deprecated 12.0
	 */
	static kernelWithString(string: string): CIKernel;

	/**
	 * @since 15.0
	 */
	static kernelsWithMetalStringError(source: string, error?: interop.Reference<NSError>): NSArray<CIKernel> | null;

	/**
	 * @since 8.0
	 * @deprecated 12.0
	 */
	static kernelsWithString(string: string): NSArray<CIKernel> | null;

	/**
	 * @since 8.0
	 */
	readonly name: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CIKernel.Initializers>);

	/**
	 * @since 8.0
	 */
	applyWithExtentRoiCallbackArguments(extent: CGRect, callback: (p1: number, p2: CGRect) => CGRect, args: NSArray<any> | any[] | null): CIImage | null;

	/**
	 * @since 9.0
	 */
	setROISelector(method: string): void;
}

export namespace CIKernel {
	/** The initializer token objects CIKernel answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface CIKeystoneCorrectionCombined extends CIFourCoordinateGeometryFilter {

	focalLength: number;
}
export var CIKeystoneCorrectionCombined: {

	prototype: CIKeystoneCorrectionCombined;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIKeystoneCorrectionHorizontal extends CIFourCoordinateGeometryFilter {

	focalLength: number;
}
export var CIKeystoneCorrectionHorizontal: {

	prototype: CIKeystoneCorrectionHorizontal;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIKeystoneCorrectionVertical extends CIFourCoordinateGeometryFilter {

	focalLength: number;
}
export var CIKeystoneCorrectionVertical: {

	prototype: CIKeystoneCorrectionVertical;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CILabDeltaE extends CIFilterProtocol {

	image2: CIImage | null;

	inputImage: CIImage | null;
}
export var CILabDeltaE: {

	prototype: CILabDeltaE;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CILanczosScaleTransform extends CIFilterProtocol {

	aspectRatio: number;

	inputImage: CIImage | null;

	scale: number;
}
export var CILanczosScaleTransform: {

	prototype: CILanczosScaleTransform;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CILenticularHaloGenerator extends CIFilterProtocol {

	center: CGPoint;

	color: CIColor;

	haloOverlap: number;

	haloRadius: number;

	haloWidth: number;

	striationContrast: number;

	striationStrength: number;

	time: number;
}
export var CILenticularHaloGenerator: {

	prototype: CILenticularHaloGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CILightTunnel extends CIFilterProtocol {

	center: CGPoint;

	inputImage: CIImage | null;

	radius: number;

	rotation: number;
}
export var CILightTunnel: {

	prototype: CILightTunnel;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CILineOverlay extends CIFilterProtocol {

	NRNoiseLevel: number;

	NRSharpness: number;

	contrast: number;

	edgeIntensity: number;

	inputImage: CIImage | null;

	threshold: number;
}
export var CILineOverlay: {

	prototype: CILineOverlay;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CILineScreen extends CIFilterProtocol {

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	sharpness: number;

	width: number;
}
export var CILineScreen: {

	prototype: CILineScreen;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CILinearGradient extends CIFilterProtocol {

	color0: CIColor;

	color1: CIColor;

	point0: CGPoint;

	point1: CGPoint;
}
export var CILinearGradient: {

	prototype: CILinearGradient;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CILinearToSRGBToneCurve extends CIFilterProtocol {

	inputImage: CIImage | null;
}
export var CILinearToSRGBToneCurve: {

	prototype: CILinearToSRGBToneCurve;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIMaskToAlpha extends CIFilterProtocol {

	inputImage: CIImage | null;
}
export var CIMaskToAlpha: {

	prototype: CIMaskToAlpha;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIMaskedVariableBlur extends CIFilterProtocol {

	inputImage: CIImage | null;

	mask: CIImage | null;

	radius: number;
}
export var CIMaskedVariableBlur: {

	prototype: CIMaskedVariableBlur;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIMaximumComponent extends CIFilterProtocol {

	inputImage: CIImage | null;
}
export var CIMaximumComponent: {

	prototype: CIMaximumComponent;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIMaximumScaleTransform extends CIFilterProtocol {

	aspectRatio: number;

	inputImage: CIImage | null;

	scale: number;
}
export var CIMaximumScaleTransform: {

	prototype: CIMaximumScaleTransform;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIMedian extends CIFilterProtocol {

	inputImage: CIImage | null;
}
export var CIMedian: {

	prototype: CIMedian;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIMeshGenerator extends CIFilterProtocol {

	color: CIColor;

	mesh: NSArray<any>;

	width: number;
}
export var CIMeshGenerator: {

	prototype: CIMeshGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIMinimumComponent extends CIFilterProtocol {

	inputImage: CIImage | null;
}
export var CIMinimumComponent: {

	prototype: CIMinimumComponent;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIMix extends CIFilterProtocol {

	amount: number;

	backgroundImage: CIImage | null;

	inputImage: CIImage | null;
}
export var CIMix: {

	prototype: CIMix;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIModTransition extends CITransitionFilter {

	angle: number;

	center: CGPoint;

	compression: number;

	radius: number;
}
export var CIModTransition: {

	prototype: CIModTransition;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIMorphologyGradient extends CIFilterProtocol {

	inputImage: CIImage | null;

	radius: number;
}
export var CIMorphologyGradient: {

	prototype: CIMorphologyGradient;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIMorphologyMaximum extends CIFilterProtocol {

	inputImage: CIImage | null;

	radius: number;
}
export var CIMorphologyMaximum: {

	prototype: CIMorphologyMaximum;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIMorphologyMinimum extends CIFilterProtocol {

	inputImage: CIImage | null;

	radius: number;
}
export var CIMorphologyMinimum: {

	prototype: CIMorphologyMinimum;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIMorphologyRectangleMaximum extends CIFilterProtocol {

	height: number;

	inputImage: CIImage | null;

	width: number;
}
export var CIMorphologyRectangleMaximum: {

	prototype: CIMorphologyRectangleMaximum;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIMorphologyRectangleMinimum extends CIFilterProtocol {

	height: number;

	inputImage: CIImage | null;

	width: number;
}
export var CIMorphologyRectangleMinimum: {

	prototype: CIMorphologyRectangleMinimum;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIMotionBlur extends CIFilterProtocol {

	angle: number;

	inputImage: CIImage | null;

	radius: number;
}
export var CIMotionBlur: {

	prototype: CIMotionBlur;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CINinePartStretched extends CIFilterProtocol {

	breakpoint0: CGPoint;

	breakpoint1: CGPoint;

	growAmount: CGPoint;

	inputImage: CIImage | null;
}
export var CINinePartStretched: {

	prototype: CINinePartStretched;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CINinePartTiled extends CIFilterProtocol {

	breakpoint0: CGPoint;

	breakpoint1: CGPoint;

	flipYTiles: boolean;

	growAmount: CGPoint;

	inputImage: CIImage | null;
}
export var CINinePartTiled: {

	prototype: CINinePartTiled;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CINoiseReduction extends CIFilterProtocol {

	inputImage: CIImage | null;

	noiseLevel: number;

	sharpness: number;
}
export var CINoiseReduction: {

	prototype: CINoiseReduction;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIOpTile extends CIFilterProtocol {

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	scale: number;

	width: number;
}
export var CIOpTile: {

	prototype: CIOpTile;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIPDF417BarcodeGenerator extends CIFilterProtocol {

	alwaysSpecifyCompaction: number;

	compactStyle: number;

	compactionMode: number;

	correctionLevel: number;

	dataColumns: number;

	maxHeight: number;

	maxWidth: number;

	message: NSData;

	minHeight: number;

	minWidth: number;

	preferredAspectRatio: number;

	rows: number;
}
export var CIPDF417BarcodeGenerator: {

	prototype: CIPDF417BarcodeGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 11.0
 */
export class CIPDF417CodeDescriptor extends CIBarcodeDescriptor {

	static descriptorWithPayloadIsCompactRowCountColumnCount(errorCorrectedPayload: NSData, isCompact: boolean, rowCount: number, columnCount: number): CIPDF417CodeDescriptor;

	readonly columnCount: number;

	readonly errorCorrectedPayload: NSData;

	readonly isCompact: boolean;

	readonly rowCount: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { payload: NSData; isCompact: boolean; rowCount: number; columnCount: number; });

	constructor(args: interop.Args<{}, CIPDF417CodeDescriptor.Initializers>);

	initWithPayloadIsCompactRowCountColumnCount(errorCorrectedPayload: NSData, isCompact: boolean, rowCount: number, columnCount: number): this;
}

export namespace CIPDF417CodeDescriptor {
	/** The initializer token objects CIPDF417CodeDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { payload: NSData; isCompact: boolean; rowCount: number; columnCount: number; };
}

export interface CIPageCurlTransition extends CITransitionFilter {

	angle: number;

	backsideImage: CIImage | null;

	extent: CGRect;

	radius: number;

	shadingImage: CIImage | null;
}
export var CIPageCurlTransition: {

	prototype: CIPageCurlTransition;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIPageCurlWithShadowTransition extends CITransitionFilter {

	angle: number;

	backsideImage: CIImage | null;

	extent: CGRect;

	radius: number;

	shadowAmount: number;

	shadowExtent: CGRect;

	shadowSize: number;
}
export var CIPageCurlWithShadowTransition: {

	prototype: CIPageCurlWithShadowTransition;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIPaletteCentroid extends CIFilterProtocol {

	inputImage: CIImage | null;

	paletteImage: CIImage | null;

	perceptual: boolean;
}
export var CIPaletteCentroid: {

	prototype: CIPaletteCentroid;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIPalettize extends CIFilterProtocol {

	inputImage: CIImage | null;

	paletteImage: CIImage | null;

	perceptual: boolean;
}
export var CIPalettize: {

	prototype: CIPalettize;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIParallelogramTile extends CIFilterProtocol {

	acuteAngle: number;

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	width: number;
}
export var CIParallelogramTile: {

	prototype: CIParallelogramTile;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIPersonSegmentation extends CIFilterProtocol {

	inputImage: CIImage | null;

	qualityLevel: number;
}
export var CIPersonSegmentation: {

	prototype: CIPersonSegmentation;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIPerspectiveCorrection extends CIFourCoordinateGeometryFilter {

	crop: boolean;
}
export var CIPerspectiveCorrection: {

	prototype: CIPerspectiveCorrection;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIPerspectiveRotate extends CIFilterProtocol {

	focalLength: number;

	inputImage: CIImage | null;

	pitch: number;

	roll: number;

	yaw: number;
}
export var CIPerspectiveRotate: {

	prototype: CIPerspectiveRotate;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIPerspectiveTile extends CIFilterProtocol {

	bottomLeft: CGPoint;

	bottomRight: CGPoint;

	inputImage: CIImage | null;

	topLeft: CGPoint;

	topRight: CGPoint;
}
export var CIPerspectiveTile: {

	prototype: CIPerspectiveTile;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIPerspectiveTransform extends CIFourCoordinateGeometryFilter {
}
export var CIPerspectiveTransform: {

	prototype: CIPerspectiveTransform;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIPerspectiveTransformWithExtent extends CIFourCoordinateGeometryFilter {

	extent: CGRect;
}
export var CIPerspectiveTransformWithExtent: {

	prototype: CIPerspectiveTransformWithExtent;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIPhotoEffect extends CIFilterProtocol {

	/**
	 * @since 17.0
	 */
	extrapolate: boolean;

	inputImage: CIImage | null;
}
export var CIPhotoEffect: {

	prototype: CIPhotoEffect;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIPinchDistortion extends CIFilterProtocol {

	center: CGPoint;

	inputImage: CIImage | null;

	radius: number;

	scale: number;
}
export var CIPinchDistortion: {

	prototype: CIPinchDistortion;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIPixellate extends CIFilterProtocol {

	center: CGPoint;

	inputImage: CIImage | null;

	scale: number;
}
export var CIPixellate: {

	prototype: CIPixellate;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIPointillize extends CIFilterProtocol {

	center: CGPoint;

	inputImage: CIImage | null;

	radius: number;
}
export var CIPointillize: {

	prototype: CIPointillize;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 11.0
 */
export class CIQRCodeDescriptor extends CIBarcodeDescriptor {

	static descriptorWithPayloadSymbolVersionMaskPatternErrorCorrectionLevel(errorCorrectedPayload: NSData, symbolVersion: number, maskPattern: number, errorCorrectionLevel: CIQRCodeErrorCorrectionLevel): CIQRCodeDescriptor;

	readonly errorCorrectedPayload: NSData;

	readonly errorCorrectionLevel: CIQRCodeErrorCorrectionLevel;

	readonly maskPattern: number;

	readonly symbolVersion: number;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { payload: NSData; symbolVersion: number; maskPattern: number; errorCorrectionLevel: CIQRCodeErrorCorrectionLevel; });

	constructor(args: interop.Args<{}, CIQRCodeDescriptor.Initializers>);

	initWithPayloadSymbolVersionMaskPatternErrorCorrectionLevel(errorCorrectedPayload: NSData, symbolVersion: number, maskPattern: number, errorCorrectionLevel: CIQRCodeErrorCorrectionLevel): this;
}

export namespace CIQRCodeDescriptor {
	/** The initializer token objects CIQRCodeDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { payload: NSData; symbolVersion: number; maskPattern: number; errorCorrectionLevel: CIQRCodeErrorCorrectionLevel; };
}

export const enum CIQRCodeErrorCorrectionLevel {

	L = 76,

	M = 77,

	Q = 81,

	H = 72
}

/**
 * @since 8.0
 */
export class CIQRCodeFeature extends CIFeature implements NSCopying, NSSecureCoding {

	readonly bottomLeft: CGPoint;

	readonly bottomRight: CGPoint;

	readonly messageString: string | null;

	/**
	 * @since 11.0
	 */
	readonly symbolDescriptor: CIQRCodeDescriptor | null;

	readonly topLeft: CGPoint;

	readonly topRight: CGPoint;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CIQRCodeFeature.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace CIQRCodeFeature {
	/** The initializer token objects CIQRCodeFeature answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface CIQRCodeGenerator extends CIFilterProtocol {

	correctionLevel: string;

	message: NSData;
}
export var CIQRCodeGenerator: {

	prototype: CIQRCodeGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

export var CIRAWDecoderVersion6: string;

export var CIRAWDecoderVersion6DNG: string;

export var CIRAWDecoderVersion7: string;

export var CIRAWDecoderVersion7DNG: string;

export var CIRAWDecoderVersion8: string;

export var CIRAWDecoderVersion8DNG: string;

/**
 * @since 27.0
 */
export var CIRAWDecoderVersion9: string;

/**
 * @since 27.0
 */
export var CIRAWDecoderVersion9DNG: string;

export var CIRAWDecoderVersionNone: string;

/**
 * @since 15.0
 */
export class CIRAWFilter extends CIFilter {

	/**
	 * @since 27.2
	 */
	static downloadAllResourcesWithTimeoutCompletionHandler(timeout: number, completionHandler: (p1: NSError | null) => void): NSProgress;

	static filterWithCVPixelBufferProperties(buffer: any, properties: NSDictionary<any, any>): CIRAWFilter;

	static filterWithImageDataIdentifierHint(data: NSData, identifierHint: string | null): CIRAWFilter;

	static filterWithImageURL(url: NSURL): CIRAWFilter;

	/**
	 * @since 27.0
	 */
	static supportedCameraModelsWithVersion(version: string): NSArray<string>;

	baselineExposure: number;

	boostAmount: number;

	boostShadowAmount: number;

	colorNoiseReductionAmount: number;

	readonly colorNoiseReductionSupported: boolean;

	contrastAmount: number;

	readonly contrastSupported: boolean;

	decoderVersion: string;

	despeckleAmount: number;

	readonly despeckleSupported: boolean;

	detailAmount: number;

	readonly detailSupported: boolean;

	draftModeEnabled: boolean;

	exposure: number;

	extendedDynamicRangeAmount: number;

	gamutMappingEnabled: boolean;

	/**
	 * @since 26.0
	 */
	highlightRecoveryEnabled: boolean;

	/**
	 * @since 26.0
	 */
	readonly highlightRecoverySupported: boolean;

	lensCorrectionEnabled: boolean;

	readonly lensCorrectionSupported: boolean;

	linearSpaceFilter: CIFilter | null;

	localToneMapAmount: number;

	readonly localToneMapSupported: boolean;

	luminanceNoiseReductionAmount: number;

	readonly luminanceNoiseReductionSupported: boolean;

	moireReductionAmount: number;

	readonly moireReductionSupported: boolean;

	readonly nativeSize: CGSize;

	neutralChromaticity: CGPoint;

	neutralLocation: CGPoint;

	neutralTemperature: number;

	neutralTint: number;

	orientation: CGImagePropertyOrientation;

	readonly portraitEffectsMatte: CIImage | null;

	readonly previewImage: CIImage | null;

	readonly properties: NSDictionary<any, any>;

	scaleFactor: number;

	readonly semanticSegmentationGlassesMatte: CIImage | null;

	readonly semanticSegmentationHairMatte: CIImage | null;

	readonly semanticSegmentationSkinMatte: CIImage | null;

	readonly semanticSegmentationSkyMatte: CIImage | null;

	readonly semanticSegmentationTeethMatte: CIImage | null;

	shadowBias: number;

	sharpnessAmount: number;

	readonly sharpnessSupported: boolean;

	readonly supportedDecoderVersions: NSArray<string>;

	static readonly supportedCameraModels: NSArray<string>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, CIRAWFilter.Initializers>);

	/**
	 * @since 27.0
	 */
	downloadResourcesWithTimeoutCompletionHandler(timeout: number, completionHandler: (p1: NSError | null) => void): NSProgress;
}

export namespace CIRAWFilter {
	/** The initializer token objects CIRAWFilter answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

export interface CIRadialGradient extends CIFilterProtocol {

	center: CGPoint;

	color0: CIColor;

	color1: CIColor;

	radius0: number;

	radius1: number;
}
export var CIRadialGradient: {

	prototype: CIRadialGradient;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIRandomGenerator extends CIFilterProtocol {
}
export var CIRandomGenerator: {

	prototype: CIRandomGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 8.0
 */
export class CIRectangleFeature extends CIFeature {

	readonly bottomLeft: CGPoint;

	readonly bottomRight: CGPoint;

	readonly topLeft: CGPoint;

	readonly topRight: CGPoint;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CIRectangleFeature.Initializers>);
}

export namespace CIRectangleFeature {
	/** The initializer token objects CIRectangleFeature answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class CIRenderDestination extends NSObject {

	alphaMode: CIRenderDestinationAlphaMode;

	blendKernel: CIBlendKernel | null;

	blendsInDestinationColorSpace: boolean;

	/**
	 * @since 26.0
	 */
	captureTraceURL: NSURL | null;

	clamped: boolean;

	colorSpace: any | null;

	dithered: boolean;

	flipped: boolean;

	readonly height: number;

	readonly width: number;

	constructor(); // inherited from NSObject

	constructor(o: { bitmapData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; width: number; height: number; bytesPerRow: number; format: number; });

	constructor(o: { GLTexture: number; target: number; width: number; height: number; });

	constructor(o: { IOSurface: IOSurface; });

	constructor(o: { MTLTexture: MTLTexture; commandBuffer: MTLCommandBuffer | null; });

	constructor(o: { pixelBuffer: any; });

	constructor(o: { width: number; height: number; pixelFormat: MTLPixelFormat; commandBuffer: MTLCommandBuffer | null; mtlTextureProvider: () => MTLTexture | null; });

	constructor(args: interop.Args<{}, CIRenderDestination.Initializers>);

	initWithBitmapDataWidthHeightBytesPerRowFormat(data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, width: number, height: number, bytesPerRow: number, format: number): this;

	initWithGLTextureTargetWidthHeight(texture: number, target: number, width: number, height: number): this;

	initWithIOSurface(surface: IOSurface): this;

	initWithMTLTextureCommandBuffer(texture: MTLTexture, commandBuffer: MTLCommandBuffer | null): this;

	initWithPixelBuffer(pixelBuffer: any): this;

	initWithWidthHeightPixelFormatCommandBufferMtlTextureProvider(width: number, height: number, pixelFormat: MTLPixelFormat, commandBuffer: MTLCommandBuffer | null, block: () => MTLTexture | null): this;
}

export namespace CIRenderDestination {
	/** The initializer token objects CIRenderDestination answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bitmapData: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView; width: number; height: number; bytesPerRow: number; format: number; } | { GLTexture: number; target: number; width: number; height: number; } | { IOSurface: IOSurface; } | { MTLTexture: MTLTexture; commandBuffer: MTLCommandBuffer | null; } | { pixelBuffer: any; } | { width: number; height: number; pixelFormat: MTLPixelFormat; commandBuffer: MTLCommandBuffer | null; mtlTextureProvider: () => MTLTexture | null; };
}

export const enum CIRenderDestinationAlphaMode {

	None = 0,

	Premultiplied = 1,

	Unpremultiplied = 2
}

/**
 * @since 11.0
 */
export class CIRenderInfo extends NSObject {

	/**
	 * @since 17.0
	 */
	readonly kernelCompileTime: number;

	readonly kernelExecutionTime: number;

	readonly passCount: number;

	readonly pixelsProcessed: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CIRenderInfo.Initializers>);
}

export namespace CIRenderInfo {
	/** The initializer token objects CIRenderInfo answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class CIRenderTask extends NSObject {

	/**
	 * @since 27.0
	 */
	readonly plannedPassCount: number;

	/**
	 * @since 27.0
	 */
	readonly plannedPeakMemory: number;

	/**
	 * @since 27.0
	 */
	readonly plannedPixelsOverdrawn: number;

	/**
	 * @since 27.0
	 */
	readonly plannedPixelsProcessed: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CIRenderTask.Initializers>);

	waitUntilCompletedAndReturnError(error?: interop.Reference<NSError>): CIRenderInfo | null;
}

export namespace CIRenderTask {
	/** The initializer token objects CIRenderTask answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface CIRippleTransition extends CITransitionFilter {

	center: CGPoint;

	extent: CGRect;

	scale: number;

	shadingImage: CIImage | null;

	width: number;
}
export var CIRippleTransition: {

	prototype: CIRippleTransition;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIRoundedQRCodeGenerator extends CIFilterProtocol {

	centerSpaceSize: number;

	color0: CIColor;

	color1: CIColor;

	correctionLevel: string;

	message: NSData;

	roundedData: boolean;

	roundedMarkers: number;

	scale: number;
}
export var CIRoundedQRCodeGenerator: {

	prototype: CIRoundedQRCodeGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIRoundedRectangleGenerator extends CIFilterProtocol {

	color: CIColor;

	extent: CGRect;

	radius: number;

	/**
	 * @since 26.0
	 */
	smoothness: number;
}
export var CIRoundedRectangleGenerator: {

	prototype: CIRoundedRectangleGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIRoundedRectangleStrokeGenerator extends CIFilterProtocol {

	color: CIColor;

	extent: CGRect;

	radius: number;

	/**
	 * @since 26.0
	 */
	smoothness: number;

	width: number;
}
export var CIRoundedRectangleStrokeGenerator: {

	prototype: CIRoundedRectangleStrokeGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIRowAverage extends CIAreaReductionFilter {
}
export var CIRowAverage: {

	prototype: CIRowAverage;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CISRGBToneCurveToLinear extends CIFilterProtocol {

	inputImage: CIImage | null;
}
export var CISRGBToneCurveToLinear: {

	prototype: CISRGBToneCurveToLinear;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CISaliencyMap extends CIFilterProtocol {

	inputImage: CIImage | null;
}
export var CISaliencyMap: {

	prototype: CISaliencyMap;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 9.0
 */
export class CISampler extends NSObject implements NSCopying {

	static samplerWithImage(im: CIImage): CISampler;

	static samplerWithImageKeysAndValues(im: CIImage, key0: any): CISampler;

	static samplerWithImageOptions(im: CIImage, dict: NSDictionary<any, any> | null): CISampler;

	readonly definition: CIFilterShape;

	readonly extent: CGRect;

	constructor(); // inherited from NSObject

	constructor(o: { image: CIImage; });

	constructor(o: { image: CIImage; options: NSDictionary<any, any> | null; });

	constructor(args: interop.Args<{}, CISampler.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithImage(im: CIImage): this;

	initWithImageOptions(im: CIImage, dict: NSDictionary<any, any> | null): this;
}

export namespace CISampler {
	/** The initializer token objects CISampler answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { image: CIImage; } | { image: CIImage; options: NSDictionary<any, any> | null; };
}

export interface CISepiaTone extends CIFilterProtocol {

	inputImage: CIImage | null;

	intensity: number;
}
export var CISepiaTone: {

	prototype: CISepiaTone;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIShadedMaterial extends CIFilterProtocol {

	inputImage: CIImage | null;

	scale: number;

	shadingImage: CIImage | null;
}
export var CIShadedMaterial: {

	prototype: CIShadedMaterial;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CISharpenLuminance extends CIFilterProtocol {

	inputImage: CIImage | null;

	radius: number;

	sharpness: number;
}
export var CISharpenLuminance: {

	prototype: CISharpenLuminance;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CISignedDistanceGradientFromRedMask extends CIFilterProtocol {

	inputImage: CIImage | null;

	maximumDistance: number;
}
export var CISignedDistanceGradientFromRedMask: {

	prototype: CISignedDistanceGradientFromRedMask;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CISixfoldReflectedTile extends CIFilterProtocol {

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	width: number;
}
export var CISixfoldReflectedTile: {

	prototype: CISixfoldReflectedTile;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CISixfoldRotatedTile extends CIFilterProtocol {

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	width: number;
}
export var CISixfoldRotatedTile: {

	prototype: CISixfoldRotatedTile;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CISmoothLinearGradient extends CIFilterProtocol {

	color0: CIColor;

	color1: CIColor;

	point0: CGPoint;

	point1: CGPoint;
}
export var CISmoothLinearGradient: {

	prototype: CISmoothLinearGradient;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CISobelGradients extends CIFilterProtocol {

	inputImage: CIImage | null;
}
export var CISobelGradients: {

	prototype: CISobelGradients;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CISpotColor extends CIFilterProtocol {

	centerColor1: CIColor;

	centerColor2: CIColor;

	centerColor3: CIColor;

	closeness1: number;

	closeness2: number;

	closeness3: number;

	contrast1: number;

	contrast2: number;

	contrast3: number;

	inputImage: CIImage | null;

	replacementColor1: CIColor;

	replacementColor2: CIColor;

	replacementColor3: CIColor;
}
export var CISpotColor: {

	prototype: CISpotColor;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CISpotLight extends CIFilterProtocol {

	brightness: number;

	color: CIColor;

	concentration: number;

	inputImage: CIImage | null;

	lightPointsAt: CIVector;

	lightPosition: CIVector;
}
export var CISpotLight: {

	prototype: CISpotLight;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIStarShineGenerator extends CIFilterProtocol {

	center: CGPoint;

	color: CIColor;

	crossAngle: number;

	crossOpacity: number;

	crossScale: number;

	crossWidth: number;

	epsilon: number;

	radius: number;
}
export var CIStarShineGenerator: {

	prototype: CIStarShineGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIStraighten extends CIFilterProtocol {

	angle: number;

	inputImage: CIImage | null;
}
export var CIStraighten: {

	prototype: CIStraighten;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIStretchCrop extends CIFilterProtocol {

	centerStretchAmount: number;

	cropAmount: number;

	inputImage: CIImage | null;

	size: CGPoint;
}
export var CIStretchCrop: {

	prototype: CIStretchCrop;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIStripesGenerator extends CIFilterProtocol {

	center: CGPoint;

	color0: CIColor;

	color1: CIColor;

	sharpness: number;

	width: number;
}
export var CIStripesGenerator: {

	prototype: CIStripesGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CISunbeamsGenerator extends CIFilterProtocol {

	center: CGPoint;

	color: CIColor;

	maxStriationRadius: number;

	striationContrast: number;

	striationStrength: number;

	sunRadius: number;

	time: number;
}
export var CISunbeamsGenerator: {

	prototype: CISunbeamsGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CISwipeTransition extends CITransitionFilter {

	angle: number;

	color: CIColor;

	extent: CGRect;

	opacity: number;

	width: number;
}
export var CISwipeTransition: {

	prototype: CISwipeTransition;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CISystemToneMap extends CIFilterProtocol {

	displayHeadroom: number;

	inputImage: CIImage | null;

	preferredDynamicRange: string | null;
}
export var CISystemToneMap: {

	prototype: CISystemToneMap;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CITemperatureAndTint extends CIFilterProtocol {

	inputImage: CIImage | null;

	neutral: CIVector;

	targetNeutral: CIVector;
}
export var CITemperatureAndTint: {

	prototype: CITemperatureAndTint;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 9.0
 */
export class CITextFeature extends CIFeature {

	readonly bottomLeft: CGPoint;

	readonly bottomRight: CGPoint;

	readonly subFeatures: NSArray<any> | null;

	readonly topLeft: CGPoint;

	readonly topRight: CGPoint;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CITextFeature.Initializers>);
}

export namespace CITextFeature {
	/** The initializer token objects CITextFeature answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface CITextImageGenerator extends CIFilterProtocol {

	fontName: string;

	fontSize: number;

	/**
	 * @since 16.0
	 */
	padding: number;

	scaleFactor: number;

	text: string;
}
export var CITextImageGenerator: {

	prototype: CITextImageGenerator;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIThermal extends CIFilterProtocol {

	inputImage: CIImage | null;
}
export var CIThermal: {

	prototype: CIThermal;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIToneCurve extends CIFilterProtocol {

	/**
	 * @since 26.0
	 */
	extrapolate: boolean;

	inputImage: CIImage | null;

	point0: CGPoint;

	point1: CGPoint;

	point2: CGPoint;

	point3: CGPoint;

	point4: CGPoint;
}
export var CIToneCurve: {

	prototype: CIToneCurve;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIToneMapHeadroom extends CIFilterProtocol {

	inputImage: CIImage | null;

	sourceHeadroom: number;

	targetHeadroom: number;
}
export var CIToneMapHeadroom: {

	prototype: CIToneMapHeadroom;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CITorusLensDistortion extends CIFilterProtocol {

	center: CGPoint;

	inputImage: CIImage | null;

	radius: number;

	refraction: number;

	width: number;
}
export var CITorusLensDistortion: {

	prototype: CITorusLensDistortion;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CITransitionFilter extends CIFilterProtocol {

	inputImage: CIImage | null;

	targetImage: CIImage | null;

	time: number;
}
export var CITransitionFilter: {

	prototype: CITransitionFilter;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CITriangleKaleidoscope extends CIFilterProtocol {

	decay: number;

	inputImage: CIImage | null;

	point: CGPoint;

	rotation: number;

	size: number;
}
export var CITriangleKaleidoscope: {

	prototype: CITriangleKaleidoscope;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CITriangleTile extends CIFilterProtocol {

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	width: number;
}
export var CITriangleTile: {

	prototype: CITriangleTile;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CITwelvefoldReflectedTile extends CIFilterProtocol {

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	width: number;
}
export var CITwelvefoldReflectedTile: {

	prototype: CITwelvefoldReflectedTile;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CITwirlDistortion extends CIFilterProtocol {

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	radius: number;
}
export var CITwirlDistortion: {

	prototype: CITwirlDistortion;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIUnsharpMask extends CIFilterProtocol {

	inputImage: CIImage | null;

	intensity: number;

	radius: number;
}
export var CIUnsharpMask: {

	prototype: CIUnsharpMask;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 5.0
 */
export class CIVector extends NSObject implements NSCopying, NSSecureCoding {

	/**
	 * @since 5.0
	 */
	static vectorWithCGAffineTransform(t: CGAffineTransform): CIVector;

	/**
	 * @since 5.0
	 */
	static vectorWithCGPoint(p: CGPoint): CIVector;

	/**
	 * @since 5.0
	 */
	static vectorWithCGRect(r: CGRect): CIVector;

	static vectorWithString(representation: string): CIVector;

	static vectorWithValuesCount(values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number): CIVector;

	static vectorWithX(x: number): CIVector;

	static vectorWithXY(x: number, y: number): CIVector;

	static vectorWithXYZ(x: number, y: number, z: number): CIVector;

	static vectorWithXYZW(x: number, y: number, z: number, w: number): CIVector;

	/**
	 * @since 5.0
	 */
	readonly CGAffineTransformValue: CGAffineTransform;

	/**
	 * @since 5.0
	 */
	readonly CGPointValue: CGPoint;

	/**
	 * @since 5.0
	 */
	readonly CGRectValue: CGRect;

	readonly W: number;

	readonly X: number;

	readonly Y: number;

	readonly Z: number;

	readonly count: number;

	readonly stringRepresentation: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(); // inherited from NSObject

	/**
	 * @since 5.0
	 */
	constructor(o: { CGAffineTransform: CGAffineTransform; });

	/**
	 * @since 5.0
	 */
	constructor(o: { CGPoint: CGPoint; });

	/**
	 * @since 5.0
	 */
	constructor(o: { CGRect: CGRect; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { string: string; });

	constructor(o: { values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView; count: number; });

	constructor(o: { x: number; });

	constructor(o: { x: number; y: number; });

	constructor(o: { x: number; y: number; z: number; });

	constructor(o: { x: number; y: number; z: number; w: number; });

	constructor(args: interop.Args<{}, CIVector.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 5.0
	 */
	initWithCGAffineTransform(t: CGAffineTransform): this;

	/**
	 * @since 5.0
	 */
	initWithCGPoint(p: CGPoint): this;

	/**
	 * @since 5.0
	 */
	initWithCGRect(r: CGRect): this;

	initWithCoder(coder: NSCoder): this;

	initWithString(representation: string): this;

	initWithValuesCount(values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView, count: number): this;

	initWithX(x: number): this;

	initWithXY(x: number, y: number): this;

	initWithXYZ(x: number, y: number, z: number): this;

	initWithXYZW(x: number, y: number, z: number, w: number): this;

	valueAtIndex(index: number): number;
}

export namespace CIVector {
	/** The initializer token objects CIVector answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { CGAffineTransform: CGAffineTransform; } | { CGPoint: CGPoint; } | { CGRect: CGRect; } | { coder: NSCoder; } | { string: string; } | { values: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView; count: number; } | { x: number; } | { x: number; y: number; } | { x: number; y: number; z: number; } | { x: number; y: number; z: number; w: number; };
}

export interface CIVibrance extends CIFilterProtocol {

	amount: number;

	inputImage: CIImage | null;
}
export var CIVibrance: {

	prototype: CIVibrance;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIVignette extends CIFilterProtocol {

	inputImage: CIImage | null;

	intensity: number;

	radius: number;
}
export var CIVignette: {

	prototype: CIVignette;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIVignetteEffect extends CIFilterProtocol {

	center: CGPoint;

	falloff: number;

	inputImage: CIImage | null;

	intensity: number;

	radius: number;
}
export var CIVignetteEffect: {

	prototype: CIVignetteEffect;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIVortexDistortion extends CIFilterProtocol {

	angle: number;

	center: CGPoint;

	inputImage: CIImage | null;

	radius: number;
}
export var CIVortexDistortion: {

	prototype: CIVortexDistortion;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 8.0
 */
export class CIWarpKernel extends CIKernel {

	/**
	 * @since 11.0
	 */
	static kernelWithFunctionNameFromMetalLibraryDataError(name: string, data: NSData, error?: interop.Reference<NSError>): CIWarpKernel; // inherited from CIKernel

	/**
	 * @since 11.0
	 */
	static kernelWithFunctionNameFromMetalLibraryDataOutputPixelFormatError(name: string, data: NSData, format: number, error?: interop.Reference<NSError>): CIWarpKernel; // inherited from CIKernel

	/**
	 * @since 8.0
	 * @deprecated 12.0
	 */
	static kernelWithString(string: string): CIWarpKernel; // inherited from CIKernel

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, CIWarpKernel.Initializers>);

	applyWithExtentRoiCallbackInputImageArguments(extent: CGRect, callback: (p1: number, p2: CGRect) => CGRect, image: CIImage, args: NSArray<any> | any[] | null): CIImage | null;
}

export namespace CIWarpKernel {
	/** The initializer token objects CIWarpKernel answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface CIWhitePointAdjust extends CIFilterProtocol {

	color: CIColor;

	inputImage: CIImage | null;
}
export var CIWhitePointAdjust: {

	prototype: CIWhitePointAdjust;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIXRay extends CIFilterProtocol {

	inputImage: CIImage | null;
}
export var CIXRay: {

	prototype: CIXRay;

	customAttributes?(): NSDictionary<string, any> | null;
};

export interface CIZoomBlur extends CIFilterProtocol {

	amount: number;

	center: CGPoint;

	inputImage: CIImage | null;
}
export var CIZoomBlur: {

	prototype: CIZoomBlur;

	customAttributes?(): NSDictionary<string, any> | null;
};

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIActiveKeys: string;

export var kCIAttributeClass: string;

export var kCIAttributeDefault: string;

/**
 * @since 9.0
 */
export var kCIAttributeDescription: string;

export var kCIAttributeDisplayName: string;

/**
 * @since 9.0
 */
export var kCIAttributeFilterAvailable_Mac: string;

/**
 * @since 9.0
 */
export var kCIAttributeFilterAvailable_iOS: string;

export var kCIAttributeFilterCategories: string;

export var kCIAttributeFilterDisplayName: string;

export var kCIAttributeFilterName: string;

export var kCIAttributeIdentity: string;

export var kCIAttributeMax: string;

export var kCIAttributeMin: string;

export var kCIAttributeName: string;

/**
 * @since 9.0
 */
export var kCIAttributeReferenceDocumentation: string;

export var kCIAttributeSliderMax: string;

export var kCIAttributeSliderMin: string;

export var kCIAttributeType: string;

export var kCIAttributeTypeAngle: string;

export var kCIAttributeTypeBoolean: string;

/**
 * @since 5.0
 */
export var kCIAttributeTypeColor: string;

/**
 * @since 5.0
 */
export var kCIAttributeTypeCount: string;

export var kCIAttributeTypeDistance: string;

/**
 * @since 9.0
 */
export var kCIAttributeTypeGradient: string;

/**
 * @since 5.0
 */
export var kCIAttributeTypeImage: string;

/**
 * @since 5.0
 */
export var kCIAttributeTypeInteger: string;

export var kCIAttributeTypeOffset: string;

/**
 * @since 9.0
 */
export var kCIAttributeTypeOpaqueColor: string;

export var kCIAttributeTypePosition: string;

export var kCIAttributeTypePosition3: string;

export var kCIAttributeTypeRectangle: string;

export var kCIAttributeTypeScalar: string;

export var kCIAttributeTypeTime: string;

/**
 * @since 5.0
 */
export var kCIAttributeTypeTransform: string;

export var kCICategoryBlur: string;

export var kCICategoryBuiltIn: string;

export var kCICategoryColorAdjustment: string;

export var kCICategoryColorEffect: string;

export var kCICategoryCompositeOperation: string;

export var kCICategoryDistortionEffect: string;

/**
 * @since 9.0
 */
export var kCICategoryFilterGenerator: string;

export var kCICategoryGenerator: string;

export var kCICategoryGeometryAdjustment: string;

export var kCICategoryGradient: string;

export var kCICategoryHalftoneEffect: string;

export var kCICategoryHighDynamicRange: string;

export var kCICategoryInterlaced: string;

export var kCICategoryNonSquarePixels: string;

/**
 * @since 5.0
 */
export var kCICategoryReduction: string;

export var kCICategorySharpen: string;

export var kCICategoryStillImage: string;

export var kCICategoryStylize: string;

export var kCICategoryTileEffect: string;

export var kCICategoryTransition: string;

export var kCICategoryVideo: string;

/**
 * @since 13.0
 */
export var kCIContextAllowLowPower: string;

/**
 * @since 26.0
 */
export var kCIContextCVMetalTextureCache: string;

/**
 * @since 10.0
 */
export var kCIContextCacheIntermediates: string;

/**
 * @since 9.0
 */
export var kCIContextHighQualityDownsample: string;

/**
 * @since 17.0
 */
export var kCIContextMemoryLimit: string;

/**
 * @since 12.0
 */
export var kCIContextName: string;

export var kCIContextOutputColorSpace: string;

/**
 * @since 7.0
 */
export var kCIContextOutputPremultiplied: string;

/**
 * @since 8.0
 */
export var kCIContextPriorityRequestLow: string;

export var kCIContextUseSoftwareRenderer: string;

export var kCIContextWorkingColorSpace: string;

/**
 * @since 8.0
 */
export var kCIContextWorkingFormat: string;

/**
 * @since 26.0
 */
export var kCIDynamicRangeConstrainedHigh: string;

/**
 * @since 26.0
 */
export var kCIDynamicRangeHigh: string;

/**
 * @since 26.0
 */
export var kCIDynamicRangeStandard: string;

/**
 * @since 9.0
 */
export var kCIFormatA16: number;

/**
 * @since 9.0
 */
export var kCIFormatA8: number;

/**
 * @since 9.0
 */
export var kCIFormatABGR8: number;

/**
 * @since 6.0
 */
export var kCIFormatARGB8: number;

/**
 * @since 9.0
 */
export var kCIFormatAf: number;

/**
 * @since 9.0
 */
export var kCIFormatAh: number;

export var kCIFormatBGRA8: number;

/**
 * @since 10.0
 */
export var kCIFormatL16: number;

/**
 * @since 10.0
 */
export var kCIFormatL8: number;

/**
 * @since 10.0
 */
export var kCIFormatLA16: number;

/**
 * @since 10.0
 */
export var kCIFormatLA8: number;

/**
 * @since 10.0
 */
export var kCIFormatLAf: number;

/**
 * @since 10.0
 */
export var kCIFormatLAh: number;

/**
 * @since 10.0
 */
export var kCIFormatLf: number;

/**
 * @since 10.0
 */
export var kCIFormatLh: number;

/**
 * @since 9.0
 */
export var kCIFormatR16: number;

/**
 * @since 9.0
 */
export var kCIFormatR8: number;

/**
 * @since 9.0
 */
export var kCIFormatRG16: number;

/**
 * @since 9.0
 */
export var kCIFormatRG8: number;

/**
 * @since 17.0
 */
export var kCIFormatRGB10: number;

/**
 * @since 10.0
 */
export var kCIFormatRGBA16: number;

export var kCIFormatRGBA8: number;

/**
 * @since 7.0
 */
export var kCIFormatRGBAf: number;

/**
 * @since 6.0
 */
export var kCIFormatRGBAh: number;

/**
 * @since 14.2
 */
export var kCIFormatRGBX16: number;

export var kCIFormatRGBX8: number;

/**
 * @since 17.0
 */
export var kCIFormatRGBXf: number;

/**
 * @since 17.0
 */
export var kCIFormatRGBXh: number;

/**
 * @since 9.0
 */
export var kCIFormatRGf: number;

/**
 * @since 9.0
 */
export var kCIFormatRGh: number;

/**
 * @since 9.0
 */
export var kCIFormatRf: number;

/**
 * @since 9.0
 */
export var kCIFormatRh: number;

/**
 * @since 26.0
 */
export var kCIImageApplyCleanAperture: string;

/**
 * @since 11.0
 */
export var kCIImageApplyOrientationProperty: string;

/**
 * @since 8.0
 */
export var kCIImageAutoAdjustCrop: string;

/**
 * @since 5.0
 */
export var kCIImageAutoAdjustEnhance: string;

/**
 * @since 5.0
 */
export var kCIImageAutoAdjustFeatures: string;

/**
 * @since 8.0
 */
export var kCIImageAutoAdjustLevel: string;

/**
 * @since 5.0
 */
export var kCIImageAutoAdjustRedEye: string;

/**
 * @since 11.0
 */
export var kCIImageAuxiliaryDepth: string;

/**
 * @since 11.0
 */
export var kCIImageAuxiliaryDisparity: string;

/**
 * @since 14.1
 */
export var kCIImageAuxiliaryHDRGainMap: string;

/**
 * @since 12.0
 */
export var kCIImageAuxiliaryPortraitEffectsMatte: string;

/**
 * @since 14.1
 */
export var kCIImageAuxiliarySemanticSegmentationGlassesMatte: string;

/**
 * @since 13.0
 */
export var kCIImageAuxiliarySemanticSegmentationHairMatte: string;

/**
 * @since 13.0
 */
export var kCIImageAuxiliarySemanticSegmentationSkinMatte: string;

/**
 * @since 14.3
 */
export var kCIImageAuxiliarySemanticSegmentationSkyMatte: string;

/**
 * @since 13.0
 */
export var kCIImageAuxiliarySemanticSegmentationTeethMatte: string;

export var kCIImageCacheImmediately: string;

export var kCIImageColorSpace: string;

/**
 * @since 26.0
 */
export var kCIImageContentAverageLightLevel: string;

/**
 * @since 18.0
 */
export var kCIImageContentHeadroom: string;

/**
 * @since 17.0
 */
export var kCIImageExpandToHDR: string;

/**
 * @since 11.0
 */
export var kCIImageNearestSampling: string;

/**
 * @since 5.0
 */
export var kCIImageProperties: string;

/**
 * @since 9.0
 */
export var kCIImageProviderTileSize: string;

/**
 * @since 9.0
 */
export var kCIImageProviderUserInfo: string;

/**
 * @since 11.0
 */
export var kCIImageRepresentationAVDepthData: string;

/**
 * @since 12.0
 */
export var kCIImageRepresentationAVPortraitEffectsMatte: string;

/**
 * @since 13.0
 */
export var kCIImageRepresentationAVSemanticSegmentationMattes: string;

/**
 * @since 11.0
 */
export var kCIImageRepresentationDepthImage: string;

/**
 * @since 11.0
 */
export var kCIImageRepresentationDisparityImage: string;

/**
 * @since 18.0
 */
export var kCIImageRepresentationHDRGainMapAsRGB: string;

/**
 * @since 14.1
 */
export var kCIImageRepresentationHDRGainMapImage: string;

/**
 * @since 18.0
 */
export var kCIImageRepresentationHDRImage: string;

/**
 * @since 12.0
 */
export var kCIImageRepresentationPortraitEffectsMatteImage: string;

/**
 * @since 14.1
 */
export var kCIImageRepresentationSemanticSegmentationGlassesMatteImage: string;

/**
 * @since 13.0
 */
export var kCIImageRepresentationSemanticSegmentationHairMatteImage: string;

/**
 * @since 13.0
 */
export var kCIImageRepresentationSemanticSegmentationSkinMatteImage: string;

/**
 * @since 14.3
 */
export var kCIImageRepresentationSemanticSegmentationSkyMatteImage: string;

/**
 * @since 13.0
 */
export var kCIImageRepresentationSemanticSegmentationTeethMatteImage: string;

/**
 * @since 27.0
 */
export var kCIImageSubsampleFactor: string;

/**
 * @since 14.1
 */
export var kCIImageToneMapHDRtoSDR: string;

/**
 * @since 27.0
 */
export var kCIImageTypeIdentifierHint: string;

/**
 * @since 27.0
 */
export var kCIImageUseHardwareAcceleration: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputAllowDraftModeKey: string;

/**
 * @since 12.0
 */
export var kCIInputAmountKey: string;

/**
 * @since 7.0
 */
export var kCIInputAngleKey: string;

/**
 * @since 7.0
 */
export var kCIInputAspectRatioKey: string;

/**
 * @since 5.0
 */
export var kCIInputBackgroundImageKey: string;

/**
 * @since 26.0
 */
export var kCIInputBacksideImageKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputBaselineExposureKey: string;

/**
 * @since 9.0
 */
export var kCIInputBiasKey: string;

/**
 * @since 26.0
 */
export var kCIInputBiasVectorKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputBoostKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputBoostShadowAmountKey: string;

/**
 * @since 7.0
 */
export var kCIInputBrightnessKey: string;

/**
 * @since 7.0
 */
export var kCIInputCenterKey: string;

/**
 * @since 26.0
 */
export var kCIInputColor0Key: string;

/**
 * @since 26.0
 */
export var kCIInputColor1Key: string;

/**
 * @since 7.0
 */
export var kCIInputColorKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputColorNoiseReductionAmountKey: string;

/**
 * @since 26.0
 */
export var kCIInputColorSpaceKey: string;

/**
 * @since 7.0
 */
export var kCIInputContrastKey: string;

/**
 * @since 26.0
 */
export var kCIInputCountKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputDecoderVersionKey: string;

/**
 * @since 11.0
 */
export var kCIInputDepthImageKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputDisableGamutMapKey: string;

/**
 * @since 11.0
 */
export var kCIInputDisparityImageKey: string;

/**
 * @since 7.0
 */
export var kCIInputEVKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputEnableChromaticNoiseTrackingKey: string;

/**
 * @since 12.0
 * @deprecated 100000
 */
export var kCIInputEnableEDRModeKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputEnableSharpeningKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputEnableVendorLensCorrectionKey: string;

/**
 * @since 7.0
 */
export var kCIInputExtentKey: string;

/**
 * @since 26.0
 */
export var kCIInputExtrapolateKey: string;

/**
 * @since 9.0
 */
export var kCIInputGradientImageKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputIgnoreImageOrientationKey: string;

/**
 * @since 5.0
 */
export var kCIInputImageKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputImageOrientationKey: string;

/**
 * @since 7.0
 */
export var kCIInputIntensityKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputLinearSpaceFilter: string;

/**
 * @since 14.3
 * @deprecated 100000
 */
export var kCIInputLocalToneMapAmountKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputLuminanceNoiseReductionAmountKey: string;

/**
 * @since 7.0
 */
export var kCIInputMaskImageKey: string;

/**
 * @since 12.0
 */
export var kCIInputMatteImageKey: string;

/**
 * @since 11.0
 * @deprecated 100000
 */
export var kCIInputMoireAmountKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputNeutralChromaticityXKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputNeutralChromaticityYKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputNeutralLocationKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputNeutralTemperatureKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputNeutralTintKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputNoiseReductionAmountKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputNoiseReductionContrastAmountKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputNoiseReductionDetailAmountKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputNoiseReductionSharpnessAmountKey: string;

/**
 * @since 26.0
 */
export var kCIInputPaletteImageKey: string;

/**
 * @since 26.0
 */
export var kCIInputPerceptualKey: string;

/**
 * @since 26.0
 */
export var kCIInputPoint0Key: string;

/**
 * @since 26.0
 */
export var kCIInputPoint1Key: string;

/**
 * @since 26.0
 */
export var kCIInputRadius0Key: string;

/**
 * @since 26.0
 */
export var kCIInputRadius1Key: string;

/**
 * @since 7.0
 */
export var kCIInputRadiusKey: string;

/**
 * @since 9.0
 */
export var kCIInputRefractionKey: string;

/**
 * @since 7.0
 */
export var kCIInputSaturationKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIInputScaleFactorKey: string;

/**
 * @since 7.0
 */
export var kCIInputScaleKey: string;

/**
 * @since 9.0
 */
export var kCIInputShadingImageKey: string;

/**
 * @since 7.0
 */
export var kCIInputSharpnessKey: string;

/**
 * @since 7.0
 */
export var kCIInputTargetImageKey: string;

/**
 * @since 26.0
 */
export var kCIInputThresholdKey: string;

/**
 * @since 7.0
 */
export var kCIInputTimeKey: string;

/**
 * @since 7.0
 */
export var kCIInputTransformKey: string;

/**
 * @since 6.0
 */
export var kCIInputVersionKey: string;

/**
 * @since 9.0
 */
export var kCIInputWeightsKey: string;

/**
 * @since 7.0
 */
export var kCIInputWidthKey: string;

/**
 * @since 5.0
 */
export var kCIOutputImageKey: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCIOutputNativeSizeKey: string;

/**
 * @since 15.0
 * @deprecated 100000
 */
export var kCIPropertiesKey: string;

/**
 * @since 9.0
 */
export var kCISamplerAffineMatrix: string;

/**
 * @since 9.0
 */
export var kCISamplerColorSpace: string;

/**
 * @since 9.0
 */
export var kCISamplerFilterLinear: string;

/**
 * @since 9.0
 */
export var kCISamplerFilterMode: string;

/**
 * @since 9.0
 */
export var kCISamplerFilterNearest: string;

/**
 * @since 9.0
 */
export var kCISamplerWrapBlack: string;

/**
 * @since 9.0
 */
export var kCISamplerWrapClamp: string;

/**
 * @since 9.0
 */
export var kCISamplerWrapMode: string;

/**
 * @since 10.0
 * @deprecated 100000
 */
export var kCISupportedDecoderVersionsKey: string;

/**
 * @since 9.0
 */
export var kCIUIParameterSet: string;

/**
 * @since 9.0
 */
export var kCIUISetAdvanced: string;

/**
 * @since 9.0
 */
export var kCIUISetBasic: string;

/**
 * @since 9.0
 */
export var kCIUISetDevelopment: string;

/**
 * @since 9.0
 */
export var kCIUISetIntermediate: string;
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";
import { CIBarcodeDescriptor } from "ns:native/ios/CoreImage";

export interface NSUserActivity {

	/**
	 * @since 11.3
	 */
	readonly detectedBarcodeDescriptor: CIBarcodeDescriptor | null;
}
}

declare module "ns:native/ios/ObjectiveC" {
import type * as interop from "ns:interop";
import { MTLCommandBuffer, MTLTexture } from "ns:native/ios/Metal";

export interface NSObject {

	provideImageDataBytesPerRowOriginSizeUserInfo(data: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView, rowbytes: number, originx: number, originy: number, width: number, height: number, info: any | null): void;

	/**
	 * @since 26.0
	 */
	provideImageToMTLTextureCommandBufferOriginxOriginyWidthHeightUserInfo(texture: MTLTexture, commandBuffer: MTLCommandBuffer, originx: number, originy: number, width: number, height: number, info: any | null): void;
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/CoreImage": typeof import("ns:native/ios/CoreImage");
	}
}

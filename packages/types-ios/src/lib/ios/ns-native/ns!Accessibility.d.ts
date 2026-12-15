/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!CoreGraphics.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/Accessibility" {
import type * as interop from "ns:interop";
import { CGPoint, CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { NSArray, NSAttributedString, NSCoder, NSCoding, NSCopying, NSError, NSLocale, NSSecureCoding, NSSet, NSUUID } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
export * from "ns:native/ios/CoreGraphics";
export * from "ns:native/ios/Foundation";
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
 * @since 17.0
 */
export function AXAnimatedImagesEnabled(): boolean;

/**
 * @since 17.0
 */
export var AXAnimatedImagesEnabledDidChangeNotification: string;

export function AXApplicationAccessibilityEnabled(): boolean;

export var AXApplicationAccessibilityEnabledDidChangeNotification: string;

/**
 * @since 18.0
 */
export function AXAssistiveAccessEnabled(): boolean;

/**
 * @since 15.2
 */
export class AXBrailleMap extends NSObject implements NSCopying, NSSecureCoding {

	readonly dimensions: CGSize;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AXBrailleMap.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	heightAtPoint(point: CGPoint): number;

	initWithCoder(coder: NSCoder): this;

	presentImage(image: any): void;

	setHeightAtPoint(status: number, point: CGPoint): void;
}

export namespace AXBrailleMap {
	/** The initializer token objects AXBrailleMap answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

export interface AXBrailleMapRenderer extends NSObjectProtocol {

	/**
	 * @since 15.2
	 */
	accessibilityBrailleMapRenderRegion?: CGRect;

	/**
	 * @since 15.2
	 */
	accessibilityBrailleMapRenderer?: (p1: AXBrailleMap) => void;
}
export var AXBrailleMapRenderer: {

	prototype: AXBrailleMapRenderer;
};

/**
 * @since 26.0
 */
export class AXBrailleTable extends NSObject implements NSCoding, NSCopying {

	static defaultTableForLocale(locale: NSLocale): AXBrailleTable | null;

	static languageAgnosticTables(): NSSet<AXBrailleTable>;

	static supportedLocales(): NSSet<NSLocale>;

	static tablesForLocale(locale: NSLocale): NSSet<AXBrailleTable>;

	readonly identifier: string;

	readonly isEightDot: boolean;

	readonly language: string;

	readonly locales: NSSet<NSLocale>;

	readonly localizedName: string;

	readonly localizedProviderName: string;

	readonly providerIdentifier: string;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { identifier: string; });

	constructor(args: interop.Args<{}, AXBrailleTable.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;

	initWithIdentifier(identifier: string): this;
}

export namespace AXBrailleTable {
	/** The initializer token objects AXBrailleTable answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; } | { identifier: string; };
}

/**
 * @since 26.0
 */
export class AXBrailleTranslationResult extends NSObject implements NSCoding, NSCopying {

	readonly locationMap: NSArray<number>;

	readonly resultString: string;

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AXBrailleTranslationResult.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace AXBrailleTranslationResult {
	/** The initializer token objects AXBrailleTranslationResult answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 26.0
 */
export class AXBrailleTranslator extends NSObject {

	constructor(o: { brailleTable: AXBrailleTable; });

	constructor(args: interop.Args<{}, AXBrailleTranslator.Initializers>);

	backTranslateBraille(braille: string): AXBrailleTranslationResult;

	initWithBrailleTable(brailleTable: AXBrailleTable): this;

	translatePrintText(printText: string): AXBrailleTranslationResult;
}

export namespace AXBrailleTranslator {
	/** The initializer token objects AXBrailleTranslator answers to, for [interop.initializer.args]. */
	type Initializers = { brailleTable: AXBrailleTable; };
}

/**
 * @since 15.0
 */
export class AXCategoricalDataAxisDescriptor extends NSObject implements AXDataAxisDescriptor {

	categoryOrder: NSArray<string>;

	attributedTitle: NSAttributedString; // inherited from AXDataAxisDescriptor

	title: string; // inherited from AXDataAxisDescriptor

	constructor(o: { attributedTitle: NSAttributedString; categoryOrder: NSArray<string> | string[]; });

	constructor(o: { title: string; categoryOrder: NSArray<string> | string[]; });

	constructor(args: interop.Args<{}, AXCategoricalDataAxisDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithAttributedTitleCategoryOrder(attributedTitle: NSAttributedString, categoryOrder: NSArray<string> | string[]): this;

	initWithTitleCategoryOrder(title: string, categoryOrder: NSArray<string> | string[]): this;
}

export namespace AXCategoricalDataAxisDescriptor {
	/** The initializer token objects AXCategoricalDataAxisDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { attributedTitle: NSAttributedString; categoryOrder: NSArray<string> | string[]; } | { title: string; categoryOrder: NSArray<string> | string[]; };
}

/**
 * @since 15.0
 */
export interface AXChart extends NSObjectProtocol {

	accessibilityChartDescriptor: AXChartDescriptor | null;
}
export var AXChart: {

	prototype: AXChart;
};

/**
 * @since 15.0
 */
export class AXChartDescriptor extends NSObject implements NSCopying {

	additionalAxes: NSArray<AXDataAxisDescriptor> | null;

	attributedTitle: NSAttributedString | null;

	contentDirection: AXChartDescriptorContentDirection;

	contentFrame: CGRect;

	series: NSArray<AXDataSeriesDescriptor>;

	summary: string | null;

	title: string | null;

	xAxis: AXDataAxisDescriptor;

	yAxis: AXNumericDataAxisDescriptor | null;

	constructor(o: { attributedTitle: NSAttributedString | null; summary: string | null; xAxisDescriptor: AXDataAxisDescriptor; yAxisDescriptor: AXNumericDataAxisDescriptor | null; additionalAxes: NSArray<AXDataAxisDescriptor> | AXDataAxisDescriptor[] | null; series: NSArray<AXDataSeriesDescriptor> | AXDataSeriesDescriptor[]; });

	constructor(o: { attributedTitle: NSAttributedString | null; summary: string | null; xAxisDescriptor: AXDataAxisDescriptor; yAxisDescriptor: AXNumericDataAxisDescriptor; series: NSArray<AXDataSeriesDescriptor> | AXDataSeriesDescriptor[]; });

	constructor(o: { title: string | null; summary: string | null; xAxisDescriptor: AXDataAxisDescriptor; yAxisDescriptor: AXNumericDataAxisDescriptor | null; additionalAxes: NSArray<AXDataAxisDescriptor> | AXDataAxisDescriptor[] | null; series: NSArray<AXDataSeriesDescriptor> | AXDataSeriesDescriptor[]; });

	constructor(o: { title: string | null; summary: string | null; xAxisDescriptor: AXDataAxisDescriptor; yAxisDescriptor: AXNumericDataAxisDescriptor | null; series: NSArray<AXDataSeriesDescriptor> | AXDataSeriesDescriptor[]; });

	constructor(args: interop.Args<{}, AXChartDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithAttributedTitleSummaryXAxisDescriptorYAxisDescriptorAdditionalAxesSeries(attributedTitle: NSAttributedString | null, summary: string | null, xAxis: AXDataAxisDescriptor, yAxis: AXNumericDataAxisDescriptor | null, additionalAxes: NSArray<AXDataAxisDescriptor> | AXDataAxisDescriptor[] | null, series: NSArray<AXDataSeriesDescriptor> | AXDataSeriesDescriptor[]): this;

	initWithAttributedTitleSummaryXAxisDescriptorYAxisDescriptorSeries(attributedTitle: NSAttributedString | null, summary: string | null, xAxis: AXDataAxisDescriptor, yAxis: AXNumericDataAxisDescriptor, series: NSArray<AXDataSeriesDescriptor> | AXDataSeriesDescriptor[]): this;

	initWithTitleSummaryXAxisDescriptorYAxisDescriptorAdditionalAxesSeries(title: string | null, summary: string | null, xAxis: AXDataAxisDescriptor, yAxis: AXNumericDataAxisDescriptor | null, additionalAxes: NSArray<AXDataAxisDescriptor> | AXDataAxisDescriptor[] | null, series: NSArray<AXDataSeriesDescriptor> | AXDataSeriesDescriptor[]): this;

	initWithTitleSummaryXAxisDescriptorYAxisDescriptorSeries(title: string | null, summary: string | null, xAxis: AXDataAxisDescriptor, yAxis: AXNumericDataAxisDescriptor | null, series: NSArray<AXDataSeriesDescriptor> | AXDataSeriesDescriptor[]): this;
}

export namespace AXChartDescriptor {
	/** The initializer token objects AXChartDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { attributedTitle: NSAttributedString | null; summary: string | null; xAxisDescriptor: AXDataAxisDescriptor; yAxisDescriptor: AXNumericDataAxisDescriptor | null; additionalAxes: NSArray<AXDataAxisDescriptor> | AXDataAxisDescriptor[] | null; series: NSArray<AXDataSeriesDescriptor> | AXDataSeriesDescriptor[]; } | { attributedTitle: NSAttributedString | null; summary: string | null; xAxisDescriptor: AXDataAxisDescriptor; yAxisDescriptor: AXNumericDataAxisDescriptor; series: NSArray<AXDataSeriesDescriptor> | AXDataSeriesDescriptor[]; } | { title: string | null; summary: string | null; xAxisDescriptor: AXDataAxisDescriptor; yAxisDescriptor: AXNumericDataAxisDescriptor | null; additionalAxes: NSArray<AXDataAxisDescriptor> | AXDataAxisDescriptor[] | null; series: NSArray<AXDataSeriesDescriptor> | AXDataSeriesDescriptor[]; } | { title: string | null; summary: string | null; xAxisDescriptor: AXDataAxisDescriptor; yAxisDescriptor: AXNumericDataAxisDescriptor | null; series: NSArray<AXDataSeriesDescriptor> | AXDataSeriesDescriptor[]; };
}

export const enum AXChartDescriptorContentDirection {

	ContentDirectionLeftToRight = 0,

	ContentDirectionRightToLeft = 1,

	ContentDirectionTopToBottom = 2,

	ContentDirectionBottomToTop = 3,

	ContentDirectionRadialClockwise = 4,

	ContentDirectionRadialCounterClockwise = 5
}

/**
 * @since 14.0
 */
export class AXCustomContent extends NSObject implements NSCopying, NSSecureCoding {

	static customContentWithAttributedLabelAttributedValue(label: NSAttributedString, value: NSAttributedString): AXCustomContent;

	static customContentWithLabelValue(label: string, value: string): AXCustomContent;

	readonly attributedLabel: NSAttributedString;

	readonly attributedValue: NSAttributedString;

	importance: AXCustomContentImportance;

	readonly label: string;

	readonly value: string;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AXCustomContent.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace AXCustomContent {
	/** The initializer token objects AXCustomContent answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 14.0
 */
export const enum AXCustomContentImportance {

	Default = 0,

	High = 1
}

/**
 * @since 14.0
 */
export interface AXCustomContentProvider extends NSObjectProtocol {

	accessibilityCustomContent: NSArray<AXCustomContent>;

	/**
	 * @since 17.0
	 */
	accessibilityCustomContentBlock?: () => NSArray<AXCustomContent> | null | null;
}
export var AXCustomContentProvider: {

	prototype: AXCustomContentProvider;
};

/**
 * @since 15.0
 */
export interface AXDataAxisDescriptor extends NSCopying {

	attributedTitle: NSAttributedString;

	title: string;
}
export var AXDataAxisDescriptor: {

	prototype: AXDataAxisDescriptor;
};

/**
 * @since 15.0
 */
export class AXDataPoint extends NSObject implements NSCopying {

	additionalValues: NSArray<AXDataPointValue>;

	attributedLabel: NSAttributedString | null;

	label: string | null;

	xValue: AXDataPointValue;

	yValue: AXDataPointValue | null;

	constructor(o: { x: AXDataPointValue; y: AXDataPointValue | null; });

	constructor(o: { x: AXDataPointValue; y: AXDataPointValue | null; additionalValues: NSArray<AXDataPointValue> | AXDataPointValue[] | null; });

	constructor(o: { x: AXDataPointValue; y: AXDataPointValue | null; additionalValues: NSArray<AXDataPointValue> | AXDataPointValue[] | null; label: string | null; });

	constructor(args: interop.Args<{}, AXDataPoint.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithXY(xValue: AXDataPointValue, yValue: AXDataPointValue | null): this;

	initWithXYAdditionalValues(xValue: AXDataPointValue, yValue: AXDataPointValue | null, additionalValues: NSArray<AXDataPointValue> | AXDataPointValue[] | null): this;

	initWithXYAdditionalValuesLabel(xValue: AXDataPointValue, yValue: AXDataPointValue | null, additionalValues: NSArray<AXDataPointValue> | AXDataPointValue[] | null, label: string | null): this;
}

export namespace AXDataPoint {
	/** The initializer token objects AXDataPoint answers to, for [interop.initializer.args]. */
	type Initializers = { x: AXDataPointValue; y: AXDataPointValue | null; } | { x: AXDataPointValue; y: AXDataPointValue | null; additionalValues: NSArray<AXDataPointValue> | AXDataPointValue[] | null; } | { x: AXDataPointValue; y: AXDataPointValue | null; additionalValues: NSArray<AXDataPointValue> | AXDataPointValue[] | null; label: string | null; };
}

/**
 * @since 15.0
 */
export class AXDataPointValue extends NSObject implements NSCopying {

	static valueWithCategory(category: string): AXDataPointValue;

	static valueWithNumber(number: number): AXDataPointValue;

	category: string;

	number: number;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace AXDataPointValue {
	/** The initializer token objects AXDataPointValue answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

/**
 * @since 15.0
 */
export class AXDataSeriesDescriptor extends NSObject implements NSCopying {

	attributedName: NSAttributedString;

	dataPoints: NSArray<AXDataPoint>;

	isContinuous: boolean;

	name: string | null;

	constructor(o: { attributedName: NSAttributedString; isContinuous: boolean; dataPoints: NSArray<AXDataPoint> | AXDataPoint[]; });

	constructor(o: { name: string; isContinuous: boolean; dataPoints: NSArray<AXDataPoint> | AXDataPoint[]; });

	constructor(args: interop.Args<{}, AXDataSeriesDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithAttributedNameIsContinuousDataPoints(attributedName: NSAttributedString, isContinuous: boolean, dataPoints: NSArray<AXDataPoint> | AXDataPoint[]): this;

	initWithNameIsContinuousDataPoints(name: string, isContinuous: boolean, dataPoints: NSArray<AXDataPoint> | AXDataPoint[]): this;
}

export namespace AXDataSeriesDescriptor {
	/** The initializer token objects AXDataSeriesDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { attributedName: NSAttributedString; isContinuous: boolean; dataPoints: NSArray<AXDataPoint> | AXDataPoint[]; } | { name: string; isContinuous: boolean; dataPoints: NSArray<AXDataPoint> | AXDataPoint[]; };
}

/**
 * @since 18.2
 */
export class AXFeatureOverrideSession extends NSObject {
}

export namespace AXFeatureOverrideSession {
	/** The initializer token objects AXFeatureOverrideSession answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum AXFeatureOverrideSessionError {

	Undefined = 0,

	AppNotEntitled = 1,

	OverrideIsAlreadyActive = 2,

	OverrideNotFoundForUUID = 3
}

/**
 * @since 18.2
 */
export var AXFeatureOverrideSessionErrorDomain: string;

/**
 * @since 18.2
 */
export class AXFeatureOverrideSessionManager extends NSObject {

	static readonly sharedInstance: AXFeatureOverrideSessionManager;

	beginOverrideSessionEnablingOptionsDisablingOptionsError(enableOptions: AXFeatureOverrideSessionOptions, disableOptions: AXFeatureOverrideSessionOptions, error?: interop.Reference<NSError>): AXFeatureOverrideSession | null;

	endOverrideSessionError(session: AXFeatureOverrideSession, error?: interop.Reference<NSError>): boolean;
}

export namespace AXFeatureOverrideSessionManager {
	/** The initializer token objects AXFeatureOverrideSessionManager answers to, for [interop.initializer.args]. */
	type Initializers = never;
}

export const enum AXFeatureOverrideSessionOptions {

	Grayscale = 1,

	InvertColors = 2,

	VoiceControl = 4,

	VoiceOver = 8,

	Zoom = 16
}

/**
 * @since 15.0
 */
export const enum AXHearingDeviceEar {

	None = 0,

	Left = 2,

	Right = 4,

	Both = 6
}

/**
 * @since 15.0
 */
export class AXLiveAudioGraph extends NSObject {

	static start(): void;

	static stop(): void;

	static updateValue(value: number): void;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AXLiveAudioGraph.Initializers>);
}

export namespace AXLiveAudioGraph {
	/** The initializer token objects AXLiveAudioGraph answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export function AXMFiHearingDevicePairedUUIDs(): NSArray<NSUUID>;

/**
 * @since 15.0
 */
export var AXMFiHearingDevicePairedUUIDsDidChangeNotification: string;

/**
 * @since 15.0
 */
export function AXMFiHearingDeviceStreamingEar(): AXHearingDeviceEar;

/**
 * @since 15.0
 */
export var AXMFiHearingDeviceStreamingEarDidChangeNotification: string;

/**
 * @since 18.2
 */
export class AXMathExpression extends NSObject {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, AXMathExpression.Initializers>);
}

export namespace AXMathExpression {
	/** The initializer token objects AXMathExpression answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 18.2
 */
export class AXMathExpressionFenced extends AXMathExpression {

	readonly closeString: string;

	readonly expressions: NSArray<AXMathExpression>;

	readonly openString: string;

	constructor(); // inherited from NSObject

	constructor(o: { expressions: NSArray<AXMathExpression> | AXMathExpression[]; openString: string; closeString: string; });

	constructor(args: interop.Args<{}, AXMathExpressionFenced.Initializers>);

	initWithExpressionsOpenStringCloseString(expressions: NSArray<AXMathExpression> | AXMathExpression[], openString: string, closeString: string): this;
}

export namespace AXMathExpressionFenced {
	/** The initializer token objects AXMathExpressionFenced answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { expressions: NSArray<AXMathExpression> | AXMathExpression[]; openString: string; closeString: string; };
}

/**
 * @since 18.2
 */
export class AXMathExpressionFraction extends AXMathExpression {

	readonly denimonatorExpression: AXMathExpression;

	readonly numeratorExpression: AXMathExpression;

	constructor(); // inherited from NSObject

	constructor(o: { numeratorExpression: AXMathExpression; denimonatorExpression: AXMathExpression; });

	constructor(args: interop.Args<{}, AXMathExpressionFraction.Initializers>);

	initWithNumeratorExpressionDenimonatorExpression(numeratorExpression: AXMathExpression, denimonatorExpression: AXMathExpression): this;
}

export namespace AXMathExpressionFraction {
	/** The initializer token objects AXMathExpressionFraction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { numeratorExpression: AXMathExpression; denimonatorExpression: AXMathExpression; };
}

/**
 * @since 18.2
 */
export class AXMathExpressionIdentifier extends AXMathExpression {

	readonly content: string;

	constructor(); // inherited from NSObject

	constructor(o: { content: string; });

	constructor(args: interop.Args<{}, AXMathExpressionIdentifier.Initializers>);

	initWithContent(content: string): this;
}

export namespace AXMathExpressionIdentifier {
	/** The initializer token objects AXMathExpressionIdentifier answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { content: string; };
}

/**
 * @since 18.2
 */
export class AXMathExpressionMultiscript extends AXMathExpression {

	readonly baseExpression: AXMathExpression;

	readonly postscriptExpressions: NSArray<AXMathExpressionSubSuperscript>;

	readonly prescriptExpressions: NSArray<AXMathExpressionSubSuperscript>;

	constructor(); // inherited from NSObject

	constructor(o: { baseExpression: AXMathExpression; prescriptExpressions: NSArray<AXMathExpressionSubSuperscript> | AXMathExpressionSubSuperscript[]; postscriptExpressions: NSArray<AXMathExpressionSubSuperscript> | AXMathExpressionSubSuperscript[]; });

	constructor(args: interop.Args<{}, AXMathExpressionMultiscript.Initializers>);

	initWithBaseExpressionPrescriptExpressionsPostscriptExpressions(baseExpression: AXMathExpression, prescriptExpressions: NSArray<AXMathExpressionSubSuperscript> | AXMathExpressionSubSuperscript[], postscriptExpressions: NSArray<AXMathExpressionSubSuperscript> | AXMathExpressionSubSuperscript[]): this;
}

export namespace AXMathExpressionMultiscript {
	/** The initializer token objects AXMathExpressionMultiscript answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { baseExpression: AXMathExpression; prescriptExpressions: NSArray<AXMathExpressionSubSuperscript> | AXMathExpressionSubSuperscript[]; postscriptExpressions: NSArray<AXMathExpressionSubSuperscript> | AXMathExpressionSubSuperscript[]; };
}

/**
 * @since 18.2
 */
export class AXMathExpressionNumber extends AXMathExpression {

	readonly content: string;

	constructor(); // inherited from NSObject

	constructor(o: { content: string; });

	constructor(args: interop.Args<{}, AXMathExpressionNumber.Initializers>);

	initWithContent(content: string): this;
}

export namespace AXMathExpressionNumber {
	/** The initializer token objects AXMathExpressionNumber answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { content: string; };
}

/**
 * @since 18.2
 */
export class AXMathExpressionOperator extends AXMathExpression {

	readonly content: string;

	constructor(); // inherited from NSObject

	constructor(o: { content: string; });

	constructor(args: interop.Args<{}, AXMathExpressionOperator.Initializers>);

	initWithContent(content: string): this;
}

export namespace AXMathExpressionOperator {
	/** The initializer token objects AXMathExpressionOperator answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { content: string; };
}

export interface AXMathExpressionProvider extends NSObjectProtocol {

	/**
	 * @since 18.2
	 */
	accessibilityMathExpression(): AXMathExpression | null;
}
export var AXMathExpressionProvider: {

	prototype: AXMathExpressionProvider;
};

/**
 * @since 18.2
 */
export class AXMathExpressionRoot extends AXMathExpression {

	readonly radicandExpressions: NSArray<AXMathExpression>;

	readonly rootIndexExpression: AXMathExpression;

	constructor(); // inherited from NSObject

	constructor(o: { radicandExpressions: NSArray<AXMathExpression> | AXMathExpression[]; rootIndexExpression: AXMathExpression; });

	constructor(args: interop.Args<{}, AXMathExpressionRoot.Initializers>);

	initWithRadicandExpressionsRootIndexExpression(radicandExpressions: NSArray<AXMathExpression> | AXMathExpression[], rootIndexExpression: AXMathExpression): this;
}

export namespace AXMathExpressionRoot {
	/** The initializer token objects AXMathExpressionRoot answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { radicandExpressions: NSArray<AXMathExpression> | AXMathExpression[]; rootIndexExpression: AXMathExpression; };
}

/**
 * @since 18.2
 */
export class AXMathExpressionRow extends AXMathExpression {

	readonly expressions: NSArray<AXMathExpression>;

	constructor(); // inherited from NSObject

	constructor(o: { expressions: NSArray<AXMathExpression> | AXMathExpression[]; });

	constructor(args: interop.Args<{}, AXMathExpressionRow.Initializers>);

	initWithExpressions(expressions: NSArray<AXMathExpression> | AXMathExpression[]): this;
}

export namespace AXMathExpressionRow {
	/** The initializer token objects AXMathExpressionRow answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { expressions: NSArray<AXMathExpression> | AXMathExpression[]; };
}

/**
 * @since 18.2
 */
export class AXMathExpressionSubSuperscript extends AXMathExpression {

	readonly baseExpression: AXMathExpression;

	readonly subscriptExpressions: NSArray<AXMathExpression>;

	readonly superscriptExpressions: NSArray<AXMathExpression>;

	constructor(); // inherited from NSObject

	constructor(o: { baseExpression: NSArray<AXMathExpression> | AXMathExpression[]; subscriptExpressions: NSArray<AXMathExpression> | AXMathExpression[]; superscriptExpressions: NSArray<AXMathExpression> | AXMathExpression[]; });

	constructor(args: interop.Args<{}, AXMathExpressionSubSuperscript.Initializers>);

	initWithBaseExpressionSubscriptExpressionsSuperscriptExpressions(baseExpression: NSArray<AXMathExpression> | AXMathExpression[], subscriptExpressions: NSArray<AXMathExpression> | AXMathExpression[], superscriptExpressions: NSArray<AXMathExpression> | AXMathExpression[]): this;
}

export namespace AXMathExpressionSubSuperscript {
	/** The initializer token objects AXMathExpressionSubSuperscript answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { baseExpression: NSArray<AXMathExpression> | AXMathExpression[]; subscriptExpressions: NSArray<AXMathExpression> | AXMathExpression[]; superscriptExpressions: NSArray<AXMathExpression> | AXMathExpression[]; };
}

/**
 * @since 18.2
 */
export class AXMathExpressionTable extends AXMathExpression {

	readonly expressions: NSArray<AXMathExpression>;

	constructor(); // inherited from NSObject

	constructor(o: { expressions: NSArray<AXMathExpression> | AXMathExpression[]; });

	constructor(args: interop.Args<{}, AXMathExpressionTable.Initializers>);

	initWithExpressions(expressions: NSArray<AXMathExpression> | AXMathExpression[]): this;
}

export namespace AXMathExpressionTable {
	/** The initializer token objects AXMathExpressionTable answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { expressions: NSArray<AXMathExpression> | AXMathExpression[]; };
}

/**
 * @since 18.2
 */
export class AXMathExpressionTableCell extends AXMathExpression {

	readonly expressions: NSArray<AXMathExpression>;

	constructor(); // inherited from NSObject

	constructor(o: { expressions: NSArray<AXMathExpression> | AXMathExpression[]; });

	constructor(args: interop.Args<{}, AXMathExpressionTableCell.Initializers>);

	initWithExpressions(expressions: NSArray<AXMathExpression> | AXMathExpression[]): this;
}

export namespace AXMathExpressionTableCell {
	/** The initializer token objects AXMathExpressionTableCell answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { expressions: NSArray<AXMathExpression> | AXMathExpression[]; };
}

/**
 * @since 18.2
 */
export class AXMathExpressionTableRow extends AXMathExpression {

	readonly expressions: NSArray<AXMathExpression>;

	constructor(); // inherited from NSObject

	constructor(o: { expressions: NSArray<AXMathExpression> | AXMathExpression[]; });

	constructor(args: interop.Args<{}, AXMathExpressionTableRow.Initializers>);

	initWithExpressions(expressions: NSArray<AXMathExpression> | AXMathExpression[]): this;
}

export namespace AXMathExpressionTableRow {
	/** The initializer token objects AXMathExpressionTableRow answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { expressions: NSArray<AXMathExpression> | AXMathExpression[]; };
}

/**
 * @since 18.2
 */
export class AXMathExpressionText extends AXMathExpression {

	readonly content: string;

	constructor(); // inherited from NSObject

	constructor(o: { content: string; });

	constructor(args: interop.Args<{}, AXMathExpressionText.Initializers>);

	initWithContent(content: string): this;
}

export namespace AXMathExpressionText {
	/** The initializer token objects AXMathExpressionText answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { content: string; };
}

/**
 * @since 18.2
 */
export class AXMathExpressionUnderOver extends AXMathExpression {

	readonly baseExpression: AXMathExpression;

	readonly overExpression: AXMathExpression;

	readonly underExpression: AXMathExpression;

	constructor(); // inherited from NSObject

	constructor(o: { baseExpression: AXMathExpression; underExpression: AXMathExpression; overExpression: AXMathExpression; });

	constructor(args: interop.Args<{}, AXMathExpressionUnderOver.Initializers>);

	initWithBaseExpressionUnderExpressionOverExpression(baseExpression: AXMathExpression, underExpression: AXMathExpression, overExpression: AXMathExpression): this;
}

export namespace AXMathExpressionUnderOver {
	/** The initializer token objects AXMathExpressionUnderOver answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { baseExpression: AXMathExpression; underExpression: AXMathExpression; overExpression: AXMathExpression; };
}

/**
 * @since 14.0
 */
export function AXNameFromColor(color: any): string;

/**
 * @since 15.0
 */
export class AXNumericDataAxisDescriptor extends NSObject implements AXDataAxisDescriptor {

	gridlinePositions: NSArray<number>;

	lowerBound: number;

	scaleType: AXNumericDataAxisDescriptorScale;

	upperBound: number;

	valueDescriptionProvider: (p1: number) => string;

	attributedTitle: NSAttributedString; // inherited from AXDataAxisDescriptor

	title: string; // inherited from AXDataAxisDescriptor

	constructor(o: { attributedTitle: NSAttributedString; lowerBound: number; upperBound: number; gridlinePositions: NSArray<number> | number[] | null; valueDescriptionProvider: (p1: number) => string; });

	constructor(o: { title: string; lowerBound: number; upperBound: number; gridlinePositions: NSArray<number> | number[] | null; valueDescriptionProvider: (p1: number) => string; });

	constructor(args: interop.Args<{}, AXNumericDataAxisDescriptor.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithAttributedTitleLowerBoundUpperBoundGridlinePositionsValueDescriptionProvider(attributedTitle: NSAttributedString, lowerbound: number, upperBound: number, gridlinePositions: NSArray<number> | number[] | null, valueDescriptionProvider: (p1: number) => string): this;

	initWithTitleLowerBoundUpperBoundGridlinePositionsValueDescriptionProvider(title: string, lowerbound: number, upperBound: number, gridlinePositions: NSArray<number> | number[] | null, valueDescriptionProvider: (p1: number) => string): this;
}

export namespace AXNumericDataAxisDescriptor {
	/** The initializer token objects AXNumericDataAxisDescriptor answers to, for [interop.initializer.args]. */
	type Initializers = { attributedTitle: NSAttributedString; lowerBound: number; upperBound: number; gridlinePositions: NSArray<number> | number[] | null; valueDescriptionProvider: (p1: number) => string; } | { title: string; lowerBound: number; upperBound: number; gridlinePositions: NSArray<number> | number[] | null; valueDescriptionProvider: (p1: number) => string; };
}

export const enum AXNumericDataAxisDescriptorScale {

	ScaleTypeLinear = 0,

	ScaleTypeLog10 = 1,

	ScaleTypeLn = 2
}

/**
 * @since 18.0
 */
export function AXOpenSettingsFeature(feature: AXSettingsFeature, completionHandler: (p1: NSError | null) => void | null): void;

/**
 * @since 26.4
 */
export function AXOpenSettingsFeatureIsSupported(feature: AXSettingsFeature): boolean;

/**
 * @since 26.1
 */
export function AXPrefersActionSliderAlternative(): boolean;

/**
 * @since 26.1
 */
export var AXPrefersActionSliderAlternativeDidChangeNotification: string;

/**
 * @since 17.0
 */
export function AXPrefersHorizontalTextLayout(): boolean;

/**
 * @since 17.0
 */
export var AXPrefersHorizontalTextLayoutDidChangeNotification: string;

/**
 * @since 18.0
 */
export function AXPrefersNonBlinkingTextInsertionIndicator(): boolean;

/**
 * @since 18.0
 */
export var AXPrefersNonBlinkingTextInsertionIndicatorDidChangeNotification: string;

/**
 * @since 26.4
 */
export function AXReduceHighlightingEffectsEnabled(): boolean;

/**
 * @since 26.4
 */
export var AXReduceHighlightingEffectsEnabledDidChangeNotification: string;

/**
 * @since 18.0
 */
export class AXRequest extends NSObject implements NSCopying, NSSecureCoding {

	readonly technology: string;

	static readonly currentRequest: AXRequest | null;

	static readonly supportsSecureCoding: boolean; // inherited from NSSecureCoding

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, AXRequest.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace AXRequest {
	/** The initializer token objects AXRequest answers to, for [interop.initializer.args]. */
	type Initializers = { coder: NSCoder; };
}

/**
 * @since 18.0
 */
export const enum AXSettingsFeature {

	PersonalVoiceAllowAppsToRequestToUse = 1,

	AllowAppsToAddAudioToCalls = 2,

	AssistiveTouch = 3,

	AssistiveTouchDevices = 4,

	DwellControl = 5,

	CaptionStyles = 6
}

/**
 * @since 26.1
 */
export function AXShowBordersEnabled(): boolean;

/**
 * @since 26.1
 */
export var AXShowBordersEnabledStatusDidChangeNotification: string;

export var AXSpeechAttributeSSML: string;

/**
 * @since 15.0
 */
export function AXSupportsBidirectionalAXMFiHearingDeviceStreaming(): boolean;

/**
 * @since 18.0
 */
export var AXTechnologyAutomation: string;

/**
 * @since 18.0
 */
export var AXTechnologyFullKeyboardAccess: string;

/**
 * @since 18.0
 */
export var AXTechnologyHoverText: string;

/**
 * @since 18.0
 */
export var AXTechnologySpeakScreen: string;

/**
 * @since 18.0
 */
export var AXTechnologySwitchControl: string;

/**
 * @since 18.0
 */
export var AXTechnologyVoiceControl: string;

/**
 * @since 18.0
 */
export var AXTechnologyVoiceOver: string;

/**
 * @since 18.0
 */
export var AXTechnologyZoom: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/Accessibility": typeof import("ns:native/ios/Accessibility");
	}
}

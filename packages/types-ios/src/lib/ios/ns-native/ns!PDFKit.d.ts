/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/PDFKit" {
import type * as interop from "ns:interop";
import { CGAffineTransform, CGPoint, CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { NSArray, NSAttributedString, NSCoder, NSCoding, NSComparisonResult, NSCopying, NSData, NSDictionary, NSNotification, NSRange, NSStringCompareOptions, NSURL, NSValue } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { NSTextAlignment, UIBezierPath, UIColor, UIEdgeInsets, UIEvent, UIFindInteraction, UIFindInteractionDelegate, UIFindSession, UIFont, UIGestureRecognizer, UIGestureRecognizerDelegate, UIImage, UIPress, UITouch, UITraitCollection, UIView, UIViewController } from "ns:native/ios/UIKit";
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

export const enum PDFAccessPermissions {

	AllowsLowQualityPrinting = 1,

	AllowsHighQualityPrinting = 2,

	AllowsDocumentChanges = 4,

	AllowsDocumentAssembly = 8,

	AllowsContentCopying = 16,

	AllowsContentAccessibility = 32,

	AllowsCommenting = 64,

	AllowsFormFieldEntry = 128
}

/**
 * @since 11.0
 */
export class PDFAction extends NSObject implements NSCopying {

	readonly type: string;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PDFAction.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace PDFAction {
	/** The initializer token objects PDFAction answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class PDFActionGoTo extends PDFAction implements NSCopying {

	destination: PDFDestination;

	constructor(); // inherited from NSObject

	constructor(o: { destination: PDFDestination; });

	constructor(args: interop.Args<{}, PDFActionGoTo.Initializers>);

	initWithDestination(destination: PDFDestination): this;
}

export namespace PDFActionGoTo {
	/** The initializer token objects PDFActionGoTo answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { destination: PDFDestination; };
}

/**
 * @since 11.0
 */
export class PDFActionNamed extends PDFAction implements NSCopying {

	name: PDFActionNamedName;

	constructor(); // inherited from NSObject

	constructor(o: { name: PDFActionNamedName; });

	constructor(args: interop.Args<{}, PDFActionNamed.Initializers>);

	initWithName(name: PDFActionNamedName): this;
}

export namespace PDFActionNamed {
	/** The initializer token objects PDFActionNamed answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { name: PDFActionNamedName; };
}

export const enum PDFActionNamedName {

	kPDFActionNamedNone = 0,

	kPDFActionNamedNextPage = 1,

	kPDFActionNamedPreviousPage = 2,

	kPDFActionNamedFirstPage = 3,

	kPDFActionNamedLastPage = 4,

	kPDFActionNamedGoBack = 5,

	kPDFActionNamedGoForward = 6,

	kPDFActionNamedGoToPage = 7,

	kPDFActionNamedFind = 8,

	kPDFActionNamedPrint = 9,

	kPDFActionNamedZoomIn = 10,

	kPDFActionNamedZoomOut = 11
}

/**
 * @since 11.0
 */
export class PDFActionRemoteGoTo extends PDFAction implements NSCopying {

	URL: NSURL;

	pageIndex: number;

	point: CGPoint;

	constructor(); // inherited from NSObject

	constructor(o: { pageIndex: number; atPoint: CGPoint; fileURL: NSURL; });

	constructor(args: interop.Args<{}, PDFActionRemoteGoTo.Initializers>);

	initWithPageIndexAtPointFileURL(pageIndex: number, point: CGPoint, url: NSURL): this;
}

export namespace PDFActionRemoteGoTo {
	/** The initializer token objects PDFActionRemoteGoTo answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { pageIndex: number; atPoint: CGPoint; fileURL: NSURL; };
}

/**
 * @since 11.0
 */
export class PDFActionResetForm extends PDFAction implements NSCopying {

	fields: NSArray<string> | null;

	fieldsIncludedAreCleared: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PDFActionResetForm.Initializers>);
}

export namespace PDFActionResetForm {
	/** The initializer token objects PDFActionResetForm answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class PDFActionURL extends PDFAction implements NSCopying {

	URL: NSURL | null;

	constructor(); // inherited from NSObject

	constructor(o: { URL: NSURL; });

	constructor(args: interop.Args<{}, PDFActionURL.Initializers>);

	initWithURL(url: NSURL): this;
}

export namespace PDFActionURL {
	/** The initializer token objects PDFActionURL answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { URL: NSURL; };
}

/**
 * @since 11.0
 */
export class PDFAnnotation extends NSObject implements NSCoding, NSCopying {

	static lineStyleFromName(name: string): PDFLineStyle;

	static nameForLineStyle(style: PDFLineStyle): string;

	URL: NSURL | null;

	/**
	 * @since 11.0
	 */
	action: PDFAction | null;

	readonly activatableTextField: boolean;

	alignment: NSTextAlignment;

	allowsToggleToOff: boolean;

	/**
	 * @since 11.0
	 */
	readonly annotationKeyValues: NSDictionary<any, any>;

	backgroundColor: UIColor | null;

	/**
	 * @since 11.0
	 */
	border: PDFBorder | null;

	bounds: CGRect;

	buttonWidgetState: PDFWidgetCellState;

	buttonWidgetStateString: string;

	caption: string | null;

	choices: NSArray<string> | null;

	/**
	 * @since 11.0
	 */
	color: UIColor;

	comb: boolean;

	/**
	 * @since 11.0
	 */
	contents: string | null;

	destination: PDFDestination | null;

	endLineStyle: PDFLineStyle;

	endPoint: CGPoint;

	fieldName: string | null;

	font: UIFont | null;

	fontColor: UIColor | null;

	readonly hasAppearanceStream: boolean;

	/**
	 * @since 11.0
	 */
	highlighted: boolean;

	iconType: PDFTextAnnotationIconType;

	interiorColor: UIColor | null;

	readonly isPasswordField: boolean;

	listChoice: boolean;

	markupType: PDFMarkupType;

	maximumLength: number;

	/**
	 * @since 11.0
	 */
	modificationDate: Date | null;

	multiline: boolean;

	open: boolean;

	page: PDFPage | null;

	readonly paths: NSArray<UIBezierPath> | null;

	/**
	 * @since 11.0
	 */
	popup: PDFAnnotation | null;

	quadrilateralPoints: NSArray<NSValue> | null;

	radiosInUnison: boolean;

	readOnly: boolean;

	shouldDisplay: boolean;

	shouldPrint: boolean;

	stampName: string | null;

	startLineStyle: PDFLineStyle;

	startPoint: CGPoint;

	type: string | null;

	/**
	 * @since 11.0
	 */
	userName: string | null;

	values: NSArray<string> | null;

	widgetControlType: PDFWidgetControlType;

	widgetDefaultStringValue: string | null;

	widgetFieldType: string;

	widgetStringValue: string | null;

	constructor(); // inherited from NSObject

	/**
	 * @since 11.0
	 */
	constructor(o: { bounds: CGRect; forType: string; withProperties: NSDictionary<any, any> | null; });

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, PDFAnnotation.Initializers>);

	addBezierPath(path: UIBezierPath): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 11.0
	 */
	drawWithBoxInContext(box: PDFDisplayBox, context: any): void;

	encodeWithCoder(coder: NSCoder): void;

	/**
	 * @since 11.0
	 */
	initWithBoundsForTypeWithProperties(bounds: CGRect, annotationType: string, properties: NSDictionary<any, any> | null): this;

	initWithCoder(coder: NSCoder): this;

	removeBezierPath(path: UIBezierPath): void;

	/**
	 * @since 11.0
	 */
	removeValueForAnnotationKey(key: string): void;

	/**
	 * @since 11.0
	 */
	setBooleanForAnnotationKey(value: boolean, key: string): boolean;

	/**
	 * @since 11.0
	 */
	setRectForAnnotationKey(value: CGRect, key: string): boolean;

	/**
	 * @since 11.0
	 */
	setValueForAnnotationKey(value: any, key: string): boolean;

	/**
	 * @since 11.0
	 */
	valueForAnnotationKey(key: string): any | null;
}

export namespace PDFAnnotation {
	/** The initializer token objects PDFAnnotation answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { bounds: CGRect; forType: string; withProperties: NSDictionary<any, any> | null; } | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export var PDFAnnotationHighlightingModeInvert: string;

/**
 * @since 11.0
 */
export var PDFAnnotationHighlightingModeNone: string;

/**
 * @since 11.0
 */
export var PDFAnnotationHighlightingModeOutline: string;

/**
 * @since 11.0
 */
export var PDFAnnotationHighlightingModePush: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyAction: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyAdditionalActions: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyAppearanceDictionary: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyAppearanceState: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyBorder: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyBorderStyle: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyColor: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyContents: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyDate: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyDefaultAppearance: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyDestination: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyFlags: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyHighlightingMode: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyIconName: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyInklist: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyInteriorColor: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyLineEndingStyles: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyLinePoints: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyName: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyOpen: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyPage: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyParent: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyPopup: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyQuadPoints: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyQuadding: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyRect: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeySubtype: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyTextLabel: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyWidgetAppearanceDictionary: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyWidgetBackgroundColor: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyWidgetBorderColor: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyWidgetCaption: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyWidgetDefaultValue: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyWidgetDownCaption: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyWidgetFieldFlags: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyWidgetFieldType: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyWidgetMaxLen: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyWidgetOptions: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyWidgetRolloverCaption: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyWidgetRotation: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyWidgetTextLabelUI: string;

/**
 * @since 11.0
 */
export var PDFAnnotationKeyWidgetValue: string;

/**
 * @since 11.0
 */
export var PDFAnnotationLineEndingStyleCircle: string;

/**
 * @since 11.0
 */
export var PDFAnnotationLineEndingStyleClosedArrow: string;

/**
 * @since 11.0
 */
export var PDFAnnotationLineEndingStyleDiamond: string;

/**
 * @since 11.0
 */
export var PDFAnnotationLineEndingStyleNone: string;

/**
 * @since 11.0
 */
export var PDFAnnotationLineEndingStyleOpenArrow: string;

/**
 * @since 11.0
 */
export var PDFAnnotationLineEndingStyleSquare: string;

/**
 * @since 11.0
 */
export var PDFAnnotationSubtypeCircle: string;

/**
 * @since 11.0
 */
export var PDFAnnotationSubtypeFreeText: string;

/**
 * @since 11.0
 */
export var PDFAnnotationSubtypeHighlight: string;

/**
 * @since 11.0
 */
export var PDFAnnotationSubtypeInk: string;

/**
 * @since 11.0
 */
export var PDFAnnotationSubtypeLine: string;

/**
 * @since 11.0
 */
export var PDFAnnotationSubtypeLink: string;

/**
 * @since 11.0
 */
export var PDFAnnotationSubtypePopup: string;

/**
 * @since 11.0
 */
export var PDFAnnotationSubtypeSquare: string;

/**
 * @since 11.0
 */
export var PDFAnnotationSubtypeStamp: string;

/**
 * @since 11.0
 */
export var PDFAnnotationSubtypeStrikeOut: string;

/**
 * @since 11.0
 */
export var PDFAnnotationSubtypeText: string;

/**
 * @since 11.0
 */
export var PDFAnnotationSubtypeUnderline: string;

/**
 * @since 11.0
 */
export var PDFAnnotationSubtypeWidget: string;

/**
 * @since 11.0
 */
export var PDFAnnotationTextIconTypeComment: string;

/**
 * @since 11.0
 */
export var PDFAnnotationTextIconTypeHelp: string;

/**
 * @since 11.0
 */
export var PDFAnnotationTextIconTypeInsert: string;

/**
 * @since 11.0
 */
export var PDFAnnotationTextIconTypeKey: string;

/**
 * @since 11.0
 */
export var PDFAnnotationTextIconTypeNewParagraph: string;

/**
 * @since 11.0
 */
export var PDFAnnotationTextIconTypeNote: string;

/**
 * @since 11.0
 */
export var PDFAnnotationTextIconTypeParagraph: string;

/**
 * @since 11.0
 */
export var PDFAnnotationWidgetSubtypeButton: string;

/**
 * @since 11.0
 */
export var PDFAnnotationWidgetSubtypeChoice: string;

/**
 * @since 11.0
 */
export var PDFAnnotationWidgetSubtypeSignature: string;

/**
 * @since 11.0
 */
export var PDFAnnotationWidgetSubtypeText: string;

/**
 * @since 11.0
 */
export class PDFAppearanceCharacteristics extends NSObject implements NSCopying {

	readonly appearanceCharacteristicsKeyValues: NSDictionary<any, any>;

	backgroundColor: UIColor | null;

	borderColor: UIColor | null;

	caption: string | null;

	controlType: PDFWidgetControlType;

	downCaption: string | null;

	rolloverCaption: string | null;

	rotation: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PDFAppearanceCharacteristics.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;
}

export namespace PDFAppearanceCharacteristics {
	/** The initializer token objects PDFAppearanceCharacteristics answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export var PDFAppearanceCharacteristicsKeyBackgroundColor: string;

/**
 * @since 11.0
 */
export var PDFAppearanceCharacteristicsKeyBorderColor: string;

/**
 * @since 11.0
 */
export var PDFAppearanceCharacteristicsKeyCaption: string;

/**
 * @since 11.0
 */
export var PDFAppearanceCharacteristicsKeyDownCaption: string;

/**
 * @since 11.0
 */
export var PDFAppearanceCharacteristicsKeyRolloverCaption: string;

/**
 * @since 11.0
 */
export var PDFAppearanceCharacteristicsKeyRotation: string;

export const enum PDFAreaOfInterest {

	kPDFNoArea = 0,

	kPDFPageArea = 1,

	kPDFTextArea = 2,

	kPDFAnnotationArea = 4,

	kPDFLinkArea = 8,

	kPDFControlArea = 16,

	kPDFTextFieldArea = 32,

	kPDFIconArea = 64,

	kPDFPopupArea = 128,

	kPDFImageArea = 256,

	kPDFAnyArea = 9223372036854775807
}

/**
 * @since 11.0
 */
export class PDFBorder extends NSObject implements NSCoding, NSCopying {

	readonly borderKeyValues: NSDictionary<any, any>;

	dashPattern: NSArray<any> | null;

	lineWidth: number;

	style: PDFBorderStyle;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(args: interop.Args<{}, PDFBorder.Initializers>);

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	drawInRect(rect: CGRect): void;

	encodeWithCoder(coder: NSCoder): void;

	initWithCoder(coder: NSCoder): this;
}

export namespace PDFBorder {
	/** The initializer token objects PDFBorder answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; };
}

/**
 * @since 11.0
 */
export var PDFBorderKeyDashPattern: string;

/**
 * @since 11.0
 */
export var PDFBorderKeyLineWidth: string;

/**
 * @since 11.0
 */
export var PDFBorderKeyStyle: string;

export const enum PDFBorderStyle {

	kPDFBorderStyleSolid = 0,

	kPDFBorderStyleDashed = 1,

	kPDFBorderStyleBeveled = 2,

	kPDFBorderStyleInset = 3,

	kPDFBorderStyleUnderline = 4
}

/**
 * @since 11.0
 */
export class PDFDestination extends NSObject implements NSCopying {

	readonly page: PDFPage | null;

	readonly point: CGPoint;

	/**
	 * @since 11.0
	 */
	zoom: number;

	constructor(); // inherited from NSObject

	constructor(o: { page: PDFPage; atPoint: CGPoint; });

	constructor(args: interop.Args<{}, PDFDestination.Initializers>);

	/**
	 * @since 11.0
	 */
	compare(destination: PDFDestination): NSComparisonResult;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	initWithPageAtPoint(page: PDFPage, point: CGPoint): this;
}

export namespace PDFDestination {
	/** The initializer token objects PDFDestination answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { page: PDFPage; atPoint: CGPoint; };
}

export const enum PDFDisplayBox {

	kPDFDisplayBoxMediaBox = 0,

	kPDFDisplayBoxCropBox = 1,

	kPDFDisplayBoxBleedBox = 2,

	kPDFDisplayBoxTrimBox = 3,

	kPDFDisplayBoxArtBox = 4
}

export const enum PDFDisplayDirection {

	kPDFDisplayDirectionVertical = 0,

	kPDFDisplayDirectionHorizontal = 1
}

export const enum PDFDisplayMode {

	kPDFDisplaySinglePage = 0,

	kPDFDisplaySinglePageContinuous = 1,

	kPDFDisplayTwoUp = 2,

	kPDFDisplayTwoUpContinuous = 3
}

/**
 * @since 11.0
 */
export class PDFDocument extends NSObject implements NSCopying {

	readonly accessPermissions: PDFAccessPermissions;

	/**
	 * @since 11.0
	 */
	readonly allowsCommenting: boolean;

	/**
	 * @since 11.0
	 */
	readonly allowsContentAccessibility: boolean;

	/**
	 * @since 11.0
	 */
	readonly allowsCopying: boolean;

	/**
	 * @since 11.0
	 */
	readonly allowsDocumentAssembly: boolean;

	/**
	 * @since 11.0
	 */
	readonly allowsDocumentChanges: boolean;

	/**
	 * @since 11.0
	 */
	readonly allowsFormFieldEntry: boolean;

	/**
	 * @since 11.0
	 */
	readonly allowsPrinting: boolean;

	delegate: PDFDocumentDelegate | null;

	documentAttributes: NSDictionary<any, any> | null;

	readonly documentRef: any | null;

	readonly documentURL: NSURL | null;

	readonly isEncrypted: boolean;

	readonly isFinding: boolean;

	readonly isLocked: boolean;

	readonly majorVersion: number;

	readonly minorVersion: number;

	/**
	 * @since 11.0
	 */
	outlineRoot: PDFOutline | null;

	readonly pageClass: typeof NSObject;

	readonly pageCount: number;

	/**
	 * @since 11.0
	 */
	readonly permissionsStatus: PDFDocumentPermissions;

	readonly selectionForEntireDocument: PDFSelection | null;

	readonly string: string | null;

	constructor(); // inherited from NSObject

	constructor(o: { data: NSData; });

	constructor(o: { URL: NSURL; });

	constructor(args: interop.Args<{}, PDFDocument.Initializers>);

	beginFindStringWithOptions(string: string, options: NSStringCompareOptions): void;

	/**
	 * @since 11.0
	 */
	beginFindStringsWithOptions(strings: NSArray<string> | string[], options: NSStringCompareOptions): void;

	cancelFindString(): void;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	dataRepresentation(): NSData | null;

	/**
	 * @since 11.0
	 */
	dataRepresentationWithOptions(options: NSDictionary<any, any>): NSData | null;

	exchangePageAtIndexWithPageAtIndex(indexA: number, indexB: number): void;

	findStringFromSelectionWithOptions(string: string, selection: PDFSelection | null, options: NSStringCompareOptions): PDFSelection | null;

	findStringWithOptions(string: string, options: NSStringCompareOptions): NSArray<PDFSelection>;

	indexForPage(page: PDFPage): number;

	initWithData(data: NSData): this;

	initWithURL(url: NSURL): this;

	insertPageAtIndex(page: PDFPage, index: number): void;

	outlineItemForSelection(selection: PDFSelection): PDFOutline | null;

	pageAtIndex(index: number): PDFPage | null;

	removePageAtIndex(index: number): void;

	selectionFromPageAtCharacterIndexToPageAtCharacterIndex(startPage: PDFPage, startCharacter: number, endPage: PDFPage, endCharacter: number): PDFSelection | null;

	selectionFromPageAtPointToPageAtPoint(startPage: PDFPage, startPoint: CGPoint, endPage: PDFPage, endPoint: CGPoint): PDFSelection | null;

	/**
	 * @since 18.0
	 */
	selectionFromPageAtPointToPageAtPointWithGranularity(startPage: PDFPage, startPoint: CGPoint, endPage: PDFPage, endPoint: CGPoint, granularity: PDFSelectionGranularity): PDFSelection | null;

	unlockWithPassword(password: string): boolean;

	writeToFile(path: string): boolean;

	writeToFileWithOptions(path: string, options: NSDictionary<string, any> | null): boolean;

	writeToURL(url: NSURL): boolean;

	writeToURLWithOptions(url: NSURL, options: NSDictionary<string, any> | null): boolean;
}

export namespace PDFDocument {
	/** The initializer token objects PDFDocument answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { data: NSData; } | { URL: NSURL; };
}

/**
 * @since 15.0
 */
export var PDFDocumentAccessPermissionsOption: string;

/**
 * @since 11.0
 */
export var PDFDocumentAuthorAttribute: string;

/**
 * @since 16.0
 */
export var PDFDocumentBurnInAnnotationsOption: string;

/**
 * @since 11.0
 */
export var PDFDocumentCreationDateAttribute: string;

/**
 * @since 11.0
 */
export var PDFDocumentCreatorAttribute: string;

export interface PDFDocumentDelegate extends NSObjectProtocol {

	/**
	 * @since 11.0
	 */
	classForAnnotationType?(annotationType: string): typeof NSObject;

	/**
	 * @since 11.0
	 */
	classForPage?(): typeof NSObject;

	didMatchString?(instance: PDFSelection): void;

	documentDidBeginDocumentFind?(notification: NSNotification): void;

	documentDidBeginPageFind?(notification: NSNotification): void;

	documentDidEndDocumentFind?(notification: NSNotification): void;

	documentDidEndPageFind?(notification: NSNotification): void;

	documentDidFindMatch?(notification: NSNotification): void;

	documentDidUnlock?(notification: NSNotification): void;
}
export var PDFDocumentDelegate: {

	prototype: PDFDocumentDelegate;
};

/**
 * @since 11.0
 */
export var PDFDocumentDidBeginFindNotification: string;

/**
 * @since 11.0
 */
export var PDFDocumentDidBeginPageFindNotification: string;

/**
 * @since 11.0
 */
export var PDFDocumentDidBeginPageWriteNotification: string;

/**
 * @since 11.0
 */
export var PDFDocumentDidBeginWriteNotification: string;

/**
 * @since 11.0
 */
export var PDFDocumentDidEndFindNotification: string;

/**
 * @since 11.0
 */
export var PDFDocumentDidEndPageFindNotification: string;

/**
 * @since 11.0
 */
export var PDFDocumentDidEndPageWriteNotification: string;

/**
 * @since 11.0
 */
export var PDFDocumentDidEndWriteNotification: string;

/**
 * @since 11.0
 */
export var PDFDocumentDidFindMatchNotification: string;

/**
 * @since 11.0
 */
export var PDFDocumentDidUnlockNotification: string;

/**
 * @since 15.0
 */
export var PDFDocumentFoundSelectionKey: string;

/**
 * @since 11.0
 */
export var PDFDocumentKeywordsAttribute: string;

/**
 * @since 11.0
 */
export var PDFDocumentModificationDateAttribute: string;

/**
 * @since 16.4
 */
export var PDFDocumentOptimizeImagesForScreenOption: string;

/**
 * @since 11.0
 */
export var PDFDocumentOwnerPasswordOption: string;

/**
 * @since 15.0
 */
export var PDFDocumentPageIndexKey: string;

export const enum PDFDocumentPermissions {

	kPDFDocumentPermissionsNone = 0,

	kPDFDocumentPermissionsUser = 1,

	kPDFDocumentPermissionsOwner = 2
}

/**
 * @since 11.0
 */
export var PDFDocumentProducerAttribute: string;

/**
 * @since 16.4
 */
export var PDFDocumentSaveImagesAsJPEGOption: string;

/**
 * @since 16.0
 */
export var PDFDocumentSaveTextFromOCROption: string;

/**
 * @since 11.0
 */
export var PDFDocumentSubjectAttribute: string;

/**
 * @since 11.0
 */
export var PDFDocumentTitleAttribute: string;

/**
 * @since 11.0
 */
export var PDFDocumentUserPasswordOption: string;

export const enum PDFInterpolationQuality {

	kPDFInterpolationQualityNone = 0,

	kPDFInterpolationQualityLow = 1,

	kPDFInterpolationQualityHigh = 2
}

export const enum PDFLineStyle {

	kPDFLineStyleNone = 0,

	kPDFLineStyleSquare = 1,

	kPDFLineStyleCircle = 2,

	kPDFLineStyleDiamond = 3,

	kPDFLineStyleOpenArrow = 4,

	kPDFLineStyleClosedArrow = 5
}

export const enum PDFMarkupType {

	kPDFMarkupTypeHighlight = 0,

	kPDFMarkupTypeStrikeOut = 1,

	kPDFMarkupTypeUnderline = 2,

	kPDFMarkupTypeRedact = 3
}

/**
 * @since 11.0
 */
export class PDFOutline extends NSObject {

	/**
	 * @since 11.0
	 */
	action: PDFAction | null;

	destination: PDFDestination | null;

	readonly document: PDFDocument | null;

	/**
	 * @since 11.0
	 */
	readonly index: number;

	/**
	 * @since 11.0
	 */
	isOpen: boolean;

	label: string | null;

	readonly numberOfChildren: number;

	/**
	 * @since 11.0
	 */
	readonly parent: PDFOutline | null;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, PDFOutline.Initializers>);

	childAtIndex(index: number): PDFOutline | null;

	/**
	 * @since 11.0
	 */
	insertChildAtIndex(child: PDFOutline, index: number): void;

	/**
	 * @since 11.0
	 */
	removeFromParent(): void;
}

export namespace PDFOutline {
	/** The initializer token objects PDFOutline answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 11.0
 */
export class PDFPage extends NSObject implements NSCopying {

	readonly annotations: NSArray<PDFAnnotation>;

	readonly attributedString: NSAttributedString | null;

	readonly dataRepresentation: NSData | null;

	displaysAnnotations: boolean;

	readonly document: PDFDocument | null;

	readonly label: string | null;

	readonly numberOfCharacters: number;

	readonly pageRef: any | null;

	rotation: number;

	readonly string: string | null;

	constructor(); // inherited from NSObject

	/**
	 * @since 11.0
	 */
	constructor(o: { image: UIImage; });

	/**
	 * @since 16.0
	 */
	constructor(o: { image: UIImage; options: NSDictionary<string, any>; });

	constructor(args: interop.Args<{}, PDFPage.Initializers>);

	addAnnotation(annotation: PDFAnnotation): void;

	annotationAtPoint(point: CGPoint): PDFAnnotation | null;

	boundsForBox(box: PDFDisplayBox): CGRect;

	characterBoundsAtIndex(index: number): CGRect;

	characterIndexAtPoint(point: CGPoint): number;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	/**
	 * @since 11.0
	 */
	drawWithBoxToContext(box: PDFDisplayBox, context: any): void;

	/**
	 * @since 11.0
	 */
	initWithImage(image: UIImage): this;

	/**
	 * @since 16.0
	 */
	initWithImageOptions(image: UIImage, options: NSDictionary<string, any>): this;

	removeAnnotation(annotation: PDFAnnotation): void;

	selectionForLineAtPoint(point: CGPoint): PDFSelection | null;

	selectionForRange(range: NSRange): PDFSelection | null;

	selectionForRect(rect: CGRect): PDFSelection | null;

	selectionForWordAtPoint(point: CGPoint): PDFSelection | null;

	selectionFromPointToPoint(startPoint: CGPoint, endPoint: CGPoint): PDFSelection | null;

	setBoundsForBox(bounds: CGRect, box: PDFDisplayBox): void;

	/**
	 * @since 11.0
	 */
	thumbnailOfSizeForBox(size: CGSize, box: PDFDisplayBox): UIImage;

	/**
	 * @since 11.0
	 */
	transformContextForBox(context: any, box: PDFDisplayBox): void;

	/**
	 * @since 11.0
	 */
	transformForBox(box: PDFDisplayBox): CGAffineTransform;
}

export namespace PDFPage {
	/** The initializer token objects PDFPage answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { image: UIImage; } | { image: UIImage; options: NSDictionary<string, any>; };
}

/**
 * @since 16.0
 */
export var PDFPageImageInitializationOptionCompressionQuality: string;

/**
 * @since 16.0
 */
export var PDFPageImageInitializationOptionMediaBox: string;

/**
 * @since 16.0
 */
export var PDFPageImageInitializationOptionRotation: string;

/**
 * @since 16.0
 */
export var PDFPageImageInitializationOptionUpscaleIfSmaller: string;

/**
 * @since 16.0
 */
export interface PDFPageOverlayViewProvider extends NSObjectProtocol {

	pdfViewOverlayViewForPage(view: PDFView, page: PDFPage): UIView | null;

	pdfViewWillDisplayOverlayViewForPage?(pdfView: PDFView, overlayView: UIView, page: PDFPage): void;

	pdfViewWillEndDisplayingOverlayViewForPage?(pdfView: PDFView, overlayView: UIView, page: PDFPage): void;
}
export var PDFPageOverlayViewProvider: {

	prototype: PDFPageOverlayViewProvider;
};

/**
 * @since 11.0
 */
export class PDFSelection extends NSObject implements NSCopying {

	readonly attributedString: NSAttributedString | null;

	/**
	 * @since 11.0
	 */
	color: UIColor | null;

	readonly pages: NSArray<PDFPage>;

	readonly string: string | null;

	constructor(); // inherited from NSObject

	/**
	 * @since 11.0
	 */
	constructor(o: { document: PDFDocument; });

	constructor(args: interop.Args<{}, PDFSelection.Initializers>);

	addSelection(selection: PDFSelection): void;

	/**
	 * @since 11.0
	 */
	addSelections(selections: NSArray<PDFSelection> | PDFSelection[]): void;

	boundsForPage(page: PDFPage): CGRect;

	copyWithZone(zone: interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null): any;

	drawForPageActive(page: PDFPage, active: boolean): void;

	drawForPageWithBoxActive(page: PDFPage, box: PDFDisplayBox, active: boolean): void;

	extendSelectionAtEnd(succeed: number): void;

	extendSelectionAtStart(precede: number): void;

	/**
	 * @since 11.0
	 */
	extendSelectionForLineBoundaries(): void;

	/**
	 * @since 11.0
	 */
	initWithDocument(document: PDFDocument): this;

	/**
	 * @since 11.0
	 */
	numberOfTextRangesOnPage(page: PDFPage): number;

	/**
	 * @since 11.0
	 */
	rangeAtIndexOnPage(index: number, page: PDFPage): NSRange;

	/**
	 * @since 11.0
	 */
	selectionsByLine(): NSArray<PDFSelection>;
}

export namespace PDFSelection {
	/** The initializer token objects PDFSelection answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { document: PDFDocument; };
}

export const enum PDFSelectionGranularity {

	Character = 0,

	Word = 1,

	Line = 2
}

export const enum PDFTextAnnotationIconType {

	kPDFTextAnnotationIconComment = 0,

	kPDFTextAnnotationIconKey = 1,

	kPDFTextAnnotationIconNote = 2,

	kPDFTextAnnotationIconHelp = 3,

	kPDFTextAnnotationIconNewParagraph = 4,

	kPDFTextAnnotationIconParagraph = 5,

	kPDFTextAnnotationIconInsert = 6
}

export const enum PDFThumbnailLayoutMode {

	Vertical = 0,

	Horizontal = 1
}

/**
 * @since 11.0
 */
export class PDFThumbnailView extends UIView implements NSCoding {

	static appearance(): PDFThumbnailView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): PDFThumbnailView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): PDFThumbnailView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): PDFThumbnailView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): PDFThumbnailView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): PDFThumbnailView; // inherited from UIAppearance

	PDFView: PDFView | null;

	/**
	 * @since 11.0
	 */
	contentInset: UIEdgeInsets;

	/**
	 * @since 11.0
	 */
	layoutMode: PDFThumbnailLayoutMode;

	readonly selectedPages: NSArray<PDFPage> | null;

	thumbnailSize: CGSize;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, PDFThumbnailView.Initializers>);
}

export namespace PDFThumbnailView {
	/** The initializer token objects PDFThumbnailView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 11.0
 */
export var PDFThumbnailViewDocumentEditedNotification: string;

/**
 * @since 11.0
 */
export class PDFView extends UIView implements UIFindInteractionDelegate, UIGestureRecognizerDelegate {

	static appearance(): PDFView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 */
	static appearanceForTraitCollection(trait: UITraitCollection): PDFView; // inherited from UIAppearance

	/**
	 * @since 8.0
	 * @deprecated 9.0
	 */
	static appearanceForTraitCollectionWhenContainedIn(trait: UITraitCollection, ContainerClass: typeof NSObject | null): PDFView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceForTraitCollectionWhenContainedInInstancesOfClasses(trait: UITraitCollection, containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): PDFView; // inherited from UIAppearance

	/**
	 * @since 5.0
	 * @deprecated 9.0
	 */
	static appearanceWhenContainedIn(ContainerClass: typeof NSObject | null): PDFView; // inherited from UIAppearance

	/**
	 * @since 9.0
	 */
	static appearanceWhenContainedInInstancesOfClasses(containerTypes: NSArray<typeof NSObject> | typeof NSObject[]): PDFView; // inherited from UIAppearance

	autoScales: boolean;

	readonly canGoBack: boolean;

	readonly canGoForward: boolean;

	readonly canGoToFirstPage: boolean;

	readonly canGoToLastPage: boolean;

	readonly canGoToNextPage: boolean;

	readonly canGoToPreviousPage: boolean;

	readonly canZoomIn: boolean;

	readonly canZoomOut: boolean;

	readonly currentDestination: PDFDestination | null;

	readonly currentPage: PDFPage | null;

	currentSelection: PDFSelection | null;

	delegate: PDFViewDelegate | null;

	displayBox: PDFDisplayBox;

	/**
	 * @since 11.0
	 */
	displayDirection: PDFDisplayDirection;

	displayMode: PDFDisplayMode;

	displaysAsBook: boolean;

	displaysPageBreaks: boolean;

	/**
	 * @since 11.0
	 */
	displaysRTL: boolean;

	document: PDFDocument | null;

	readonly documentView: UIView | null;

	/**
	 * @since 11.0
	 * @deprecated 18.0
	 */
	enableDataDetectors: boolean;

	/**
	 * @since 16.0
	 */
	readonly findInteraction: UIFindInteraction;

	/**
	 * @since 16.0
	 */
	findInteractionEnabled: boolean;

	/**
	 * @since 11.0
	 */
	highlightedSelections: NSArray<PDFSelection> | null;

	/**
	 * @since 16.0
	 */
	inMarkupMode: boolean;

	/**
	 * @since 11.0
	 */
	interpolationQuality: PDFInterpolationQuality;

	/**
	 * @since 11.0
	 */
	readonly isUsingPageViewController: boolean;

	/**
	 * @since 11.0
	 */
	maxScaleFactor: number;

	/**
	 * @since 11.0
	 */
	minScaleFactor: number;

	/**
	 * @since 11.0
	 */
	pageBreakMargins: UIEdgeInsets;

	/**
	 * @since 16.0
	 */
	pageOverlayViewProvider: PDFPageOverlayViewProvider | null;

	/**
	 * @since 12.0
	 */
	pageShadowsEnabled: boolean;

	scaleFactor: number;

	/**
	 * @since 11.0
	 */
	readonly scaleFactorForSizeToFit: number;

	/**
	 * @since 11.0
	 */
	readonly visiblePages: NSArray<PDFPage>;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { frame: CGRect; }); // inherited from UIView

	constructor(args: interop.Args<{}, PDFView.Initializers>);

	/**
	 * @since 11.0
	 */
	annotationsChangedOnPage(page: PDFPage): void;

	areaOfInterestForMouse(event: UIEvent): PDFAreaOfInterest;

	areaOfInterestForPoint(cursorLocation: CGPoint): PDFAreaOfInterest;

	clearSelection(): void;

	convertPointFromPage(point: CGPoint, page: PDFPage): CGPoint;

	convertPointToPage(point: CGPoint, page: PDFPage): CGPoint;

	convertRectFromPage(rect: CGRect, page: PDFPage): CGRect;

	convertRectToPage(rect: CGRect, page: PDFPage): CGRect;

	copy(): void;

	/**
	 * @since 11.0
	 */
	drawPagePostToContext(page: PDFPage, context: any): void;

	/**
	 * @since 11.0
	 */
	drawPageToContext(page: PDFPage, context: any): void;

	findInteractionDidBeginFindSession(interaction: UIFindInteraction, session: UIFindSession): void;

	findInteractionDidEndFindSession(interaction: UIFindInteraction, session: UIFindSession): void;

	findInteractionSessionForView(interaction: UIFindInteraction, view: UIView): UIFindSession | null;

	/**
	 * @since 7.0
	 */
	gestureRecognizerShouldBeRequiredToFailByGestureRecognizer(gestureRecognizer: UIGestureRecognizer, otherGestureRecognizer: UIGestureRecognizer): boolean;

	/**
	 * @since 13.4
	 */
	gestureRecognizerShouldReceiveEvent(gestureRecognizer: UIGestureRecognizer, event: UIEvent): boolean;

	gestureRecognizerShouldReceivePress(gestureRecognizer: UIGestureRecognizer, press: UIPress): boolean;

	gestureRecognizerShouldReceiveTouch(gestureRecognizer: UIGestureRecognizer, touch: UITouch): boolean;

	gestureRecognizerShouldRecognizeSimultaneouslyWithGestureRecognizer(gestureRecognizer: UIGestureRecognizer, otherGestureRecognizer: UIGestureRecognizer): boolean;

	/**
	 * @since 7.0
	 */
	gestureRecognizerShouldRequireFailureOfGestureRecognizer(gestureRecognizer: UIGestureRecognizer, otherGestureRecognizer: UIGestureRecognizer): boolean;

	goBack(sender: any | null): void;

	goForward(sender: any | null): void;

	goToDestination(destination: PDFDestination): void;

	goToFirstPage(sender: any | null): void;

	goToLastPage(sender: any | null): void;

	goToNextPage(sender: any | null): void;

	goToPage(page: PDFPage): void;

	goToPreviousPage(sender: any | null): void;

	goToRectOnPage(rect: CGRect, page: PDFPage): void;

	goToSelection(selection: PDFSelection): void;

	layoutDocumentView(): void;

	pageForPointNearest(point: CGPoint, nearest: boolean): PDFPage | null;

	/**
	 * @since 11.0
	 */
	performAction(action: PDFAction): void;

	rowSizeForPage(page: PDFPage): CGSize;

	scrollSelectionToVisible(sender: any | null): void;

	/**
	 * @since 11.0
	 */
	setCurrentSelectionAnimate(selection: PDFSelection | null, animate: boolean): void;

	/**
	 * @since 11.0
	 */
	usePageViewControllerWithViewOptions(enable: boolean, viewOptions: NSDictionary<any, any> | null): void;

	zoomIn(sender: any | null): void;

	zoomOut(sender: any | null): void;
}

export namespace PDFView {
	/** The initializer token objects PDFView answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { frame: CGRect; };
}

/**
 * @since 11.0
 */
export var PDFViewAnnotationHitNotification: string;

/**
 * @since 11.0
 */
export var PDFViewAnnotationWillHitNotification: string;

/**
 * @since 11.0
 */
export var PDFViewChangedHistoryNotification: string;

/**
 * @since 11.0
 */
export var PDFViewCopyPermissionNotification: string;

export interface PDFViewDelegate extends NSObjectProtocol {

	/**
	 * @since 11.0
	 */
	PDFViewOpenPDFForRemoteGoToAction?(sender: PDFView, action: PDFActionRemoteGoTo): void;

	/**
	 * @since 13.0
	 */
	PDFViewParentViewController?(): UIViewController;

	/**
	 * @since 11.0
	 */
	PDFViewPerformFind?(sender: PDFView): void;

	/**
	 * @since 11.0
	 */
	PDFViewPerformGoToPage?(sender: PDFView): void;

	/**
	 * @since 11.0
	 */
	PDFViewWillClickOnLinkWithURL?(sender: PDFView, url: NSURL): void;
}
export var PDFViewDelegate: {

	prototype: PDFViewDelegate;
};

/**
 * @since 11.0
 */
export var PDFViewDisplayBoxChangedNotification: string;

/**
 * @since 11.0
 */
export var PDFViewDisplayModeChangedNotification: string;

/**
 * @since 11.0
 */
export var PDFViewDocumentChangedNotification: string;

/**
 * @since 11.0
 */
export var PDFViewPageChangedNotification: string;

/**
 * @since 11.0
 */
export var PDFViewPrintPermissionNotification: string;

/**
 * @since 11.0
 */
export var PDFViewScaleChangedNotification: string;

/**
 * @since 11.0
 */
export var PDFViewSelectionChangedNotification: string;

/**
 * @since 11.0
 */
export var PDFViewVisiblePagesChangedNotification: string;

export const enum PDFWidgetCellState {

	kPDFWidgetMixedState = -1,

	kPDFWidgetOffState = 0,

	kPDFWidgetOnState = 1
}

export const enum PDFWidgetControlType {

	kPDFWidgetUnknownControl = -1,

	kPDFWidgetPushButtonControl = 0,

	kPDFWidgetRadioButtonControl = 1,

	kPDFWidgetCheckBoxControl = 2
}

/**
 * @since 11.0
 */
export var kPDFDestinationUnspecifiedValue: number;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/PDFKit": typeof import("ns:native/ios/PDFKit");
	}
}

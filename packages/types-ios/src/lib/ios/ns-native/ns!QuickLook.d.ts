/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!PDFKit.d.ts" />
/// <reference path="./ns!QuickLookThumbnailing.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!UniformTypeIdentifiers.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/QuickLook" {
import type * as interop from "ns:interop";
import { CGRect, CGSize } from "ns:native/ios/CoreFoundation";
import { NSArray, NSBundle, NSCoder, NSData, NSDictionary, NSError, NSExtensionContext, NSExtensionRequestHandling, NSURL } from "ns:native/ios/Foundation";
import { NSObject, NSObjectProtocol } from "ns:native/ios/ObjectiveC";
import { PDFDocument } from "ns:native/ios/PDFKit";
import { UIImage, UIView, UIViewController, UIWindowSceneActivationConfiguration } from "ns:native/ios/UIKit";
import { UTType } from "ns:native/ios/UniformTypeIdentifiers";
export * from "ns:native/ios/PDFKit";
export * from "ns:native/ios/QuickLookThumbnailing";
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
export class ARQuickLookPreviewItem extends NSObject implements QLPreviewItem {

	allowsContentScaling: boolean;

	canonicalWebPageURL: NSURL | null;

	readonly previewItemTitle: string | null; // inherited from QLPreviewItem

	readonly previewItemURL: NSURL | null; // inherited from QLPreviewItem

	constructor(o: { fileAtURL: NSURL; });

	constructor(args: interop.Args<{}, ARQuickLookPreviewItem.Initializers>);

	initWithFileAtURL(url: NSURL): this;
}

export namespace ARQuickLookPreviewItem {
	/** The initializer token objects ARQuickLookPreviewItem answers to, for [interop.initializer.args]. */
	type Initializers = { fileAtURL: NSURL; };
}

/**
 * @since 15.0
 */
export class QLFilePreviewRequest extends NSObject {

	readonly fileURL: NSURL;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, QLFilePreviewRequest.Initializers>);
}

export namespace QLFilePreviewRequest {
	/** The initializer token objects QLFilePreviewRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 4.0
 */
export class QLPreviewController extends UIViewController {

	static canPreviewItem(item: QLPreviewItem): boolean;

	readonly currentPreviewItem: QLPreviewItem | null;

	currentPreviewItemIndex: number;

	dataSource: QLPreviewControllerDataSource | null;

	delegate: QLPreviewControllerDelegate | null;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, QLPreviewController.Initializers>);

	refreshCurrentPreviewItem(): void;

	reloadData(): void;
}

export namespace QLPreviewController {
	/** The initializer token objects QLPreviewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

export interface QLPreviewControllerDataSource {

	numberOfPreviewItemsInPreviewController(controller: QLPreviewController): number;

	previewControllerPreviewItemAtIndex(controller: QLPreviewController, index: number): QLPreviewItem;
}
export var QLPreviewControllerDataSource: {

	prototype: QLPreviewControllerDataSource;
};

export interface QLPreviewControllerDelegate extends NSObjectProtocol {

	previewControllerDidDismiss?(controller: QLPreviewController): void;

	/**
	 * @since 13.0
	 */
	previewControllerDidSaveEditedCopyOfPreviewItemAtURL?(controller: QLPreviewController, previewItem: QLPreviewItem, modifiedContentsURL: NSURL): void;

	/**
	 * @since 13.0
	 */
	previewControllerDidUpdateContentsOfPreviewItem?(controller: QLPreviewController, previewItem: QLPreviewItem): void;

	/**
	 * @since 13.0
	 */
	previewControllerEditingModeForPreviewItem?(controller: QLPreviewController, previewItem: QLPreviewItem): QLPreviewItemEditingMode;

	previewControllerFrameForPreviewItemInSourceView?(controller: QLPreviewController, item: QLPreviewItem, view: interop.Pointer | interop.Reference<UIView | null> | ArrayBufferLike | ArrayBufferView): CGRect;

	previewControllerShouldOpenURLForPreviewItem?(controller: QLPreviewController, url: NSURL, item: QLPreviewItem): boolean;

	previewControllerTransitionImageForPreviewItemContentRect?(controller: QLPreviewController, item: QLPreviewItem, contentRect: interop.Pointer | interop.Reference<CGRect> | ArrayBufferLike | ArrayBufferView): UIImage | null;

	/**
	 * @since 10.0
	 */
	previewControllerTransitionViewForPreviewItem?(controller: QLPreviewController, item: QLPreviewItem): UIView | null;

	previewControllerWillDismiss?(controller: QLPreviewController): void;
}
export var QLPreviewControllerDelegate: {

	prototype: QLPreviewControllerDelegate;
};

export interface QLPreviewItem extends NSObjectProtocol {

	previewItemTitle?: string | null;

	previewItemURL: NSURL | null;
}
export var QLPreviewItem: {

	prototype: QLPreviewItem;
};

/**
 * @since 13.0
 */
export const enum QLPreviewItemEditingMode {

	Disabled = 0,

	UpdateContents = 1,

	CreateCopy = 2
}

/**
 * @since 15.0
 */
export class QLPreviewProvider extends NSObject implements NSExtensionRequestHandling {

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, QLPreviewProvider.Initializers>);

	beginRequestWithExtensionContext(context: NSExtensionContext): void;
}

export namespace QLPreviewProvider {
	/** The initializer token objects QLPreviewProvider answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 15.0
 */
export class QLPreviewReply extends NSObject {

	attachments: NSDictionary<string, QLPreviewReplyAttachment>;

	stringEncoding: number;

	title: string;

	constructor(); // inherited from NSObject

	constructor(o: { forPDFWithPageSize: CGSize; documentCreationBlock: (p1: QLPreviewReply, p2: interop.Pointer | interop.Reference<NSError | null> | null) => PDFDocument | null; });

	constructor(o: { contextSize: CGSize; isBitmap: boolean; drawingBlock: (p1: any, p2: QLPreviewReply, p3: interop.Pointer | interop.Reference<NSError | null> | null) => boolean; });

	constructor(o: { dataOfContentType: UTType; contentSize: CGSize; dataCreationBlock: (p1: QLPreviewReply, p2: interop.Pointer | interop.Reference<NSError | null> | null) => NSData | null; });

	constructor(o: { fileURL: NSURL; });

	constructor(args: interop.Args<{}, QLPreviewReply.Initializers>);

	initForPDFWithPageSizeDocumentCreationBlock(defaultPageSize: CGSize, documentCreationBlock: (p1: QLPreviewReply, p2: interop.Pointer | interop.Reference<NSError | null> | null) => PDFDocument | null): this;

	initWithContextSizeIsBitmapDrawingBlock(contextSize: CGSize, isBitmap: boolean, drawingBlock: (p1: any, p2: QLPreviewReply, p3: interop.Pointer | interop.Reference<NSError | null> | null) => boolean): this;

	initWithDataOfContentTypeContentSizeDataCreationBlock(contentType: UTType, contentSize: CGSize, dataCreationBlock: (p1: QLPreviewReply, p2: interop.Pointer | interop.Reference<NSError | null> | null) => NSData | null): this;

	initWithFileURL(fileURL: NSURL): this;
}

export namespace QLPreviewReply {
	/** The initializer token objects QLPreviewReply answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { forPDFWithPageSize: CGSize; documentCreationBlock: (p1: QLPreviewReply, p2: interop.Pointer | interop.Reference<NSError | null> | null) => PDFDocument | null; } | { contextSize: CGSize; isBitmap: boolean; drawingBlock: (p1: any, p2: QLPreviewReply, p3: interop.Pointer | interop.Reference<NSError | null> | null) => boolean; } | { dataOfContentType: UTType; contentSize: CGSize; dataCreationBlock: (p1: QLPreviewReply, p2: interop.Pointer | interop.Reference<NSError | null> | null) => NSData | null; } | { fileURL: NSURL; };
}

/**
 * @since 15.0
 */
export class QLPreviewReplyAttachment extends NSObject {

	readonly contentType: UTType;

	readonly data: NSData;

	constructor(); // inherited from NSObject

	constructor(o: { data: NSData; contentType: UTType; });

	constructor(args: interop.Args<{}, QLPreviewReplyAttachment.Initializers>);

	initWithDataContentType(data: NSData, contentType: UTType): this;
}

export namespace QLPreviewReplyAttachment {
	/** The initializer token objects QLPreviewReplyAttachment answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { data: NSData; contentType: UTType; };
}

/**
 * @since 15.0
 */
export class QLPreviewSceneActivationConfiguration extends UIWindowSceneActivationConfiguration {

	constructor(o: { itemsAtURLs: NSArray<NSURL> | NSURL[]; options: QLPreviewSceneOptions | null; });

	constructor(args: interop.Args<{}, QLPreviewSceneActivationConfiguration.Initializers>);

	initWithItemsAtURLsOptions(urls: NSArray<NSURL> | NSURL[], options: QLPreviewSceneOptions | null): this;
}

export namespace QLPreviewSceneActivationConfiguration {
	/** The initializer token objects QLPreviewSceneActivationConfiguration answers to, for [interop.initializer.args]. */
	type Initializers = { itemsAtURLs: NSArray<NSURL> | NSURL[]; options: QLPreviewSceneOptions | null; };
}

/**
 * @since 15.0
 */
export class QLPreviewSceneOptions extends NSObject {

	initialPreviewIndex: number;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, QLPreviewSceneOptions.Initializers>);
}

export namespace QLPreviewSceneOptions {
	/** The initializer token objects QLPreviewSceneOptions answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export interface QLPreviewingController extends NSObjectProtocol {

	preparePreviewOfFileAtURLCompletionHandler?(url: NSURL, handler: (p1: NSError | null) => void): void;

	preparePreviewOfSearchableItemWithIdentifierQueryStringCompletionHandler?(identifier: string, queryString: string | null, handler: (p1: NSError | null) => void): void;

	providePreviewForFileRequestCompletionHandler?(request: QLFilePreviewRequest, handler: (p1: QLPreviewReply | null, p2: NSError | null) => void): void;
}
export var QLPreviewingController: {

	prototype: QLPreviewingController;
};
}

declare module "ns:native/ios/Foundation" {
import type * as interop from "ns:interop";

export interface NSURL {

	readonly previewItemTitle: string | null; // inherited from QLPreviewItem

	readonly previewItemURL: NSURL | null; // inherited from QLPreviewItem
}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/QuickLook": typeof import("ns:native/ios/QuickLook");
	}
}

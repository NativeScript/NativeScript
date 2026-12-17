/// <reference path="./ns!Accounts.d.ts" />
/// <reference path="./ns!CoreFoundation.d.ts" />
/// <reference path="./ns!Darwin.d.ts" />
/// <reference path="./ns!Foundation.d.ts" />
/// <reference path="./ns!ObjectiveC.d.ts" />
/// <reference path="./ns!UIKit.d.ts" />
/// <reference path="./ns!_DarwinFoundation2.d.ts" />
declare module "ns:native/ios/Social" {
import type * as interop from "ns:interop";
import { ACAccount } from "ns:native/ios/Accounts";
import { CGPoint } from "ns:native/ios/CoreFoundation";
import { NSArray, NSBundle, NSCoder, NSData, NSDictionary, NSError, NSHTTPURLResponse, NSRange, NSURL, NSURLRequest, NSValue } from "ns:native/ios/Foundation";
import { NSObject } from "ns:native/ios/ObjectiveC";
import { NSTextAttachment, UIAction, UIContextMenuInteractionAnimating, UIEditMenuInteractionAnimating, UIImage, UIInputSuggestion, UIMenu, UIMenuElement, UIScrollView, UITextFormattingViewController, UITextItem, UITextItemInteraction, UITextItemMenuConfiguration, UITextView, UITextViewDelegate, UIView, UIViewController } from "ns:native/ios/UIKit";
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
 * @since 8.0
 */
export class SLComposeServiceViewController extends UIViewController implements UITextViewDelegate {

	autoCompletionViewController: UIViewController;

	charactersRemaining: number;

	readonly contentText: string;

	placeholder: string;

	readonly textView: UITextView;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, SLComposeServiceViewController.Initializers>);

	cancel(): void;

	configurationItems(): NSArray<any>;

	didSelectCancel(): void;

	didSelectPost(): void;

	isContentValid(): boolean;

	loadPreviewView(): UIView;

	popConfigurationViewController(): void;

	presentationAnimationDidFinish(): void;

	pushConfigurationViewController(viewController: UIViewController): void;

	reloadConfigurationItems(): void;

	/**
	 * @since 11.0
	 */
	scrollViewDidChangeAdjustedContentInset(scrollView: UIScrollView): void;

	scrollViewDidEndDecelerating(scrollView: UIScrollView): void;

	scrollViewDidEndDraggingWillDecelerate(scrollView: UIScrollView, decelerate: boolean): void;

	scrollViewDidEndScrollingAnimation(scrollView: UIScrollView): void;

	scrollViewDidEndZoomingWithViewAtScale(scrollView: UIScrollView, view: UIView | null, scale: number): void;

	scrollViewDidScroll(scrollView: UIScrollView): void;

	scrollViewDidScrollToTop(scrollView: UIScrollView): void;

	/**
	 * @since 3.2
	 */
	scrollViewDidZoom(scrollView: UIScrollView): void;

	scrollViewShouldScrollToTop(scrollView: UIScrollView): boolean;

	scrollViewWillBeginDecelerating(scrollView: UIScrollView): void;

	scrollViewWillBeginDragging(scrollView: UIScrollView): void;

	/**
	 * @since 3.2
	 */
	scrollViewWillBeginZoomingWithView(scrollView: UIScrollView, view: UIView | null): void;

	/**
	 * @since 5.0
	 */
	scrollViewWillEndDraggingWithVelocityTargetContentOffset(scrollView: UIScrollView, velocity: CGPoint, targetContentOffset: interop.Pointer | interop.Reference<CGPoint> | ArrayBufferLike | ArrayBufferView): void;

	textViewDidBeginEditing(textView: UITextView): void;

	/**
	 * @since 18.0
	 */
	textViewDidBeginFormattingWithViewController(textView: UITextView, viewController: UITextFormattingViewController): void;

	textViewDidChange(textView: UITextView): void;

	textViewDidChangeSelection(textView: UITextView): void;

	textViewDidEndEditing(textView: UITextView): void;

	/**
	 * @since 18.0
	 */
	textViewDidEndFormattingWithViewController(textView: UITextView, viewController: UITextFormattingViewController): void;

	/**
	 * @since 16.0
	 * @deprecated 100000
	 */
	textViewEditMenuForTextInRangeSuggestedActions(textView: UITextView, range: NSRange, suggestedActions: NSArray<UIMenuElement> | UIMenuElement[]): UIMenu | null;

	/**
	 * @since 26.0
	 */
	textViewEditMenuForTextInRangesSuggestedActions(textView: UITextView, ranges: NSArray<NSValue> | NSValue[], suggestedActions: NSArray<UIMenuElement> | UIMenuElement[]): UIMenu | null;

	/**
	 * @since 18.4
	 */
	textViewInsertInputSuggestion(textView: UITextView, inputSuggestion: UIInputSuggestion): void;

	/**
	 * @since 17.0
	 */
	textViewMenuConfigurationForTextItemDefaultMenu(textView: UITextView, textItem: UITextItem, defaultMenu: UIMenu): UITextItemMenuConfiguration | null;

	/**
	 * @since 17.0
	 */
	textViewPrimaryActionForTextItemDefaultAction(textView: UITextView, textItem: UITextItem, defaultAction: UIAction): UIAction | null;

	textViewShouldBeginEditing(textView: UITextView): boolean;

	/**
	 * @since 2.0
	 * @deprecated 100000
	 */
	textViewShouldChangeTextInRangeReplacementText(textView: UITextView, range: NSRange, text: string): boolean;

	/**
	 * @since 26.0
	 */
	textViewShouldChangeTextInRangesReplacementText(textView: UITextView, ranges: NSArray<NSValue> | NSValue[], text: string): boolean;

	textViewShouldEndEditing(textView: UITextView): boolean;

	/**
	 * @since 7.0
	 * @deprecated 10.0
	 */
	textViewShouldInteractWithTextAttachmentInRange(textView: UITextView, textAttachment: NSTextAttachment, characterRange: NSRange): boolean;

	/**
	 * @since 10.0
	 * @deprecated 17.0
	 */
	textViewShouldInteractWithTextAttachmentInRangeInteraction(textView: UITextView, textAttachment: NSTextAttachment, characterRange: NSRange, interaction: UITextItemInteraction): boolean;

	/**
	 * @since 7.0
	 * @deprecated 10.0
	 */
	textViewShouldInteractWithURLInRange(textView: UITextView, URL: NSURL, characterRange: NSRange): boolean;

	/**
	 * @since 10.0
	 * @deprecated 17.0
	 */
	textViewShouldInteractWithURLInRangeInteraction(textView: UITextView, URL: NSURL, characterRange: NSRange, interaction: UITextItemInteraction): boolean;

	/**
	 * @since 17.0
	 */
	textViewTextItemMenuWillDisplayForTextItemAnimator(textView: UITextView, textItem: UITextItem, animator: UIContextMenuInteractionAnimating): void;

	/**
	 * @since 17.0
	 */
	textViewTextItemMenuWillEndForTextItemAnimator(textView: UITextView, textItem: UITextItem, animator: UIContextMenuInteractionAnimating): void;

	/**
	 * @since 18.0
	 */
	textViewWillBeginFormattingWithViewController(textView: UITextView, viewController: UITextFormattingViewController): void;

	/**
	 * @since 16.0
	 */
	textViewWillDismissEditMenuWithAnimator(textView: UITextView, animator: UIEditMenuInteractionAnimating): void;

	/**
	 * @since 18.0
	 */
	textViewWillEndFormattingWithViewController(textView: UITextView, viewController: UITextFormattingViewController): void;

	/**
	 * @since 16.0
	 */
	textViewWillPresentEditMenuWithAnimator(textView: UITextView, animator: UIEditMenuInteractionAnimating): void;

	/**
	 * @since 18.0
	 */
	textViewWritingToolsDidEnd(textView: UITextView): void;

	/**
	 * @since 18.0
	 */
	textViewWritingToolsIgnoredRangesInEnclosingRange(textView: UITextView, enclosingRange: NSRange): NSArray<NSValue>;

	/**
	 * @since 18.0
	 */
	textViewWritingToolsWillBegin(textView: UITextView): void;

	validateContent(): void;

	viewForZoomingInScrollView(scrollView: UIScrollView): UIView | null;
}

export namespace SLComposeServiceViewController {
	/** The initializer token objects SLComposeServiceViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

/**
 * @since 8.0
 */
export class SLComposeSheetConfigurationItem extends NSObject {

	tapHandler: () => void;

	title: string;

	value: string;

	valuePending: boolean;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SLComposeSheetConfigurationItem.Initializers>);
}

export namespace SLComposeSheetConfigurationItem {
	/** The initializer token objects SLComposeSheetConfigurationItem answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

/**
 * @since 6.0
 */
export class SLComposeViewController extends UIViewController {

	static composeViewControllerForServiceType(serviceType: string): SLComposeViewController;

	static isAvailableForServiceType(serviceType: string): boolean;

	completionHandler: (p1: SLComposeViewControllerResult) => void;

	readonly serviceType: string;

	constructor(); // inherited from NSObject

	constructor(o: { coder: NSCoder; }); // inherited from NSCoding

	constructor(o: { nibName: string | null; bundle: NSBundle | null; }); // inherited from UIViewController

	constructor(args: interop.Args<{}, SLComposeViewController.Initializers>);

	addImage(image: UIImage): boolean;

	addURL(url: NSURL): boolean;

	removeAllImages(): boolean;

	removeAllURLs(): boolean;

	setInitialText(text: string): boolean;
}

export namespace SLComposeViewController {
	/** The initializer token objects SLComposeViewController answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never> | { coder: NSCoder; } | { nibName: string | null; bundle: NSBundle | null; };
}

export const enum SLComposeViewControllerResult {

	Cancelled = 0,

	Done = 1
}

/**
 * @since 6.0
 */
export class SLRequest extends NSObject {

	static requestForServiceTypeRequestMethodURLParameters(serviceType: string, requestMethod: SLRequestMethod, url: NSURL, parameters: NSDictionary<any, any>): SLRequest;

	readonly URL: NSURL;

	account: ACAccount;

	readonly parameters: NSDictionary<any, any>;

	readonly requestMethod: SLRequestMethod;

	constructor(); // inherited from NSObject

	constructor(args: interop.Args<{}, SLRequest.Initializers>);

	addMultipartDataWithNameTypeFilename(data: NSData, name: string, type: string, filename: string): void;

	performRequestWithHandler(handler: (p1: NSData, p2: NSHTTPURLResponse, p3: NSError) => void): void;

	preparedURLRequest(): NSURLRequest;
}

export namespace SLRequest {
	/** The initializer token objects SLRequest answers to, for [interop.initializer.args]. */
	type Initializers = Record<string, never>;
}

export const enum SLRequestMethod {

	GET = 0,

	POST = 1,

	DELETE = 2,

	PUT = 3
}

/**
 * @since 6.0
 * @deprecated 11.0
 */
export var SLServiceTypeFacebook: string;

/**
 * @since 6.0
 * @deprecated 11.0
 */
export var SLServiceTypeLinkedIn: string;

/**
 * @since 6.0
 * @deprecated 11.0
 */
export var SLServiceTypeSinaWeibo: string;

/**
 * @since 6.0
 * @deprecated 11.0
 */
export var SLServiceTypeTencentWeibo: string;

/**
 * @since 6.0
 * @deprecated 11.0
 */
export var SLServiceTypeTwitter: string;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/Social": typeof import("ns:native/ios/Social");
	}
}
